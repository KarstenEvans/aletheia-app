#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Offline, read-only static checks. No page execution or network requests.
export function checkProject(root, profile) {
  root = fs.realpathSync(root);
  const checks = [];
  const add = (id, status, detail) => checks.push({id, status, detail});
  const groups = ['required', 'json', 'html', 'contains'];
  if (!profile || typeof profile !== 'object' || Array.isArray(profile) ||
      groups.some(k => !Array.isArray(profile[k])) || !profile.required.length ||
      [...profile.required, ...profile.json, ...profile.html].some(p => typeof p !== 'string' || !p) ||
      profile.contains.some(r => !r || typeof r.file !== 'string' || typeof r.text !== 'string' || !r.text) ||
      (profile.basePath !== undefined && (typeof profile.basePath !== 'string' || !/^\/(?:[\w.-]+\/)*$/.test(profile.basePath)))) {
    throw new Error('Invalid profile: required (nonempty), json, html, contains arrays; optional /base/ path');
  }
  function locate(rel) {
    if (typeof rel !== 'string' || !rel || rel.includes('\\') || rel.includes('\0') || path.isAbsolute(rel) || /^[a-z]:/i.test(rel)) throw new Error('Unsafe path');
    const target = path.resolve(root, rel);
    const inside = p => { const r = path.relative(root, p); return r !== '..' && !r.startsWith('..'+path.sep) && !path.isAbsolute(r); };
    if (!inside(target)) throw new Error('Path escapes project');
    let current = root;
    for (const part of path.relative(root, target).split(path.sep).filter(Boolean)) {
      current = path.join(current, part);
      const stat = fs.lstatSync(current);
      if (stat.isSymbolicLink()) throw new Error('Symbolic link not inspected');
    }
    if (!inside(fs.realpathSync(target))) throw new Error('Path escapes project');
    return target;
  }
  function file(rel) {
    const p = locate(rel), stat = fs.statSync(p);
    if (!stat.isFile()) throw new Error('Not a regular file');
    return p;
  }
  function read(rel) {
    const p = file(rel);
    if (fs.statSync(p).size > 8*1024*1024) throw new Error('File exceeds 8 MiB read limit');
    return fs.readFileSync(p, 'utf8');
  }
  function run(id, fn) {
    try { add(id, 'PASS', fn() || 'Checked'); }
    catch (e) { add(id, 'FAIL', e.code ? e.code : e.message); }
  }
  for (const p of profile.required) run('required:'+p, () => { file(p); return 'Regular file exists'; });
  for (const p of profile.json) run('json:'+p, () => { JSON.parse(read(p)); return 'Valid JSON syntax (not schema)'; });
  for (const r of profile.contains) run('contains:'+r.file+':'+r.text, () => { if (!read(r.file).includes(r.text)) throw new Error('Required literal missing'); });
  for (const p of profile.html) {
    let html;
    try { html = read(p); } catch (e) { add('html:'+p, 'FAIL', e.code || e.message); continue; }
    // Deliberately limited to quoted static href/src attributes, excluding raw text and comments.
    const source = html.replace(/<!--[\s\S]*?-->/g,'').replace(/(<(?:script|style|textarea|title)\b[^>]*>)[\s\S]*?<\/(?:script|style|textarea|title)\s*>/gi,'$1');
    if (/<base\b/i.test(source)) { add('html:'+p,'NOT_TESTED','HTML base element requires browser-aware resolution'); continue; }
    let local = 0, skipped = 0;
    for (const tag of source.matchAll(/<[a-z][^>]*>/gi)) {
      for (const m of tag[0].matchAll(/\s(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
        const raw = (m[1] ?? m[2]).trim();
        if (!raw || raw.startsWith('#') || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(raw)) { skipped++; continue; }
        const id = 'link:'+p+':'+raw;
        try {
          const u = decodeURIComponent(raw.split(/[?#]/)[0]);
          if (!u) { skipped++; continue; }
          let rel;
          if (u.startsWith('/')) {
            if (profile.basePath === undefined || !u.startsWith(profile.basePath)) { skipped++; continue; }
            rel = u.slice(profile.basePath.length) || '.';
          } else rel = path.posix.join(path.posix.dirname(p), u);
          const target = locate(rel);
          if (fs.statSync(target).isDirectory()) file(path.posix.join(rel, 'index.html'));
          else file(rel);
          add(id,'PASS','Local destination exists');
        } catch (e) { add(id,'FAIL',e.code || e.message); }
        local++;
      }
    }
    if (!local) add('html:'+p,'NOT_TESTED','No supported local links found');
    if (skipped) add('skipped:'+p,'NOT_TESTED',`${skipped} external, fragment or unmapped links not checked`);
  }
  add('browser','NOT_TESTED','Browser behaviour, dynamic links, accessibility and layout');
  add('deployment','NOT_TESTED','Live HTTP, redirects, indexing and production deployment');
  const counts = Object.fromEntries(['PASS','FAIL','NOT_TESTED'].map(s=>[s,checks.filter(c=>c.status===s).length]));
  return {validator:'aletheia-check',version:'0.1',scope:'offline-static',counts,checks};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const args = process.argv.slice(2);
  if (args.length === 1 && args[0] === '--help') console.log('Usage: node check.mjs <project-root> <profile.json>');
  else try {
    if (args.length !== 2) throw new Error('Expected project root and profile JSON path');
    const report = checkProject(args[0], JSON.parse(fs.readFileSync(args[1],'utf8')));
    console.log(JSON.stringify(report,null,2));
    process.exitCode = report.counts.FAIL ? 1 : 0;
  } catch (e) { console.error('Aletheia Check: '+e.message); process.exitCode=2; }
}

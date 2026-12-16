import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {checkProject} from './check.mjs';
function fixture(t) {
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'aletheia-check-'));
  t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
  fs.writeFileSync(path.join(root,'index.html'),'<a href="data.json">Data</a><a href="https://example.org">External</a>');
  fs.writeFileSync(path.join(root,'data.json'),'{}');
  return {root,profile:{required:['index.html'],json:['data.json'],html:['index.html'],contains:[{file:'index.html',text:'Data'}]}};
}
test('valid local files, unknown external and browser checks',t=>{const {root,profile}=fixture(t);const r=checkProject(root,profile);assert.equal(r.counts.FAIL,0);assert.equal(r.counts.PASS,4);assert.equal(r.counts.NOT_TESTED,3);});
test('missing file, broken link, invalid JSON and absent literal',t=>{const {root,profile}=fixture(t);profile.required.push('absent');fs.writeFileSync(path.join(root,'data.json'),'{');fs.writeFileSync(path.join(root,'index.html'),'<img src="missing.png">');assert.equal(checkProject(root,profile).counts.FAIL,4);});
test('path escape refused',t=>{const {root,profile}=fixture(t);profile.required.push('../outside');assert.ok(checkProject(root,profile).checks.some(c=>c.detail==='Path escapes project'));});
test('empty profile cannot pass vacuously',t=>{const {root,profile}=fixture(t);profile.required=[];assert.throws(()=>checkProject(root,profile),/Invalid profile/);});
test('root-relative path mapped and directory index checked',t=>{const {root,profile}=fixture(t);profile.basePath='/site/';fs.mkdirSync(path.join(root,'docs'));fs.writeFileSync(path.join(root,'docs','index.html'),'docs');fs.writeFileSync(path.join(root,'index.html'),'<a href="/site/docs/">Data</a>');assert.equal(checkProject(root,profile).counts.FAIL,0);});
test('comments and script text ignored; base element not tested',t=>{const {root,profile}=fixture(t);fs.writeFileSync(path.join(root,'index.html'),'<base href="/elsewhere/"><!-- <img src="missing"> --><script>const x=\'<a href="missing">\';</script>Data');const r=checkProject(root,profile);assert.equal(r.counts.FAIL,0);assert.ok(r.checks.some(c=>c.id==='html:index.html'&&c.status==='NOT_TESTED'));});
test('symbolic link refused',t=>{const {root,profile}=fixture(t);try{fs.symlinkSync(path.join(root,'data.json'),path.join(root,'alias'));}catch(e){t.skip(e.code);return;}profile.required.push('alias');assert.ok(checkProject(root,profile).checks.some(c=>c.detail==='Symbolic link not inspected'));});

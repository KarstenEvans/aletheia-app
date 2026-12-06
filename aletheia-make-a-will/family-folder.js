/* Local data operations. No storage, network, HTML rendering or third-party code. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.FamilyFolder = api;
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const BEGIN = '<!-- ALETHEIA_MAKE_A_WILL_DATA_BEGIN -->';
  const END = '<!-- ALETHEIA_MAKE_A_WILL_DATA_END -->';
  const categories = ['bank', 'isa', 'pension', 'property', 'utility', 'insurance', 'digital', 'person', 'other'];
  const forbidden = new Set(['__proto__', 'prototype', 'constructor']);
  function cleanTree(value, depth = 0) {
    if (depth > 12) throw Error('This file has too many nested sections.');
    if (typeof value === 'string') {
      if (value.length > 20000) throw Error('One entry is too long.');
      return;
    }
    if (value === null || typeof value === 'boolean') return;
    if (typeof value === 'number' && Number.isFinite(value)) return;
    if (!value || typeof value !== 'object') throw Error('The file contains an unsupported value.');
    for (const key of Object.keys(value)) {
      if (forbidden.has(key)) throw Error('This file contains an unsafe field name.');
      cleanTree(value[key], depth + 1);
    }
  }
  function textFields(obj, limit = 2000) {
    if (!obj || Array.isArray(obj) || typeof obj !== 'object') throw Error('An entry is not in the expected format.');
    for (const value of Object.values(obj)) {
      if (typeof value !== 'string' || value.length > limit) throw Error('An entry has an invalid or overlong field.');
    }
  }
  function validate(value) {
    cleanTree(value);
    if (!value || Array.isArray(value) || value.schema !== 'aletheia-make-a-will-private' || value.version !== '0.1') {
      throw Error('Choose an Aletheia Make a Will private project, version 0.1.');
    }
    if (!Array.isArray(value.records) || value.records.length > 500) throw Error('The provider list is missing or too large.');
    const ids = new Set();
    for (const row of value.records) {
      if (!row || typeof row !== 'object' || !/^R\d{3,8}$/.test(row.id) || ids.has(row.id)) throw Error('A provider record has a missing or repeated ID.');
      ids.add(row.id);
      if (!categories.includes(row.category)) throw Error('A provider category is not recognised.');
      for (const key of ['provider', 'product', 'referenceLast4', 'documentLocation', 'purpose', 'status', 'reviewed', 'contact', 'notes', 'valuation']) {
        if (row[key] !== undefined && (typeof row[key] !== 'string' || row[key].length > 2000)) throw Error('A provider field is not valid.');
      }
      if (row.referenceLast4 && !/^[\p{L}\p{N}]{1,4}$/u.test(row.referenceLast4)) throw Error('Use only the last four letters or digits for an account reference.');
    }
    if (value.handover !== undefined) textFields(value.handover);
    for (const group of ['bills', 'tasks', 'notifications', 'gifts']) {
      if (value[group] !== undefined) {
        if (!Array.isArray(value[group]) || value[group].length > 500) throw Error('The ' + group + ' list is too large or not a list.');
        value[group].forEach(row => textFields(row));
      }
    }
    for (const key of ['sectionProgress', 'willAnswers', 'probateChecklist', 'legacyNotes']) {
      if (value[key] !== undefined && (!value[key] || typeof value[key] !== 'object' || Array.isArray(value[key]))) throw Error('The saved ' + key + ' section is not valid.');
    }
    return JSON.parse(JSON.stringify(value)); // Preserve safe optional v0.1 fields.
  }
  function blank() {
    return {schema: 'aletheia-make-a-will-private', version: '0.1', lastSaved: '', records: [],
      sectionProgress: {will: 0, handover: 0, probate: 0, legacy: 0}, willAnswers: {}, probateChecklist: {}, legacyNotes: {},
      handover: {}, bills: [], tasks: [], notifications: [], gifts: [], nextRecordNumber: 1};
  }
  function parse(raw) {
    if (typeof raw !== 'string' || raw.length > 2000000) throw Error('Choose a project smaller than 2 MB.');
    if (raw.split(BEGIN).length !== 2 || raw.split(END).length !== 2) throw Error('The project data section is missing or repeated.');
    const a = raw.indexOf(BEGIN) + BEGIN.length, b = raw.indexOf(END);
    if (b < a) throw Error('The project data section is incomplete.');
    let value;
    try { value = JSON.parse(raw.slice(a, b).trim()); } catch (_) { throw Error('The project data could not be read. Your open folder has not changed.'); }
    return validate(value);
  }
  const escMD = v => String(v || 'To find').replace(/[\r\n|]/g, ' ').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  function summary(project) {
    const h = project.handover || {};
    let out = '# My Family Handover Folder\n\nPRIVATE - STORE SECURELY - NOT A WILL\n\n';
    out += 'Prepared for: ' + escMD(h.name || project.ownerDisplayName || 'Private') + '\nLast saved: ' + escMD(project.lastSaved) + '\n\n';
    out += '## Start Here\n';
    for (const [label, key] of [['Original signed will', 'willLocation'], ['Executor or first contact', 'executor'], ['Backup contact', 'backup'], ['Private papers', 'folderLocation'], ['Urgent care or pets', 'care'], ['Keeping bills paid', 'cashflow']]) out += '- ' + label + ': ' + escMD(h[key]) + '\n';
    out += '\n## Providers and documents\n\n| ID | Category | Provider / product | Last four | Location | Purpose | Next action |\n|---|---|---|---|---|---|---|\n';
    for (const r of project.records) out += '| ' + [r.id, r.category, [r.provider, r.product].filter(Boolean).join(' / '), r.referenceLast4, r.documentLocation, r.purpose, r.status].map(escMD).join(' | ') + ' |\n';
    for (const r of project.records) {
      if (r.valuation || r.contact || r.notes) out += '\n' + r.id + ': ' + [['Value / date',r.valuation],['Contact',r.contact],['Notes',r.notes]].filter(([,v])=>v).map(([k,v])=>k+': '+escMD(v)).join('; ')+'\n';
    }
    for (const [group, title] of [['bills', 'Household bills'], ['tasks', 'Action list'], ['notifications', 'Contact log'], ['gifts', 'Gift records']]) {
      out += '\n## ' + title + '\n';
      for (const row of project[group] || []) out += '- ' + Object.entries(row).map(([k, v]) => k + ': ' + escMD(v)).join('; ') + '\n';
    }
    out += '\n## Other wishes\n';
    for (const [label, key] of [['Funeral wishes', 'funeral'], ['Digital preservation', 'digital'], ['Professional questions', 'professional'], ['Next review', 'reviewDate']]) out += '- ' + label + ': ' + escMD(h[key]) + '\n';
    return out;
  }
  function serialize(project, now = new Date().toISOString()) {
    const copy = validate(project); copy.lastSaved = now;
    // Escape marker sequences inside strings so user text cannot terminate the data block.
    const json = JSON.stringify(copy, null, 2).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
    return summary(copy) + '\n## Private project data - keep this section to reopen your folder\n\n' + BEGIN + '\n' + json + '\n' + END + '\n';
  }
  function upsert(project, record) {
    const copy = validate(project), row = JSON.parse(JSON.stringify(record));
    if (!row.id) {
      const max = copy.records.reduce((n, r) => Math.max(n, Number(r.id.slice(1))), 0);
      const next = Math.max(max + 1, Number.isSafeInteger(copy.nextRecordNumber) ? copy.nextRecordNumber : 1);
      row.id = 'R' + String(next).padStart(3, '0'); copy.nextRecordNumber = next + 1;
      copy.records.push(row);
    } else {
      const index = copy.records.findIndex(r => r.id === row.id);
      if (index < 0) throw Error('That provider is no longer in this folder.');
      copy.records[index] = {...copy.records[index], ...row};
    }
    return validate(copy);
  }
  function remove(project, id) {
    const copy = validate(project);
    const max = copy.records.reduce((n, r) => Math.max(n, Number(r.id.slice(1))), 0);
    copy.nextRecordNumber = Math.max(max + 1, Number.isSafeInteger(copy.nextRecordNumber) ? copy.nextRecordNumber : 1);
    copy.records = copy.records.filter(r => r.id !== id); return copy;
  }
  function isoDate(raw) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(raw || '')) return null;
    const d = new Date(raw + 'T12:00:00Z');
    return Number.isNaN(d.valueOf()) || d.toISOString().slice(0, 10) !== raw ? null : d;
  }
  function addDays(raw, count) { const d = isoDate(raw); if (!d) return ''; d.setUTCDate(d.getUTCDate() + count); return d.toISOString().slice(0, 10); }
  function ihtDate(raw) { const d = isoDate(raw); if (!d) return ''; return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 7, 0, 12)).toISOString().slice(0, 10); }
  function startSheet(project) {
    const h = project.handover || {};
    return '# Start Here\n\nPrepared for: ' + escMD(h.name || project.ownerDisplayName || 'Private') + '\n\nFor my executor or the person helping my family.\n\n' +
      [['Signed original will', h.willLocation], ['Executor / first contact', h.executor], ['Backup contact', h.backup], ['Private folder location', h.folderLocation], ['Immediate care / pets', h.care]].map(([k, v]) => k + ': ' + escMD(v)).join('\n\n') +
      '\n\nFollow the Executor Guide. This sheet grants no account access and contains no provider list or balances.\n';
  }
  return {BEGIN, END, categories, blank, validate, parse, serialize, summary, upsert, remove, addDays, ihtDate, startSheet};
}));

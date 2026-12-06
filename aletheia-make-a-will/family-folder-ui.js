(function () {
  'use strict';
  const F = window.FamilyFolder, $ = id => document.getElementById(id);
  let project = F.blank(), dirty = false, candidate = null, editing = null;
  const drafts = new Set();
  const tell = message => { $('folderStatus').textContent = message; };
  const mark = () => { dirty = true; $('saveState').textContent = 'Changes in this page - save a file to keep them.'; };
  function node(tag, text, cls) { const n = document.createElement(tag); n.textContent = text; if (cls) n.className = cls; return n; }
  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], {type: 'text/markdown;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
  function switchTab(id) {
    document.querySelectorAll('[data-panel]').forEach(n => { const active = n.dataset.panel === id; n.setAttribute('aria-selected', String(active)); n.tabIndex = active ? 0 : -1; });
    document.querySelectorAll('[role=tabpanel]').forEach(n => { n.hidden = n.id !== id; });
    document.querySelector('#' + id + ' h2').focus();
  }
  document.querySelectorAll('[data-panel]').forEach(button => {
    button.addEventListener('click', () => switchTab(button.dataset.panel));
    button.addEventListener('keydown', e => {
      const tabs = [...document.querySelectorAll('[data-panel]')], index = tabs.indexOf(button);
      const next = e.key === 'ArrowRight' ? (index + 1) % tabs.length : e.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
      if (next >= 0) { e.preventDefault(); switchTab(tabs[next].dataset.panel); tabs[next].focus(); }
    });
  });
  const folderInputs = [...document.querySelectorAll('[data-folder-field]')];
  folderInputs.forEach(input => input.addEventListener('input', () => {
    project.handover ||= {}; project.handover[input.dataset.folderField] = input.value; mark();
  }));
  function render() {
    folderInputs.forEach(input => { input.value = (project.handover || {})[input.dataset.folderField] || ''; });
    const list = $('recordList'); list.replaceChildren();
    $('recordCount').textContent = project.records.length + ' provider or document records';
    if (!project.records.length) list.append(node('p', 'Start with one bank, pension or document. You can leave gaps and come back.'));
    project.records.forEach(r => {
      const card = node('div', '', 'record');
      card.append(node('strong', r.id + ' · ' + (r.provider || 'Provider to find') + (r.product ? ' · ' + r.product : '')));
      card.append(node('p', 'Papers: ' + (r.documentLocation || 'To find')));
      card.append(node('p', 'Next: ' + (r.status || 'To find')));
      const b = node('button', 'Edit ' + r.id); b.type = 'button'; b.onclick = () => editRecord(r.id); card.append(b); list.append(card);
    });
    for (const group of Object.keys(groups)) renderRows(group);
  }
  function editRecord(id) {
    if (drafts.has('record') && !window.confirm('Discard the unfinished provider edit and open this record?')) return;
    drafts.delete('record');
    editing = id; const row = project.records.find(r => r.id === id) || {};
    $('recordForm').reset();
    for (const input of $('recordForm').querySelectorAll('[name]')) input.value = row[input.name] || (input.name === 'category' ? 'bank' : '');
    $('recordEditor').hidden = false; $('recordEditorTitle').textContent = id ? 'Edit ' + id : 'Add one provider or document';
    $('deleteRecord').hidden = !id; $('recordEditor').scrollIntoView({block: 'start'}); $('provider').focus();
  }
  $('addRecord').onclick = () => editRecord(null);
  $('recordForm').addEventListener('input', () => { drafts.add('record'); });
  $('recordForm').addEventListener('change', () => { drafts.add('record'); });
  $('cancelRecord').onclick = () => { drafts.delete('record'); $('recordEditor').hidden = true; editing = null; $('addRecord').focus(); };
  $('deleteRecord').onclick = () => {
    if (!editing || !window.confirm('Remove ' + editing + ' from this folder? Other records stay as they are.')) return;
    project = F.remove(project, editing); drafts.delete('record'); $('recordEditor').hidden = true; render(); mark(); tell('Record removed. Save your updated file.');
  };
  function obviousSecret(values) {
    return Object.values(values).some(v => typeof v === 'string' && /(?:password|passcode|pin|recovery code|seed phrase)\s*[:=]\s*\S+/i.test(v));
  }
  $('recordForm').onsubmit = e => {
    e.preventDefault(); const row = Object.fromEntries(new FormData(e.target));
    if (obviousSecret(row)) { tell('Remove the password or security code. Record where separate secure instructions are kept instead.'); return; }
    if (editing) row.id = editing;
    row.reviewed = new Date().toISOString().slice(0, 10);
    try { project = F.upsert(project, row); drafts.delete('record'); $('recordEditor').hidden = true; render(); mark(); tell('Record updated. Save your file when ready.'); }
    catch (error) { tell(error.message); }
  };
  const groups = {
    bills: {title: 'Bill', fields: {provider: 'Provider / bill', due: 'Due date or frequency', payment: 'Account record ID / who pays', action: 'Next step or agreed arrangement'}},
    tasks: {title: 'Task', fields: {action: 'What needs doing?', owner: 'Who is doing it?', due: 'Due date / trigger', status: 'Next step / progress'}},
    notifications: {title: 'Contact', fields: {provider: 'Organisation', date: 'Contact date', reference: 'Letter / secure reference location', status: 'Sent / reply / evidence requested / finished'}},
    gifts: {title: 'Gift', fields: {date: 'Date', recipient: 'Recipient / alias', description: 'Gift and approximate value', notes: 'Source of funds / retained use / papers location'}}
  };
  for (const [group, config] of Object.entries(groups)) {
    const form = $(group + 'Form');
    for (const [key, label] of Object.entries(config.fields)) {
      const wrap = document.createElement('div'), l = node('label', label), input = document.createElement('input');
      input.id = group + '_' + key; input.name = key; input.maxLength = 500; l.htmlFor = input.id; wrap.append(l, input); form.append(wrap);
    }
    const add = node('button', 'Add ' + config.title.toLowerCase()); add.type = 'submit'; form.append(add);
    let rowIndex = null;
    form.addEventListener('input', () => drafts.add(group));
    form.addEventListener('submit', e => {
      e.preventDefault(); const row = Object.fromEntries(new FormData(form));
      if (!Object.values(row).some(v => v.trim())) { tell('Add a detail first, or leave this section for later.'); return; }
      if (obviousSecret(row)) { tell('Remove security codes before adding this entry.'); return; }
      project[group] ||= [];
      if (rowIndex === null) project[group].push(row); else project[group][rowIndex] = {...project[group][rowIndex], ...row};
      form.cancelEdit(); renderRows(group); mark(); tell(config.title + ' recorded.');
    });
    form.editRow = index => {
      rowIndex = index;
      for (const input of form.querySelectorAll('input')) input.value = project[group][index][input.name] || '';
      add.textContent = 'Update ' + config.title.toLowerCase(); form.querySelector('input').focus();
    };
    form.cancelEdit = () => { rowIndex = null; drafts.delete(group); form.reset(); add.textContent = 'Add ' + config.title.toLowerCase(); };
    const cancel = node('button', 'Cancel edit'); cancel.type = 'button'; cancel.onclick = form.cancelEdit; form.append(cancel);
  }
  function renderRows(group) {
    const list = $(group + 'List'), config = groups[group]; list.replaceChildren();
    (project[group] || []).forEach((r, index) => {
      const card = node('div', '', 'record');
      for (const [key, label] of Object.entries(config.fields)) card.append(node('p', label + ': ' + (r[key] || 'To find')));
      const edit = node('button', 'Edit ' + config.title.toLowerCase()); edit.type = 'button'; edit.onclick = () => $(group + 'Form').editRow(index);
      const remove = node('button', 'Remove'); remove.type = 'button'; remove.onclick = () => { if (window.confirm('Remove this ' + config.title.toLowerCase() + '? An unfinished edit in this list will be cancelled.')) { $(group + 'Form').cancelEdit(); project[group].splice(index, 1); renderRows(group); mark(); } };
      card.append(edit, document.createTextNode(' '), remove); list.append(card);
    });
  }
  $('saveProject').onclick = () => {
    if (drafts.size) { tell('Keep or cancel the entry you are editing, then save your private file.'); return; }
    try {
      const raw = F.serialize(project); project.lastSaved = F.parse(raw).lastSaved;
      download('estate-planning-private.md', raw); dirty = false;
      $('saveState').textContent = 'File download requested. Keep it somewhere private and check it is in your Downloads.';
      tell('Next time, use Open saved file. This page does not keep a copy.');
    } catch (error) { tell(error.message); }
  };
  $('openProject').onclick = () => { $('projectFile').value = ''; $('projectFile').click(); };
  $('projectFile').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    if (file.size > 2000000) { tell('Choose a project smaller than 2 MB.'); return; }
    try {
      candidate = F.parse(await file.text());
      $('importSummary').textContent = 'Open ' + (candidate.handover?.name || candidate.ownerDisplayName || 'private project') + ': ' + candidate.records.length + ' provider records. Last saved: ' + (candidate.lastSaved || 'date not recorded') + '. This replaces the folder currently on this page.';
      $('importDialog').showModal();
    } catch (error) { candidate = null; tell(error.message); }
  };
  $('confirmImport').onclick = () => {
    if (!candidate) return; project = candidate; candidate = null; dirty = false; drafts.clear();
    $('importDialog').close(); $('recordEditor').hidden = true;
    Object.keys(groups).forEach(g => $(g + 'Form').cancelEdit()); render();
    $('saveState').textContent = 'Saved file opened. Your other will and legacy sections are kept in the project.'; tell('Folder opened. Continue wherever you like.');
  };
  $('cancelImport').onclick = () => { candidate = null; $('importDialog').close(); };
  function preparePrint(title, startOnly = false, professional = false) {
    if (drafts.size) { tell('Keep or cancel the entry you are editing before printing.'); return; }
    const out = $('printOutput'), h = project.handover || {}; out.replaceChildren();
    out.append(node('h1',title),node('p','Private · Prepared '+new Date().toLocaleDateString('en-GB')+' · England and Wales'));
    if (professional) out.append(node('p','Facts supplied by the family, with questions for professional review.'));
    function line(label,value) { out.append(node('p',label+': '+(value||'To find'))); }
    line('Prepared for',h.name||project.ownerDisplayName);
    for(const [label,key] of [['Original signed will','willLocation'],['Executor / first contact','executor'],['Backup contact','backup'],['Private papers','folderLocation'],['Immediate care / pets','care']]) line(label,h[key]);
    if(!startOnly) {
      line('Keeping bills paid',h.cashflow);
      out.append(node('h2','Providers and documents'));
      project.records.forEach(r=>{
        const card=node('div','','record');card.append(node('h3',r.id+' · '+(r.provider||'To find')));
        for(const [label,key] of [['Type','product'],['Last four','referenceLast4'],['Papers','documentLocation'],['Purpose','purpose'],['Value / date, if recorded','valuation'],['Contact','contact'],['Next step','status'],['Notes','notes']]) if(r[key])card.append(node('p',label+': '+r[key]));
        out.append(card);
      });
      for(const [group,config] of Object.entries(groups)) {
        if(!(project[group]||[]).length)continue;out.append(node('h2',group==='notifications'?'Contact log':group==='gifts'?'Gift records':group==='tasks'?'Action list':'Household bills'));
        project[group].forEach(row=>{const card=node('div','','record');for(const [key,label]of Object.entries(config.fields))if(row[key])card.append(node('p',label+': '+row[key]));out.append(card);});
      }
      out.append(node('h2','Wishes and questions'));
      for(const [label,key]of [['Funeral','funeral'],['Digital preservation','digital'],['Professional questions','professional'],['Next review','reviewDate']])line(label,h[key]);
    }
    out.append(node('p','Use the official provider procedures. This organiser does not grant account access or replace a legally signed will.'));
    document.body.classList.add('print-folder');window.print();
  }
  window.addEventListener('afterprint', () => document.body.classList.remove('print-folder'));
  $('printFolder').onclick = () => preparePrint('My Family Handover Folder');
  $('printStart').onclick = () => preparePrint('Start Here',true);
  $('downloadStart').onclick = () => download('family-start-here.md', F.startSheet(project));
  $('printBrief').onclick = () => preparePrint('Professional handover',false,true);
  $('clearFolder').onclick = () => {
    if (!window.confirm('Clear the folder on this page? Downloaded files are kept. Save first if you need these changes.')) return;
    project = F.blank(); dirty = false; drafts.clear(); $('recordEditor').hidden = true;
    Object.keys(groups).forEach(g => $(g + 'Form').cancelEdit()); render(); $('saveState').textContent = 'New blank folder.'; tell('The page is clear. Downloaded files have not been deleted.');
  };
  window.addEventListener('beforeunload', e => { if (dirty || drafts.size) { e.preventDefault(); e.returnValue = ''; } });
  render();
}());

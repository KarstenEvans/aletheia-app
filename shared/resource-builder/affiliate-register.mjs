// Aletheia affiliate-register 0.1 — optional Node 18+ build-time helper.
// No network, no account credentials, no automatic file writes/publication.
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const groups = ['programmes', 'collections', 'resources', 'offers'];
const read = async file => JSON.parse(await readFile(file, 'utf8'));
const fail = msg => { throw new Error(msg); };
function https(value) {
  if (typeof value !== 'string' || /[\s<>"'\\]/.test(value)) return false;
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && !!u.hostname;
  } catch { return false; }
}
function date(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d = new Date(value + 'T00:00:00Z');
  return !Number.isNaN(d.valueOf()) && d.toISOString().slice(0,10) === value;
}
function validate(reg) {
  if (reg?.schema !== 'aletheia-affiliate-register' || !date(reg.updated_at)) fail('Invalid register schema/date');
  for (const g of groups) {
    if (!Array.isArray(reg[g])) fail('Missing array: ' + g);
    const ids = new Set();
    for (const record of reg[g]) {
      if (!record || typeof record.id !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(record.id) || ids.has(record.id)) fail('Missing, invalid or duplicate ID: ' + g);
      ids.add(record.id);
      for (const [key,val] of Object.entries(record)) {
        if (/(?:password|secret|api_key|access_token|private_key)/i.test(key)) fail('Private credential field prohibited');
        if ((key === 'url' || key.endsWith('_url') || key === 'widget_script') && val != null && !https(val)) fail('Unsafe URL: ' + g + '/' + record.id + '/' + key);
        if (key.endsWith('_at') && val != null && !date(val)) fail('Invalid date: ' + record.id + '/' + key);
      }
    }
  }
  const programmes = new Set(reg.programmes.map(p=>p.id));
  for (const g of ['collections','offers']) {
    for (const record of reg[g]) if (record.program_id && !programmes.has(record.program_id)) fail('Unknown programme: ' + record.id);
  }
  return reg;
}
function stable(value) {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map(k=>[k,stable(value[k])]));
  return value;
}
function plan(current, proposal) {
  validate(current);
  if (!date(proposal?.as_of) || !proposal.upserts || typeof proposal.upserts !== 'object') fail('Expected as_of and upserts');
  const next = structuredClone(current), changes = [];
  for (const [g,records] of Object.entries(proposal.upserts)) {
    if (!groups.includes(g) || !Array.isArray(records)) fail('Unknown update group: ' + g);
    const seen = new Set();
    for (const record of records) {
      if (!record?.id || seen.has(record.id)) fail('Invalid or duplicate proposal ID');
      seen.add(record.id);
      const i = next[g].findIndex(r=>r.id===record.id);
      const merged = i < 0 ? record : {...next[g][i], ...record};
      if (i<0) { next[g].push(merged); changes.push({group:g,id:record.id,change:'ADD'}); }
      else if (JSON.stringify(stable(next[g][i]))!==JSON.stringify(stable(merged))) { next[g][i]=merged; changes.push({group:g,id:record.id,change:'REVIEW CHANGE'}); }
    }
  }
  if (changes.length) next.updated_at=proposal.as_of;
  validate(next);
  return {status:'DRAFT_ONLY',changes,proposed_register:next};
}
function audit(reg, asOf) {
  validate(reg);
  if (!date(asOf)) fail('Supply an explicit YYYY-MM-DD date');
  const stale = d => !date(d) || (Date.parse(asOf)-Date.parse(d))/86400000 > 30 || d>asOf;
  return {
    as_of:asOf,
    programmes:reg.programmes.map(p=>({id:p.id,status:p.status,check_public_link:stale(p.public_checked_at),check_attribution:stale(p.attribution_checked_at),note:p.review_note||''})),
    collection_count:reg.collections.length,
    collections_needing_widget_test:reg.collections.filter(c=>c.widget_live_verified!==true).map(c=>c.id),
    offer_count:reg.offers.length,
    evidence:'LOCAL REGISTER AUDIT ONLY; no live links, accounts or sales checked'
  };
}
function validISBN(s) {
  if (!/^(978|979)\d{10}$/.test(s)) return false;
  return [...s].reduce((sum,c,i)=>sum+Number(c)*(i%2?3:1),0)%10===0;
}
function books(input) {
  const records=Array.isArray(input)?input:input?.books;
  if (!Array.isArray(records) || !records.length) fail('Expected non-empty book array');
  const result = [], seen = new Map();
  for (const b of records) {
    const isbn=String(b.isbn13??'').replace(/[- ]/g,'');
    const description=typeof b.description==='string'?b.description.trim():'';
    if (!validISBN(isbn) || b.edition_verified!==true || !https(b.source_url) || !date(b.checked_at) || !description) fail('Missing verified ISBN, source, checked date or description: '+isbn);
    if (/^[=+\-@\t\r\n]/.test(description)) fail('Spreadsheet formula-like description rejected: '+isbn);
    if (seen.has(isbn)) {
      if (seen.get(isbn)!==description) fail('Conflicting descriptions for ISBN '+isbn);
      continue;
    }
    seen.set(isbn,description);
    result.push({isbn,description});
  }
  return result;
}
const csv = records => 'ISBN-13,description\r\n' + records.map(b=>'"'+b.isbn+'","'+b.description.replace(/"/g,'""')+'"').join('\r\n')+'\r\n';
const isbnList = records => records.map(b=>b.isbn).join('\n')+'\n';
function selfTest() {
  const fixture={schema:'aletheia-affiliate-register',updated_at:'2026-12-01',programmes:[{id:'one',public_checked_at:null}],collections:[],resources:[],offers:[]};
  assert.equal(validate(fixture),fixture);
  assert.throws(()=>validate({...fixture,programmes:[{id:'one',url:'javascript:alert(1)'}]}));
  assert.throws(()=>validate({...fixture,programmes:[{id:'one'},{id:'one'}]}));
  assert.equal(audit(fixture,'2026-12-21').programmes[0].check_public_link,true);
  assert.equal(plan(fixture,{as_of:'2026-12-21',upserts:{programmes:[{id:'one',note:'checked candidate'},{id:'two'}]}}).changes.length,2);
  assert.equal(fixture.programmes.length,1);
  assert.equal(plan(fixture,{as_of:'2026-12-21',upserts:{programmes:[{id:'one'}]}}).changes.length,0);
  const b={isbn13:'9780007279043',description:'A description, with "quotes".',edition_verified:true,source_url:'https://example.org/fixture',checked_at:'2026-12-21'};
  assert.equal(books([b,b]).length,1);
  assert.match(csv(books([b])),/"A description, with ""quotes""\."/);
  assert.equal(isbnList(books([b])),'9780007279043\n');
  assert.throws(()=>books([{...b,isbn13:'9780007279044'}]));
  assert.throws(()=>books([{...b,edition_verified:false}]));
  assert.throws(()=>books([{...b,description:'=1+1'}]));
  assert.throws(()=>books([b,{...b,description:'Different'}]));
  console.log('PASS: 14 local fixture assertions; no external or live tests');
}
const [command,a,b] = process.argv.slice(2);
try {
  if (command==='self-test') selfTest();
  else if (command==='audit') console.log(JSON.stringify(audit(await read(a),b),null,2));
  else if (command==='plan') console.log(JSON.stringify(plan(await read(a),await read(b)),null,2));
  else if (command==='bookshop-csv') process.stdout.write(csv(books(await read(a))));
  else if (command==='isbn-list') process.stdout.write(isbnList(books(await read(a))));
  else fail('Usage: self-test | audit REGISTER YYYY-MM-DD | plan REGISTER PROPOSAL | bookshop-csv BOOKS.json | isbn-list BOOKS.json');
} catch(error) { console.error('ERROR: '+error.message); process.exitCode=1; }

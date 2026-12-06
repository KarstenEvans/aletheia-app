'use strict';
const assert = require('node:assert/strict');
const F = require('../family-folder.js');
let count = 0;
function test(name, fn) { fn(); count++; console.log('PASS ' + name); }
const baseRow = {category:'pension',provider:'Fictional Pension',product:'Workplace',referenceLast4:'1234',documentLocation:'Blue folder',purpose:'Income',status:'To find',reviewed:''};
test('old v0.1 project survives with optional fields absent', () => {
  const old = {schema:'aletheia-make-a-will-private',version:'0.1',records:[],willAnswers:{beneficiary:'A'},legacyNotes:{plan:'Keep'},probateChecklist:{first:false}};
  const reopened = F.parse(F.serialize(old,'2026-12-06T12:00:00Z'));
  assert.deepEqual(reopened.willAnswers,old.willAnswers); assert.deepEqual(reopened.legacyNotes,old.legacyNotes);
});
test('safe unknown fields remain on round trip', () => {
  const p = F.blank(); p.future = {nested:['keep',3]}; p.records = [{id:'R003',...baseRow,schemeExtra:{keep:true}}];
  const q=F.parse(F.serialize(p)); assert.deepEqual(q.future,p.future); assert.deepEqual(q.records[0].schemeExtra,{keep:true});
});
test('two pension schemes at same provider remain independent', () => {
  let p=F.upsert(F.blank(),baseRow);p=F.upsert(p,{...baseRow,product:'Second scheme'});
  const before=JSON.stringify(p.records[1]);p=F.upsert(p,{...p.records[0],provider:'Changed'});
  assert.equal(JSON.stringify(p.records[1]),before); assert.equal(p.records[0].id,'R001');
});
test('IDs never reused after removing highest existing record', () => {
  let p=F.upsert(F.blank(),baseRow);p=F.remove(p,'R001');p=F.parse(F.serialize(p));p=F.upsert(p,baseRow);assert.equal(p.records[0].id,'R002');
});
test('invalid edit leaves original state untouched', () => {
  const p=F.upsert(F.blank(),baseRow), snapshot=JSON.stringify(p);
  assert.throws(()=>F.upsert(p,{...p.records[0],referenceLast4:'12345678'})); assert.equal(JSON.stringify(p),snapshot);
});
test('duplicate IDs and unknown categories rejected', () => {
  const p=F.upsert(F.blank(),baseRow); p.records.push({...p.records[0]}); assert.throws(()=>F.validate(p));
  p.records.pop();p.records[0].category='credential';assert.throws(()=>F.validate(p));
});
test('ambiguous and missing markers rejected', () => {
  const raw=F.serialize(F.blank());assert.throws(()=>F.parse(raw+F.BEGIN));assert.throws(()=>F.parse(raw.replace(F.END,'')));
});
test('marker-like content is escaped in summary and JSON without losing data', () => {
  const p=F.upsert(F.blank(),{...baseRow,provider:F.BEGIN,notes:F.END});const q=F.parse(F.serialize(p));
  assert.equal(q.records[0].provider,F.BEGIN); assert.equal(q.records[0].notes,F.END);
});
test('HTML remains text data, not HTML interpolation', () => {
  const p=F.upsert(F.blank(),{...baseRow,provider:'<img src=x onerror=alert(1)>'});
  assert.equal(F.parse(F.serialize(p)).records[0].provider,'<img src=x onerror=alert(1)>');
  assert(!F.summary(p).includes('<img'));
});
test('prototype keys and unsupported versions rejected', () => {
  const p=F.blank();p.version='2';assert.throws(()=>F.validate(p));
  const q=JSON.parse('{"schema":"aletheia-make-a-will-private","version":"0.1","records":[],"__proto__":{"x":1}}');assert.throws(()=>F.validate(q));
  assert.equal({}.x,undefined);
});
test('bad field types and oversized input rejected', () => {
  const p=F.blank();p.handover={name:42};assert.throws(()=>F.validate(p));assert.throws(()=>F.parse('x'.repeat(2000001)));
});
test('Start Here omits providers and balances', () => {
  const p=F.upsert(F.blank(),{...baseRow,provider:'PrivateBank',notes:'123 pounds'});p.handover={name:'Alex Fictional',willLocation:'Solicitor',executor:'Chosen contact'};
  const s=F.startSheet(p);assert(s.includes('Alex Fictional'));assert(s.includes('Solicitor'));assert(!s.includes('PrivateBank'));assert(!s.includes('123 pounds'));
});
test('IHT uses sixth calendar month end across years and leap years', () => {
  assert.equal(F.ihtDate('2026-01-01'),'2026-07-31');assert.equal(F.ihtDate('2026-01-31'),'2026-07-31');
  assert.equal(F.ihtDate('2026-12-06'),'2027-06-30');assert.equal(F.ihtDate('2027-08-31'),'2028-02-29');assert.equal(F.ihtDate('2026-08-31'),'2027-02-28');
});
test('registration and reference periods use their own supplied trigger', () => {
  assert.equal(F.addDays('2026-12-29',5),'2027-01-03');assert.equal(F.addDays('2028-02-01',28),'2028-02-29');
  assert.equal(F.addDays('2026-02-30',5),'');assert.equal(F.ihtDate('garbage'),'');
});
console.log(count + ' data and date tests passed.');

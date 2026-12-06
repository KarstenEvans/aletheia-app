(function () {
  'use strict';
  const F = window.FamilyFolder, $ = id => document.getElementById(id);
  const displayDate = iso => iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'}) : '';
  function updateDates() {
    const death = $('deathDate').value, examiner = $('examinerDate').value, ref = $('referenceDate').value;
    $('ihtResult').textContent = death ? 'Normal IHT payment date, if tax is due: ' + displayDate(F.ihtDate(death)) : '';
    $('registrationResult').textContent = examiner ? 'Five days after confirmation: ' + displayDate(F.addDays(examiner, 5)) : '';
    $('referenceResult').textContent = ref ? '28 days after issue: ' + displayDate(F.addDays(ref, 28)) + '. Use the reference before it expires.' : '';
  }
  ['deathDate','examinerDate','referenceDate'].forEach(id => $(id).addEventListener('input', updateDates));
  $('printGuide').onclick = () => { document.querySelectorAll('details.reading').forEach(d => { d.dataset.wasOpen = String(d.open); d.open = true; }); window.print(); };
  window.addEventListener('afterprint', () => document.querySelectorAll('[data-was-open]').forEach(d => { d.open = d.dataset.wasOpen === 'true'; delete d.dataset.wasOpen; }));
  document.querySelectorAll('[data-copy-letter]').forEach(button => button.addEventListener('click', async () => {
    const source = $(button.dataset.copyLetter);
    try { await navigator.clipboard.writeText(source.textContent); $('letterStatus').textContent = 'Letter copied. Replace the brackets and check it before sending.'; }
    catch (_) {
      const range = document.createRange(); range.selectNodeContents(source); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
      $('letterStatus').textContent = 'The letter is selected. Use your browser’s Copy command, or download the letters above.';
    }
  }));
  $('saveWorkPlan').onclick = () => {
    const p = F.blank();
    p.executorDates = {death: $('deathDate').value, medicalExaminerConfirmation: $('examinerDate').value, tellUsOnceReferenceIssued: $('referenceDate').value};
    p.probateChecklist = {};
    document.querySelectorAll('[id^=task_]').forEach(input => {
      const title = document.querySelector('label[for="' + input.id + '"]').textContent;
      p.probateChecklist[input.id] = input.checked;
      p.tasks.push({action:title, owner:'', due:'', status:input.checked ? 'Reviewed - check outstanding details' : 'To do'});
    });
    const due = F.ihtDate(p.executorDates.death);
    if(due) p.tasks.push({action:'Check and pay Inheritance Tax if due',owner:'',due,status:'Check applicability'});
    const reg = F.addDays(p.executorDates.medicalExaminerConfirmation, 5);
    if(reg) p.tasks.push({action:'Register death: confirm route with registrar',owner:'',due:reg,status:'To do'});
    const ref = F.addDays(p.executorDates.tellUsOnceReferenceIssued, 28);
    if(ref) p.tasks.push({action:'Use Tell Us Once before reference expires',owner:'',due:ref,status:'To do'});
    const url = URL.createObjectURL(new Blob([F.serialize(p)], {type:'text/markdown;charset=utf-8'}));
    const a = document.createElement('a'); a.href = url; a.download = 'executor-work-plan.md'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1500);
    $('workStatus').textContent = 'Work plan download requested. Open this file in My family folder to add contacts, bills and tasks.';
  };
}());

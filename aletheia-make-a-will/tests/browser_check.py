"""Local Chromium acceptance checks, fictional data only. Start http.server on 8765."""
import asyncio, json, re, os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from playwright.async_api import async_playwright
ROOT=Path(__file__).resolve().parents[1]
BASE='http://127.0.0.1:8765/aletheia-make-a-will/'
OUT=Path('/tmp/aletheia-will-qa');OUT.mkdir(exist_ok=True)
async def main():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch(executable_path=os.environ.get('ALETHEIA_TEST_CHROMIUM') or None, args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process'])
  context=await browser.new_context(accept_downloads=True,viewport={'width':1280,'height':900})
  page=await context.new_page();errors=[];requests=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('dialog',lambda dialog:dialog.accept())
  page.on('request',lambda r:requests.append(r.url))
  await page.goto(BASE+'aletheia-make-a-will-handover.htm')
  await page.locator('#f_name').fill('Alex Fictional')
  await page.locator('#f_willLocation').fill('Solicitor - fictional example')
  await page.locator('#f_executor').fill('Chosen contact')
  await page.locator('[data-panel=providers]').click()
  async def add_pension(product):
   await page.locator('#addRecord').click();await page.locator('#category').select_option('pension')
   await page.locator('#provider').fill('Fictional Pensions');await page.locator('#product').fill(product)
   await page.locator('#referenceLast4').fill('1234');await page.get_by_role('button',name='Keep this record',exact=True).click()
  await add_pension('First scheme');await add_pension('Second scheme')
  assert await page.locator('#recordList .record').count()==2
  await page.get_by_role('button',name='Edit R001',exact=True).click();await page.locator('#provider').fill('Cancelled change');await page.locator('#saveProject').click();assert 'Keep or cancel' in await page.locator('#folderStatus').inner_text();await page.locator('#cancelRecord').click()
  assert 'Cancelled change' not in await page.locator('#recordList').inner_text()
  await page.get_by_role('button',name='Edit R001',exact=True).click();await page.locator('#documentLocation').fill('Green folder');await page.get_by_role('button',name='Keep this record',exact=True).click()
  async with page.expect_download() as di:await page.locator('#saveProject').click()
  dl=await di.value;await dl.save_as(OUT/'fictional-project.md')
  raw=(OUT/'fictional-project.md').read_text();assert 'Second scheme' in raw and 'Green folder' in raw
  await page.reload();await page.locator('#projectFile').set_input_files(OUT/'fictional-project.md')
  await page.locator('#confirmImport').click();assert await page.locator('#f_name').input_value()=='Alex Fictional'
  await page.locator('[data-panel=providers]').click();assert await page.locator('#recordList .record').count()==2
  await page.locator('#projectFile').set_input_files({'name':'broken.md','mimeType':'text/markdown','buffer':b'broken'})
  await page.wait_for_function("document.getElementById('folderStatus').textContent.includes('missing or repeated')");assert 'missing or repeated' in await page.locator('#folderStatus').inner_text();assert await page.locator('#recordList .record').count()==2
  # Injected content is imported as text and must never become DOM markup.
  bad=raw.replace('Fictional Pensions','<img src=x onerror=window.fixtureAttack=1>')
  await page.locator('#projectFile').set_input_files({'name':'text-only.md','mimeType':'text/markdown','buffer':bad.encode()});await page.locator('#confirmImport').click()
  assert await page.locator('#recordList img').count()==0
  assert await page.evaluate('window.fixtureAttack') is None
  await page.locator('[data-panel=bills]').click();await page.locator('#bills_provider').fill('Fictional electricity');await page.locator('#bills_payment').fill('R001');await page.get_by_role('button',name='Add bill',exact=True).click()
  assert 'Fictional electricity' in await page.locator('#billsList').inner_text()
  await page.locator('#bills_provider').fill('Fictional water');await page.get_by_role('button',name='Add bill',exact=True).click()
  await page.locator('#billsList .record').nth(1).get_by_role('button',name='Edit bill',exact=True).click()
  await page.locator('#billsList .record').nth(0).get_by_role('button',name='Remove',exact=True).click()
  await page.locator('#bills_provider').fill('Fictional gas');await page.get_by_role('button',name='Add bill',exact=True).click()
  assert await page.locator('#billsList .record').count()==2
  assert 'Fictional water' in await page.locator('#billsList').inner_text() and 'Fictional gas' in await page.locator('#billsList').inner_text()
  await page.locator('[data-panel=start]').click();await page.screenshot(path=str(OUT/'folder-desktop.png'),full_page=True)
  await page.evaluate('window.print=()=>{}');await page.locator('#printStart').click()
  assert 'Fictional Pensions' not in await page.locator('#printOutput').inner_text()
  await page.pdf(path=str(OUT/'start-sheet.pdf'),format='A4')
  await page.evaluate("document.body.classList.remove('print-folder')")
  assert not [r for r in requests if not r.startswith('http://127.0.0.1:8765/')]
  # Accessible narrow layout, tab navigation and enlarged type.
  await page.set_viewport_size({'width':320,'height':800});await page.emulate_media(reduced_motion='reduce')
  await page.evaluate("document.documentElement.style.fontSize='200%'")
  assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  await page.evaluate("document.documentElement.style.fontSize=''")
  await page.screenshot(path=str(OUT/'folder-mobile.png'),full_page=True)
  await page.locator('#tab_start').focus();await page.keyboard.press('ArrowRight');assert await page.locator('#tab_providers').get_attribute('aria-selected')=='true'
  # Original launch and all four local question paths remain usable.
  await page.set_viewport_size({'width':1280,'height':900})
  await page.goto(BASE+'aletheia-make-a-will.htm');await page.locator('#aiLaunch').wait_for(state='visible')
  await page.wait_for_function('!document.getElementById("aiLaunch").disabled')
  await page.locator('#offlineQuestions summary').click()
  for section in ['will','handover','probate','legacy']:
   await page.locator('[data-section='+section+']').click();assert (await page.locator('#question').inner_text()).strip()
  await page.evaluate('() => { window.openCalls=[]; window.open=(...args)=>{window.openCalls.push(args);return null}; }')
  await page.locator('#aiLaunch').click();assert await page.evaluate('window.openCalls.length')==1, (await page.evaluate('window.openCalls'),await page.locator('#aiStatus').inner_text(),errors)
  assert await page.locator('#aiManual').is_visible()
  assert '## 9. Accepted 6 December 2026' in await page.locator('#aiManualText').input_value()
  await page.screenshot(path=str(OUT/'main-desktop.png'),full_page=True)
  await page.get_by_role('link',name='Prepare my family folder',exact=True).click();assert page.url.endswith('handover.htm')
  # Guide date triggers and downloadable work plan.
  await page.goto(BASE+'aletheia-make-a-will-executor.htm');await page.locator('#deathDate').fill('2026-12-06');await page.locator('#examinerDate').fill('2026-12-10');await page.locator('#referenceDate').fill('2026-12-12')
  assert '30 June 2027' in await page.locator('#ihtResult').inner_text()
  assert '15 December 2026' in await page.locator('#registrationResult').inner_text()
  assert '9 January 2027' in await page.locator('#referenceResult').inner_text()
  async with page.expect_download() as di:await page.locator('#saveWorkPlan').click()
  dl=await di.value;await dl.save_as(OUT/'work-plan.md');assert '2027-06-30' in (OUT/'work-plan.md').read_text()
  assert await page.locator('[data-copy-letter]').count()==12
  await page.screenshot(path=str(OUT/'guide-desktop.png'),full_page=True)
  await page.set_viewport_size({'width':320,'height':800});assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  await page.screenshot(path=str(OUT/'guide-mobile.png'),full_page=True)
  # Resource layout; marketing script intentionally blocked in QA.
  await page.route('https://www.dwin2.com/**',lambda route:route.abort())
  await page.goto(BASE+'aletheia-make-a-will-rsc.htm');assert await page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  await page.screenshot(path=str(OUT/'resources-mobile.png'),full_page=True)
  assert not errors,errors
  print('PASS: real Chromium save/open, isolated edits/cancel, atomic bad import, text injection, bills, private requests, low-detail print, 320px/200% layout, keyboard tabs, four original modules, full-source single-open launch/fallback, date planner and 12 letters.')
  print('Screenshots and fictional downloads:',OUT)
  await browser.close()
server=ThreadingHTTPServer(('127.0.0.1',8765),functools.partial(SimpleHTTPRequestHandler,directory=str(ROOT.parent)))
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
 asyncio.run(main())
finally:
 server.shutdown()

"""Run with Python 3, Playwright and Chromium. Tests use disposable example inputs, not participant data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, hashlib, os, sys
root=Path(__file__).resolve().parent
app=root/'E2D_Assessment_Tool_v3_1.html'
results=[]
def check(name, test):
    results.append({'name':name,'pass':bool(test)})
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),headless=True)
    page=browser.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
    errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.set_content(app.read_text(),wait_until="load")
    check('Initial incomplete assessment blocked',page.locator('#result').get_attribute('data-state')=='blocked')
    check('Optional criteria hidden initially',page.locator('#row_v1').is_hidden())
    check('Hidden review gaps still counted', 'additional review items' in page.locator('#result').inner_text())
    page.locator('#toggleOptional').click()
    check('Expanded mode reveals all 14 criteria',page.locator('.criterion:visible').count()==14)
    page.locator('#toggleOptional').click()
    check('Compact mode hides optional criteria',page.locator('#row_v1').is_hidden())
    page.locator('#result button').filter(has_text='Expected benefits').click()
    check('Direct navigation expands hidden criterion and focuses it',page.locator('#row_v1').is_visible() and page.evaluate('document.activeElement.id')=='s_v1')
    # All fields populated programmatically with explicitly non-research test entries.
    d=page.evaluate('''()=>{let d=gather();for(const [k] of [...fields,...decisionFields])if(k!=='gate')d[k]='QA test reference';Object.assign(d,{gate:'B',date:'2026-12-07',mandatory:'met',risk:'low',reversibility:'yes',review:'no',actual:'Defer',riskAcceptance:'accepted',riskAcceptanceRef:'QA acceptance reference',nextOwner:'QA responsible role',deadline:'2026-12-08',reviewDate:'2026-12-09',retainedValidation:'QA retained validation'});for(const [k,,,req] of items)d.checks[k]={status:req.includes('B')?'met':'na',note:'QA reference'};return d;}''')
    def upload(d):
        page.locator('#load').set_input_files({'name':'qa.json','mimeType':'application/json','buffer':json.dumps(d).encode()});page.wait_for_function("document.querySelector('#message').textContent.includes('imported')")
    upload(d)
    check('Complete V3 Gate B record ready for human review',page.locator('#result').get_attribute('data-state')=='ready')
    page.locator('#riskAcceptance').select_option('pending')
    check('Pending acceptance blocks otherwise complete B record',page.locator('#result').get_attribute('data-state')=='blocked')
    page.locator('#actual').select_option('Approve within scope')
    check('Human approval conflict displayed', 'Warning: recorded human approval conflicts' in page.locator('#result').inner_text())
    page.locator('#makeReport').click()
    check('Full report includes acceptance and warning','Residual risk acceptance: pending' in page.locator('#report').inner_text() and 'WARNING:' in page.locator('#report').inner_text())
    with page.expect_download() as download:page.locator('#save').click()
    obj=json.loads(Path(download.value.path()).read_text())
    check('JSON export retains new fields and version',obj['version']=='3.1' and obj['riskAcceptance']=='pending' and obj['deadline']=='2026-12-08')
    with page.expect_download() as download:page.locator('#briefExport').click()
    text=Path(download.value.path()).read_text()
    check('Handover export includes deadline and blockers','2026-12-08' in text and 'Residual risk ownership acceptance unresolved' in text)
    with page.expect_download() as download:page.locator('#textExport').click()
    check('Full text report exported','HANDOVER AND ACCEPTANCE' in Path(download.value.path()).read_text())
    legacy=dict(d,version='2.0');[legacy.pop(k,None) for k in ('riskAcceptance','riskAcceptanceRef','nextOwner','deadline','reviewDate','retainedValidation')]
    upload(legacy)
    check('Legacy import does not infer acceptance',page.locator('#riskAcceptance').input_value()=='' and page.locator('#result').get_attribute('data-state')=='blocked')
    check('Legacy warning displayed','Legacy assessment imported' in page.locator('#message').inner_text())
    for case,expected in [('A','ready'),('B','blocked'),('C','blocked')]:
        upload(json.loads((root/'examples'/f'{case}.json').read_text()))
        check('Gate D '+case,page.locator('#result').get_attribute('data-state')==expected)
        if case=='B':
            with page.expect_download() as download:page.locator('#briefExport').click()
            brief=Path(download.value.path()).read_text()
            check('Conflict first', 'HOLD ACTION' in brief.splitlines()[1] and 'QA-DEC' in brief)
    page.set_viewport_size({'width':390,'height':844})
    check('Mobile viewport no horizontal overflow',page.evaluate('document.documentElement.scrollWidth<=innerWidth'))
    check('No browser JavaScript errors',not errors)
    browser.close()
result={'sha256':hashlib.sha256(app.read_bytes()).hexdigest(),'results':results,'errors':errors}
(root/'E2D_Browser_Check_Results.json').write_text(json.dumps(result,indent=2))
for r in results:print('PASS' if r['pass'] else 'FAIL',r['name'])
print(sum(r['pass'] for r in results),'/',len(results));sys.exit(0 if all(r['pass'] for r in results) else 1)

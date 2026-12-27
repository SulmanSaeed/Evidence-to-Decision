global.window={}

const $=id=>document.getElementById(id),esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cases=[
['Production scale-up','Can 50 parts become 10,000?','A supplier has approval for a 50-part trial. The buyer wants to place a full order using the same drawing. Does the original approval still apply?','Sensor bracket','parts',50,10000,'Run the trial','Check order scope','Process capability','Scale to 10,000','scale'],
['Mounting hole','Does the old test still apply?','A mounting hole moves 4 mm to clear the housing. The existing vibration test covers only revision A. Change the drawing and inspect the evidence.','Mounting plate','samples',5,5,'Prototype build','Check revision','Vibration test','Move hole 4 mm','revision'],
['Missing owner','Who owns the pilot on Monday?','A four-week check of ten fictional funds retains all manual controls. The accountable lead has moved departments. Can a recorded approval stand alone?','Workflow pilot','funds',10,10,'Pilot review','Check accountability','Pilot verification','Remove owner','owner'],
['Conflicting data','Can both reports be right?','A nominal polymer simulation supports a trial. A supplier reports a 12% viscosity shift at the upper temperature limit. Inspect how the conflicting evidence affects the trial.','Polymer trial','samples',12,12,'Material trial','Compare sources','Batch test','Change batch','conflict'],
['Complete record','What changes at higher risk?','A limited trial has supporting evidence and an accountable owner. Increase the consequences of failure and examine the review requirement.','Inspection pilot','checks',20,20,'Trial review','Review necessity','Pilot evidence','Raise consequence','high']]
const init={scale:false,revision:false,owner:true,conflict:false,high:false,review:false,accept:true,mandatory:true,evidence:'Met',authority:true,irreversible:false}
const labels={scale:'Larger request',revision:'Revision B',owner:'Owner assigned',conflict:'Conflicting source',high:'High consequence',review:'Independent review completed',accept:'Risk acceptance recorded',mandatory:'Required controls met',evidence:'Evidence',authority:'Decision maker identified',irreversible:'Irreversible commitment'}
let n=0,x={...init},base={...init},hist=[],m='d',custom=null
function cfg(){return cases[n]}
function judge(s,c,action='request'){
 const issues=[],add=(node,why,fix)=>issues.push({node,why,fix})
 const physical=action!=='desk',large=action==='request'&&s.scale,amount=large?c[6]:c[5]
 if(large&&amount>c[5])add(0,'The request exceeds the '+c[5]+' '+c[4]+' recorded limit.','Define and review the expanded scope separately.')
 if(!s.authority)add(3,'Decision maker unidentified.','Record who made the decision.')
 if(!s.owner)add(3,'No accountable owner.','Assign the accountable role and confirm acceptance.')
 if(!s.mandatory)add(2,'Required controls unresolved.','Resolve applicable controls and document the checks.')
 if(physical){
 if(s.evidence!=='Met')add(1,c[9]+' is '+s.evidence.toLowerCase()+'.','Obtain complete evidence for this action.')
 if(s.revision)add(1,c[9]+' covers revision A only.','Establish applicability to B or repeat the affected check.')
 if(large&&amount>c[5])add(1,'Evidence does not cover the larger quantity.','Verify '+c[9].toLowerCase()+' at the requested scale.')
 if(s.conflict)add(1,'The new observation conflicts with the recorded source.','Reconcile both sources and reassess applicability.')
 if((s.high||s.irreversible||large)&&!s.review)add(2,'Independent review outstanding for elevated risk or expansion.','Complete an independent review for the proposed scope.')
 if(!s.accept||s.revision||s.conflict||large||s.high||s.irreversible)add(3,!s.accept?'Risk acceptance pending.':'Previous acceptance covers only the original conditions.','Document acceptance for the revised conditions before any action.')
 }
 return {issues,amount,status:!issues.length?'Ready for human review':issues.every(i=>i.node===3)&&s.owner&&s.authority?'Handover pending':'Hold for reassessment'}
}
function deltas(a,b){return Object.keys(init).filter(k=>a[k]!==b[k]).map(k=>labels[k]+' · '+val(a[k])+' → '+val(b[k]))}
function val(v){return typeof v==='boolean'?(v?'Yes':'No'):v}
function set(k,v){hist.push({...x});x={...x,[k]:v};render()}
function undo(){if(hist.length){x=hist.pop();render()}}
function reset(){hist=[];x={...base};render()}
function choose(i){n=Number(i);base={...(n===5?custom:init)};reset()}
function shock(){let k=cfg()[11];set(k,!x[k])}
function mode(v){m=v;let pro=v==='p';for(let id of ['hero','bar','lab','case'])$(id).hidden=pro;$('pro').hidden=!pro;for(let id of ['d','e','p'])$(id).className=id===v?'on':'';render()}
function box(title,content){$('options').innerHTML='<h2>'+title+'</h2>'+content;if(!$('modal').open)$('modal').showModal();$('modal').scrollTop=0}
function closeBox(){$('modal').close()}
function badge(a){return '<span class="tag '+(a.issues.length?(a.status.includes('pending')?'warn':'bad'):'')+'">'+a.status+'</span>'}
function picture(c,a){
let red=a.issues.length?'#ffab88':'#79f7cd',p=x.revision?232:195
return `<svg viewBox="0 0 430 248" role="img" aria-label="Fictional ${esc(c[3])} scope diagram"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M0 20V0H20" stroke="#89cde0" opacity=".19" fill="none"/></pattern><linearGradient id="metal" x2=".6" y2="1"><stop stop-color="#bbecf5"/><stop offset=".48" stop-color="#649ec2"/><stop offset="1" stop-color="#285677"/></linearGradient><path id="plate" fill-rule="evenodd" d="M18 0H245Q263 0 263 18V138Q263 156 245 156H18Q0 156 0 138V18Q0 0 18 0 M26 31a13 13 0 1 0 26 0a13 13 0 1 0 -26 0 M${p-13} 31a13 13 0 1 0 26 0a13 13 0 1 0 -26 0 M26 124a13 13 0 1 0 26 0a13 13 0 1 0 -26 0 M210 124a13 13 0 1 0 26 0a13 13 0 1 0 -26 0 M98 57h66a20 20 0 0 1 0 40H98a20 20 0 0 1 0 -40"/></defs><rect width="430" height="248" fill="url(#grid)"/>
${n<2||n===3?`<g transform="matrix(1 -.34 .63 .62 35 115)" stroke="#c9f5ff" stroke-width="1.4"><use href="#plate" transform="translate(-11 17)" fill="#214668"/><use href="#plate" fill="url(#metal)"/><circle cx="${p}" cy="31" r="22" fill="none" stroke="${red}" stroke-width="3"/>${x.revision?'<circle cx="195" cy="31" r="16" stroke-dasharray="5 4" fill="none"/>':''}</g><path d="M${55+p} ${134-p*.34} V24H350" fill="none" stroke="${red}"/>`:`<g stroke="${red}" stroke-width="2" fill="#183a54"><path d="M78 122L210 66L345 122L210 185Z" fill="none" stroke-dasharray="6 4"/>${[[78,122],[210,66],[345,122],[210,185]].map(([u,v],i)=>`<circle cx="${u}" cy="${v}" r="31"/><text x="${u}" y="${v+5}" font-size="13" text-anchor="middle" stroke="none" fill="white">${['Scope','Proof','Check','Owner'][i]}</text>`).join('')}</g>`}
<g font-family="monospace" font-size="14" fill="${red}"><text x="355" y="28">REV ${x.revision?'B':'A'}</text><text x="416" y="234" text-anchor="end">${a.amount.toLocaleString('en-GB')} ${esc(c[4])} requested</text></g></svg>`}
function pick(k,label,yes,no,abnormal){return '<button class="pick '+(abnormal?'active':'')+'" onclick="set(\''+k+'\',!x.'+k+')" aria-pressed="'+x[k]+'">'+label+'<span>'+esc(x[k]?yes:no)+'</span></button>'}
function render(){
const c=cfg(),a=judge(x,c),changed=x[c[11]]!==base[c[11]],delta=deltas(base,x)
$('case').innerHTML=cases.map((v,i)=>'<option value="'+i+'" '+(i===n?'selected':'')+'>'+esc(v[0])+'</option>').join('')
$('hero').innerHTML=`<div class="intro"><div class="eyebrow">Fictional case · ${esc(c[3])}</div><h1>${esc(c[1])}</h1><p>${esc(c[2])}</p><div class="row"><button class="shock" onclick="shock()">${changed?'Reverse stress test':'⚡ '+esc(c[10])}</button><button class="reset" onclick="reset()">Reset</button></div></div>`+picture(c,a)
$('bar').innerHTML=`<div><div><small>Original record · Rev A</small><strong>${n===5?'Proposed':'Approved'} · ${c[5]} ${esc(c[4])}</strong></div><div class="right"><small>Current request · ${a.amount.toLocaleString('en-GB')} ${esc(c[4])} · Rev ${x.revision?'B':'A'}</small><strong>${badge(a)} ${a.issues.length?' · '+a.issues.length+' gaps':''}</strong></div><button class="why" onclick="why()">Explain result</button></div>`
$('guide').innerHTML=m==='d'?'<div class="hint">'+esc(!delta.length?'Try the highlighted change above. Then select a step below to inspect its rules.':a.issues.length?a.issues[0].why+' '+a.issues[0].fix:'The selected checks pass. An authorised person still needs to review the decision.')+'</div>':''
let summary=[a.amount+' '+c[4]+' · '+(x.high?'High':'Medium')+' risk',x.conflict?'Conflicting records':x.revision?'Revision mismatch':x.scale?'Outside scope':x.evidence,!x.mandatory?'Unresolved':x.review?'Review complete':x.high||x.scale||x.irreversible?'Review due':'Controls met',!x.owner?'Vacant':!x.authority?'Decider missing':a.issues.some(i=>i.node===3)?'Acceptance due':'Accepted']
$('map').innerHTML=['Requested action','Evidence','Controls','Accountability'].map((l,i)=>{let bad=a.issues.some(v=>v.node===i);return '<button class="'+(bad?'gap':'')+'" onclick="why('+i+')"><b>'+(bad?'!':'✓')+'</b>'+l+'<small>'+esc(summary[i])+'</small></button>'}).join('')
let more=m==='e'
$('controls').innerHTML='<article><h3>Action &amp; risk</h3>'+(c[6]>c[5]?pick('scale','Quantity',c[6],c[5],x.scale):'')+pick('revision','Revision','B','A',x.revision)+pick('high','Consequence','High','Medium',x.high)+(more?pick('irreversible','Commitment','Irreversible','Reversible',x.irreversible):'')+'</article><article><h3>Evidence &amp; controls</h3><label>'+esc(c[9])+'<select onchange="set(\'evidence\',this.value)">'+['Met','Partial','Missing'].map(v=>'<option '+(v===x.evidence?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'+pick('conflict','Sources','Conflict','Consistent',x.conflict)+pick('mandatory','Controls','Met','Open',!x.mandatory)+'</article><article><h3>Review &amp; handover</h3>'+pick('owner','Owner','Assigned','Vacant',!x.owner)+pick('accept','Baseline acceptance','Recorded','Pending',!x.accept)+pick('review','Independent review','Done','Open',!x.review&&(x.high||x.scale||x.irreversible))+(more?pick('authority','Decision maker','Known','Unknown',!x.authority):'')+'</article>'
$('gaps').innerHTML=a.issues.length?'<article><h2>What needs to change?</h2>'+issueText(a.issues)+'</article>':''
$('alternatives').innerHTML='<article><h2>Which actions can still be reviewed?</h2><p class="sub">Each row runs its own checks. No automatic fallback or approval.</p>'+alternates(x,c).map(([t,r])=>'<div class="line"><div class="row"><strong>'+esc(t)+'</strong>'+badge(r)+'</div><p class="sub">'+esc(r.issues.map(i=>i.why).join(' ')||'All selected prerequisites recorded.')+'</p></div>').join('')+'</article>'
$('undo').disabled=!hist.length
}
function alternates(s,c){return [['Discuss the evidence at a desk review',judge(s,c,'desk')],['Original quantity · '+c[5]+' '+c[4]+' at current revision',judge(s,c,'trial')],['Current request · '+c[7],judge(s,c)]]}
function issueText(list){return list.map(i=>'<div class="line"><strong>'+esc(i.why)+'</strong><p>'+esc(i.fix)+'</p></div>').join('')}
function why(i){let a=judge(x,cfg()),issues=a.issues.filter(v=>i===undefined||i===v.node);box('How this result was reached','<p>'+esc(['Quantity must fit the original documented scope.','The record must be complete, consistent and applicable to the quantity and revision.','Mandatory controls must be met. Expanded, high-consequence or irreversible requests require independent review.','Identify the decision maker and owner. Risk acceptance must cover the request. A changed scope, revision, risk or source conflict requires a new review.'][i]||'Every required condition must hold. A single gap is enough to withhold a ready result.')+'</p>'+(issueText(issues)||'<p>These checks pass for this record.</p>')+'<button onclick="sources()">Inspect evidence</button>')}
function sources(){let c=cfg();box('Evidence register','<p>'+esc(c[9])+' · '+esc(x.evidence)+'</p><p>Declared coverage · '+esc(c[3])+' · Revision A · up to '+c[5]+' '+esc(c[4])+'.</p><p>Requested · Revision '+(x.revision?'B':'A')+' · '+judge(x,c).amount+' '+esc(c[4])+'.</p><p>'+esc(n===5?c[8]:'Model assumption · the test reference applies only to the original configuration and quantity.')+'</p>'+issueText(judge(x,c).issues.filter(v=>v.node===1))+'<p>These checks compare declared limits. They cannot authenticate a test or infer which engineering tolerances are safe.</p>')}
function sensitivity(){let c=cfg(),a=judge(x,c);box('Change one condition','<p>Each row holds everything else fixed. Select a change to try it. Counts show rule gaps, not risk scores.</p>'+Object.keys(init).filter(k=>k!=='scale'||c[6]>c[5]).map(k=>{let v=k==='evidence'?(x[k]==='Met'?'Missing':'Met'):!x[k],r=judge({...x,[k]:v},c);return '<div class="line"><button onclick="closeBox();set(\''+k+'\','+esc(JSON.stringify(v))+')">'+labels[k]+' → '+val(v)+'</button> '+badge(r)+'<p class="sub">'+a.issues.length+' → '+r.issues.length+' gaps · '+esc(r.issues.filter(i=>!a.issues.some(j=>j.why===i.why)).map(i=>i.why).join(' ')||'No new gaps')+'</p></div>'}).join(''))}
function compare(){let c=cfg();box('Before and after','<p>Starting record '+badge(judge(base,c))+'</p><p>Current request '+badge(judge(x,c))+'</p><p>'+esc(deltas(base,x).join(' • ')||'No net change')+'</p><h3>Session history</h3>'+hist.map((s,i)=>'<div class="line">'+(i+1)+'. '+esc(deltas(s,hist[i+1]||x).join(', '))+' <button onclick="restore('+i+')">Restore before change</button></div>').join('')+'<p class="sub">Switching cases or resetting clears this history. Export for a permanent copy.</p>')}
function restore(i){x=hist[i];hist=hist.slice(0,i);closeBox();render()}
function builder(){box('Create a fictional case',`<form id="create"><p>Use a quantity-limited decision with two revisions. This replaces your previous custom case. Export first to keep it.</p>
<label>Proposed action<input required maxlength="70" name="action" placeholder="Pilot a new inspection process"></label><label>Unit of scope<input required maxlength="20" name="unit" placeholder="inspections"></label>
<label>Evidence reference<input required maxlength="75" name="proof" placeholder="Trial report A"></label>
<label>Assumptions, constraints and revision limits<textarea required maxlength="300" name="note"></textarea></label>
<label>Evidence covers up to<input required type="number" min="1" max="99999999" name="qty" value="10"></label>
<label>Expanded request<input type="number" required min="2" max="100000000" name="extra" value="100"></label>
<label>Accountable role<input name="role" maxlength="50" placeholder="Leave blank for vacant"></label>
<label>Consequence<select name="level"><option>High</option><option>Medium</option></select></label>
<p>Only the numeric limit, revision, ownership and dashboard controls drive rules. Notes remain descriptive. Record the remaining checks in Experiment.</p><button class="primary">Open case</button></form>`)
$('create').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),g=k=>f.get(k).trim();if(+g('extra')<=+g('qty')||!g('action')||!g('unit')||!g('proof')||!g('note'))return alert('Enter the required text and a larger expanded quantity.');cases[5]=['My case',g('action'),g('note'),'Owner · '+(g('role')||'Unassigned'),g('unit'),+g('qty'),+g('extra'),g('action'),g('note'),g('proof'),'Increase quantity','scale'];custom={...init,high:g('level')==='High',owner:!!g('role'),accept:false,mandatory:false,authority:false,evidence:'Missing'};closeBox();choose(5);mode('e')}}
function snapshot(){let c=cfg();return {version:'3.2',scenario:c[0],action:c[1],context:c[2],reference:c[9],originalRoleOrItem:c[3],unit:c[4],limit:c[5],expanded:c[6],baseline:base,current:x,history:[...hist,x],changes:deltas(base,x),evaluation:judge(x,c),alternatives:alternates(x,c),notice:'Fictional research simulation. Human review required. No operational authorisation.'}}
function report(){let r=snapshot();return ['E2D 3.2 | '+r.scenario,r.notice,r.action,r.context,r.originalRoleOrItem,r.reference+' · Rev A · limit '+r.limit+' '+r.unit,'Requested '+r.evaluation.amount+' '+r.unit,'Initial — '+judge(base,cfg()).status,'Current — '+r.evaluation.status,...r.evaluation.issues.map(i=>i.why+' '+i.fix),'','Current values',...Object.keys(init).map(k=>labels[k]+' — '+val(x[k])),'','Alternatives',...r.alternatives.map(([t,a])=>t+' — '+a.status),'','Change history',...hist.map((s,i)=>deltas(s,hist[i+1]||x).join(', '))].join('\n')}
function save(kind){let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([kind==='json'?JSON.stringify(snapshot(),null,2):report()],{type:'text/plain'}));link.download='E2D-3.2.'+kind;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000)}
function exportsMenu(){if(m==='p')return box('Professional export','<p>Use Export assessment, Download report, Download concise handover or Print inside the V3.1 workspace. These files retain their original schema.</p>');box('Export this simulation',`<p>Includes the current case, rules outcome and change history.</p><button onclick="save('json')">JSON</button><button onclick="save('txt')">Text</button><button onclick="closeBox();window.print()">Print / save PDF</button><pre>${esc(report())}</pre>`)}
window.onbeforeprint=()=>{$('printed').textContent=report()}
function method(){box('Method &amp; pilot protocol',`<p>V3.2 models how a proposed action changes when evidence or responsibility changes. All scenarios are synthetic. Each toggle changes a declared fact, never the historical decision. Reversing a change restores that fact in the simulation.</p>
<p>The requested action requires Rev A, a quantity within documented limits, complete and consistent evidence, an accountable owner, a decision maker, mandatory controls and applicable risk acceptance. Elevated risk, irreversible commitments and expansion also require independent review. A new approval cycle is outside this simulator.</p>
<p>Desk discussion requires governance checks only. Original quantity retains all current conditions except expansion. The examples assume no automatic transfer of approval. Rule counts have no probability interpretation.</p>
<p>Professional mode preserves the V3.1 gate-specific rules. The V3.2 demonstration adds scenario assumptions and does not replace the assessment protocol. Feedback is voluntary. No industrial validation is claimed.</p>
<details><summary>Earlier pilot design and completeness rubric</summary><h2>4 / Prospective evaluation protocol</h2><p class="notice">Version 3.1: technical demonstration and prospective usability review only. Freeze the build and obtain appropriate approval before collecting participant research data. The original pilot protocol below is historical design guidance, not evidence of V3 evaluation.</p><p><b>Research question:</b> Does structured E2D assessment improve decision-record completeness, recognition of unsupported actions and accountability without disproportionate reviewer burden?</p><p><b>Design:</b> A small exploratory paired pilot (target 5–8 professionals, each assessing two comparable non-live, anonymised decision records). Counterbalance the order of existing review versus E2D where feasible; preserve all usual assurance procedures. Do not claim statistical generalisability. Obtain applicable ethics review and consent before recruiting or collecting data.</p><table><thead><tr><th>Metric</th><th>Measurement rule</th></tr></thead><tbody><tr><td>Record completeness</td><td>Count 8 independently checked fields: scope, model identity, acceptance criteria, evidence, uncertainty, authority, retained checks, next evidence. Report 0–8.</td></tr><tr><td>Unsupported action detection</td><td>Compare reviewer flags to an independent reference judgement; record missed and incorrectly flagged issues.</td></tr><tr><td>Review effort</td><td>Record elapsed minutes for each method; report paired differences, median and range.</td></tr><tr><td>Clarity and usability</td><td>Ask reviewers for 1–5 ratings (1 poor, 5 excellent) and reasons; record criticism as well as positive feedback.</td></tr><tr><td>Decision outcome</td><td>Record approve within scope, conditional, defer, reject or escalate; compare reasons, not number of approvals.</td></tr></tbody></table><h3>Procedure</h3><ol><li>Confirm applicable ethics and data permissions; recruit volunteers without pressure. Use coded identifiers and omit company names.</li><li>Define comparable records, gate, expected reference checks and evaluation rules before testing; freeze tool version.</li><li>Capture baseline review and E2D review separately; counterbalance ordering and record experience and task differences.</li><li>Export reports, log actual observations and retain dissent, failures and missing values. Have a second reviewer check completeness and the reference judgement where possible.</li><li>Summarise within-person differences and limitations (small sample, learning effect, task comparability, self-selection). Record any resulting changes as a new version; preserve the evaluated version.</li></ol><p><b>Success criteria (proposed, not validated):</b> higher median completeness, no additional missed mandatory issues against the reference judgement, and no unacceptable review burden. Agree acceptable effort with reviewers before the pilot. No finding is assumed in advance.</p></details>
<p>Research by Sulman Saeed. AI assistance was used in design, programming, testing and writing. <a href="https://orcid.org/0009-0002-7673-8725">ORCID</a></p><details><summary>MIT licence</summary><pre>MIT License

Copyright (c) 2026 Sulman Saeed

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the &quot;Software&quot;), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED &quot;AS IS&quot;, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
</pre></details>`)}
function feedback(){box('Challenge the reasoning',`<p>Which rule would you change, and what decision would it affect? Use fictional information only. No assessment is attached.</p><label>Comments<textarea id="comment" rows="4" maxlength="600"></textarea></label><p>AIR sees your sender address if you send an email. Comments are for product improvement. No permission to quote is assumed.</p><button onclick="saveComment()">Save note offline</button><a id="email" class="btn">Draft email to AIR</a>`);$('comment').oninput=()=>{$('email').href='mailto:appliedinnovationresearch.uk@outlook.com?subject=E2D%203.2%20feedback&body='+encodeURIComponent($('comment').value)};$('comment').oninput()}
function saveComment(){let a=document.createElement('a');a.href='data:text/plain;charset=utf-8,'+encodeURIComponent($('comment').value);a.download='feedback.txt';a.click()}
const assert=require('assert/strict')
let count=0
for(const c of cases)for(let mask=0;mask<1024;mask++)for(let evidence of ['Met','Partial','Missing']){
 let i=0,s={...init,evidence};for(let k in init)if(k!=='evidence')s[k]=!!(mask&(1<<i++))
 let r=judge(s,c),ok=s.owner&&s.authority&&s.mandatory&&s.accept&&!s.scale&&!s.revision&&!s.high&&!s.irreversible&&!s.conflict&&s.evidence==='Met'
 assert.equal(!r.issues.length,ok)
 assert.equal(!judge(s,c,'desk').issues.length,s.owner&&s.authority&&s.mandatory)
 assert.deepEqual(judge(s,c,'trial'),judge({...s,scale:false},c))
 count++
}
let els={},document={getElementById:id=>els[id]??={showModal(){},close(){}}}
for(let i=0;i<5;i++){choose(i);assert(!judge(x,cfg()).issues.length);shock();assert(judge(x,cfg()).issues.length);report();sensitivity();compare();why();sources();undo();assert.deepEqual(x,base)}
console.log(count,'rule combinations and five scenario round trips passed')

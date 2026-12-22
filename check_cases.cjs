// Run only on the supplied E2D files. A lightweight DOM stand-in, not a browser.
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),crypto=require('crypto');
const old=process.argv[2],files=[...(old?[old]:[]),'E2D_Assessment_Tool_v3_1.html'];
function mock(){
 const el=()=>({value:'',dataset:{},style:{},classList:{toggle(){}},children:[],append(x){this.children.push(x)},prepend(x){this.children.unshift(x)},replaceChildren(){this.children=[]}});
 const dom=new Map([['gate',{...el(),value:'A'}]]);
 return {getElementById(id){if(!dom.has(id))dom.set(id,el());return dom.get(id)},createElement:el,querySelectorAll:()=>[],addEventListener(){}};
}
async function run(file){
 const html=fs.readFileSync(file,'utf8'),sha256=crypto.createHash('sha256').update(html).digest('hex');
 const ctx={document:mock(),result:null};vm.createContext(ctx);
 vm.runInContext(html.match(/<script[^>]*>([\s\S]*?)<\/script>/)[1]+
 `\nlet captured;download=(name,text)=>{captured=text};
 result=async input=>{
 await $('load').onchange({target:{files:[{text:async()=>JSON.stringify(input)}]}});
 if(!$('message').textContent.includes('imported'))throw Error($('message').textContent);
 const d=gather();$('briefExport').onclick();const brief=captured;$('textExport').onclick();
 return {d,brief,full:captured,state:$('result').dataset.state,blocks:assess(d).blocks,review:assess(d).gaps}
 };`,ctx);
 const v=html.includes('VERSION 3.1'),data={sha256,checks:[]};
 const test=async(id,d,state,conflict=false)=>{
 const r=await ctx.result(d);assert.equal(r.state,state,id);
 assert.equal(r.full.includes('WARNING:'),conflict,id);
 assert.equal(r.brief.includes('APPROVAL CONFLICT'),conflict&&v,id);
 if(conflict&&v){assert.match(r.brief.split('\n')[1],/HOLD ACTION/);assert.match(r.brief,/escalate before action/)}
 data.checks.push({id,state:r.state,blocks:r.blocks,review:r.review,fullWarning:r.full.includes('WARNING:'),briefWarning:r.brief.includes('APPROVAL CONFLICT')});
 return r;
 };
 const load=id=>JSON.parse(fs.readFileSync('examples/'+id+'.json'));
 for(const id of ['A','B','C']){
 const r=await test(id,load(id),id==='B'||(id==='C'&&v)?'blocked':'ready',id==='B');
 if(v&&id==='B'){assert.match(r.brief,/MISSING/);assert.match(r.brief,/QA-DEC/);assert.equal(r.blocks.length,1)}
 fs.writeFileSync('verification/'+(v?'31':'30')+'-'+id+'-handover.txt',r.brief+'\n');
 }
 if(v){
 let d=load('A');d.actual='Approve conditionally';d.decider='';await test('unknown decider',d,'blocked',true);
 d.decider='QA-DEC';await test('complete approval',d,'ready');
 d.checks.m3={status:'met',note:'No tests performed'};await test('optional concern',d,'review',true);
 d=load('C');d.checks.m2.note='120 tests performed, 0 failed';await test('legitimate zero',d,'ready');
 d.checks.m2.note='Testing awaits a future budget';await test('known blind spot',d,'ready');
 d.checks.m2.note='NOT   YET VERIFIED';await test('mixed whitespace',d,'blocked');
 d.checks.m2.note='No tests were performed in phase one. All passed later.';await test('known false alarm',d,'blocked');
 d=load('A');d.version='3.1';await test('native import',d,'ready');
 for(const ver of ['1.0','2.0']){d.version=ver;delete d.riskAcceptance;await test('legacy '+ver,d,'blocked')}
 await test('original demo',load('DEMO_ONLY_Task_U'),'blocked')
 }
 console.log(file,data.checks.length,'passed');return data;
}
(async()=>{const output=[];for(const f of files)output.push(await run(f));fs.writeFileSync('verification/'+(old?'comparison':'current')+'.json',JSON.stringify(output,null,2));})().catch(e=>{console.error(e);process.exitCode=1});

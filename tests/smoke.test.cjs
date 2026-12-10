const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const config=require('../assets/config.js');
const e=require('../assets/engine.js');
test('project metadata and records are independently usable',()=>{
 assert.equal(typeof config.title,'string');
 assert.ok(config.title.length>9);
 assert.equal(config.terms.length,8);
 assert.equal(config.records.length,8);
 assert.equal(new Set(config.records.map(x=>x.id)).size,8);
 assert.ok(config.records.every(x=>x.likelihood>=0&&x.impact>=0));
 assert.ok(fs.existsSync(path.join(__dirname,'../index.html')));
});
test('risk scoring is bounded and increases with impact',()=>{
 const low=e.riskScore({likelihood:2,impact:1,exposure:3});
 const high=e.riskScore({likelihood:2,impact:5,exposure:3});
 assert.ok(high>low);
 assert.ok(high<=40);
});
test('budget optimizer respects the cap',()=>{
 const result=e.optimize([{id:'a',cost:300,benefit:500},{id:'b',cost:550,benefit:900}],600);
 assert.ok(result.totalCost<=result.budget);
 assert.ok(result.picked.length>0);
});
test('Monte Carlo engine is reproducible and percentiles sorted',()=>{
 const data={events:3,years:4,severity:40000,control:20};
 const a=e.simulateMonteCarlo(48,data,80),b=e.simulateMonteCarlo(48,data,80);
 assert.equal(a.mean,b.mean);
 assert.ok(a.p10<=a.p50&&a.p50<=a.p90);
});
test('dependency propagation responds to mitigation',()=>{
 const ns=[{id:'a'},{id:'b'}],es=[{from:'a',to:'b',weight:.8}];
 const lo=e.propagate(ns,es,'a',.1),hi=e.propagate(ns,es,'a',.7);
 assert.ok(lo.b>hi.b);
});
test('redaction and configuration detection',()=>{
 assert.ok(e.redact('mail bob@example.com').includes('[REDACTED]'));
 assert.ok(e.textFindings('text','cidr_blocks = ["0.0.0.0/0"]').length>=1);
});
test('project documentation and sample files are present',()=>{
 for(const relative of ['README.md','sample/sample-data.csv','assets/favicon.svg','SECURITY.md','LICENSE'])
  assert.ok(fs.existsSync(path.join(__dirname,'..',relative)),relative);
});

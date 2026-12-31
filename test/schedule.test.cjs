const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const ctx={window:{},Date};vm.runInNewContext(fs.readFileSync('js/availability.js','utf8'),ctx);const check=ctx.window.ZERO_GRAU_AVAILABILITY.validateRequestSchedule;
const monday=new Date(2026,0,5,9),sunday=new Date(2026,0,4,9),saturday=new Date(2026,0,3,9);
test('delivery within window',()=>assert.equal(check({date:'2026-01-05',time:'11:30',mode:'delivery',now:monday}).valid,true));
test('delivery window does not restrict pickup or dine-in',()=>{assert.equal(check({date:'2026-01-05',time:'17:30',mode:'delivery',now:monday}).valid,false);assert.equal(check({date:'2026-01-05',time:'17:30',mode:'pickup',now:monday}).valid,true);assert.equal(check({date:'2026-01-05',time:'17:30',mode:'dinein',now:monday}).valid,true);});
test('Sunday is closed',()=>{for(const mode of ['delivery','pickup','dinein'])assert.equal(check({date:'2026-01-04',time:'12:00',mode,now:sunday}).valid,false);});
test('feijoada requires Saturday',()=>{assert.equal(check({date:'2026-01-03',time:'12:00',mode:'delivery',hasSaturdayOnly:true,now:saturday}).valid,true);assert.equal(check({date:'2026-01-05',time:'12:00',mode:'delivery',hasSaturdayOnly:true,now:monday}).valid,false);});
test('rejects invalid dates and past times',()=>{assert.equal(check({date:'2026-02-30',time:'12:00',mode:'pickup',now:monday}).valid,false);assert.equal(check({date:'2026-01-05',time:'08:59',mode:'pickup',now:monday}).valid,false);});

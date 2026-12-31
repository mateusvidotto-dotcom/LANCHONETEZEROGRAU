const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');
const ctx={window:{}};vm.runInNewContext(fs.readFileSync('js/products.js','utf8'),ctx);const products=ctx.window.ZERO_GRAU_PRODUCTS;
test('unique product ids',()=>{const ids=products.map(x=>x.id);assert.equal(new Set(ids).size,ids.length);});
test('30 beverages',()=>assert.equal(products.filter(x=>x.category==='Bebidas').length,30));
test('Saturday feijoada flag',()=>assert.ok(products.filter(x=>x.category==='Feijoada de sábado').every(x=>x.saturdayOnly===true)));
test('expected categories',()=>{const c=new Set(products.map(x=>x.category));for(const x of ['Marmitex','Refeições','Porções','Lanches','Bebidas','Feijoada de sábado'])assert.ok(c.has(x));});

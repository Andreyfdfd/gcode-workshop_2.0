import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate,suites} from '../src/calculations.ts';
for(let i=0;i<suites.length;i++)test('defaults: '+suites[i].title,()=>assert.ok(calculate(i,suites[i].fields.map(f=>f.value)).length));
test('milling feed and removal',()=>{const r=calculate(0,['20','1000','4','0,05','2','10','100']);assert.equal(r[1].value,200);assert.equal(r[2].value,4)});
test('invalid inputs',()=>{assert.deepEqual(calculate(0,['20','1000','2.5','0.05','2','10','100']),[]);assert.deepEqual(calculate(2,['0','100']),[]);assert.deepEqual(calculate(3,['20','40']),[]);assert.deepEqual(calculate(2,['0x20','100']),[])});
test('signed tolerance',()=>assert.ok(Math.abs(calculate(4,['20','-0.02','0.03','20.01'])[2].value-.05)<1e-10));

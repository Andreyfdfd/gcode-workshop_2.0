import test from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import {readFileSync} from 'node:fs';
const source=readFileSync(new URL('../src/calculations.ts',import.meta.url),'utf8');
const js=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {calculate,suites,substitute}=await import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
const check=(i,args,expected)=>{const actual=calculate(i,args.map(String));assert.equal(actual.length,expected.length);actual.forEach((r,j)=>assert.ok(Math.abs(r.value-expected[j])<=1e-9*Math.max(1,Math.abs(expected[j])),r.label));};
test('drilling',()=>{check(13,[10,Math.PI*10,0.1,50],[1000,100,30]);const n=1000*25/(Math.PI*12);check(13,[12,25,.15,30],[n,n*.15,1800/(n*.15)]);assert.deepEqual(calculate(13,['0','25','.15','30']),[])});
test('threading',()=>{check(14,[10,1.5,1,200],[1.5,300,8.5]);check(14,[10,1.5,2,200],[3,600]);assert.deepEqual(calculate(14,['10','10','1','200']),[])});
test('power',()=>check(15,[500,120,40],[1,10]));
test('removal rate',()=>{check(16,[100,5],[20]);assert.deepEqual(calculate(16,['100','0']),[])});
test('stepped mass',()=>{const v=Math.PI*115000/4000;check(17,[40,50,30,50,10,7850],[v,v*7850/1e6]);assert.deepEqual(calculate(17,['40','50','30','50','30','7850']),[])});
test('dimension chain',()=>{check(18,[50,50.1,30,30.05],[19.95,20.1,.15]);assert.deepEqual(calculate(18,['51','50','30','31']),[])});
test('direct costs',()=>check(19,[1.2,100,15,600,20],[120,150,290]));
test('all twenty modules: defaults and invalid inputs',()=>{assert.equal(suites.length,20);for(const [i,s] of suites.entries()){const raw=s.fields.map(f=>f.value);assert.ok(calculate(i,raw).length,s.title);assert.deepEqual(calculate(i,raw.slice(1)),[]);for(const [j,f] of s.fields.entries()){for(const bad of ['','NaN','Infinity','1e3','0x10',String(f.min-1),String(f.max+1)]){const a=[...raw];a[j]=bad;assert.deepEqual(calculate(i,a),[],s.title+' '+f.label+' '+bad)}}}});

test('numeric substitution coverage',()=>{for(const [i,s] of suites.entries()){const raw=s.fields.map(f=>f.value);for(const [j] of calculate(i,raw).entries()){const expression=substitute(i,j,raw);assert.ok(expression.length>0,s.title);assert.doesNotMatch(expression,/NaN|undefined|\{\d+\}/);}}});

test('substitutions match calculated values',()=>{for(const [i,s] of suites.entries()){const raw=s.fields.map(f=>f.value);for(const [j,result] of calculate(i,raw).entries()){const expression=substitute(i,j,raw).replaceAll(', ', ';').replaceAll(',','.').replaceAll(';',',').replaceAll('π','Math.PI').replaceAll('²','**2').replaceAll('10⁹','1e9').replaceAll('×','*').replaceAll('−','-').replace(/\batan\(/g,'Math.atan(').replace(/\bmin\(/g,'Math.min(');assert.match(expression.replace(/Math\.(?:PI|atan|min)/g,'0'),/^[0-9eE.(),+*/\s\-]+$/);const value=Function('return ('+expression+')')();assert.ok(Math.abs(value-result.value)<=1e-9*Math.max(1,Math.abs(result.value)),s.title+' '+result.label+' '+expression);}}});

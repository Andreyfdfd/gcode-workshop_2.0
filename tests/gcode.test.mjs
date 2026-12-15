import test from 'node:test';
import assert from 'node:assert/strict';
import {interpret} from '../src/gcode.ts';
test('absolute XYZ',()=>{const r=interpret('G21 G90 G00 X10 Y20 Z5\nG01 X30 F200');assert.equal(r.error,'');assert.equal(r.segments[1].x,30);assert.equal(r.segments[1].z,5)});
test('relative and inches',()=>{const r=interpret('G20 G91 G00 X1\nX1');assert.equal(r.error,'');assert.equal(r.segments[1].x,50.8)});
for(const [name,source] of [['unsupported','G99'],['duplicate','G00 X1 X2'],['missing feed','G01 X1'],['negative feed','G01 X1 F-1'],['large feed','G01 X1 F100001'],['large coordinate','G00 X100001'],['relative overflow','G91 G00 X90000\nX20000'],['invalid syntax','G00 X1 <script>'],['source limit',' '.repeat(20001)],['line limit','\n'.repeat(2001)],['segment limit','G91 G00 X1\n'+'X1\n'.repeat(1000)]])test(name,()=>assert.ok(interpret(source).error));

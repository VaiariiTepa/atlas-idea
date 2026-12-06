import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateFinance,validateStudies} from '../scripts/validation/studies.mjs';
const f={"investment":120000,"monthlyFixed":10000,"unitPrice":1000,"unitVariable":500,"scenarios":[{"name":"test","monthlyVolume":40}]};
test('XPF simple scenario',()=>{const a=calculateFinance(f)[0];assert.equal(a.monthlyNet,10000);assert.equal(a.breakEvenUnits,20);assert.equal(a.simplePaybackMonths,12)});
test('unviable scenarios do not report payback',()=>{assert.equal(calculateFinance({...f,unitPrice:0})[0].breakEvenUnits,null);assert.equal(calculateFinance({...f,scenarios:[{name:'zero',monthlyVolume:0}]})[0].simplePaybackMonths,null)});
test('invalid numeric inputs and incomplete studies rejected',()=>{assert.throws(()=>calculateFinance({...f,investment:-1}));assert.ok(validateStudies({}).length)});

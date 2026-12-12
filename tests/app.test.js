const {test}=require('node:test');
const assert=require('node:assert/strict');
const {validate,agenda}=require('../app');
const sample={title:'Music workshop',date:'2027-02-20',location:'Community hall',description:'Introduction to music',contact:'demo@example.com'};
test('valid event',()=>assert.deepEqual(validate(sample),sample));
test('required fields',()=>{for(const key of Object.keys(sample))assert.throws(()=>validate({...sample,[key]:''}));});
test('invalid calendar dates',()=>{for(const date of ['2027-02-30','2027-13-01','invalid'])assert.throws(()=>validate({...sample,date}));});
test('agenda order and search',()=>{const other={...sample,title:'Art fair',description:'Paintings',date:'2027-01-01'};assert.deepEqual(agenda([sample,other]),[other,sample]);assert.deepEqual(agenda([sample,other],'MUSIC'),[sample]);});

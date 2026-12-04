const Q=require('./lib.js'),a=require('assert');
const txt='What is 2+2?\n*4\n5\n6\n\nمن هو ثاني الخلفاء؟\nأبو بكر\n*عمر\nعثمان\n\n\nF=ma means?\n*force equals mass times acceleration\nenergy';
const qs=Q.parse(txt);a.strictEqual(qs.length,3);a.deepStrictEqual(qs[0],{q:'What is 2+2?',choices:['4','5','6'],answer:0});a.strictEqual(qs[1].answer,1);a.strictEqual(qs[1].choices[1],'عمر');
a.throws(()=>Q.parse('Q\n*a'));a.throws(()=>Q.parse('Q\na\nb'));a.throws(()=>Q.parse('Q\n*a\n*b'));a.throws(()=>Q.parse('Q\n*a\n*'));
a.deepStrictEqual(Q.parse(''),[]);a.deepStrictEqual(Q.parse('Q\r\n*a\r\nb\r\n')[0],{q:'Q',choices:['a','b'],answer:0});
// scoring
a.deepStrictEqual(Q.score(qs,[0,1,null]),{right:2,wrong:0,skipped:1,points:2,percent:66.7});
a.deepStrictEqual(Q.score(qs,[1,0,undefined],0.25),{right:0,wrong:2,skipped:1,points:-0.5,percent:0});
a.deepStrictEqual(Q.score([],[]),{right:0,wrong:0,skipped:0,points:0,percent:0});
// timer
a.strictEqual(Q.remaining(1000,60,1000),60);a.strictEqual(Q.remaining(1000,60,31000),30);a.strictEqual(Q.remaining(1000,60,200000),0);a.strictEqual(Q.remaining(0,10,500),10);
// shuffle keeps correct answer attached, many seeds
function lcg(s){return()=>(s=(s*1664525+1013904223)%4294967296)/4294967296}
for(let s=1;s<=500;s++){const p=Q.prepare(qs,lcg(s));a.strictEqual(p.length,3);
 p.forEach(x=>{const orig=qs.find(o=>o.q===x.q);a.strictEqual(x.choices[x.answer],orig.choices[orig.answer]);a.deepStrictEqual(x.choices.slice().sort(),orig.choices.slice().sort())});}
a.deepStrictEqual(qs[0].choices,['4','5','6']); // original not mutated
console.log('ALL TESTS PASSED');

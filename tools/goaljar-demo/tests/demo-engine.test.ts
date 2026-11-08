import assert from 'node:assert/strict'
import { amount, seed, transact, validState } from '../lib/demo-engine.ts'
let checks = 0
function check(label: string, run: () => void) { run(); checks++; console.log('PASS', label) }
const now = 1800000000000
check('seed reconciles and covers all scenarios', () => { const s = seed(now); assert.ok(validState(s)); assert.equal(s.goals.length,6) })
check('invalid amounts rejected; kobo preserved', () => { for(const v of ['','0','-1','NaN','Infinity','1e309','1.001']) assert.throws(() => amount(v)); assert.equal(amount('0.01'),1) })
check('overfunding allocates only remaining kobo and completes once', () => { const s = seed(now); const next = transact(s,{type:'deposit',id:'near',value:10000},now); assert.equal(next.wallet,s.wallet-100+5000000); assert.equal(next.goals.find(g=>g.id==='near')!.balance,0); assert.ok(validState(next)); assert.throws(()=>transact(next,{type:'deposit',id:'near',value:100},now)) })
check('full release waits for notice and credits exactly once', () => { let s = seed(now); const balance = s.goals.find(g=>g.id==='active')!.balance; s = transact(s,{type:'request',id:'active'},now); const wallet = s.wallet; assert.equal(transact(s,{type:'settle'},now+119999).wallet,wallet); s=transact(s,{type:'settle'},now+120000); assert.equal(s.goals.find(g=>g.id==='active')!.status,'released'); assert.ok(s.wallet>=wallet+balance); assert.deepEqual(transact(s,{type:'settle'},now+120001),s); assert.ok(validState(s)) })
check('pending goal rejects deposits and repeated requests', () => { const s=seed(now); assert.throws(()=>transact(s,{type:'deposit',id:'pending',value:100},now)); assert.throws(()=>transact(s,{type:'request',id:'pending'},now)) })
check('invalid targets and overspending rejected', () => { const s=seed(now); assert.throws(()=>transact(s,{type:'create',id:'x',name:'',value:100},now)); assert.throws(()=>transact(s,{type:'create',id:'x',name:'x',value:0},now)); const big=transact(s,{type:'create',id:'x',name:'Big',value:10000000000},now); assert.throws(()=>transact(big,{type:'deposit',id:'x',value:10000000000},now)) })
check('save round trip validates and corrupt state rejected', () => { const s=seed(now); assert.ok(validState(JSON.parse(JSON.stringify(s)))); assert.equal(validState({...s,wallet:-1}),false); assert.equal(validState(null),false) })
check('notice changes do not change pending due time', () => { const s=seed(now); const next=transact(s,{type:'notice',value:10},now); assert.equal(next.goals.find(g=>g.id==='pending')!.due,s.goals.find(g=>g.id==='pending')!.due) })
console.log(`${checks} checks passed`)

// Executar com node universe/natal/testes/niveis.cjs
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
const rules=html.split('<script id="rules">')[1].split('</script>')[0]
const {levels,outputs,trace,hint,plan,surprise,restore,nextLevel}=new Function(rules+';return {levels,outputs,trace,hint,plan,surprise,restore,nextLevel}')()
const total=levels.length-1
assert.equal(total,33)
for(let old=0;old<=8;old++){
 const completed=restore(null,old)
 assert.equal(completed.size,old)
 for(let n=old;n<total;n++){
  const i=nextLevel(completed)
  assert.ok(i<total&&!completed.has(i))
  completed.add(i)
  assert.deepEqual(restore(JSON.stringify([...completed]),old),completed)
 }
 assert.equal(nextLevel(completed),total)
}
assert.deepEqual(restore('inválido',8),new Set())
assert.deepEqual(restore('[0,-1,50,2,2]',0),new Set([0,2]))
assert.equal(levels.filter(l=>l.stars).length,8)
assert.equal(trace(levels[13],levels[13].initial).won,false)
assert.deepEqual(trace(levels[13],levels[13].initial).missing,[16])
assert.ok(trace(levels[13],{...levels[13].initial,14:'s'}).won)
assert.ok(trace(levels[17],{7:'b',1:'c',2:'b',8:'c',9:'b'}).won)
assert.deepEqual(outputs(7,'b'),[1,13])
assert.deepEqual(outputs(5,'c'),[])
assert.deepEqual(outputs(7,'s'),[9])
assert.deepEqual(outputs(7,'w'),[10])
function verify(level,start){
 const board={...start}
 for(let i=0;i<=level.slots.length;i++){
  const result=trace(level,board)
  assert.ok(result.steps.length<=18)
  if(result.won){
   assert.equal(hint(level,board),undefined)
   return i
  }
  const [slot,p]=hint(level,board)
  assert.ok(level.slots.includes(slot)&&!level.fixed?.[slot])
  assert.ok(level.tools.includes(p))
  board[slot]=p
 }
 assert.fail('A ajuda não terminou')
}
for(const [index,level] of levels.entries()){
 if(level.kind)continue
 const moves=verify(level,{...level.initial,...level.fixed})
 if(index===total)break
 assert.ok(moves>0)
 if(level.initial)assert.equal(moves,index===18?2:1)
 const cells=[level.from,level.to,...level.slots,...(level.stars||[])]
 assert.equal(new Set(cells).size,cells.length)
 assert.ok(cells.every(i=>i>=0&&i<18))
 assert.ok(level.goal.split(' ').length<=4)
 let count=0
 function enumerate(board,slots){
  if(!slots.length){verify(level,board);count++;return}
  const [i,...rest]=slots
  enumerate(board,rest)
  for(const p of level.tools)enumerate({...board,[i]:p},rest)
 }

 enumerate(level.fixed||{},level.slots.filter(i=>!level.fixed?.[i]))
 // Quando há várias peças, a primeira ideia pode falhar: pelo menos metade das montagens não chega à árvore.
 if(level.tools.length>1){
  let won=0,all=0
  const go=(board,[i,...rest])=>{if(i===undefined){all++;won+=trace(level,board).won;return}for(const p of level.tools)go({...board,[i]:p},rest)}
  go({},level.slots)
  assert.ok(won>0&&won<=all/2,`nível ${index+1}: ${won}/${all}`)
 }
 console.log(index+1,count,'estados verificados')
}
// Puzzles surpresa: todos têm solução, a ajuda chega ao fim e só com bolachas não dá.
for(let n=0;n<4000;n++){
 const level=surprise()
 assert.ok(plan(level,{}).length>=3&&!plan({...level,tools:'c'},{}))
 verify(level,{})
 const board={}
 for(const i of level.slots)if(Math.random()<.7)board[i]=level.tools[Math.floor(Math.random()*4)]
 verify(level,board)
}
console.log('Surpresa 4000 puzzles verificados')
const {miniFrame,activities,tour,solveSudoku,puzzle}=new Function(rules+';return {miniFrame,activities,tour,solveSudoku,puzzle}')()
assert.equal(activities.length,13)
assert.deepEqual([...tour].sort((a,b)=>a-b),Array.from({length:total},(_,i)=>i))
assert.ok(solveSudoku(puzzle))
function follow(kind,state={}){
 for(let turn=0;turn<40;turn++){
  if(state.won)return
  const f=miniFrame(kind,state)
  assert.ok(f.hint?.next,kind+' sem dica em '+JSON.stringify(state))
  assert.ok([...f.tiles,...f.buttons].includes(f.hint))
  assert.ok(f.reason.split(' ').length<=4&&f.action.split(' ').length<=4)
  state=f.hint.next
 }
 assert.fail(kind+' sem saída')
}
for(const [kind] of activities){
 follow(kind)
 // Explorar também alternativas legais, desvios e posições repetidas.
 const seen=new Set(),pending=[{}]
 for(const state of pending){
  const key=JSON.stringify(state)
  if(seen.has(key)||state.won)continue
  seen.add(key)
  follow(kind,state)
  if(kind==='naval')continue
  const {tiles,buttons}=miniFrame(kind,state)
  for(const item of [...tiles,...buttons])if(item.next)pending.push(item.next)
 }
 console.log(kind,seen.size,'posições verificadas')
}
for(let seat=0;seat<8;seat++)follow('scarf',{seat})
for(let stone=2;stone<=4;stone++)follow('hop',{stone})
for(let start=0;start<16;start++){
 let state={}
 for(let n=0;n<16&&!state.won;n++){
  follow('naval',state)
  state=miniFrame('naval',state).tiles[(start+n)%16].next
 }
 assert.ok(state.won)
}

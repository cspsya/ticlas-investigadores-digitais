// Executar com node universe/natal/testes/niveis.cjs
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
const rules=html.split('<script id="rules">')[1].split('</script>')[0]
const {levels,outputs,trace,hint,plan,surprise}=new Function(rules+';return {levels,outputs,trace,hint,plan,surprise}')()
assert.equal(levels.length,9)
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
 const moves=verify(level,{...level.initial,...level.fixed})
 if([3,6].includes(index))assert.equal(moves,1)
 let count=0
 function enumerate(board,slots){
  if(!slots.length){verify(level,board);count++;return}
  const [i,...rest]=slots
  enumerate(board,rest)
  for(const p of level.tools)enumerate({...board,[i]:p},rest)
 }
 if(index===8)break
 enumerate(level.fixed||{},level.slots.filter(i=>!level.fixed?.[i]))
 // A partir do 2.º nível, a primeira ideia pode falhar: pelo menos metade das montagens não chega à árvore.
 if(index){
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

// Executar com node universe/natal/testes/niveis.cjs
const assert=require('node:assert/strict')
const html=require('node:fs').readFileSync(__dirname+'/../index.html','utf8')
const rules=html.split('<script id="rules">')[1].split('</script>')[0]
const {levels,outputs,trace,hint}=new Function(rules+';return {levels,outputs,trace,hint}')()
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
 if(index<8)enumerate(level.fixed||{},level.slots.filter(i=>!level.fixed?.[i]))
 else{
  // No modo livre basta sempre substituir as quatro peças centrais por bolachas.
  for(const p of level.tools){
   const board=Object.fromEntries(level.slots.map(i=>[i,p]))
   for(const i of [7,8,9,10])delete board[i]
   enumerate(board,[7,8,9,10])
  }
 }
 console.log(index===8?'Livre':index+1,count,'estados verificados')
}

const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script id="math">')[1].split('</script>')[0]
const run=name=>require('node:vm').runInNewContext(code+';'+name)
const compare=run('compare'),upgrade=run('upgrade')
const load={watts:100,hours:10,qty:1,idle:0,portion:50}
const r={days:30,flat:.2,low:.1,peak:.3,feeA:1,feeB:1}
const a=compare([load],r)
assert.equal(a.energy,30);assert.equal(a.a,7);assert.ok(Math.abs(a.b-7)<1e-8)
assert.ok(Math.abs(a.cross-50)<1e-8)
assert.equal(compare([{...load,idle:10}],r).energy,34.2)
assert.equal(compare([],r).cross,null)
assert.equal(upgrade(load,r,50,100).days,1000)
assert.equal(upgrade(load,r,110,100).days,null)
console.log('Checks passed')

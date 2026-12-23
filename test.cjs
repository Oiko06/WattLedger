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
const parse=run('parseScenario'),encode=run('encodeScenario')
const device={...load,name:'Γραφείο 💡'}
const data={format:'WattLedger',version:1,unit:'EUR',rates:r,devices:[device,{...device,hours:24}],
 upgrade:{index:1,replacement:0,investment:null}}
const roundTrip=value=>JSON.parse(JSON.stringify(parse(encode(value))))
assert.deepEqual(roundTrip(data),data)
assert.equal(compare(roundTrip(data).devices,r).energy,102)
const empty={...data,devices:[],upgrade:{...data.upgrade,index:-1}}
assert.deepEqual(roundTrip(empty),empty)
assert.throws(()=>parse('{'),/Invalid JSON/)
assert.throws(()=>parse(' '.repeat(1000001)),/1 MB/)
assert.throws(()=>parse(encode(data).replace('"flat": 0.2','"flat": 1e999')),/tariffs/)
for(const change of [
 {version:2},{format:'Other'},{unit:'EU'},{extra:true},{devices:null},{rates:null},
 ...[{days:1.5},{days:367},{flat:'0.3'},{peak:-1},{feeA:1000001}].map(x=>({rates:{...r,...x}})),
 ...[{name:' '},{name:'x'.repeat(51)},{watts:null},{qty:0},{qty:2.5},{hours:25},{portion:101},{idle:-1},{kwh:123}].map(x=>({devices:[device,{...device,...x}]})),
 ...[{index:2},{index:-1},{investment:-1},{replacement:'0'}].map(x=>({upgrade:{...data.upgrade,...x}})),
 {devices:Array(1001).fill(device)}
]){
 const invalid={...data,...change}
 assert.throws(()=>parse(JSON.stringify(invalid)))
 assert.throws(()=>encode(invalid))
}
console.log('Checks passed')

// Validación rápida sin navegador: carga src/ en Node y corre DE.test.selfTest(). Uso: node tools/selftest.cjs [--infantil]
const fs=require('fs'),vm=require('vm'),path=require('path');
const src=path.join(__dirname,'..','src');
const files=['data.js','season2.js','season3.js','season4.js','season5.js','season6.js','engine.js','chars.js','obs.js','kids.js','test.js'].filter(f=>fs.existsSync(path.join(src,f)));
const noop=()=>{};const el=new Proxy(function(){},{get:(t,k)=>k==='style'?{}:k===Symbol.toPrimitive?()=>'':el,apply:()=>el,set:()=>true});
const ctx={console,Math,Date,JSON,Object,Array,Set,Map,String,Number,RegExp,Error,parseInt,parseFloat,isNaN,Symbol,Promise,setTimeout,clearTimeout,localStorage:{getItem:()=>null,setItem:noop,removeItem:noop},navigator:{},location:{search:'',hash:''},addEventListener:noop,matchMedia:()=>({matches:false,addEventListener:noop}),requestAnimationFrame:noop,performance:{now:()=>Date.now()}};
ctx.window=ctx;ctx.self=ctx;ctx.document={addEventListener:noop,querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>el,getElementById:()=>null,body:el,documentElement:el,fonts:{ready:Promise.resolve()}};
vm.createContext(ctx);
const code=files.map(f=>fs.readFileSync(path.join(src,f),'utf8')).join('\n;\n')+'\n;globalThis.__R={LEVELS,COMPOUNDS,REACTIONS,DE:typeof DE!=="undefined"?DE:window.DE};';
vm.runInContext(code,ctx,{filename:'game.js'});
const R=ctx.__R;
if(process.argv.includes('--infantil')){R.DE.kids.apply(true);console.log('modo infantil activo');}const t=R.DE.test||R.DE.TEST; const res=(t.selfTest||t.self)();
console.log(res.ok?'SELFTEST OK':'SELFTEST FALLA');console.log(res.stats);res.errors.forEach(e=>console.log('E',e));res.warnings.slice(0,40).forEach(w=>console.log('W',w));

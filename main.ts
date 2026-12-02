import*as f from'node:fs';
let E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output',M=Math,fl=M.floor,D0=864e5,E0=22091616e5,
TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
[DV,VA,RF,NE,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),
T=e=>{throw e},at=s=>[s.charCodeAt(0)-64,+s.slice(1)],fn=x=>Number.isFinite(x)?x:T(NU),
N=v=>v===+v?v:v==null?0:!!v===v?+v:(v=NR.exec(v))?v[2]?+v[1]/100:+v[1]:T(VA),
S=v=>v+''===v?v:v==null?'':!!v===v?v?'TRUE':'FALSE':v?+v.toPrecision(15)+'':'0',
B=v=>!!v===v?v:v==null?!1:v===+v?!!v:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:T(VA),
rk=v=>v===+v?0:v+''===v?1:2,d0=v=>v===+v?0:v+''===v?'':!1,ok=s=>s>=61&&s<=2958465?s:T(NU),
od=(a,b)=>{if(a==null&&b==null)return 0;a??=d0(b);b??=d0(a);let r=rk(a)-rk(b);if(r)return r;if(a+''===a){a=a.toLowerCase();b=b.toLowerCase()}else{a=+a;b=+b}return a<b?-1:a>b?1:0},
ps=s=>{let t=[],m,i=0;for(TK.lastIndex=0;m=TK.exec(s);)t.push(m);
let op=v=>t[i]?.[5]==v,bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a},
pr=()=>{let r=t[i++];if(r[1])return['l',+r[1]];if(r[2])return['l',r[2].slice(1,-1).replace(/""/g,'"')];if(r[3]){let[p,q=p]=r[3].replace(/\$/g,'').split(':').map(at);return['g',[M.min(p[0],q[0]),M.min(p[1],q[1]),M.max(p[0],q[0]),M.max(p[1],q[1])],!r[3].includes(':')]}if(r[4]){let w=r[4].toUpperCase(),a=[];if(!op('('))return['l',w=='TRUE'?!0:w=='FALSE'?!1:NE];for(i++;!op(')');op(',')&&i++)a.push(cm());i++;return['f',w,a]}let e=cm();i++;return e},
un=()=>op('-')||op('+')?['n',t[i++][5],un()]:pr(),pc=()=>{let a=un();for(;op('%');i++)a=['p',a];return a},
cm=[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']].reduce(bn,pc);return cm()},
gr=(n,o)=>{if(!n?.map)return o;if(n[0]=='g'){let[a,b,c,d]=n[1];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(r*32+x)}else for(let x of n)gr(x,o);return o},
wb=tx=>{let cl=new Map,or=[];
for(let ln of tx.split('\n')){if(!ln)continue;let[rf,s]=ln.split('\t'),[c,r]=at(rf),k=r*32+c;if(s[0]=='='){or.push([rf,k]);cl.set(k,{a:ps(s.slice(1))})}else cl.set(k,{v:s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s})}
let cc=new Set;for(let[k,x]of cl)if(x.a){let sn=new Set,st=gr(x.a,[]);while(st.length){let w=st.pop();if(w==k){cc.add(k);break}let y=cl.get(w);if(!sn.has(w)&&y?.a){sn.add(w);st.push(...gr(y.a,[]))}}}
let gt=k=>{let x=cl.get(k);if(!x)return null;if(cc.has(k))return CI;if(!('v'in x))try{x.v=ev(x.a)??0}catch(e){x.v=e}return x.v},
gv=k=>{let v=gt(k);return v?.e?T(v):v},rc=n=>n[0]=='g'?n[1]:0,al=([a,b,c,d])=>{let o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(gt(r*32+x));return o},
ar=(a,l,h=l)=>(a.length<l||a.length>h)&&T(VA),i1=n=>M.trunc(N(ev(n))),
lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){let x=l[k];if(x==null||x?.e||rk(x)!=rk(v))continue;let o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f},
ns=a=>{let o=[];for(let n of a){let q=rc(n);if(q)for(let v of al(q)){v?.e&&T(v);v===+v&&o.push(v)}else o.push(N(ev(n)))}return o},
ag=(a,k)=>{let x=ns(a);if(k<2){k&&!x.length&&T(DV);let s=0;for(let y of x)s+=y;return fn(k?s/x.length:s)}return x.length?(k>2?M.max:M.min)(...x):0},
sd=(a,L)=>{ar(a,1,2);let t=S(ev(a[0])),n=a[1]?i1(a[1]):1;return n<0?T(VA):L?t.slice(0,n):n?t.slice(-n):''},
pt=(a,k)=>(ar(a,1),+new Date(ok(fl(N(ev(a[0]))))*D0-E0).toISOString().slice(0,10).split('-')[k]),
FN={__proto__:null,SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(let x of a){let q=rc(x);if(q)for(let v of al(q))v===+v&&n++;else try{let v=ev(x);v!=null&&(v+''===v&&N(v),n++)}catch{}}return n},
IF:a=>(ar(a,2,3),B(ev(a[0]))?ev(a[1]):a[2]?ev(a[2]):!1),
VLOOKUP:a=>{ar(a,3,4);let v=ev(a[0]);v==null&&T(NA);let[c1,r1,c2,r2]=rc(a[1])||T(VA),c=i1(a[2]),ap=a[3]?B(ev(a[3])):1;c<1&&T(VA);c>c2-c1+1&&T(RF);let k=lk(v,al([c1,r1,c1,r2]),ap?1:0);return k<0?T(NA):gv((r1+k)*32+c1+c-1)},
INDEX:a=>{ar(a,2,3);let[c1,r1,c2,r2]=rc(a[0])||T(VA),r=i1(a[1]),c=a[2]?i1(a[2]):1;if(!a[2]&&r1==r2&&c2>c1)[r,c]=[1,r];(r<1||c<1)&&T(VA);(r>r2-r1+1||c>c2-c1+1)&&T(RF);return gv((r1+r-1)*32+c1+c-1)},
MATCH:a=>{ar(a,2,3);let v=ev(a[0]);v==null&&T(NA);let q=rc(a[1])||T(VA),t=a[2]?M.sign(i1(a[2])):1;q[1]!=q[3]&&q[0]!=q[2]&&T(NA);let k=lk(v,al(q),t);return k<0?T(NA):k+1},
CONCAT:a=>{let s='';for(let n of a){let q=rc(n);for(let v of q?al(q):[ev(n)]){v?.e&&T(v);s+=S(v)}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>(ar(a,1),S(ev(a[0])).length),
DATE:a=>{ar(a,3);let[y,m,d]=a.map(i1);(y<1900||y>9999)&&T(NU);return ok(M.round((Date.UTC(y,m-1,d)+E0)/D0))},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
ev=n=>{let[k,a,b,c]=n;if(k=='l')return a?.e?T(a):a;if(k=='g')return b?gv(a[1]*32+a[0]):T(VA);if(k=='n'){let v=ev(b);return a=='+'?v:(v=N(v))?-v:0}if(k=='p')return N(ev(a))/100;if(k=='f')return(FN[a]||T(NE))(b);if(a=='&')return S(ev(b))+S(ev(c));if('=<>'.includes(a[0])){let o=od(ev(b),ev(c));return o?a=='<>'||a[0]==(o<0?'<':'>'):a.includes('=')}let x=N(ev(b)),y=N(ev(c));return fn(a=='+'?x+y:a=='-'?x-y:a=='*'?x*y:a=='/'?y?x/y:T(DV):!x&&!y?T(NU):!x&&y<0?T(DV):x**y)},
fm=v=>v?.e??(v+''===v?JSON.stringify(v):!!v===v?v?'TRUE':'FALSE':v?''+v:'0');
return or.map(([rf,k])=>`${rf}\t${fm(gt(k))}\n`).join('')};
for(let id of f.readdirSync(I).sort()){let t;try{t=f.readFileSync(`${I}/${id}/workbook.txt`,'utf8')}catch{continue}f.mkdirSync(`${O}/${id}`,{recursive:true});f.writeFileSync(`${O}/${id}/values.txt`,wb(t))}

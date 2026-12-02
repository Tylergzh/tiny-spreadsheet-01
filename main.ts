import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,N,A,U,K]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const J=v=>v&&v.e,f=x=>isFinite(x)?x:U,P=Date.UTC(1899,11,30);
const T=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const n=v=>typeof v=='number'?v:v===null?0:J(v)?v:typeof v=='boolean'?+v:(m=T.exec(v))?m[2]?+m[1]/100:+m[1]:V;
const t=v=>typeof v=='string'?v:v===null?'':J(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE': +v.toPrecision(15)+'';
const b=v=>typeof v=='boolean'?v:J(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
const w=v=>J(v)?v:Math.trunc(v);
const o=(a,b)=>{a=a??{number:0,string:'',boolean:false}[typeof b];b=b??{number:0,string:'',boolean:false}[typeof a];const _=v=>'nsb'.indexOf((typeof v)[0]),r=_(a),s=_(b);if(r!=s)return r<s?-1:1;if(r==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const X=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const p=s=>{const q=[];let a=0,x;while(a<s.length){X.lastIndex=a;x=X.exec(s);if(!x)break;a=X.lastIndex;q.push(x.slice(1))}let i=0;const e=v=>q[i]&&q[i][4]==v,B=(g,y)=>()=>{let a=g();while(q[i]&&y.includes(q[i][4])){const o=q[i++][4];a=[7,o,a,g()]}return a},g=()=>{const t=q[i++];if(t[0]!==undefined)return[0,+t[0]];if(t[1]!==undefined)return[0,t[1].slice(1,-1).replaceAll('""','"')];if(t[2]!==undefined){const z=t[2].replaceAll('$','').split(':'),A=at(z[0]);if(!z[1])return[1,A[0],A[1]];const C=at(z[1]);return[2,Math.min(A[0],C[0]),Math.min(A[1],C[1]),Math.max(A[0],C[0]),Math.max(A[1],C[1])]}if(t[3]!==undefined){const w=t[3].toUpperCase();if(e('(')){i++;const a=[];while(!e(')')){a.push(k());if(e(','))i++}i++;return[4,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}const r=k();i++;return r},u=()=>e('-')||e('+')?[5,q[i++][4],u()]:g(),h=()=>{let a=u();while(e('%')){i++;a=[6,a]}return a};let k=h;for(const y of['^','*/','+-','&','= <><=>='])k=B(k,y);return k()};
const W=T=>{const M=new Map,O=[];for(const L of T.split('\n')){if(!L)continue;const t=L.indexOf('\t'),q=L.slice(0,t),s=L.slice(t+1),x={c:q.charCodeAt(0)-64,r:+q.slice(1),R:q,f:0,C:0};if(s[0]=='='){x.f=1;try{x.a=p(s.slice(1))}catch{x.a=[3,'?']}O.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(x.r*32+x.c,x)}
const H=(n,s)=>{const q=[n];while(q.length){const t=q.pop(),k=t[0];if(k==1){const y=M.get(t[2]*32+t[1]);if(y&&y.f)s.add(y)}else if(k==2){for(const y of O)if(y.c>=t[1]&&y.c<=t[3]&&y.r>=t[2]&&y.r<=t[4])s.add(y)}else if(k==7)q.push(t[2],t[3]);else if(k==5)q.push(t[2]);else if(k==6)q.push(t[1]);else if(k==4)q.push(...t[2])}};
for(const x of O){const s=new Set;H(x.a,s);x.d=[...s]}
for(const v of O){const q=[...v.d],e=new Set([v]);let c=0;while(q.length){const t=q.pop();if(t===v){c=1;break}if(e.has(t))continue;e.add(t);q.push(...t.d)}if(c)v.C=1}
const g=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.C)return K;if(x.v!==undefined)return x.v;const v=E(x.a);return x.v=v===null?0:v};
const r=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const s=q=>{const o=[];for(let y=q[2];y<=q[4];y++)for(let x=q[1];x<=q[3];x++)o.push(g(x,y));return o};
const z=a=>{const o=[];for(const x of a){const q=r(x);if(q){for(const v of s(q)){if(J(v))return v;if(v===+v)o.push(v)}}else{const v=n(E(x));if(J(v))return v;o.push(v)}}return o};
const l=(v,A,t)=>{let f=-1;for(let k=0;k<A.length;k++){const x=A[k];if(x===null||J(x)||typeof x!=typeof v)continue;const o2=o(x,v);if(t==0){if(o2==0)return k}else if(t>0?o2<=0:o2>=0)f=k;else break}return f};
const L=(a,k)=>{const x=t(E(a[0]));if(J(x))return x;const y=a.length==2?C2(a[1]):1;if(J(y))return y;if(y<0)return V;return k=='LEFT'?x.slice(0,y):y==0?'':x.slice(-y)};
const h=(a,k)=>{let x=n(E(a[0]));if(J(x))return x;x=Math.floor(x);if(x<61||x>2958465)return U;const z=new Date(P+x*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k]};
const S2=(a,k)=>{const x=z(a);if(J(x))return x;const s=x.reduce((p,y)=>p+y,0);return k=='SUM'?f(s):k=='AVERAGE'?x.length?f(s/x.length):D:x.reduce((m,y)=>k=='MIN'?y<m?y:m:y>m?y:m,x[0]??0)};
const C2=a=>w(n(E(a)));
const Q={
SUM:S2,AVERAGE:S2,MIN:S2,MAX:S2,
COUNT:a=>{let k=0;for(const x of a){const q=r(x);if(q){for(const v of s(q))k+=v===+v;continue}const v=E(x);k+=v===+v||typeof v=='boolean'||(typeof v=='string'&&!J(n(v)))}return k},
IF:a=>{const c=b(E(a[0]));if(J(c))return c;return c?E(a[1]):a.length==3?E(a[2]):false},
VLOOKUP:a=>{const v=E(a[0]);if(J(v)||v===null)return J(v)?v:A;const q=r(a[1]);if(!q)return V;const y=C2(a[2]);if(J(y))return y;const y2=a.length==4?b(E(a[3])):true;if(J(y2))return y2;if(y<1)return V;if(y>q[3]-q[1]+1)return R;const k=l(v,s([2,q[1],q[2],q[1],q[4]]),y2?1:0);return k<0?A:g(q[1]+y-1,q[2]+k)},
INDEX:a=>{const q=r(a[0]);if(!q)return V;let m=C2(a[1]);if(J(m))return m;let y=1;if(a.length==3){y=C2(a[2]);if(J(y))return y}else if(q[2]==q[4]&&q[3]>q[1]){y=m;m=1}if(m<1||y<1)return V;if(m>q[4]-q[2]+1||y>q[3]-q[1]+1)return R;return g(q[1]+y-1,q[2]+m-1)},
MATCH:a=>{const v=E(a[0]);if(J(v)||v===null)return J(v)?v:A;const q=r(a[1]);if(!q)return V;let t2=1;if(a.length==3){t2=C2(a[2]);if(J(t2))return t2;t2=Math.sign(t2)}if(q[2]!=q[4]&&q[1]!=q[3])return A;const k=l(v,s(q),t2);return k<0?A:k+1},
CONCAT:a=>{let o='';for(const x of a){const q=r(x);for(const v of q?s(q):[E(x)]){const u=t(v);if(J(u))return u;o+=u}}return o},
LEFT:L,RIGHT:L,
LEN:a=>{const x=t(E(a[0]));return J(x)?x:x.length},
DATE:a=>{const y=a.map(C2);for(const j of y)if(J(j))return j;if(y[0]<1900||y[0]>9999)return U;const s=(Date.UTC(y[0],y[1]-1,y[2])-P)/864e5;return s<61||s>2958465?U:s},
YEAR:a=>h(a,0),
MONTH:a=>h(a,1),
DAY:a=>h(a,2)};
const B=(p,a,b)=>{if(p=='&'){const s=t(a);if(J(s))return s;const y=t(b);return J(y)?y:s+y}if(p[1]||p=='='||p=='<'||p=='>'){if(J(a))return a;if(J(b))return b;const o2=o(a,b);return p=='='?o2==0:p=='<>'?o2!=0:p=='<'?o2<0:p=='>'?o2>0:p=='<='?o2<=0:o2>=0}const x=n(a);if(J(x))return x;const y=n(b);if(J(y))return y;if(p=='/')return y==0?D:f(x/y);if(p!='^')return f(p=='+'?x+y:p=='-'?x-y:x*y);if(x==0&&y==0)return U;if(x==0&&y<0)return D;const z=Math.pow(x,y);return Number.isNaN(z)?U:f(z)};
const E=a=>{const k=a[0];if(k==0)return a[1];if(k==1)return g(a[1],a[2]);if(k>1&&k<4)return k==2?V:N;if(k==5){if(a[1]=='+')return E(a[2]);const x=n(E(a[2]));return J(x)?x:-x}if(k==6){const x=n(E(a[1]));return J(x)?x:x/100}if(k==4){const y=Q[a[1]];return y?y(a[2],a[1]):N}return B(a[1],E(a[2]),E(a[3]))};
const Z=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':J(v)?v.e:''+v;
return O.map(x=>x.R+'\t'+Z(g(x.c,x.r))+'\n').join('')};
for(const i of readdirSync(I).sort()){const o=O+'/'+i;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+i+'/workbook.txt','utf8')))}

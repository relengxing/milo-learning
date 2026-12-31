var e=`milo-profiles-v1`,t=[`fox`,`rabbit`,`cat`,`dog`,`bird`,`sheep`,`teddy-bear`,`duck`,`horse`,`butterfly`,`fish`,`cow`],n=[[2,`亲子初探`,`一起指一指，从两个选项和简单动作开始。`],[3,`动手发现`,`听短口令，认识数量和形状，自己试一试。`],[4,`观察比较`,`根据线索分类，尝试两步任务和简单预测。`],[5,`推理表达`,`按顺序完成任务，先猜想再用实验验证。`],[6,`自主挑战`,`规划路线、记住多条线索，讲一讲自己的办法。`]],r={id:`first`,name:`宝宝`,icon:`fox`,age:3},i=t.length,a=()=>({current:`first`,children:[{...r}]}),o=a();function s(){return o.children.map(e=>e.id)}function c(){return o.children.find(e=>e.id===o.current)}function l(e,t=o.current){return t===`first`?e:e+`:`+t}function u(e){return n.find(([t])=>t===e)||n[1]}function d(e){return typeof e==`string`?e.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,``).trim().normalize():``}function f(e){let r=d(e?.name);return!!r&&r===e.name&&[...r].length<=10&&t.includes(e.icon)&&n.some(([t])=>t===e.age)}function p(t){let n=t.getItem(e);if(n==null)return a();let r=JSON.parse(n);if(!Array.isArray(r?.children)||!r.children.length||r.children.length>i||r.children[0]?.id!==`first`||!r.children.every(e=>f(e)&&typeof e.id==`string`&&(e.id===`first`||/^[a-f0-9]{24}$/.test(e.id)))||new Set(r.children.map(e=>e.id)).size!==r.children.length||!r.children.some(e=>e.id===r.current))throw Error(`Invalid profiles`);return r}function m(e){try{o=p(e??globalThis.localStorage)}catch{o={...a(),unavailable:!0}}return o}function h(){return Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,`0`)).join(``)}function g(t,n,r){let a;try{let s=n??globalThis.localStorage,{children:c}=p(s),{id:l,name:u,icon:m,age:g}=t,_=l==null;if(_&&c.length>=i)return{error:`本机档案已满。`};let v=c.find(e=>e.id===l);if(!_&&!v)return{error:`档案已变化，请重新打开应用。`};let y=u===void 0&&v?v:{id:_?h():l,name:d(u),icon:m,age:g};if(!f(y))return{error:`请填写 1 至 10 个字的昵称，并选好年龄和头像。`};if(c.some(e=>e.id!==y.id&&e.name.toLowerCase()===y.name.toLowerCase()))return{error:`这个昵称已经用过啦，换一个吧。`};let b={current:y.id,children:_?[...c,y]:c.map(e=>e.id===l?y:e)};return _&&r&&(a=r(y.id,s)),s.setItem(e,JSON.stringify(b)),o=b,{roster:o}}catch{return a?.(),{error:`档案未保存。请检查本机网站存储权限和剩余空间。`}}}var _={m:[-.19,1,0,0,0,.45,0,.2],f:[.12,.035,1,0,0,.89,0,.24],t:[.09,.04,0,.94,0,.78,0,.21],s:[.45,.13,.16,.11,0,.64,0,.46],r:[-.56,0,0,.17,0,.85,.46,.08],e:[1,0,0,0,0,.84,0,.88],i:[.27,0,0,.12,0,.87,0,.42],a:[.27,0,0,.02,0,.94,0,.68],o:[-.34,0,0,0,0,1.27,.91,.04],u:[-.85,0,0,0,0,.98,1,0],d:[.19,0,0,.91,1,.93,0,.24],l:[.19,0,0,1,.32,1.03,0,.36],c:[-.61,.06,.1,.15,0,.74,.65,.04],h:[.39,0,0,.08,0,1.11,0,.57],w:[-.96,0,0,0,0,.71,1,0],n:[-.04,0,0,.04,0,.71,.08,.21],g:[-.02,.03,0,.32,0,.78,.04,.19]};_[1]=_.e,_[2]=_.a,_[3]=_.o;var v=Object.freeze({spread:0,press:0,bite:0,tongue:0,tip:0}),y=e=>e*e*(3-2*e);function b(e,t,n=null,r=!1){let i=Math.floor(t);if(!e||!(t>0&&t<e.length)||!_[e[i]])return n?{...v,...n}:v;let a=Math.floor(t-.5),o=t-.5-a,s=1-o,c=s*s*s/6,l=(4-6*o*o+3*o*o*o)/6,u=(4-6*s*s+3*s*s*s)/6,d=o*o*o/6,f=r?[0,c,l,u,d,0]:[c*.2,c*.6+l*.2,l*.6+(c+u)*.2,u*.6+(l+d)*.2,d*.6+u*.2,d*.2],p=i,m=i;for(;p>a-2&&_[e[p-1]];)p--;for(;m<a+3&&_[e[m+1]];)m++;let h=r?1:2,g=y(Math.min(1,(t-p)/h))*y(Math.min(1,(m+1-t)/h)),b=0,x=0,S=0,C=0,w=0,T=0,E=0,D=0;for(let t=p;t<=m;t++){let n=_[e[t]],r=f[t-a+2]*g;b+=r*n[0],x+=r*n[1],S+=r*n[2],C+=r*n[3],w+=r*n[4],T+=r*(n[5]-1),E+=r*n[6],D+=r*(n[7]-1)}let O={spread:b,press:x,bite:S,tongue:C,tip:w};if(!n)return O;if(r||!n.open)return{...O,...n};let k=n.open*(2.5-1.5*n.open);return{...O,open:Math.min(1,n.open*(1+T)),round:Math.min(1,(1-.76*g)*n.round+.76*k*E),smile:Math.max(0,n.smile*(1+D))}}var x={ben:{wrist:[412,398],rays:[[371,354,321,277],[386,286,381,201],[408,278,426,190],[429,283,454,206],[445,301,481,242]]},lily:{wrist:[418,448],rays:[[369,388,339,309],[393,320,407,225],[415,314,442,215],[435,324,470,234],[450,341,495,274]]},mia:{wrist:[419,445],rays:[[376,388,345,330],[392,333,396,258],[414,324,436,245],[434,333,460,257],[446,348,487,287]]}},S=(e,t=0,n=1)=>Math.max(t,Math.min(e,n)),C=e=>(e=S(e))*e*(3-2*e),w=Math.PI/180;function T(e,t){if(Object.hasOwn(x,e))return x[e];let n=t.map(e=>e[0]),r=t.map(e=>e[1]),i=Math.min(...n),a=Math.min(...r),o=Math.max(1,Math.max(...n)-i),s=Math.max(1,Math.max(...r)-a),c=x.ben.rays.map(e=>e.map((e,t)=>t%2?a+(e-166)*s/346:i+(e-302)*o/210));return{wrist:[i+.54*o,a+.695*s],rays:c}}function E(e){let t=new Uint8Array(262144),n=e.map(e=>e[1]),r=Math.min(512,Math.ceil(Math.max(...n)));for(let i=Math.max(0,Math.floor(Math.min(...n)));i<r;i++)for(let n=0;n<4;n++){let r=i+(n+.5)*.25,a=[],o=e.at(-1);for(let t of e){let[e,n]=o,[i,s]=t;n<=r!=s<=r&&a.push(e+(i-e)*(r-n)/(s-n)),o=t}a.sort((e,t)=>e-t);for(let e=1;e<a.length;e+=2){let n=S(a[e-1],0,512),r=S(a[e],0,512);for(let e=Math.floor(n);e<r;e++){let a=512*i+e,o=Math.round(64*(Math.min(e+1,r)-Math.max(e,n)));t[a]=Math.min(255,t[a]+o)}}}return t}var D=new WeakMap;function O(e,t){if(!t?.length)return null;if(D.has(t))return D.get(t);let{wrist:[n,r],rays:i}=T(e,t),a=t.map(e=>e[0]),o=t.map(e=>e[1]),s=Math.max(0,Math.floor(Math.min(...a))-2),c=Math.max(0,Math.floor(Math.min(...o))-2),l=Math.min(512,Math.ceil(Math.max(...a))+2),u=Math.min(512,Math.ceil(Math.max(...o))+2),d=Math.min(72,Math.max(2,Math.ceil((l-s)/3))),f=Math.min(120,Math.max(2,Math.ceil((u-c)/3))),p=2*(d+1)*f+2*(f-1),m=new Float32Array(p*16),h=i.map(([e,t,n,r],i)=>{let a=Math.hypot(n-e,r-t);return{x:e,y:t,dx:(n-e)/a,dy:(r-t)/a,length:a,i}});function g(e,t){let i=e-n,a=t-r,o=C((29-a)/64),s=34+23*C((-a-8)/58),c=i+.12*a,l=23*Math.sqrt(Math.max(.055,1-(c/s)**2)),u=0,d=0,f=0,p=0,m=0,g=0,_=0,v=0;for(let n of h){let r=e-n.x,i=t-n.y,a=r*n.dx+i*n.dy,o=(r*n.dy-i*n.dx)**2+Math.min(0,a)**2;if(o>1600)continue;let s=Math.exp(-o/93),c=s*C((a+6)/35)*C((37-Math.sqrt(o))/24),l=n.i===0?.63:.82+.08*n.i;u+=s,d+=n.dx*s,f+=n.dy*s,p+=c,m+=Math.max(0,a)*c*l,g+=Math.max(0,a-.48*n.length)*c*l,_+=s*[-1.05,-.5,-.08,.34,.78][n.i],v+=Math.max(0,a)*c}let y=u>0?1/u:0;return p*=y,[e,t,l*(1-.69*p)+4*o+p*2,-1,i,a,o,p,d*y,f*y,m*y,g*y,e,t,_*y,v*y]}let _=0,v,y=e=>{m.set(e,_),_+=16};for(let e=0;e<=f;e++){let t=Array.from({length:d+1},(t,n)=>g(s+(l-s)*n/d,c+(u-c)*e/f));if(v){e>1&&(y(v[d]),y(v[0]));for(let e=0;e<=d;e++)y(v[e]),y(t[e])}v=t}let b={vertices:m,mask:E(t),count:p};return D.set(t,b),b}var k={lily:[.19,.318,.456,.61,.773],ben:[.208,.356,.509,.634,.767],mia:[.176,.31,.464,.615,.78]};function A(e,t,n=0){if(!(t>0&&t<1))return null;let r=Object.hasOwn(k,e)?k[e]:[.2,.338,.49,.636,.78],i=C(t/(r[0]+.016)),a=C((t-r[4])/(1-r[4])),o=i*(1-a),s=n<0?.58:n>0?1.13:1;function c(e){let t=[-.96,.88,-.89,.58,-.49],n=.72+-1.68*C(e/r[0]);for(let i=1;i<r.length;i++){let a=C((e-r[i-1])/(r[i]-r[i-1]));n+=(t[i]-t[i-1])*a}return n+.96*C((e-r[4])/.2)}let l=c(t)*s,u=c(t+.023)*s,d=c(t-.026)*s,f=1-o,p=e===`ben`?16:e===`mia`?10:e===`lily`?8:4,m=f*396+7+(2.8*u+3.8*a)*o,h=p-9*Math.sin(Math.PI*f)-C((l+.05)*.94)*(e===`lily`?11:6),g=w*(-3.1+5.9*l+f*7.5),_=w*(3.6+3.2*d+f*14),v=w*(-3+8.2*u-f*10),y=w*(3.8+4.3*Math.abs(d)+17*f),b=w*(-1.4+1.4*d-3.1*f);return{x:h,y:m,arm:w*1.17*u,roll:g,pitch:_,yaw:v,flex:y,spread:b}}function j(e){let t,n,r=2550,i=0,a=null,o=0,s=null;return(c,l,u,d,f)=>{if(f)return t=n=a=s=null,i=0,null;if(c!==t&&(!c&&s&&!u?(a=s,o=0):a=null,t=c,i=0,n=t?.getAnimations?.().find(e=>e.animationName===`teacher-hello`),r=Number(n?.effect?.getComputedTiming().duration)||2550),c)n?.currentTime==null?u||(i+=Math.min(.05,l)/2.55):i=Number(n.currentTime)/r,s=A(e,i,d);else if(a){u||(o+=Math.min(.05,l));let e=C(o/.32);s={...a,x:a.x+19*e,y:a.y+(400-a.y)*e,pitch:a.pitch+.17*e,flex:a.flex+.23*e},e>=1&&(s=a=null)}else s=null;return s}}var M={lily:[[392,188],[512,188],[512,382],[455,389],[449,416],[448,424],[456,441],[461,476],[478,512],[405,512],[398,481],[393,461],[386,445],[379,433],[365,423],[355,410],[345,380],[340,352],[334,331],[330,315],[331,307],[335,303],[342,302],[350,307],[357,319],[363,343],[369,356],[376,336],[379,309],[383,280],[385,254],[388,227]],ben:[[345,166],[512,166],[512,512],[395,512],[386,474],[379,440],[368,410],[356,385],[351,375],[338,360],[321,331],[302,298],[309,260],[338,225]],mia:[[394,205],[512,205],[512,512],[382,512],[388,481],[391,465],[399,456],[394,445],[375,419],[359,389],[349,355],[336,334],[341,324],[348,321],[359,326],[366,337],[374,351],[377,322],[379,293],[385,257]]},N=Math.PI/180,P=e=>Math.min(1,Math.max(0,e)),ee=e=>(e=P(e))*e*(3-2*e),F=(e,t,n,r)=>ee((e-t)/(n-t))*ee((r-e)/(r-n)),te={lily:{phase:0,size:1,pace:1.03,tilt:5.25},ben:{phase:2.1,size:1.04,pace:.94,tilt:4.65},mia:{phase:4.2,size:.93,pace:1.08,tilt:5.65}},ne={phase:2.8,size:.96,pace:1,tilt:5},re={...v,open:0,round:0,smile:0};function ie(e,t=Math.random){let{phase:n,size:r,pace:i,tilt:a}=Object.hasOwn(te,e)?te[e]:ne,o=n+t()*1.45,s=0,c=0,l=``,u=1,d=1.58+t()*.78,f=-2,p=0,m=0,h=.92+t(),g=-1,_=0,v=0,y=0,b=-4,x=0,S=1,C=-1,w=0,T=-1,E=0,D=1,O=1/0,k=-2,A=0,j=1,M={yaw:0,pitch:0,roll:0,lean:0,breath:0,forward:0,gazeX:0,gazeY:0,brow:0,arch:0,cheek:0,blink:0,...re},N={};function P(e,t,n,r){let i=M[e]-t,a=N[e]||0,o=Math.exp(-n*r),s=(a+n*i)*r;M[e]=t+(i+s)*o,N[e]=(a-n*s)*o}let ie=e=>(e+1+ +(t()<.5))%3;return function(e,te,ne,ae,oe=!1){let I=Math.max(0,Math.min(.07,e));if(!I)return M;let L=s+=I;l!==te&&(l=te,c=0,y=1.28+t()*.42,j=.87+t()*.21,l===`listen`||l===`idle`?(O=L+2.6+t()*1.9,u=t()<.32?-1:1):O=1/0,(l===`card`||l===`listen`)&&L-f>1.6&&t()<.62&&(d=Math.min(d,L+.06+t()*.09))),c+=I,L>=d&&(f=L,p=.068+t()*.024,m=.117+t()*.052,d=L+3.04+t()*2.91),L>=h&&(_=(t()-.5)*1.65,v=(t()-.5)*.64,g=L,h=L+1.06+t()*1.85),L>=O&&(k=L,A=ie(A),O=L+4.1+t()*3.4);let R=ne?ae:re,z=R.intent===`ask`?R.emotion:0,se=R.intent===`cheer`?R.emotion:0,B=R.intent===`invite`?R.emotion:0,V=R.intent===`notice`?R.emotion:0,H=R.open*(1-(R.press||0));H>.075&&(L-C>.32&&(b=L,x=ie(x),S=.79+t()*.31,D=t()<.5?-1:1),C=L),H>.57&&w<=.57&&L-T>.54&&L-b>.26&&(E=Math.min(1,H+.08),T=L),w=H;let ce=(L-b)*i,U=S*F(ce,0,.19,.65),W=E*F(L-T,0,.11,.45),le=x===0?2.45*F(ce,.045,.29,.74):x===1?-1.8*U+1.85*F(ce,.22,.48,.84):1.5*U-1.36*F(ce,.26,.62,.94),G=l===`card`?ee((y+.61-c)/.61):0,ue=F(L-g,0,.105,.74),K=l===`greet`?j*F(c,0,.52,2.68):0,q=l===`listen`?(.52+.48*ee((3.84-c)/1.96))*j:0,de=l===`idle`?F(c,0,.5,2.22):0,J=l===`speak`?F(c,0,.37,1.45):0,et=q*F(c,0,.33,1.12),Y=(L-k)*i,X=q||l===`idle`?F(Y,0,.36,1.32):0,tt=A===0?3.3*X:A===1?-1.64*X:2.85*F(Y,0,.21,.57)+1.82*F(Y,.45,.66,1.04),nt=l===`greet`?4.25*F(c,.28,.61,1.06):q?3.62*F(c,.16,.57,1.02):2.7*de,Z=Math.sin(L*1.48+o)+.22*Math.sin(L*2.3),rt=Math.sin(L*.94+o)+.43*Math.sin(L*1.82+n*.5),Q=(e,t,n)=>{oe?M[e]=N[e]=0:P(e,t*r,n,I)};Q(`gazeX`,ue*_+G*3.62*(1-z),35),Q(`gazeY`,ue*v+G*.74-.17*q-.57*V,31),Q(`yaw`,10.5*G*(1-.64*z)-2.16*K-1.53*q*u+1.31*rt+D*U,9.6),Q(`pitch`,1.24*G+nt+tt-1.41*J+le+.73*Math.sin(L*1.74+n)+H*.52+W*1.13-2.1*z+1.38*se-1.4*V,12),Q(`roll`,-3.83*K+2.32*G+u*(a*q+.94*X)+D*(1.37*U+.76*J)+.86*Math.sin(L*1.17+n)+.62*Math.cos(L*2.17)-1.3*de+D*(z*2.2+B*1.63),8.3),Q(`lean`,-7.1*K+8.6*G+4.62*q*u+2.95*rt+D*1.55*U,6.8),Q(`breath`,2.08*Z-1.38*U-1.17*K,7),Q(`forward`,.024*q+.012*X+.014*J+.011*K+.0045*Z+.017*z+.011*B+.009*V,7.4),Q(`brow`,.79*K+.46*J+.26*q+.61*et+.49*U+.16*rt+.19*W+.31*X+.62*z+.51*V+.28*se,13),Q(`arch`,u*(.19*et+.12*X)+.14*D*U-.07*G+.23*D*z,11),Q(`cheek`,.63*K+.71*de+.54*q+.29*U+.11*Z+.12*W+.32*X+.52*se+.35*B+.11*Math.max(0,R.spread||0),11);let it=L-f;return M.blink=oe||it>p+.02+m?0:ee(it/p)*ee((p+.02+m-it)/m),P(`open`,R.open,62,I),P(`round`,R.round,49,I),P(`smile`,R.smile,50,I),P(`spread`,R.spread||0,61,I),P(`press`,R.press||0,88,I),P(`bite`,R.bite||0,75,I),P(`tongue`,R.tongue||0,70,I),P(`tip`,R.tip||0,72,I),M}}function ae({yaw:e,pitch:t,roll:n}){let r=t*N,i=e*N,a=n*N,o=Math.cos(r),s=Math.sin(r),c=Math.cos(i),l=Math.sin(i),u=Math.cos(a),d=Math.sin(a);return[u*c-d*s*l,d*c+u*s*l,-o*l,-d*o,u*o,-s,u*l-d*s*c,d*l+u*s*c,o*c]}var oe={lily:{eyes:[214,193,303,191],width:22,height:6.4,nose:[261,246],chin:350,ear:230,lip:[217,262,307,278,286,275],teeth:[264,281,38],brow:158},ben:{eyes:[217.5,181.5,299,180],width:19,height:5,nose:[260,225],chin:326,ear:210,lip:[218,261,303,259,262,257],teeth:[262,263,35],brow:153},mia:{eyes:[214.5,219.5,295.5,217.8],width:20,height:5.6,nose:[256,270],chin:364,ear:243,lip:[215,258,298,297,305,295],teeth:[258,301.5,37],brow:194}},I=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},L=(e,t)=>Math.exp(-e*e-t*t);function R(e,t=oe[e]){let[n,r,i,a,o,s]=t.lip,[c,l]=t.nose,[u,d,f,p]=t.eyes,[m,h,g]=t.teeth,_=[],v=[],y=[];for(let e=0;e<=512;e+=e>=152&&e<360?2:8)y.push(e);let b=y.length;function x(e,x){let S=_.length/16;for(let C=0;C<=e;C++){let w=C/e;for(let e=0;e<b;e++){let T=y[e],E=(T-r)/(T<r?r-n:i-r),D=Math.min(1,Math.abs(E)),O=o+.5+((E<0?a:s)-o)*D**2,k=x===0?O:x<0?O*w:O+(512-O)*w,A=T-c,j=k-O,M=I(t.chin+48,t.chin-18,k)*(1-I(95,206,Math.abs(A))*I(t.ear+25,t.chin+26,k)),N=105*Math.sqrt(Math.max(.02,1-.6*(A/123)**2-.38*((k-t.ear+39)/167)**2)),P=L((Math.abs(A)-58)/37,(k-l+7)/37),ee=L((T-u)/27,(k-d)/18)+L((T-f)/27,(k-p)/18),F=L((T-r)/46,j/19),te=L(A/14,(k-l+24)/38),ne=L(A/17,(k-l)/12),re=36+18*L(A/65,(k-t.chin)/74),ie=re+(N-re)*M+18*te+20*ne+8*P+8*F-6*ee,ae=L((Math.abs(A)-46)/32,(k-t.brow)/13),oe=L((Math.abs(T-r)-43)/18,j/16),R=Math.max(0,1-E*E),z=L((T-r)/48,j/(j<0?16:24)),se=I(0,25,j)*I(t.chin+36,t.chin-5,k)*I(97,46,Math.abs(A)),B=x===0?w:+(x===1),V=L(0,j/(j<0?13:27)),H=x===0,ce=H?m+E*g:T,U=H?h-D*D*1.1-E*.9:k;if(_.push(T,k,ie,M,ae,P,oe,z,se,V,B,+!!H,ce,U,R,E),C&&e){let t=S+C*b+e;v.push(t-b-1,t-b,t,t-b-1,t,t-1)}}}}return x(100,-1),x(8,0),x(64,1),{vertices:new Float32Array(_),indices:new Uint16Array(v),profile:t}}var z=`
precision highp float;
attribute vec4 point;
attribute vec4 muscle;
attribute vec4 jaw;
attribute vec4 material;
uniform mat3 rotation;
uniform vec4 reach;
uniform vec4 palm;
uniform vec3 pivot;
uniform vec3 torso;
uniform vec3 expression;
uniform vec3 lips;
uniform vec4 articulation;
uniform vec2 lipCenter;
uniform vec4 eyes;
uniform vec2 size;
varying vec4 skin;
varying vec4 lining;
mat2 turn(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
void waveHand() {
  // Relative to the wrist. Flex each knuckle along its finger axis before
  // rotating the palm, then the entire forearm around the lower elbow.
  vec3 v=vec3(muscle.xy,point.z-11.);
  float flex=palm.z;
  float d=jaw.z*(cos(flex)-1.)+jaw.w*(cos(flex*1.66)-cos(flex));
  v.xy+=jaw.xy*d+vec2(-jaw.y,jaw.x)*material.w*material.z*palm.w;
  v.z+=jaw.z*sin(flex)+jaw.w*(sin(flex*1.66)-sin(flex));
  vec3 rotated=v;
  rotated.yz=turn(-palm.x)*rotated.yz;
  rotated.xz=turn(palm.y)*rotated.xz;
  rotated.xy=turn(reach.w)*rotated.xy;
  v=mix(v,rotated,muscle.z);
  vec2 elbow=vec2(17.,134.);
  v.xy=elbow+turn(reach.z)*(v.xy-elbow);
  vec2 pos=point.xy-muscle.xy+v.xy*(1.+v.z*.00068)+reach.xy;
  pos+=vec2(torso.x*.59,torso.y*.42)*muscle.z;
  gl_Position=vec4((pos-256.)*vec2(1.,-1.)/288.,0.,1.);
  skin=vec4(material.xy,2.,0.);
  lining=vec4(0.);
}
void main() {
  if(point.w<-.5){waveHand();return;}
  vec3 pos=point.xyz;
  float w=point.w;
  float open=lips.x, roundness=lips.y, smile=lips.z;
  float spread=articulation.x, press=articulation.y;
  float bite=articulation.z, tongue=articulation.w;
  float compress=clamp(press*1.18,0.,1.);
  open*=1.-compress;
  float brow=expression.x, cheek=expression.y;
  float corner=muscle.z, lip=muscle.w;
  float dx=pos.x-lipCenter.x;
  float gap=material.z;
  // A rounded vowel closes the corners while keeping a broad, shallow
  // central arc. Keep the two lips the same thickness throughout the turn.
  float u=abs(material.w);
  float oo=smoothstep(.28,.9,-spread);
  float width=.68-.15*oo;
  // A soft ellipse for O, a narrower lip tube for U. Both fade into a
  // closed outer seam before reaching the original smile corners.
  float oval=sqrt(max(0.,1.-pow(u/width,2.12)));
  float converge=smoothstep(.04,.86,roundness);
  float arch=gap*(1.+.18*(1.-gap));
  float contact=jaw.y*mix(arch,oval,converge);
  // Lower jaw pivots about the ear. Its weight fades into the cheeks and neck.
  float angle=.164*open*jaw.x*(1.-.41*roundness)*(1.-.24*bite);
  vec2 arm=pos.yz-pivot.yz;
  pos.yz=pivot.yz+mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*arm;
  float lift=2.5+smile*2.1+(3.6+oo*1.1)*converge;
  float opening=21.*open*(1.+(.04-.18*oo)*roundness)*(1.-.49*bite-.07*tongue);
  // Keep the upper edge stable when the lower lip touches the upper teeth.
  // Both surfaces and all intervening rows meet at the same rounded seam.
  pos.y-=contact*bite*1.12;
  pos.y+=(lipCenter.y-point.y)*lip*(.17*press+.10*bite);
  pos.x+=dx*((spread>0.?.06:.043)*spread*(lip+.58*corner));
  pos.z+=lip*(max(0.,-spread)*2.2+.8*press)-bite*contact*jaw.z*1.5;
  pos.y+=contact*(opening*jaw.z-open*lift);
  float purse=smoothstep(0.,.79,lip+.65*corner);
  float soften=smoothstep(0.,1.,roundness);
  pos.y+=soften*(purse*1.56+corner*3.32+(lipCenter.y-point.y)*jaw.y*purse*.28)-.72*smile*lip;
  pos.x+=dx*(lip*.049*smile-(.155+.042*oo)*soften*purse);
  pos.z+=lip*roundness*3.8;
  // The cheek lifts the lower lid when smiling. Keep the bridge of the
  // nose, the outer eye corners and any glasses clear of the eyelid weights.
  vec2 center=point.x<lipCenter.x?eyes.xy:eyes.zw;
  vec2 q=(point.xy-center)/size;
  float lid=(1.-smoothstep(.54,1.24,abs(q.x)))*
    (1.-smoothstep(.45,2.55,abs(q.y)));
  pos.y-=lid*(smoothstep(-.75,.9,q.y)-.28)*max(0.,cheek)*min(2.,size.y*.32);
  float raise=brow+sign(dx)*expression.z;
  pos.y-=muscle.x*raise*3.32+muscle.y*(cheek+smile*.43)*2.43+corner*(cheek+smile)*1.86;
  pos.x+=sign(dx)*corner*1.25*cheek;
  pos.z+=muscle.y*cheek*1.7;
  // Neck rotation, shifting shoulders and a small amount of perspective.
  pos=mix(pos,pivot+rotation*(pos-pivot),w);
  float trunk=smoothstep(0.,124.,512.-point.y);
  pos.x+=torso.x*(.46*trunk+.54*w);
  pos.y+=trunk*torso.y;
  pos.xy=(pos.xy-vec2(256.,275.))*(1.+torso.z*w)+vec2(256.,275.);
  gl_Position=vec4((pos.xy-256.)*vec2(1.,-1.)/288.,-pos.z/288.,1.);
  skin=vec4(material.xy,jaw.w,material.w);
  // Teeth stay attached to the upper jaw while the tongue and lower lip drop.
  float depth=opening*contact;
  lining=vec4(depth*jaw.z,roundness,tongue,bite);
}
`,se=`
precision highp float;
uniform sampler2D sheet;
uniform sampler2D coverageMap;
uniform vec4 eyes;
uniform vec2 size;
uniform vec3 gaze;
uniform float tip;
varying vec4 skin;
varying vec4 lining;
vec4 sampleAt(vec2 pixel){
  return texture2D(sheet,clamp(pixel,vec2(.65),vec2(511.35))/vec2(1024.,1536.));
}
void main(){
  vec2 uv=skin.xy;
  if(skin.z>1.5) {
    float mask=texture2D(coverageMap,uv/512.).a;
    if(mask<=.002)discard;
    vec2 cell=clamp(uv,vec2(.65),vec2(511.35))+vec2(512.,1024.);
    vec4 hand=texture2D(sheet,cell/vec2(1024.,1536.));
    if(hand.a<=.026)discard;
    gl_FragColor=vec4(min(hand.rgb,vec3(hand.a)),hand.a)*(mask*smoothstep(.026,.14,hand.a));
    return;
  }
  if(skin.z>.5) {
    // The inner surface is strictly confined to the actual lip seam.
    if(abs(skin.w)>=1.) discard;
    float side=abs(skin.w);
    float y=lining.x;
    float rounded=lining.y;
    // Looking into the mouth, upper teeth are hidden as lips round.
    float tongue=lining.z, bite=lining.w;
    float shade=smoothstep(.14,.94,rounded);
    vec2 inside=vec2(uv.x,512.+uv.y+min(20.,y*(1.-.25*bite)+7.82*shade));
    vec3 base=texture2D(sheet,inside/vec2(1024.,1536.)).rgb;
    // Deepen the oral cavity progressively when the teeth are covered.
    float innerLight=1.-smoothstep(.16,.59,side);
    vec3 deep=mix(vec3(.214,.068,.079),vec3(.62,.28,.274),smoothstep(2.,13.,y)*innerLight);
    base=mix(base,deep,shade*.51);
    // L lifts behind the upper teeth. For TH a wider, rounder tongue
    // edge comes forward. It cannot cross the outer lip contour.
    float ridge=1.-smoothstep(.20+.1*tip,.68,side);
    float crest=6.1-2.98*tip+side*side*7.4;
    float raised=tongue*ridge*smoothstep(crest-1.,crest+.67,y)*(1.-rounded);
    vec3 tissue=mix(vec3(.51,.18,.174),vec3(.81,.405,.36),(.26+.6*tip)*ridge);
    tissue*=.86+.14*exp(-.4*abs(y-crest));
    base=mix(base,tissue,raised*.94);
    float shadow=smoothstep(.71,1.,side)*.86;
    base=mix(base,vec3(.213,.056,.064),shadow);
    base*=1.-.086*rounded-.22*exp(-y*.8);
    gl_FragColor=vec4(base,1.);
    return;
  }
  vec4 base=sampleAt(uv);
  vec2 center=uv.x<256.?eyes.xy:eyes.zw;
  vec2 q=(uv-center)/size;
  if(abs(q.x)<1.32 && abs(q.y)<2.7){
    // The pupil moves within the aperture. Keep lashes, glasses and corners fixed.
    float aperture=1.-smoothstep(.49,1.03,dot(q,q));
    vec4 iris=sampleAt(uv-gaze.xy);
    base=mix(base,iris,aperture);
    if(gaze.z>0.){
      float border=1.-smoothstep(.83,1.22,length(vec2(q.x*.89,q.y*.42)));
      // The lid moves furthest over the pupil. The canthi stay fixed
      // instead of sliding with the centre of the lash line.
      float rim=min(1.,q.x*q.x);
      float travel=(1.-gaze.z)*2.32*(1.-.81*rim);
      float lower=1.78-.44*rim-travel;
      float lid=(1.-smoothstep(lower-.42,lower+.04,q.y))*border;
      vec2 shut=uv+vec2(0.,1024.+travel*size.y);
      vec4 closed=texture2D(sheet,shut/vec2(1024.,1536.));
      base=mix(base,closed,lid*smoothstep(0.,.28,gaze.z));
    }
  }
  // Return premultiplied colors all the way through WebKit's compositor.
  // Transparent texels in WebP may still carry the original backdrop RGB.
  if(base.a<=.022) discard;
  float coverage=smoothstep(.022,.125,base.a);
  gl_FragColor=vec4(min(base.rgb,vec3(base.a)),base.a)*coverage;
}
`,B,V=new WeakMap;function H(e,t){return t?(V.has(t)||V.set(t,R(e,t)),V.get(t)):(B?.profile!==oe[e]&&(B=R(e)),B)}function ce(e,t,n,r,i){let a=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,antialias:!0,depth:!1,stencil:!1,powerPreference:`low-power`});if(!a)return null;let o=a.getContextAttributes();if(!o?.alpha||!o.premultipliedAlpha)return a.getExtension(`WEBGL_lose_context`)?.loseContext(),null;let s=[];function c(){for(let e of s.splice(0))e()}try{let e=a.createProgram();s.push(()=>a.deleteProgram(e));for(let[t,n]of[[a.VERTEX_SHADER,z],[a.FRAGMENT_SHADER,se]]){let r=a.createShader(t);if(a.shaderSource(r,n),a.compileShader(r),!a.getShaderParameter(r,a.COMPILE_STATUS))throw Error(a.getShaderInfoLog(r));a.attachShader(e,r),a.deleteShader(r)}if(a.linkProgram(e),!a.getProgramParameter(e,a.LINK_STATUS))throw Error(a.getProgramInfoLog(e));a.useProgram(e);let{vertices:o,indices:l,profile:u}=H(n,r),d=O(n,i);for(let[e,t]of[[a.ARRAY_BUFFER,o],[a.ELEMENT_ARRAY_BUFFER,l]]){let n=a.createBuffer();s.push(()=>a.deleteBuffer(n)),a.bindBuffer(e,n),e===a.ARRAY_BUFFER&&d?(a.bufferData(e,t.byteLength+d.vertices.byteLength,a.STATIC_DRAW),a.bufferSubData(e,0,t),a.bufferSubData(e,t.byteLength,d.vertices)):a.bufferData(e,t,a.STATIC_DRAW)}for(let[t,n]of[`point`,`muscle`,`jaw`,`material`].entries()){let r=a.getAttribLocation(e,n);a.enableVertexAttribArray(r),a.vertexAttribPointer(r,4,a.FLOAT,!1,64,16*t)}let f=a.createTexture();s.push(()=>a.deleteTexture(f)),a.bindTexture(a.TEXTURE_2D,f),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR);for(let e of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(a.TEXTURE_2D,e,a.CLAMP_TO_EDGE);if(a.clearColor(0,0,0,0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,t),a.getError()!==a.NO_ERROR)throw Error(`Portrait texture unavailable`);let p=t=>a.getUniformLocation(e,t),m=p(`reach`),h=p(`palm`);if(d){let e=a.createTexture();s.push(()=>a.deleteTexture(e)),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,e);for(let e of[a.TEXTURE_MIN_FILTER,a.TEXTURE_MAG_FILTER])a.texParameteri(a.TEXTURE_2D,e,a.LINEAR);for(let e of[a.TEXTURE_WRAP_S,a.TEXTURE_WRAP_T])a.texParameteri(a.TEXTURE_2D,e,a.CLAMP_TO_EDGE);if(a.texImage2D(a.TEXTURE_2D,0,a.ALPHA,512,512,0,a.ALPHA,a.UNSIGNED_BYTE,d.mask),a.uniform1i(p(`coverageMap`),1),a.activeTexture(a.TEXTURE0),a.getError()!==a.NO_ERROR)throw Error(`Hand layer unavailable`)}a.uniform4fv(p(`eyes`),u.eyes),a.uniform2f(p(`size`),u.width,u.height),a.uniform2f(p(`lipCenter`),u.lip[1],u.lip[4]),a.uniform3f(p(`pivot`),u.nose[0],u.ear+10,14);let g=p(`articulation`),_=p(`tip`),v=p(`rotation`),y=p(`torso`),b=p(`gaze`),x=p(`expression`),S=p(`lips`);return{draw:function(e,t){if(a.uniformMatrix3fv(v,!1,ae(e)),a.uniform3f(y,e.lean,e.breath,e.forward),a.uniform3f(b,e.gazeX,e.gazeY,e.blink),a.uniform3f(x,e.brow,e.cheek,e.arch||0),a.uniform3f(S,e.open,e.round,e.smile),a.uniform1f(_,e.tip||0),a.uniform4f(g,e.spread||0,e.press||0,e.bite||0,e.tongue||0),a.clear(a.COLOR_BUFFER_BIT),a.drawElements(a.TRIANGLES,l.length,a.UNSIGNED_SHORT,0),t&&d&&t.y<376){let{x:e,y:n,arm:r,roll:i,pitch:s,yaw:c,flex:l,spread:u}=t;a.uniform4f(m,e,n,r,i),a.uniform4f(h,s,c,l,u),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.drawArrays(a.TRIANGLE_STRIP,o.length/16,d.count),a.disable(a.BLEND)}},hand:!!d,dispose(){c(),a.getExtension(`WEBGL_lose_context`)?.loseContext()}}}catch(e){throw c(),e}}var U={wave:{wave:1,sway:.79,prick:.8,roll:-4,cheek:.88,brow:.8,open:.41,smile:.82},up:{lift:1,prick:.89,pitch:-3,brow:1,cheek:.6,open:.74,smile:.9},tilt:{roll:19,lean:14,pitch:1,brow:.91,arch:.7,cheek:.36,prick:.52,smile:.8},sleep:{roll:-11,lean:-8,pitch:8,blink:1,hug:.08,smile:.48},love:{hug:1,cheek:.93,smile:.89,brow:.28,open:.23},peek:{peek:1,prick:.52,pitch:3,blink:1,cheek:.98,open:.59,smile:.89}},W=Object.keys(U),le=[`wave`,`sway`,`prick`,`lift`,`hug`,`peek`],G=[`roll`,`pitch`,`yaw`,`lean`,`blink`,`brow`,`arch`,`cheek`,`smile`,`open`];function ue(e){let t=e?.startsWith(`stage-`)?e.slice(6):null;return Object.hasOwn(U,t)?t:null}function K(){let e=W.map(()=>0),t=0,n=-1,r=0,i=0;return(a,o,s,c,l,u=!1,d=-1)=>{let f=ue(s),p=f?W.indexOf(f):-1;if(l||d<0)r=0,i=0;else{let e=Math.min(.08,c);n!==d&&(i=d%4==0?1:d%2==0?.6:.34),r+=(i-r)*(1-Math.exp(-26*e)),i*=Math.exp(-10*e)}if(n=d,p===-1&&e.every(e=>!e))return[a,o];let m=l||!c?1:1-Math.exp(-Math.min(.08,c)*10.6);f===`wave`?t+=c:t=0;for(let t=0;t<e.length;t++){let n=e[t]+m*(Number(p===t)-e[t]);e[t]=n<.001?0:n}let h=Math.min(1,e.reduce((e,t)=>e+t,0)),g=(t,n)=>e.reduce((e,t,r)=>e+(U[W[r]][n]||0)*t,(t[n]||0)*(1-h)),_={...a},v={...o};for(let e of G)(!u||e!==`open`&&e!==`smile`)&&(_[e]=g(a,e));for(let e of le)v[e]=g(o,e);return!l&&t>0&&(v.sway=Math.cos(12.9*t)*e[0]),r>.001&&(_.breath=(_.breath||0)-r*7.7,_.pitch-=r*3.6,_.roll+=r*(d%2==0?2.9:-2.9),v.prick=Math.min(1,v.prick+r*.63),v.lift*=1-r*.12),[_,v]}}var q=2*Math.PI,de=Math.PI,J=(e,t)=>e.map((e,n)=>e-t[n]),et=(e,t)=>e.map((e,n)=>e+t[n]),Y=e=>{let t=Math.hypot(...e)||1;return e.map(e=>e/t)},X=(e,t)=>e.map(e=>e*t),tt=([e,t,n],[r,i,a])=>[t*a-n*i,n*r-e*a,e*i-t*r],nt=e=>[16,8,0].map(t=>(e>>t&255)/255),Z=(e,t,n)=>r=>e.map((e,i)=>e*(1-r)**2+2*r*(1-r)*t[i]+r*r*n[i]),rt=(e,t)=>Math.sign(e)*Math.abs(e)**+t;function Q(){let e=[],t=[],n=[];function r(r,i,a,o,s,c){let l=e.length/10,u=12e-5,d=nt(a);for(let n=0;n<=i;n++)for(let a=0;a<=r;a++){let f=a/r,p=n/i,m=s(f,p),h=Math.min(.9998,Math.max(2e-4,p)),g=Y(tt(J(s(f+u,h),s(f-u,h)),J(s(f,h+u),s(f,h-u)))),_=c?c(...m,f,p):1;if(e.push(...m,...g,...X(d,_),o),a>0&&n>0){let e=l+n*(r+1)+a,i=e-r-1;t.push(i-1,i,e,e,e-1,i-1)}}let f=n.at(-1);f.count=t.length-f.from}return{joint:function(e){n.push({name:e,from:t.length,count:0})},oval:function(e,t,n,i={}){let{rot:a=0,lat:o=0,depth:s=0,bend:c,taper:l=0,power:u=1,m:d=0,shade:f,n:p=20,rows:m=Math.round(p*.65)}=i,[h,g,_]=e,[v,y,b]=t,x=Math.cos(a),S=Math.sin(a),C=Math.sin(o),w=Math.cos(o),T=Math.cos(s),E=Math.sin(s);r(p,m,n,d,(e,t)=>{let n=q*e,r=de*(t-.5),i=rt(Math.sin(r),u),a=rt(Math.cos(r),u),o=a*Math.sin(n)*(1-i*l),s=a*Math.cos(n),[d,f,p]=c?c(o,i,s):[o,i,s],m=v*d*w+b*p*C,D=b*p*w-v*d*C,O=y*f*T-E*D;return[h+x*m-S*O,g+S*m+x*O,_+y*f*E+T*D]},f)},pipe:function(e,t,n,{n:i=18,m:a=0,sides:o=8,shade:s}={}){let c=new Map;r(o,i,n,a,(n,r)=>{if(!c.has(r)){let t=Y(J(e(r+1e-4),e(r-1e-4))),n=Y(tt(t,Math.abs(t[2])>.99?[0,1,0]:[0,0,1])),i=Y(tt(n,t));c.set(r,[e(r),n,i])}let[i,a,o]=c.get(r),s=typeof t==`function`?t(r):t;return et(i,et(X(a,s*Math.sin(n*q)),X(o,s*Math.cos(n*q))))},s)},finish:function(){if(e.length>=655360)throw Error(`Puppet geometry exceeds 16-bit indices`);return{vertices:new Float32Array(e),indices:new Uint16Array(t),groups:n}}}}var it=2*Math.PI,$=(e,t)=>Math.exp(-e*e-t*t),at=e=>Math.sqrt(Math.max(0,Math.sin(e*Math.PI))),ot=4662572,st=0xfff5dc,ct=0xffbe38,lt=0xf46656,ut=(e,t)=>1-.3*$(e/.41,(t+.414)/.19),dt={plain:0,face:1,muzzle:2,eye:3,glint:4,lid:5,brow:6,nose:7,knit:8,ear:9,metal:10,rib:11,smudge:12,star:13},en={fox:{fur:0xff9b43,shade:0xaa4a2e,inner:0xffc59a,shirt:4766124,trim:1671039,scarf:0xf14b46,muzzle:st,r:.64},bear:{fur:0xd38b53,shade:0x995129,inner:0xfaa580,shirt:6463457,trim:3170216,scarf:ct,muzzle:0xffdb9e,r:.645},rabbit:{fur:0xfff8e7,shade:0xeeac85,inner:0xffa29b,shirt:0xfd9293,trim:0xd5586b,scarf:8885487,muzzle:0xfffbed,r:.62}};function tn(e){let t=e.voice||e.id;return t===`mia`?`rabbit`:t===`ben`?`bear`:`fox`}function nn(e){let{joint:t,oval:n,pipe:r,finish:i}=Q(),a=e===`fox`,o=e===`bear`,s=e===`rabbit`,{fur:c,shade:l,inner:u,shirt:d,trim:f,scarf:p,muzzle:m,r:h}=en[e],g=dt,_=a?8862496:o?6041888:0xae604f,v=s?.087:.103,y=a?.162:.09,b=.144,x=.224,S=.139,C=o?.314:.278;t(`torso`),n([0,-.923,-.05],[.479,.624,.405],d,{m:g.knit,n:36,taper:.14,power:.87,shade:ut}),n([0,-.4,-.006],[.36,.129,.357],f,{m:g.rib,n:34,shade:ut});for(let e of[-1,1])n([e*.158,-.47,.279],[.202,.084,.082],st,{rot:e*.57,lat:e*.43,n:22,shade:ut});r(e=>[0,-.505-.69*e,.346-.077*(e-.55)**2],.013,f,{n:16});for(let e of[-.738,-.905]){n([0,e,.351],[.042,.042,.021],f,{n:14}),n([0,e+.005,.36],[.034,.034,.022],ct,{n:14});for(let t of[-.012,.012])n([t,e+.005,.382],[.004,.007,.004],l,{n:8})}for(let e of[-1,1])n([e*.084,-.612,.343],[.057,.14,.032],p,{rot:e*.65,lat:e*.32,taper:.21,n:18}),n([e*.124,-.521,.383],[.127,.094,.062],p,{rot:e*.115,lat:e*.28,power:.68,bend:(t,n,r)=>[t,n*(1+e*.32*t),r],shade:e=>1-.24*$(e/.102,0)}),r(Z([e*.023,-.52,.433],[e*.099,-.474,.453],[e*.15,-.48,.446]),e=>.008*at(e),p,{n:9});if(n([0,-.529,.444],[.075,.08,.068],p,{power:.74}),a){n([.244,-.765,.253],[.086,.086,.029],f,{lat:.52});for(let e=0;e<5;e++){let t=e*it/5;n([.257+.021*Math.sin(t),-.76+.024*Math.cos(t),.281-.012*Math.sin(t)],[.022,.047,.015],ct,{rot:-t,lat:.4,n:10,m:g.star})}n([.26,-.76,.29],[.033,.034,.015],ct,{n:10,m:g.star})}t(`face`),n([0,v,0],[h,.519,.48],c,{n:60,rows:40,taper:y,power:.929,m:g.face,shade:(e,t,n)=>1-.17*$((Math.abs(e)-x)/.15,(t-S)/.132)*Math.max(0,n/.46)-.23*$(e/.331,(t+.083)/.199)-.13*$((Math.abs(e)-.365)/.153,(t-.463)/.132)}),n([0,-.077,.405],[.288,.183,.151],m,{n:44,rows:32,power:.934,m:g.muzzle,shade:(e,t,n)=>1-.22*$(e/.094,(t-.005)/.063)}),n([0,.023,.56],s?[.06,.041,.035]:[.087,.059,.055],s?0xde7f82:5056811,{m:g.nose,n:22,taper:-.37,power:.84}),n([-.021,.045,s?.59:.607],s?[.011,.006,.005]:[.02,.009,.006],s?0xffcfce:0x9e6c61,{n:12,rot:.18,m:g.glint});for(let e of[-1,1]){if(n([e*x,S,.449],[.081,.105,.064],3678247,{m:g.eye,n:26,lat:e*.24}),n([e*x-.019,.17400000000000002,.507],[.023,.025,.01],0xffffff,{m:g.glint,n:14}),n([e*x+.027,.134,.513],[.01,.011,.005],0xfff1e2,{m:g.glint,n:10}),r(Z([e*x-.087,.135,.498],[e*x,.196,.524],[e*x+.087,.135,.498]),e=>.014*at(e),ot,{m:g.lid}),r(Z([e*.166,C+.007,.453],[e*.224,C+.066,.452],[e*.294,C+.008,.395]),e=>.018*at(e),_,{m:g.brow,n:18}),a)for(let[t,r]of[[.35,-.034],[.384,-.052],[.411,-.014]]){let i=.48*Math.sqrt(1-(t/(h*(1-(r-v)/.519*y)))**2-((r-v)/.519)**2);n([e*t,r,i+.014],[.011,.011,.012],0xffffde,{n:9})}o&&(r(t=>{let n=it*t;return[e*(x+b*Math.sin(n)),.137+b*Math.cos(n),.548-.05*Math.sin(n)]},.012,5518396,{n:42,m:g.metal}),r(Z([e*.37,.133,.498],[e*.555,.158,.389],[e*.643,.121,.018]),.011,5518396,{m:g.metal}),n([e*.389,.136,.489],[.028,.019,.015],ct,{n:12,m:g.metal}))}if(o&&r(Z([-.09,.131,.597],[0,.178,.599],[.09,.131,.597]),.012,5518396,{m:g.metal}),!s){let e=a?c:0xbc743d;for(let[t,r,i]of[[-.056,.62,.84],[.02,.634,.51],[.081,.612,.231]])n([t,r,.081],[.05,.095,.06],e,{rot:i,taper:.44,n:17,bend:(e,t,n)=>[e-.18*t*t,t,n]})}for(let e of[-1,1])if(t(e<0?`earL`:`earR`),a){let t={rot:-e*.48,taper:.47,power:.82,n:25,bend:(t,n,r)=>[t+e*.16*n*n,n,r],shade:(e,t)=>1-.29*$((Math.abs(e)-.33)/.2,(t-.46)/.134)};n([e*.433,.544,-.09],[.181,.314,.12],c,{...t,m:g.ear}),n([e*.439,.569,-.011],[.121,.24,.061],u,{...t,n:21})}else if(o)n([e*.46,.499,-.052],[.178,.186,.104],c,{n:26}),n([e*.46,.5,.021],[.12,.127,.067],u,{n:24,shade:(e,t)=>1-.3*$(e,.7-t)});else{let t={n:26,rot:-e*(e===1?.277:.492),taper:-.24,depth:e===1?.17:-.28,bend:(t,n,r)=>[t-e*.29*n*n,n,r+.19*n*n]},r=e===1?.251:-.306;if(n([r,.611,-.096],[.136,.36,.107],c,t),n([r,.634,-.035],[.084,.286,.069],u,{...t,n:21}),e===-1){for(let e=0;e<5;e++){let t=it*e/5;n([-.368+.067*Math.sin(t),.548+.067*Math.cos(t),.173],[.051,.063,.037],ct,{rot:-t,n:14})}n([-.368,.548,.208],[.061,.061,.05],lt,{n:16})}}for(let e of[-1,1]){t(e<0?`armL`:`armR`),n([0,-.175,0],[.147,.302,.136],d,{m:g.knit,n:22,taper:.15}),t(e<0?`pawL`:`pawR`),n([0,.124,0],[.13,.244,.126],d,{m:g.knit,n:22}),n([0,.248,.002],[.145,.082,.144],f,{m:g.rib,n:24,power:.67}),n([0,.405,0],[.137,.16,.11],c,{n:24,taper:-.09});for(let e of[-1,0,1]){let t=.508-Math.abs(e)*.021;n([e*.078,t,0],[.06,.087,.081],c,{rot:-e*.22,n:14}),n([e*.074,t+.011,.073],[.032,.043,.019],u,{rot:-e*.28,n:12})}n([-e*.117,.397,.001],[.061,.091,.066],c,{rot:e*.51,n:16}),n([0,.403,.1],[.08,.065,.024],u,{n:17})}return i()}var rn=Math.PI/180,an=e=>Math.min(1,Math.max(0,e));function on(e){let t=an(e);return t*t*(3-2*t)}var sn=(e,t,n,r)=>on((e-t)/(n-t))*on((r-e)/(r-n)),cn=(e,t,n)=>[1,0,0,0,0,1,0,0,0,0,1,0,e,t,n,1];function ln(e,t,n){let r=Math.cos(e),i=Math.sin(e),a=Math.cos(t),o=Math.sin(t),s=Math.cos(n),c=Math.sin(n);return[s*a,c*a,-o,0,s*o*i-c*r,c*o*i+s*r,a*i,0,s*o*r+c*i,c*o*r-s*i,a*r,0,0,0,0,1]}function un(e,t){let n=[];for(let r=0;r<16;r+=4)for(let i=0;i<4;i++)n.push(e[i]*t[r]+e[i+4]*t[r+1]+e[i+8]*t[r+2]+e[i+12]*t[r+3]);return n}var dn=(...e)=>e.reduce(un),er=(e,t,n,r)=>dn(cn(e,t,n),r,cn(-e,-t,-n));function tr(e,t,n){let{wave:r,lift:i,reach:a,hug:o,sway:s,prick:c,lag:l}=n,{pitch:u=0,yaw:d=0,roll:f=0,forward:p=0,lean:m=0,breath:h=0}=t,g=dn(cn(m*.002,-h*.002,0),er(0,-.76,0,ln(.023*i,d*rn*.31,-f*rn*.235))),_=dn(cn(m*.0036,-h*.0045+i*.029,0),er(0,-.323,.064,ln(u*rn,d*rn,-f*rn))),v=1+.89*p;for(let e=0;e<12;e++)_[e]*=v;let y={torso:g,face:_};for(let t of[-1,1]){let u=t>0?`R`:`L`,d=e===`rabbit`?.256:e===`bear`?.427:.369,f=e===`rabbit`?1:e===`fox`?.73:.34;y[`ear`+u]=un(_,er(t*d,.43,-.04,ln(.105*c*f,.023*t*r,f*(l+t*(.137*c+.067*s)))));let p=t>0?r:0,m=an(p+i),h=t>0?a:0,v=o*(1-m),b=n.peek||0,x=t*(.485+1.09*p+1.92*i+.061*s+.25*h-.23*v),S=-.08-.61*v-2.14*b-.37*i-.26*p,C=dn(g,cn(t*.344,-.598,.008),ln(S,-t*.14*(1-b)*(1-m),x*(1-b)));for(let e=4;e<7;e++)C[e]*=1+.91*b+.74*i+.19*p;y[`arm`+u]=C;let w=p*s*.24,T=ln(2.72-2.44*m-1.92*h-2.15*v-2.3*b,-t*(.26-.2*m+.63*h-.36*v-.26*b),-t*(.25-.17*m+.55*h-1.05*v-.54*b)+w);y[`paw`+u]=dn(cn(C[12]-.31*C[4],C[13]-.31*C[5],C[14]-.31*C[6]+.026+.037*v),T)}return y}var nr={wave:0,lift:0,reach:0,hug:0,sway:0,prick:0,lag:0};function rr(e){let t=0,n=0,r=``,i=0,a=0,o=0,s=-8,c=-8,l={...nr};return(u,d,f,p,m,h)=>{let g=Math.min(.066,Math.max(0,u));if(m)return nr;if(d!==r&&(r=d,t=0),!g)return l;n+=g,t+=g,p.intent===`cheer`&&p.emotion>.17&&n-c>1.55&&(s=n,c=n);let _=sn(n-s,.04,.46,1.37),v=d===`greet`||h?on(t/.46)*on((2.62-t)/.62):0,y=d===`card`?sn(t,.08,.62,1.87):0,b=d===`listen`?sn(t,.05,.66,3.62):0,x=d===`hug`?sn(t,.02,.63,2.83):0,S=d===`yay`?sn(t,.01,.39,1.9):0,C=(e,t,n)=>l[e]+=(t-l[e])*(1-Math.exp(-g*n));C(`wave`,v,15),C(`lift`,Math.max(S,_)*(1-v),13),C(`reach`,y*(1-v)*(1-_),11),C(`hug`,Math.max(b*.79,x),11),C(`sway`,Math.sin(t*13.1)*v+Math.sin(n*2.13)*.19,40),C(`prick`,Math.min(1,v+b+_+S+Math.max(0,f.brow)*.27),13);let w=f.roll*rn,T=(w-i)/g;i=w;let E=e===`rabbit`?13:19,D=Math.ceil(g/.011);for(let e=0;e<D;e++){let e=g/D;o+=(T*11-E*E*a-1.18*E*o)*e,a+=o*e}return l.lag=an(a+.5)-.5,l}}var ir=`
precision highp float;
attribute vec3 position;
attribute vec3 normal;
attribute vec4 pigment;
uniform mat4 model;
uniform vec4 expression;
uniform vec4 look;
uniform vec4 vowel;
uniform vec4 contact;
varying vec3 local;
varying vec3 N;
varying vec4 shade;
varying float visible;
void main(){
  local=position;
  vec3 p=position;
  float material=pigment.w;
  shade=pigment;
  float blink=expression.x;
  float smile=expression.w;
  float side=sign(p.x);
  visible=1.;
  if(material==1. || material==2.){
    float mouth=1.-smoothstep(.02,.319,abs(p.x));
    float jaw=(1.-smoothstep(-.206,.014,p.y))*mouth*vowel.x;
    p.y-=jaw*.04;
    p.z+=.021*vowel.y*mouth*(1.-smoothstep(0.,.166,abs(p.y+.063)));
    float cheek=1.-smoothstep(0.,.216,length(vec2(abs(p.x)-.372,p.y+.026)));
    p.y+=.018*cheek*smile;
    p.z+=.009*cheek*smile;
  }else if(material==3. || (material==4.&&abs(p.x)>.11)){
    p.x+=look.x*.009;
    p.y=.132+(p.y-.132)*(1.-.97*blink-.065*smile)+look.y*.01;
    p.z-=.01*blink;
    if(blink>.945) visible=0.;
  }else if(material==5.){
    p.x+=look.x*.009;
    p.y+=look.y*.01;
    float meet=smoothstep(.59,.93,blink);
    p.y=mix(.132,p.y,meet);
    if(meet<.04)visible=0.;
  }else if(material==6.){
    p.y+=.029*expression.y+.022*expression.z*side;
    p.z-=.017*expression.y+.016*expression.z*side;
    p.y+=.014*look.z*(abs(p.x)-.23)*11.;
  }
  vec4 world=model*vec4(p,1.);
  N=mat3(model)*normal;
  gl_Position=vec4(world.xy*.935,-.6*world.z,1.);
}
`,ar=`
precision highp float;
varying vec3 local;
varying vec3 N;
varying vec4 shade;
varying float visible;
uniform vec4 expression;
uniform vec4 look;
uniform vec4 vowel;
uniform vec4 contact;
uniform float species;
float ramp(float a,float b,float x){return smoothstep(a,b,x);}
float noise(vec3 c){
  vec3 p=fract(c*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
vec3 mouth(vec3 surface,vec2 p){
  float open=vowel.x;
  float roundness=vowel.y;
  float wide=vowel.z;
  float joy=vowel.w;
  float press=contact.x;
  float tooth=contact.y;
  float tongue=contact.z;
  float tip=contact.w;
  float scale=.119+.022*wide+.018*joy-.043*roundness-.016*press;
  float x=abs(p.x)/max(.061,scale);
  float lift=(.033+.016*joy+.009*expression.w-.010*press)*(1.-.86*roundness);
  float arc=lift*x*x;
  float h=.009+.060*open*(1.-.86*press)+.014*tooth;
  float y=(p.y+.094+.022*open-arc)/h;
  float d=length(vec2(x,y));
  float border=.0026/h;
  if(d>1.+border)return surface;
  float region=1.-ramp(1.-border,1.+border,d);
  vec3 cavity=mix(vec3(.23,.086,.12),vec3(.53,.179,.198),ramp(.7,1.,d)*.38);
  float shape=sqrt(max(0.,1.-x*x));
  float top=shape-y;
  float tw=.38+.65*tooth;
  float teeth=(1.-ramp(.73,.82,x))*(1.-ramp(tw-.072,tw+.06,top));
  teeth*=ramp(.19,.45,open+tooth)*(1.-.94*roundness)*ramp(0.,.15,top);
  float back=.58-.83*tongue+.5*tip;
  float td=length(vec2(x*(1.14+.32*tip),(y+back+.38)*(.99-.12*tip)));
  float pink=(1.-ramp(.53,.68,td))*ramp(.13,.41,open+.41*tongue);
  cavity=mix(cavity,vec3(.991,.465,.474),pink*(1.-.42*roundness));
  cavity=mix(cavity,vec3(1.,.966,.855),teeth);
  float topLip=tip*(1.-ramp(.61,.79,length(vec2(x*1.62,y+.28))));
  cavity=mix(cavity,vec3(1.,.55,.54),topLip);
  return mix(surface,cavity,region);
}
void main(){
  if(visible<.5)discard;
  float m=floor(shade.w+.5);
  vec3 n=normalize(N);
  vec3 color=shade.rgb;
  vec3 key=normalize(vec3(-.44,.72,.78));
  float k=dot(n,key);
  float lit=ramp(-.55,.86,k);
  float edge=pow(1.-clamp(n.z,0.,1.),2.7);
  float sparkle=pow(max(0.,dot(n,normalize(vec3(-.29,.43,1.)))),34.);
  vec3 textile=vec3(0.);
  if(m<2.5||m==8.||m==9.||m==11.){
    float grain=noise(floor(local*183.));
    textile=vec3((grain-.5)*.053);
  }
  float x=abs(local.x),y=local.y;
  if(m==1.&&local.z>0.){
    float blush=1.-ramp(.026,.134,length(vec2(x-.379,(y+.026)*1.31)));
    float lower=-.051+.139*ramp(.344,.651,x)-.052*ramp(.48,.61,x)*ramp(.1,.3,local.z);
    if(species<.5) {
      float streak=1.-ramp(lower-.016,lower+.012,y);
      color=mix(color,vec3(1.,.96,.833),streak*ramp(.02,.23,local.z));
      float spot=1.-ramp(.046,.117,length(vec2(x-.372,(y+.061)*1.5)));
      blush=spot;
    }
    if(species>1.5)color*=vec3(1.,.988,.969);
    color=mix(color,vec3(1.,.405,.369),blush*.52);
  }
  if(m==8.){
    float line=sin(y*199.+cos(122.*local.x)*2.);
    color+=.013*line;
  }
  if(m==11.)color*=.969+.034*cos(73.*atan(local.x,local.z));
  if(m==9.&&y>.69){
    color=mix(color,vec3(.535,.233,.17),ramp(.699,.717,y));
  }
  if(m==3.) {
    float d=1.-ramp(.02,.09,y);
    color=mix(color,vec3(.638,.312,.122),.74*d);
    color+=vec3(.21,.224,.257)*ramp(.143,.216,y);
  }
  vec3 warm=vec3(.746,.586,.587);
  vec3 fill=vec3(1.,.985,.956);
  vec3 c=color*mix(warm,fill,lit);
  c+=vec3(.102,.042,.031)*max(0.,-n.y)*(1.-lit);
  c+=vec3(.991,.813,.639)*edge*(.054+.26*max(0.,n.y+.43*n.x));
  c+=.037*max(0.,n.z);
  c+=textile;
  if(m==7.||m==10.) c+=(m==10.?.39:.23)*sparkle;
  if(m==4.)c=shade.rgb;
  if(m==2. && local.z>.42)c=mouth(c,local.xy);
  gl_FragColor=vec4(c,1.);
}
`,or=new Map;function sr(e){return or.has(e)||(or.size>=2&&or.delete(or.keys().next().value),or.set(e,nn(e))),or.get(e)}function cr(e,t,n={}){let r=e.getContext(`webgl`,{alpha:!0,premultipliedAlpha:!0,depth:!0,antialias:!0,powerPreference:`low-power`,preserveDrawingBuffer:!!n.snapshot}),i=r?.getContextAttributes();if(!i?.alpha||!i.depth||!i.premultipliedAlpha)throw Error(`3D classroom unavailable`);let a=[];function o(){for(let e of a.splice(0))e()}function s(e,t){let n=r.createShader(e);if(r.shaderSource(n,t),r.compileShader(n),a.push(()=>r.deleteShader(n)),!r.getShaderParameter(n,r.COMPILE_STATUS))throw Error(r.getShaderInfoLog(n));return n}try{let n=r.createProgram();if(a.push(()=>r.deleteProgram(n)),r.attachShader(n,s(r.VERTEX_SHADER,ir)),r.attachShader(n,s(r.FRAGMENT_SHADER,ar)),r.linkProgram(n),!r.getProgramParameter(n,r.LINK_STATUS))throw Error(r.getProgramInfoLog(n));r.useProgram(n),r.clearColor(0,0,0,0),r.enable(r.DEPTH_TEST),r.depthFunc(r.LEQUAL);let{vertices:i,indices:c,groups:l}=sr(t);for(let[e,t]of[[r.ARRAY_BUFFER,i],[r.ELEMENT_ARRAY_BUFFER,c]]){let n=r.createBuffer();a.push(()=>r.deleteBuffer(n)),r.bindBuffer(e,n),r.bufferData(e,t,r.STATIC_DRAW)}for(let[e,t,i]of[[`position`,3,0],[`normal`,3,12],[`pigment`,4,24]]){let a=r.getAttribLocation(n,e);r.enableVertexAttribArray(a),r.vertexAttribPointer(a,t,r.FLOAT,!1,40,i)}let u=e=>r.getUniformLocation(n,e);r.uniform1f(u(`species`),t===`fox`?0:t===`bear`?1:2);let d=u(`model`),f=u(`vowel`),p=u(`contact`),m=u(`expression`),h=u(`look`);if(r.getError()!==r.NO_ERROR)throw Error(`Unable to load geometry`);return{draw:function(n={},i=nr){let a=tr(t,n,i);r.viewport(0,0,e.width,e.height),r.clear(r.COLOR_BUFFER_BIT|r.DEPTH_BUFFER_BIT),r.uniform4f(m,n.blink||0,n.brow||0,n.arch||0,n.cheek||0),r.uniform4f(h,n.gazeX||0,-(n.gazeY||0),n.brow||0,0),r.uniform4f(f,n.open||0,n.round||0,n.spread||0,n.smile||0),r.uniform4f(p,n.press||0,n.bite||0,n.tongue||0,n.tip||0);for(let e of l)r.uniformMatrix4fv(d,!1,a[e.name]),r.drawElements(r.TRIANGLES,e.count,r.UNSIGNED_SHORT,e.from*2)},dispose:o}}catch(e){throw o(),e}}function lr(e){let{blink:t=0,open:n=0,press:r=0,bite:i=0,tongue:a=0,round:o=0,spread:s=0,cheek:c=0}=e;return t>.5&&n<.1?t>.86?14:13:r>.56?12:n<.07?0:i>.46?10:a>.62?11:o>.48?n<.34?6:n<.67?7:8:c>.57&&s>.23&&n>.26?15:s>.6?9:Math.max(1,Math.min(5,Math.round(n*5)))}var ur=Object.freeze({motion:0,mouth:0}),dr=[[`motion`,`动作幅度`,[`安静`,`自然`,`活泼`]],[`mouth`,`口型开合`,[`轻柔`,`自然`,`清晰`]]],ei=new Map;function ti(e){return e===1||e===-1?e:0}function ni(e){return Object.freeze({motion:ti(e?.motion),mouth:ti(e?.mouth)})}function ri(){let e=l(`milo-teacher-style`);if(!ei.has(e)){let t;try{t=JSON.parse(window.localStorage.getItem(e))}catch{}ei.set(e,ni(t))}return ei.get(e)}function ii(e){let t=l(`milo-teacher-style`),n=ni(e);ei.set(t,n);try{return window.localStorage.setItem(t,JSON.stringify(n)),!0}catch{return!1}}var ai=e=>Math.min(1,Math.max(0,e));function oi(e,t,n){if(!t&&!n)return e;let r={...e};if(t){let n=1+t*(t>0?.23:.72),i=1+t*(t>0?.15:.46);for(let t of[`yaw`,`pitch`,`roll`,`lean`,`breath`,`forward`])r[t]=(e[t]||0)*n;for(let t of[`brow`,`arch`,`cheek`])r[t]=(e[t]||0)*i;r.gazeX=(e.gazeX||0)*(1+Math.min(0,t)*.68),r.gazeY=(e.gazeY||0)*(1+Math.min(0,t)*.68)}if(n){let t=n>0?n*.48*(1-e.open)*(1-.53*e.round):n*.29;r.open=ai(e.open*(1+t)),r.spread=Math.min(1,Math.max(-1,(e.spread||0)*(1+n*(n>0?.1:.27)))),r.smile=ai(e.smile*(1+n*.13)),r.round=ai(e.round*(1+Math.min(0,n)*.13))}return r}function si(){let e,t;return(n,r=ur,i=0)=>{if(e==null||i<=0)e=r.motion,t=r.mouth;else{let n=1-Math.exp(-Math.min(i,.1)*16);e+=n*(r.motion-e),t+=n*(r.mouth-t),Math.abs(r.motion-e)<.001&&(e=r.motion),Math.abs(r.mouth-t)<.001&&(t=r.mouth)}return oi(n,e,t)}}export{l as A,g as C,r as D,d as E,e as M,f as N,m as O,n as S,s as T,j as _,dr as a,v as b,rr as c,Q as d,W as f,ie as g,ce as h,ii as i,i as j,t as k,tn as l,ue as m,ri as n,lr as o,K as p,ur as r,cr as s,si as t,Z as u,M as v,c as w,u as x,b as y};
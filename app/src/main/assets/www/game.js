(()=>{var Ee=(e,t,i)=>e<t?t:e>i?i:e,Ve=(e,t,i)=>e+(t-e)*i,Wt=(e,t,i)=>(i=Ee((i-e)/(t-e),0,1),i*i*(3-2*i));function rr(e){return e=e>>>0||1,()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Tt=3,Hu=5.6,o_=Hu+6.6;var Vu=17,Mt=160,ar=1250,Ka=5;function fs(e,t,i){for(let r=0;r<60;r++){let a=rr(e*97+r*7919),n=[],s=(_,g)=>{for(let f=0;f<_;f++)n.push(g(f/_))},l=0,o=a()<.5?1:-1,h=0;for(s(26,()=>0);n.length*Tt<i-150;){let _=a(),g=_<.3+t*.22?"slow":_<.66?"mid":"fast",f=g==="slow"?Ve(24,13.5,t)+a()*5:g==="mid"?Ve(52,32,t)+a()*14:85+a()*50,b=g==="slow"?Ve(70,135,t):g==="mid"?70:42,P=g==="slow"?55:24;o=l*o>.5||a()<.82?-o:o;let y=(P+a()*(b-P))*Math.PI/180,T=1.75;if(Math.abs(l+o*y)>T&&(Math.sign(l)===o&&(o=-o),y=Math.min(y,Math.abs(o*T-l))),y<.2)continue;let w=Math.max(4,Math.round(y*f*1.35/Tt)),m=F=>Wt(0,.3,F)*(1-Wt(.7,1,F)),S=0;for(let F=0;F<w;F++)S+=m(F/w);let R=o*y/(S*Tt);s(w,F=>R*m(F)),l+=o*y,g==="slow"&&h++,s(Math.round((g==="fast"?14:Ve(46,22,t))/Tt+a()*(a()<.3?40:12)),()=>0)}s(24,_=>-l/(24*Tt)),s(26,()=>0);let c=[[0,0]],d=0;for(let _ of n){d+=_*Tt;let g=c[c.length-1];c.push([g[0]+Math.sin(d)*Tt,g[1]+Math.cos(d)*Tt])}let u=c.map(_=>_[0]);if(Math.max(...u)-Math.min(...u)>330||h<1+t*3||c[c.length-1][1]<i*.3)continue;let v=!0;for(let _=0;_<c.length&&v;_+=3)for(let g=_+24;g<c.length;g+=3)if(Math.hypot(c[_][0]-c[g][0],c[_][1]-c[g][1])<36){v=!1;break}if(v)return c}return fs(e+1e3,Math.max(0,t-.15),i)}var Wu=e=>e<.5?{A:Ve(190,270,e*2),R:80*Math.pow(17/80,e*2)}:{A:Ve(270,390,e*2-1),R:Ve(17,13.5,e*2-1)};function Ja(e,t){let i=t==null?.5:Ee(t,0,1),r=t==null?0:55;if(i>.5){let l=Xu(e,.09),o=Math.pow(i*2-1,.75);e=Array.from(e,(h,c)=>Ve(h,l[c],o))}let{A:a,R:n}=Wu(i),s=Dl(e,a,n,i,r);if(i<=.5)return s;for(let l=0;l<9&&(s.length*Tt>4300*e.length/Mt||ju(s));l++)a*=.9,n=Math.min(20,n*1.05),s=Dl(e,a,n,i,r);return s}function Xu(e,t){let i=e.length,r=new Array(i),a=(n,s)=>{let l=0,o=-1;for(let h=n+1;h<s;h++){let c=Math.abs(e[h]-Ve(e[n],e[s],(h-n)/(s-n)));c>l&&(l=c,o=h)}if(l>t)a(n,o),a(o,s);else for(let h=n;h<=s;h++)r[h]=Ve(e[n],e[s],(h-n)/(s-n))};return a(0,i-1),r}function ju(e){for(let t=0;t<e.length;t+=3)for(let i=t+22;i<e.length;i+=3)if(Math.hypot(e[t][0]-e[i][0],e[t][1]-e[i][1])<27)return!0;return!1}function Dl(e,t,i,r,a){let n=e.length,s=r<.5?Math.round(Ve(240,14,Math.sqrt(r*2))):14,l=[];for(let h=-8;h<n+8;h++)l.push([(.5-e[Ee(h,0,n-1)])*t,h*ar/Mt]);let o=h=>{let c=[h[0]],d=0;for(let u=1;u<h.length;u++){let p=Math.hypot(h[u][0]-h[u-1][0],h[u][1]-h[u-1][1]),v=Tt-d;for(;v<=p;)c.push([Ve(h[u-1][0],h[u][0],v/p),Ve(h[u-1][1],h[u][1],v/p)]),v+=Tt;d=p-(v-Tt)}return c};l=o(l);for(let h=0;h<900;h++){let c=0,d=l.length,u=new Array(d);u[0]=l[0],u[d-1]=l[d-1];for(let p=1;p<d-1;p++){let v=Math.abs(qu(l,p)),_=a&&(p<42||p>d-42)?Math.max(i,a):i;c=Math.max(c,v*_/i);let g=h<s||v>1/_?.5:v>1/(_*22/17)?.25:0;u[p]=g?[Ve(l[p][0],(l[p-1][0]+l[p+1][0])/2,g),Ve(l[p][1],(l[p-1][1]+l[p+1][1])/2,g)]:l[p]}if(l=u,h%25===24&&(l=o(l)),h>s&&c<17/(15*i))break}return o(l)}function qu(e,t){let i=e[t-1],r=e[t],a=e[t+1],n=r[0]-i[0],s=r[1]-i[1],l=a[0]-r[0],o=a[1]-r[1],h=Math.hypot(n,s)||1;return Math.asin(Ee((l*s-o*n)/(h*(Math.hypot(l,o)||1)),-1,1))/h}function nr(e){let t={},i=t.n=e.length,r=t.len=(i-1)*Tt,a=t.px=new Float64Array(i),n=t.pz=new Float64Array(i),s=t.th=new Float64Array(i),l=t.k=new Float64Array(i),o=1e9,h=-1e9,c=1e9,d=-1e9;e.forEach(([p,v],_)=>{a[_]=p,n[_]=v,o=Math.min(o,p),h=Math.max(h,p),c=Math.min(c,v),d=Math.max(d,v)});for(let p=0;p<i;p++){let v=Math.max(0,p-1),_=Math.min(i-1,p+1);s[p]=Math.atan2(a[_]-a[v],n[_]-n[v])}for(let p=1;p<i;p++){for(;s[p]-s[p-1]>Math.PI;)s[p]-=2*Math.PI;for(;s[p]-s[p-1]<-Math.PI;)s[p]+=2*Math.PI}let u=new Float64Array(i);for(let p=1;p<i-1;p++)u[p]=(s[p+1]-s[p-1])/(2*Tt);for(let p=0;p<i;p++){let v=0,_=0;for(let g=-2;g<=2;g++){let f=Ee(p+g,0,i-1),b=3-Math.abs(g);v+=u[f]*b,_+=b}l[p]=v/_}t.corners=[];for(let p=0;p<i;p++)if(Math.abs(l[p])>1/150){let v=Math.sign(l[p]),_=p,g=0,f=p,b=0;for(;p<i&&l[p]*v>1/170;)Math.abs(l[p])>g&&(g=Math.abs(l[p]),f=p),b+=Math.abs(l[p])*Tt,p++;if(b>.22){let P=Yu(g);t.corners.push({a:_*Tt,b:p*Tt,apex:f*Tt,dir:v,k:g,angle:b,v:P,level:P>34?0:P>23?1:2})}}return Object.assign(t,{x0:o,x1:h,z0:c,z1:d}),t}function Nl(e,t,i,r){for(let a=Math.max(0,t/Tt|0);a<=Math.min(e.n-1,i/Tt);a++)if(Math.abs(e.k[a])>1/r)return!1;return!0}var sr=(e,t)=>{let i=t*ar,r=0,a=e.n-1;for(;r<a;){let n=r+a>>1;e.pz[n]<i?r=n+1:a=n}return r*Tt};var Yu=e=>Math.min(46,Math.sqrt(Vu*1.12/Math.max(e,1e-4)));var mi=.62,It=4.2,Ul=It-.34,gt=1.5,ms=16,$u=.15,_s=7.6,gs={a:.34,b:.72,t:1.1},Ku=2*Math.PI*_s,vs=It*2+2.6,Ma=e=>1.9*Math.pow(Math.min(1.15,Math.abs(e)/It),3),Il=e=>Math.sign(e)*1.9*3/It*Math.pow(Math.min(1,Math.abs(e)/It),2),Ju=[0,7,13],Zu=[0,1.75,2.7];function xa(e,t,i){return t<80?"start":t>e.len-(i===3?110:140)?"finish":Nl(e,t-(i===3?14:20),t+(i===3?16:i===2?70:48),i===3?90:75)?"":"bend"}function en(e,t){let i=[];for(let[r,a]of t.slice().sort((n,s)=>n[0]-s[0])){let n=sr(e,r);!xa(e,n,a)&&(!i.length||n-i[i.length-1][0]>(i[i.length-1][1]===2?80:60))&&i.push([n,a])}return i}function xs(e,t,i){let r=[],a=0;for(let n=95;n<e.len-150;n+=8){if(n-a<Ve(165,105,i))continue;let s=t(),l=s<.36?3:s<.36+.34*i?2:1;!xa(e,n,l)&&t()<.8&&(r.push([n,l]),a=n)}return r}function Ol(e,t,i){i=i||{};let r=nr(e),a=rr(t),n=i.diff==null?.4:i.diff,s=i.items?en(r,i.items):xs(r,a,n),l={seed:t,diff:n,plan:r,jumps:[],loops:[],pads:[],pegs:[],open:[]},o=[],h=[],c=[],d=[],u=[],p=E=>{let I=Ee(E/3,0,r.n-1.001),D=I|0;return[Ve(r.px[D],r.px[D+1],I-D),Ve(r.pz[D],r.pz[D+1],I-D),Ve(r.th[D],r.th[D+1],I-D),Ve(r.k[D],r.k[D+1],I-D)]},v=0,_=0,g=0,f=a()*6,b=E=>-$u*E-3.4*Math.sin(E*.021+f)-1.6*Math.sin(E*.047+f*2);for(let E=0;E<=r.len;E+=gt){for(;g<s.length&&E>=s[g][0];){let[,Y]=s[g++],V=o.length*gt;if(Y<3){l.jumps.push({s:V,kind:Y,gap:Ju[Y]});continue}let[q,se,xe]=p(E),Z=Za([-Math.sin(xe),b(E+1)-b(E),Math.cos(xe)]),te=[-Math.cos(xe),0,-Math.sin(xe)],ge=_a(te,Z),Ae=[-(q+v),b(E),se+_],Te=a()<.5?1:-1,he=Math.round(Ku/gt);l.loops.push({s:V,len:he*gt});for(let Ge=0;Ge<he;Ge++){let Ue=Ge/he*Math.PI*2,Re=Te*vs*Wt(.12,.88,Ge/he);o.push([0,1,2].map(et=>Ae[et]+Z[et]*Math.sin(Ue)*_s+ge[et]*(1-Math.cos(Ue))*_s+te[et]*Re)),h.push([0,1,2].map(et=>ge[et]*Math.cos(Ue)-Z[et]*Math.sin(Ue))),c.push(0),d.push(0)}v+=Math.cos(xe)*Te*vs,_-=Math.sin(xe)*Te*vs}let[I,D,,O]=p(E);u.push([E,o.length*gt]),o.push([-(I+v),b(E),D+_]),h.push(null),c.push(O),d.push(Ee(O*8,-.62,.62))}let P=l.n=o.length;l.len=(P-1)*gt;for(let E of l.jumps)for(let I=0;I<P;I++){let D=I*gt-E.s;D>-15&&D<=0&&(o[I][1]+=Zu[E.kind]*Math.pow((D+15)/15,1.8))}let y=[],T=[];for(let E=0;E<P;E++){let I=l.jumps.some(se=>E*gt<=se.s&&(E+1)*gt>se.s),D=o[Math.max(0,E-1)],O=o[Math.min(P-1,I?E:E+1)],Y=Za([O[0]-D[0],O[1]-D[1],O[2]-D[2]]),V=h[E];if(!V){let se=Za(_a(Y,[0,1,0])),xe=_a(se,Y),Z=Math.cos(d[E]),te=Math.sin(d[E]);V=[0,1,2].map(ge=>xe[ge]*Z+se[ge]*te)}let q=Za(_a(Y,V));y.push(Y),T.push(q),h[E]=_a(q,Y)}Object.assign(l,{P:o,F:y,R:T,U:h,K:c,B:d}),l.toRun=E=>{let I=0,D=u.length-1;for(;I<D;){let O=I+D>>1;u[O][0]<E?I=O+1:D=O}return u[I][1]};let w=(E,I)=>{let D=Ee(I/gt,0,P-1.001),O=D|0;return Ve(E[O],E[O+1],D-O)},m=(E,I)=>{let D=Ee(I/gt,0,P-1.001),O=D|0,Y=D-O,V=E[O],q=E[O+1];return[Ve(V[0],q[0],Y),Ve(V[1],q[1],Y),Ve(V[2],q[2],Y)]};l.kap=E=>w(c,E),l.bank=E=>w(d,E),l.pos=E=>m(o,E),l.fwd=E=>m(y,E),l.right=E=>m(T,E),l.up=E=>m(h,E),l.loopAt=E=>l.loops.find(I=>E>=I.s-1&&E<=I.s+I.len+1),l.gapAt=E=>l.jumps.find(I=>E>I.s&&E<I.s+I.gap),l.openAt=E=>l.open.some(I=>E>I[0]&&E<I[1]),l.high=b,l.flat=E=>{let I=0;for(let[D,O]of l.open)I=Math.max(I,Wt(D-4,D,E)*(1-Wt(O,O+4,E)));return I},l.at=(E,I,D)=>{let O=l.pos(E),Y=l.right(E),V=l.up(E),q=Ma(I)*(1-l.flat(E))+(D||0);return[O[0]+Y[0]*I+V[0]*q,O[1]+Y[1]*I+V[1]*q,O[2]+Y[2]*I+V[2]*q]},l.corners=r.corners.map(E=>({...E,a:l.toRun(E.a),b:l.toRun(E.b),apex:l.toRun(E.apex)}));let S=new Float64Array(P);for(let E=0;E<P;E++){let I=0;for(let D=-4;D<=4;D++)I=Math.max(I,Math.abs(c[Ee(E+D,0,P-1)]));S[E]=Math.min(46,Math.sqrt(18.5/Math.max(I,1e-4)))}l.vAt=E=>w(S,E);let R=(E,I)=>l.jumps.some(D=>E<D.s+D.gap+32&&I>D.s-24)||l.loops.some(D=>E<D.s+D.len+12&&I>D.s-34),F=(E,I)=>{for(let D=E;D<I;D+=3)if(Math.abs(l.kap(D))>1/170)return!1;return!R(E,I)};for(let E of l.loops)l.pads.push({s:E.s-26,d:0,wide:1});let A=60;for(let E=90;E<l.len-120;E+=7){if(E-A<70)continue;let I=a();if(I<.14+.12*n&&F(E-6,E+48))l.open.push([E,E+26+16*n]),A=E+40;else if(I<.42&&n>.12&&F(E-4,E+40)){let D=2+Math.round(n*2),O=a()<.5?1:-1;for(let Y=0;Y<D;Y++)l.pegs.push({s:E+4+Y*10,d:O*(Y&1?-1:1)*(.7+a()*1.3)});A=E+D*10}else I<.75&&F(E-2,E+20)&&(l.pads.push({s:E,d:(a()-.5)*4.2}),A=E-20)}let N=o[0][2],U=o[P-1][2];l.gs=(o[P-1][1]-o[0][1])/Math.max(200,U-N),l.gb=1e9;for(let E of o)l.gb=Math.min(l.gb,E[1]-l.gs*(E[2]-N));return l.gb-=34,l.ink=E=>l.gb+l.gs*(E-N),l.x0=Math.min(...o.map(E=>E[0])),l.x1=Math.max(...o.map(E=>E[0])),l.z0=Math.min(...o.map(E=>E[2])),l.z1=Math.max(...o.map(E=>E[2])),l.start=22,l.finish=l.len-60,l}var _a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];var Za=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Ms=class{constructor(t,i){this.T=t,Object.assign(this,{s:t.start,d:0,v:0,w:0,steer:0,gas:0,help:.5,f:1,y:0,vy:0,air:!1,airT:0,hop:0,hv:0,hit:0,daze:0,fell:0,ghost:0,t:0,draft:0,boost:0,falls:0,top:0,done:""},i||{}),this.place()}place(){this.fell>0||(this.p=this.T.at(this.s,this.d,mi+this.hop),this.air&&(this.p[1]=this.y))}step(t){let i=this.T,r=[];if(this.t+=t,this.ghost=Math.max(0,this.ghost-t),this.hit=Math.max(0,this.hit-t),this.daze=Math.max(0,this.daze-t),this.boost=Math.max(0,this.boost-t),this.fell>0){this.fell-=t;let u=this.p,p=this.fv;p[1]-=22*t;for(let v=0;v<3;v++)u[v]+=p[v]*t;return!this.wet&&u[1]<i.ink(u[2])&&(this.wet=!0,r.push(["splash",u.slice()])),this.fell<=0&&(this.s=this.back,this.d=this.w=0,this.v=13,this.air=!1,this.hop=this.hv=0,this.ghost=1.3,this.place(),r.push(["back"])),r}let a=this.done?-.9:Ee(this.gas,-1,this.daze>0?-.1:1),n=this.done?0:Ee(this.steer,-1,1),s=i.fwd(this.s)[1],l=i.loopAt(this.s),o=i.openAt(this.s),h=this.v,c=this.w;if(!this.air){let u=.0042/(this.f*this.f),p=-ms*.72*s+(a>0?5.6:9)*a-u*h*h-.25+this.draft*2.6+(this.boost>0?10:0)-Math.abs(Il(this.d))*(o?0:.5);h<13&&a>-.3&&(p+=(13-h)*.5),h+=p*t;let v=this.done?0:l?11:6*Math.min(1,this.t);h=Math.max(v,h);let _=i.kap(this.s),g=n*(this.hop>0?7:13)-_*h*h+ms*Math.sin(i.bank(this.s))*.9-(o?0:ms*Il(this.d));g-=this.help*(this.d*1.1+c*.9)*(1-.6*Math.abs(n)),l&&(g-=this.d*6+c*3),c=(c+g*t)*Math.exp(-t*.55),this.done&&(c*=Math.exp(-t*2))}this.v=h,this.w=c,this.top=Math.max(this.top,h);let d=this.s;if(this.s+=h*t/Ee(1-i.kap(this.s)*this.d,.6,1.5),this.d+=c*t,this.s>i.len-4&&(this.s=i.len-4,this.v=0),(this.hop>0||this.hv>0)&&(this.hv-=24*t,this.hop+=this.hv*t,this.hop<=0)){let u=-this.hv;this.hop=0,this.hv=u>3.4?u*.36:0,u>1.5&&r.push(["touch",u])}if(Math.abs(this.d)>Ul){let u=Math.sign(this.d),p=this.w*u;if(this.d=u*Ul,p>0){let v=Ee(p/9,0,1);this.hit<=0&&p>.8?(this.hit=.3,this.v=Math.min(this.v,Math.max(6,this.v*(1-Ve(gs.a,gs.b,v)))),this.daze=gs.t*(.5+.5*v),this.w=-u*Ve(2.4,4.6,v),!l&&!this.air&&(this.hv=Ve(3.6,6.4,v)),this.boost=0,r.push(["barrier",Ve(.35,1,v)])):(this.w=-u*p*.2,this.v=Math.min(this.v,Math.max(6,this.v-5*t)))}}if(!this.air)for(let u of i.jumps)d<=u.s&&this.s>u.s&&(this.air=!0,this.airT=0,this.y=i.at(u.s,this.d,mi+this.hop)[1],this.vy=i.fwd(u.s-.4)[1]*h+Math.max(0,this.hv)*.5,this.hop=this.hv=0,r.push(["jump",u]));if(this.air){this.airT+=t,this.vy-=20*t,this.y+=this.vy*t;let u=i.at(this.s,this.d,mi)[1],p=i.gapAt(this.s);this.y<u-(p?1.4:0)&&(p||this.y<u-1.25?this.fall(r,"gap"):(this.air=!1,r.push(["land",this.airT])))}else{for(let u of i.pads)d<u.s&&this.s>=u.s&&(u.wide||Math.abs(this.d-u.d)<1.5)&&(this.boost=u.wide?1.1:.9,u.wide&&(this.v=Math.max(this.v,24)),r.push(["pad"]));for(let u of i.pegs){let p=this.s-u.s,v=this.d-u.d,_=Math.hypot(p,v),g=mi+.36;if(_<g&&_>0&&this.hop<1.1){let f=p/_,b=v/_,P=this.v*f+this.w*b;this.s+=f*(g-_),this.d+=b*(g-_),P<0&&(this.v=Math.max(3,this.v-1.55*P*f),this.w-=1.55*P*b,r.push(["peg",Math.min(1,-P/14)]))}}}return!this.done&&this.fell<=0&&this.s>=i.finish&&(this.done="finish",this.time=this.t-(this.s-i.finish)/Math.max(1,this.v),r.push(["finish"])),this.place(),r}fall(t,i){let r=this.T,a=r.fwd(this.s),n=r.right(this.s),s=r.gapAt(this.s)||r.jumps.find(l=>this.s>l.s&&this.s<l.s+l.gap+6);this.place(),this.fv=[0,1,2].map(l=>a[l]*this.v*.8+n[l]*this.w*1.2),this.air&&(this.fv[1]=Math.min(this.vy,0)),this.fell=1.55,this.wet=!1,this.falls++,this.boost=0,this.air=!1,this.hop=this.hv=0,this.back=s?s.s+s.gap+4:Math.max(r.start,this.s-6),t.push(["fall",i])}};function Ss(e,t,i){let r=e.T,a=e.v,n=99;for(let o=0;o<80;o+=5){let h=r.vAt(e.s+o)*Math.sqrt(e.f)/t,c=Math.sqrt(h*h+2*7.2*Math.max(0,o-4));c<n&&(n=c)}e.gas=Ee((n-a)*.5,-1,1);let s=i||0;for(let o of r.pads)!o.wide&&o.s>e.s&&o.s-e.s<34&&e.skill>.84&&(s=o.d);for(let o of r.pegs)o.s>e.s&&o.s-e.s<20&&Math.abs(s-o.d)<1.35&&(s=o.d+(s>=o.d?1.5:-1.5));(r.openAt(e.s+10)||r.openAt(e.s))&&(s=Ee(s,-1.4,1.4));for(let o of r.jumps)o.s>e.s-1&&o.s-e.s<40&&(s=Ee(s,-1.2,1.2),o.s-e.s<32&&(e.gas=Math.max(e.gas,a<(o.kind>1?27:20)?1:-1)));let l=r.kap(e.s+a*.12);return Ee(((s-e.d)*2.6-e.w*1.7+l*a*a*.35)/9,-1,1)}var Qa=class{constructor(t,i,r,a){this.T=t,this.rnd=rr(r||3),this.t=0;let n=[0,-1.9,1.9,-1.9,1.9,0],s=[0,4,4,8,8,12];this.all=n.map((l,o)=>new Ms(t,{s:t.start+s[o],d:l,id:o,ai:!!o,name:o?i[o-1].name:"You",skill:o?i[o-1].skill:1,lane:l,next:.5+o*.3,care:1,help:o?.5:a??.5})),this.me=this.all[0],this.order()}order(){let t=this.all.slice().sort((i,r)=>i.done&&r.done?i.time-r.time:i.done?-1:r.done?1:r.s-i.s);return t.forEach((i,r)=>{i.pos=r+1}),t}step(t){this.t+=t;let i=[],r=this.all,a=this.me;for(let n of r){let s=0;for(let l of r)if(l!==n&&!l.done&&l.fell<=0){let o=l.s-n.s;o>1.6&&o<13&&Math.abs(l.d-n.d)<1.3&&!n.air&&n.v>12&&(s=Math.max(s,1-Math.abs(o-4)/11))}n.draft=Ve(n.draft,Ee(s,0,1),Math.min(1,t*3))}for(let n of r){if(n.ai){if(n.f=Ee(n.skill*(1+Ee(a.s-n.s,-120,120)*5e-4),.6,1.08),(n.next-=t)<0){n.next=.8+this.rnd()*1.8,n.want=(this.rnd()-.5)*4.4,n.care=1.03+(1-n.skill)*.4+(this.rnd()<.05?-.2:(this.rnd()-.5)*.07);for(let s of r)s!==n&&s.s>n.s&&s.s-n.s<9&&s.v<n.v+1&&Math.abs(s.d-n.d)<1.5&&(n.want=s.d>0?-2.4:2.4)}n.lane=Ve(n.lane,n.want||0,Math.min(1,t*1.5)),n.steer=Ss(n,n.care,n.lane)}for(let s of n.step(t))i.push([n,s])}for(let n=0;n<r.length;n++)for(let s=n+1;s<r.length;s++){let l=r[n],o=r[s];if(l.fell>0||o.fell>0||l.ghost>0||o.ghost>0)continue;let h=l.s-o.s,c=l.d-o.d,d=Math.hypot(h,c);if(d>mi*2||Math.abs(l.p[1]-o.p[1])>1.6+Math.abs(h))continue;let u=d?h/d:1,p=d?c/d:0,v=(mi*2-d)/2;l.s+=u*v,o.s-=u*v,l.d+=p*v,o.d-=p*v;let _=(l.v-o.v)*u+(l.w-o.w)*p;if(_<0){let g=-_*.93;l.v=Math.max(2,l.v+g*u),o.v=Math.max(2,o.v-g*u),l.w+=g*p,o.w-=g*p,_<-.5&&i.push([l,["clack",Math.min(1,-_/9),o]])}}return this.order(),i}};function Fl(e,t){for(let i of e.corners){if(i.b<t.s+4)continue;let r=i.a-t.s;return r>20+t.v*3?null:{c:i,dist:Math.max(0,r)}}return null}var ys=[10,8,6,4,2,1],tn=3,Rt=(e,t,i,r,a)=>({name:e,seed:t,diff:i,len:r,pal:a}),Zt=[{name:"Pocket League",blurb:"Gentle chutes and friendly marbles",skill:.8,rivals:["Pip","Bubbles","Dottie","Plonk","Old Agate"],rounds:[Rt("Windowsill",211,0,1100,0),Rt("Teapot Drop",223,.08,1200,5),Rt("Banister Run",205,.14,1250,2),Rt("Biscuit Tin",231,.2,1300,7)]},{name:"Playground Cup",blurb:"Tighter bends and the first big gaps",skill:.835,rivals:["Alley","Taw","Cleo","Bosco","Mibs"],rounds:[Rt("Chalk Circle",241,.28,1400,3),Rt("Slide and Seek",252,.32,1450,1),Rt("Conker Lane",267,.36,1500,6),Rt("Dusty Knees",273,.42,1550,4)]},{name:"Glassworks Trophy",blurb:"Hot, fast and slippery at the edges",skill:.872,rivals:["Ember","Cobalt","Flint","Rosetta","Quench"],rounds:[Rt("Furnace Mouth",283,.48,1650,8),Rt("Blowpipe",297,.52,1700,2),Rt("Molten Mile",301,.56,1700,5),Rt("The Annealer",313,.62,1750,9)]},{name:"Ink Masters",blurb:"Long runs over deep colour",skill:.915,rivals:["Ebru","Suma","Vellum","Indigo","Combs"],rounds:[Rt("Peacock Tail",327,.68,1850,1),Rt("Nonpareil",331,.72,1900,6),Rt("Stone and Vein",349,.76,1950,0),Rt("Oxgall Falls",357,.8,2e3,3)]},{name:"World of Marbles",blurb:"The finest glass on the hardest runs",skill:.955,rivals:["Galaxia","Onyx","Kintsugi","Mirage","The Shooter"],rounds:[Rt("Gravity Well",363,.86,2050,9),Rt("Loop the Moon",379,.9,2100,8),Rt("Shatterpoint",391,.95,2150,4),Rt("The Big Marble",399,1,2300,7)]}],rn=(e,t)=>`l${e}r${t}`,Er=e=>{let t=/^l(\d)r(\d)$/.exec(e);return t?{id:e,l:+t[1],r:+t[2],...Zt[+t[1]].rounds[+t[2]]}:null},Bl=(e,t)=>Zt[e].rivals.map((i,r)=>({name:i,skill:Zt[e].skill+(t||0)+[.012,.004,-.008,-.022,-.04][r]}));var Ei=(e,t,i,r,a,n,s)=>({name:e,inks:t,sky:i,wood:r,rail:a,ink:n,style:s}),oi=[Ei("Harbour",["#12385e","#f3e7cc","#2f7f9e","#e4a93c","#c9513f"],["#2b6f93","#cfe6e2"],["#edc793","#a86f3f"],"#c9513f","#0e2742",0),Ei("Peacock",["#0a4650","#17a08f","#f1ead2","#f08a35","#1d2050"],["#0f6d73","#bfe8d4"],["#f0cf9f","#93613b"],"#f08a35","#0b2d3a",1),Ei("Rhubarb",["#8c1f45","#ef7d95","#fbe6da","#f3b25f","#46306b"],["#d65f80","#fbdcd0"],["#f3d3a8","#9a5d43"],"#46306b","#3a1636",0),Ei("Meadow",["#1c5a43","#a9cf5c","#f6f0d6","#e86a3a","#3f9c79"],["#58a98a","#e6f0c4"],["#eccb95","#8f6238"],"#e86a3a","#143a30",2),Ei("Clay",["#7b2d1f","#e2855a","#f7e3c8","#2c6a73","#d9a23f"],["#cf7549","#f8dfba"],["#f1d2a6","#7c4a30"],"#2c6a73","#3b1b18",1),Ei("Sherbet",["#2f63c8","#ffd45c","#fff6e6","#ff7f6b","#62c3cf"],["#5ea5ee","#ffeec0"],["#f6d7a6","#a56a42"],"#ff7f6b","#1b2f66",2),Ei("Orchid",["#3b2a78","#b98bdc","#f8ebf4","#f2a03d","#d4588f"],["#8569c9","#f3d3e6"],["#efd0a8","#85563f"],"#f2a03d","#271a52",0),Ei("Mustard",["#5b3b12","#efb52e","#fdf2cf","#1f7a78","#d3602b"],["#e2a83a","#fdf0c0"],["#efca92","#855631"],"#1f7a78","#3a2510",1),Ei("Midnight",["#0c1440","#3656c4","#e9ecff","#f7c74b","#8b3fae"],["#10184a","#3f59a8"],["#c9a47c","#5e4032"],"#f7c74b","#070c2b",0),Ei("Ember",["#2a0f1c","#d8402b","#ffd98a","#f58a2c","#7a1f3a"],["#4a1528","#d9623a"],["#dba671","#5a3122"],"#ffd98a","#1f0a14",2)],ki=["#e23d32","#ff8a34","#ffcf3d","#a6d14a","#27a567","#17b8b0","#3591ea","#2a43ad","#7d4cd6","#e64f9b","#fbf3e2","#a7b0b9","#4a5060","#16171d"],kl=["Red","Orange","Yellow","Lime","Green","Teal","Blue","Navy","Purple","Pink","Cream","Silver","Slate","Black"],an=["Cat\u2019s eye","Swirl","Galaxy","Inked","Steel","Ember","Bubbles","Beach ball"],zl={kind:0,a:0,b:2,c:6},Es=e=>{let t=a=>Math.floor(e()*a),i=t(14),r=(i+2+t(10))%14;return{kind:t(an.length),a:i,b:r,c:(r+3+t(8))%14}},Qu=e=>[...e].reduce((t,i)=>t*33+i.charCodeAt(0)>>>0,5381),Ts=e=>[1,3,5].map(t=>parseInt(e.substr(t,2),16)),ed=(e,t)=>Math.hypot(...Ts(e).map((i,r)=>i-Ts(t)[r]));function Gl(e,t){let i=[ki[t.a]];return e.map(r=>{let a=Qu(r),n=Es(()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296));for(let s=0;s<14&&i.some(l=>ed(l,ki[n.a])<95);s++)n.a=(n.a+5)%13;return n.b===n.a&&(n.b=(n.b+4)%14),i.push(ki[n.a]),n})}var Hl=e=>{let t=Ts(e);return(t[0]*.3+t[1]*.59+t[2]*.11)/255};var td=0,Vl=1,id=2,In=1,rd=2,Ra=3,Pr=0,qt=1,Qt=2,ia=0,Pa=1,Wl=2,Xl=3,jl=4,ad=5,Zr=100,nd=101,sd=102,od=103,ld=104,hd=200,cd=201,ud=202,dd=203,ec=204,tc=205,pd=206,fd=207,md=208,gd=209,vd=210,_d=211,Md=212,xd=213,Sd=214,eo=0,to=1,io=2,La=3,ro=4,ao=5,no=6,so=7,ic=0,yd=1,Td=2,Yi=0,rc=1,ac=2,nc=3,sc=4,oc=5,lc=6,hc=7,cc=300,pr=301,Lr=302,On=303,Fn=304,oo=1e3,ji=1001,lo=1002,St=1003,bs=1004,ql=1005,ei=1006,Ed=1007,aa=1008,ci=1009,uc=1010,dc=1011,Da=1012,Xo=1013,Li=1014,ui=1015,Di=1016,jo=1017,qo=1018,na=1020,pc=35902,fc=35899,mc=1021,gc=1022,Ci=1023,Ki=1026,Xi=1027,Yo=1028,$o=1029,Dr=1030,Ko=1031,Jo=1033,Bn=33776,kn=33777,zn=33778,Gn=33779,ho=35840,co=35841,uo=35842,po=35843,fo=36196,mo=37492,go=37496,vo=37488,_o=37489,Wn=37490,Mo=37491,xo=37808,So=37809,yo=37810,To=37811,Eo=37812,bo=37813,wo=37814,Ao=37815,Ro=37816,Co=37817,Po=37818,Lo=37819,Do=37820,No=37821,Uo=36492,Io=36494,Oo=36495,Fo=36283,Bo=36284,Xn=36285,ko=36286,jn=2300,zo=2301,ws=2302,Yl=2303,$l=2400,Kl=2401,Jl=2402,bd=3200,Zl=0,wd=1,dr="",hi="srgb",sa="srgb-linear",qn="linear",it="srgb",As=7680,Ad=519,Rd=512,Cd=513,Pd=514,vc=515,Ld=516,Dd=517,_c=518,Mc=519,Nd=35044,Zo=35048,Ql="300 es",xi=2e3,Yn=2001;function Ud(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Id={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Id.Float16Array=Float16Array);function Od(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function $n(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Fd(){let e=$n("canvas");return e.style.display="block",e}var eh={},oa=null;function th(...e){let t="THREE."+e.shift();oa?oa("log",t,...e):console.log(t,...e)}function xc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ke(...e){e=xc(e);let t="THREE."+e.shift();if(oa)oa("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Be(...e){e=xc(e);let t="THREE."+e.shift();if(oa)oa("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function qi(...e){let t=e.join(" ");t in eh||(eh[t]=!0,ke(...e))}function Bd(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var kd={[eo]:eo,[io]:no,[ro]:ro,[La]:ao,[to]:to,[no]:io,[so]:so,[ao]:La},Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rs=Math.PI/180,Go=180/Math.PI;function Ua(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xt[e&255]+Xt[e>>8&255]+Xt[e>>16&255]+Xt[e>>24&255]+"-"+Xt[t&255]+Xt[t>>8&255]+"-"+Xt[t>>16&15|64]+Xt[t>>24&255]+"-"+Xt[i&63|128]+Xt[i>>8&255]+"-"+Xt[i>>16&255]+Xt[i>>24&255]+Xt[r&255]+Xt[r>>8&255]+Xt[r>>16&255]+Xt[r>>24&255]).toLowerCase()}function Ye(e,t,i){return Math.max(t,Math.min(i,e))}function zd(e,t){return(e%t+t)%t}function Cs(e,t,i){return(1-i)*e+i*t}function Ho(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Qo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Qo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Hd(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=Qo(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Sc=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Ye(this.x,t.x,i.x),this.y=Ye(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=Ye(this.x,t,i),this.y=Ye(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ye(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ye(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Sc.prototype.isVector2=!0;var Ke=Sc,ii=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let l=i[r+0],o=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],u=a[n+1],p=a[n+2],v=a[n+3];if(c!==v||l!==d||o!==u||h!==p){let _=l*d+o*u+h*p+c*v;_<0&&(d=-d,u=-u,p=-p,v=-v,_=-_);let g=1-s;if(_<.9995){let f=Math.acos(_),b=Math.sin(f);g=Math.sin(g*f)/b,s=Math.sin(s*f)/b,l=l*g+d*s,o=o*g+u*s,h=h*g+p*s,c=c*g+v*s}else{l=l*g+d*s,o=o*g+u*s,h=h*g+p*s,c=c*g+v*s;let f=1/Math.sqrt(l*l+o*o+h*h+c*c);l*=f,o*=f,h*=f,c*=f}}e[t]=l,e[t+1]=o,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],l=i[r+1],o=i[r+2],h=i[r+3],c=a[n],d=a[n+1],u=a[n+2],p=a[n+3];return e[t]=s*p+h*c+l*u-o*d,e[t+1]=l*p+h*d+o*c-s*u,e[t+2]=o*p+h*u+s*d-l*c,e[t+3]=h*p-s*c-l*d-o*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,l=Math.sin,o=s(i/2),h=s(r/2),c=s(a/2),d=l(i/2),u=l(r/2),p=l(a/2);switch(n){case"XYZ":this._x=d*h*c+o*u*p,this._y=o*u*c-d*h*p,this._z=o*h*p+d*u*c,this._w=o*h*c-d*u*p;break;case"YXZ":this._x=d*h*c+o*u*p,this._y=o*u*c-d*h*p,this._z=o*h*p-d*u*c,this._w=o*h*c+d*u*p;break;case"ZXY":this._x=d*h*c-o*u*p,this._y=o*u*c+d*h*p,this._z=o*h*p+d*u*c,this._w=o*h*c-d*u*p;break;case"ZYX":this._x=d*h*c-o*u*p,this._y=o*u*c+d*h*p,this._z=o*h*p-d*u*c,this._w=o*h*c+d*u*p;break;case"YZX":this._x=d*h*c+o*u*p,this._y=o*u*c+d*h*p,this._z=o*h*p-d*u*c,this._w=o*h*c-d*u*p;break;case"XZY":this._x=d*h*c-o*u*p,this._y=o*u*c-d*h*p,this._z=o*h*p+d*u*c,this._w=o*h*c+d*u*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-o)*u,this._z=(n-r)*u}else if(i>s&&i>c){let u=2*Math.sqrt(1+i-s-c);this._w=(h-l)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+o)/u}else if(s>c){let u=2*Math.sqrt(1+s-i-c);this._w=(a-o)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+c-i-s);this._w=(n-r)/u,this._x=(a+o)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,l=t._y,o=t._z,h=t._w;return this._x=i*h+n*s+r*o-a*l,this._y=r*h+n*l+a*s-i*o,this._z=a*h+n*o+i*l-r*s,this._w=n*h-i*s-r*l-a*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let l=1-t;if(s<.9995){let o=Math.acos(s),h=Math.sin(o);l=Math.sin(l*o)/h,t=Math.sin(t*o)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yc=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(ih.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(ih.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,l=t.z,o=t.w,h=2*(s*a-l*r),c=2*(l*i-n*a),d=2*(n*r-s*i);return this.x=i+o*h+s*d-l*c,this.y=r+o*c+l*h-n*d,this.z=a+o*d+n*c-s*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Ye(this.x,t.x,i.x),this.y=Ye(this.y,t.y,i.y),this.z=Ye(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=Ye(this.x,t,i),this.y=Ye(this.y,t,i),this.z=Ye(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ye(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,l=i.y,o=i.z;return this.x=a*o-n*l,this.y=n*s-r*o,this.z=r*l-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ps.copy(this).projectOnVector(t),this.sub(Ps)}reflect(t){return this.sub(Ps.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(Ye(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yc.prototype.isVector3=!0;var $=yc,Ps=new $,ih=new ii,Tc=class{constructor(t,i,r,a,n,s,l,o,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,l,o,h)}set(t,i,r,a,n,s,l,o,h){let c=this.elements;return c[0]=t,c[1]=a,c[2]=l,c[3]=i,c[4]=n,c[5]=o,c[6]=r,c[7]=s,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],l=r[3],o=r[6],h=r[1],c=r[4],d=r[7],u=r[2],p=r[5],v=r[8],_=a[0],g=a[3],f=a[6],b=a[1],P=a[4],y=a[7],T=a[2],w=a[5],m=a[8];return n[0]=s*_+l*b+o*T,n[3]=s*g+l*P+o*w,n[6]=s*f+l*y+o*m,n[1]=h*_+c*b+d*T,n[4]=h*g+c*P+d*w,n[7]=h*f+c*y+d*m,n[2]=u*_+p*b+v*T,n[5]=u*g+p*P+v*w,n[8]=u*f+p*y+v*m,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],h=t[7],c=t[8];return i*s*c-i*l*h-r*n*c+r*l*o+a*n*h-a*s*o}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],h=t[7],c=t[8],d=c*s-l*h,u=l*o-c*n,p=h*n-s*o,v=i*d+r*u+a*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(a*h-c*r)*_,t[2]=(l*r-a*s)*_,t[3]=u*_,t[4]=(c*i-a*o)*_,t[5]=(a*n-l*i)*_,t[6]=p*_,t[7]=(r*o-h*i)*_,t[8]=(s*i-r*n)*_,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,l){let o=Math.cos(n),h=Math.sin(n);return this.set(r*o,r*h,-r*(o*s+h*l)+s+t,-a*h,a*o,-a*(-h*s+o*l)+l+i,0,0,1),this}scale(t,i){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ls.makeScale(t,i)),this}rotate(t){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ls.makeRotation(-t)),this}translate(t,i){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ls.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Tc.prototype.isMatrix3=!0;var ze=Tc,Ls=new ze,rh=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){let e={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===it&&(a.r=$i(a.r),a.g=$i(a.g),a.b=$i(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===it&&(a.r=ra(a.r),a.g=ra(a.g),a.b=ra(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===dr?qn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[sa]:{primaries:t,whitePoint:r,transfer:qn,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:r,transfer:it,toXYZ:rh,fromXYZ:ah,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),e}var $e=Vd();function $i(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ra(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Br,Wd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Br===void 0&&(Br=$n("canvas")),Br.width=e.width,Br.height=e.height;let r=Br.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Br}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$n("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=$i(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Xd=0,el=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Ds(r[n].image)):a.push(Ds(r[n]))}else a=Ds(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Ds(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Wd.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var jd=0,Ns=new $,Si=class Hn extends Nr{constructor(t=Hn.DEFAULT_IMAGE,i=Hn.DEFAULT_MAPPING,r=ji,a=ji,n=ei,s=aa,l=Ci,o=ci,h=Hn.DEFAULT_ANISOTROPY,c=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Ua(),this.name="",this.source=new el(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ns).x}get height(){return this.source.getSize(Ns).y}get depth(){return this.source.getSize(Ns).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ke(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ke(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oo:t.x=t.x-Math.floor(t.x);break;case ji:t.x=t.x<0?0:1;break;case lo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oo:t.y=t.y-Math.floor(t.y);break;case ji:t.y=t.y<0?0:1;break;case lo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Si.DEFAULT_IMAGE=null;Si.DEFAULT_MAPPING=cc;Si.DEFAULT_ANISOTROPY=1;var Ec=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=Ye(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,l=s[0],o=s[4],h=s[8],c=s[1],d=s[5],u=s[9],p=s[2],v=s[6],_=s[10];if(Math.abs(o-c)<.01&&Math.abs(h-p)<.01&&Math.abs(u-v)<.01){if(Math.abs(o+c)<.1&&Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(l+d+_-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(l+1)/2,b=(d+1)/2,P=(_+1)/2,y=(o+c)/4,T=(h+p)/4,w=(u+v)/4;return f>b&&f>P?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=y/r,n=T/r):b>P?b<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(b),r=y/a,n=w/a):P<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(P),r=T/n,a=w/n),this.set(r,a,n,i),this}let g=Math.sqrt((v-u)*(v-u)+(h-p)*(h-p)+(c-o)*(c-o));return Math.abs(g)<.001&&(g=1),this.x=(v-u)/g,this.y=(h-p)/g,this.z=(c-o)/g,this.w=Math.acos((l+d+_-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Ye(this.x,t.x,i.x),this.y=Ye(this.y,t.y,i.y),this.z=Ye(this.z,t.z,i.z),this.w=Ye(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=Ye(this.x,t,i),this.y=Ye(this.y,t,i),this.z=Ye(this.z,t,i),this.w=Ye(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ye(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var yt=Ec,qd=class extends Nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Si({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],l=s.images?s.images[0]:s.image;l.width=e,l.height=t,l.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new el(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends qd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bc=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yd=class extends Si{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=St,this.minFilter=St,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wc=class Ac{constructor(t,i,r,a,n,s,l,o,h,c,d,u,p,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,l,o,h,c,d,u,p,v,_,g)}set(t,i,r,a,n,s,l,o,h,c,d,u,p,v,_,g){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=l,f[13]=o,f[2]=h,f[6]=c,f[10]=d,f[14]=u,f[3]=p,f[7]=v,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ac().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/kr.setFromMatrixColumn(t,0).length(),n=1/kr.setFromMatrixColumn(t,1).length(),s=1/kr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),l=Math.sin(r),o=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let u=s*c,p=s*d,v=l*c,_=l*d;i[0]=o*c,i[4]=-o*d,i[8]=h,i[1]=p+v*h,i[5]=u-_*h,i[9]=-l*o,i[2]=_-u*h,i[6]=v+p*h,i[10]=s*o}else if(t.order==="YXZ"){let u=o*c,p=o*d,v=h*c,_=h*d;i[0]=u+_*l,i[4]=v*l-p,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-l,i[2]=p*l-v,i[6]=_+u*l,i[10]=s*o}else if(t.order==="ZXY"){let u=o*c,p=o*d,v=h*c,_=h*d;i[0]=u-_*l,i[4]=-s*d,i[8]=v+p*l,i[1]=p+v*l,i[5]=s*c,i[9]=_-u*l,i[2]=-s*h,i[6]=l,i[10]=s*o}else if(t.order==="ZYX"){let u=s*c,p=s*d,v=l*c,_=l*d;i[0]=o*c,i[4]=v*h-p,i[8]=u*h+_,i[1]=o*d,i[5]=_*h+u,i[9]=p*h-v,i[2]=-h,i[6]=l*o,i[10]=s*o}else if(t.order==="YZX"){let u=s*o,p=s*h,v=l*o,_=l*h;i[0]=o*c,i[4]=_-u*d,i[8]=v*d+p,i[1]=d,i[5]=s*c,i[9]=-l*c,i[2]=-h*c,i[6]=p*d+v,i[10]=u-_*d}else if(t.order==="XZY"){let u=s*o,p=s*h,v=l*o,_=l*h;i[0]=o*c,i[4]=-d,i[8]=h*c,i[1]=u*d+_,i[5]=s*c,i[9]=p*d-v,i[2]=v*d-p,i[6]=l*c,i[10]=_*d+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Kd)}lookAt(t,i,r){let a=this.elements;return ri.subVectors(t,i),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),or.crossVectors(r,ri),or.lengthSq()===0&&(Math.abs(r.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),or.crossVectors(r,ri)),or.normalize(),nn.crossVectors(ri,or),a[0]=or.x,a[4]=nn.x,a[8]=ri.x,a[1]=or.y,a[5]=nn.y,a[9]=ri.y,a[2]=or.z,a[6]=nn.z,a[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],l=r[4],o=r[8],h=r[12],c=r[1],d=r[5],u=r[9],p=r[13],v=r[2],_=r[6],g=r[10],f=r[14],b=r[3],P=r[7],y=r[11],T=r[15],w=a[0],m=a[4],S=a[8],R=a[12],F=a[1],A=a[5],N=a[9],U=a[13],E=a[2],I=a[6],D=a[10],O=a[14],Y=a[3],V=a[7],q=a[11],se=a[15];return n[0]=s*w+l*F+o*E+h*Y,n[4]=s*m+l*A+o*I+h*V,n[8]=s*S+l*N+o*D+h*q,n[12]=s*R+l*U+o*O+h*se,n[1]=c*w+d*F+u*E+p*Y,n[5]=c*m+d*A+u*I+p*V,n[9]=c*S+d*N+u*D+p*q,n[13]=c*R+d*U+u*O+p*se,n[2]=v*w+_*F+g*E+f*Y,n[6]=v*m+_*A+g*I+f*V,n[10]=v*S+_*N+g*D+f*q,n[14]=v*R+_*U+g*O+f*se,n[3]=b*w+P*F+y*E+T*Y,n[7]=b*m+P*A+y*I+T*V,n[11]=b*S+P*N+y*D+T*q,n[15]=b*R+P*U+y*O+T*se,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],l=t[5],o=t[9],h=t[13],c=t[2],d=t[6],u=t[10],p=t[14],v=t[3],_=t[7],g=t[11],f=t[15],b=o*p-h*u,P=l*p-h*d,y=l*u-o*d,T=s*p-h*c,w=s*u-o*c,m=s*d-l*c;return i*(_*b-g*P+f*y)-r*(v*b-g*T+f*w)+a*(v*P-_*T+f*m)-n*(v*y-_*w+g*m)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],h=t[6],c=t[10];return i*(s*c-l*h)-r*(n*c-l*o)+a*(n*h-s*o)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],h=t[7],c=t[8],d=t[9],u=t[10],p=t[11],v=t[12],_=t[13],g=t[14],f=t[15],b=i*l-r*s,P=i*o-a*s,y=i*h-n*s,T=r*o-a*l,w=r*h-n*l,m=a*h-n*o,S=c*_-d*v,R=c*g-u*v,F=c*f-p*v,A=d*g-u*_,N=d*f-p*_,U=u*f-p*g,E=b*U-P*N+y*A+T*F-w*R+m*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return t[0]=(l*U-o*N+h*A)*I,t[1]=(a*N-r*U-n*A)*I,t[2]=(_*m-g*w+f*T)*I,t[3]=(u*w-d*m-p*T)*I,t[4]=(o*F-s*U-h*R)*I,t[5]=(i*U-a*F+n*R)*I,t[6]=(g*y-v*m-f*P)*I,t[7]=(c*m-u*y+p*P)*I,t[8]=(s*N-l*F+h*S)*I,t[9]=(r*F-i*N-n*S)*I,t[10]=(v*w-_*y+f*b)*I,t[11]=(d*y-c*w-p*b)*I,t[12]=(l*R-s*A-o*S)*I,t[13]=(i*A-r*R+a*S)*I,t[14]=(_*P-v*T-g*b)*I,t[15]=(c*T-d*P+u*b)*I,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,l=t.y,o=t.z,h=n*s,c=n*l;return this.set(h*s+r,h*l-a*o,h*o+a*l,0,h*l+a*o,c*l+r,c*o-a*s,0,h*o-a*l,c*o+a*s,n*o*o+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,l=i._z,o=i._w,h=n+n,c=s+s,d=l+l,u=n*h,p=n*c,v=n*d,_=s*c,g=s*d,f=l*d,b=o*h,P=o*c,y=o*d,T=r.x,w=r.y,m=r.z;return a[0]=(1-(_+f))*T,a[1]=(p+y)*T,a[2]=(v-P)*T,a[3]=0,a[4]=(p-y)*w,a[5]=(1-(u+f))*w,a[6]=(g+b)*w,a[7]=0,a[8]=(v+P)*m,a[9]=(g-b)*m,a[10]=(1-(u+_))*m,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=kr.set(a[0],a[1],a[2]).length(),l=kr.set(a[4],a[5],a[6]).length(),o=kr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),gi.copy(this);let h=1/s,c=1/l,d=1/o;return gi.elements[0]*=h,gi.elements[1]*=h,gi.elements[2]*=h,gi.elements[4]*=c,gi.elements[5]*=c,gi.elements[6]*=c,gi.elements[8]*=d,gi.elements[9]*=d,gi.elements[10]*=d,i.setFromRotationMatrix(gi),r.x=s,r.y=l,r.z=o,this}makePerspective(t,i,r,a,n,s,l=xi,o=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),u=(i+t)/(i-t),p=(r+a)/(r-a),v,_;if(o)v=n/(s-n),_=s*n/(s-n);else if(l===xi)v=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(l===Yn)v=-s/(s-n),_=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,l=xi,o=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),u=-(i+t)/(i-t),p=-(r+a)/(r-a),v,_;if(o)v=1/(s-n),_=s/(s-n);else if(l===xi)v=-2/(s-n),_=-(s+n)/(s-n);else if(l===Yn)v=-1/(s-n),_=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};wc.prototype.isMatrix4=!0;var ut=wc,kr=new $,gi=new ut,$d=new $(0,0,0),Kd=new $(1,1,1),or=new $,nn=new $,ri=new $,nh=new ut,sh=new ii,Na=class Rc{constructor(t=0,i=0,r=0,a=Rc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],l=a[8],o=a[1],h=a[5],c=a[9],d=a[2],u=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(o,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ye(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-c,p),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nh,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return sh.setFromEuler(this),this.setFromQuaternion(sh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Na.DEFAULT_ORDER="XYZ";var Cc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jd=0,oh=new $,zr=new ii,zi=new ut,sn=new $,Sa=new $,Zd=new $,Qd=new ii,lh=new $(1,0,0),hh=new $(0,1,0),ch=new $(0,0,1),uh={type:"added"},ep={type:"removed"},Gr={type:"childadded",child:null},Us={type:"childremoved",child:null},Is=!0,Os=!0,Ni=class Pc extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pc.DEFAULT_UP.clone();let t=new $,i=new Na,r=new ii,a=new $(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ut},normalMatrix:{value:new ze}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Is,this.matrixWorldAutoUpdate=Os,this.matrixWorldNeedsUpdate=!1,this.layers=new Cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return zr.setFromAxisAngle(t,i),this.quaternion.multiply(zr),this}rotateOnWorldAxis(t,i){return zr.setFromAxisAngle(t,i),this.quaternion.premultiply(zr),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,i){return oh.copy(t).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?sn.copy(t):sn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Sa,sn,this.up):zi.lookAt(sn,Sa,this.up),this.quaternion.setFromRotationMatrix(zi),a&&(zi.extractRotation(a.matrixWorld),zr.setFromRotationMatrix(zi),this.quaternion.premultiply(zr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Be("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(ep),Us.child=t,this.dispatchEvent(Us),Us.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),Gr.child=t,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,t,Zd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let h=0,c=o.length;h<c;h++){let d=o[h];n(t.shapes,d)}else n(t.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,h=this.material.length;o<h;o++)l.push(n(t.materials,this.material[o]));a.material=l}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];a.animations.push(n(t.animations,o))}}if(i){let l=s(t.geometries),o=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),u=s(t.skeletons),p=s(t.animations),v=s(t.nodes);l.length>0&&(r.geometries=l),o.length>0&&(r.materials=o),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),u.length>0&&(r.skeletons=u),p.length>0&&(r.animations=p),v.length>0&&(r.nodes=v)}return r.object=a,r;function s(l){let o=[];for(let h in l){let c=l[h];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Is}static set DEFAULT_MATRIX_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Is=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Os}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Os=t}};Ni.DEFAULT_UP=new $(0,1,0);var ta=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},tp={type:"move"},Fs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ta,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ta,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ta,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){n=!0;for(let v of e.hand.values()){let _=t.getJointPose(v,i),g=this._getHandJoint(o,v);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let h=o.joints["index-finger-tip"],c=o.joints["thumb-tip"],d=h.position.distanceTo(c.position),u=.02,p=.005;o.inputState.pinching&&d>u+p?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=u-p&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),o!==null&&(o.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ta;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},br={h:0,s:0,l:0};function Bs(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=$e.workingColorSpace){if(e=zd(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Bs(n,a,e+1/3),this.g=Bs(n,a,e),this.b=Bs(n,a,e-1/3)}return $e.colorSpaceToWorking(this,r),this}setStyle(e,t=hi){function i(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){let i=Lc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return $e.workingToColorSpace(jt.copy(this),e),Math.round(Ye(jt.r*255,0,255))*65536+Math.round(Ye(jt.g*255,0,255))*256+Math.round(Ye(jt.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(jt.copy(this),t);let i=jt.r,r=jt.g,a=jt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),l,o,h=(s+n)/2;if(s===n)l=0,o=0;else{let c=n-s;switch(o=h<=.5?c/(n+s):c/(2-n-s),n){case i:l=(r-a)/c+(r<a?6:0);break;case r:l=(a-i)/c+2;break;case a:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=o,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=hi){$e.workingToColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,r=jt.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(br),vi.s===0&&(vi.h=br.h),br.s===0&&(br.h=vi.h);let i=Cs(vi.h,br.h,t),r=Cs(vi.s,br.s,t),a=Cs(vi.l,br.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new Ne;Ne.NAMES=Lc;var tl=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Na,this.environmentIntensity=1,this.environmentRotation=new Na,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},_i=new $,Gi=new $,ks=new $,Hi=new $,Hr=new $,Vr=new $,dh=new $,zs=new $,Gs=new $,Hs=new $,Vs=new yt,Ws=new yt,Xs=new yt,ph=class Qr{constructor(t=new $,i=new $,r=new $){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),_i.subVectors(t,i),a.cross(_i);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){_i.subVectors(a,i),Gi.subVectors(r,i),ks.subVectors(t,i);let s=_i.dot(_i),l=_i.dot(Gi),o=_i.dot(ks),h=Gi.dot(Gi),c=Gi.dot(ks),d=s*h-l*l;if(d===0)return n.set(0,0,0),null;let u=1/d,p=(h*o-l*c)*u,v=(s*c-l*o)*u;return n.set(1-p-v,v,p)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(t,i,r,a,n,s,l,o){return this.getBarycoord(t,i,r,a,Hi)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,Hi.x),o.addScaledVector(s,Hi.y),o.addScaledVector(l,Hi.z),o)}static getInterpolatedAttribute(t,i,r,a,n,s){return Vs.setScalar(0),Ws.setScalar(0),Xs.setScalar(0),Vs.fromBufferAttribute(t,i),Ws.fromBufferAttribute(t,r),Xs.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Vs,n.x),s.addScaledVector(Ws,n.y),s.addScaledVector(Xs,n.z),s}static isFrontFacing(t,i,r,a){return _i.subVectors(r,i),Gi.subVectors(t,i),_i.cross(Gi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),_i.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Qr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Qr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return Qr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return Qr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,l;Hr.subVectors(a,r),Vr.subVectors(n,r),zs.subVectors(t,r);let o=Hr.dot(zs),h=Vr.dot(zs);if(o<=0&&h<=0)return i.copy(r);Gs.subVectors(t,a);let c=Hr.dot(Gs),d=Vr.dot(Gs);if(c>=0&&d<=c)return i.copy(a);let u=o*d-c*h;if(u<=0&&o>=0&&c<=0&&o-c>0)return s=o/(o-c),i.copy(r).addScaledVector(Hr,s);Hs.subVectors(t,n);let p=Hr.dot(Hs),v=Vr.dot(Hs);if(v>=0&&p<=v)return i.copy(n);let _=p*h-o*v;if(_<=0&&h>=0&&v<=0)return l=h/(h-v),i.copy(r).addScaledVector(Vr,l);let g=c*v-p*d;if(g<=0&&d-c>=0&&p-v>=0)return dh.subVectors(n,a),l=(d-c)/(d-c+(p-v)),i.copy(a).addScaledVector(dh,l);let f=1/(g+_+u);return s=_*f,l=u*f,i.copy(r).addScaledVector(Hr,s).addScaledVector(Vr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ur=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Mi):Mi.fromBufferAttribute(a,n),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),on.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),on.copy(i.boundingBox)),on.applyMatrix4(e.matrixWorld),this.union(on)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ya),ln.subVectors(this.max,ya),Wr.subVectors(e.a,ya),Xr.subVectors(e.b,ya),jr.subVectors(e.c,ya),!js(ip,Wr,Xr,jr,ln)))return!1;lr.subVectors(Xr,Wr),hr.subVectors(jr,Xr),wr.subVectors(Wr,jr);let t=[0,-lr.z,lr.y,0,-hr.z,hr.y,0,-wr.z,wr.y,lr.z,0,-lr.x,hr.z,0,-hr.x,wr.z,0,-wr.x,-lr.y,lr.x,0,-hr.y,hr.x,0,-wr.y,wr.x,0];return js(t,Wr,Xr,jr,ln)?(hn.crossVectors(lr,hr),t=[hn.x,hn.y,hn.z],js(t,Wr,Xr,jr,ln)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new $,new $,new $,new $,new $,new $,new $,new $],Mi=new $,on=new Ur,Wr=new $,Xr=new $,jr=new $,lr=new $,hr=new $,wr=new $,ya=new $,ln=new $,hn=new $,Ar=new $,ip=[1,0,0,0,1,0,0,0,1];function js(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ar.fromArray(e,n);let l=a.x*Math.abs(Ar.x)+a.y*Math.abs(Ar.y)+a.z*Math.abs(Ar.z),o=t.dot(Ar),h=i.dot(Ar),c=r.dot(Ar);if(Math.max(-Math.max(o,h,c),Math.min(o,h,c))>l)return!1}return!0}var Ct=new $,cn=new Ke,rp=0,ti=class extends Nr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nd,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=e!==void 0?Qo(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXY(t,cn.x,cn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}},Dc=class extends ti{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Nc=class extends ti{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Et=class extends ti{constructor(e,t,i){super(new Float32Array(e),t,i)}},ap=new Ur,Ta=new $,qs=new $,ca=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):ap.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ta.subVectors(e,this.center);let t=Ta.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ta,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ta.copy(e.center).add(qs)),this.expandByPoint(Ta.copy(e.center).sub(qs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},np=0,li=new ut,Ys=new Ni,qr=new $,ai=new Ur,Ea=new Ur,bi=new $,un=new $,dn=new $,si=class Uc extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ud(t)?Nc:Dc)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ze().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,i,r){return li.makeTranslation(t,i,r),this.applyMatrix4(li),this}scale(t,i,r){return li.makeScale(t,i,r),this.applyMatrix4(li),this}lookAt(t){return Ys.lookAt(t),Ys.updateMatrix(),this.applyMatrix4(Ys.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Et(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ur);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];ai.setFromBufferAttribute(n),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ai.min),dn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(un),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ca);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let r=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let l=i[n];Ea.setFromBufferAttribute(l),this.morphTargetsRelative?(un.addVectors(ai.min,Ea.min),dn.addVectors(ai.max,Ea.max),ai.expandByPoint(un),ai.expandByPoint(dn)):(ai.expandByPoint(Ea.min),ai.expandByPoint(Ea.max))}ai.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)bi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(bi));if(i)for(let n=0,s=i.length;n<s;n++){let l=i[n],o=this.morphTargetsRelative;for(let h=0,c=l.count;h<c;h++)bi.fromBufferAttribute(l,h),o&&(qr.fromBufferAttribute(t,h),bi.add(qr)),a=Math.max(a,r.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new ti(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let l=[],o=[],h=new Uint8Array(r.count);for(let R=0;R<r.count;R++)l[R]=new $,o[R]=new $;let c=new $,d=new $,u=new $,p=new Ke,v=new Ke,_=new Ke,g=new $,f=new $;function b(R,F,A){h[R]=h[F]=h[A]=1,c.fromBufferAttribute(r,R),d.fromBufferAttribute(r,F),u.fromBufferAttribute(r,A),p.fromBufferAttribute(n,R),v.fromBufferAttribute(n,F),_.fromBufferAttribute(n,A),d.sub(c),u.sub(c),v.sub(p),_.sub(p);let N=1/(v.x*_.y-_.x*v.y);isFinite(N)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(N),f.copy(u).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(N),l[R].add(g),l[F].add(g),l[A].add(g),o[R].add(f),o[F].add(f),o[A].add(f))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let R=0,F=P.length;R<F;++R){let A=P[R],N=A.start,U=A.count;for(let E=N,I=Math.min(t.count,N+U);E<I;E+=3)b(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let y=new $,T=new $,w=new $,m=new $;function S(R){w.fromBufferAttribute(a,R),m.copy(w);let F=l[R];y.copy(F),y.sub(w.multiplyScalar(w.dot(F))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),T.crossVectors(m,F);let A=T.dot(o[R])<0?-1:1;s.setXYZW(R,y.x,y.y,y.z,A)}for(let R=0,F=r.count;R<F;++R)h[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ti(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,p=r.count;u<p;u++)r.setXYZ(u,0,0,0);let a=new $,n=new $,s=new $,l=new $,o=new $,h=new $,c=new $,d=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let v=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(i,v),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,g),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),l.fromBufferAttribute(r,v),o.fromBufferAttribute(r,_),h.fromBufferAttribute(r,g),l.add(c),o.add(c),h.add(c),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(_,o.x,o.y,o.z),r.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,p=i.count;u<p;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(u+0,c.x,c.y,c.z),r.setXYZ(u+1,c.x,c.y,c.z),r.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)bi.fromBufferAttribute(t,i),bi.normalize(),t.setXYZ(i,bi.x,bi.y,bi.z)}toNonIndexed(){function t(l,o){let h=l.array,c=l.itemSize,d=l.normalized,u=new h.constructor(o.length*c),p=0,v=0;for(let _=0,g=o.length;_<g;_++){l.isInterleavedBufferAttribute?p=o[_]*l.data.stride+l.offset:p=o[_]*c;for(let f=0;f<c;f++)u[v++]=h[p++]}return new ti(u,c,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Uc,r=this.index.array,a=this.attributes;for(let l in a){let o=a[l],h=t(o,r);i.setAttribute(l,h)}let n=this.morphAttributes;for(let l in n){let o=[],h=n[l];for(let c=0,d=h.length;c<d;c++){let u=h[c],p=t(u,r);o.push(p)}i.morphAttributes[l]=o}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let h=s[l];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let h in o)o[h]!==void 0&&(t[h]=o[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let o in r){let h=r[o];t.data.attributes[o]=h.toJSON(t.data)}let a={},n=!1;for(let o in this.morphAttributes){let h=this.morphAttributes[o],c=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];c.push(p.toJSON(t.data))}c.length>0&&(a[o]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let u=0,p=d.length;u<p;u++)c.push(d[u].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$s=new $,sp=new $,op=new ze,ur=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=$s.subVectors(i,t).cross(sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta($s),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||op.getNormalMatrix(e),r=this.coplanarPoint($s).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,Ia=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Ua(),this.name="",this.type="Material",this.blending=Pa,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let l=a[s];delete l.metadata,n.push(l)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ur().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=new $,Ks=new $,pn=new $,fn=new $,Ic=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ks.copy(e).add(t).multiplyScalar(.5),pn.copy(t).sub(e).normalize(),fn.copy(this.origin).sub(Ks);let a=e.distanceTo(t)*.5,n=-this.direction.dot(pn),s=fn.dot(this.direction),l=-fn.dot(pn),o=fn.lengthSq(),h=Math.abs(1-n*n),c,d,u,p;if(h>0)if(c=n*l-s,d=n*s-l,p=a*h,c>=0)if(d>=-p)if(d<=p){let v=1/h;c*=v,d*=v,u=c*(c+n*d+2*s)+d*(n*c+d+2*l)+o}else d=a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*l)+o;else d=-a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*l)+o;else d<=-p?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-l),a),u=-c*c+d*(d+2*l)+o):d<=p?(c=0,d=Math.min(Math.max(-a,-l),a),u=d*(d+2*l)+o):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-l),a),u=-c*c+d*(d+2*l)+o);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),u=-c*c+d*(d+2*l)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ks).addScaledVector(pn,d),u}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,l=i+n;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,l,o=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,r=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,r=(e.min.x-d.x)*o),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,l=s.x,o=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,u=e.z-n.z,p=t.x-n.x,v=t.y-n.y,_=t.z-n.z,g=i.x-n.x,f=i.y-n.y,b=i.z-n.z,P=Math.abs(l),y=Math.abs(o),T=Math.abs(h),w,m,S,R,F,A,N,U,E,I,D,O;if(P>=y&&P>=T?(S=l,A=c,E=p,O=g,l>=0?(w=o,m=h,R=d,F=u,N=v,U=_,I=f,D=b):(w=h,m=o,R=u,F=d,N=_,U=v,I=b,D=f)):y>=T?(S=o,A=d,E=v,O=f,o>=0?(w=h,m=l,R=u,F=c,N=_,U=p,I=b,D=g):(w=l,m=h,R=c,F=u,N=p,U=_,I=g,D=b)):(S=h,A=u,E=_,O=b,h>=0?(w=l,m=o,R=c,F=d,N=p,U=v,I=g,D=f):(w=o,m=l,R=d,F=c,N=v,U=p,I=f,D=g)),S===0)return null;let Y=w/S,V=m/S,q=1/S,se=R-Y*A,xe=F-V*A,Z=N-Y*E,te=U-V*E,ge=I-Y*O,Ae=D-V*O,Te=ge*te-Ae*Z,he=se*Ae-xe*ge,Ge=Z*xe-te*se;if(r){if(Te<0||he<0||Ge<0)return null}else if((Te<0||he<0||Ge<0)&&(Te>0||he>0||Ge>0))return null;let Ue=Te+he+Ge;if(Ue===0)return null;let Re=q*(Te*A+he*E+Ge*O);return(Ue>0?Re<0:Re>0)?null:this.at(Re/Ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hp=class extends Ia{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Na,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fh=new ut,Rr=new Ic,mn=new ca,mh=new $,gn=new $,vn=new $,_n=new $,gh=new $,vh=new $,_h=new $,Mn=new Ke,xn=new Ke,Sn=new Ke,Js=new yt,yn=new yt,Mh=new $,Tn=new $,Ot=class extends Ni{constructor(e=new si,t=new hp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(n&&l){yn.setScalar(0);for(let o=0,h=n.length;o<h;o++){let c=l[o];c!==0&&(Js.fromBufferAttribute(n[o],t),s?yn.addScaledVector(Js,c):yn.addScaledVector(Js.sub(i),c))}i.add(yn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mn.copy(i.boundingSphere),mn.applyMatrix4(a),Rr.copy(e.ray).recast(e.near),!(mn.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(mn,mh)===null||Rr.origin.distanceToSquared(mh)>(e.far-e.near)**2))&&(fh.copy(a).invert(),Rr.copy(e.ray).applyMatrix4(fh),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,l=a.attributes.position,o=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=n[_.materialIndex],f=Math.max(_.start,u.start),b=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let P=f,y=b;P<y;P+=3){let T=s.getX(P),w=s.getX(P+1),m=s.getX(P+2);r=En(this,g,e,i,o,h,c,T,w,m),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(s.count,u.start+u.count);for(let _=p,g=v;_<g;_+=3){let f=s.getX(_),b=s.getX(_+1),P=s.getX(_+2);r=En(this,n,e,i,o,h,c,f,b,P),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(n))for(let p=0,v=d.length;p<v;p++){let _=d[p],g=n[_.materialIndex],f=Math.max(_.start,u.start),b=Math.min(l.count,Math.min(_.start+_.count,u.start+u.count));for(let P=f,y=b;P<y;P+=3){let T=P,w=P+1,m=P+2;r=En(this,g,e,i,o,h,c,T,w,m),r&&(r.faceIndex=Math.floor(P/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let p=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let _=p,g=v;_<g;_+=3){let f=_,b=_+1,P=_+2;r=En(this,n,e,i,o,h,c,f,b,P),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function cp(e,t,i,r,a,n,s,l){let o;if(t.side===qt?o=r.intersectTriangle(s,n,a,!0,l):o=r.intersectTriangle(a,n,s,t.side===Pr,l),o===null)return null;Tn.copy(l),Tn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Tn);return h<i.near||h>i.far?null:{distance:h,point:Tn.clone(),object:e}}function En(e,t,i,r,a,n,s,l,o,h){e.getVertexAttribute("position",l,gn),e.getVertexAttribute("position",o,vn),e.getVertexAttribute("position",h,_n);let c=cp(e,t,i,r,gn,vn,_n,Mh);if(c){let d=new $;ph.getBarycoord(Mh,gn,vn,_n,d),a&&(e.getVertexAttribute("uv",l,Mn),e.getVertexAttribute("uv",o,xn),e.getVertexAttribute("uv",h,Sn),c.uv=new Ke().addScaledVector(Mn,d.x).addScaledVector(xn,d.y).addScaledVector(Sn,d.z)),n&&(e.getVertexAttribute("uv1",l,Mn),e.getVertexAttribute("uv1",o,xn),e.getVertexAttribute("uv1",h,Sn),c.uv1=new Ke().addScaledVector(Mn,d.x).addScaledVector(xn,d.y).addScaledVector(Sn,d.z)),s&&(e.getVertexAttribute("normal",l,gh),e.getVertexAttribute("normal",o,vh),e.getVertexAttribute("normal",h,_h),c.normal=new $().addScaledVector(gh,d.x).addScaledVector(vh,d.y).addScaledVector(_h,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let u={a:l,b:o,c:h,normal:new $,materialIndex:0};ph.getNormal(gn,vn,_n,u.normal),c.face=u,c.barycoord=d}return c}var Oc=class extends Si{constructor(e=null,t=1,i=1,r,a,n,s,l,o=St,h=St,c,d){super(null,n,s,l,o,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xh=class extends ti{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new ut,Sh=new ut,bn=[],yh=new Ur,up=new ut,ba=new Ot,wa=new ca,Fc=class extends Ot{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,up)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ur),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),yh.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(yh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ca),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Yr),wa.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(i),e.ray.intersectsSphere(wa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,Yr),Sh.multiplyMatrices(i,Yr),ba.matrixWorld=Sh,ba.raycast(e,bn);for(let n=0,s=bn.length;n<s;n++){let l=bn[n];l.instanceId=a,l.object=this,t.push(l)}bn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Oc(new Float32Array(r*this.count),r,this.count,Yo,ui));let a=this.morphTexture.source.data.data,n=0;for(let o=0;o<i.length;o++)n+=i[o];let s=this.geometry.morphTargetsRelative?1:1-n,l=r*e;return a[l]=s,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new ca,dp=new Ke(.5,.5),wn=new $,Kn=class{constructor(e=new ur,t=new ur,i=new ur,r=new ur,a=new ur,n=new ur){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=xi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],l=a[2],o=a[3],h=a[4],c=a[5],d=a[6],u=a[7],p=a[8],v=a[9],_=a[10],g=a[11],f=a[12],b=a[13],P=a[14],y=a[15];if(r[0].setComponents(o-n,u-h,g-p,y-f).normalize(),r[1].setComponents(o+n,u+h,g+p,y+f).normalize(),r[2].setComponents(o+s,u+c,g+v,y+b).normalize(),r[3].setComponents(o-s,u-c,g-v,y-b).normalize(),i)r[4].setComponents(l,d,_,P).normalize(),r[5].setComponents(o-l,u-d,g-_,y-P).normalize();else if(r[4].setComponents(o-l,u-d,g-_,y-P).normalize(),t===xi)r[5].setComponents(o+l,u+d,g+_,y+P).normalize();else if(t===Yn)r[5].setComponents(l,d,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(e){Cr.center.set(0,0,0);let t=dp.distanceTo(e.center);return Cr.radius=.7071067811865476+t,Cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wn.x=r.normal.x>0?e.max.x:e.min.x,wn.y=r.normal.y>0?e.max.y:e.min.y,wn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new ut,pp=class Bc{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Kn),r[a].setFromProjectionMatrix(Th,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Kn),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Bc().copy(this)}},fp=class extends Ia{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Eh=new ut,Vo=new Ic,An=new ca,Rn=new $,kc=class extends Ni{constructor(e=new si,t=new fp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),An.copy(i.boundingSphere),An.applyMatrix4(r),An.radius+=a,e.ray.intersectsSphere(An)===!1)return;Eh.copy(r).invert(),Vo.copy(e.ray).applyMatrix4(Eh);let s=a/r.getMaxScaleOnAxis(),l=s*s,o=i.index,h=i.attributes.position;if(o!==null){let c=Math.max(0,n.start),d=Math.min(o.count,n.start+n.count);for(let u=c,p=d;u<p;u++){let v=o.getX(u);Rn.fromBufferAttribute(h,v),bh(Rn,v,l,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let u=c,p=d;u<p;u++)Rn.fromBufferAttribute(h,u),bh(Rn,u,l,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}};function bh(e,t,i,r,a,n,s){let l=Vo.distanceSqToPoint(e);if(l<i){let o=new $;Vo.closestPointToPoint(e,o),o.applyMatrix4(r);let h=a.ray.origin.distanceTo(o);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}var zc=class extends Si{constructor(e=[],t=pr,i,r,a,n,s,l,o,h){super(e,t,i,r,a,n,s,l,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},la=class extends Si{constructor(e,t,i=Li,r,a,n,s=St,l=St,o,h=Ki,c=1){if(h!==Ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,l,h,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new el(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Gc=class extends la{constructor(e,t=Li,i=pr,r,a,n=St,s=St,l,o=Ki){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,l,o),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hc=class extends Si{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},il=class Vc extends si{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let l=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let o=[],h=[],c=[],d=[],u=0,p=0;v("z","y","x",-1,-1,r,i,t,s,n,0),v("z","y","x",1,-1,r,i,-t,s,n,1),v("x","z","y",1,1,t,r,i,a,s,2),v("x","z","y",1,-1,t,r,-i,a,s,3),v("x","y","z",1,-1,t,i,r,a,n,4),v("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(o),this.setAttribute("position",new Et(h,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(d,2));function v(_,g,f,b,P,y,T,w,m,S,R){let F=y/m,A=T/S,N=y/2,U=T/2,E=w/2,I=m+1,D=S+1,O=0,Y=0,V=new $;for(let q=0;q<D;q++){let se=q*A-U;for(let xe=0;xe<I;xe++){let Z=xe*F-N;V[_]=Z*b,V[g]=se*P,V[f]=E,h.push(V.x,V.y,V.z),V[_]=0,V[g]=0,V[f]=w>0?1:-1,c.push(V.x,V.y,V.z),d.push(xe/m),d.push(1-q/S),O+=1}}for(let q=0;q<S;q++)for(let se=0;se<m;se++){let xe=u+se+I*q,Z=u+se+I*(q+1),te=u+(se+1)+I*(q+1),ge=u+(se+1)+I*q;o.push(xe,Z,ge),o.push(Z,te,ge),Y+=6}l.addGroup(p,Y,R),p+=Y,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},rl=class Wc extends si{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:l,thetaLength:o};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],u=[],p=[],v=0,_=[],g=r/2,f=0;b(),s===!1&&(t>0&&P(!0),i>0&&P(!1)),this.setIndex(c),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(p,2));function b(){let y=new $,T=new $,w=0,m=(i-t)/r;for(let S=0;S<=n;S++){let R=[],F=S/n,A=F*(i-t)+t;for(let N=0;N<=a;N++){let U=N/a,E=U*o+l,I=Math.sin(E),D=Math.cos(E);T.x=A*I,T.y=-F*r+g,T.z=A*D,d.push(T.x,T.y,T.z),y.set(I,m,D).normalize(),u.push(y.x,y.y,y.z),p.push(U,1-F),R.push(v++)}_.push(R)}for(let S=0;S<a;S++)for(let R=0;R<n;R++){let F=_[R][S],A=_[R+1][S],N=_[R+1][S+1],U=_[R][S+1];(t>0||R!==0)&&(c.push(F,A,U),w+=3),(i>0||R!==n-1)&&(c.push(A,N,U),w+=3)}h.addGroup(f,w,0),f+=w}function P(y){let T=v,w=new Ke,m=new $,S=0,R=y===!0?t:i,F=y===!0?1:-1;for(let N=1;N<=a;N++)d.push(0,g*F,0),u.push(0,F,0),p.push(.5,.5),v++;let A=v;for(let N=0;N<=a;N++){let U=N/a*o+l,E=Math.cos(U),I=Math.sin(U);m.x=R*I,m.y=g*F,m.z=R*E,d.push(m.x,m.y,m.z),u.push(0,F,0),w.x=E*.5+.5,w.y=I*.5*F+.5,p.push(w.x,w.y),v++}for(let N=0;N<a;N++){let U=T+N,E=A+N;y===!0?c.push(E,E+1,U):c.push(E+1,E,U),S+=3}h.addGroup(f,S,y===!0?1:2),f+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class Xc extends si{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,l=Math.floor(r),o=Math.floor(a),h=l+1,c=o+1,d=t/l,u=i/o,p=[],v=[],_=[],g=[];for(let f=0;f<c;f++){let b=f*u-s;for(let P=0;P<h;P++){let y=P*d-n;v.push(y,-b,0),_.push(0,0,1),g.push(P/l),g.push(1-f/o)}}for(let f=0;f<o;f++)for(let b=0;b<l;b++){let P=b+h*f,y=b+h*(f+1),T=b+1+h*(f+1),w=b+1+h*f;p.push(P,y,w),p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Et(v,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xc(t.width,t.height,t.widthSegments,t.heightSegments)}},Zn=class jc extends si{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:l},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let o=Math.min(s+l,Math.PI),h=0,c=[],d=new $,u=new $,p=[],v=[],_=[],g=[];for(let f=0;f<=r;f++){let b=[],P=f/r,y=s+P*l,T=t*Math.cos(y),w=Math.sqrt(t*t-T*T),m=0;f===0&&s===0?m=.5/i:f===r&&o===Math.PI&&(m=-.5/i);for(let S=0;S<=i;S++){let R=S/i,F=a+R*n;d.x=-w*Math.cos(F),d.y=T,d.z=w*Math.sin(F),v.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(R+m,1-P),b.push(h++)}c.push(b)}for(let f=0;f<r;f++)for(let b=0;b<i;b++){let P=c[f][b+1],y=c[f][b],T=c[f+1][b],w=c[f+1][b+1];(f!==0||s>0)&&p.push(P,y,w),(f!==r-1||o<Math.PI)&&p.push(y,T,w)}this.setIndex(p),this.setAttribute("position",new Et(v,3)),this.setAttribute("normal",new Et(_,3)),this.setAttribute("uv",new Et(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ha(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(wh(a))a.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(wh(a[0])){let n=[];for(let s=0,l=a.length;s<l;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Jt(e){let t={};for(let i=0;i<e.length;i++){let r=ha(e[i]);for(let a in r)t[a]=r[a]}return t}function wh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function qc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}var gp={clone:ha,merge:Jt},vp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends Ia{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ne().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new $().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Mp=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xp=class extends Ia{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sp=class extends Ia{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $r(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Cn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Oa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yp=class extends Oa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],l=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Kl:a=e,s=2*t-i;break;case Jl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kl:n=e,l=2*i-t;break;case Jl:n=1,l=i+r[1]-r[0];break;default:n=e-1,l=t}let o=(i-t)*.5,h=this.valueSize;this._weightPrev=o/(t-s),this._weightNext=o/(l-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(r-t),v=p*p,_=v*p,g=-d*_+2*d*v-d*p,f=(1+d)*_+(-1.5-2*d)*v+(-.5+d)*p+1,b=(-1-u)*_+(1.5+u)*v+.5*p,P=u*_-u*v;for(let y=0;y!==s;++y)a[y]=g*n[h+y]+f*n[o+y]+b*n[l+y]+P*n[c+y];return a}},Tp=class extends Oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[o+d]*c+n[l+d]*h;return a}},Ep=class extends Oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bp=class extends Oa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let p=(i-t)/(r-t),v=1-p;for(let _=0;_!==s;++_)a[_]=n[o+_]*v+n[l+_]*p;return a}let d=s*2,u=e-1;for(let p=0;p!==s;++p){let v=n[o+p],_=n[l+p],g=u*d+p*2,f=c[g],b=c[g+1],P=e*d+p*2,y=h[P],T=h[P+1],w=Ap(i,t,f,y,r);a[p]=Yc(w,v,b,T,_)}return a}};function Yc(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function wp(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Ap(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let l=Yc(n,t,i,r,a)-e;if(Math.abs(l)<1e-10)break;let o=wp(n,t,i,r,a);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}var Ui=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$r(t,this.TimeBufferType),this.values=$r(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$r(e.times,Array),values:$r(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Cn(e.settings)&&(i.settings={inTangents:$r(e.settings.inTangents,Array),outTangents:$r(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jn:t=this.InterpolantFactoryMethodDiscrete;break;case zo:t=this.InterpolantFactoryMethodLinear;break;case ws:t=this.InterpolantFactoryMethodSmooth;break;case Yl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ke("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jn;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return ws;case this.InterpolantFactoryMethodBezier:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Cn(this.settings)&&(Ah(this.settings.inTangents,e),Ah(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Cn(this.settings)&&(Rh(this.settings.inTangents,e),Rh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(n!==null&&n>l){Be("KeyframeTrack: Out of order keys.",this,s,l,n),e=!1;break}n=l}if(r!==void 0&&Od(r))for(let s=0,l=r.length;s!==l;++s){let o=r[s];if(isNaN(o)){Be("KeyframeTrack: Value is not a valid number.",this,s,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ws,a=e.length-1,n=1;for(let s=1;s<a;++s){let l=!1,o=e[s],h=e[s+1];if(o!==h&&(s!==1||o!==e[0]))if(r)l=!0;else{let c=s*i,d=c-i,u=c+i;for(let p=0;p!==i;++p){let v=t[c+p];if(v!==t[d+p]||v!==t[u+p]){l=!0;break}}}if(l){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let u=0;u!==i;++u)t[d+u]=t[c+u]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,l=n*i,o=0;o!==i;++o)t[l+o]=t[s+o];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Cn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ah(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Rh(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=zo;var Fa=class extends Ui{constructor(e,t,i){super(e,t,i)}};Fa.prototype.ValueTypeName="bool";Fa.prototype.ValueBufferType=Array;Fa.prototype.DefaultInterpolation=jn;Fa.prototype.InterpolantFactoryMethodLinear=void 0;Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Rp=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}};Rp.prototype.ValueTypeName="color";var Cp=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}};Cp.prototype.ValueTypeName="number";var Pp=class extends Oa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=(i-t)/(r-t),o=e*s;for(let h=o+s;o!==h;o+=4)ii.slerpFlat(a,0,n,o-s,n,o,l);return a}},$c=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Pp(this.times,this.values,this.getValueSize(),e)}};$c.prototype.ValueTypeName="quaternion";$c.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends Ui{constructor(e,t,i){super(e,t,i)}};Ba.prototype.ValueTypeName="string";Ba.prototype.ValueBufferType=Array;Ba.prototype.DefaultInterpolation=jn;Ba.prototype.InterpolantFactoryMethodLinear=void 0;Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Lp=class extends Ui{constructor(e,t,i,r){super(e,t,i,r)}};Lp.prototype.ValueTypeName="vector";var Dp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,c){return o.push(h,c),this},this.removeHandler=function(h){let c=o.indexOf(h);return c!==-1&&o.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=o.length;c<d;c+=2){let u=o[c],p=o[c+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Dp,Up=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Up.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pn=new $,Ln=new ii,wi=new $,Kc=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pn,Ln,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pn,Ln,wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Pn,Ln,wi),wi.x===1&&wi.y===1&&wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pn,Ln,wi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cr=new $,Ch=new Ke,Ph=new Ke,ni=class extends Kc{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,Ch,Ph),t.subVectors(Ph,Ch)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,o=n.fullHeight;a+=n.offsetX*r/l,t-=n.offsetY*i/o,r*=n.width/l,i*=n.height/o}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ip=class extends Kc{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,n=a+o*this.view.width,s-=h*this.view.offsetY,l=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kr=-90,Jr=1,al=class extends Ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ni(Kr,Jr,e,t);r.layers=this.layers,this.add(r);let a=new ni(Kr,Jr,e,t);a.layers=this.layers,this.add(a);let n=new ni(Kr,Jr,e,t);n.layers=this.layers,this.add(n);let s=new ni(Kr,Jr,e,t);s.layers=this.layers,this.add(s);let l=new ni(Kr,Jr,e,t);l.layers=this.layers,this.add(l);let o=new ni(Kr,Jr,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,l]=t;for(let o of t)this.remove(o);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,l,o,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Op=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},nl="\\[\\]\\.:\\/",Fp=new RegExp("["+nl+"]","g"),sl="[^"+nl+"]",Bp="[^"+nl.replace("\\.","")+"]",kp=/((?:WC+[\/:])*)/.source.replace("WC",sl),zp=/(WCOD+)?/.source.replace("WCOD",Bp),Gp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Vp=new RegExp("^"+kp+zp+Gp+Hp+"$"),Wp=["material","materials","bones","map"],Dn=["__proto__","constructor","prototype"],Xp=class{constructor(e,t,i){let r=i||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},xt=class ea{constructor(t,i,r){this.path=i,this.parsedPath=r||ea.parseTrackName(i),this.node=ea.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new ea.Composite(t,i,r):new ea(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(t){let i=Vp.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Wp.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===i||l.uuid===i)return l;let o=r(l.children);if(o)return o}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=ea.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Dn.includes(r)||Dn.includes(i.objectIndex)||Dn.includes(a)||Dn.includes(n)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;Be("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Xp;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var __=new Float32Array(1),jp=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};jp.prototype.isMatrix2=!0;function Lh(e,t,i,r){let a=qp(r);switch(i){case mc:return e*t;case Yo:return e*t/a.components*a.byteLength;case $o:return e*t/a.components*a.byteLength;case Dr:return e*t*2/a.components*a.byteLength;case Ko:return e*t*2/a.components*a.byteLength;case gc:return e*t*3/a.components*a.byteLength;case Ci:return e*t*4/a.components*a.byteLength;case Jo:return e*t*4/a.components*a.byteLength;case Bn:case kn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case zn:case Gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case co:case po:return Math.max(e,16)*Math.max(t,8)/4;case ho:case uo:return Math.max(e,8)*Math.max(t,8)/2;case fo:case mo:case vo:case _o:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case go:case Wn:case Mo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Co:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case No:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Uo:case Io:case Oo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fo:case Bo:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Xn:case ko:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function qp(e){switch(e){case ci:case uc:return{byteLength:1,components:1};case Da:case dc:case Di:return{byteLength:2,components:1};case jo:case qo:return{byteLength:2,components:4};case Li:case Xo:case ui:return{byteLength:4,components:1};case pc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jc(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Yp(e){let t=new WeakMap;function i(o,h){let c=o.array,d=o.usage,u=c.byteLength,p=e.createBuffer();e.bindBuffer(h,p),e.bufferData(h,c,d),o.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,h,c){let d=h.array,u=h.updateRanges;if(e.bindBuffer(c,o),u.length===0)e.bufferSubData(c,0,d);else{u.sort(a);let p=0;for(let v=1;v<u.length;v++){let _=u[p],g=u[v];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,_=u.length;v<_;v++){let g=u[v];e.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(o,h){return o.start-h.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(e.deleteBuffer(h.buffer),t.delete(o))}function l(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,h),c.version=o.version}}return{get:n,remove:s,update:l}}var $p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,cf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Mf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,xf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Nf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,If=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Gf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,qf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Yf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,$f=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Zf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,um=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Mm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Um=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,km=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ig=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ug=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,fg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,xg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ag=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:$p,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:Zp,alphatest_fragment:Qp,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:hf,bumpmap_pars_fragment:cf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:pf,clipping_planes_vertex:ff,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:_f,common:Mf,defaultnormal_vertex:xf,displacementmap_pars_vertex:Sf,displacementmap_vertex:yf,emissivemap_fragment:Tf,emissivemap_pars_fragment:Ef,colorspace_fragment:bf,colorspace_pars_fragment:wf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Gf,envmap_vertex:Lf,fog_vertex:Df,fog_pars_vertex:Nf,fog_fragment:Uf,fog_pars_fragment:If,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Ff,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:kf,lights_pars_begin:zf,lights_toon_fragment:Hf,lights_toon_pars_fragment:Vf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:jf,lights_physical_pars_fragment:qf,lights_fragment_begin:Yf,lights_fragment_maps:$f,lights_fragment_end:Kf,lightprobes_pars_fragment:Jf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:im,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:nm,metalnessmap_fragment:sm,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:hm,morphnormal_vertex:cm,morphtarget_pars_vertex:um,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:fm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:Mm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:Sm,iridescence_pars_fragment:ym,opaque_fragment:Tm,packing:Em,premultiplied_alpha_fragment:bm,project_vertex:wm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Lm,shadowmap_pars_vertex:Dm,shadowmap_vertex:Nm,shadowmask_pars_fragment:Um,skinbase_vertex:Im,skinning_pars_vertex:Om,skinning_vertex:Fm,skinnormal_vertex:Bm,specularmap_fragment:km,specularmap_pars_fragment:zm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Hm,transmission_fragment:Vm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:jm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:$m,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:Zm,cube_vert:Qm,cube_frag:eg,depth_vert:tg,depth_frag:ig,distance_vert:rg,distance_frag:ag,equirect_vert:ng,equirect_frag:sg,linedashed_vert:og,linedashed_frag:lg,meshbasic_vert:hg,meshbasic_frag:cg,meshlambert_vert:ug,meshlambert_frag:dg,meshmatcap_vert:pg,meshmatcap_frag:fg,meshnormal_vert:mg,meshnormal_frag:gg,meshphong_vert:vg,meshphong_frag:_g,meshphysical_vert:Mg,meshphysical_frag:xg,meshtoon_vert:Sg,meshtoon_frag:yg,points_vert:Tg,points_frag:Eg,shadow_vert:bg,shadow_frag:wg,sprite_vert:Ag,sprite_frag:Rg},ol=class extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new il(5,5,5),a=new Ft({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ia});a.uniforms.tEquirect.value=t;let n=new Ot(r,a),s=t.minFilter;return t.minFilter===aa&&(t.minFilter=ei),new al(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Zc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new al(1,10,null),this._boxMesh=new Ot(new il(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===pr||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jn(e,t,i){return new ol(e,{minFilter:aa,generateMipmaps:t,type:Di,colorSpace:sa,depthBuffer:i})}function da(e,t,i){return new Ft({name:e,uniforms:t,vertexShader:Xe.cube_vert,fragmentShader:i,side:qt,blending:ia,depthTest:!1,depthWrite:!1})}function Dh(e){return da(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Nh(e){return da(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Cg=256,Uh=256,Pg=512,Lg=class{constructor(e){this._cubeMapGenerator=new Zc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(Ho(6/a),16),Cg),s=Math.min(2*n,Uh),l=2/s,o=2/n,h=Math.max(Math.sqrt(Math.max(a*a-o*o/3-l*l/6,0)),.25*o);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Jn(n,!1,!1),i.texture.minFilter=ei);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Dg());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===pr||e.mapping===Lr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ho(i),Uh),Pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jn(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Dg(){return da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var me={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Ri={basic:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Jt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Jt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Jt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Jt([me.points,me.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Jt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Jt([me.common,me.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Jt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Jt([me.sprite,me.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Jt([me.common,me.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Jt([me.lights,me.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Ri.physical={uniforms:Jt([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Nn={r:0,b:0,g:0},Ng=new ut,Qc=new ze;Qc.set(-1,0,0,0,1,0,0,0,1);function Ug(e,t,i,r,a,n){let s=new Ne(0),l=a===!0?0:1,o,h,c=null,d=0,u=null,p=new WeakMap,v=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let m=w.mapping;(m===pr||m===Lr||m===On||m===Fn)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(T):w=t.get(w)}return w}function g(T){let w=T.background,m=p.get(T);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(T,m));let S=T.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==S){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new Lg(e)),m.renderTarget=v.fromTexture(w,S,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function f(T){let w=!1,m=_(T);m===null?P(s,l):m&&m.isColor&&(P(m,1),w=!0);let S=e.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,n):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(T,w){let m=_(w);m&&m.isCubeTexture?(h===void 0&&(h=new Ot(new il(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:ha(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Qc),h.material.toneMapped=$e.getTransfer(m.colorSpace)!==it,(c!==m||d!==m.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(o===void 0&&(o=new Ot(new ua(2,2),new Ft({name:"BackgroundMaterial",uniforms:ha(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(o)),o.material.uniforms.t2D.value=m,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=$e.getTransfer(m.colorSpace)!==it,m.matrixAutoUpdate===!0&&m.updateMatrix(),o.material.uniforms.uvTransform.value.copy(m.matrix),(c!==m||d!==m.version||u!==e.toneMapping)&&(o.material.needsUpdate=!0,c=m,d=m.version,u=e.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null))}function P(T,w){T.getRGB(Nn,qc(e)),i.buffers.color.setClear(Nn.r,Nn.g,Nn.b,w,n)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return s},setClearColor:function(T,w=1){s.set(T),l=w,P(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,P(s,l)},render:f,addToRenderList:b,dispose:y}}function Ig(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function l(A,N,U,E,I){let D=!1,O=d(A,E,U,N);n!==O&&(n=O,h(n.object)),D=p(A,E,U,I),D&&v(A,E,U,I),I!==null&&t.update(I,e.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,y(A,N,U,E),I!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function o(){return e.createVertexArray()}function h(A){return e.bindVertexArray(A)}function c(A){return e.deleteVertexArray(A)}function d(A,N,U,E){let I=E.wireframe===!0,D=r[N.id];D===void 0&&(D={},r[N.id]=D);let O=A.isInstancedMesh===!0?A.id:0,Y=D[O];Y===void 0&&(Y={},D[O]=Y);let V=Y[U.id];V===void 0&&(V={},Y[U.id]=V);let q=V[I];return q===void 0&&(q=u(o()),V[I]=q),q}function u(A){let N=[],U=[],E=[];for(let I=0;I<i;I++)N[I]=0,U[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:E,object:A,attributes:{},index:null}}function p(A,N,U,E){let I=n.attributes,D=N.attributes,O=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let q=I[V],se=D[V];if(se===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(se=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(se=A.instanceColor)),q===void 0||q.attribute!==se||se&&q.data!==se.data)return!0;O++}return n.attributesNum!==O||n.index!==E}function v(A,N,U,E){let I={},D=N.attributes,O=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let q=D[V];q===void 0&&(V==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),V==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let se={};se.attribute=q,q&&q.data&&(se.data=q.data),I[V]=se,O++}n.attributes=I,n.attributesNum=O,n.index=E}function _(){let A=n.newAttributes;for(let N=0,U=A.length;N<U;N++)A[N]=0}function g(A){f(A,0)}function f(A,N){let U=n.newAttributes,E=n.enabledAttributes,I=n.attributeDivisors;U[A]=1,E[A]===0&&(e.enableVertexAttribArray(A),E[A]=1),I[A]!==N&&(e.vertexAttribDivisor(A,N),I[A]=N)}function b(){let A=n.newAttributes,N=n.enabledAttributes;for(let U=0,E=N.length;U<E;U++)N[U]!==A[U]&&(e.disableVertexAttribArray(U),N[U]=0)}function P(A,N,U,E,I,D,O){O===!0?e.vertexAttribIPointer(A,N,U,I,D):e.vertexAttribPointer(A,N,U,E,I,D)}function y(A,N,U,E){_();let I=E.attributes,D=U.getAttributes(),O=N.defaultAttributeValues;for(let Y in D){let V=D[Y];if(V.location>=0){let q=I[Y];if(q===void 0&&(Y==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),Y==="instanceColor"&&A.instanceColor&&(q=A.instanceColor)),q!==void 0){let se=q.normalized,xe=q.itemSize,Z=t.get(q);if(Z===void 0)continue;let te=Z.buffer,ge=Z.type,Ae=Z.bytesPerElement,Te=ge===e.INT||ge===e.UNSIGNED_INT||q.gpuType===Xo;if(q.isInterleavedBufferAttribute){let he=q.data,Ge=he.isInterleavedBuffer===!0?he.stride:he.itemSize,Ue=q.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Re=0;Re<V.locationSize;Re++)f(V.location+Re,he.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Re=0;Re<V.locationSize;Re++)g(V.location+Re);e.bindBuffer(e.ARRAY_BUFFER,te);for(let Re=0;Re<V.locationSize;Re++)P(V.location+Re,xe/V.locationSize,ge,se,Ge*Ae,(Ue+xe/V.locationSize*Re)*Ae,Te)}else{if(q.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)f(V.location+he,q.meshPerAttribute);A.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let he=0;he<V.locationSize;he++)g(V.location+he);e.bindBuffer(e.ARRAY_BUFFER,te);for(let he=0;he<V.locationSize;he++)P(V.location+he,xe/V.locationSize,ge,se,xe*Ae,xe/V.locationSize*he*Ae,Te)}}else if(O!==void 0){let se=O[Y];if(se!==void 0)switch(se.length){case 2:e.vertexAttrib2fv(V.location,se);break;case 3:e.vertexAttrib3fv(V.location,se);break;case 4:e.vertexAttrib4fv(V.location,se);break;default:e.vertexAttrib1fv(V.location,se)}}}}b()}function T(){R();for(let A in r){let N=r[A];for(let U in N){let E=N[U];for(let I in E){let D=E[I];for(let O in D)c(D[O].object),delete D[O];delete E[I]}}delete r[A]}}function w(A){if(r[A.id]===void 0)return;let N=r[A.id];for(let U in N){let E=N[U];for(let I in E){let D=E[I];for(let O in D)c(D[O].object),delete D[O];delete E[I]}}delete r[A.id]}function m(A){for(let N in r){let U=r[N];for(let E in U){let I=U[E];if(I[A.id]===void 0)continue;let D=I[A.id];for(let O in D)c(D[O].object),delete D[O];delete I[A.id]}}}function S(A){for(let N in r){let U=r[N],E=A.isInstancedMesh===!0?A.id:0,I=U[E];if(I!==void 0){for(let D in I){let O=I[D];for(let Y in O)c(O[Y].object),delete O[Y];delete I[D]}delete U[E],Object.keys(U).length===0&&delete r[N]}}}function R(){F(),s=!0,n!==a&&(n=a,h(n.object))}function F(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:R,resetDefaultState:F,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Og(e,t,i){let r;function a(o){r=o}function n(o,h){e.drawArrays(r,o,h),i.update(h,r,1)}function s(o,h,c){c!==0&&(e.drawArraysInstanced(r,o,h,c),i.update(h,r,c))}function l(o,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,o,0,h,0,c);let d=0;for(let u=0;u<c;u++)d+=h[u];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function Fg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(m){return!(m!==Ci&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(m){let S=m===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==ci&&m!==ui&&!S&&r.convert(m)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function o(m){if(m==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=o(h);c!==h&&(ke("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),P=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:y,maxSamples:T,samples:w}}function Bg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new ur,l=new ze,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||r!==0||a;return a=u,r=d.length,p},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,u){i=c(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!a||v===null||v.length===0||n&&!g)n?c(null):h();else{let b=n?0:r,P=b*4,y=f.clippingState||null;o.value=y,y=c(v,u,P,p);for(let T=0;T!==P;++T)y[T]=i[T];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function h(){o.value!==i&&(o.value=i,o.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,u,p,v){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=o.value,v!==!0||g===null){let f=p+_*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let P=0,y=p;P!==_;++P,y+=4)s.copy(d[P]).applyMatrix4(b,l),s.normal.toArray(g,y),g[y+3]=s.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Ih=256,kg=3,zg=20,eu=256,tu=16,Gg=3,Hg=new $,Vg=new Ne,Oh=class iu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:l=Hg}=n,o=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,p=o.autoClearDepth,v=o.autoClearStencil,_=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,_===null&&(t.background=o.getClearColor(Vg));let g=new al(r,a,c);return g.position.copy(l),g.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=p,o.autoClearStencil=v,t.background=_,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Ih,Ho(t))}_fromTexture(t,i){t.mapping===pr||t.mapping===Lr?this._setSize(t.image.length===0?Ih:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Jn(t,!1,!1),r=Math.log2(t)-kg;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Jn(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=Xg());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/tu);for(let s=0;s<=r;s++){let l=iu.lodToRoughness(s,r);if(s>r-Gg)n.roughness.value=l,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=l>0?Math.log2(i)+.5*Math.log2(6/(eu*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=jg());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function Wg(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${eu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Xg(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:tu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function jg(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function qg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,p=!1){return u==null?null:p?s(u):n(u)}function n(u){if(u&&u.isTexture){let p=u.mapping;if(p===On||p===Fn)if(t.has(u)){let v=t.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new ol(v.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",h),l(_.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===On||p===Fn,_=p===pr||p===Lr;if(v||_){let g=i.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new Oh(e)),g=v?r.fromEquirectangular(u,g):r.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return v&&b&&b.height>0||_&&b&&o(b)?(r===null&&(r=new Oh(e)),g=v?r.fromEquirectangular(u):r.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,i.set(u,g),u.addEventListener("dispose",c),g.texture):null}}}return u}function l(u,p){return p===On?u.mapping=pr:p===Fn&&(u.mapping=Lr),u}function o(u){let p=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&p++;return p===v}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function c(u){let p=u.target;p.removeEventListener("dispose",c);let v=i.get(p);v!==void 0&&(i.delete(p),v.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Yg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&qi("WebGLRenderer: "+r+" extension not supported."),a}}}function $g(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(v=>delete a[v]);function l(v){o(v.target)}function o(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete a[v.id],s.unregister(v);let _=n.get(v);_&&(t.remove(_),n.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,i.memory.geometries--}function h(v,_){return a[_.id]!==void 0||(_.addEventListener("dispose",l),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function c(v){let _=v.attributes;for(let g in _)t.update(_[g],e.ARRAY_BUFFER)}function d(v){let _=v.index,g=v.attributes.position,f=0;if(g===void 0)return;let b=_!==null?_.count:g.count-1,P=g.count>=65535?Nc:Dc,y=new P(Math.ceil(b/3)*6,1),T=y.array;if(_!==null){let m=_.array;f=_.version;for(let S=0,R=0;S<b;S+=3){let F=m[S+0],A=m[S+1],N=m[S+2];T[R++]=F,T[R++]=A,T[R++]=A,T[R++]=N,T[R++]=N,T[R++]=F}}else{f=g.version;for(let m=0,S=0;m<b;m+=3){let R=m+0,F=m+1,A=m+2;T[S++]=R,T[S++]=F,T[S++]=F,T[S++]=A,T[S++]=A,T[S++]=R}}y.version=f;let w=n.get(v);w&&t.remove(w),n.set(v,y)}function u(v){let _=n.get(v);if(_){let g=v.index;g!==null&&_.version<g.version&&d(v)}else d(v);return n.get(v)}function p(){for(let v in a){let _=a[v].deref();_!==void 0&&o(_)}}return{get:h,update:c,getWireframeAttribute:u,dispose:p}}function Kg(e,t,i){let r;function a(d){r=d}let n,s;function l(d){n=d.type,s=d.bytesPerElement}function o(d,u){e.drawElements(r,u,n,d*s),i.update(u,r,1)}function h(d,u,p){p!==0&&(e.drawElementsInstanced(r,u,n,d*s,p),i.update(u,r,p))}function c(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,u,0,n,d,0,p);let v=0;for(let _=0;_<p;_++)v+=u[_];i.update(v,r,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function Jg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,l){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=l*(n/3);break;case e.LINES:i.lines+=l*(n/2);break;case e.LINE_STRIP:i.lines+=l*(n-1);break;case e.LINE_LOOP:i.lines+=l*n;break;case e.POINTS:i.points+=l*n;break;default:Be("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Zg(e,t,i){let r=new WeakMap,a=new yt;function n(s,l,o){let h=s.morphTargetInfluences,c=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=c!==void 0?c.length:0,u=r.get(l);if(u===void 0||u.count!==d){let p=function(){S.dispose(),r.delete(l),l.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();let v=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,f=l.morphAttributes.position||[],b=l.morphAttributes.normal||[],P=l.morphAttributes.color||[],y=0;v===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let T=l.attributes.position.count*y,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let m=new Float32Array(T*w*4*d),S=new bc(m,T,w,d);S.type=ui,S.needsUpdate=!0;let R=y*4;for(let F=0;F<d;F++){let A=f[F],N=b[F],U=P[F],E=T*w*4*F;for(let I=0;I<A.count;I++){let D=I*R;v===!0&&(a.fromBufferAttribute(A,I),m[E+D+0]=a.x,m[E+D+1]=a.y,m[E+D+2]=a.z,m[E+D+3]=0),_===!0&&(a.fromBufferAttribute(N,I),m[E+D+4]=a.x,m[E+D+5]=a.y,m[E+D+6]=a.z,m[E+D+7]=0),g===!0&&(a.fromBufferAttribute(U,I),m[E+D+8]=a.x,m[E+D+9]=a.y,m[E+D+10]=a.z,m[E+D+11]=U.itemSize===4?a.w:1)}}u={count:d,texture:S,size:new Ke(T,w)},r.set(l,u),l.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let v=l.morphTargetsRelative?1:1-p;o.getUniforms().setValue(e,"morphTargetBaseInfluence",v),o.getUniforms().setValue(e,"morphTargetInfluences",h)}o.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Qg(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,u=t.get(h,d);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let p=h.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return u}function l(){n=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:l}}var e0={[rc]:"LINEAR_TONE_MAPPING",[ac]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function t0(e,t,i,r,a,n){let s=new Pi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,h=null,c=new si;c.setAttribute("position",new Et([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Et([0,2,0,0,2,0],2));let d=new Mp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(c,d),p=new Ip(-1,1,1,-1,0,1),v=null,_=null,g=!1,f,b=null,P=[],y=!1,T=performance.now();this.setSize=function(w,m){s.setSize(w,m),l!==null&&l.setSize(w,m),o!==null&&o.setSize(w,m);for(let S=0;S<P.length;S++){let R=P[S];R.setSize&&R.setSize(w,m)}},this.setEffects=function(w){P=w,y=P.length>0&&P[0].isRenderPass===!0;let m=s.width,S=s.height;P.length>0&&l===null&&(l=new Pi(m,S,{type:Di,depthBuffer:!1,stencilBuffer:!1}),o=new Pi(m,S,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let R=a===!0&&P.some(F=>F.needsDepthTexture===!0);R!==(s.depthTexture!==null)&&(R===!0&&h===null&&(h=new la(m,S),n===!0&&(h.format=Xi,h.type=na)),s.dispose(),s.depthTexture=R?h:null,s.resolveDepthBuffer=R,s.storeMultisampledDepthBuffer=R);for(let F=0;F<P.length;F++){let A=P[F];A.setSize&&A.setSize(m,S),R&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(h)}},this.begin=function(w,m){if(g||w.toneMapping===Yi&&P.length===0)return!1;if(b=m,m!==null){let S=m.width,R=m.height;(s.width!==S||s.height!==R)&&this.setSize(S,R)}return y===!1&&w.setRenderTarget(s),f=w.toneMapping,w.toneMapping=Yi,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,g=!0;let m=performance.now(),S=(m-T)/1e3;T=m;let R=s,F=l;for(let A=0;A<P.length;A++){let N=P[A];N.enabled!==!1&&(N.render(w,F,R,S),N.needsSwap!==!1&&(R=F,F=F===l?o:l))}if(v!==w.outputColorSpace||_!==w.toneMapping){v=w.outputColorSpace,_=w.toneMapping,d.defines={},$e.getTransfer(v)===it&&(d.defines.SRGB_TRANSFER="");let A=e0[_];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(b),w.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var ru=new Si,au=new la(1,1),nu=new Gc(1),su=new bc,ou=new Yd,lu=new zc,Fh=[],Bh=[],kh=new Float32Array(16),zh=new Float32Array(9),Gh=new Float32Array(4);function pa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Fh[a];if(n===void 0&&(n=new Float32Array(a),Fh[a]=n),t!==0){r.toArray(n,0);for(let s=1,l=0;s!==t;++s)l+=i,e[s].toArray(n,l)}return n}function Pt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function Lt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Qn(e,t){let i=Bh[t];i===void 0&&(i=new Int32Array(t),Bh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function i0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function r0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2fv(this.addr,t),Lt(i,t)}}function a0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Pt(i,t))return;e.uniform3fv(this.addr,t),Lt(i,t)}}function n0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4fv(this.addr,t),Lt(i,t)}}function s0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),Lt(i,t)}else{if(Pt(i,r))return;Gh.set(r),e.uniformMatrix2fv(this.addr,!1,Gh),Lt(i,r)}}function o0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),Lt(i,t)}else{if(Pt(i,r))return;zh.set(r),e.uniformMatrix3fv(this.addr,!1,zh),Lt(i,r)}}function l0(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Pt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),Lt(i,t)}else{if(Pt(i,r))return;kh.set(r),e.uniformMatrix4fv(this.addr,!1,kh),Lt(i,r)}}function h0(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function c0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2iv(this.addr,t),Lt(i,t)}}function u0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Pt(i,t))return;e.uniform3iv(this.addr,t),Lt(i,t)}}function d0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4iv(this.addr,t),Lt(i,t)}}function p0(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function f0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Pt(i,t))return;e.uniform2uiv(this.addr,t),Lt(i,t)}}function m0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Pt(i,t))return;e.uniform3uiv(this.addr,t),Lt(i,t)}}function g0(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Pt(i,t))return;e.uniform4uiv(this.addr,t),Lt(i,t)}}function es(e){return e.version===0&&(e.compareFunction=Mc,e.needsUpdate=!0),e}function v0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=es(au):n=ru,i.setTexture2D(t||n,a)}function _0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ou,a)}function M0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=es(nu):n=lu,i.setTextureCube(t||n,a)}function x0(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||su,a)}function S0(e){switch(e){case 5126:return i0;case 35664:return r0;case 35665:return a0;case 35666:return n0;case 35674:return s0;case 35675:return o0;case 35676:return l0;case 5124:case 35670:return h0;case 35667:case 35671:return c0;case 35668:case 35672:return u0;case 35669:case 35673:return d0;case 5125:return p0;case 36294:return f0;case 36295:return m0;case 36296:return g0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return x0}}function y0(e,t){e.uniform1fv(this.addr,t)}function T0(e,t){let i=pa(t,this.size,2);e.uniform2fv(this.addr,i)}function E0(e,t){let i=pa(t,this.size,3);e.uniform3fv(this.addr,i)}function b0(e,t){let i=pa(t,this.size,4);e.uniform4fv(this.addr,i)}function w0(e,t){let i=pa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function A0(e,t){let i=pa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function R0(e,t){let i=pa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function C0(e,t){e.uniform1iv(this.addr,t)}function P0(e,t){e.uniform2iv(this.addr,t)}function L0(e,t){e.uniform3iv(this.addr,t)}function D0(e,t){e.uniform4iv(this.addr,t)}function N0(e,t){e.uniform1uiv(this.addr,t)}function U0(e,t){e.uniform2uiv(this.addr,t)}function I0(e,t){e.uniform3uiv(this.addr,t)}function O0(e,t){e.uniform4uiv(this.addr,t)}function F0(e,t,i){let r=this.cache,a=t.length,n=Qn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),Lt(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=es(au):s=ru;for(let l=0;l!==a;++l)i.setTexture2D(t[l]||s,n[l])}function B0(e,t,i){let r=this.cache,a=t.length,n=Qn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),Lt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||ou,n[s])}function k0(e,t,i){let r=this.cache,a=t.length,n=Qn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),Lt(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=es(nu):s=lu;for(let l=0;l!==a;++l)i.setTextureCube(t[l]||s,n[l])}function z0(e,t,i){let r=this.cache,a=t.length,n=Qn(i,a);Pt(r,n)||(e.uniform1iv(this.addr,n),Lt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||su,n[s])}function G0(e){switch(e){case 5126:return y0;case 35664:return T0;case 35665:return E0;case 35666:return b0;case 35674:return w0;case 35675:return A0;case 35676:return R0;case 5124:case 35670:return C0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return I0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return B0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return z0}}var H0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=S0(t.type)}},V0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=G0(t.type)}},W0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Zs=/(\w+)(\])?(\[|\.)?/g;function Hh(e,t){e.seq.push(t),e.map[t.id]=t}function X0(e,t,i){let r=e.name,a=r.length;for(Zs.lastIndex=0;;){let n=Zs.exec(r),s=Zs.lastIndex,l=n[1],o=n[2]==="]",h=n[3];if(o&&(l=l|0),h===void 0||h==="["&&s+2===a){Hh(i,h===void 0?new H0(l,e,t):new V0(l,e,t));break}else{let c=i.map[l];c===void 0&&(c=new W0(l),Hh(i,c)),i=c}}}var Vn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),l=e.getUniformLocation(t,s.name);X0(s,l,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Vh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var j0=37297,q0=0;function Y0(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let l=s+1;r.push(`${l===t?">":" "} ${l}: ${i[s]}`)}return r.join(`
`)}var Wh=new ze;function $0(e){$e._getMatrix(Wh,$e.workingColorSpace,e);let t=`mat3( ${Wh.elements.map(i=>i.toFixed(4))} )`;switch($e.getTransfer(e)){case qn:return[t,"LinearTransferOETF"];case it:return[t,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Xh(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Y0(e.getShaderSource(t),s)}else return a}function K0(e,t){let i=$0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var J0={[rc]:"Linear",[ac]:"Reinhard",[nc]:"Cineon",[sc]:"ACESFilmic",[lc]:"AgX",[hc]:"Neutral",[oc]:"Custom"};function Z0(e,t){let i=J0[t];return i===void 0?(ke("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var Un=new $;function Q0(){$e.getLuminanceCoefficients(Un);let e=Un.x.toFixed(4),t=Un.y.toFixed(4),i=Un.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function tv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function iv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,l=1;n.type===e.FLOAT_MAT2&&(l=2),n.type===e.FLOAT_MAT3&&(l=3),n.type===e.FLOAT_MAT4&&(l=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:l}}return i}function Ca(e){return e!==""}function jh(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(e){return e.replace(rv,av)}function av(e,t){let i=Xe[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Wo(i)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(e){return e.replace(nv,sv)}function sv(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function $h(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ov={[In]:"SHADOWMAP_TYPE_PCF",[Ra]:"SHADOWMAP_TYPE_VSM"};function lv(e){return ov[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hv={[Lr]:"ENVMAP_MODE_REFRACTION"};function cv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":hv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[ic]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function dv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":uv[e.combine]||"ENVMAP_BLENDING_NONE"}function pv(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,l=i.fragmentShader,o=lv(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=cv(i),d=dv(i),u=ev(i),p=tv(n),v=a.createProgram(),_,g,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ca).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(_=[$h(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[$h(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,p,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Yi?"#define TONE_MAPPING":"",i.toneMapping!==Yi?Xe.tonemapping_pars_fragment:"",i.toneMapping!==Yi?Z0("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,K0("linearToOutputTexel",i.outputColorSpace),Q0(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ca).join(`
`)),s=Wo(s),s=jh(s,i),s=qh(s,i),l=Wo(l),l=jh(l,i),l=qh(l,i),s=Yh(s),l=Yh(l),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",i.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=f+_+s,P=f+g+l,y=Vh(a,a.VERTEX_SHADER,b),T=Vh(a,a.FRAGMENT_SHADER,P);a.attachShader(v,y),a.attachShader(v,T),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function w(F){if(e.debug.checkShaderErrors){let A=a.getProgramInfoLog(v)||"",N=a.getShaderInfoLog(y)||"",U=a.getShaderInfoLog(T)||"",E=A.trim(),I=N.trim(),D=U.trim(),O=!0,Y=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(O=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,v,y,T);else{let V=Xh(a,y,"vertex"),q=Xh(a,T,"fragment");Be("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+E+`
`+V+`
`+q)}else E!==""?ke("WebGLProgram: Program Info Log:",E):(I===""||D==="")&&(Y=!1);Y&&(F.diagnostics={runnable:O,programLog:E,vertexShader:{log:I,prefix:_},fragmentShader:{log:D,prefix:g}})}a.deleteShader(y),a.deleteShader(T),m=new Vn(a,v),S=iv(a,v)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let R=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(v,j0)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=T,this}var fv=0,mv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gv(e),t.set(e,i)),i}},gv=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};function vv(e){return e===Dr||e===Wn||e===Xn}function _v(e,t,i,r,a,n){let s=new Cc,l=new mv,o=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return o.add(m),m===0?"uv":`uv${m}`}function v(m,S,R,F,A,N){let U=F.fog,E=A.geometry,I=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?F.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||I,D),Y=u[m.type],V=r.precision;m.precision!==null&&(V=r.getMaxPrecision(m.precision),V!==m.precision&&ke("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let q=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,se=q!==void 0?q.length:0,xe=0;E.morphAttributes.position!==void 0&&(xe=1),E.morphAttributes.normal!==void 0&&(xe=2),E.morphAttributes.color!==void 0&&(xe=3);let Z,te,ge,Ae;if(Y){let Me=Ri[Y];Z=Me.vertexShader,te=Me.fragmentShader}else{Z=m.vertexShader,te=m.fragmentShader;let Me=l.getVertexShaderStage(m),Je=l.getFragmentShaderStage(m);l.update(m,Me,Je),ge=Me.id,Ae=Je.id}let Te=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),Ge=A.isInstancedMesh===!0,Ue=A.isBatchedMesh===!0,Re=!!m.map,et=!!m.matcap,wt=!!O,pt=wt&&O.isPMREMTexture===!0,ft=!!m.aoMap,at=!!m.lightMap,Dt=!!m.bumpMap&&m.wireframe===!1,lt=!!m.normalMap,At=!!m.displacementMap,zt=!!m.emissiveMap,$t=!!m.metalnessMap,di=!!m.roughnessMap,H=m.anisotropy>0,pi=m.clearcoat>0,rt=m.diffuseRoughness>0,Nt=m.dispersion>0,ce=m.retroreflectivity>0,ht=m.iridescence>0,Oe=m.sheen>0,He=m.transmission>0,Gt=H&&!!m.anisotropyMap,C=pi&&!!m.clearcoatMap,M=pi&&!!m.clearcoatNormalMap,X=pi&&!!m.clearcoatRoughnessMap,re=rt&&!!m.diffuseRoughnessMap,Q=ht&&!!m.iridescenceMap,de=ht&&!!m.iridescenceThicknessMap,ue=Oe&&!!m.sheenColorMap,z=Oe&&!!m.sheenRoughnessMap,ae=!!m.specularMap,_e=!!m.specularColorMap,Pe=!!m.specularIntensityMap,L=He&&!!m.transmissionMap,ne=He&&!!m.thicknessMap,ee=!!m.gradientMap,le=!!m.alphaMap,Se=m.alphaTest>0,ve=!!m.alphaHash,ie=!!m.extensions,Le=Yi;m.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(Le=e.toneMapping);let je=pt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,De={shaderID:Y,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:te,defines:m.defines,customVertexShaderID:ge,customFragmentShaderID:Ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:Ue,batchingColor:Ue&&A._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&A.instanceColor!==null,instancingMorph:Ge&&A.morphTexture!==null,outputColorSpace:Te===null?e.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Re,matcap:et,envMap:wt,envMapMode:wt&&O.mapping,envMapPMREM:pt,envMapMaxLod:pt?je.length-1:null,envMapSize:pt?je[0].width:null,aoMap:ft,lightMap:at,bumpMap:Dt,normalMap:lt,displacementMap:At,emissiveMap:zt,normalMapObjectSpace:lt&&m.normalMapType===wd,normalMapTangentSpace:lt&&m.normalMapType===Zl,packedNormalMap:lt&&m.normalMapType===Zl&&vv(m.normalMap.format),metalnessMap:$t,roughnessMap:di,anisotropy:H,anisotropyMap:Gt,clearcoat:pi,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:X,diffuseRoughness:rt,diffuseRoughnessMap:re,dispersion:Nt,retroreflection:ce,iridescence:ht,iridescenceMap:Q,iridescenceThicknessMap:de,sheen:Oe,sheenColorMap:ue,sheenRoughnessMap:z,specularMap:ae,specularColorMap:_e,specularIntensityMap:Pe,transmission:He,transmissionMap:L,thicknessMap:ne,gradientMap:ee,opaque:m.transparent===!1&&m.blending===Pa&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:Se,alphaHash:ve,combine:m.combine,mapUv:Re&&p(m.map.channel),aoMapUv:ft&&p(m.aoMap.channel),lightMapUv:at&&p(m.lightMap.channel),bumpMapUv:Dt&&p(m.bumpMap.channel),normalMapUv:lt&&p(m.normalMap.channel),displacementMapUv:At&&p(m.displacementMap.channel),emissiveMapUv:zt&&p(m.emissiveMap.channel),metalnessMapUv:$t&&p(m.metalnessMap.channel),roughnessMapUv:di&&p(m.roughnessMap.channel),anisotropyMapUv:Gt&&p(m.anisotropyMap.channel),clearcoatMapUv:C&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:de&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:z&&p(m.sheenRoughnessMap.channel),specularMapUv:ae&&p(m.specularMap.channel),specularColorMapUv:_e&&p(m.specularColorMap.channel),specularIntensityMapUv:Pe&&p(m.specularIntensityMap.channel),transmissionMapUv:L&&p(m.transmissionMap.channel),thicknessMapUv:ne&&p(m.thicknessMap.channel),alphaMapUv:le&&p(m.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(lt||H),vertexNormals:!!E.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!E.attributes.uv&&(Re||le),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||E.attributes.normal===void 0&&lt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:m.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:Le,decodeVideoTexture:Re&&m.map.isVideoTexture===!0&&$e.getTransfer(m.map.colorSpace)===it,decodeVideoTextureEmissive:zt&&m.emissiveMap.isVideoTexture===!0&&$e.getTransfer(m.emissiveMap.colorSpace)===it,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Qt,flipSided:m.side===qt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ie&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&m.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return De.vertexUv1s=o.has(1),De.vertexUv2s=o.has(2),De.vertexUv3s=o.has(3),o.clear(),De}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)S.push(R),S.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(g(S,m),f(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function f(m,S){s.disableAll(),S.instancing&&s.enable(0),S.instancingColor&&s.enable(1),S.instancingMorph&&s.enable(2),S.matcap&&s.enable(3),S.envMap&&s.enable(4),S.normalMapObjectSpace&&s.enable(5),S.normalMapTangentSpace&&s.enable(6),S.clearcoat&&s.enable(7),S.iridescence&&s.enable(8),S.alphaTest&&s.enable(9),S.vertexColors&&s.enable(10),S.vertexAlphas&&s.enable(11),S.vertexUv1s&&s.enable(12),S.vertexUv2s&&s.enable(13),S.vertexUv3s&&s.enable(14),S.vertexTangents&&s.enable(15),S.anisotropy&&s.enable(16),S.alphaHash&&s.enable(17),S.batching&&s.enable(18),S.dispersion&&s.enable(19),S.retroreflection&&s.enable(24),S.diffuseRoughness&&s.enable(25),S.batchingColor&&s.enable(20),S.gradientMap&&s.enable(21),S.packedNormalMap&&s.enable(22),S.vertexNormals&&s.enable(23),m.push(s.mask),s.disableAll(),S.fog&&s.enable(0),S.useFog&&s.enable(1),S.flatShading&&s.enable(2),S.logarithmicDepthBuffer&&s.enable(3),S.reversedDepthBuffer&&s.enable(4),S.skinning&&s.enable(5),S.morphTargets&&s.enable(6),S.morphNormals&&s.enable(7),S.morphColors&&s.enable(8),S.premultipliedAlpha&&s.enable(9),S.shadowMapEnabled&&s.enable(10),S.doubleSided&&s.enable(11),S.flipSided&&s.enable(12),S.useDepthPacking&&s.enable(13),S.dithering&&s.enable(14),S.transmission&&s.enable(15),S.sheen&&s.enable(16),S.opaque&&s.enable(17),S.pointsUvs&&s.enable(18),S.decodeVideoTexture&&s.enable(19),S.decodeVideoTextureEmissive&&s.enable(20),S.alphaToCoverage&&s.enable(21),S.numLightProbeGrids>0&&s.enable(22),S.hasPositionAttribute&&s.enable(23),m.push(s.mask)}function b(m){let S=u[m.type],R;if(S){let F=Ri[S];R=gp.clone(F.uniforms)}else R=m.uniforms;return R}function P(m,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new pv(e,S,m,a),h.push(R),c.set(S,R)),R}function y(m){if(--m.usedTimes===0){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),c.delete(m.cacheKey),m.destroy()}}function T(m){l.remove(m)}function w(){l.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:b,acquireProgram:P,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:w}}function Mv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function r(s){e.delete(s)}function a(s,l,o){e.get(s)[l]=o}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function xv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Kh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Jh(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,_,g,f){let b=e[t];return b===void 0?(b={id:u.id,object:u,geometry:p,material:v,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:f},e[t]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=v,b.materialVariant=s(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=g,b.group=f),t++,b}function o(u,p,v,_,g,f,b){b.reversedDepth===!0&&(g=-g);let P=l(u,p,v,_,g,f);v.transmission>0?r.push(P):v.transparent===!0?a.push(P):i.push(P)}function h(u,p,v,_,g,f){let b=l(u,p,v,_,g,f);v.transmission>0?r.unshift(b):v.transparent===!0?a.unshift(b):i.unshift(b)}function c(u,p){i.length>1&&i.sort(u||xv),r.length>1&&r.sort(p||Kh),a.length>1&&a.sort(p||Kh)}function d(){for(let u=t,p=e.length;u<p;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:h,finish:d,sort:c}}function Sv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Jh,e.set(r,[s])):a>=n.length?(s=new Jh,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function yv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new $,color:new Ne};break;case"SpotLight":i={position:new $,direction:new $,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":i={color:new Ne,position:new $,halfWidth:new $,halfHeight:new $};break}return e[t.id]=i,i}}}function Tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var Ev=0;function bv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wv(e){let t=new yv,i=Tv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new $,n=new ut,s=new ut;function l(h){let c=0,d=0,u=0,p=0,v=0,_=0,g=0,f=0,b=0,P=0,y=0,T=0,w=0,m=0,S=0,R=0;h.sort(bv);for(let A=0,N=h.length;A<N;A++){let U=h[A],E=U.color,I=U.intensity,D=U.distance,O=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Dr?O=U.shadow.map.texture:O=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=E.r*I,d+=E.g*I,u+=E.b*I;else if(U.isSunLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,q=i.get(U);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),r.sunShadow[v]=q,r.sunShadowMap[v]=O;let se=V.getViewportCount();for(let xe=0;xe<se;xe++)r.sunShadowMatrix[_+xe]=V.getMatrix(xe),r.sunShadowCascade[_+xe]=V._cascadeData[xe];_+=se,v++}r.sun[p]=Y,p++}else if(U.isDirectionalLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let V=U.shadow,q=i.get(U);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,r.directionalShadow[g]=q,r.directionalShadowMap[g]=O,r.directionalShadowMatrix[g]=U.shadow.matrix,T++}r.directional[g]=Y,g++}else if(U.isSpotLight){let Y=t.get(U);Y.position.setFromMatrixPosition(U.matrixWorld),Y.color.copy(E).multiplyScalar(I),Y.distance=D,Y.coneCos=Math.cos(U.angle),Y.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Y.decay=U.decay,r.spot[b]=Y;let V=U.shadow;if(U.map&&(r.spotLightMap[S]=U.map,S++,V.updateMatrices(U),U.castShadow&&R++),r.spotLightMatrix[b]=V.matrix,U.castShadow){let q=i.get(U);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,r.spotShadow[b]=q,r.spotShadowMap[b]=O,m++}b++}else if(U.isRectAreaLight){let Y=t.get(U);Y.color.copy(E).multiplyScalar(I),Y.halfWidth.set(U.width*.5,0,0),Y.halfHeight.set(0,U.height*.5,0),r.rectArea[P]=Y,P++}else if(U.isPointLight){let Y=t.get(U);if(Y.color.copy(U.color).multiplyScalar(U.intensity),Y.distance=U.distance,Y.decay=U.decay,U.castShadow){let V=U.shadow,q=i.get(U);q.shadowIntensity=V.intensity,q.shadowBias=V.bias,q.shadowNormalBias=V.normalBias,q.shadowRadius=V.radius,q.shadowMapSize=V.mapSize,q.shadowCameraNear=V.camera.near,q.shadowCameraFar=V.camera.far,r.pointShadow[f]=q,r.pointShadowMap[f]=O,r.pointShadowMatrix[f]=U.shadow.matrix,w++}r.point[f]=Y,f++}else if(U.isHemisphereLight){let Y=t.get(U);Y.skyColor.copy(U.color).multiplyScalar(I),Y.groundColor.copy(U.groundColor).multiplyScalar(I),r.hemi[y]=Y,y++}}P>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=me.LTC_FLOAT_1,r.rectAreaLTC2=me.LTC_FLOAT_2):(r.rectAreaLTC1=me.LTC_HALF_1,r.rectAreaLTC2=me.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=u;let F=r.hash;(F.sunLength!==p||F.directionalLength!==g||F.pointLength!==f||F.spotLength!==b||F.rectAreaLength!==P||F.hemiLength!==y||F.numSunShadows!==v||F.numDirectionalShadows!==T||F.numPointShadows!==w||F.numSpotShadows!==m||F.numSpotMaps!==S)&&(r.sun.length=p,r.directional.length=g,r.spot.length=b,r.rectArea.length=P,r.point.length=f,r.hemi.length=y,r.sunShadow.length=v,r.sunShadowMap.length=v,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=T,r.directionalShadowMap.length=T,r.directionalShadowMatrix.length=T,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=m,r.spotShadowMap.length=m,r.spotLightMatrix.length=m+S-R,r.spotLightMap.length=S,r.numSpotLightShadowsWithMaps=R,F.sunLength=p,F.directionalLength=g,F.pointLength=f,F.spotLength=b,F.rectAreaLength=P,F.hemiLength=y,F.numSunShadows=v,F.numDirectionalShadows=T,F.numPointShadows=w,F.numSpotShadows=m,F.numSpotMaps=S,r.version=Ev++)}function o(h,c){let d=0,u=0,p=0,v=0,_=0,g=0,f=c.matrixWorldInverse;for(let b=0,P=h.length;b<P;b++){let y=h[b];if(y.isSunLight){let T=r.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),d++}else if(y.isDirectionalLight){let T=r.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),u++}else if(y.isSpotLight){let T=r.spot[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(y.matrixWorld),a.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(f),v++}else if(y.isRectAreaLight){let T=r.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),s.identity(),n.copy(y.matrixWorld),n.premultiply(f),s.extractRotation(n),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(s),T.halfHeight.applyMatrix4(s),_++}else if(y.isPointLight){let T=r.point[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let T=r.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:l,setupView:o,state:r}}function Zh(e){let t=new wv(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function l(d){r.push(d)}function o(){t.setup(i),a.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:o,setupLightsView:h,pushLight:s,pushShadow:l}}function Av(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),l;return s===void 0?(l=new Zh(e),t.set(a,[l])):n>=s.length?(l=new Zh(e),s.push(l)):l=s[n],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Pv=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Lv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Qh=new ut,Aa=new $,Qs=new $;function Dv(e,t,i){let r=new Kn,a=new Ke,n=new Ke,s=new yt,l=new xp,o=new Sp,h={},c=i.maxTextureSize,d={[Pr]:qt,[qt]:Pr,[Qt]:Qt},u=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new si;v.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ot(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=In;let f=this.type;this.render=function(w,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===rd&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=In);let R=e.getRenderTarget(),F=e.getActiveCubeFace(),A=e.getActiveMipmapLevel(),N=e.state;N.setBlending(ia),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let U=f!==this.type;U&&m.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(I=>I.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,I=w.length;E<I;E++){let D=w[E],O=D.shadow;if(O===void 0){ke("WebGLShadowMap:",D,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;a.copy(O.mapSize);let Y=O.getFrameExtents();a.multiply(Y),n.copy(O.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/Y.x),a.x=n.x*Y.x,O.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/Y.y),a.y=n.y*Y.y,O.mapSize.y=n.y));let V=e.state.buffers.depth.getReversed();if(O.camera._reversedDepth=V,O.map===null||U===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ra){if(D.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Pi(a.x,a.y,{format:Dr,type:Di,minFilter:ei,magFilter:ei,generateMipmaps:!1}),O.map.texture.name=D.name+".shadowMap",O.map.depthTexture=new la(a.x,a.y,ui),O.map.depthTexture.name=D.name+".shadowMapDepth",O.map.depthTexture.format=Ki,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St}else D.isPointLight?(O.map=new ol(a.x),O.map.depthTexture=new Gc(a.x,Li)):(O.map=new Pi(a.x,a.y),O.map.depthTexture=new la(a.x,a.y,Li)),O.map.depthTexture.name=D.name+".shadowMap",O.map.depthTexture.format=Ki,this.type===In?(O.map.depthTexture.compareFunction=V?_c:vc,O.map.depthTexture.minFilter=ei,O.map.depthTexture.magFilter=ei):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=St,O.map.depthTexture.magFilter=St);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==a.x||O.map.height!==a.y)&&O.map.setSize(a.x,a.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();D.isPointLight!==!0&&O.updateMatrices(D,S);let se=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:S.layers;for(let xe=0;xe<q;xe++){let Z=O.getCamera(xe);if(D.isPointLight){let te=O.camera,ge=O.matrix,Ae=D.distance||te.far;Ae!==te.far&&(te.far=Ae,te.updateProjectionMatrix()),Aa.setFromMatrixPosition(D.matrixWorld),te.position.copy(Aa),Qs.copy(te.position),Qs.add(Pv[xe]),te.up.copy(Lv[xe]),te.lookAt(Qs),te.updateMatrixWorld(),ge.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Qh.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Qh,te.coordinateSystem,te.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)e.setRenderTarget(O.map,xe),e.clear();else{xe===0&&(e.setRenderTarget(O.map),e.clear());let te=O.getViewport(xe);s.set(n.x*te.x,n.y*te.y,n.x*te.z,n.y*te.w),N.viewport(s)}r=O.getFrustum(xe),y(m,S,Z,D,se,this.type)}O.isPointLightShadow!==!0&&this.type===Ra&&b(O,S),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(R,F,A)};function b(w,m){let S=t.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Pi(a.x,a.y,{format:Dr,type:Di}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(m,null,S,u,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(m,null,S,p,_,null)}function P(w,m,S,R){let F=null,A=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)F=A;else if(F=S.isPointLight===!0?o:l,e.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=F.uuid,U=m.uuid,E=h[N];E===void 0&&(E={},h[N]=E);let I=E[U];I===void 0&&(I=F.clone(),E[U]=I,m.addEventListener("dispose",T)),F=I}if(F.visible=m.visible,F.wireframe=m.wireframe,R===Ra?F.side=m.shadowSide!==null?m.shadowSide:m.side:F.side=m.shadowSide!==null?m.shadowSide:d[m.side],F.alphaMap=m.alphaMap,F.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,F.map=m.map,F.clipShadows=m.clipShadows,F.clippingPlanes=m.clippingPlanes,F.clipIntersection=m.clipIntersection,F.displacementMap=m.displacementMap,F.displacementScale=m.displacementScale,F.displacementBias=m.displacementBias,F.wireframeLinewidth=m.wireframeLinewidth,F.linewidth=m.linewidth,S.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let N=e.properties.get(F);N.light=S}return F}function y(w,m,S,R,F,A){if(w.visible===!1)return;if(w.layers.test(F)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&A===Ra)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let U=t.update(w),E=w.material;if(Array.isArray(E)){let I=U.groups;for(let D=0,O=I.length;D<O;D++){let Y=I[D],V=E[Y.materialIndex];if(V&&V.visible){let q=P(w,V,R,A);w.onBeforeShadow(e,w,m,S,U,q,Y),e.renderBufferDirect(S,null,U,q,w,Y),w.onAfterShadow(e,w,m,S,U,q,Y)}}}else if(E.visible){let I=P(w,E,R,A);w.onBeforeShadow(e,w,m,S,U,I,null),e.renderBufferDirect(S,null,U,I,w,null),w.onAfterShadow(e,w,m,S,U,I,null)}}let N=w.children;for(let U=0,E=N.length;U<E;U++)y(N[U],m,S,R,F,A)}function T(w){w.target.removeEventListener("dispose",T);for(let m in h){let S=h[m],R=w.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function Nv(e,t){function i(){let L=!1,ne=new yt,ee=null,le=new yt(0,0,0,0);return{setMask:function(Se){ee!==Se&&!L&&(e.colorMask(Se,Se,Se,Se),ee=Se)},setLocked:function(Se){L=Se},setClear:function(Se,ve,ie,Le,je){je===!0&&(Se*=Le,ve*=Le,ie*=Le),ne.set(Se,ve,ie,Le),le.equals(ne)===!1&&(e.clearColor(Se,ve,ie,Le),le.copy(ne))},reset:function(){L=!1,ee=null,le.set(-1,0,0,0)}}}function r(){let L=!1,ne=!1,ee=null,le=null,Se=null;return{setReversed:function(ve){if(ne!==ve){let ie=t.get("EXT_clip_control");ve?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),ne=ve;let Le=Se;Se=null,this.setClear(Le)}},getReversed:function(){return ne},setTest:function(ve){ve?he(e.DEPTH_TEST):Ge(e.DEPTH_TEST)},setMask:function(ve){ee!==ve&&!L&&(e.depthMask(ve),ee=ve)},setFunc:function(ve){if(ne&&(ve=kd[ve]),le!==ve){switch(ve){case eo:e.depthFunc(e.NEVER);break;case to:e.depthFunc(e.ALWAYS);break;case io:e.depthFunc(e.LESS);break;case La:e.depthFunc(e.LEQUAL);break;case ro:e.depthFunc(e.EQUAL);break;case ao:e.depthFunc(e.GEQUAL);break;case no:e.depthFunc(e.GREATER);break;case so:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}le=ve}},setLocked:function(ve){L=ve},setClear:function(ve){Se!==ve&&(Se=ve,ne&&(ve=1-ve),e.clearDepth(ve))},reset:function(){L=!1,ee=null,le=null,Se=null,ne=!1}}}function a(){let L=!1,ne=null,ee=null,le=null,Se=null,ve=null,ie=null,Le=null,je=null;return{setTest:function(De){L||(De?he(e.STENCIL_TEST):Ge(e.STENCIL_TEST))},setMask:function(De){ne!==De&&!L&&(e.stencilMask(De),ne=De)},setFunc:function(De,Me,Je){(ee!==De||le!==Me||Se!==Je)&&(e.stencilFunc(De,Me,Je),ee=De,le=Me,Se=Je)},setOp:function(De,Me,Je){(ve!==De||ie!==Me||Le!==Je)&&(e.stencilOp(De,Me,Je),ve=De,ie=Me,Le=Je)},setLocked:function(De){L=De},setClear:function(De){je!==De&&(e.clearStencil(De),je=De)},reset:function(){L=!1,ne=null,ee=null,le=null,Se=null,ve=null,ie=null,Le=null,je=null}}}let n=new i,s=new r,l=new a,o={},h=new WeakMap,c={},d={},u={},p=new WeakMap,v=[],_=null,g=!1,f=null,b=null,P=null,y=null,T=null,w=null,m=null,S=new Ne(0,0,0),R=0,F=!1,A=null,N=null,U=null,E=null,I=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Y=0,V=e.getParameter(e.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=Y>=2);let q=null,se={},xe=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),te=new yt().fromArray(xe),ge=new yt().fromArray(Z);function Ae(L,ne,ee,le){let Se=new Uint8Array(4),ve=e.createTexture();e.bindTexture(L,ve),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ie=0;ie<ee;ie++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ne,0,e.RGBA,1,1,le,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(ne+ie,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return ve}let Te={};Te[e.TEXTURE_2D]=Ae(e.TEXTURE_2D,e.TEXTURE_2D,1),Te[e.TEXTURE_CUBE_MAP]=Ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[e.TEXTURE_2D_ARRAY]=Ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Te[e.TEXTURE_3D]=Ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),he(e.DEPTH_TEST),s.setFunc(La),lt(!1),At(Vl),he(e.CULL_FACE),at(ia);function he(L){c[L]!==!0&&(e.enable(L),c[L]=!0)}function Ge(L){c[L]!==!1&&(e.disable(L),c[L]=!1)}function Ue(L,ne){return L===e.FRAMEBUFFER?u[e.DRAW_FRAMEBUFFER]===ne&&u[e.READ_FRAMEBUFFER]===ne?!1:(e.bindFramebuffer(e.FRAMEBUFFER,ne),u[e.DRAW_FRAMEBUFFER]=ne,u[e.READ_FRAMEBUFFER]=ne,!0):u[L]===ne?!1:(e.bindFramebuffer(L,ne),u[L]=ne,!0)}function Re(L){return L===e.FRAMEBUFFER&&(L=e.DRAW_FRAMEBUFFER),u[L]||null}function et(L,ne){let ee=v,le=!1;if(L){ee=p.get(ne),ee===void 0&&(ee=[],p.set(ne,ee));let Se=L.textures;if(ee.length!==Se.length||ee[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,ie=Se.length;ve<ie;ve++)ee[ve]=e.COLOR_ATTACHMENT0+ve;ee.length=Se.length,le=!0}}else ee[0]!==e.BACK&&(ee[0]=e.BACK,le=!0);le&&e.drawBuffers(ee)}function wt(L){return _!==L?(e.useProgram(L),_=L,!0):!1}let pt={[Zr]:e.FUNC_ADD,[nd]:e.FUNC_SUBTRACT,[sd]:e.FUNC_REVERSE_SUBTRACT};pt[od]=e.MIN,pt[ld]=e.MAX;let ft={[hd]:e.ZERO,[cd]:e.ONE,[ud]:e.SRC_COLOR,[ec]:e.SRC_ALPHA,[vd]:e.SRC_ALPHA_SATURATE,[md]:e.DST_COLOR,[pd]:e.DST_ALPHA,[dd]:e.ONE_MINUS_SRC_COLOR,[tc]:e.ONE_MINUS_SRC_ALPHA,[gd]:e.ONE_MINUS_DST_COLOR,[fd]:e.ONE_MINUS_DST_ALPHA,[_d]:e.CONSTANT_COLOR,[Md]:e.ONE_MINUS_CONSTANT_COLOR,[xd]:e.CONSTANT_ALPHA,[Sd]:e.ONE_MINUS_CONSTANT_ALPHA};function at(L,ne,ee,le,Se,ve,ie,Le,je,De){if(L===ia){g===!0&&(Ge(e.BLEND),g=!1);return}if(g===!1&&(he(e.BLEND),g=!0),L!==ad){if(L!==f||De!==F){if((b!==Zr||T!==Zr)&&(e.blendEquation(e.FUNC_ADD),b=Zr,T=Zr),De)switch(L){case Pa:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wl:e.blendFunc(e.ONE,e.ONE);break;case Xl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case jl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Be("WebGLState: Invalid blending: ",L);break}else switch(L){case Pa:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Wl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Xl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jl:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",L);break}P=null,y=null,w=null,m=null,S.set(0,0,0),R=0,f=L,F=De}return}Se=Se||ne,ve=ve||ee,ie=ie||le,(ne!==b||Se!==T)&&(e.blendEquationSeparate(pt[ne],pt[Se]),b=ne,T=Se),(ee!==P||le!==y||ve!==w||ie!==m)&&(e.blendFuncSeparate(ft[ee],ft[le],ft[ve],ft[ie]),P=ee,y=le,w=ve,m=ie),(Le.equals(S)===!1||je!==R)&&(e.blendColor(Le.r,Le.g,Le.b,je),S.copy(Le),R=je),f=L,F=!1}function Dt(L,ne){L.side===Qt?Ge(e.CULL_FACE):he(e.CULL_FACE);let ee=L.side===qt;ne&&(ee=!ee),lt(ee),L.blending===Pa&&L.transparent===!1?at(ia):at(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let le=L.stencilWrite;l.setTest(le),le&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),$t(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?he(e.SAMPLE_ALPHA_TO_COVERAGE):Ge(e.SAMPLE_ALPHA_TO_COVERAGE)}function lt(L){A!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),A=L)}function At(L){L!==td?(he(e.CULL_FACE),L!==N&&(L===Vl?e.cullFace(e.BACK):L===id?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ge(e.CULL_FACE),N=L}function zt(L){L!==U&&(O&&e.lineWidth(L),U=L)}function $t(L,ne,ee){L?(he(e.POLYGON_OFFSET_FILL),(E!==ne||I!==ee)&&(E=ne,I=ee,s.getReversed()&&(ne=-ne,ee=-ee),e.polygonOffset(ne,ee))):Ge(e.POLYGON_OFFSET_FILL)}function di(L){L?he(e.SCISSOR_TEST):Ge(e.SCISSOR_TEST)}function H(L){L===void 0&&(L=e.TEXTURE0+D-1),q!==L&&(e.activeTexture(L),q=L)}function pi(L,ne,ee){ee===void 0&&(q===null?ee=e.TEXTURE0+D-1:ee=q);let le=se[ee];le===void 0&&(le={type:void 0,texture:void 0},se[ee]=le),(le.type!==L||le.texture!==ne)&&(q!==ee&&(e.activeTexture(ee),q=ee),e.bindTexture(L,ne||Te[L]),le.type=L,le.texture=ne)}function rt(){let L=se[q];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Nt(){try{e.compressedTexImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function ce(){try{e.compressedTexImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function ht(){try{e.texSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function He(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function Gt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function C(){try{e.texStorage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function M(){try{e.texStorage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function X(){try{e.texImage2D(...arguments)}catch(L){Be("WebGLState:",L)}}function re(){try{e.texImage3D(...arguments)}catch(L){Be("WebGLState:",L)}}function Q(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function de(L,ne){d[L]!==ne&&(e.pixelStorei(L,ne),d[L]=ne)}function ue(L){te.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function z(L){ge.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),ge.copy(L))}function ae(L,ne){let ee=h.get(ne);ee===void 0&&(ee=new WeakMap,h.set(ne,ee));let le=ee.get(L);le===void 0&&(le=e.getUniformBlockIndex(ne,L.name),e.uniformBlockBinding(ne,le,le),ee.set(L,le))}function _e(L,ne,ee){let le=h.get(ne).get(L);o[le]!==ee&&(e.bindBufferBase(e.UNIFORM_BUFFER,le,ee),o[le]=ee)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},q=null,se={},u={},o={},p=new WeakMap,v=[],_=null,g=!1,f=null,b=null,P=null,y=null,T=null,w=null,m=null,S=new Ne(0,0,0),R=0,F=!1,A=null,N=null,U=null,E=null,I=null,te.set(0,0,e.canvas.width,e.canvas.height),ge.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:he,disable:Ge,bindFramebuffer:Ue,getBoundFramebuffer:Re,drawBuffers:et,useProgram:wt,setBlending:at,setMaterial:Dt,setFlipSided:lt,setCullFace:At,setLineWidth:zt,setPolygonOffset:$t,setScissorTest:di,activeTexture:H,bindTexture:pi,unbindTexture:rt,compressedTexImage2D:Nt,compressedTexImage3D:ce,texImage2D:X,texImage3D:re,pixelStorei:de,getParameter:Q,updateUBOMapping:ae,uniformBlockBinding:_e,texStorage2D:C,texStorage3D:M,texSubImage2D:ht,texSubImage3D:Oe,compressedTexSubImage2D:He,compressedTexSubImage3D:Gt,scissor:ue,viewport:z,reset:Pe}}function Uv(e,t,i,r,a,n,s){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ke,c=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,_=new FinalizationRegistry(C=>v.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,M){return g?new OffscreenCanvas(C,M):$n("canvas")}function b(C,M,X){let re=1,Q=Gt(C);if((Q.width>X||Q.height>X)&&(re=X/Math.max(Q.width,Q.height)),re<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let de=Math.floor(re*Q.width),ue=Math.floor(re*Q.height);u===void 0&&(u=f(de,ue));let z=M?f(de,ue):u;return z.width=de,z.height=ue,z.getContext("2d").drawImage(C,0,0,de,ue),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+ue+")."),z}else return"data"in C&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function P(C){return C.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){e.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(C,M,X,re,Q,de=!1){if(C!==null){if(e[C]!==void 0)return e[C];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ue;re&&(ue=t.get("EXT_texture_norm16"),ue||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=M;if(M===e.RED&&(X===e.FLOAT&&(z=e.R32F),X===e.HALF_FLOAT&&(z=e.R16F),X===e.UNSIGNED_BYTE&&(z=e.R8),X===e.UNSIGNED_SHORT&&ue&&(z=ue.R16_EXT),X===e.SHORT&&ue&&(z=ue.R16_SNORM_EXT)),M===e.RED_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.R8UI),X===e.UNSIGNED_SHORT&&(z=e.R16UI),X===e.UNSIGNED_INT&&(z=e.R32UI),X===e.BYTE&&(z=e.R8I),X===e.SHORT&&(z=e.R16I),X===e.INT&&(z=e.R32I)),M===e.RG&&(X===e.FLOAT&&(z=e.RG32F),X===e.HALF_FLOAT&&(z=e.RG16F),X===e.UNSIGNED_BYTE&&(z=e.RG8),X===e.UNSIGNED_SHORT&&ue&&(z=ue.RG16_EXT),X===e.SHORT&&ue&&(z=ue.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RG8UI),X===e.UNSIGNED_SHORT&&(z=e.RG16UI),X===e.UNSIGNED_INT&&(z=e.RG32UI),X===e.BYTE&&(z=e.RG8I),X===e.SHORT&&(z=e.RG16I),X===e.INT&&(z=e.RG32I)),M===e.RGB_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RGB8UI),X===e.UNSIGNED_SHORT&&(z=e.RGB16UI),X===e.UNSIGNED_INT&&(z=e.RGB32UI),X===e.BYTE&&(z=e.RGB8I),X===e.SHORT&&(z=e.RGB16I),X===e.INT&&(z=e.RGB32I)),M===e.RGBA_INTEGER&&(X===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),X===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),X===e.UNSIGNED_INT&&(z=e.RGBA32UI),X===e.BYTE&&(z=e.RGBA8I),X===e.SHORT&&(z=e.RGBA16I),X===e.INT&&(z=e.RGBA32I)),M===e.RGB&&(X===e.UNSIGNED_SHORT&&ue&&(z=ue.RGB16_EXT),X===e.SHORT&&ue&&(z=ue.RGB16_SNORM_EXT),X===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),X===e.UNSIGNED_INT_10F_11F_11F_REV&&(z=e.R11F_G11F_B10F)),M===e.RGBA){let ae=de?qn:$e.getTransfer(Q);X===e.FLOAT&&(z=e.RGBA32F),X===e.HALF_FLOAT&&(z=e.RGBA16F),X===e.UNSIGNED_BYTE&&(z=ae===it?e.SRGB8_ALPHA8:e.RGBA8),X===e.UNSIGNED_SHORT&&ue&&(z=ue.RGBA16_EXT),X===e.SHORT&&ue&&(z=ue.RGBA16_SNORM_EXT),X===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),X===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function m(C,M){let X;return C?M===null||M===Li||M===na?X=e.DEPTH24_STENCIL8:M===ui?X=e.DEPTH32F_STENCIL8:M===Da&&(X=e.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===na?X=e.DEPTH_COMPONENT24:M===ui?X=e.DEPTH_COMPONENT32F:M===Da&&(X=e.DEPTH_COMPONENT16),X}function S(C,M){return P(C)===!0||C.isFramebufferTexture&&C.minFilter!==St&&C.minFilter!==ei?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function R(C){let M=new WeakRef(C);r.get(C).__ref=M,v.add(M),_.register(C,M,M)}function F(C){let M=r.get(C).__ref;M!==void 0&&(v.delete(M),_.unregister(M))}function A(C){U(C.target)}function N(C){E(C.target)}function U(C){C.removeEventListener("dispose",A),F(C),D(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&d.delete(C)}function E(C){C.removeEventListener("dispose",N),F(C),Y(C)}function I(){for(let C of v){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?E(M):U(M))}v.clear(),d.clear()}function D(C){let M=r.get(C);if(M.__webglInit===void 0)return;let X=C.source,re=p.get(X);if(re){let Q=re[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&O(C),Object.keys(re).length===0&&p.delete(X)}r.remove(C)}function O(C){let M=r.get(C);e.deleteTexture(M.__webglTexture);let X=C.source,re=p.get(X);delete re[M.__cacheKey],s.memory.textures--}function Y(C){let M=r.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let X=C.depthTexture;if(X&&X.renderTarget===C&&U(X),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let de=0;de<M.__webglFramebuffer[Q].length;de++)e.deleteFramebuffer(M.__webglFramebuffer[Q][de]);else e.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)e.deleteFramebuffer(M.__webglFramebuffer[Q]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let re=C.textures;for(let Q=0,de=re.length;Q<de;Q++){let ue=r.get(re[Q]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),s.memory.textures--),r.remove(re[Q])}r.remove(C)}let V=0;function q(){V=0}function se(){return V}function xe(C){V=C}function Z(){let C=V;return C>=a.maxTextures&&ke("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+a.maxTextures),V+=1,C}function te(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function ge(C,M){let X=r.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&X.__version!==C.version){let re=C.image;if(re===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{at(X,C,M);return}}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,X.__webglTexture,e.TEXTURE0+M)}function Ae(C,M){let X=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){at(X,C,M);return}else C.isExternalTexture&&(X.__webglTexture=C.sourceTexture?C.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,X.__webglTexture,e.TEXTURE0+M)}function Te(C,M){let X=r.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){at(X,C,M);return}i.bindTexture(e.TEXTURE_3D,X.__webglTexture,e.TEXTURE0+M)}function he(C,M){let X=r.get(C);if(C.version>0&&X.__version!==C.version){Dt(X,C,M);return}i.bindTexture(e.TEXTURE_CUBE_MAP,X.__webglTexture,e.TEXTURE0+M)}let Ge={[oo]:e.REPEAT,[ji]:e.CLAMP_TO_EDGE,[lo]:e.MIRRORED_REPEAT},Ue={[St]:e.NEAREST,[bs]:e.NEAREST_MIPMAP_NEAREST,[ql]:e.NEAREST_MIPMAP_LINEAR,[ei]:e.LINEAR,[Ed]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},Re={[Rd]:e.NEVER,[Mc]:e.ALWAYS,[Cd]:e.LESS,[vc]:e.LEQUAL,[Pd]:e.EQUAL,[_c]:e.GEQUAL,[Ld]:e.GREATER,[Dd]:e.NOTEQUAL};function et(C,M){let X=M.magFilter,re=M.minFilter;if(M.type===ui&&M.format!==Ki&&M.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((X!==St||re!==St&&re!==bs)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=St,re=re!==St&&re!==ei&&M.mipmaps.length>0?bs:St),e.texParameteri(C,e.TEXTURE_WRAP_S,Ge[M.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ge[M.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ge[M.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Ue[X]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Ue[re]),M.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Re[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===St||M.minFilter!==ql&&M.minFilter!==aa||M.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||r.get(M).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),r.get(M).__currentAnisotropy=M.anisotropy}}}function wt(C,M){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",A),R(M));let re=M.source,Q=p.get(re);Q===void 0&&(Q={},p.set(re,Q));let de=te(M);if(de!==C.__cacheKey){Q[de]===void 0&&(Q[de]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,X=!0),Q[de].usedTimes++;let ue=Q[C.__cacheKey];ue!==void 0&&(Q[C.__cacheKey].usedTimes--,ue.usedTimes===0&&O(M)),C.__cacheKey=de,C.__webglTexture=Q[de].texture}return X}function pt(C,M,X){return Math.floor(Math.floor(C/X)/M)}function ft(C,M,X,re){let Q=C.updateRanges;if(Q.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,X,re,M.data);else{Q.sort((_e,Pe)=>_e.start-Pe.start);let de=0;for(let _e=1;_e<Q.length;_e++){let Pe=Q[de],L=Q[_e],ne=Pe.start+Pe.count,ee=pt(L.start,M.width,4),le=pt(Pe.start,M.width,4);L.start<=ne+1&&ee===le&&pt(L.start+L.count-1,M.width,4)===ee?Pe.count=Math.max(Pe.count,L.start+L.count-Pe.start):(++de,Q[de]=L)}Q.length=de+1;let ue=i.getParameter(e.UNPACK_ROW_LENGTH),z=i.getParameter(e.UNPACK_SKIP_PIXELS),ae=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let _e=0,Pe=Q.length;_e<Pe;_e++){let L=Q[_e],ne=Math.floor(L.start/4),ee=Math.ceil(L.count/4),le=ne%M.width,Se=Math.floor(ne/M.width),ve=ee;i.pixelStorei(e.UNPACK_SKIP_PIXELS,le),i.pixelStorei(e.UNPACK_SKIP_ROWS,Se),i.texSubImage2D(e.TEXTURE_2D,0,le,Se,ve,1,X,re,M.data)}C.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,ue),i.pixelStorei(e.UNPACK_SKIP_PIXELS,z),i.pixelStorei(e.UNPACK_SKIP_ROWS,ae)}}function at(C,M,X){let re=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(re=e.TEXTURE_3D);let Q=wt(C,M),de=M.source;i.bindTexture(re,C.__webglTexture,e.TEXTURE0+X);let ue=r.get(de);if(de.version!==ue.__version||Q===!0){if(i.activeTexture(e.TEXTURE0+X),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){let ie=$e.getPrimaries($e.workingColorSpace),Le=M.colorSpace===dr?null:$e.getPrimaries(M.colorSpace),je=M.colorSpace===dr||ie===Le?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let z=b(M.image,!1,a.maxTextureSize);z=He(M,z);let ae=n.convert(M.format,M.colorSpace),_e=n.convert(M.type),Pe=w(M.internalFormat,ae,_e,M.normalized,M.colorSpace,M.isVideoTexture);et(re,M);let L,ne=M.mipmaps,ee=M.isVideoTexture!==!0,le=ue.__version===void 0||Q===!0,Se=de.dataReady,ve=S(M,z);if(M.isDepthTexture)Pe=m(M.format===Xi,M.type),le&&(ee?i.texStorage2D(e.TEXTURE_2D,1,Pe,z.width,z.height):i.texImage2D(e.TEXTURE_2D,0,Pe,z.width,z.height,0,ae,_e,null));else if(M.isDataTexture)if(ne.length>0){ee&&le&&i.texStorage2D(e.TEXTURE_2D,ve,Pe,ne[0].width,ne[0].height);for(let ie=0,Le=ne.length;ie<Le;ie++)L=ne[ie],ee?Se&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,L.width,L.height,ae,_e,L.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,L.width,L.height,0,ae,_e,L.data);M.generateMipmaps=!1}else ee?(le&&i.texStorage2D(e.TEXTURE_2D,ve,Pe,z.width,z.height),Se&&ft(M,z,ae,_e)):i.texImage2D(e.TEXTURE_2D,0,Pe,z.width,z.height,0,ae,_e,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ee&&le&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Pe,ne[0].width,ne[0].height,z.depth);for(let ie=0,Le=ne.length;ie<Le;ie++)if(L=ne[ie],M.format!==Ci)if(ae!==null)if(ee){if(Se)if(M.layerUpdates.size>0){let je=Lh(L.width,L.height,M.format,M.type);for(let De of M.layerUpdates){let Me=L.data.subarray(De*je/L.data.BYTES_PER_ELEMENT,(De+1)*je/L.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,De,L.width,L.height,1,ae,Me)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,L.width,L.height,z.depth,ae,L.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,L.width,L.height,z.depth,0,L.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Se&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ie,0,0,0,L.width,L.height,z.depth,ae,_e,L.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ie,Pe,L.width,L.height,z.depth,0,ae,_e,L.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ee&&le&&i.texStorage2D(e.TEXTURE_2D,ve,Pe,ne[0].width,ne[0].height);for(let ie=0,Le=ne.length;ie<Le;ie++)L=ne[ie],M.format!==Ci?ae!==null?ee?Se&&i.compressedTexSubImage2D(e.TEXTURE_2D,ie,0,0,L.width,L.height,ae,L.data):i.compressedTexImage2D(e.TEXTURE_2D,ie,Pe,L.width,L.height,0,L.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Se&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,L.width,L.height,ae,_e,L.data):i.texImage2D(e.TEXTURE_2D,ie,Pe,L.width,L.height,0,ae,_e,L.data)}else if(M.isDataArrayTexture)if(ee){if(le&&i.texStorage3D(e.TEXTURE_2D_ARRAY,ve,Pe,z.width,z.height,z.depth),Se)if(M.layerUpdates.size>0){let ie=Lh(z.width,z.height,M.format,M.type);for(let Le of M.layerUpdates){let je=z.data.subarray(Le*ie/z.data.BYTES_PER_ELEMENT,(Le+1)*ie/z.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Le,z.width,z.height,1,ae,_e,je)}M.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ae,_e,z.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,Pe,z.width,z.height,z.depth,0,ae,_e,z.data);else if(M.isData3DTexture)ee?(le&&i.texStorage3D(e.TEXTURE_3D,ve,Pe,z.width,z.height,z.depth),Se&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ae,_e,z.data)):i.texImage3D(e.TEXTURE_3D,0,Pe,z.width,z.height,z.depth,0,ae,_e,z.data);else if(M.isFramebufferTexture){if(le)if(ee)i.texStorage2D(e.TEXTURE_2D,ve,Pe,z.width,z.height);else{let ie=z.width,Le=z.height;for(let je=0;je<ve;je++)i.texImage2D(e.TEXTURE_2D,je,Pe,ie,Le,0,ae,_e,null),ie>>=1,Le>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ie=e.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),z.hasAttribute("drawable")||z.setAttribute("drawable",""),z.parentNode!==ie){ie.appendChild(z),d.add(M),ie.onpaint=Me=>{let Je=Me.changedElements;for(let nt of d)Je.includes(nt.image)&&(nt.needsUpdate=!0)},ie.requestPaint();return}let Le;try{Le=ie.getElementImageDefaultSize(z)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;ie.requestPaint();return}let je=Math.ceil(Le.width),De=Math.ceil(Le.height);if(je===0||De===0)return;(le||C.__width!==je||C.__height!==De)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,je,De,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=je,C.__height=De),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,z,{width:je,height:De}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ee&&le){let ie=Gt(ne[0]);i.texStorage2D(e.TEXTURE_2D,ve,Pe,ie.width,ie.height)}for(let ie=0,Le=ne.length;ie<Le;ie++)L=ne[ie],ee?Se&&i.texSubImage2D(e.TEXTURE_2D,ie,0,0,ae,_e,L):i.texImage2D(e.TEXTURE_2D,ie,Pe,ae,_e,L);M.generateMipmaps=!1}else if(ee){if(le){let ie=Gt(z);i.texStorage2D(e.TEXTURE_2D,ve,Pe,ie.width,ie.height)}Se&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ae,_e,z)}else i.texImage2D(e.TEXTURE_2D,0,Pe,ae,_e,z);P(M)&&M.mipmapsAutoUpdate===!0&&y(re),ue.__version=de.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Dt(C,M,X){if(M.image.length!==6)return;let re=wt(C,M),Q=M.source;i.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+X);let de=r.get(Q);if(Q.version!==de.__version||re===!0){i.activeTexture(e.TEXTURE0+X);let ue=$e.getPrimaries($e.workingColorSpace),z=M.colorSpace===dr?null:$e.getPrimaries(M.colorSpace),ae=M.colorSpace===dr||ue===z?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let _e=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,L=[];for(let Me=0;Me<6;Me++)!_e&&!Pe?L[Me]=b(M.image[Me],!0,a.maxCubemapSize):L[Me]=Pe?M.image[Me].image:M.image[Me],L[Me]=He(M,L[Me]);let ne=L[0],ee=n.convert(M.format,M.colorSpace),le=n.convert(M.type),Se=w(M.internalFormat,ee,le,M.normalized,M.colorSpace),ve=M.isVideoTexture!==!0,ie=de.__version===void 0||re===!0,Le=Q.dataReady,je=S(M,ne);et(e.TEXTURE_CUBE_MAP,M);let De;if(M.isDepthTexture){if(Se=m(M.format===Xi,M.type),ie)if(ve)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Me=0;Me<6;Me++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,ne.width,ne.height,0,ee,le,null)}else if(_e){ve&&ie&&i.texStorage2D(e.TEXTURE_CUBE_MAP,je,Se,ne.width,ne.height);for(let Me=0;Me<6;Me++){De=L[Me].mipmaps;for(let Je=0;Je<De.length;Je++){let nt=De[Je];M.format!==Ci?ee!==null?ve?Le&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,nt.width,nt.height,ee,nt.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Se,nt.width,nt.height,0,nt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,0,0,nt.width,nt.height,ee,le,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je,Se,nt.width,nt.height,0,ee,le,nt.data)}}}else{if(De=M.mipmaps,ve&&ie){De.length>0&&je++;let Me=Gt(L[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,je,Se,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Pe){ve?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,L[Me].width,L[Me].height,ee,le,L[Me].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,L[Me].width,L[Me].height,0,ee,le,L[Me].data);for(let Je=0;Je<De.length;Je++){let nt=De[Je].image[Me].image;ve?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,nt.width,nt.height,ee,le,nt.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Se,nt.width,nt.height,0,ee,le,nt.data)}}else{ve?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ee,le,L[Me]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,Se,ee,le,L[Me]);for(let Je=0;Je<De.length;Je++){let nt=De[Je];ve?Le&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,0,0,ee,le,nt.image[Me]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Je+1,Se,ee,le,nt.image[Me])}}}P(M)&&M.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),de.__version=Q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function lt(C,M,X,re,Q,de){let ue=n.convert(X.format,X.colorSpace),z=n.convert(X.type),ae=w(X.internalFormat,ue,z,X.normalized,X.colorSpace),_e=r.get(M),Pe=r.get(X);if(Pe.__renderTarget=M,!_e.__hasExternalTextures){let L=Math.max(1,M.width>>de),ne=Math.max(1,M.height>>de);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?i.texImage3D(Q,de,ae,L,ne,M.depth,0,ue,z,null):i.texImage2D(Q,de,ae,L,ne,0,ue,z,null)}i.bindFramebuffer(e.FRAMEBUFFER,C),ht(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,0,ce(M)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,Q,Pe.__webglTexture,de),i.bindFramebuffer(e.FRAMEBUFFER,null)}function At(C,M,X){if(e.bindRenderbuffer(e.RENDERBUFFER,C),M.depthBuffer){let re=M.depthTexture,Q=re&&re.isDepthTexture?re.type:null,de=m(M.stencilBuffer,Q),ue=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ht(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(M),de,M.width,M.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(M),de,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,de,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,C)}else{let re=M.textures;for(let Q=0;Q<re.length;Q++){let de=re[Q],ue=n.convert(de.format,de.colorSpace),z=n.convert(de.type),ae=w(de.internalFormat,ue,z,de.normalized,de.colorSpace);ht(M)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ce(M),ae,M.width,M.height):X?e.renderbufferStorageMultisample(e.RENDERBUFFER,ce(M),ae,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ae,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function zt(C,M,X){let re=M.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=r.get(M.depthTexture);Q.__renderTarget=M;let de=re?M.depthTexture.image[0]:M.depthTexture.image;(!Q.__webglTexture||de.width!==M.width||de.height!==M.height)&&(de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0),re?he(M.depthTexture,0):ge(M.depthTexture,0);let ue=Q.__webglTexture,z=ce(M),ae=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+X:e.TEXTURE_2D,_e=M.depthTexture.format===Xi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ki)ht(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ae,ue,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,_e,ae,ue,0);else if(M.depthTexture.format===Xi)ht(M)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,ae,ue,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,_e,ae,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $t(C){let M=r.get(C),X=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let re=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),re){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,re.removeEventListener("dispose",Q)};re.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=re}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)zt(M.__webglFramebuffer[re],C,re);else C.texture.mipmaps.length>0?zt(M.__webglFramebuffer[0],C,0):zt(M.__webglFramebuffer,C,0);else if(X){M.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[re]),M.__webglDepthbuffer[re]===void 0)M.__webglDepthbuffer[re]=e.createRenderbuffer(),At(M.__webglDepthbuffer[re],C,!1);else{let Q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,de)}}else if(C.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),At(M.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Q),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,Q)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function di(C,M,X){let re=r.get(C);M!==void 0&&lt(re.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),X!==void 0&&$t(C)}function H(C){let M=C.texture,X=r.get(C),re=r.get(M);C.addEventListener("dispose",N),R(C);let Q=C.textures,de=C.isWebGLCubeRenderTarget===!0,ue=Q.length>1;if(ue||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=M.version,s.memory.textures++),de){X.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps.length>0){X.__webglFramebuffer[z]=[];for(let ae=0;ae<M.mipmaps.length;ae++)X.__webglFramebuffer[z][ae]=e.createFramebuffer()}else X.__webglFramebuffer[z]=e.createFramebuffer()}else{if(M.mipmaps.length>0){X.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)X.__webglFramebuffer[z]=e.createFramebuffer()}else X.__webglFramebuffer=e.createFramebuffer();if(ue)for(let z=0,ae=Q.length;z<ae;z++){let _e=r.get(Q[z]);_e.__webglTexture===void 0&&(_e.__webglTexture=e.createTexture(),s.memory.textures++)}if(C.samples>0&&ht(C)===!1){X.__webglMultisampledFramebuffer=e.createFramebuffer(),X.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let z=0;z<Q.length;z++){let ae=Q[z];X.__webglColorRenderbuffer[z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,X.__webglColorRenderbuffer[z]);let _e=n.convert(ae.format,ae.colorSpace),Pe=n.convert(ae.type),L=w(ae.internalFormat,_e,Pe,ae.normalized,ae.colorSpace,C.isXRRenderTarget===!0),ne=ce(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,L,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+z,e.RENDERBUFFER,X.__webglColorRenderbuffer[z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=e.createRenderbuffer(),At(X.__webglDepthRenderbuffer,C,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),et(e.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)lt(X.__webglFramebuffer[z][ae],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,ae);else lt(X.__webglFramebuffer[z],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);P(M)?y(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}else if(ue){for(let z=0,ae=Q.length;z<ae;z++){let _e=Q[z],Pe=r.get(_e),L=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(L,Pe.__webglTexture),et(L,_e),lt(X.__webglFramebuffer,C,_e,e.COLOR_ATTACHMENT0+z,L,0),P(_e)&&y(L)}i.unbindTexture()}else{let z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(z,re.__webglTexture),et(z,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)lt(X.__webglFramebuffer[ae],C,M,e.COLOR_ATTACHMENT0,z,ae);else lt(X.__webglFramebuffer,C,M,e.COLOR_ATTACHMENT0,z,0);P(M)?y(z):M.mipmaps.length>0&&e.texParameteri(z,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),i.unbindTexture()}C.depthBuffer&&$t(C)}function pi(C){let M=C.textures;for(let X=0,re=M.length;X<re;X++){let Q=M[X];if(P(Q)&&Q.mipmapsAutoUpdate===!0){let de=T(C),ue=r.get(Q).__webglTexture;i.bindTexture(de,ue),y(de),i.unbindTexture()}}}let rt=[];function Nt(C){if(C.samples>0){if(ht(C)===!1){let M=C.textures,X=C.width,re=C.height,Q=e.COLOR_BUFFER_BIT,de=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=r.get(C),z=M.length>1;if(z)for(let ae=0;ae<M.length;ae++)i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ae=0;ae<M.length;ae++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let _e=r.get(M[ae]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,X,re,0,0,X,re,Q,e.NEAREST),o===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+ae),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&rt.push(de),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),z)for(let ae=0;ae<M.length;ae++){i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let _e=r.get(M[ae]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ae,e.TEXTURE_2D,_e,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&o){let M=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function ce(C){return Math.min(a.maxSamples,C.samples)}function ht(C){let M=r.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(C){let M=s.render.frame;c.get(C)!==M&&(c.set(C,M),C.update())}function He(C,M){let X=C.colorSpace,re=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==sa&&X!==dr&&($e.getTransfer(X)===it?(re!==Ci||Q!==ci)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",X)),M}function Gt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=q,this.getTextureUnits=se,this.setTextureUnits=xe,this.setTexture2D=ge,this.setTexture2DArray=Ae,this.setTexture3D=Te,this.setTextureCube=he,this.rebindTextures=di,this.setupRenderTarget=H,this.updateRenderTargetMipmap=pi,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=$t,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=ht,this.dispose=I}function Iv(e,t){function i(r,a=dr){let n,s=$e.getTransfer(a);if(r===ci)return e.UNSIGNED_BYTE;if(r===jo)return e.UNSIGNED_SHORT_4_4_4_4;if(r===qo)return e.UNSIGNED_SHORT_5_5_5_1;if(r===pc)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===fc)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===uc)return e.BYTE;if(r===dc)return e.SHORT;if(r===Da)return e.UNSIGNED_SHORT;if(r===Xo)return e.INT;if(r===Li)return e.UNSIGNED_INT;if(r===ui)return e.FLOAT;if(r===Di)return e.HALF_FLOAT;if(r===mc)return e.ALPHA;if(r===gc)return e.RGB;if(r===Ci)return e.RGBA;if(r===Ki)return e.DEPTH_COMPONENT;if(r===Xi)return e.DEPTH_STENCIL;if(r===Yo)return e.RED;if(r===$o)return e.RED_INTEGER;if(r===Dr)return e.RG;if(r===Ko)return e.RG_INTEGER;if(r===Jo)return e.RGBA_INTEGER;if(r===Bn||r===kn||r===zn||r===Gn)if(s===it)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===Bn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===kn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Gn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===Bn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===kn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Gn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ho||r===co||r===uo||r===po)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===ho)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===co)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uo)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===po)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===fo||r===mo||r===go||r===vo||r===_o||r===Wn||r===Mo)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===fo||r===mo)return s===it?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===go)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===vo)return n.COMPRESSED_R11_EAC;if(r===_o)return n.COMPRESSED_SIGNED_R11_EAC;if(r===Wn)return n.COMPRESSED_RG11_EAC;if(r===Mo)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===xo||r===So||r===yo||r===To||r===Eo||r===bo||r===wo||r===Ao||r===Ro||r===Co||r===Po||r===Lo||r===Do||r===No)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===xo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===So)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===yo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===To)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Eo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ao)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ro)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Co)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Po)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lo)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Do)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===No)return s===it?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Uo||r===Io||r===Oo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Uo)return s===it?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Io)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Oo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Fo||r===Bo||r===Xn||r===ko)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Fo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===Bo)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ko)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===na?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Hc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:Ov,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kv=class extends Nr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",l=1,o=null,h=null,c=null,d=null,u=null,p=null,v=typeof XRWebGLBinding<"u",_=new Bv,g={},f=t.getContextAttributes(),b=null,P=null,y=[],T=[],w=new Ke,m=null,S=null,R=new ni;R.viewport=new yt;let F=new ni;F.viewport=new yt;let A=[R,F],N=new Op,U=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let te=y[Z];return te===void 0&&(te=new Fs,y[Z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Z){let te=y[Z];return te===void 0&&(te=new Fs,y[Z]=te),te.getGripSpace()},this.getHand=function(Z){let te=y[Z];return te===void 0&&(te=new Fs,y[Z]=te),te.getHandSpace()};function I(Z){let te=T.indexOf(Z.inputSource);if(te===-1)return;let ge=y[te];ge!==void 0&&(ge.update(Z.inputSource,Z.frame,o||n),ge.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){r.removeEventListener("select",I),r.removeEventListener("selectstart",I),r.removeEventListener("selectend",I),r.removeEventListener("squeeze",I),r.removeEventListener("squeezestart",I),r.removeEventListener("squeezeend",I),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",O);for(let Z=0;Z<y.length;Z++){let te=T[Z];te!==null&&(T[Z]=null,y[Z].disconnect(te))}U=null,E=null,_.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(b),u=null,d=null,c=null,r=null,P=null,xe.stop(),i.isPresenting=!1,e.setPixelRatio(m),e.setSize(w.width,w.height,!1),S!==null){let Z=S.camera;Z.fov=S.fov,Z.zoom=S.zoom,Z.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||n},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",I),r.addEventListener("selectstart",I),r.addEventListener("selectend",I),r.addEventListener("squeeze",I),r.addEventListener("squeezestart",I),r.addEventListener("squeezeend",I),r.addEventListener("end",D),r.addEventListener("inputsourceschange",O),f.xrCompatible!==!0&&await t.makeXRCompatible(),m=e.getPixelRatio(),e.getSize(w),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ge=null,Ae=null;f.depth&&(Ae=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=f.stencil?Xi:Ki,ge=f.stencil?na:Li);let Te={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),P=new Pi(d.textureWidth,d.textureHeight,{format:Ci,type:ci,depthTexture:new la(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),P=new Pi(u.framebufferWidth,u.framebufferHeight,{format:Ci,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),o=null,n=await r.requestReferenceSpace(s),xe.setContext(r),xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(Z){for(let te=0;te<Z.removed.length;te++){let ge=Z.removed[te],Ae=T.indexOf(ge);Ae>=0&&(T[Ae]=null,y[Ae].disconnect(ge))}for(let te=0;te<Z.added.length;te++){let ge=Z.added[te],Ae=T.indexOf(ge);if(Ae===-1){for(let he=0;he<y.length;he++)if(he>=T.length){T.push(ge),Ae=he;break}else if(T[he]===null){T[he]=ge,Ae=he;break}if(Ae===-1)break}let Te=y[Ae];Te&&Te.connect(ge)}}function Y(Z,te){te===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(te.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let te=Z.near,ge=Z.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),N.near=F.near=R.near=te,N.far=F.far=R.far=ge,(U!==N.near||E!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,E=N.far),N.layers.mask=Z.layers.mask|6,R.layers.mask=N.layers.mask&-5,F.layers.mask=N.layers.mask&-3;let Ae=Z.parent,Te=N.cameras;Y(N,Ae);for(let he=0;he<Te.length;he++)Y(Te[he],Ae);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),S===null&&Z.isPerspectiveCamera&&(S={camera:Z,fov:Z.fov,zoom:Z.zoom}),V(Z,N,Ae)};function V(Z,te,ge){ge===null?Z.matrix.copy(te.matrixWorld):(Z.matrix.copy(ge.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(te.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(te.projectionMatrix),Z.projectionMatrixInverse.copy(te.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Go*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(Z){return g[Z]};let q=null;function se(Z,te){if(h=te.getViewerPose(o||n),p=te,h!==null){let ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(P,u.framebuffer),e.setRenderTarget(P));let Ae=!1;ge.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let he=0;he<ge.length;he++){let Ge=ge[he],Ue=null;if(u!==null)Ue=u.getViewport(Ge);else{let et=c.getViewSubImage(d,Ge);Ue=et.viewport,he===0&&(e.setRenderTargetTextures(P,et.colorTexture,et.depthStencilTexture),e.setRenderTarget(P))}let Re=A[he];Re===void 0&&(Re=new ni,Re.layers.enable(he),Re.viewport=new yt,A[he]=Re),Re.matrix.fromArray(Ge.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ge.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),he===0&&(N.matrix.copy(Re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(Re)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();let he=c.getDepthInformation(ge[0]);he&&he.isValid&&he.texture&&_.init(he,r.renderState)}if(Te&&Te.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let he=0;he<ge.length;he++){let Ge=ge[he].camera;if(Ge){let Ue=g[Ge];Ue||(Ue=new Hc,g[Ge]=Ue);let Re=c.getCameraImage(Ge);Ue.sourceTexture=Re}}}}for(let ge=0;ge<y.length;ge++){let Ae=T[ge],Te=y[ge];Ae!==null&&Te!==void 0&&Te.update(Ae,te,o||n)}q&&q(Z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),p=null}let xe=new Jc;xe.setAnimationLoop(se),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},zv=new ut,hu=new ze;hu.set(-1,0,0,0,1,0,0,0,1);function Gv(e,t){function i(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function r(g,f){f.color.getRGB(g.fogColor.value,qc(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,b,P,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(g,f):f.isMeshLambertMaterial?(n(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(g,f),d(g,f)):f.isMeshPhongMaterial?(n(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(n(g,f),v(g,f)):f.isMeshDepthMaterial?n(g,f):f.isMeshDistanceMaterial?(n(g,f),_(g,f)):f.isMeshNormalMaterial?n(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&l(g,f)):f.isPointsMaterial?o(g,f,b,P):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,i(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===qt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,i(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===qt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,i(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,i(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),P=b.envMap,y=b.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(hu),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform))}function l(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function o(g,f,b,P){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=P*.5,f.map&&(g.map.value=f.map,i(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,i(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,i(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Hv(e,t,i,r){let a={},n={};function s(b,P){let y=P.program;r.uniformBlockBinding(b,y,a[b.id])}function l(b,P){let y=a[b.id];y===void 0&&(v(b),y=o(b),a[b.id]=y,b.addEventListener("dispose",g));let T=P.program;r.updateUBOMapping(b,T);let w=t.render.frame;n[b.id]!==w&&(h(b),n[b.id]=w)}function o(b){let P=e.createBuffer(),y=b.__size,T=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,P),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),P}function h(b){let P=a[b.id],y=b.uniforms,T=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,P);for(let w=0,m=y.length;w<m;w++){let S=y[w];if(Array.isArray(S))for(let R=0,F=S.length;R<F;R++)c(S[R],w,R,T);else c(S,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(b,P,y,T){if(u(b,P,y,T)===!0){let w=b.__offset,m=b.value;if(Array.isArray(m)){let S=0;for(let R=0;R<m.length;R++){let F=m[R],A=_(F,!0);d(F,b.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,b.__data)}}function d(b,P,y){typeof b=="number"||typeof b=="boolean"?P[y]=b:b.isMatrix3?(P[y]=b.elements[0],P[y+1]=b.elements[1],P[y+2]=b.elements[2],P[y+3]=0,P[y+4]=b.elements[3],P[y+5]=b.elements[4],P[y+6]=b.elements[5],P[y+7]=0,P[y+8]=b.elements[6],P[y+9]=b.elements[7],P[y+10]=b.elements[8],P[y+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-y),y):b.toArray(P,y)}function u(b,P,y,T){let w=b.value,m=P+"_"+y;if(Array.isArray(w)){T[m]===void 0&&(T[m]=[]);let S=T[m],R=!1;for(let F=0;F<w.length;F++)p(w[F],S,F)===!0&&(R=!0);return R}return p(w,T,m)}function p(b,P,y){if(P[y]===void 0)return typeof b=="number"||typeof b=="boolean"?P[y]=b:ArrayBuffer.isView(b)?P[y]=b.slice():P[y]=b.clone(),!0;{let T=P[y];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return P[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function v(b){let P=b.uniforms,y=0,T=16;for(let m=0,S=P.length;m<S;m++){let R=Array.isArray(P[m])?P[m]:[P[m]];for(let F=0,A=R.length;F<A;F++){let N=R[F],U=Array.isArray(N.value)?N.value:[N.value],E=Array.isArray(P[m])||Array.isArray(N.value),I=y;for(let O=0,Y=U.length;O<Y;O++){let V=U[O],q=_(V,E),se=y%T,xe=se%q.boundary,Z=se+xe;y+=xe,Z!==0&&T-Z<q.storage&&(y+=T-Z),O===0&&(I=y),y+=q.storage}let D=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new D((y-I)/Float32Array.BYTES_PER_ELEMENT),N.__offset=I}}let w=y%T;return w>0&&(y+=T-w),b.__size=y,b.__cache={},this}function _(b,P){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(b){let P=b.target;P.removeEventListener("dispose",g),e.deleteBuffer(a[P.id]),delete a[P.id],delete n[P.id]}function f(){for(let b in a)e.deleteBuffer(a[b]);a={},n={}}return{bind:s,update:l,dispose:f}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function Wv(){return Ai===null&&(Ai=new Oc(Vv,16,16,Dr,Di),Ai.name="DFG_LUT",Ai.minFilter=ei,Ai.magFilter=ei,Ai.wrapS=ji,Ai.wrapT=ji,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var cu=class{constructor(e={}){let{canvas:t=Fd(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:u=ci}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=n;let v=u,_=new Set([Jo,Ko,$o]),g=new Set([ci,Li,Da,na,jo,qo]),f=new Uint32Array(4),b=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,T=null,w=[],m=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,A=null,N=null,U=null,E=null;this._outputColorSpace=hi;let I=0,D=0,O=null,Y=-1,V=null,q=new yt,se=new yt,xe=null,Z=new Ne(0),te=0,ge=t.width,Ae=t.height,Te=1,he=null,Ge=null,Ue=new yt(0,0,ge,Ae),Re=new yt(0,0,ge,Ae),et=!1,wt=new Kn,pt=new pp,ft=!1,at=!1,Dt=new ut,lt=new $,At=new yt,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function di(){return O===null?Te:1}let H=i;function pi(x,B){return t.getContext(x,B)}let rt,Nt,ce,ht,Oe,He,Gt,C,M,X,re,Q,de,ue,z,ae,_e,Pe,L,ne,ee,le,Se;try{let x={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){let B="webgl2";if(H=pi(B,x),H===null)throw pi(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ve()}catch(x){throw t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),Be("WebGLRenderer: "+x.message),x}function ve(){rt=new Yg(H),rt.init(),ee=new Iv(H,rt),Nt=new Fg(H,rt,e,ee),ce=new Nv(H,rt),Nt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),N=H.createFramebuffer(),U=H.createFramebuffer(),E=H.createFramebuffer(),ht=new Jg(H),Oe=new Mv,He=new Uv(H,rt,ce,Oe,Nt,ee,ht),Gt=new qg(R),C=new Yp(H),le=new Ig(H,C),M=new $g(H,C,ht,le),X=new Qg(H,M,C,le,ht),Pe=new Zg(H,Nt,He),z=new Bg(Oe),re=new _v(R,Gt,rt,Nt,le,z),Q=new Gv(R,Oe),de=new Sv,ue=new Av(rt),_e=new Ug(R,Gt,ce,X,p,l),ae=new Dv(R,X,Nt),Se=new Hv(H,ht,Nt,ce),L=new Og(H,rt,ht),ne=new Kg(H,rt,ht),ht.programs=re.programs,R.capabilities=Nt,R.extensions=rt,R.properties=Oe,R.renderLists=de,R.shadowMap=ae,R.state=ce,R.info=ht}v!==ci&&(S=new t0(v,t.width,t.height,s,r,a));let ie=new kv(R,H);this.xr=ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let x=rt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=rt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(x){x===void 0||x===Te||(Te=x,this.setSize(ge,Ae,!1))},this.getSize=function(x){return x.set(ge,Ae)},this.setSize=function(x,B,K=!0){if(ie.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=x,Ae=B,t.width=Math.floor(x*Te),t.height=Math.floor(B*Te),K===!0&&(t.style.width=x+"px",t.style.height=B+"px"),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.getDrawingBufferSize=function(x){return x.set(ge*Te,Ae*Te).floor()},this.setDrawingBufferSize=function(x,B,K){ge=x,Ae=B,Te=K,t.width=Math.floor(x*K),t.height=Math.floor(B*K),S!==null&&S.setSize(t.width,t.height),this.setViewport(0,0,x,B)},this.setEffects=function(x){if(v===ci){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let B=0;B<x.length;B++)if(x[B].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(q)},this.getViewport=function(x){return x.copy(Ue)},this.setViewport=function(x,B,K,j){x.isVector4?Ue.set(x.x,x.y,x.z,x.w):Ue.set(x,B,K,j),ce.viewport(q.copy(Ue).multiplyScalar(di()).round())},this.getScissor=function(x){return x.copy(Re)},this.setScissor=function(x,B,K,j){x.isVector4?Re.set(x.x,x.y,x.z,x.w):Re.set(x,B,K,j),ce.scissor(se.copy(Re).multiplyScalar(di()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(x){ce.setScissorTest(et=x)},this.setOpaqueSort=function(x){he=x},this.setTransparentSort=function(x){Ge=x},this.getClearColor=function(x){return x.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(x=!0,B=!0,K=!0){let j=0;if(x){let W=!1;if(O!==null){let oe=O.texture.format;W=_.has(oe)}if(W){let oe=O.texture.type,fe=g.has(oe),pe=_e.getClearColor(),ye=_e.getClearAlpha(),Fe=pe.r,We=pe.g,Ze=pe.b;fe?(f[0]=Fe,f[1]=We,f[2]=Ze,f[3]=ye,H.clearBufferuiv(H.COLOR,0,f)):(b[0]=Fe,b[1]=We,b[2]=Ze,b[3]=ye,H.clearBufferiv(H.COLOR,0,b))}else j|=H.COLOR_BUFFER_BIT}B&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),A=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",De,!1),S!==null&&S.dispose(),_e.dispose(),de.dispose(),ue.dispose(),He.dispose(),Oe.dispose(),Gt.dispose(),X.dispose(),M.dispose(),le.dispose(),Se.dispose(),re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",yl),ie.removeEventListener("sessionend",Tl),xr.stop()};function Le(x){x.preventDefault(),th("WebGLRenderer: Context Lost."),F=!0}function je(){th("WebGLRenderer: Context Restored."),F=!1;let x=ht.autoReset,B=ae.enabled,K=ae.autoUpdate,j=ae.needsUpdate,W=ae.type;ve(),ht.autoReset=x,ae.enabled=B,ae.autoUpdate=K,ae.needsUpdate=j,ae.type=W}function De(x){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Me(x){let B=x.target;B.removeEventListener("dispose",Me),Je(B)}function Je(x){nt(x),Oe.remove(x)}function nt(x){let B=Oe.get(x).programs;B!==void 0&&(B.forEach(function(K){re.releaseProgram(K)}),(x.isShaderMaterial||x.isNodeMaterial)&&re.releaseShaderCache(x))}this.renderBufferDirect=function(x,B,K,j,W,oe){B===null&&(B=zt);let fe=W.isMesh&&W.matrixWorld.determinantAffine()<0,pe=ku(x,B,K,j,W);ce.setMaterial(j,fe);let ye=K.index,Fe=1;if(j.wireframe===!0){if(ye=M.getWireframeAttribute(K),ye===void 0)return;Fe=2}let We=K.drawRange,Ze=K.attributes.position,be=We.start*Fe,tt=(We.start+We.count)*Fe;oe!==null&&(be=Math.max(be,oe.start*Fe),tt=Math.min(tt,(oe.start+oe.count)*Fe)),ye!==null?(be=Math.max(be,0),tt=Math.min(tt,ye.count)):Ze!=null&&(be=Math.max(be,0),tt=Math.min(tt,Ze.count));let vt=tt-be;if(vt<0||vt===1/0)return;le.setup(W,j,pe,K,ye);let st,ct=L;if(ye!==null&&(st=C.get(ye),ct=ne,ct.setIndex(st)),W.isMesh)j.wireframe===!0?(ce.setLineWidth(j.wireframeLinewidth*di()),ct.setMode(H.LINES)):ct.setMode(H.TRIANGLES);else if(W.isLine){let _t=j.linewidth;_t===void 0&&(_t=1),ce.setLineWidth(_t*di()),W.isLineSegments?ct.setMode(H.LINES):W.isLineLoop?ct.setMode(H.LINE_LOOP):ct.setMode(H.LINE_STRIP)}else W.isPoints?ct.setMode(H.POINTS):W.isSprite&&ct.setMode(H.TRIANGLES);if(W.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))ct.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let _t=W._multiDrawStarts,Ce=W._multiDrawCounts,Kt=W._multiDrawCount,Sr=ye?C.get(ye).bytesPerElement:1,yr=Oe.get(j).currentProgram.getUniforms();for(let Ht=0;Ht<Kt;Ht++)yr.setValue(H,"_gl_DrawID",Ht),ct.render(_t[Ht]/Sr,Ce[Ht])}else if(W.isInstancedMesh)ct.renderInstances(be,vt,W.count);else if(K.isInstancedBufferGeometry){let _t=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ce=Math.min(K.instanceCount,_t);ct.renderInstances(be,vt,Ce)}else ct.render(be,vt)};function Sl(x,B,K,j){A!==null&&x.isNodeMaterial&&A.setObject(j,x),ft===!0&&z.setState(x,K,!1),x.transparent===!0&&x.side===Qt&&x.forceSinglePass===!1?(x.side=qt,x.needsUpdate=!0,va(x,B,j),x.side=Pr,x.needsUpdate=!0,va(x,B,j),x.side=Qt):va(x,B,j)}this.compile=function(x,B,K=null){K===null&&(K=x),A!==null&&A.renderStart(x,B,K),T=ue.get(K),T.init(B),m.push(T),K.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),x!==K&&x.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),A!==null&&A.updateLights(T.state.lightsArray),at=this.localClippingEnabled,ft=z.init(this.clippingPlanes,at),ft===!0&&z.setGlobalState(this.clippingPlanes,B),A!==null&&ae.render(T.state.shadowsArray,K,B);let j=new Set;return x.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let oe=W.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){let pe=oe[fe];Sl(pe,K,B,W),j.add(pe)}else Sl(oe,K,B,W),j.add(oe)}),T=m.pop(),A!==null&&A.renderEnd(),j},this.compileAsync=function(x,B,K=null){let j=this.compile(x,B,K);return new Promise(W=>{function oe(){if(j.forEach(function(fe){let pe=Oe.get(fe).currentProgram;(pe===void 0||pe.isReady())&&j.delete(fe)}),j.size===0){W(x);return}setTimeout(oe,10)}rt.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ds=null;function Fu(x){ds&&ds(x)}function yl(){xr.stop()}function Tl(){xr.start()}let xr=new Jc;xr.setAnimationLoop(Fu),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(x){ds=x,ie.setAnimationLoop(x),x===null?xr.stop():xr.start()},ie.addEventListener("sessionstart",yl),ie.addEventListener("sessionend",Tl),this.render=function(x,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;A!==null&&A.renderStart(x,B);let K=ie.enabled===!0&&ie.isPresenting===!0,j=S!==null&&(O===null||K)&&S.begin(R,O);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(B),B=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,B,O),T=ue.get(x,m.length),T.init(B),T.state.textureUnits=He.getTextureUnits(),m.push(T),Dt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pt.setFromArrayCamera(B):wt.setFromProjectionMatrix(Dt,xi,B.reversedDepth),at=this.localClippingEnabled,ft=z.init(this.clippingPlanes,at),y=de.get(x,w.length),y.init(),w.push(y),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let oe=R.xr.getDepthSensingMesh();oe!==null&&ps(oe,B,-1/0,R.sortObjects)}ps(x,B,0,R.sortObjects),y.finish(),A!==null&&A.updateLights(T.state.lightsArray),R.sortObjects===!0&&y.sort(he,Ge),$t=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,$t&&_e.addToRenderList(y,x),this.info.autoReset===!0&&this.info.reset(),ft===!0&&z.beginShadows();let W=T.state.shadowsArray;if(ae.render(W,x,B),ft===!0&&z.endShadows(),(j&&S.hasRenderPass())===!1){let oe=y.opaque,fe=y.transmissive;if(T.setupLights(),B.isArrayCamera){let pe=B.cameras;if(fe.length>0)for(let ye=0,Fe=pe.length;ye<Fe;ye++){let We=pe[ye];bl(oe,fe,x,We)}$t&&_e.render(x);for(let ye=0,Fe=pe.length;ye<Fe;ye++){let We=pe[ye];El(y,x,We,We.viewport)}}else fe.length>0&&bl(oe,fe,x,B),$t&&_e.render(x),El(y,x,B)}O!==null&&D===0&&(He.updateMultisampleRenderTarget(O),He.updateRenderTargetMipmap(O)),j&&S.end(R),x.isScene===!0&&x.onAfterRender(R,x,B),le.resetDefaultState(),Y=-1,V=null,m.pop(),m.length>0?(T=m[m.length-1],He.setTextureUnits(T.state.textureUnits),ft===!0&&z.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,w.pop(),w.length>0?y=w[w.length-1]:y=null,A!==null&&A.renderEnd()};function ps(x,B,K,j){if(x.visible===!1)return;if(x.layers.test(B.layers)){if(x.isGroup)K=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(B);else if(x.isLight)T.pushLight(x),x.castShadow&&T.pushShadow(x);else if(x.isSprite){let oe=B.isArrayCamera?pt:wt;if(!x.frustumCulled||x.intersectsFrustum(oe)){j&&At.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Dt);let fe=X.update(x),pe=x.material;pe.visible&&y.push(x,fe,pe,K,At.z,null,B)}}else if(x.isMesh||x.isLine||x.isPoints){let oe=B.isArrayCamera?pt:wt;if(!x.frustumCulled||x.intersectsFrustum(oe)){let fe=X.update(x),pe=x.material;if(j&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),At.copy(x.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),At.copy(fe.boundingSphere.center)),At.applyMatrix4(x.matrixWorld).applyMatrix4(Dt)),Array.isArray(pe)){let ye=fe.groups;for(let Fe=0,We=ye.length;Fe<We;Fe++){let Ze=ye[Fe],be=pe[Ze.materialIndex];be&&be.visible&&y.push(x,fe,be,K,At.z,Ze,B)}}else pe.visible&&y.push(x,fe,pe,K,At.z,null,B)}}}let W=x.children;for(let oe=0,fe=W.length;oe<fe;oe++)ps(W[oe],B,K,j)}function El(x,B,K,j){let{opaque:W,transmissive:oe,transparent:fe}=x;T.setupLightsView(K),ft===!0&&z.setGlobalState(R.clippingPlanes,K),j&&ce.viewport(q.copy(j)),W.length>0&&Ya(W,B,K),oe.length>0&&Ya(oe,B,K),fe.length>0&&Ya(fe,B,K),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function bl(x,B,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[j.id]===void 0){let Ze=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[j.id]=new Pi(1,1,{generateMipmaps:!0,type:Ze?Di:ci,minFilter:aa,samples:Math.max(4,Nt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let W=T.state.transmissionRenderTarget[j.id],oe=j.viewport||q;W.setSize(oe.z*R.transmissionResolutionScale,oe.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),pe=R.getActiveCubeFace(),ye=R.getActiveMipmapLevel();R.setRenderTarget(W),R.getClearColor(Z),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),$t&&_e.render(K);let Fe=R.toneMapping;R.toneMapping=Yi;let We=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),T.setupLightsView(j),ft===!0&&z.setGlobalState(R.clippingPlanes,j),Ya(x,K,j),He.updateMultisampleRenderTarget(W),He.updateRenderTargetMipmap(W),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let be=0,tt=B.length;be<tt;be++){let vt=B[be],{object:st,geometry:ct,material:_t,group:Ce}=vt;if(_t.side===Qt&&st.layers.test(j.layers)){let Kt=_t.side;_t.side=qt,_t.needsUpdate=!0,wl(st,K,j,ct,_t,Ce),_t.side=Kt,_t.needsUpdate=!0,Ze=!0}}Ze===!0&&(He.updateMultisampleRenderTarget(W),He.updateRenderTargetMipmap(W))}R.setRenderTarget(fe,pe,ye),R.setClearColor(Z,te),We!==void 0&&(j.viewport=We),R.toneMapping=Fe}function Ya(x,B,K){let j=B.isScene===!0?B.overrideMaterial:null;for(let W=0,oe=x.length;W<oe;W++){let fe=x[W],{object:pe,geometry:ye,group:Fe}=fe,We=fe.material;We.allowOverride===!0&&j!==null&&(We=j),pe.layers.test(K.layers)&&wl(pe,B,K,ye,We,Fe)}}function wl(x,B,K,j,W,oe){A!==null&&W.isNodeMaterial&&A.setObject(x,W),x.onBeforeRender(R,B,K,j,W,oe),x.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),W.onBeforeRender(R,B,K,j,x,oe),W.transparent===!0&&W.side===Qt&&W.forceSinglePass===!1?(W.side=qt,W.needsUpdate=!0,R.renderBufferDirect(K,B,j,W,x,oe),W.side=Pr,W.needsUpdate=!0,R.renderBufferDirect(K,B,j,W,x,oe),W.side=Qt):R.renderBufferDirect(K,B,j,W,x,oe),x.onAfterRender(R,B,K,j,W,oe)}function Al(x){let B=0;for(let K of x)K.texture!==null&&B++;return B}function va(x,B,K){B.isScene!==!0&&(B=zt);let j=Oe.get(x),W=T.state.lights,oe=T.state.shadowsArray,fe=W.state.version,pe=re.getParameters(x,W.state,oe,B,K,T.state.lightProbeGridArray),ye=re.getProgramCacheKey(pe),Fe=j.programs;j.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;let We=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;j.envMap=Gt.get(x.envMap||j.environment,We),j.envMapRotation=j.environment!==null&&x.envMap===null?B.environmentRotation:x.envMapRotation,Fe===void 0&&(x.addEventListener("dispose",Me),Fe=new Map,j.programs=Fe,j.programVariants=new Map);let Ze=Fe.get(ye);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===fe)return Cl(x,pe),Ze}else pe.uniforms=re.getUniforms(x),A!==null&&x.isNodeMaterial&&A.build(x,K,pe),x.onBeforeCompile(pe,R),Ze=re.acquireProgram(pe,ye),Fe.set(ye,Ze),j.uniforms=pe.uniforms;let be=j.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(be.clippingPlanes=z.uniform),Cl(x,pe),j.needsLights=Gu(x),j.lightsStateVersion=fe,j.needsLights&&(be.ambientLightColor.value=W.state.ambient,be.sunLights.value=W.state.sun,be.sunLightShadows.value=W.state.sunShadow,be.directionalLights.value=W.state.directional,be.directionalLightShadows.value=W.state.directionalShadow,be.spotLights.value=W.state.spot,be.spotLightShadows.value=W.state.spotShadow,be.rectAreaLights.value=W.state.rectArea,be.ltc_1.value=W.state.rectAreaLTC1,be.ltc_2.value=W.state.rectAreaLTC2,be.pointLights.value=W.state.point,be.pointLightShadows.value=W.state.pointShadow,be.hemisphereLights.value=W.state.hemi,be.sunShadowMatrix.value=W.state.sunShadowMatrix,be.sunShadowCascade.value=W.state.sunShadowCascade,be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,be.spotLightMatrix.value=W.state.spotLightMatrix,be.spotLightMap.value=W.state.spotLightMap,be.pointShadowMatrix.value=W.state.pointShadowMatrix),j.numLightProbeGrids=Al(T.state.lightProbeGridArray),j.currentProgram=Ze,j.uniformsList=null,Ze}function Bu(x,B,K,j,W){let oe=Oe.get(x),fe=oe.currentProgram.id+","+j+","+W,pe=oe.programVariants.get(fe);return pe===void 0?(pe=va(x,B,K),oe.programVariants.set(fe,pe)):(oe.currentProgram=pe,oe.uniformsList=null,oe.outputColorSpace=j,oe.toneMapping=W),pe}function Rl(x){if(x.uniformsList===null){let B=x.currentProgram.getUniforms();x.uniformsList=Vn.seqWithValue(B.seq,x.uniforms)}return x.uniformsList}function Cl(x,B){let K=Oe.get(x);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function ku(x,B,K,j,W){B.isScene!==!0&&(B=zt),He.resetTextureUnits();let oe=B.fog,fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,pe=O===null?R.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:$e.workingColorSpace,ye=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Fe=Gt.get(j.envMap||fe,ye),We=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ze=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),be=!!K.morphAttributes.position,tt=!!K.morphAttributes.normal,vt=!!K.morphAttributes.color,st=Yi;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(st=R.toneMapping);let ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,_t=ct!==void 0?ct.length:0,Ce=Oe.get(j),Kt=T.state.lights;if(ft===!0&&(at===!0||x!==V)){let ot=x===V&&j.id===Y;z.setState(j,x,ot)}let Sr=!1,yr=!1;j.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==Kt.state.version||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Fe||j.fog===!0&&Ce.fog!==oe||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==z.numPlanes||Ce.numIntersection!==z.numIntersection)||Ce.vertexAlphas!==We||Ce.vertexTangents!==Ze||Ce.morphTargets!==be||Ce.morphNormals!==tt||Ce.morphColors!==vt||Ce.morphTargetsCount!==_t||Ce.numLightProbeGrids!==Al(T.state.lightProbeGridArray)?Sr=!0:(Ce.outputColorSpace!==pe||Ce.toneMapping!==st)&&(yr=!0):(Sr=!0,Ce.__version=j.version);let Ht=Ce.currentProgram;(Sr===!0||yr===!0)&&(Ht=yr===!0?Bu(j,B,W,pe,st):va(j,B,W),A&&j.isNodeMaterial&&A.onUpdateProgram(j,Ht,Ce));let $a=!1,ir=!1,Tr=!1,Qe=Ht.getUniforms(),Ut=Ce.uniforms;if(ce.useProgram(Ht.program)&&($a=!0,ir=!0,Tr=!0),j.id!==Y&&(Y=j.id,ir=!0),$a||V!==x){ce.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Qe.setValue(H,"projectionMatrix",x.projectionMatrix),Qe.setValue(H,"viewMatrix",x.matrixWorldInverse);let ot=Qe.map.cameraPosition;ot!==void 0&&ot.setValue(H,lt.setFromMatrixPosition(x.matrixWorld)),Nt.logarithmicDepthBuffer&&Qe.setValue(H,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Qe.setValue(H,"isOrthographic",x.isOrthographicCamera===!0),V!==x&&(V=x,ir=!0,Tr=!0)}if(Ce.needsLights&&(Kt.state.sunShadowMap.length>0&&Qe.setValue(H,"sunShadowMap",Kt.state.sunShadowMap,He),Kt.state.directionalShadowMap.length>0&&Qe.setValue(H,"directionalShadowMap",Kt.state.directionalShadowMap,He),Kt.state.spotShadowMap.length>0&&Qe.setValue(H,"spotShadowMap",Kt.state.spotShadowMap,He),Kt.state.pointShadowMap.length>0&&Qe.setValue(H,"pointShadowMap",Kt.state.pointShadowMap,He)),W.isSkinnedMesh){Qe.setOptional(H,W,"bindMatrix"),Qe.setOptional(H,W,"bindMatrixInverse");let ot=W.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),Qe.setValue(H,"boneTexture",ot.boneTexture,He))}W.isBatchedMesh&&(Qe.setOptional(H,W,"batchingTexture"),Qe.setValue(H,"batchingTexture",W._matricesTexture,He),Qe.setOptional(H,W,"batchingIdTexture"),Qe.setValue(H,"batchingIdTexture",W._indirectTexture,He),Qe.setOptional(H,W,"batchingColorTexture"),W._colorsTexture!==null&&Qe.setValue(H,"batchingColorTexture",W._colorsTexture,He));let fi=K.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&Pe.update(W,K,Ht),(ir||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,Qe.setValue(H,"receiveShadow",W.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(Ut.envMapIntensity.value=B.environmentIntensity),Ut.dfgLUT!==void 0&&(Ut.dfgLUT.value=Wv()),ir){if(Qe.setValue(H,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&zu(Ut,Tr),oe&&j.fog===!0&&Q.refreshFogUniforms(Ut,oe),Q.refreshMaterialUniforms(Ut,j,Te,Ae,T.state.transmissionRenderTarget[x.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ot=P,Vt=0;for(let Ti of T.state.lightProbeGridArray)Ti.texture!==null&&(ot.textures[Vt]=Ti.texture,ot.min[Vt]=Ti.boundingBox.min,ot.max[Vt]=Ti.boundingBox.max,ot.resolution[Vt]=Ti.resolution,ot.intensity[Vt]=Ti.intensity,Vt++);for(let Ti in ot)ot[Ti].length=Vt;Ut.probesSH.value=ot.textures,Ut.probesMin.value=ot.min,Ut.probesMax.value=ot.max,Ut.probesResolution.value=ot.resolution,Ut.probesIntensity.value=ot.intensity}Vn.upload(H,Rl(Ce),Ut,He)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Vn.upload(H,Rl(Ce),Ut,He),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Qe.setValue(H,"center",W.center),Qe.setValue(H,"modelViewMatrix",W.modelViewMatrix),Qe.setValue(H,"normalMatrix",W.normalMatrix),Qe.setValue(H,"modelMatrix",W.matrixWorld),j.uniformsGroups!==void 0){let ot=j.uniformsGroups;for(let Vt=0,Ti=ot.length;Vt<Ti;Vt++){let Ll=ot[Vt];Se.update(Ll,Ht),Se.bind(Ll,Ht)}}return Ht}function zu(x,B){x.ambientLightColor.needsUpdate=B,x.sunLights.needsUpdate=B,x.sunLightShadows.needsUpdate=B,x.directionalLights.needsUpdate=B,x.directionalLightShadows.needsUpdate=B,x.pointLights.needsUpdate=B,x.pointLightShadows.needsUpdate=B,x.spotLights.needsUpdate=B,x.spotLightShadows.needsUpdate=B,x.rectAreaLights.needsUpdate=B,x.hemisphereLights.needsUpdate=B}function Gu(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(x,B,K){let j=Oe.get(x);j.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Oe.get(x.texture).__webglTexture=B,Oe.get(x.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,B){let K=Oe.get(x);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(x,B=0,K=0){O=x,I=B,D=K;let j=null,W=!1,oe=!1;if(x){let fe=Oe.get(x);if(fe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),q.copy(x.viewport),se.copy(x.scissor),xe=x.scissorTest,ce.viewport(q),ce.scissor(se),ce.setScissorTest(xe),Y=-1;return}else if(fe.__webglFramebuffer===void 0)He.setupRenderTarget(x);else if(fe.__hasExternalTextures)He.rebindTextures(x,Oe.get(x.texture).__webglTexture,Oe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Fe=x.depthTexture;if(fe.__boundDepthTexture!==Fe){if(Fe!==null&&Oe.has(Fe)&&(x.width!==Fe.image.width||x.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(x)}}let pe=x.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(oe=!0);let ye=Oe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(ye[B])?j=ye[B][K]:j=ye[B],W=!0):x.samples>0&&He.useMultisampledRTT(x)===!1?j=Oe.get(x).__webglMultisampledFramebuffer:Array.isArray(ye)?j=ye[K]:j=ye,q.copy(x.viewport),se.copy(x.scissor),xe=x.scissorTest}else q.copy(Ue).multiplyScalar(Te).round(),se.copy(Re).multiplyScalar(Te).round(),xe=et;if(K!==0&&(j=N),ce.bindFramebuffer(H.FRAMEBUFFER,j)&&ce.drawBuffers(x,j),ce.viewport(q),ce.scissor(se),ce.setScissorTest(xe),W){let fe=Oe.get(x.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,K)}else if(oe){let fe=B;for(let pe=0;pe<x.textures.length;pe++){let ye=Oe.get(x.textures[pe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+pe,ye.__webglTexture,K,fe)}}else if(x!==null&&K!==0){let fe=Oe.get(x.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,K)}Y=-1};function Pl(x){let B=Oe.get(x);return(B.__readFormat!==x.format||B.__readType!==x.type)&&(B.__readFormat=x.format,B.__readType=x.type,B.__formatReadable=Nt.textureFormatReadable(x.format),B.__typeReadable=Nt.textureTypeReadable(x.type)),B}this.readRenderTargetPixels=function(x,B,K,j,W,oe,fe,pe=0){if(!(x&&x.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),Array.isArray(ye)&&(ye=ye[0]),ye){let Fe=ce.getBoundFramebuffer(H.READ_FRAMEBUFFER);ce.bindFramebuffer(H.READ_FRAMEBUFFER,ye);try{let We=x.textures[pe],Ze=We.format,be=We.type;x.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let tt=Pl(We);if(tt.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=x.width-j&&K>=0&&K<=x.height-W&&H.readPixels(B,K,j,W,ee.convert(Ze),ee.convert(be),oe)}finally{ce.bindFramebuffer(H.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(x,B,K,j,W,oe,fe,pe=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&fe!==void 0&&(ye=ye[fe]),Array.isArray(ye)&&(ye=ye[0]),ye)if(B>=0&&B<=x.width-j&&K>=0&&K<=x.height-W){let Fe=ce.getBoundFramebuffer(H.READ_FRAMEBUFFER);ce.bindFramebuffer(H.READ_FRAMEBUFFER,ye);let We=x.textures[pe],Ze=We.format,be=We.type;x.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);let tt=Pl(We);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.bufferData(H.PIXEL_PACK_BUFFER,oe.byteLength,H.STREAM_READ),H.readPixels(B,K,j,W,ee.convert(Ze),ee.convert(be),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(H.READ_FRAMEBUFFER,Fe);let st=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Bd(H,st,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,vt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(vt),H.deleteSync(st),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,B=null,K=0){let j=Math.pow(2,-K),W=Math.floor(x.image.width*j),oe=Math.floor(x.image.height*j),fe=B!==null?B.x:0,pe=B!==null?B.y:0;He.setTexture2D(x,0),ce.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,fe,pe,W,oe),ce.unbindTexture()},this.copyTextureToTexture=function(x,B,K=null,j=null,W=0,oe=0){let fe,pe,ye,Fe,We,Ze,be,tt,vt,st=x.isCompressedTexture?x.mipmaps[oe]:x.image;if(K!==null)fe=K.max.x-K.min.x,pe=K.max.y-K.min.y,ye=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,We=K.min.y,Ze=K.isBox3?K.min.z:0;else{let Qe=Math.pow(2,-W);fe=Math.floor(x.width*Qe),pe=Math.floor(x.height*Qe),x.isDataArrayTexture?ye=st.depth:x.isData3DTexture?ye=Math.floor(st.depth*Qe):ye=1,Fe=0,We=0,Ze=0}j!==null?(be=j.x,tt=j.y,vt=j.z):(be=0,tt=0,vt=0);let ct=ee.convert(B.format),_t=ee.convert(B.type),Ce;B.isData3DTexture?(He.setTexture3D(B,0),Ce=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(He.setTexture2DArray(B,0),Ce=H.TEXTURE_2D_ARRAY):(He.setTexture2D(B,0),Ce=H.TEXTURE_2D),ce.activeTexture(H.TEXTURE0),ce.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),ce.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ce.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Kt=ce.getParameter(H.UNPACK_ROW_LENGTH),Sr=ce.getParameter(H.UNPACK_IMAGE_HEIGHT),yr=ce.getParameter(H.UNPACK_SKIP_PIXELS),Ht=ce.getParameter(H.UNPACK_SKIP_ROWS),$a=ce.getParameter(H.UNPACK_SKIP_IMAGES);ce.pixelStorei(H.UNPACK_ROW_LENGTH,st.width),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,st.height),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,Fe),ce.pixelStorei(H.UNPACK_SKIP_ROWS,We),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,Ze);let ir=x.isDataArrayTexture||x.isData3DTexture,Tr=B.isDataArrayTexture||B.isData3DTexture;if(x.isDepthTexture){let Qe=Oe.get(x),Ut=Oe.get(B),fi=Oe.get(Qe.__renderTarget),ot=Oe.get(Ut.__renderTarget);ce.bindFramebuffer(H.READ_FRAMEBUFFER,fi.__webglFramebuffer),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Vt=0;Vt<ye;Vt++)ir&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(x).__webglTexture,W,Ze+Vt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.get(B).__webglTexture,oe,vt+Vt)),H.blitFramebuffer(Fe,We,Fe+fe,We+pe,be,tt,be+fe,tt+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(W!==0||x.isRenderTargetTexture||Oe.has(x)){let Qe=Oe.get(x),Ut=Oe.get(B);ce.bindFramebuffer(H.READ_FRAMEBUFFER,U),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,E);for(let fi=0;fi<ye;fi++)ir?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qe.__webglTexture,W,Ze+fi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qe.__webglTexture,W),Tr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.__webglTexture,oe,vt+fi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ut.__webglTexture,oe),W!==0?H.blitFramebuffer(Fe,We,Fe+fe,We+pe,be,tt,be+fe,tt+pe,H.COLOR_BUFFER_BIT,H.NEAREST):Tr?H.copyTexSubImage3D(Ce,oe,be,tt,vt+fi,Fe,We,fe,pe):H.copyTexSubImage2D(Ce,oe,be,tt,Fe,We,fe,pe);ce.bindFramebuffer(H.READ_FRAMEBUFFER,null),ce.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Tr?x.isDataTexture||x.isData3DTexture?H.texSubImage3D(Ce,oe,be,tt,vt,fe,pe,ye,ct,_t,st.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ce,oe,be,tt,vt,st.width,st.height,ye,ct,st.data):H.texSubImage3D(Ce,oe,be,tt,vt,fe,pe,ye,ct,_t,st):x.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,oe,be,tt,fe,pe,ct,_t,st.data):x.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,oe,be,tt,st.width,st.height,ct,st.data):H.texSubImage2D(H.TEXTURE_2D,oe,be,tt,fe,pe,ct,_t,st);ce.pixelStorei(H.UNPACK_ROW_LENGTH,Kt),ce.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Sr),ce.pixelStorei(H.UNPACK_SKIP_PIXELS,yr),ce.pixelStorei(H.UNPACK_SKIP_ROWS,Ht),ce.pixelStorei(H.UNPACK_SKIP_IMAGES,$a),oe===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ce),ce.unbindTexture()},this.initRenderTarget=function(x){Oe.get(x).__webglFramebuffer===void 0&&He.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?He.setTextureCube(x,0):x.isData3DTexture?He.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?He.setTexture2DArray(x,0):He.setTexture2D(x,0),ce.unbindTexture()},this.resetState=function(){I=0,D=0,O=null,ce.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var bt=(e,t,i)=>new $(e,t,i),Ii=e=>new Ne(e).convertLinearToSRGB(),uu=bt(-.5,.72,.48).normalize(),Yt=e=>bt(e[0],e[1],e[2]),ll=`uniform vec3 inks[5]; uniform float style; uniform float tm;
vec2 stir(vec2 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec2(sin(p.y*(1.25+f*.42)+tm*.10+f*2.1),cos(p.x*(1.1+f*.38)-tm*.08+f*1.3))*(.52/(1.+f*.42)); } return p; }
vec3 paper(vec2 p){ vec2 q=stir(p); if(style>.5&&style<1.5){ q.x+=.55*abs(fract(q.y*.62)*2.-1.); q.y+=.20*sin(q.x*3.2); } float v=q.x*1.15+.55*sin(q.y*1.3); if(style>1.5) v=length(fract(q*.62)-.5)*2.9+floor(q.x*.62)*1.7+floor(q.y*.62)*2.3+.12*q.x;
  float b=v*1.9, w=fwidth(b), f=fract(b); int i=int(mod(floor(b),5.)), j=int(mod(floor(b)+4.,5.)); float th=.5; vec3 c=mix(inks[j],inks[i],smoothstep(0.,clamp(w*1.3,.015,1.),f)); float vein=smoothstep(.055+w,.055-w*.3,abs(f-.32)); c=mix(c,inks[2],vein*.75); vec3 avg=(inks[0]+inks[1]+inks[2]+inks[3]+inks[4])*.2; return mix(c,avg,smoothstep(.35,1.3,w)); }`,ts="uniform vec3 sky1,sky2,sun; vec3 env(vec3 d){ vec3 c=mix(sky2,sky1,smoothstep(-.05,.85,d.y)); c=mix(c,sky2*.62,smoothstep(.0,-.7,d.y)); float s=max(dot(d,sun),0.); c+=vec3(1.,.96,.86)*(smoothstep(.93,.97,s)*1.15+pow(s,6.)*.22); vec2 w=d.xz/max(.12,d.y+.35); float win=smoothstep(.62,.56,abs(w.x-.75))*smoothstep(.62,.56,abs(w.y+.35))*step(0.,d.y); c+=win*vec3(.5,.52,.55); return c; }",jv="float h2(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }",qv=`precision highp float; varying vec3 wp; uniform vec3 ctr,a,b,c; uniform mat3 inv; uniform int kind; uniform float tm; ${ts}
float h3(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec4 inside(vec3 p){ float r=length(p.xy), g=atan(p.y,p.x);
  if(kind==0){ float q=g+p.z*1.9, m=abs(sin(q*1.5)); float d=smoothstep(.34,.10,m*(.35+r*1.2))*smoothstep(.80,.62,r)*smoothstep(.86,.6,abs(p.z)); float k=floor(mod(q*1.5/3.14159+.5,3.)); vec3 col=k<.5?a:k<1.5?b:mix(a,vec3(1.),.35); return vec4(mix(col,c,smoothstep(.22,.05,r)),d*.75); }
  if(kind==1){ float q=g*3.+p.z*6.5; float d1=smoothstep(.25,.8,sin(q))*smoothstep(.13,.04,abs(r-.70)), d2=smoothstep(.2,.7,sin(g*2.-p.z*5.))*smoothstep(.12,.03,abs(r-.42)), d3=smoothstep(.22,.12,r); float d=max(d1,max(d2,d3)); vec3 col=d1>d2&&d1>d3?mix(a,vec3(1.),.18*sin(q*2.)):d2>d3?b:c; return vec4(col,d*.85); }
  if(kind==2){ float n=n3(p*3.2+2.)*.6+n3(p*7.)*.4, d=smoothstep(.42,.75,n)*smoothstep(1.,.5,length(p)); vec3 col=mix(a,b,smoothstep(.45,.75,n3(p*2.4+9.))); vec3 s=p*13.; float st=h3(floor(s)), l=length(fract(s)-.5); if(st>.90) return vec4(vec3(1.,.97,.85)*(1.2+.5*sin(tm*3.+st*90.)),smoothstep(.32,.05,l)); return vec4(col*1.15,d*.42+.05); }
  if(kind==5){ float n=n3(p*3.+vec3(0,0,tm*.35))*.65+n3(p*7.-tm*.3)*.35, L=length(p); float d=smoothstep(.34,.62,n+.35*(1.-L)); return vec4(mix(a,b,smoothstep(.45,.8,n))*1.45+c*smoothstep(.75,.95,n+.3*(1.-L)),d*.6); }
  if(kind==6){ vec3 s=p*3.1+.3, i=floor(s); float h=h3(i), l=length(fract(s)-.5-.18*(vec3(h3(i+3.),h3(i+5.),h3(i+7.))-.5)), R=.16+.24*h; float d=smoothstep(R,R-.05,l)*step(.35,h); return vec4(mix(h>.7?a:b,vec3(1.),smoothstep(R*.55,R*.1,l)*.7),d*.6); }
  return vec4(0.); }
vec3 ink(vec3 p){ for(int i=0;i<4;i++){ float f=float(i); p+=vec3(sin(p.y*(2.6+f)+f),cos(p.z*(2.3+f)+f*2.),sin(p.x*(2.4+f)-f))*(.30/(1.+f*.5)); } float v=p.x*2.4+p.y*1.1, f=fract(v), w=fwidth(v)*1.2; int i=int(mod(floor(v),3.)); vec3 q=i==0?a:i==1?b:c, l=i==0?c:i==1?a:b; q=mix(l,q,smoothstep(0.,max(w,.02),f)); return mix(q,vec3(1.,.98,.93),smoothstep(.07,.03,abs(f-.35))*.8); }
void main(){ vec3 N=normalize(wp-ctr), I=normalize(wp-cameraPosition), Rf=reflect(I,N); float fr=.045+.955*pow(1.-max(dot(-I,N),0.),4.2); vec3 res;
  vec3 o=inv*N; float dif=max(dot(N,sun),0.), hal=.5+.5*N.y;
  if(kind==3||kind==7){ vec3 q; if(kind==3) q=ink(o); else { float g=atan(o.y,o.x)*.9549297; int i=int(mod(floor(g+3.),6.)); q=(i&1)==1?vec3(.98,.96,.9):i==0?a:i==2?b:c; float e=abs(fract(g)-.5); q=mix(q,vec3(.98,.96,.9),smoothstep(.94,.95,abs(o.z))); } res=q*(.42+.42*hal+.42*dif)+env(Rf)*fr*.75; }
  else if(kind==4){ vec3 e=env(Rf); float br=.5+.5*sin(o.z*90.); res=mix(e*mix(vec3(.72),a,.42),vec3(.05),.10*br)*(.62+.5*hal); float band=smoothstep(.16,.14,abs(o.z)); res=mix(res,b*(.35+.6*dif+.35*hal),band*.9)+pow(max(dot(Rf,sun),0.),60.)*1.2; }
  else { vec3 d=inv*refract(I,N,.68); float L=-2.*dot(o,d); vec4 acc=vec4(0.); for(int i=0;i<STEPS;i++){ vec3 p=o+d*L*(float(i)+.5)/float(STEPS); vec4 s=inside(p); s.a=1.-pow(1.-min(s.a*min(1.,L*.75),.98),16./float(STEPS)); float lit=kind==5?1.:.72+.5*max(0.,dot(normalize(p+1e-3),inv*sun)); acc.rgb+=(1.-acc.a)*s.a*s.rgb*lit; acc.a+=(1.-acc.a)*s.a; if(acc.a>.97) break; }
    vec3 tint=kind==2?mix(vec3(.10,.10,.24),c*.35,.4):kind==5?mix(vec3(.16,.05,.05),a*.4,.4):mix(vec3(1.),c,kind==6?.34:.16); vec3 back=env(normalize(refract(I,N,.68)+vec3(0,-.25,0)))*tint; back*=.72+.5*pow(max(0.,dot(N,-sun)),1.5); res=acc.rgb+back*(1.-acc.a)*.92; res+=env(Rf)*fr; }
  float sp=max(dot(Rf,sun),0.); res+=vec3(1.,.98,.92)*(smoothstep(.985,.993,sp)*.95+pow(sp,30.)*.25); gl_FragColor=vec4(res,1.); }`,Yv="varying vec3 wp; void main(){ vec4 p=modelMatrix*vec4(position,1.); wp=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",is=class{constructor(t){this.c=t;let i=this.r=new cu({canvas:t,antialias:!0,powerPreference:"high-performance"});i.outputColorSpace=sa,this.pr=Math.min(devicePixelRatio||1,1.75),i.setPixelRatio(this.pr),this.s=new tl,this.cam=new ni(62,1,.2,4e3),this.cp=bt(0,0,0),this.ct=bt(0,0,0),this.cu=bt(0,1,0),this.shake=0,this.slow=0;let r=this.u={inks:{value:Array.from({length:5},()=>new Ne)},style:{value:0},tm:{value:0},sky1:{value:new Ne},sky2:{value:new Ne},sun:{value:uu},w0:{value:new Ne},w1:{value:new Ne},rail:{value:new Ne},dark:{value:new Ne},front:{value:1e6},map:{value:0},fin:{value:0},sta:{value:0},fog:{value:new Ke(150,620)},rip:{value:Array.from({length:6},()=>bt(0,0,99))}},a=(o,h,c)=>{let d=new Ot(o,h);return d.frustumCulled=!1,d.renderOrder=c||0,this.s.add(d),d};this.sky=a(new Zn(900,24,16),new Ft({uniforms:r,side:qt,depthWrite:!1,vertexShader:"varying vec3 d; void main(){ d=position; gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position.z=gl_Position.w*.99999; }",fragmentShader:`precision highp float; varying vec3 d; ${ll} ${ts} void main(){ vec3 n=normalize(d); vec3 c=mix(sky2,sky1,smoothstep(.0,.62,n.y)); vec2 p=n.xz/(n.y+.42)*2.1+7.; vec2 q=stir(p); float v=q.x*1.3+.6*sin(q.y*1.2), f=fract(v), w=fwidth(v); float band=smoothstep(0.,w+.02,f)*smoothstep(.55+w,.55,f); c=mix(c,mix(sky1,vec3(1.),.30),band*.34*smoothstep(.02,.22,n.y)); float s=max(dot(n,sun),0.); c=mix(c,vec3(1.,.98,.9),smoothstep(.9915,.993,s)*.95); c+=vec3(1.,.9,.7)*pow(s,9.)*.16; gl_FragColor=vec4(c,1.); }`}),-5),this.sheet=a(new ua(2,2,1,1),new Ft({uniforms:r,vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`precision highp float; varying vec3 w; ${ll} uniform vec3 sky1,sky2,sun; uniform float map; uniform vec2 fog; uniform vec3 rip[6]; void main(){ vec2 p=w.xz*.021; float gl=0.; for(int i=0;i<6;i++){ float t=rip[i].z; if(t<3.){ vec2 e=w.xz-rip[i].xy; float l=length(e), k=sin((l-t*13.)*.9)*exp(-abs(l-t*13.)*.16)*(1.-t/3.); p+=normalize(e+.001)*k*.10; gl+=k; } } vec3 c=paper(p); float dist=length(cameraPosition-w); vec3 V=normalize(cameraPosition-w); c+=max(0.,gl)*.12; c=mix(c,sky1,.18*pow(1.-max(V.y,0.),3.)); c=mix(c,inks[1],map*.72); c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),-4),this.wood=new Ft({uniforms:r,side:Qt,vertexShader:"attribute vec4 q; varying vec3 n,w; varying vec4 v; void main(){ n=normal; w=position; v=q; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`precision highp float; varying vec3 n,w; varying vec4 v; uniform vec3 w0,w1,rail,dark; uniform float front,map,fin,sta,tm; uniform vec2 fog; ${jv} ${ts}
      void main(){ if(v.x>front) discard; vec3 N=normalize(n), I=normalize(w-cameraPosition); if(dot(N,I)>0.) N=-N; float dist=length(w-cameraPosition), near=smoothstep(110.,12.,dist); vec3 c; float gloss=.25;
        if(v.z<.5){ float g=vn(vec2(v.y*3.2+sin(v.x*.05)*1.5,v.x*.10)), g2=vn(vec2(v.y*15.,v.x*.35)); c=mix(w0,w1,.10+.26*smoothstep(.45,.8,g)*near+.16*(g2-.5)*near); float pl=fract(v.x/12.); c=mix(c,w1*.55,smoothstep(.012,.006,abs(pl-.5))*near*.8); float side=abs(v.y); c*=1.-.16*smoothstep(1.6,4.2,side);
          if(abs(v.x-fin-1.8)<1.8) c=mix(dark,vec3(1.,.98,.92),step(.5,fract(floor((v.x-fin)/.9)*.5+floor(v.y/.9)*.5))); if(abs(v.x-sta)<.3) c=vec3(1.,.98,.92); }
        else if(v.z<1.5){ float lv=v.w; c=rail; gloss=.5; if(lv>.5){ vec3 k=lv<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(k,vec3(1.,.98,.92),step(.5,fract(v.x*.28))); } }
        else { c=w1*mix(.62,.8,vn(vec2(v.y*4.,v.x*.12))); gloss=.08; }
        float d=dot(N,sun); c*=.72+.13*N.y+.33*smoothstep(-.1,.75,d); vec3 R=reflect(I,N); float fr=.03+.6*pow(1.-max(dot(-I,N),0.),5.); c+=env(R)*fr*gloss*1.6; c+=vec3(1.,.96,.86)*pow(max(dot(R,sun),0.),38.)*gloss*1.1;
        if(map>0.&&v.z<1.5){ vec3 m=v.w<.5?vec3(1.,.98,.92):v.w<1.5?vec3(1.,.76,.2):vec3(.93,.2,.16); c=mix(c,v.z>.5?dark:m,map); } c=mix(c,sky2,smoothstep(fog.x,fog.y,dist)*.92*(1.-map)); gl_FragColor=vec4(c,1.); }`}),this.brass=new Ft({uniforms:Object.assign({tint:{value:Ii("#e0a83e")}},r),vertexShader:`varying vec3 n,w; void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
m=m*instanceMatrix;
#endif
vec4 p=m*vec4(position,1.); w=p.xyz; n=normalize(mat3(m)*normal); gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`precision highp float; varying vec3 n,w; uniform vec3 tint; uniform vec2 fog; ${ts} void main(){ vec3 N=normalize(n), I=normalize(w-cameraPosition), R=reflect(I,N); vec3 c=tint*(.38+.3*N.y+.4*max(dot(N,sun),0.))+env(R)*tint*.55; c+=pow(max(dot(R,sun),0.),40.); c=mix(c,sky2,smoothstep(fog.x,fog.y,length(w-cameraPosition))*.92); gl_FragColor=vec4(c,1.); }`}),this.padM=new Ft({uniforms:r,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Qt,vertexShader:"attribute vec2 uv2; varying vec2 u; void main(){ u=uv2; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform float tm; uniform vec3 rail,dark; void main(){ float f=fract(u.y*3.-tm*2.6+abs(u.x)*.9); float a=smoothstep(.0,.06,f)*smoothstep(.56,.5,f)*smoothstep(1.,.94,abs(u.x)); gl_FragColor=vec4(mix(rail,vec3(1.,.95,.6),.35+.35*sin(tm*9.)),a*.95); }"}),this.ball=new Zn(1,44,30),this.mb=Array.from({length:6},()=>this.marble(this.s,r)),this.orbM=this.marbleMat(r),this.orbs=Array.from({length:9},()=>{let o=this.orbM.clone();o.uniforms=Object.assign({},this.orbM.uniforms,{ctr:{value:bt(0,0,0)},inv:{value:new ze},a:{value:new Ne},b:{value:new Ne},c:{value:new Ne},kind:{value:0}});let h=new Ot(this.ball,o);return this.s.add(h),h}),this.sh=this.mb.map(()=>{let o=new Ot(new ua(2,2),new Ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,side:Qt,uniforms:{c:{value:new Ne},k:{value:1},g:{value:1}},vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 u; uniform vec3 c; uniform float k,g; void main(){ float r=length(u), s=smoothstep(1.,.35,r), l=smoothstep(.42,.0,length(u-vec2(.16,.12)))*g; gl_FragColor=vec4(mix(vec3(.05,.03,.06),mix(c,vec3(1.),.45),l),(s*.5+l*.35)*k); }"}));return o.frustumCulled=!1,this.s.add(o),o}),this.tr=this.mb.map(()=>{let h=new si,c=[];h.setAttribute("position",new ti(new Float32Array(420),3).setUsage(Zo)),h.setAttribute("al",new ti(new Float32Array(140),1).setUsage(Zo));for(let u=0;u<69;u++)c.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);h.setIndex(c);let d=new Ot(h,new Ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Qt,uniforms:{c:{value:new Ne}},vertexShader:"attribute float al; varying float a; void main(){ a=al; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"uniform vec3 c; varying float a; void main(){ gl_FragColor=vec4(c,a*.58); }"}));return d.frustumCulled=!1,this.s.add(d),{m:d,n:70,p:[]}});let n=420,s=this.fx={n,i:0,p:new Float32Array(n*3),v:new Float32Array(n*3),l:new Float32Array(n),L:new Float32Array(n).fill(1),z:new Float32Array(n),b:new Float32Array(n),c:new Float32Array(n*3),g:new Float32Array(n)},l=new si;l.setAttribute("position",new ti(s.p,3)),l.setAttribute("sz",new ti(s.z,1)),l.setAttribute("co",new ti(s.c,3)),s.m=new Ft({uniforms:{k:{value:1}},vertexShader:"attribute float sz; attribute vec3 co; varying vec3 c; uniform float k; void main(){ c=co; vec4 p=viewMatrix*vec4(position,1.); gl_PointSize=min(k*.06,sz*k/max(.6,-p.z)); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 c; void main(){ vec2 u=gl_PointCoord-.5; if(length(u)>.5) discard; gl_FragColor=vec4(c+smoothstep(.2,.05,length(u+vec2(.15,.15)))*.5,1.); }"}),this.pt=new kc(l,s.m),this.pt.frustumCulled=!1,this.s.add(this.pt)}marbleMat(t,i){return new Ft({defines:{STEPS:i?44:16},uniforms:{sky1:t.sky1,sky2:t.sky2,sun:t.sun,tm:t.tm,ctr:{value:bt(0,0,0)},inv:{value:new ze},a:{value:new Ne},b:{value:new Ne},c:{value:new Ne},kind:{value:0}},vertexShader:Yv,fragmentShader:qv})}marble(t,i,r){let a=new Ot(this.ball,this.marbleMat(i,r));return a.frustumCulled=!1,a.scale.setScalar(mi),t.add(a),{m:a,u:a.material.uniforms,q:new ii().setFromAxisAngle(bt(.4,.8,.45).normalize(),Math.random()*6)}}dress(t,i){t.u.kind.value=i.kind;for(let r of"abc")t.u[r].value.copy(Ii(ki[i[r]]))}turn(t){t.m.quaternion.copy(t.q),t.u.ctr.value.copy(t.m.position),t.u.inv.value.setFromMatrix4(new ut().makeRotationFromQuaternion(t.q)).transpose()}size(){let t=this.c.clientWidth,i=this.c.clientHeight;t&&(t!==this.w||i!==this.h)&&(this.w=t,this.h=i,this.r.setSize(t,i,!1))}paint(t,i){let r=i||this.u;t.inks.forEach((a,n)=>r.inks.value[n].copy(Ii(a))),r.style.value=t.style,r.sky1.value.copy(Ii(t.sky[0])),r.sky2.value.copy(Ii(t.sky[1])),r.w0&&(r.w0.value.copy(Ii(t.wood[0])),r.w1.value.copy(Ii(t.wood[1])),r.rail.value.copy(Ii(t.rail)),r.dark.value.copy(Ii(t.ink)))}load(t,i,r){this.M=t,this.pal=i,this.paint(i),this.looks=r,this.tint=r.map(A=>ki[A.a]);let a=this.u,n=this.s;a.fin.value=t.finish,a.sta.value=t.start+16,this.g&&(n.remove(this.g),this.g.traverse(A=>{A.geometry&&A.geometry!==this.ball&&A.geometry.dispose()}));let s=this.g=new ta;n.add(s),n.background=a.sky2.value,r.forEach((A,N)=>{this.dress(this.mb[N],A);let U=Ii(ki[A.a]);this.sh[N].material.uniforms.c.value.copy(U),this.sh[N].material.uniforms.g.value=[3,4,7].includes(A.kind)?0:1,this.tr[N].m.material.uniforms.c.value.copy(U),this.tr[N].p=[]}),a.rip.value.forEach(A=>{A.z=99});let l=A=>{let N=[],U=1-A;for(let D=0;D<=14;D++){let O=Ve(-It,It,D/14);N.push([O,Ma(O)*U,0])}let E=Ma(It)*U,I=D=>[[0,.03],[-.04,.72],[.12,.98],[.36,.98],[.5,.05]].map(([O,Y])=>[D*(It+O),E+Y,1]);N.push(...I(1));for(let D=0;D<=8;D++){let O=Ve(It+.5,-It-.5,D/8);N.push([O,Ma(O*.93)*U-.55+.35*Math.pow(Math.abs(O)/(It+.5),6),2])}return N.push(...I(-1).reverse()),N},o=l(0),h=o.length,c=A=>A.map((N,U)=>{let E=A[(U+h-1)%h],I=A[(U+1)%h];E[2]!==N[2]&&(E=N),I[2]!==N[2]&&(I=N);let D=I[0]-E[0],O=I[1]-E[1],Y=Math.hypot(D,O)||1;return[-O/Y,D/Y]}),d=c(o),u=A=>{for(let N of t.corners)if(A>=N.a-14&&A<=N.b)return N.level;return 0},p=[],v=[],_=[],g=[],f=0,b=()=>{if(f>1){let A=new si;A.setAttribute("position",new Et(p,3)),A.setAttribute("normal",new Et(v,3)),A.setAttribute("q",new Et(_,4)),A.setIndex(g),s.add(new Ot(A,this.wood))}p=[],v=[],_=[],g=[],f=0},P=A=>{let N=t.flat(A),U=N>0?l(N):o,E=N>0?c(U):d,I=t.pos(A),D=t.right(A),O=t.up(A),Y=u(A);if(U.forEach(([V,q,se],xe)=>{p.push(I[0]+D[0]*V+O[0]*q,I[1]+D[1]*V+O[1]*q,I[2]+D[2]*V+O[2]*q);let[Z,te]=E[xe];v.push(D[0]*Z+O[0]*te,D[1]*Z+O[1]*te,D[2]*Z+O[2]*te),_.push(A,V,se,Y)}),f)for(let V=0;V<h;V++){let q=(f-1)*h+V,se=(f-1)*h+(V+1)%h;g.push(q,q+h,se,se,q+h,se+h)}f++},y=()=>{let A=(f-1)*h,N=U=>A+28-Math.round(U*8/14);for(let U=0;U<14;U++)g.push(A+U,A+U+1,N(U),A+U+1,N(U+1),N(U))};for(let A=0;A<=t.len+.01;A+=gt){if(t.jumps.find(U=>A>U.s+.01&&A<U.s+U.gap-.01)){f&&(y(),b());continue}P(Math.min(A,t.len-.01)),f===1&&y(),f>34&&(b(),P(A))}y(),b();for(let A of t.pads){let N=new si,U=[],E=[],I=[],D=A.wide?3.1:1.35;for(let O=0;O<=5;O++)for(let Y=0;Y<=8;Y++){let V=(Y/8-.5)*2,q=t.at(A.s-2.2+O*.9,A.d+V*D,.05);if(U.push(...q),E.push(V,O/5),O<5&&Y<8){let se=O*9+Y;I.push(se,se+9,se+1,se+1,se+9,se+10)}}N.setAttribute("position",new Et(U,3)),N.setAttribute("uv2",new Et(E,2)),N.setIndex(I),s.add(new Ot(N,this.padM))}let T=new Ni,w=(A,N,U)=>{if(!N.length)return;let E=new Fc(A,this.brass,N.length);return E.frustumCulled=!1,N.forEach((I,D)=>{U(I),T.updateMatrix(),E.setMatrixAt(D,T.matrix)}),s.add(E),E},m=A=>{T.position.copy(Yt(t.at(A.s,A.d,.55))),T.quaternion.setFromUnitVectors(bt(0,1,0),Yt(t.up(A.s))),T.scale.setScalar(1)};w(new rl(.36,.42,1.3,14),t.pegs,m),w(new Zn(.5,14,10),t.pegs,A=>{m(A),T.position.addScaledVector(Yt(t.up(A.s)),.75)});let S=[];for(let A=8;A<t.len;A+=27)!t.gapAt(A)&&!t.loopAt(A)&&S.push(A);let R=A=>{let N=t.pos(A);for(let U=0;U<t.n;U+=3){let E=t.P[U];if(Math.abs(U*gt-A)>24&&E[1]<N[1]-3&&Math.hypot(N[0]-E[0],N[2]-E[2])<6.5)return!1}return!0};w(new rl(.28,.4,1,9),S.filter(R),A=>{let N=t.at(A,0,-.6),U=t.ink(N[2]);T.position.set(N[0],(N[1]+U)/2,N[2]),T.quaternion.identity(),T.scale.set(1,N[1]-U,1)});let F=rr(t.seed+5);this.orbs.forEach((A,N)=>{let U=(N+.3+F()*.5)/9*t.len,E=N&1?1:-1,I=t.pos(U),D=t.right(U),O=4+F()*9,Y=E*(34+F()*60);A.position.set(I[0]+D[0]*Y,I[1]+(F()-.35)*26,I[2]+D[2]*Y),A.scale.setScalar(O),A.userData={y:A.position.y,p:F()*6,q:new ii().setFromAxisAngle(bt(F()-.5,1,F()-.5).normalize(),F()*6)};let V=A.material.uniforms;V.kind.value=[0,1,6,2,0,1,6,0,1][N],V.a.value.copy(a.inks.value[1]),V.b.value.copy(a.inks.value[3]),V.c.value.copy(a.inks.value[4])}),this.first=!0,this.fx.l.fill(0),this.fx.z.fill(0)}plan(t,i,r){let a=this.w,n=this.h,s=Math.min(devicePixelRatio||1,2),l=this.M;t.width!==Math.round(a*s)&&(t.width=Math.round(a*s),t.height=Math.round(n*s));let o=t.getContext("2d");if(o.setTransform(s,0,0,s,0,0),o.clearRect(0,0,a,n),r<=0)return;o.globalAlpha=r,this.cam.updateMatrixWorld();let h=bt(0,0,0),c=p=>(h.set(...l.P[p]).project(this.cam),[(h.x+1)/2*a,(1-h.y)/2*n]),d=Ee(Math.floor(i/gt),2,l.n-1),u=(p,v,_,g)=>{o.beginPath();for(let f=p;f<=v;f+=2){let b=c(f);f===p?o.moveTo(...b):o.lineTo(...b)}o.lineWidth=_,o.strokeStyle=g,o.stroke()};o.lineJoin=o.lineCap="round",u(0,d,13,this.pal.ink),u(0,d,8,"#fff8ea"),o.lineCap="butt";for(let p of l.corners)p.level&&p.a/gt<d&&u(Math.floor(p.a/gt),Math.min(d,Math.ceil(p.b/gt)),8,p.level===2?"#ff5a48":"#ffc23c");for(let p of l.loops)if(p.s/gt<d){let v=c(Math.round((p.s+p.len/2)/gt));o.beginPath(),o.arc(v[0],v[1],7.5,0,7),o.fillStyle=this.pal.rail,o.fill(),o.lineWidth=3,o.strokeStyle=this.pal.ink,o.stroke()}o.globalAlpha=1}puff(t,i,r,a,n,s){let l=this.fx,o=l.i=(l.i+1)%l.n;l.p.set(t,o*3),l.v.set(i,o*3),l.l[o]=l.L[o]=a,l.b[o]=l.z[o]=r,l.g[o]=s??18,l.c.set([n.r,n.g,n.b],o*3)}splash(t,i){this.u.rip.value.reduce((n,s)=>n.z>s.z?n:s).set(t[0],t[2],0);for(let n=0;n<46;n++){let s=Math.random()*6.28,l=3+Math.random()*7;this.puff([t[0],t[1]+.3,t[2]],[Math.cos(s)*l,8+Math.random()*13,Math.sin(s)*l],.3+Math.random()*.7,.9+Math.random()*.7,n%3?this.u.inks.value[n%5]:i)}}glint(t,i,r){let a=new Ne(1,1,.95);for(let n=0;n<i;n++)this.puff([t[0],t[1]+.3,t[2]],[(Math.random()-.5)*12*r,2+Math.random()*6*r,(Math.random()-.5)*12*r],.07+Math.random()*.12,.25+Math.random()*.3,n&1?a:this.u.rail.value)}frame(t,i,r,a,n){this.size();let s=this.M;if(!s||!this.w)return;let l=t.me,o=this.u,h=this.w<this.h,c=a==="map"?1:a==="dive"?1-Wt(0,.5,n):0;o.tm.value=r*.001,o.map.value=c,o.fog.value.set(150+c*4e3,620+c*9e3),o.rip.value.forEach(D=>{D.z+=i}),t.all.forEach((D,O)=>{let Y=this.mb[O],V=Yt(D.p),q=Yt(s.up(D.s)),se=Yt(s.fwd(D.s)),xe=Yt(s.right(D.s)),Z=D.fell>0?Yt(D.fv||[0,0,0]):se.clone().multiplyScalar(D.v).addScaledVector(xe,D.w),te=q.clone().cross(Z),ge=te.length();ge>.01&&i&&Y.q.premultiply(new ii().setFromAxisAngle(te.divideScalar(ge),ge*i/mi*.8)).normalize(),Y.m.position.copy(V),this.turn(Y);let Ae=c<.7&&Math.abs(D.s-l.s)<420&&!(D.fell>0&&D.wet)&&!(D.ghost>0&&Math.floor(D.ghost*9)&1);Y.m.visible=Ae;let Te=this.sh[O],he=s.at(D.s,D.d,.04),Ge=s.gapAt(D.s);if(Te.visible=Ae&&D.fell<=0&&!Ge,Te.visible){let Re=Math.max(0,D.p[1]-he[1]-mi),et=Ee(D.d/It,-1,1),wt=q.clone().addScaledVector(xe,-et*et*Math.sign(et)*1.3*(1-s.flat(D.s))).normalize();Te.position.set(...he);let pt=se.clone().cross(wt).normalize();Te.quaternion.setFromRotationMatrix(new ut().makeBasis(pt,wt.clone().cross(pt),wt)),Te.scale.setScalar(1.05+Re*.12),Te.material.uniforms.k.value=1/(1+Re*.35)}let Ue=this.tr[O];if(Ue.m.visible=Ae||c<.7&&Ue.p.length>0,i&&a==="ride"){let Re=D.fell<=0&&!D.air,et=Ue.p[0];if(!et||Math.abs(et.s-D.s)>1.1){Ue.p.unshift({s:D.s,on:Re,a:Re?[s.at(D.s,D.d-.14,.03),s.at(D.s,D.d+.14,.03)]:null}),Ue.p.length>Ue.n&&Ue.p.pop();let wt=Ue.m.geometry.attributes.position,pt=Ue.m.geometry.attributes.al,ft=null;for(let at=Ue.n-1;at>=0;at--){let Dt=Ue.p[at],lt=Ue.p[at-1];Dt&&Dt.a&&(ft=Dt.a);let At=ft||[[0,-999,0],[0,-999,0]],zt=Dt&&Dt.on&&(!lt||lt.on)&&ft?(1-at/Ue.n)*(lt&&Math.abs(lt.s-Dt.s)>6?0:1):0;wt.setXYZ(at*2,...At[0]),wt.setXYZ(at*2+1,...At[1]),pt.setX(at*2,zt),pt.setX(at*2+1,zt)}wt.needsUpdate=pt.needsUpdate=!0}}}),this.orbs.forEach(D=>{let O=D.userData;D.visible=c<.4,D.position.y=O.y+Math.sin(r*5e-4+O.p)*2;let Y={m:D,u:D.material.uniforms,q:O.q};O.q.premultiply(new ii().setFromAxisAngle(bt(.2,1,.1).normalize(),i*.12)),this.turn(Y)});let d=this.fx;for(let D=0;D<d.n;D++)if(d.l[D]>0){d.l[D]-=i,d.v[D*3+1]-=d.g[D]*i;for(let O=0;O<3;O++)d.p[D*3+O]+=d.v[D*3+O]*i;d.z[D]=d.l[D]<=0?0:d.b[D]*Math.min(1,d.l[D]/d.L[D]*1.8)}let u=this.pt.geometry.attributes;u.position.needsUpdate=u.sz.needsUpdate=u.co.needsUpdate=!0,d.m.uniforms.k.value=this.h*this.pr*.6;let p=bt(0,0,0),v=bt(0,0,0),_=bt(0,1,0),g=62,f=()=>{let D=s.loopAt(l.s)||s.loopAt(l.s+7)||s.loopAt(l.s-6),O=(h?7.4:6.8)+l.v*.03+(l.boost>0?.7:0),Y=Math.max(1,l.s-O),V=Yt(s.up(Y)),q=D?2.9:3.5;if(l.fell>0){p.copy(this.cp),v.set(...l.p),_.copy(this.cu),g=66;return}p.copy(Yt(s.at(Y,l.d*.55,0))).addScaledVector(V,q);let se=l.s+7+l.v*.12,xe=Yt(s.at(Math.min(s.len-2,se),l.d*.35,.9));if(v.copy(xe).lerp(Yt(l.p),D?.62:.35),l.air){let Z=s.at(l.s,l.d,mi)[1],te=Ee(l.p[1]-Z,-2,6);p.y+=te*.7,v.y+=te*.5}_.copy(Yt(s.up(l.s))).lerp(bt(0,1,0),D?0:.35).normalize(),g=(h?68:56)+Ee(l.v-14,0,30)*.5+(l.boost>0?6:0)},b=(s.x0+s.x1)/2,P=(s.z0+s.z1)/2,y=s.pos(s.len/2)[1],T=Math.tan(30*Math.PI/180),w=s.z1-s.z0+60,m=s.x1-s.x0+60,S=this.w/this.h,R=h?Math.max(w/2/T/.7,m/2/T/S):Math.max(w/2/T/S,m/2/T),F=D=>{p.set(b,y+R*D,P+(h?R*.115:0)),v.set(b,y,P+(h?R*.115:0)),_.set(h?0:1,0,h?-1:0)};this.cam.far=Math.max(2600,R*1.6);let A=1;if(a==="map")F(Ve(1,.94,n)),g=60;else if(a==="dive"){f();let D=p.clone(),O=v.clone(),Y=_.clone(),V=g;F(.94);let q=Wt(0,1,n);v.lerp(O,Wt(0,.6,n)),_.lerp(Y,Wt(.1,.7,n)).normalize(),p.lerp(D,Math.pow(q,.85)),g=Ve(60,V,q)}else if(a==="end"){let D=Yt(s.up(l.s)),O=r*3e-4,Y=Yt(s.right(l.s)),V=Yt(s.fwd(l.s));v.set(...l.p),p.copy(v).addScaledVector(V,Math.cos(O)*4.4).addScaledVector(Y,Math.sin(O)*4.4).addScaledVector(D,2.2),v.addScaledVector(D,.1),_.copy(D),g=44,l.pos<4&&Math.random()<i*24&&this.puff([v.x+(Math.random()-.5)*6,v.y+5,v.z+(Math.random()-.5)*6],[(Math.random()-.5)*2,-.5,(Math.random()-.5)*2],.1+Math.random()*.14,3,o.inks.value[Math.floor(Math.random()*5)],1.6)}else f(),A=0;this.first||A?(this.cp.copy(p),this.ct.copy(v),this.cu.copy(_)):(this.cp.lerp(p,1-Math.exp(-i*15)),this.ct.lerp(v,1-Math.exp(-i*13)),this.cu.lerp(_,1-Math.exp(-i*9)).normalize(),l.fell<=0&&this.cp.distanceTo(p)>5&&this.cp.lerp(p,.35)),this.shake=Math.max(0,this.shake-i*2.8);let N=this.shake*this.shake*.4;this.cam.position.copy(this.cp).add(bt((Math.random()-.5)*N,(Math.random()-.5)*N,0)),this.cam.up.copy(this.cu),this.cam.lookAt(this.ct),this.fov=A||this.first?g:Ve(this.fov||g,g,Math.min(1,i*5)),this.cam.fov=this.fov,this.first=!1,a==="end"?this.cam.setViewOffset(this.w,this.h*n,0,0,this.w,this.h):(this.cam.clearViewOffset(),this.cam.aspect=S),this.cam.updateProjectionMatrix();let U=1500+c*R*3,E=c>.5?b:this.cp.x,I=c>.5?P:this.cp.z+300;this.sheet.position.set(E,s.ink(I),I),this.sheet.rotation.set(-Math.PI/2-Math.atan(s.gs),0,0),this.sheet.scale.set(U,U,1),this.sky.position.copy(this.cam.position),this.r.render(this.s,this.cam),i>.024&&i<.2?this.slow++:this.slow=Math.max(0,this.slow-.5),this.slow>40&&this.pr>.8&&!this.lock&&(this.pr=Math.max(.8,this.pr-.2),this.r.setPixelRatio(this.pr),this.w=0,this.slow=0)}desk(t,i,r,a,n,s,l){if(this.size(),!this.w)return;if(!this.ds){let _=this.ds=new tl,g=this.du={inks:{value:Array.from({length:5},()=>new Ne)},style:{value:0},tm:{value:0},sky1:{value:new Ne},sky2:{value:new Ne},sun:{value:uu},asp:{value:1},sh:{value:bt(0,0,0)}};this.db=this.marble(_,g,!0),this.db.m.scale.setScalar(1),this.db.m.renderOrder=2;let f=new Ot(new ua(2,2),new Ft({uniforms:g,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 u; void main(){ u=position.xy; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`precision highp float; varying vec2 u; uniform float asp; uniform vec3 sh; ${ll} void main(){ vec2 p=u*vec2(asp,1.); vec3 c=paper(p*1.5+3.); vec2 e=p-sh.xy; float r=sh.z; if(r>0.){ vec2 s=e-vec2(.20,-.30)*r; c*=1.-.52*smoothstep(1.35,.55,length(s*vec2(1.,1.08))/r); } gl_FragColor=vec4(c,1.); }`}));f.frustumCulled=!1,f.renderOrder=-1,_.add(f),this.dc=new ni(26,1,.1,60)}this.dp!==a&&(this.dp=a,this.paint(a,this.du));let o=this.db;this.dl!==t&&(this.dl=t,t&&this.dress(o,t)),o.m.visible=!!t;let h=this.du,c=this.dc;h.tm.value=r*.001,h.asp.value=this.w/this.h,o.q.premultiply(new ii().setFromAxisAngle(bt(.25,.9,.3).normalize(),i*.7+(n.d||0))),n.e&&o.q.premultiply(new ii().setFromAxisAngle(bt(1,0,0),n.e)),n.d=n.e=0,o.m.position.set(0,0,0),this.turn(o);let d=this.h*s,u=this.w/d,p=Math.max(1/Math.tan(.2269),1/Math.tan(.2269)/u)*(l||1.45);c.position.set(0,.35*p*.2,p),c.lookAt(0,0,0),c.setViewOffset(this.w,d,0,0,this.w,this.h),c.updateProjectionMatrix();let v=1/(p*Math.tan(.2269))*s;h.sh.value.set(0,1-s,t?v:0),this.r.render(this.ds,c)}swatch(t,i,r,a){this.desk(null,0,i*9100,t,{},1);let n=document.createElement("canvas"),s=this.c.width;n.width=r,n.height=a;let l=Math.min(s,this.c.height*r/a),o=l*a/r;return n.getContext("2d").drawImage(this.c,0,i*137%Math.max(1,this.c.height-o),l,o,0,0,r,a),n.toDataURL("image/jpeg",.82)}};var rs={load(e,t,i){let r=(s,l)=>{let o=new Path2D;for(let h=Math.round(s/gt),c=0;h<=Math.min(e.n-1,l/gt);h+=2,c++)c?o.lineTo(e.P[h][0],e.P[h][2]):o.moveTo(e.P[h][0],e.P[h][2]);return o};this.M=e,this.tint=i,this.col={land:t.inks[1],ink:t.ink,way:"#fff8ea"},this.all=r(2,e.len-2),this.cor=e.corners.filter(s=>s.level).map(s=>[r(s.a,s.b),s.level]);let a=e.at(e.finish,-It-2),n=e.at(e.finish,It+2);this.fin=new Path2D,this.fin.moveTo(a[0],a[2]),this.fin.lineTo(n[0],n[2]),this.R=30,this.t=0,this.f=null},draw(e,t,i){let r=t.me,a=t.all.slice(1).map(F=>Math.abs(F.s-r.s)).sort((F,A)=>F-A)[2];if(this.R=Ve(this.R,Ee(11+a*1.25,16,105),Math.min(1,i*1.1)),this.t+=i,this.t<.03&&this.done===t)return;this.t=0,this.done=t;let n=e.clientWidth,s=e.clientHeight;if(!n)return;let l=Math.min(devicePixelRatio||1,2);e.width!==Math.round(n*l)&&(e.width=Math.round(n*l),e.height=Math.round(s*l));let o=this.M.right(r.s),h=Math.hypot(o[0],o[2])||1,c=o[2]/h,d=-o[0]/h;this.f=this.f?[Ve(this.f[0],c,.25),Ve(this.f[1],d,.25)]:[c,d];let u=Math.hypot(...this.f)||1,p=this.f[0]/u,v=this.f[1]/u,_=e.getContext("2d"),g=this.col,f=s*.6/this.R,b=n/2,P=s*.64,y=r.p[0],T=r.p[2],w=F=>{let A=F[0]-y,N=F[2]-T;return[b+f*(-A*v+N*p),P-f*(A*p+N*v)]};_.setTransform(l,0,0,l,0,0),_.fillStyle=g.land,_.fillRect(0,0,n,s),_.lineJoin=_.lineCap="round",_.setTransform(-l*f*v,-l*f*p,l*f*p,-l*f*v,l*(b-f*(-y*v+T*p)),l*(P+f*(y*p+T*v)));let m=Math.max(It*2,12/f),S=(F,A,N)=>{_.strokeStyle=A,_.lineWidth=N,_.stroke(F)};S(this.all,g.ink,m+5/f),S(this.all,g.way,m),_.lineCap="butt";for(let[F,A]of this.cor)S(F,A===2?"#ff6a58":"#ffcf5c",m);S(this.fin,g.ink,4.5),_.setLineDash([2.4,2.4]),S(this.fin,"#fff",4.5),_.setLineDash([]),_.setTransform(l,0,0,l,0,0);let R=(F,A,N,U,E)=>{_.beginPath(),_.arc(F,A,N,0,7),_.fillStyle=U,_.fill(),_.lineWidth=E,_.strokeStyle=g.ink,_.stroke()};for(let F of t.all.slice(1)){let[A,N]=w(F.p),U=Ee(A,8,n-8),E=Ee(N,8,s-8),I=Math.abs(U-A)+Math.abs(E-N)>2;R(U,E,I?4:5.2,this.tint[F.id],I?1.5:2)}R(b,P,8.5,g.ink,1),_.beginPath(),_.arc(b,P,6.2,0,7),_.fillStyle=this.tint[0],_.fill(),_.lineWidth=2,_.strokeStyle="#fff",_.stroke()}};var $v=[0,2,4,7,9],du=e=>{let t=Math.round(Ee(e,0,1)*13);return 196*Math.pow(2,($v[t%5]+12*Math.floor(t/5))/12)},Ie={c:null,on:!0,init(){if(this.c){this.c.state==="suspended"&&this.c.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.c=new e;this.out=t.createGain(),this.out.gain.value=this.on?.9:0;let i=t.createDynamicsCompressor();this.out.connect(i),i.connect(t.destination);let r=t.sampleRate*1.8,a=t.createBuffer(2,r,t.sampleRate);for(let h=0;h<2;h++){let c=a.getChannelData(h);for(let d=0;d<r;d++)c[d]=(Math.random()*2-1)*Math.pow(1-d/r,2.6)}this.rv=t.createConvolver(),this.rv.buffer=a;let n=t.createGain();n.gain.value=.3,this.rv.connect(n),n.connect(this.out);let s=t.createBuffer(1,t.sampleRate*2,t.sampleRate),l=s.getChannelData(0);for(let h=0;h<l.length;h++)l[h]=Math.random()*2-1;this.nb=s;let o=(h,c,d)=>{let u=t.createBufferSource();u.buffer=s,u.loop=!0;let p=t.createBiquadFilter();p.type=h,p.frequency.value=c,p.Q.value=d;let v=t.createGain();return v.gain.value=0,u.connect(p),p.connect(v),v.connect(this.out),u.start(),{fl:p,g:v}};this.wind=o("bandpass",500,.8),this.roll=o("bandpass",260,1.3),this.hum=o("lowpass",150,1.1),this.jet=o("bandpass",900,1.6)},mute(e){this.on=!e,this.c&&this.out.gain.setTargetAtTime(e?0:.9,this.c.currentTime,.05)},hush(){for(let e of["wind","roll","hum","jet"])this[e]&&this[e].g.gain.setTargetAtTime(0,this.c.currentTime,.12);this.band=!1},ride(e,t){let i=this.c;if(!i)return;let r=i.currentTime,a=Ee(t.v/44,0,1),n=!t.air&&t.fell<=0,s=(o,h,c)=>this[o].g.gain.setTargetAtTime(h,r,c||.06),l=e.loopAt(t.s)?1.5:1;s("wind",a*a*(t.air||t.fell>0?.3:.12)),this.wind.fl.frequency.setTargetAtTime(320+1100*a,r,.1),s("roll",n?(.1+.5*a)*l:0,.03),this.roll.fl.frequency.setTargetAtTime((190+620*a)*(1+Math.abs(t.d)*.09),r,.06),s("hum",n?.75*a*l:0,.04),this.hum.fl.frequency.setTargetAtTime(90+190*a,r,.1),s("jet",t.boost>0?.24:t.draft*.1,.09),this.jet.fl.frequency.setTargetAtTime(t.boost>0?2300:700,r,.25),this.music(r)},tone(e,t,i,r,a,n){let s=this.c;if(!s)return;let l=s.createOscillator(),o=s.createGain();return l.type=a||"sine",l.frequency.value=e,o.gain.setValueAtTime(0,t),o.gain.linearRampToValueAtTime(r,t+.006),o.gain.exponentialRampToValueAtTime(8e-4,t+i),l.connect(o),o.connect(this.out),n&&o.connect(this.rv),l.start(t),l.stop(t+i+.02),l},hit(e,t,i,r){let a=this.c;if(!a)return;let n=a.createBufferSource(),s=a.createGain(),l=a.createBiquadFilter();n.buffer=this.nb,l.type="highpass",l.frequency.value=r,s.gain.setValueAtTime(i,e),s.gain.exponentialRampToValueAtTime(8e-4,e+t),n.connect(l),l.connect(s),s.connect(this.out),n.start(e,Math.random()),n.stop(e+t)},startBand(){this.band=!0,this.beat=0,this.bt=this.c?this.c.currentTime+.05:0},bell(e,t,i,r){this.tone(e,t,r||.5,i,"sine",1),this.tone(e*3.98,t,.09,i*.35,"sine")},music(e){if(!this.band)return;let t=60/138/4;for(;this.bt<e+.12;){let i=this.beat%256,r=i%16,a=(i>>4)%8,n=this.bt+(r&1?t*.14:0),s=[98,98,130.8,110,98,98,146.8,130.8][a];if(r===0||r===6||r===10){let c=this.tone(128,n,.2,r?.24:.42);c&&c.frequency.exponentialRampToValueAtTime(46,n+.1)}(r===4||r===12)&&(this.hit(n,.09,.13,1900),this.tone(620,n,.05,.07,"triangle")),r%2===0&&this.hit(n,.022,r%4===2?.055:.02,8200),[0,3,6,8,11,14].includes(r)&&this.tone(s,n,.17,.16,"triangle");let l=[0,-1,7,4,-1,9,7,-1,12,-1,9,7,4,-1,7,2],o=[7,4,-1,12,9,-1,7,14,-1,12,9,7,-1,4,2,-1],h=i>>6&1?o[r]:l[(r+(a&1)*5)%16];h>=0&&this.bell(s*4*Math.pow(2,h/12),n,.045+(r%4===0?.02:0)),this.beat++,this.bt+=t}},boost(){if(!this.c)return;let e=this.c.currentTime;[784,988,1175,1568].forEach((t,i)=>this.bell(t,e+i*.05,.08,.35))},clack(e){if(!this.c)return;let t=this.c.currentTime,i=2300+Math.random()*700;this.tone(i,t,.07,.2*e),this.tone(i*1.71,t,.045,.14*e),this.tone(i*2.63,t,.03,.08*e),this.hit(t,.012,.3*e,4200)},ping(e){if(!this.c)return;let t=this.c.currentTime;[1318,2637,3520].forEach((i,r)=>this.tone(i,t,.5-r*.12,.12*e/(r+1),"sine",1)),this.hit(t,.02,.2*e,3e3)},bounce(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(150,t,.26,.42*e,"triangle");i&&(i.frequency.setValueAtTime(110,t),i.frequency.exponentialRampToValueAtTime(330,t+.14)),this.clack(.5*e),this.hit(t,.06,.25*e,700)},thud(e){if(!this.c)return;let t=this.c.currentTime,i=this.tone(170,t,.16,e);i&&i.frequency.exponentialRampToValueAtTime(70,t+.12),this.hit(t,.07,e*.4,1200)},splash(e){if(!this.c)return;let t=this.c.currentTime;this.hit(t,.5,.3*e,700),this.hit(t+.04,.35,.2*e,2400);for(let i=0;i<5;i++){let r=this.tone(420+Math.random()*500,t+.12+i*.07,.1,.09*e);r&&r.frequency.exponentialRampToValueAtTime(1100+Math.random()*600,t+.2+i*.07)}},drop(){if(!this.c)return;let e=this.tone(900,this.c.currentTime,.9,.09,"sine",1);e&&e.frequency.exponentialRampToValueAtTime(190,this.c.currentTime+.85)},end(e){this.c&&(e?[523,659,784,1047,1319]:[392,349,311,196]).forEach((t,i)=>this.tone(t,this.c.currentTime+i*.11,.8,.13,"triangle",1))},tick(e){this.c&&this.tone(e?880:440,this.c.currentTime,.25,.2,"triangle",1)}};var za=window.Native||null,hl=/iP(hone|ad|od)/.test(navigator.userAgent)?-1:1,Oi=null,pu=e=>{let t=e.accelerationIncludingGravity;if(!t||t.x==null)return;let i=Oi?.28:1,r=[t.x*hl,t.y*hl,t.z*hl];Oi=Oi?Oi.map((a,n)=>a+(r[n]-a)*i):r},fu=!za&&window.claude&&window.claude.use?window.claude.use("permissions").catch(()=>null):null,Ga={on:!1,start(){!za&&!this.on&&window.DeviceMotionEvent&&(this.on=!0,addEventListener("devicemotion",pu))},stop(){removeEventListener("devicemotion",pu),this.on=!1,Oi=null},async ask(){if(za)return za.hasTilt();if(!("ontouchstart"in window)||!window.DeviceMotionEvent)return!1;try{let e=fu?await Promise.race([fu,new Promise(t=>setTimeout(t,9e3))]):null;e&&e.request&&await e.request(["motion"])}catch{}try{window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&await DeviceMotionEvent.requestPermission()}catch{}this.start();for(let e=0;e<12&&!Oi;e++)await new Promise(t=>setTimeout(t,120));return!!Oi}},ka=za||{hasTilt:()=>!!Oi,tiltOn(e){e&&Ga.start()},tilt:()=>Oi?Oi.join(","):""},fr=180/Math.PI,cl=e=>(e%360+540)%360-180,we={mode:"tilt",sens:1,flip:!1,steer:0,gas:0,fwd:0,n:0,live:!1,raw:0,p0:null,r0:0,w0:0,side:!1,over:!1,lf:1,rawL:0,q0:null,touch:{steer:0,gas:.35},keys:{},has:()=>!!(ka&&ka.hasTilt&&ka.hasTilt()),on(e){this.has()&&ka.tiltOn(!!e),this.live=!1,this.v=null},useTilt(){return this.mode==="tilt"&&this.has()},clear(){this.p0=null,this.n=0},level(e,t,i){let[r,a,n]=e,s=Math.hypot(r,a,n)||1,l=Math.asin(Ee(-r/s,-1,1))*fr;this.side=Math.abs(l)>(t?28:46),this.over=!this.side&&n/s<-.3,this.p0=Math.atan2(n,a)*fr,this.w0=Math.atan2(-r,a)*fr,this.r0=i||Math.abs(l)>12?l:0,this.q0=t||null},blind(){return this.side&&!this.q0},read(e){if(!this.useTilt()){let g=this.touch,f=this.keys,b=Math.min(1,e*14),P=f.l||f.r||f.u||f.d;this.steer=Ve(this.steer,P?(f.r?1:0)-(f.l?1:0):g.steer,P?b*.6:b),this.gas=Ve(this.gas,f.d?-1:f.u?1:g.gas,b);return}let t=ka.tilt();if(!t)return;let i=t.split(",").map(Number),r=i.slice(0,3),a=i.length>6&&i.slice(3,7).every(Number.isFinite)&&Math.hypot(...i.slice(3,7))>.5?i.slice(3,7):null,[n,s,l]=r,o=Math.hypot(n,s,l);if(!(o>4))return;this.v=r.map(g=>g/o),this.q=a,this.live=!0,this.p0==null&&this.level(r,a);let h,c;if(this.side){if(h=cl(Math.atan2(-n,s)*fr-this.w0),c=0,a&&this.q0){let[g,f,b,P]=this.q0,[y,T,w,m]=a,S=P*y-g*m-f*w+b*T,R=P*m+g*y+f*T+b*w;c=-cl(2*Math.atan2(S,R)*fr)}}else h=this.rawL=Math.asin(Ee(-n/o,-1,1))*fr-this.r0,this.over&&(h*=this.lf),c=cl(Math.atan2(l,s)*fr-this.p0);this.raw=c;let d=[32,24,17][this.sens],u=(g,f)=>Math.sign(g)*Math.max(0,Math.abs(g)-f),p=Ee(u(h,1.5)/d,-1,1),v=u(c*(this.flip?-1:1),2),_=this.fwd||[14,11,8][this.sens];this.steer=Math.sign(p)*Math.pow(Math.abs(p),1.18),this.gas=Ee(v/(v>0?_:[15,12,9][this.sens]),-1,1)},settle(e,t){if(e&&(this.n=0),!this.useTilt()||!this.live||!this.v)return;if(this.n||(this.sv=[0,0,0],this.sq=this.q?[0,0,0,0]:null),this.n++,this.v.forEach((r,a)=>{this.sv[a]+=r}),this.sq&&this.q){let r=this.sq.reduce((a,n,s)=>a+n*this.q[s],0)<0?-1:1;this.q.forEach((a,n)=>{this.sq[n]+=a*r})}let i=this.sq?Math.hypot(...this.sq):0;this.level(this.sv,i>0?this.sq.map(r=>r/i):null,t)},centre(){if(!(!this.useTilt()||!this.v))if(this.side){let e=this.w0;this.level(this.v,this.q,!0),this.w0=e,this.side=!0}else this.p0=Math.atan2(this.v[2],this.v[1])*fr}};var J=e=>document.querySelector(e),yi=e=>String(e).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Fi=["","1st","2nd","3rd","4th","5th","6th"],Ha=e=>e>=60?Math.floor(e/60)+":"+(e%60).toFixed(1).padStart(4,"0"):e.toFixed(1)+" s",mr=window.Native||null,Ir=(e,t)=>{try{let i=mr?mr.load(e):localStorage.getItem("marblehorn_"+e);return i?JSON.parse(i):t}catch{return t}},Bt=(e,t)=>{try{mr?mr.save(e,JSON.stringify(t)):localStorage.setItem("marblehorn_"+e,JSON.stringify(t))}catch{}},G={best:Ir("times",{}),own:Ir("own",[]),mute:Ir("mute",!1),lg:Object.assign({open:0,s:{}},Ir("league",{})),set:Object.assign({mode:"tilt",sens:1,flip:!1,help:!0,fwd:0,tuned:0,over:1},Ir("set",{})),look:Object.assign({},zl,Ir("look",{})),seen:Ir("seen",0),mode:"",M:null,r:null},gr=()=>{we.mode=G.set.mode,we.sens=G.set.sens,we.flip=G.set.flip,we.fwd=G.set.fwd,we.lf=G.set.over};gr();var ul=new Map,as=e=>(ul.has(e.id)||ul.set(e.id,e.prof?Ja(e.prof,e.t):fs(e.seed,e.diff,e.len)),ul.get(e.id)),mu=e=>Er(e)||G.own.find(t=>t.id===e),ns=e=>e.seed||Math.abs([...e.id].reduce((t,i)=>t*31+i.charCodeAt(0)|0,7))%9973+1,vr=e=>{document.body.className=e},mt=e=>{try{if(mr)return mr.haptic(e);navigator.vibrate&&navigator.vibrate(e>=3?[45,60,45]:[8,18,35][e])}catch{}};function _r(e){let t=oi[e%oi.length],i=document.documentElement.style,r=(a,n)=>"#"+[1,3,5].map(s=>Math.round(parseInt(a.substr(s,2),16)*(1-n)+255*n).toString(16).padStart(2,"0")).join("");i.setProperty("--ink",t.ink),i.setProperty("--mid",r(t.ink,.17)),i.setProperty("--hot",t.rail),i.setProperty("--on",Hl(t.rail)>.52?"#1a1410":"#fff"),i.setProperty("--pale",t.inks[2]),G.pal=t}var fa=null;async function ss(e){try{if(mr)return mr.keepOn(e);e&&!fa&&navigator.wakeLock?fa=await navigator.wakeLock.request("screen"):!e&&fa&&(fa.release(),fa=null)}catch{fa=null}}var Va=(e,t)=>`<p class="cor"><span><i></i>${e[0]} flat out</span><span><i class="a"></i>${e[1]} ease off</span><span><i class="r"></i>${e[2]} brake</span>${t||""}</p>`,dl=e=>e.corners.reduce((t,i)=>(t[i.level]++,t),[0,0,0]);var gu,Mu,Ji,vu=["The Wobbler","Swirl Drop","Pocketful","Rattle and Roll","Glass Half Full","Lost My Marbles","The Clacker","Round the Twist","Ink Spiller","Taw and Order"],pl=(e,t)=>e.pz[Ee(Math.round(t/3),0,e.n-1)]/ar,k={prof:null,t:.5},ma=e=>.5+.34*Math.sin(e*9.2+.4)*Wt(0,.16,e)*(1-Wt(.86,1,e)),Kv=["Sweeping","Gentle","Natural","Tight","Hairpins"],fl=()=>{let e=J("#live"),t=e.clientWidth,i=e.clientHeight,r=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--top"))||0,a=26,n=r+90,s=i-30;return{w:t,h:i,m:a,y0:n,y1:s,X:l=>a+l*(t-2*a),Y:l=>n+l*(s-n)}},ga=e=>{let t=0;for(let i=0;i<Mt;i++)t+=k.prof[e*Mt+i]>=0;return t>Mt*.6},_u=e=>(e/1e3).toFixed(1)+" km";function xu(e){({home:gu,start:Mu,Snd:Ji}=e),clearTimeout(k.late),k.late=0,G.mode="draw",vr("rec"),G.after=!1,k.prof=new Float32Array(Mt*Ka).fill(-1),k.n=1,k.k=0,k.id="d"+Date.now().toString(36),k.j=null,k.jm=0,k.say="",k.any=!1,k.dirty=!0,k.sh=null,k.t=.5,k.t0=performance.now(),k.pal=k.pal==null?Math.floor(Math.random()*oi.length):(k.pal+1)%oi.length,_r(k.pal),J("#rec").innerHTML='<canvas id="live"></canvas><button class="pill tl" id="rb">Back</button><div class="seg tool"><button id="ml" aria-pressed="true">Line</button><button id="mj" aria-pressed="false">Jumps</button><button id="mo" aria-pressed="false">Loops</button></div><button class="pill tr" id="pal">Ink</button><div class="deck"><div class="parts" id="ps2"></div><div id="rt"></div><label class="bend"><span>Bends</span><input type="range" id="tw" min="0" max="100" step="5" value="50"><b id="tn">Natural</b></label><div class="bend len"><span>Length</span><button id="lm" aria-label="Shorter">\u2212</button><b id="ln"></b><button id="lp" aria-label="Longer">+</button></div><div class="two"><button class="btn alt" id="cl" disabled>Start again</button><button class="btn" id="up" disabled>Race it</button></div></div>',Zi();let t=h=>{k.k=Ee(h,0,k.n-1),k.say="",k.dirty=!0,k.t0=performance.now(),Zi()},i=h=>{k.jm=h,k.say="",k.dirty=!0,Zi()};J("#rb").onclick=gu,J("#pal").onclick=()=>{k.pal=(k.pal+1)%oi.length,_r(k.pal),k.dirty=!0},J("#ml").onclick=()=>i(0),J("#mj").onclick=()=>i(1),J("#mo").onclick=()=>i(3),J("#ps2").onclick=h=>{let c=h.target.closest("button");c&&t(+c.dataset.k)},J("#cl").onclick=()=>{k.prof.fill(-1,k.k*Mt,(k.k+1)*Mt),k.j&&(k.j=k.j.filter(h=>Math.floor(h[0])!==k.k)),k.prof.every(h=>h<0)&&(k.j=null),k.jm=0,k.say="",k.t0=performance.now(),Wa(),Zi()},J("#up").onclick=()=>{let h=[...Array(k.n).keys()].find(c=>!ga(c));h==null?e_():t(h)},J("#lp").onclick=()=>{if(k.n>=Ka)return;let h=ga(k.n-1);k.n++,k.say="",Wa(),t(h?k.n-1:k.k)},J("#lm").onclick=()=>{k.n<2||(k.n--,Wa(),t(k.k))},J("#tw").oninput=h=>{k.t=h.target.value/100,k.say="",J("#tn").textContent=Kv[Math.min(4,Math.floor(k.t*5))],k.late||(k.late=setTimeout(()=>{k.late=0,G.mode==="draw"&&k.any&&(Wa(),Zi())},80))};let r=J("#live"),a=null,n=-1,s=h=>{let c=r.getBoundingClientRect(),d=fl();return[k.k*Mt+Ee((h.clientY-c.top-d.y0)/(d.y1-d.y0),0,1)*(Mt-1),Ee((h.clientX-c.left-d.m)/(d.w-2*d.m),0,1)]},l=(h,c)=>{let d=Math.max(1,Math.ceil(Math.abs(c[0]-h[0])));for(let u=0;u<=d;u++)k.prof[Ee(Math.round(h[0]+(c[0]-h[0])*u/d),k.k*Mt,(k.k+1)*Mt-1)]=h[1]+(c[1]-h[1])*u/d},o=h=>{let c=du(h[1]),d=performance.now();c===n&&d-k.st<260||d-(k.st||0)<55||(n=c,k.st=d,Ji.c&&(Ji.tone(c,Ji.c.currentTime,.5,.16,"sine",1),Ji.tone(c*2,Ji.c.currentTime,.2,.05,"triangle")),mt(0))};r.onpointerdown=h=>{if(Ji.init(),k.jm){let c=r.getBoundingClientRect();Jv(h.clientX-c.left,h.clientY-c.top);return}try{r.setPointerCapture(h.pointerId)}catch{}a=s(h),k.any=!0,k.sh=null,k.say="",l(a,a),k.dirty=!0,o(a)},r.onpointermove=h=>{if(!a)return;let c=h.getCoalescedEvents?h.getCoalescedEvents():[];for(let d of c.length?c:[h]){let u=s(d);l(a,u),a=u}k.dirty=!0,o(a)},r.onpointerup=r.onpointercancel=()=>{a&&(a=null,n=-1,Wa(),Zi())}}function Wa(){k.dirty=!0,k.sh=null,k.any=k.prof.some(i=>i>=0);let e=0;for(;e<k.n&&ga(e);)e++;if(k.m=e,!e)return;let t=Tu(k.prof.subarray(0,e*Mt));k.prof.set(t),k.pts=Ja(t,k.t),k.sh=nr(k.pts),k.auto=xs(k.sh,rr(ns({id:k.id})),.4),k.fit=k.j?en(k.sh,k.j):k.auto}function Su(){let e=k.sh,t=fl(),i=.01;for(let a=0;a<e.n;a+=2)i=Math.max(i,Math.abs(e.px[a])/270);let r=Math.min(1,.5/i)/270;return a=>{let n=Ee(Math.round(a/3),0,e.n-1);return[t.X(.5-e.px[n]*r),t.Y(e.pz[n]/ar-k.k)]}}function Jv(e,t){let i=k.jm===3,r=i?"loop":"jump";if(!k.sh||k.k>=k.m)return k.say=`Draw this part of the track first, then add ${r}s.`,Zi();let a=k.sh,n=Su(),s=-1,l=46;for(let c=0;c<a.len;c+=3){let d=a.pz[Math.round(c/3)]/ar-k.k;if(d<-.02||d>1.02)continue;let u=n(c),p=Math.hypot(u[0]-e,u[1]-t);p<l&&(l=p,s=c)}if(s<0)return k.say=`Tap on the track to add a ${r}.`,Zi();k.j||(k.j=k.auto.map(([c,d])=>[+pl(a,c).toFixed(4),d]));let o=null,h=34;for(let c of k.j){let d=n(sr(a,c[0])),u=Math.hypot(d[0]-e,d[1]-t);u<h&&(h=u,o=c)}if(o)o[1]===1&&!i&&!xa(a,sr(a,o[0]),2)?(o[1]=2,k.say="Big gap. Tap again to take it away.",mt(2),Ji.tick(1)):(k.j=k.j.filter(c=>c!==o),k.say=`${o[1]===3?"Loop":"Jump"} removed.`,mt(0));else{let c=i?3:1,d=xa(a,s,c),u=k.j.some(p=>Math.abs(sr(a,p[0])-s)<=(p[1]===2&&sr(a,p[0])<s?80:60));d||u?(k.say=u?"Too close to another jump or loop.":d==="bend"?`Too close to a bend for a ${r}. Try a straighter bit.`:`Too close to the ${d}.`,mt(1)):(k.j.push([+pl(a,s).toFixed(4),c]),k.say=i?"Loop added. Tap it again to remove it.":"Jump added. Tap it again for a bigger gap.",mt(2),Ji.tick(0))}k.fit=en(a,k.j),k.dirty=!0,Zi()}function Zi(){let e=k.sh&&k.m===k.n,t=[0,0,0],i=k.sh?k.fit.filter(o=>o[1]<3).length:0,r=k.sh?k.fit.length-i:0,a=k.sh&&k.j?k.j.filter(o=>o[0]<k.m).length-i-r:0,n=[...Array(k.n).keys()].find(o=>!ga(o)),s=ga(k.k);k.sh&&k.sh.corners.forEach(o=>t[o.level]++),J("#up").disabled=!e&&(!s||n==null),J("#up").textContent=e||n==null||n===k.k?"Race it":`Draw part ${n+1}`,J("#cl").disabled=!k.any,J("#cl").textContent=k.n>1?`Redo part ${k.k+1}`:"Start again",J("#ml").setAttribute("aria-pressed",!k.jm),J("#mj").setAttribute("aria-pressed",k.jm===1),J("#mo").setAttribute("aria-pressed",k.jm===3),J("#ln").textContent=e?_u(k.sh.len):"about "+_u(k.n*1400),J("#lm").disabled=k.n<2,J("#lp").disabled=k.n>=Ka,J("#rec").classList.toggle("multi",k.n>1),J("#ps2").innerHTML=k.n>1?Array.from({length:k.n},(o,h)=>`<button data-k="${h}" aria-pressed="${h===k.k}" class="${ga(h)?"ok":""}">Part ${h+1}</button>`).join(""):"";let l=k.sh?Va(t,`<span><i class="j"></i>${i} jump${i===1?"":"s"}</span><span><i class="l"></i>${r} loop${r===1?"":"s"}</span>`):"";J("#rt").innerHTML=k.say?yi(k.say):k.jm?k.sh?a>0?`${a} ${a>1?"are":"is"} too close to a bend and will be left out.`:k.jm===3?"Tap a straight bit of track to add a loop. Tap a loop to remove it.":"Tap the track to add a jump. Tap a jump for a bigger gap, then again to remove it.":"Draw the track first, then add jumps and loops.":s?l:k.n>1?`Part ${k.k+1} of ${k.n}. Draw from the top down to the bottom.`:k.any?"Keep going, right down to the finish.":"Draw from the start at the top down to the finish."}var Zv=["#35d07f","#ffc23c","#ff4b3a"];function yu(e){let t=J("#live"),i=fl(),{w:r,h:a,X:n,Y:s}=i,l=Math.min(devicePixelRatio||1,2);if(!r||!k.dirty&&(k.any||k.k))return;(t.width!==Math.round(r*l)||t.height!==Math.round(a*l))&&(t.width=Math.round(r*l),t.height=Math.round(a*l)),k.dirty=!1;let o=t.getContext("2d"),h=oi[k.pal];o.setTransform(l,0,0,l,0,0),o.lineCap=o.lineJoin="round";let c=k.pal+":"+k.k+":"+t.width+"x"+t.height;if(k.key!==c){k.key=c;let y=k.bg=document.createElement("canvas");y.width=Math.ceil(r),y.height=Math.ceil(a);let T=y.getContext("2d");T.fillStyle=h.inks[1],T.fillRect(0,0,r,a);for(let w=0;w<15;w++){T.fillStyle=h.inks[[0,1,4,1,3][w%5]],T.globalAlpha=w%5===4?.75:.9,T.beginPath();let m=a*(w+.2)/14,S=(R,F)=>m+F+Math.sin(R*.013+w*1.7+k.k)*20+Math.sin(R*.034+w*.8)*9+Math.abs((R*.02+w*.3)%1*2-1)*(h.style===1?26:0);for(let R=0;R<=r+6;R+=6)R?T.lineTo(R,S(R,0)):T.moveTo(R,S(R,0));for(let R=r+6;R>=0;R-=6)T.lineTo(R,S(R,a/27+Math.sin(R*.021+w)*10));T.fill(),T.globalAlpha=.8,T.strokeStyle=h.inks[2],T.lineWidth=1.6,T.beginPath();for(let R=0;R<=r+6;R+=6)R?T.lineTo(R,S(R,-3)):T.moveTo(R,S(R,-3));T.stroke()}}o.drawImage(k.bg,0,0,r,a);let d=y=>{let T=k.prof[k.k*Mt+Ee(Math.round(y*(Mt-1)),0,Mt-1)];return T<0?null:T},u=k.k===0,p=k.k===k.n-1,v=null,_=null,g=!1;for(let y=0;y<Mt&&!g;y++)g=k.prof[k.k*Mt+y]>=0;if(k.sh&&k.k<k.m){let y=k.sh,T=Su();_=F=>T(F*3);let w=0,m=y.n-1,S=u?0:k.k-.12,R=p?k.n-.001:Math.min(k.m,k.k+1.12);for(;w<y.n-2&&y.pz[w]/ar<S;)w++;for(;m>w+1&&y.pz[m]/ar>R;)m--;v=[w,m]}let f=(y,T,w,m,S)=>{o.strokeStyle=S,o.lineWidth=m,o.beginPath();let R=!1;for(let F=0;F<=160;F++){let A=Qv(T,w,F/160),N=y(A);if(N==null){R=!1;continue}R?o.lineTo(n(N),s(A)):o.moveTo(n(N),s(A)),R=!0}o.stroke()},b=(y,T,w)=>{o.fillStyle=h.ink,o.fillRect(y-24,T-5,48,10);for(let m=0;m<12;m++)for(let S=0;S<2;S++)m+S&1&&(o.fillStyle="#fff",o.fillRect(y-22+m*3.7,T-3.6+S*3.6,3.7,3.6));w&&(o.font="17px Shrikhand,serif",o.textAlign="center",o.lineWidth=4,o.strokeStyle=h.inks[2],o.strokeText(w,y,T+(w==="Start"?-11:21)),o.fillStyle=h.ink,o.fillText(w,y,T+(w==="Start"?-11:21)))},P=(y,T,w,m)=>{let S=w===2?17:w===3?15:12.5;if(o.globalAlpha=m?1:.45,o.fillStyle=m?"#fff":"#b9bec9",o.strokeStyle=h.ink,o.lineWidth=3,o.beginPath(),o.arc(y,T,S,0,7),o.fill(),o.stroke(),w===3){o.strokeStyle=h.rail,o.lineWidth=4,o.beginPath(),o.arc(y,T-1,6.5,0,7),o.stroke(),o.beginPath(),o.moveTo(y-9,T+6),o.lineTo(y+9,T+6),o.stroke(),o.globalAlpha=1;return}o.fillStyle=h.rail,o.beginPath(),o.moveTo(y-S*.58,T+S*.38),o.lineTo(y+S*.5,T+S*.38),o.lineTo(y+S*.5,T-S*.5),o.closePath(),o.fill(),o.lineWidth=1.8,o.stroke(),o.globalAlpha=1};if(_){let y=(R,F,A,N)=>{o.strokeStyle=N,o.lineWidth=A,o.beginPath();for(let U=R;U<=F;U++){let E=_(U);U===R?o.moveTo(...E):o.lineTo(...E)}o.stroke()},[T,w]=v;y(T,w,17,h.ink),y(T,w,12,h.wood[0]),o.lineCap="butt";for(let R of k.sh.corners){if(R.b/3<T||R.a/3>w)continue;let F=Ee(Math.round(R.a/3),T,w),A=Ee(Math.round(R.b/3),T,w);A>F&&y(F,A,12,Zv[R.level])}o.lineCap="round",u&&b(..._(T),"Start"),p&&b(..._(w),"Finish");let m=new Set(k.fit.map(R=>Math.round(R[0]))),S=k.j||k.auto.map(R=>[pl(k.sh,R[0]),R[1]]);for(let[R,F]of S){if(R<k.k-.05||R>k.k+1.05||R>k.m)continue;let A=sr(k.sh,R),N=Math.round(A/3),U=_(N);P(U[0],U[1],F,m.has(Math.round(A)))}}else if(g)f(d,0,1,17,h.ink),f(d,0,1,12,h.wood[0]);else if(k.k){let y=k.prof[k.k*Mt-1],T=n(y<0?.5:y),w=s(0);o.fillStyle=h.rail,o.strokeStyle=h.ink,o.lineWidth=3,o.beginPath(),o.arc(T,w,12,0,7),o.fill(),o.stroke(),o.font="18px Shrikhand,serif",o.textAlign="center",o.lineWidth=4,o.strokeStyle=h.inks[2],o.strokeText("Carry on from here",Ee(T,90,r-90),w+36),o.fillStyle=h.ink,o.fillText("Carry on from here",Ee(T,90,r-90),w+36),p&&b(r/2,s(1),"Finish")}else{let y=Math.min(1,(e-k.t0)/2600%1.35),T=.02+.96*y;o.setLineDash([1,13]),f(ma,.02,.98,5,h.ink),o.setLineDash([]),f(ma,.02,T,11,h.ink),f(ma,.02,T,7,h.wood[0]),b(n(ma(0)),s(0),"Start"),b(n(ma(1)),s(1),"Finish"),o.fillStyle=h.rail,o.strokeStyle=h.ink,o.lineWidth=3,o.beginPath(),o.arc(n(ma(T)),s(T),13,0,7),o.fill(),o.stroke()}}var Qv=(e,t,i)=>e+(t-e)*i;function Tu(e){let t=e.length,i=Float32Array.from(e),r=-1;for(let a=0;a<t;a++)if(e[a]>=0){if(r<0)i.fill(e[a],0,a);else for(let n=r+1;n<a;n++)i[n]=e[r]+(e[a]-e[r])*(n-r)/(a-r);r=a}return r>=0&&i.fill(e[r],r),Array.from(i,(a,n)=>+((i[Math.max(0,n-1)]+2*a+i[Math.min(t-1,n+1)])/4).toFixed(3))}function e_(){let e={id:k.id,name:"",pal:k.pal,prof:Tu(k.prof.subarray(0,k.n*Mt)),t:k.t};k.j&&(e.j=k.j.filter(t=>t[0]<k.n));for(let t=0;t<20&&(!e.name||G.own.some(i=>i.name===e.name));t++)e.name=vu[Math.floor(Math.random()*vu.length)];mt(2),G.own.unshift(e),G.own.length>60&&(G.own.length=60),Bt("own",G.own),Mu(e,{})}var qe=new is(J("#gl")),dt=J("#ask"),ja={},kt={t:0,n:0},ls=0,Xa=0,Fr=e=>G.lg.s[e]||(G.lg.s[e]={round:0,pts:{},res:[],best:0}),Au=()=>Bt("league",G.lg);function Ru(e){let t=Fr(e);return["You",...Zt[e].rivals].map((r,a)=>({name:r,me:!a,p:t.pts[r]||0,w:(t.wins||{})[r]||0,i:a})).sort((r,a)=>a.p-r.p||a.w-r.w||a.me-r.me||r.i-a.i)}var Cu=(e,t)=>`<ol class="table">${e.map(i=>`<li class="${i.me?"me":""}">${i.c?`<i style="background:${i.c}"></i>`:""}<b>${yi(i.name)}</b><span>${t(i)}</span></li>`).join("")}</ol>`,Eu={},t_=e=>Eu[e]||(Eu[e]=qe.swatch(oi[e],e+1,150,130)),hs=()=>{G.after=!1,clearTimeout(G.late),ss(!1),Ie.hush(),we.on(!1)};function tr(){hs(),G.mode="home";let e=Math.min(G.lg.open,4),t=Fr(e),i=Zt[e],r=t.round>=4;_r(i.rounds[Math.min(3,t.round)].pal),vr("home");let a=n=>{let s=G.best[n.id];return`<button class="row" data-p="${n.id}"><img alt="" src="${t_(n.pal)}"><span><b>${yi(n.name)}</b>${s?`${Fi[s.p]}, best ${Ha(s.t)}`:"Not raced yet"}</span></button>`};J("#home").innerHTML=`<h1 class="logo">Marblehorn</h1><div class="sheet"><button class="pill gear" id="gear">Settings</button>
  <button class="big" id="lgo"><b>${i.name}</b>${r?"Season finished. See the table":`Race round ${t.round+1} of 4: ${yi(i.rounds[t.round].name)}`}</button>
  <div class="two"><button class="tile" id="mine"><b>Your marble</b>${an[G.look.kind]}</button><button class="tile" id="draw"><b>Draw a track</b>Bends, jumps and loops</button></div>
  ${G.own.length?`<h2>Your tracks</h2><div class="list">${G.own.map(a).join("")}</div>`:""}
  <h2>Leagues</h2><div class="list">${Zt.map((n,s)=>{let l=Fr(s),o=s>G.lg.open;return`<button class="row plain" data-l="${s}" ${o?'data-locked="1"':""}><span><b>${n.name}</b>${o?`Finish in the top 3 of the ${Zt[s-1].name}`:l.best?`Best season: ${Fi[l.best]}`:n.blurb}</span></button>`}).join("")}</div>
  <h2>Single race</h2><div class="list">${Zt.map((n,s)=>s<=G.lg.open?n.rounds.map((l,o)=>a(Er(rn(s,o)))).join(""):"").join("")}</div></div>`,J("#home").scrollTop=0}function Mr(e,t,i){i||hs(),G.after=!!i,G.mode="league";let r=Zt[e],a=Fr(e),n=a.round>=4;i||_r(r.rounds[Math.min(3,a.round)].pal),vr("page"),J("#page").innerHTML=`<div class="card">${t||""}<h1>${r.name}</h1><p class="sub">${n?"Season finished":a.round?`After ${a.round} of 4 rounds`:`Four rounds. Finish in the top 3 to ${e<4?"move up":"take a medal"}.`}</p>${Cu(Ru(e),s=>s.p+" pts")}
  ${n?`${e<4&&G.lg.open>e?`<button class="btn" id="up">Go to the ${Zt[e+1].name}</button>`:""}<button class="btn ${e<4&&G.lg.open>e?"alt":""}" id="re">Start a new season</button>`:`<button class="btn" id="go">Race round ${a.round+1}</button>`}<div class="links"><button id="hm">Home</button></div>
  <ul class="rounds">${r.rounds.map((s,l)=>`<li class="${l===a.round?"now":""}"><span>${yi(s.name)}</span><span>${a.res[l]?Fi[a.res[l]]:l===a.round?"Next":""}</span></li>`).join("")}</ul></div>`,J("#page").scrollTop=0,J("#go")&&(J("#go").onclick=()=>er(Er(rn(e,a.round)),{league:e})),J("#re")&&(J("#re").onclick=()=>{G.lg.s[e]={round:0,pts:{},res:[],best:a.best},Au(),Mr(e,"",i)}),J("#up")&&(J("#up").onclick=()=>Mr(e+1,"",i)),J("#hm").onclick=tr}function cs(e,t){t||(hs(),_r(e.pal)),G.after=!!t,G.mode="page",vr("page");let i=G.best[e.id],r=!!e.prof,a=nr(as(e));J("#page").innerHTML=`<div class="card"><h1>${t?t.pos===1?"You won!":Fi[t.pos]+" place":yi(e.name)}</h1><p class="sub">${t?Ha(t.time)+(t.record?", your fastest yet":""):i?`Best: ${Fi[i.p]} in ${Ha(i.t)}`:`${(a.len/1e3).toFixed(1)} km`}</p>${t?Cu(t.table,n=>n.t):`<div style="margin-top:12px">${Va(dl(a))}</div>`}
  ${t&&t.league!=null?'<button class="btn" id="tb">See the league table</button>':`<button class="btn" id="go">${t?"Race again":"Race it"}</button>`}<div class="links">${r&&!t?'<button id="rn">Rename</button><button id="dl">Delete</button>':""}<button id="hm">Home</button></div></div>`,J("#page").scrollTop=0,J("#tb")&&(J("#tb").onclick=()=>Mr(t.league,t.news,!0)),J("#go")&&(J("#go").onclick=()=>er(e,{quick:!!t})),J("#hm").onclick=tr,r&&!t&&(J("#rn").onclick=()=>bu("Name your track",e.name,n=>{e.name=n,Bt("own",G.own),cs(e)}),J("#dl").onclick=()=>bu(`Delete ${e.name}?`,null,()=>{G.own=G.own.filter(n=>n!==e),Bt("own",G.own),delete G.best[e.id],Bt("times",G.best),tr()}))}function bu(e,t,i){dt.innerHTML=`<form method="dialog"><h2>${yi(e)}</h2>${t!=null?`<input id="nm" maxlength="22" value="${yi(t)}" aria-label="Name" autocomplete="off">`:"<p>The track and its times will be gone for good.</p>"}<button class="btn" id="ok">${t!=null?"Save name":"Delete"}</button><button class="btn alt" id="no" type="button">Cancel</button></form>`,dt.showModal(),t!=null&&J("#nm").select(),J("#ok").onclick=r=>{r.preventDefault();let a=t!=null?J("#nm").value.trim():1;dt.close(),a&&i(a)},J("#no").onclick=()=>dt.close()}function Qi(e){let t=G.set,i=(r,a)=>`<div class="seg">${a.map(([n,s])=>`<button type="button" data-k="${r}" data-v='${JSON.stringify(n)}' aria-pressed="${t[r]===n}">${s}</button>`).join("")}</div>`;dt.innerHTML=`<h2>Settings</h2><p class="lb">Controls</p>${i("mode",[["tilt","Tilt"],["touch","Touch"]])}<p class="nt">${e||"Tilt the phone, drag anywhere, or use the arrow keys on a computer."}</p>${t.mode==="tilt"?`<p class="lb">Tilt sensitivity</p>${i("sens",[[0,"Low"],[1,"Medium"],[2,"High"]])}<button class="btn alt" id="tn">Set up tilt again</button>`:""}<p class="lb">Steering help</p>${i("help",[[!0,"On"],[!1,"Off"]])}<p class="lb">Sound</p><div class="seg"><button data-m="0" aria-pressed="${!G.mute}">On</button><button data-m="1" aria-pressed="${G.mute}">Off</button></div><button class="btn" id="ok">Done</button>`,dt.open||dt.showModal(),J("#ok").onclick=()=>dt.close(),J("#tn")&&(J("#tn").onclick=()=>ml(()=>Qi())),dt.querySelectorAll(".seg button").forEach(r=>r.onclick=async()=>{if(r.dataset.m)return G.mute=r.dataset.m==="1",Ie.mute(G.mute),Bt("mute",G.mute),Qi();let a=r.dataset.k,n=JSON.parse(r.dataset.v);if(a==="mode"&&n==="tilt"){if(t.mode="tilt",Bt("set",t),gr(),Qi("Asking your phone\u2026"),await Ga.ask())return t.tuned?Qi():ml(()=>Qi());t.mode="touch",Bt("set",t),gr(),dt.open&&Qi(Pu);return}t[a]=n,a==="sens"&&(t.fwd=0),Bt("set",t),gr(),Qi()})}var Pu="To steer by tilting, use the Marblehorn app, or open this game in your phone\u2019s own browser. The Claude app doesn\u2019t let pages feel the phone move.";function Lu(){hs(),G.mode="gar",vr("gar");let e=i=>{G.look=i,Bt("look",i),t()},t=()=>{let i=G.look,r=J(".bench")?J(".bench").scrollTop:0,a=(l,o)=>`<p class="lb">${l}</p><div class="sw">${ki.map((h,c)=>`<button data-k="${o}" data-i="${c}" aria-pressed="${i[o]===c}" aria-label="${kl[c]}"><i style="background:${h}"></i></button>`).join("")}</div>`;J("#gar").innerHTML=`<div id="turn"></div><button class="pill tl" id="gb">Done</button><button class="pill tr" id="gr">Surprise me</button><div class="bench"><p class="lb">Glass</p><div class="chips">${an.map((l,o)=>`<button data-k="kind" data-i="${o}" aria-pressed="${i.kind===o}">${l}</button>`).join("")}</div>${a("Main colour","a")}${a("Second colour","b")}${a("Tint and third colour","c")}</div>`,J(".bench").scrollTop=r,J("#gb").onclick=tr,J("#gr").onclick=()=>{Ie.init(),Ie.ping(.5),e(Es(Math.random))},J(".bench").onclick=l=>{let o=l.target.closest("[data-k]");o&&(Ie.init(),Ie.clack(.35),mt(0),e(Object.assign({},G.look,{[o.dataset.k]:+o.dataset.i})))};let n=null,s=J("#turn");s.onpointerdown=l=>{n=[l.clientX,l.clientY];try{s.setPointerCapture(l.pointerId)}catch{}},s.onpointermove=l=>{n&&(ja.d=(ja.d||0)+(l.clientX-n[0])*.014,ja.e=(ja.e||0)+(l.clientY-n[1])*.014,n=[l.clientX,l.clientY])},s.onpointerup=s.onpointercancel=()=>{n=null}};t()}var Du="On your side, the phone can\u2019t feel you tip it forward. Roll back a little, or switch to touch in Settings.";function ml(e){let t=0,i=0,r=0,a=1,n=0,s=0,l=!1;we.clear(),we.on(!0),dt.innerHTML='<h2 id="th"></h2><p id="tp"></p><div class="gauge"><i></i></div><button class="btn" id="ok"></button><button class="btn alt" id="no">Skip</button>',dt.open||dt.showModal();let o=dt.querySelector(".gauge i"),h=J("#ok"),c=(v,_,g)=>{J("#th").textContent=v,J("#tp").textContent=_,h.textContent=g||"",h.hidden=!g},d=()=>{l||(l=!0,cancelAnimationFrame(n),dt.removeEventListener("close",d),dt.open&&dt.close(),e&&e())},u=()=>{t=0,c("Set up tilt","Hold the phone the way you want to play, then press the button.","This is comfortable")};u();let p=v=>{n=requestAnimationFrame(p);let _=Math.min(.05,(v-s)/1e3||0);if(s=v,we.read(_),t!==1)return;let g=we.raw;o.style.width=Math.min(100,Math.abs(g)/12*100)+"%",Math.abs(g)>7?(Math.sign(g)!==a&&(a=Math.sign(g),i=r=0),i+=_,r=Math.max(r,Math.abs(g)),i>.6&&(t=2,G.set.flip=a<0,G.set.fwd=Ee(r*.8,7,16),G.set.tuned=1,Bt("set",G.set),gr(),mt(2),Ie.tick(1),c("Got it","That now makes you go faster. Tip the other way to slow down, and lean left or right to steer.","Ready to roll"),J("#no").textContent="Do it again")):i=0};n=requestAnimationFrame(p),h.onclick=()=>{if(t)return d();if(!we.live){J("#tp").textContent="No tilt reading yet. Give the phone a little move and try again.";return}if(we.level(we.v,null,!0),we.blind()){J("#tp").textContent=Du;return}t=1,i=r=0,c("Now tip it forward","Tip the phone the way you want to go faster, and hold it there.")},J("#no").onclick=()=>{t===2?(J("#no").textContent="Skip",o.style.width="0",u()):(G.set.tuned=1,Bt("set",G.set),d())},dt.addEventListener("close",d)}var i_=["M50 92V58Q50 34 78 20","M34 92V50Q34 30 56 30H80","M28 92V44Q28 16 52 16T76 44V60"],r_=["M60 16L82 17L74 38","M64 12L84 30L64 48","M58 46L76 66L94 46"];function er(e,t){if(t=t||{},Ie.init(),!G.asking){if(G.set.mode==="tilt"&&!we.has()){G.asking=!0,Ga.ask().then(i=>{if(G.asking=!1,i||(G.set.mode="touch",Bt("set",G.set),gr(),!("ontouchstart"in window)))return er(e,t);dt.innerHTML=`<h2>Tilt isn\u2019t available here</h2><p>${Pu}</p><button class="btn" id="ok">Play with touch</button>`,dt.showModal(),J("#ok").onclick=()=>{dt.close(),er(e,t)}});return}if(we.useTilt()&&!G.set.tuned)return ml(()=>er(e,t));clearTimeout(G.late),G.after=!1,G.mode="load",G.p=e,G.o=t,_r(e.pal),vr("run"),J("#hud").className="",J("#hud").innerHTML=`<div class="top"><div><b id="ps">6th</b><b id="sp"><span>0</span><small>km/h</small></b></div><button class="pill" id="quit">Leave</button><span></span></div><canvas id="mini" role="img" aria-label="Map of the marbles around you"></canvas><div id="bar">${[5,4,3,2,1,0].map(i=>`<i data-i="${i}"></i>`).join("")}</div><div id="note"><svg viewBox="0 0 100 100"><path id="na"/><path id="nh"/></svg><b></b></div><div id="msg" aria-live="polite"></div><canvas id="plan"></canvas><div id="intro"><h1>${yi(e.name)}</h1>${t.league!=null?`<p>${Zt[t.league].name}, round ${Fr(t.league).round+1}</p>`:""}${Va(dl(nr(as(e))))}</div><div id="tip"></div><div id="ball"><i></i></div><button class="pill" id="cen">Reset tilt</button><div id="rdy" hidden></div>`,J("#quit").onclick=()=>{qa()||vl()},J("#cen").onclick=()=>{we.centre(),mt(1),Or("Tilt reset")},setTimeout(()=>{if(G.mode!=="load")return;(!G.M||G.Mid!==e.id)&&(G.M=Ol(as(e),ns(e),{diff:e.diff,items:e.j}),G.Mid=e.id);let i=e.l==null?G.lg.open:e.l,r=Bl(i,e.l==null?-.01:0);qe.load(G.M,oi[e.pal],[G.look,...Gl(r.map(a=>a.name),G.look)]),G.race=new Qa(G.M,r,Date.now()%9999,G.set.help?.5:.12),G.r=G.race.me,G.over=0,G.lastPos=6,G.cal=!1,ss(!0),we.on(!0),we.clear(),we.touch.steer=0,we.touch.gas=.35,rs.load(G.M,oi[e.pal],qe.tint),document.querySelectorAll("#bar i").forEach(a=>{a.style.background=qe.tint[a.dataset.i]}),t.quick?(J("#intro").hidden=!0,qe.u.front.value=1e6,_l()):(G.mode="map",kt.t=0,Ie.drop())},40)}}var vl=()=>{Ie.c&&Ie.c.resume(),G.o.league!=null?Mr(G.o.league):tr()};function qa(){return G.mode==="ride"?(gl(),!0):G.mode==="count"?(G.mode="ride",gl(),!0):G.mode==="grid"?(_l(),!0):!1}function _l(){G.mode="ready",Ml(!1)}function gl(){G.mode!=="ride"||G.r.done||(G.mode="pause",G.pn=performance.now(),Ie.c&&Ie.c.suspend(),Ml(!0))}function Ml(e){let t=J("#rdy"),i=we.useTilt();G.cs=0,J("#hud").classList.remove("go"),J("#quit").hidden=e,J("#quit").textContent="Leave",J("#cen").hidden=J("#ball").hidden=!0,J("#tip").textContent="",J("#msg").className="",J("#msg").textContent="",J("#note").className="",t.innerHTML=`<div class="rw">${i?'<div id="lvl"><i></i></div>':""}<div><h2>${e?"Paused":"Ready?"}</h2><p id="rm">${i?"Stand, sit or lie back. If you\u2019ve moved, hold the phone how you like it and calibrate.":e?"Take your time.":"Drag to steer. Drag up to roll faster, down to slow. Arrow keys work too."}</p></div></div><button class="btn" id="rg">${e?"Carry on":"Start race"}</button>${i?'<button class="btn alt" id="rc">Calibrate</button>':""}<div class="links">${e?'<button id="rl">Leave race</button>':""}</div>`,t.hidden=!1,J("#rg").onclick=()=>{G.cs||(t.hidden=!0,J("#quit").hidden=!1,J("#quit").textContent="Pause",J("#cen").hidden=J("#ball").hidden=!we.useTilt(),J("#hud").classList.add("go"),Ie.c&&Ie.c.resume(),G.mode=e?"count":"grid",kt.t=0,kt.n=4)},J("#rg").focus({preventScroll:!0}),i&&(J("#rc").onclick=()=>{if(!we.live){J("#rm").textContent="No tilt reading yet. Give the phone a little move and try again.";return}G.cs||(G.cs=1,G.ct=0,J("#rm").textContent="Hold still\u2026",J("#rc").disabled=J("#rg").disabled=!0)}),e&&(J("#rl").onclick=vl)}function wu(e){if(!we.useTilt()||dt.open)return;we.read(e),J("#lvl i").style.transform=`translate(${we.steer*27}px,${-we.gas*27}px)`,J("#lvl").className=we.gas>.12?"go":we.gas<-.12?"br":"";let t=i=>{G.cs=0,mt(2),J("#rm").textContent=i,J("#rc").disabled=J("#rg").disabled=!1};if(G.cs===2){let i=we.rawL,r=Math.sign(i);Math.abs(i)<8||r!==G.csn?(G.ct=0,G.csn=r):(G.ct+=e)>.45&&(G.set.over=r,Bt("set",G.set),gr(),G.cal=!0,t("Done. That now steers right. Bring it back to level to start."));return}if(G.cs&&(we.settle(G.ct===0,!0),G.ct+=e,G.ct>.8)){if(we.over){G.cs=2,G.ct=0,mt(1),J("#rm").textContent="You\u2019re on your back. Now lean the phone to the right and hold it.";return}G.cal=!we.blind(),t(G.cal?"Done. This is now level. Tip and lean to try it.":Du)}}function Or(e){let t=J("#msg");t&&(t.textContent=e,t.className="",t.offsetWidth,t.className="pop"+(/^(\d|Go!)$/.test(e)?" cnt":""))}var os=(e,t)=>{let i=performance.now();return i-(G[e]||0)<t?!1:(G[e]=i,!0)};function a_(e){let t=G.r;for(let[i,r]of e){let a=i===t||r[0]==="clack"&&r[2]===t,n=Math.abs(i.s-t.s);if(!a){n<50&&(r[0]==="clack"&&os("ck",70)&&Ie.clack(r[1]*.35*(1-n/50)),r[0]==="splash"&&(qe.splash(r[1],qe.mb[i.id].u.a.value),Ie.splash(.35)),r[0]==="peg"&&Ie.ping(.2*r[1]),r[0]==="barrier"&&os("bk",120)&&Ie.bounce(r[1]*.3*(1-n/50)),r[0]==="fall"&&i.s>t.s&&i.name&&Or(`${i.name} missed the jump!`));continue}if(r[0]==="clack")os("ck",60)&&(Ie.clack(.3+.7*r[1]),r[1]>.25&&(mt(1),qe.shake=Math.max(qe.shake,r[1]*.7),qe.glint(t.p,Math.round(6+r[1]*18),.6+r[1])));else if(r[0]==="peg")Ie.ping(.4+.6*r[1]),mt(1),qe.shake=Math.max(qe.shake,.3+r[1]*.5),qe.glint(t.p,16,1);else if(r[0]==="barrier")Ie.bounce(r[1]),mt(r[1]>.6?2:1),qe.shake=Math.max(qe.shake,.3+r[1]*.6),qe.glint(t.p,Math.round(8+r[1]*14),.8);else if(r[0]==="touch")Ie.clack(Ee(r[1]/14,.1,.4));else if(r[0]==="pad")Ie.boost(),mt(1);else if(r[0]==="land")Ie.thud(Ee(r[1]*.5,.15,.6)),Ie.clack(.3),mt(1),qe.shake=Math.max(qe.shake,Ee(r[1]*.5,0,.7));else if(r[0]==="fall")Ie.drop(),mt(2),Or("Too slow!");else if(r[0]==="splash")Ie.splash(1),qe.splash(r[1],qe.mb[0].u.a.value),mt(3);else if(r[0]==="finish"){Ie.end(t.pos<4),mt(3),Or(t.pos===1?"You won!":Fi[t.pos]+" place"),G.over=2.6,Ie.band=!1;for(let s=0;s<70;s++)qe.puff([t.p[0]+(Math.random()-.5)*14,t.p[1]+4+Math.random()*6,t.p[2]+(Math.random()-.5)*14],[(Math.random()-.5)*6,Math.random()*4,(Math.random()-.5)*6],.16+Math.random()*.25,2+Math.random(),qe.u.inks.value[s%5],4)}}t.pos!==G.lastPos&&!t.done&&(t.pos<G.lastPos&&t.t>3&&t.fell<=0&&os("ptm",1500)&&Or(t.pos===1?"You lead!":"Up to "+Fi[t.pos]),G.lastPos=t.pos,J("#ps").textContent=Fi[t.pos])}function n_(){let e=G.r,t=J("#note"),i=e.done||e.fell>0?null:Fl(G.M,e);if(!i){t.className="",G.nc=null;return}let{c:r,dist:a}=i,n=Math.sqrt(18.5/Math.max(r.k,1e-4)*1.05+2*7.5*Math.max(0,a+(r.apex-r.a)*.4-4)),s=r.level===0?"g":e.v>n?"r":e.v>n*.86||r.level===2?"a":"g";if(G.nc!==r){G.nc=r;let h=r.angle>1.75?2:r.angle>.85?1:0;J("#na").setAttribute("d",i_[h]),J("#nh").setAttribute("d",r_[h]),t.querySelector("svg").style.transform=r.dir<0?"scaleX(-1)":""}t.className="on "+s;let l=s==="r"?"Brake!":r.level===0?"Flat out":r.level===1?"Ease off":"Slow",o=t.querySelector("b");o.textContent!==l&&(o.textContent=l),s==="r"&&G.warn!==r&&(G.warn=r,Ie.tick(1),mt(1))}function Nu(){Ie.hush(),we.on(!1),clearTimeout(G.late),G.late=setTimeout(()=>ss(!1),9e4);let e=G.race,t=G.r,i=G.p,r=G.o.league;t.steer=t.gas=0;for(let h=0;h<9e3&&e.all.some(c=>!c.done);h++)e.step(1/60);let a=e.order(),n=a[0].time,s=G.best[i.id],l=!s||t.time<s.t;G.best[i.id]={p:Math.min(t.pos,s?s.p:6),t:Math.min(t.time,s?s.t:1e9)},Bt("times",G.best);let o={pos:t.pos,time:t.time,record:l&&!!s,league:r,table:a.map((h,c)=>({name:h.name,me:h===t,c:qe.tint[h.id],t:r!=null?`+${ys[c]} pts`:h.done?c?"+"+(h.time-n).toFixed(1):Ha(n):""}))};if(r!=null){let h=Fr(r);if(a.forEach((c,d)=>{h.pts[c.name]=(h.pts[c.name]||0)+ys[d],d||(h.wins=h.wins||{},h.wins[c.name]=(h.wins[c.name]||0)+1)}),h.res[h.round]=t.pos,h.round++,h.round>=4){let c=Ru(r).findIndex(u=>u.me)+1,d=c<=tn&&G.lg.open===r;h.best=Math.min(c,h.best||6),d&&r<4&&(G.lg.open=r+1),o.news=`<p class="news ${c<=tn?"good":""}">${c===1?"Champion!":Fi[c]+" overall."} ${c<=tn?r<4?d?`You\u2019re promoted to the ${Zt[r+1].name}.`:"Another podium.":"A World of Marbles medal.":"The top 3 go up. Have another go."}</p>`}Au()}cs(i,o)}var s_=[[1.5,()=>we.useTilt()?"Lean left and right to steer":"Drag left and right to steer"],[7,()=>we.useTilt()?"Tip it forward to roll faster":"Drag up to roll faster"],[13,()=>we.useTilt()?"Tip it back when the sign turns red":"Drag down when the sign turns red"],[20,()=>"Roll over the arrows for a boost"],[27,()=>"Too fast in a bend and you\u2019ll bounce off the barrier"],[34,()=>""]],xl=["map","dive","ready","grid","ride","pause","count"];function Uu(e){requestAnimationFrame(Uu);let t=Math.min(.05,(e-ls)/1e3||.016);if(ls=e,G.hold||document.hidden)return;let i=G.mode;if(i==="draw")return yu(e);if(G.after&&G.race)return qe.frame(G.race,t,e,"end",.42);if(!xl.includes(i)){i&&i!=="load"&&(i==="home"?J("#home").scrollTop:0)<innerHeight*.6&&qe.desk(G.look,t,e,G.pal,ja,i==="home"||i==="gar"?.5:.44,i==="home"?1.75:1.5);return}let r=G.r,a=G.M,n=G.race;if(i==="ready")return wu(t),qe.frame(n,t,e,"ride",1);if(i==="pause")return wu(t),qe.frame(n,0,G.pn,"ride",1);if(we.read(t),we.useTilt()&&(J("#ball i").style.transform=`translate(${we.steer*21}px,${-we.gas*21}px)`,J("#ball").className=we.gas>.12?"go":we.gas<-.12?"br":""),i==="map"){kt.t+=t,qe.u.front.value=Wt(0,3,kt.t)*a.len+20,qe.frame(n,t,e,"map",Ee(kt.t/4,0,1)),qe.plan(J("#plan"),qe.u.front.value,1),kt.t>4&&(G.mode="dive",kt.t=0,qe.u.front.value=1e6,J("#intro").classList.add("off"));return}if(i==="dive"){kt.t+=t;let o=kt.t/2.2;qe.frame(n,t,e,"dive",Ee(o,0,1)),qe.plan(J("#plan"),1e6,1-o*4),o>=1&&_l();return}if(i==="count"||i==="grid"){kt.t+=t;let o=i==="count",h=3-Math.floor(kt.t/(o?.6:.8));!G.cal&&kt.t<1.6&&we.settle(kt.t<=t),h<kt.n&&(kt.n=h,h>0?(Or(String(h)),Ie.tick(0),mt(1)):(G.mode="ride",G.cal=!1,Ie.tick(1),o||Ie.startBand(),Or("Go!"),mt(2),Xa=0)),qe.frame(n,o?0:t,o?G.pn:e,"ride",1),rs.draw(J("#mini"),n,t);return}for(G.auto?(r.steer=Ss(r,1.06,0),we.steer=r.steer):(r.steer=we.steer,r.gas=we.gas),Xa=Math.min(Xa+t,.1);Xa>=1/120;)a_(n.step(1/120)),Xa-=1/120;Ie.ride(a,r),qe.frame(n,t,e,"ride",1),rs.draw(J("#mini"),n,t);let s=Math.round(r.fell>0?0:r.v*2.1);G.kmh!==s&&(G.kmh=s,J("#sp span").textContent=s),document.querySelectorAll("#bar i").forEach(o=>{o.style.left=Ee(n.all[o.dataset.i].s/a.finish,0,1)*100+"%"}),n_();let l=r.draft>.45&&!r.done?"Slipstream":"";if(!G.seen){l="";for(let[o,h]of s_)r.t>o&&(l=h());r.done&&(G.seen=1,Bt("seen",1),l="")}J("#tip").textContent!==l&&(J("#tip").textContent=l),G.over>0&&(G.over-=t,G.over<=0&&Nu())}var us=J("#gl"),Bi=null;us.addEventListener("pointerdown",e=>{if(G.mode==="map"){kt.t=99;return}Bi={id:e.pointerId,x:e.clientX,y:e.clientY}});us.addEventListener("pointermove",e=>{if(!Bi||e.pointerId!==Bi.id||we.useTilt())return;let t=Math.min(110,innerWidth*.25),i=e.clientX-Bi.x;Math.abs(i)>t&&(Bi.x=e.clientX-Math.sign(i)*t),we.touch.steer=Ee((e.clientX-Bi.x)/t,-1,1),we.touch.gas=Ee(.35+(Bi.y-e.clientY)/70,-1,1)});var Iu=e=>{Bi&&e.pointerId===Bi.id&&(Bi=null,we.touch.steer=0,we.touch.gas=.35)};us.addEventListener("pointerup",Iu);us.addEventListener("pointercancel",Iu);var Ou={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"};addEventListener("keydown",e=>{let t=Ou[e.key];t&&xl.includes(G.mode)&&(we.keys[t]=!0,e.preventDefault()),(e.key==="Escape"||e.key==="p")&&!dt.open&&!qa()&&G.mode==="pause"&&J("#rg").click()});addEventListener("keyup",e=>{let t=Ou[e.key];t&&(we.keys[t]=!1)});document.addEventListener("visibilitychange",()=>{document.hidden?(qa(),we.keys={},Ie.c&&Ie.c.suspend()):(ls=performance.now(),Ie.c&&G.mode!=="pause"&&Ie.c.resume())});J("#home").addEventListener("click",e=>{let t=r=>e.target.closest(r),i=t("[data-locked]");if(i){i.classList.remove("no"),i.offsetWidth,i.classList.add("no");return}if(t("button")){if(Ie.init(),Ie.clack(.3),t("#gear"))return Qi();if(t("#lgo")){let r=Math.min(G.lg.open,4),a=Fr(r);return a.round>=4||a.round?Mr(r):er(Er(rn(r,0)),{league:r})}if(t("#mine"))return Lu();if(t("#draw"))return xu({home:tr,start:er,Snd:Ie});if(t("[data-l]"))return Mr(+t("[data-l]").dataset.l);t("[data-p]")&&cs(mu(t("[data-p]").dataset.p))}});window.MB={G,Ctl:we,view:qe,start:er,home:tr,leaguePage:Mr,trackPage:cs,trackOf:Er,settings:Qi,workshop:Lu,LEAGUES:Zt,finish:Nu,pause:gl};window.HH={insets(e,t){let i=document.documentElement.style;i.setProperty("--top",e+"px"),i.setProperty("--bot",t+"px")},onPause(){qa(),G.cs=0,G.hold=!0,Ie.c&&Ie.c.suspend()},onResume(){G.hold=!1,ls=performance.now(),Ie.c&&G.mode!=="pause"&&Ie.c.resume(),(G.mode==="ready"||G.mode==="pause")&&Ml(G.mode==="pause")},back(){return dt.open?(dt.close(),!0):G.mode==="home"?!1:qa()?!0:xl.includes(G.mode)||G.mode==="load"?(vl(),!0):(tr(),!0)}};Ie.on=!G.mute;G.set.mode==="tilt"&&Ga.start();(document.fonts?Promise.race([Promise.all([document.fonts.load("40px Shrikhand"),document.fonts.load("700 16px Figtree")]),new Promise(e=>setTimeout(e,2500))]):Promise.resolve()).then(()=>{tr(),window.Native&&Native.ready(),requestAnimationFrame(Uu)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/

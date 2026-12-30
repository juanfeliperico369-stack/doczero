/* ============================================================
   DOC ELEMENT · LUZ (v6): el motor de luz de la nave, propio y sin librerías
   El dibujo de tinta (canvas 2D) sigue siendo la obra. Esta capa lo ilumina con WebGL2 encima, sin borrar un trazo:
   - nave():     toma el cuadro ya dibujado y le pone luz, materiales, sombras, reflejos, niebla, cielo y etalonaje;
   - vuelo():    lo mismo para el vuelo libre, con el espacio en movimiento;
   - ambiente(): el cuarto donde está la mesa del laboratorio y de las batallas;
   - esfera():   átomos con volumen, calculados una vez y guardados (funciona sin WebGL).
   Si no hay WebGL2, si el equipo va lento o si la persona apaga «Luz de cine», queda el dibujo de siempre.
   Qué recurso está dónde: docs/RENDER.md
   ============================================================ */
'use strict';
(function () {
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const HEAD = `#version 300 es
precision highp float;precision highp int;out vec4 o;
`;
/* ruido procedural: es la base de nubes, niebla, desgaste, vetas y polvo */
const NOISE = `
float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<OCT;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s/.94;}
float caus(vec2 p,float t){vec2 i=p;float c=0.;for(int n=0;n<4;n++){float q=t*(1.-.45/float(n+1));i=p+vec2(cos(q-i.x)+sin(q+i.y),sin(q-i.y)+cos(q+i.x));c+=1./length(vec2(p.x/(sin(i.x+q)*90.),p.y/(cos(i.y+q)*90.)));}c=1.17-pow(c/4.,1.4);return clamp(pow(abs(c),8.),0.,1.);}
vec3 aces(vec3 x){return clamp(x*(2.51*x+.03)/(x*(2.43*x+.59)+.14),0.,1.);}
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
`;
/* cielo panorámico de alto contraste: nubes con autosombra, estrellas, planeta con atmósfera, anillo y sol */
const SKY = `
uniform vec2 R,P;uniform float T,D,V;uniform vec3 N1,N2;
void main(){vec2 p=gl_FragCoord.xy/R;p.y=1.-p.y;float as=R.x/R.y;vec2 q=vec2(p.x*as,p.y);
vec2 w=q*1.35+P*.00035+vec2(T*(.005+V*.11),T*.002);vec2 wr=vec2(fb(w+3.1),fb(w*1.1+7.7));
float d=fb(w*1.4+wr*1.7),e=fb((w-vec2(.13,.1))*1.4+wr*1.7);
float den=smoothstep(.4,.88,d),li=exp(-max(0.,e-.3)*3.4)*1.25+.16;
vec3 c=vec3(.0065,.0115,.026)*(1.+.5*p.y);c+=mix(N1,N2,smoothstep(.3,.72,wr.x+.2*p.x))*den*den*li*.5;
c+=N2*.6*pow(max(0.,den*(1.-abs(d-e)*5.)),3.)*.35;
c=mix(c,floor(c*26.+.5)/26.,.35);
vec2 dt=mat2(.707,-.707,.707,.707)*gl_FragCoord.xy/(R.y/95.);float dots=length(fract(dt)-.5);c*=1.-.3*den*step(dots,.36*clamp(1.25-li,0.,1.));
for(int k=0;k<2;k++){float z=k==0?26.:52.;vec2 g=q*z+P*(k==0?.006:.011)+vec2(T*(k==0?.05:.09)*(1.+V*26.),0.),i=floor(g),f=fract(g)-.5;float h=h1(i+float(k)*9.);
if(h>.8){vec2 off=(vec2(h1(i+3.),h1(i+5.))-.5)*.7;f-=off;f.x/=1.+V*(k==0?5.:2.5);float tw=.65+.35*sin(T*2.4+h*90.);float s=smoothstep(.11,.0,length(f))*tw+smoothstep(.36,.0,abs(f.x))*smoothstep(.03,.0,abs(f.y))*step(.965,h)*.6+smoothstep(.36,.0,abs(f.y))*smoothstep(.03,.0,abs(f.x))*step(.965,h)*.6;
c+=s*mix(vec3(.62,.85,1.),vec3(1.,.78,.55),step(.93,h))*(k==0?1.1:.55)*(1.-den*.5);}}
float an=(D-.5)*2.4;vec3 L=normalize(vec3(-cos(an)*.8-.15,-.38,sin(an)*.55+.42));
vec2 so=vec2(as*.1-P.x*.00002,.13);float sd=length(q-so);c+=vec3(1.,.8,.55)*(.012/(sd*sd+.012))*.42*(.35+.65*smoothstep(.0,.6,D));
vec2 pc=vec2(as*(V>.5?.8:.93)-P.x*.00006,(V>.5?.8:.3)-P.y*.00008);float pr=V>.5?.25:.3;vec2 v=(q-pc)/pr;float r=length(v);
vec3 at=vec3(.42,.72,1.);
if(r<1.){vec3 n=vec3(v,sqrt(1.-r*r));float lo=v.x*.9+asin(clamp(v.y,-1.,1.))*.0+T*.012;float b=fb(vec2(lo*1.2+wr.x*.25,(v.y+v.x*.16)*5.2+fb(vec2(lo*3.,v.y*3.))*.8));
vec3 pa=mix(vec3(.52,.13,.045),vec3(.93,.46,.17),smoothstep(.3,.62,b));pa=mix(pa,vec3(1.,.8,.52),smoothstep(.66,.8,b));
float cl=smoothstep(.52,.75,fb(vec2(lo*2.4+T*.01,v.y*7.)+4.));pa=mix(pa,vec3(1.,.9,.76),cl*.45);
float df=dot(n,L),ld=smoothstep(-.16,.5,df);float st=mix(ld,floor(ld*4.+.5)/4.,.6);
vec3 pl=pa*(st*1.05+.018);float ht=length(fract(dt*.8)-.5);pl*=1.-.55*step(ht,.5*(1.-ld))*step(.02,1.-ld);
float ringSh=smoothstep(.055,.0,abs(v.y+v.x*.2-.24));pl*=1.-.5*ringSh*ld;
float fr=pow(1.-n.z,2.6);pl+=at*fr*(ld*1.1+.05);pl+=vec3(1.,.42,.14)*pow(clamp(1.-abs(df)*3.2,0.,1.),2.)*.2;
float ed=smoothstep(1.,.975,r);c=mix(c,pl,ed);c=mix(c,vec3(.004,.007,.016),smoothstep(.962,.975,r)*(1.-smoothstep(.99,1.,r))*.85);}
else{float g=dot(normalize(v),L.xy);c+=at*exp(-(r-1.)*7.5)*(.06+.42*smoothstep(-.5,1.,g));}
vec2 rv=mat2(.978,.208,-.208,.978)*v;float rr=length(vec2(rv.x,rv.y*5.4));float rg=smoothstep(1.42,1.47,rr)*smoothstep(2.02,1.96,rr);
if(rg>0.&&(r>1.||rv.y>0.)){float bd=.55+.45*sin(rr*42.)*sin(rr*17.);float sh=smoothstep(.9,1.15,length(v+L.xy*.9*clamp(rr-.6,0.,1.4)));c=mix(c,mix(vec3(.35,.22,.13),vec3(1.,.78,.5),bd)*(.12+.88*sh),rg*.88);}
o=vec4(sqrt(clamp(c,0.,4.)/4.),1.);}`;
/* resplandor emisivo: solo lo saturado y encendido */
const BRI = `
uniform sampler2D S;uniform vec2 R;
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;vec2 e=.9/R;vec3 c=vec3(0);float al=0.;for(int i=0;i<4;i++){vec4 s=texture(S,u+e*vec2(i&1,i>>1)-e*.5);float m=max(s.r,max(s.g,s.b)),n=min(s.r,min(s.g,s.b));float st=(m-n)/max(m,.001);c+=s.rgb*s.rgb*smoothstep(.62,1.,m)*smoothstep(.28,.62,st);}
o=vec4(c/4.,1.);}`;
const BLU = `
uniform sampler2D S;uniform vec2 R,E;
void main(){vec2 u=gl_FragCoord.xy/R;vec3 c=texture(S,u).rgb*.2;for(int i=1;i<5;i++){float w=.2*exp(-float(i*i)*.11);vec2 q=E*float(i)*1.6/R;c+=(texture(S,u+q).rgb+texture(S,u-q).rgb)*w;}o=vec4(c*.78,1.);}`;
/* composición: aquí se encuentran el dibujo y la luz */
const FIN = `
uniform sampler2D S,K,B,M,H,L,E;uniform vec2 R,C,MV;uniform float T,Z,D,DU,AL,FL;uniform vec3 G1,G2;uniform vec4 Q[10];uniform vec4 X[4];uniform vec3 XC[4];
const vec2 WS=vec2(3300.,1500.);
vec4 sc(vec2 u){return texture(S,u);}
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;
vec4 s=sc(u);
#if QL>1
float mv=dot(MV,MV);if(mv>1.5){vec2 m=MV/R;s=s*.4+sc(u-m*.5)*.3+sc(u+m*.5)*.3;}
#endif
vec3 ba=s.rgb/max(s.a,.004);ba*=ba;
vec3 sky=texture(K,vec2(u.x,1.-u.y)).rgb;sky=sky*sky*4.;
vec2 e=1.7*max(Z,.55)/R;float l0=lum(sc(u+vec2(e.x,0.)).rgb)-lum(sc(u-vec2(e.x,0.)).rgb),l1=lum(sc(u+vec2(0.,e.y)).rgb)-lum(sc(u-vec2(0.,e.y)).rgb);
vec3 col;
#ifdef NAVE
vec2 w=C+(u-.5)*R/Z,g=w/WS;vec3 m=texture(M,g).rgb,hh=texture(H,g).rgb;float pr=smoothstep(.3,.7,m.r),ro=m.g,ss=m.b;
bool fl=pr<.5&&hh.r<.25;float fk=1.-pr;
/* la gente no es suelo: ni brilla como baldosa ni la tapa la niebla */
float ge=0.;for(int i=0;i<10;i++){if(Q[i].z<=0.)continue;vec2 d=(w-Q[i].xy+vec2(0.,Q[i].z*1.75))/vec2(Q[i].z*.95,Q[i].z*2.1);ge=max(ge,1.-smoothstep(.75,1.,dot(d,d)));}ro=mix(ro,.92,ge);fk*=1.-ge*.6;
/* mapa de normales: el trazo hace de relieve, la silueta infla el mueble y el ruido da el material */
vec2 px=1./WS;vec2 nf=vec2(textureLod(M,g+px*vec2(9.,0.),2.5).r-textureLod(M,g-px*vec2(9.,0.),2.5).r,textureLod(M,g+px*vec2(0.,9.),2.5).r-textureLod(M,g-px*vec2(0.,9.),2.5).r);
float wear=fb(w*.021),gr=fb(w*vec2(.05,.34)+wear*3.),g2=fb(w*vec2(.05,.34)+wear*3.+vec2(0.,.28));
vec2 nm=-vec2(l0,l1)*.62-nf*pr*.95+vec2((gr-.5)*.05,(g2-gr)*.8)*(1.-ro)*fk;
vec3 n=normalize(vec3(nm,1.));
/* oclusión ambiental: la altura borrosa alrededor del punto */
float a1=textureLod(H,g,3.2).r,a2=textureLod(H,g,4.8).r;float ao=1.-fk*(smoothstep(.02,.85,a1)*.34+smoothstep(.05,.9,a2)*.36);
/* sombras suaves: se camina hacia la luz por el mapa de alturas y la penumbra crece con la distancia */
vec2 sd=normalize(vec2(-.62+.5*(D-.5),-.78));float sh=0.;
#if QL>1
for(int i=1;i<=7;i++){float t=float(i)/7.;float hp=textureLod(H,g+sd*px*t*74.,t*2.6).r;sh=max(sh,smoothstep(.0,.3,hp-t*.86)*(1.-t*.45));}
#else
for(int i=1;i<=3;i++){float t=float(i)/3.;float hp=textureLod(H,g+sd*px*t*62.,1.+t*2.4).r;sh=max(sh,smoothstep(.0,.34,hp-t*.86)*(1.-t*.4));}
#endif
sh*=fk;
/* reflejo planar: el suelo pulido devuelve lo que está de pie sobre él */
float rd=hh.g>.02?(1.-hh.g)*120.:999.;float cs=0.;
for(int i=0;i<10;i++){vec4 q=Q[i];if(q.z<=0.)continue;vec2 d=w-q.xy;if(abs(d.x)<q.z&&d.y>0.&&d.y<96.)rd=min(rd,d.y);vec2 k=(d-vec2(9.,1.))/vec2(q.z*1.25,q.z*.52);cs=max(cs,exp(-dot(k,k)*1.5));vec2 k2=(d-vec2(24.,13.))/vec2(q.z*1.3,q.z*.6);cs=max(cs,.62*exp(-dot(k2,k2)*1.6));}
sh=max(sh,cs*fk*.95);
sh*=1.-ge*.7;float re=0.;vec3 rc=vec3(0.);if(fk>.5&&rd<118.){vec2 ru=u-vec2(nm.x*2.2+sin(w.y*.22+T*.0)*.9,2.*rd+nm.y*3.)*Z/R;vec4 rs=sc(clamp(ru,.001,.999));rc=rs.rgb*rs.rgb;re=(1.-ro)*exp(-rd*.021)*.46*smoothstep(0.,3.,rd)*(1.-ge);}
/* luz del cuarto: horneada por cuarto para que no atraviese paredes; su gradiente da la dirección */
vec3 la=texture(L,g).rgb;la*=la;vec2 ld=vec2(lum(textureLod(L,g+px*vec2(26.,0.),1.).rgb)-lum(textureLod(L,g-px*vec2(26.,0.),1.).rgb),lum(textureLod(L,g+px*vec2(0.,26.),1.).rgb)-lum(textureLod(L,g-px*vec2(0.,26.),1.).rgb));
vec3 ll=normalize(vec3(ld*3.4,.62)),sun=normalize(vec3(sd*.85,.7)),vw=vec3(0.,.42,.907);
vec3 dc=mix(vec3(.30,.37,.66),vec3(.93,.93,.92),smoothstep(.1,.75,D));dc=mix(dc,vec3(1.02,.66,.48),DU*.62);
float lk=mix(1.3,.4,smoothstep(.15,.8,D))*AL;float tn=mix(.12,1.,smoothstep(.0,.05,lum(ba)));
float nl=max(0.,dot(n,sun))/.64,nk=clamp((dot(n,ll)+ss*.5+.18)/(1.18+ss*.5),0.,1.6)/.72;
/* piel de luz: hojas, tanques y vidrio dejan pasar la luz (dispersión subsuperficial) */
vec3 tr=ss*pr*ba*la*(.45+.4*fb(w*.03+T*.12));
vec3 key=dc*(.3+.52*nl*(1.-sh*.8))*ao;
vec3 lig=key+la*lk*nk*mix(1.,ao,.6)*(1.-cs*.35);
float sv=lum(lig);float qz=floor(sv*5.+.5)/5.;lig*=mix(1.,qz/max(sv,.01),.3);
/* materiales PBR: desgaste en el color, rugosidad en el brillo (GGX) y Fresnel */
ba*=mix(1.,.86+.28*wear,fk*.8);
vec3 hv=normalize(ll+vw);float rf=clamp(ro+(wear-.5)*.3,.12,1.),a4=rf*rf*rf*rf;float nh=max(0.,dot(n,hv)),dn=nh*nh*(a4-1.)+1.;float sp=min(3.,a4/(3.1416*dn*dn))*(.04+.96*pow(1.-max(0.,dot(vw,hv)),5.))*(1.-rf);
vec3 hs=normalize(sun+vw);float ns=max(0.,dot(n,hs)),ds=ns*ns*(a4-1.)+1.;float s2=min(3.,a4/(3.1416*ds*ds))*(1.-rf)*(1.-sh)*.05;
col=ba*lig+tr;col=mix(col,rc*lig*.95+la*.03,re);col+=(la*sp*2.2*lk+dc*s2)*tn;
/* luces que se mueven */
for(int i=0;i<4;i++){if(XC[i].r+XC[i].g+XC[i].b<=0.)continue;vec2 d=w-X[i].xy;d.y*=1.25;float a=X[i].z/(1.+dot(d,d)*.0016);col+=ba*XC[i]*a*(.6+.4*max(0.,dot(n,normalize(vec3(-d,46.)))))+XC[i]*a*.02;}
vec3 ex=texture(E,g).rgb;
/* cáusticas: el agua de los tanques baila en el suelo */
if(ex.g>.01){float ca=caus(w*.021,T*.55);col+=la*(ca*ex.g*1.2*(.12+ba))*tn;}
/* borde fresco: contraluz frío en la orilla de cada mueble */
float ri=pr*smoothstep(.12,.7,length(nf))*max(0.,dot(normalize(nf+1e-4),-normalize(vec2(-.5,-.9)))*-1.);col+=mix(vec3(.35,.62,1.),vec3(1.,.85,.62),DU)*ri*(.17+.12*lk)*(.25+ba);
/* luz volumétrica por las ventanas y niebla baja con cuerpo */
float du=fb(w*.012+vec2(T*.05,-T*.03));col+=mix(vec3(.45,.62,1.)*.5,mix(vec3(1.,.93,.78),vec3(1.,.6,.34),DU),smoothstep(.15,.6,D))*ex.r*(.4+.9*du)*(.05+ba*.95)*tn*1.15;
float fo=hh.b*smoothstep(.34,.78,fb(w*vec2(.007,.013)+vec2(T*.035,T*.012)));col=mix(col,la*.4+dc*.07,fo*.26*mix(.45,1.,tn)*(1.-ge*.8));
/* polvo en suspensión */
#if QL>1
vec2 dg=w*.026+vec2(T*.12,-T*.16),di=floor(dg),df=fract(dg)-.5;float dh=h1(di);if(dh>.72){vec2 dp=vec2(h1(di+2.),h1(di+4.))-.5;col+=(la*.9+ex.r*.8)*smoothstep(.055,.0,length(df-dp*.7))*(.5+.5*sin(T*1.6+dh*60.))*.9;}
#endif
/* la tinta responde a la sombra: donde cae la luz aparece el rayado del cómic */
float dk=smoothstep(.62,.3,sv)*fk;float ha=sin((w.x+w.y)*.62);col*=1.-.26*dk*smoothstep(.25,.62,ha)*smoothstep(.45,.8,Z);
#else
/* vuelo: el sol a la izquierda, borde de atmósfera y relieve por el trazo */
vec3 n=normalize(vec3(-vec2(l0,l1)*.9,1.));vec3 su=normalize(vec3(-.55,-.6,.62));float nl=max(0.,dot(n,su))/.62;
vec3 lig=vec3(.22,.26,.42)+vec3(1.05,.93,.78)*nl*.86;float sp=pow(max(0.,dot(n,normalize(su+vec3(0.,0.,1.)))),26.);col=ba*lig+vec3(1.,.9,.72)*sp*.14*lum(ba);
float eg=1.-smoothstep(.55,1.,min(sc(u+e*vec2(3.,2.)).a,sc(u+e*vec2(2.,3.)).a));col+=vec3(.3,.62,1.)*eg*.4*s.a;
#endif
col=mix(sky,col,clamp(s.a,0.,1.));
vec3 bl=texture(B,vec2(u.x,1.-u.y)).rgb;col+=bl*1.35*mix(1.25,.8,D);
/* etalonaje de la temporada, luego ACES */
float lm=lum(col);col=mix(col*mix(vec3(1.),G1,1.-smoothstep(0.,.42,lm)),col*G2,smoothstep(.2,.95,lm));
vec2 vg=u-.5;col*=1.-dot(vg,vg)*.42;
col*=1.+vec3(FL,-FL*.4,-FL*.3)*dot(vg,vg)*2.;
col=aces(col*EXP);lm=lum(col);col=mix(vec3(lm),col,1.13);col=pow(max(col,0.),vec3(.4545));
col+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;o=vec4(col,1.);}`;
/* el cuarto donde está la mesa: haz de lámpara, niebla, cáusticas, polvo y papel milimetrado con relieve */
const AMB = `
uniform vec2 R;uniform float T,A;uniform vec3 C1,C2,F;uniform vec4 X;
void main(){vec2 u=gl_FragCoord.xy/R;u.y=1.-u.y;float as=R.x/R.y;vec2 q=vec2((u.x-.5)*as,u.y);
vec2 w=q*7.;float we=fb(w*.7),gr=fb(w*vec2(.8,9.)+we*3.);
vec2 g=abs(fract(q*12.)-.5);float li=smoothstep(.47,.5,max(g.x,g.y))*.5,l5=smoothstep(.485,.5,max(abs(fract(q.x*2.4)-.5),abs(fract(q.y*2.4)-.5)));
vec3 ba=F*F*(.8+.4*we)*(.92+.16*gr);
vec3 n=normalize(vec3((gr-.5)*.22-(li+l5)*.12,(we-.5)*.3,1.));
vec2 lp=vec2(sin(T*.11)*.12,.28);vec2 d=q-lp;d.y*=1.2;float at=1./(1.+dot(d,d)*3.6);
vec3 l=normalize(vec3(-d,.55));float df=max(0.,dot(n,l)),st=mix(df*at,floor(df*at*6.+.5)/6.,.35);
vec3 h=normalize(l+vec3(0.,.35,.93));float sp=pow(max(0.,dot(n,h)),34.)*(.5+.5*we)*at;
vec3 c=ba*(vec3(.30,.34,.46)+C1*st*1.9)+C1*sp*.11;
c+=mix(C1,C2,.5)*(li*.018+l5*.032)*(.4+at);
float ca=caus(q*3.4+2.,T*.4);c+=C2*ca*.16*smoothstep(.95,.1,length(q-vec2(as*.33,.86)));
float be=smoothstep(.36,.0,abs(q.x-lp.x-(u.y-.1)*.05)-u.y*.42)*exp(-u.y*1.25);c+=C1*be*(.35+.9*fb(vec2(q.x*3.,q.y*2.-T*.06)))*.13;
float fo=smoothstep(.35,.85,fb(q*2.1+vec2(T*.03,T*.01)))*smoothstep(.1,1.,u.y);c=mix(c,C2*.16+C1*.04,fo*.42);
vec2 dg=q*9.+vec2(T*.09,-T*.13),di=floor(dg),dd=fract(dg)-.5;float dh=h1(di);if(dh>.66)c+=C1*smoothstep(.07,.0,length(dd-(vec2(h1(di+2.),h1(di+4.))-.5)*.7))*(.5+.5*sin(T*1.4+dh*50.))*.22;
c+=vec3(1.,.16,.12)*A*(.5+.5*sin(T*5.))*smoothstep(.2,.95,length(u-.5)*1.3)*.2;
c+=X.rgb*X.a*(.09/(dot(q-vec2(0.,.5),q-vec2(0.,.5))+.09))*.5;
vec2 v=u-.5;c*=1.-dot(v,v)*1.05;c=pow(aces(c*1.45),vec3(.4545));c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.02;o=vec4(c,1.);}`;

const EXTRA = { ok: null };
function gl2(cv, force) {
  const o = { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: !force };
  try { const g = cv.getContext('webgl2', o); if (!g || force) return g; const x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); return /swiftshader|llvmpipe|software|basic render/i.test(n) ? null : g; } catch (e) { return null; } // sin tarjeta gráfica de verdad, el dibujo de siempre va mejor
}
function prog(g, frag, def) {
  const sh = (t, s) => { const q = g.createShader(t); g.shaderSource(q, s); g.compileShader(q); return q; }, p = g.createProgram(), v = sh(g.VERTEX_SHADER, VS), f = sh(g.FRAGMENT_SHADER, HEAD + def + NOISE + frag);
  g.attachShader(p, v); g.attachShader(p, f); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p);
  if (!g.getProgramParameter(p, g.LINK_STATUS)) { const m = g.getShaderInfoLog(f) || g.getProgramInfoLog(p); throw new Error('luz: ' + m); }
  const U = {}; for (let i = 0, k = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); i < k; i++) { const n = g.getActiveUniform(p, i).name.replace('[0]', ''); U[n] = g.getUniformLocation(p, n); } return { p, U };
}
function tex(g, src, mip) {
  const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, mip ? g.LINEAR_MIPMAP_LINEAR : g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
  if (src) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); if (mip) g.generateMipmap(g.TEXTURE_2D); } return t;
}
const mk = (w, h) => { const q = document.createElement('canvas'); q.width = w; q.height = h; return q; };
const hex = c => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }, lin = c => hex(c).map(v => (v / 255) ** 2);

/* ---------- mapas de la nave: se hornean una vez, por código ---------- */
const LAMP = { telar: ['#ff8a6a', 200, .85], anillo: ['#ff9a3c', 250, 1], tanque: ['#ff4f86', 170, .8], eter: ['#a585ff', 260, 1], holo: ['#5fe0ff', 210, .9], tele: ['#ff9d6a', 150, .7], capsula: ['#7fdcff', 95, .42], domo: ['#a9ff6a', 170, .8], ceiba: ['#a6ff9a', 230, .75], radar: ['#6affc0', 160, .7], brujula: ['#ffd27a', 210, .9], mapa: ['#6aa8ff', 150, .7], columna: ['#5fe0ff', 130, .6], adn: ['#ff8fe0', 150, .75], tubo: ['#ffc23c', 95, .55] };
const PIEL = { planta: .9, maceta: .8, ceiba: .9, domo: .8, tanque: .85, capsula: .55, columna: .7, tubo: .5, adn: .6 };
const ROUGH = { obs: .42, forge: .62, react: .34, lab: .1, gen: .28, tx: .5, eter: .2, puente: .22, antena: .5, bodega: .72, destil: .24, cryo: .08, cult: .92, camarote: .46, jardin: .96, grav: .26, telar: .58 };
const FOG = { cryo: .9, destil: .5, cult: .45, jardin: .55, eter: .6, react: .35, grav: .4, telar: .35, antena: .2 }, CAUS = { cryo: .8, destil: .9, react: .7, eter: .35, cult: .3 }, WIN = { obs: [[14, 66], [226, 66]], puente: [[20, 110], [340, 110]], jardin: [[14, 90], [316, 90]], grav: [[240, 86]], camarote: [[14, 56]], antena: [[14, 60]] };
const NEB = [['#2b7a86', '#5a3f9a'], ['#8a3a4c', '#2f6f8f'], ['#2f8f5f', '#7a3f6a'], ['#7a8a2a', '#8f3560'], ['#4a45b0', '#a3622a'], ['#9a3a24', '#3a2a6a'], ['#24808a', '#a03a50'], ['#6a3fc0', '#2a4a7a'], ['#a03860', '#2a8a7a'], ['#a0662a', '#3a5a9a']];
const GRA = [[[.86, .98, 1.12], [1.05, 1.01, .93]], [[1.02, .9, 1.06], [1.07, .99, .92]], [[.86, 1.04, .98], [1.05, 1.02, .9]], [[.92, 1.0, .92], [1.05, 1, .95]], [[.86, .9, 1.18], [1.07, 1, .9]], [[1.0, .88, .92], [1.09, .97, .86]], [[.82, 1.02, 1.08], [1.05, .98, .96]], [[.92, .86, 1.2], [1, .99, 1.05]], [[1.04, .9, 1.02], [1.05, 1, .94]], [[.95, .95, 1.05], [1.1, 1.01, .86]]];
function mapas(w) {
  const Sx = .5, W = w.W, H = w.H, M = mk(W * Sx, H * Sx), A = mk(W * Sx, H * Sx), L = mk(W / 4, H / 4), E = mk(W / 4, H / 4), m = M.getContext('2d'), a = A.getContext('2d'), l = L.getContext('2d'), e = E.getContext('2d'), WL = w.WALL;
  [m, a].forEach(x => x.scale(Sx, Sx)); [l, e].forEach(x => x.scale(.25, .25));
  m.fillStyle = 'rgb(0,120,0)'; m.fillRect(0, 0, W, H); a.fillStyle = '#ff0000'; a.fillRect(0, 0, W, H); l.fillStyle = '#6a6e7c'; l.fillRect(0, 0, W, H); e.fillStyle = '#000'; e.fillRect(0, 0, W, H);
  /* suelos: altura cero; cada cuarto con su rugosidad, su niebla y su lámpara */
  w.FLOORS.forEach(([r, , wa, id]) => {
    const ro = id ? ROUGH[id] : .3, R8 = Math.round(ro * 255);
    m.fillStyle = `rgb(0,190,0)`; m.fillRect(r[0], r[1] - WL, r[2], WL); m.fillStyle = `rgb(0,${R8},0)`; m.fillRect(r[0], r[1], r[2], r[3]);
    a.fillStyle = '#4a0000'; if (id) a.fillRect(r[0], r[1] - WL, r[2], WL); a.fillStyle = `rgb(0,0,${id ? Math.round((FOG[id] || 0) * 255) : 24})`; a.fillRect(r[0], r[1], r[2], r[3]);
    l.fillStyle = '#1b1d27'; l.fillRect(r[0] - 4, r[1] - (id ? WL : 0) - 4, r[2] + 8, r[3] + (id ? WL : 0) + 8);
  });
  /* reflejo de la pared en el suelo */
  a.globalCompositeOperation = 'lighten';
  const refl = (x, y, wd, hh) => { const h = Math.min(118, hh), q = a.createLinearGradient(0, y, 0, y + 120); q.addColorStop(0, 'rgb(0,255,0)'); q.addColorStop(1, 'rgb(0,0,0)'); a.fillStyle = q; a.fillRect(x, y, wd, h); };
  w.FLOORS.forEach(([r, , , id]) => { if (id) refl(r[0], r[1], r[2], WL); });
  w.PROPS.forEach(q => { const hh = q.m.h || 40; refl(q.x + 2, q.y, q.m.w - 4, hh + q.m.d); a.fillStyle = `rgb(${Math.min(255, 70 + hh * 2.1) | 0},0,0)`; a.fillRect(q.x + 3, q.y - q.m.d, q.m.w - 6, q.m.d); });
  a.globalCompositeOperation = 'source-over';
  /* siluetas de los muebles: volumen y piel de luz */
  w.PROPS.slice().sort((p, q) => p.y - q.y).forEach(q => { const s = w.sprite(q), t = mk(s.cn.width, s.cn.height), x = t.getContext('2d'); x.drawImage(s.cn, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = `rgb(255,${/tanque|capsula|domo|columna|tubo|holo/.test(q.t) ? 46 : /planta|maceta|ceiba|sofa|cama|cajas/.test(q.t) ? 225 : 120},${Math.round((PIEL[q.t] || 0) * 255)})`; x.fillRect(0, 0, t.width, t.height); m.drawImage(t, q.x - 30, q.y + 14 - s.h, s.w, s.h); });
  /* lámparas: cada una recortada a su cuarto */
  const glow = (x, X, Y, R, c, k) => { const [r, g, b] = hex(c), q = x.createRadialGradient(X, Y, 0, X, Y, R); [[0, 1], [.25, .74], [.55, .3], [.8, .08], [1, 0]].forEach(([p, v]) => q.addColorStop(p, `rgba(${r},${g},${b},${v * k})`)); x.fillStyle = q; x.fillRect(X - R, Y - R, 2 * R, 2 * R); };
  const inRoom = (r, wall, fn) => { l.save(); l.beginPath(); l.rect(r[0] - 3, r[1] - (wall ? WL : 0) - 3, r[2] + 6, r[3] + (wall ? WL : 0) + 6); l.clip(); l.globalCompositeOperation = 'lighter'; fn(); l.restore(); };
  w.FLOORS.forEach(([r, , , id]) => inRoom(r, id, () => {
    if (!id) { const big = r[2] > 500; for (let X = r[0] + (big ? 110 : r[2] / 2); X < r[0] + r[2]; X += 330) glow(l, X, r[1] + r[3] * .4, 210, '#cfdcff', .62); return; }
    const c = w.ROOMS[id], mx = w.mix(c.a, .45), n = r[2] > 330 ? 2 : 1; for (let i = 0; i < n; i++) glow(l, r[0] + r[2] * (i + .5) / n, r[1] + 20, 270, '#fff1d6', .5); glow(l, c.st[0], c.st[1], 130, mx, .42);
    w.PROPS.filter(q => q.x + q.m.w / 2 > r[0] && q.x < r[0] + r[2] && q.y > r[1] && q.y < r[1] + r[3] + 30).forEach(q => { const k = LAMP[q.t] || (q.t === 'consola' && [q.p.a || '#7fd4ff', 84, .45]); if (k) glow(l, q.x + q.m.w / 2, q.y - q.m.d * .5 - (q.m.h || 0) * .3, k[1], q.t === 'tubo' && q.p.k === 0 ? '#ff5d8f' : k[0], k[2]); });
  }));
  /* haces de ventana y agua */
  e.globalCompositeOperation = 'lighter';
  for (const id in WIN) { const r = w.ROOMS[id].r; e.save(); e.beginPath(); e.rect(r[0], r[1] - WL, r[2], r[3] + WL); e.clip(); WIN[id].forEach(([d, wd]) => { const x0 = r[0] + d, y0 = r[1] - WL + 16, h = 270, dx = 96; [[0, .22], [6, .24], [12, .26], [19, .28]].forEach(([k, v]) => { const q = e.createLinearGradient(0, y0, 0, y0 + h); q.addColorStop(0, `rgba(255,0,0,${v})`); q.addColorStop(1, 'rgba(255,0,0,0)'); e.fillStyle = q; e.beginPath(); e.moveTo(x0 + k * .4, y0); e.lineTo(x0 + wd - k * .4, y0); e.lineTo(x0 + wd + dx + 34 - k * 2, y0 + h); e.lineTo(x0 + dx - 20 + k * 2, y0 + h); e.fill(); }); }); e.restore(); }
  for (const id in CAUS) { const r = w.ROOMS[id].r; e.save(); e.beginPath(); e.rect(r[0], r[1], r[2], r[3]); e.clip(); const q = e.createRadialGradient(r[0] + r[2] / 2, r[1] + r[3] / 2, 20, r[0] + r[2] / 2, r[1] + r[3] / 2, r[2] * .62); q.addColorStop(0, `rgba(0,255,0,${CAUS[id]})`); q.addColorStop(1, 'rgba(0,255,0,0)'); e.fillStyle = q; e.fillRect(r[0], r[1], r[2], r[3]); e.restore(); }
  return { M, A, L, E };
}

/* ---------- compositor (nave y vuelo) ---------- */
function motor(cv, tipo, force, ql) {
  const g = gl2(cv, force); if (!g) return null; let dead = false, m = null; cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; });
  const def = `#define OCT ${ql > 1 ? 4 : 3}\n#define QL ${ql}\n#define EXP ${tipo === 'nave' ? '1.3' : '1.25'}\n${tipo === 'nave' ? '#define NAVE\n' : ''}`, A = { sky: prog(g, SKY, def), bri: prog(g, BRI, def), blu: prog(g, BLU, def), fin: prog(g, FIN, def) };
  const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
  g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const scn = tex(g), fb = g.createFramebuffer(), tg = {}; let sw = 0, sh = 0, n = 0;
  const target = (k, w, h) => { let t = tg[k]; if (!t || t.w !== w || t.h !== h) { if (t) g.deleteTexture(t.t); t = tg[k] = { w, h, t: tex(g) }; g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, w, h, 0, g.RGBA, g.UNSIGNED_BYTE, null); } return t; };
  const go = (p, t, w, h, set) => { g.bindFramebuffer(g.FRAMEBUFFER, t ? fb : null); if (t) g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t.t, 0); g.viewport(0, 0, w, h); g.useProgram(p.p); const U = p.U; U.R && g.uniform2f(U.R, w, h); set(U); g.drawArrays(g.TRIANGLES, 0, 3); };
  const bind = (U, k, i, t) => { if (!U[k]) return; g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t); g.uniform1i(U[k], i); };
  return {
    get dead() { return dead || g.isContextLost(); }, ql,
    hornear(w) { if (m) Object.values(m).forEach(t => g.deleteTexture(t)); const q = mapas(w); g.activeTexture(g.TEXTURE0); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); m = { M: tex(g, q.M, 1), H: tex(g, q.A, 1), L: tex(g, q.L, 1), E: tex(g, q.E) }; g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); },
    draw(src, o) {
      if (dead || (tipo === 'nave' && !m)) return false; const w = src.width, h = src.height; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, scn); if (w !== sw || h !== sh) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src); sw = w; sh = h; } else g.texSubImage2D(g.TEXTURE_2D, 0, 0, 0, g.RGBA, g.UNSIGNED_BYTE, src);
      const kw = Math.ceil(w / 2), kh = Math.ceil(h / 2), old = !tg.sky, sky = target('sky', kw, kh);
      if (old || o.sky !== false && (tipo !== 'nave' || n++ % 2 === 0)) go(A.sky, sky, kw, kh, U => { g.uniform2f(U.P, o.cx || 0, o.cy || 0); g.uniform1f(U.T, o.T); g.uniform1f(U.D, o.dia); g.uniform1f(U.V, tipo === 'nave' ? 0 : 1); g.uniform3fv(U.N1, o.n1); g.uniform3fv(U.N2, o.n2); });
      const bw = Math.ceil(w / 4), bh = Math.ceil(h / 4), b1 = target('b1', bw, bh), b2 = target('b2', bw, bh);
      go(A.bri, b1, bw, bh, U => bind(U, 'S', 0, scn)); go(A.blu, b2, bw, bh, U => { bind(U, 'S', 0, b1.t); g.uniform2f(U.E, 1, 0); }); go(A.blu, b1, bw, bh, U => { bind(U, 'S', 0, b2.t); g.uniform2f(U.E, 0, 1); });
      go(A.fin, null, w, h, U => { bind(U, 'S', 0, scn); bind(U, 'K', 1, sky.t); bind(U, 'B', 2, b1.t); if (m) { bind(U, 'M', 3, m.M); bind(U, 'H', 4, m.H); bind(U, 'L', 5, m.L); bind(U, 'E', 6, m.E); }
        const f = (k, v) => U[k] && g.uniform1f(U[k], v); f('T', o.T); f('Z', o.z || 1); f('D', o.dia); f('DU', o.ocaso || 0); f('AL', o.lamp == null ? 1 : o.lamp); f('FL', o.rojo || 0); U.C && g.uniform2f(U.C, o.cx || 0, o.cy || 0); U.MV && g.uniform2f(U.MV, o.mx || 0, o.my || 0); g.uniform3fv(U.G1, o.g[0]); g.uniform3fv(U.G2, o.g[1]);
        if (U.Q) g.uniform4fv(U.Q, o.Q); if (U.X) { g.uniform4fv(U.X, o.X); g.uniform3fv(U.XC, o.XC); } });
      return true;
    },
    fin() { const x = g.getExtension('WEBGL_lose_context'); dead = true; if (x) x.loseContext(); }
  };
}

/* ---------- cuándo se enciende ---------- */
const set = () => DE.k ? DE.k.S().set : {}; let sin = 0; // sin = 1: este equipo no pudo
const nivel = () => { const s = set(); if (sin || !s.luz || s.cal === 1) return 0; return s.cal === 2 ? 1 : s.cal === 3 ? 2 : DE.set ? Math.min(DE.set.nivel(), matchMedia('(pointer:coarse)').matches ? 1 : 2) : 1; };
const force = () => set().cal === 3;
const encima = cv => { const o = document.createElement('canvas'); o.className = 'luz'; o.setAttribute('aria-hidden', 'true'); cv.after(o); return o; };
function capa(tipo) {
  let e = null, cn = null, q = 0;
  const off = () => { if (e) { e.fin(); e = null; } if (cn) { cn.remove(); cn = null; } q = 0; };
  return { off, get on() { return !!e; }, get(cv, prep) { const n = nivel(); if (!n) { off(); return null; } if (e && e.dead) { off(); sin = 1; return null; } if (e && q === n && cn.previousSibling === cv) return e; off(); cn = encima(cv); try { e = motor(cn, tipo, force(), n); } catch (x) { console.warn(x.message); e = null; } if (!e) { cn.remove(); cn = null; if (!force()) sin = 1; return null; } q = n; prep && prep(e); return e; } };
}
/* la hora de la nave: empieza en la de tu reloj y un día entero dura doce minutos */
const H0 = (() => { const d = new Date(); return (d.getHours() + d.getMinutes() / 60) / 24; })(); let fija = null;
const hora = t => fija != null ? fija : (H0 + t / 720) % 1;
const cielo = t => { const h = hora(t), d = .5 - .5 * Math.cos(h * Math.PI * 2), dia = Math.min(1, Math.max(0, (d - .16) / .62)), oc = Math.max(0, 1 - Math.abs(d - .38) / .26), k = (DE.tinta ? DE.tinta.season() : 1) - 1; return { T: t % 3600, dia, ocaso: oc * oc * .9, n1: lin(NEB[k][0]), n2: lin(NEB[k][1]), g: GRA[k] }; };

const N = capa('nave'), V = capa('vuelo'); let lcx = 0, lcy = 0, lz = 0;
/* la nave: cámara, gente (para sombras y reflejos), luces móviles y alarma */
function nave(cv, w, o) {
  const e = N.get(cv, q => q.hornear(w)); if (!e) return false;
  const Q = new Float32Array(40), X = new Float32Array(16), XC = new Float32Array(12); o.gente.slice(0, 10).forEach((p, i) => { Q[i * 4] = p[0]; Q[i * 4 + 1] = p[1]; Q[i * 4 + 2] = p[2] || 24; });
  o.luces.slice(0, 4).forEach((p, i) => { X[i * 4] = p[0]; X[i * 4 + 1] = p[1]; X[i * 4 + 2] = p[3]; const c = lin(p[2]); XC.set(c, i * 3); });
  const s = cielo(o.T), d = o.dpr, z = o.z * d, still = set().calm; let mx = (o.cx - lcx) * z * .5, my = (o.cy - lcy) * z * .5; if (still || Math.hypot(mx, my) > 60 * d || Math.abs(lz - z) > .004) mx = my = 0; { const k = Math.min(1, 9 * d / (Math.hypot(mx, my) || 1)); mx *= k; my *= k; } lcx = o.cx; lcy = o.cy; lz = z;
  return e.draw(cv, Object.assign(s, { cx: o.cx, cy: o.cy, z, mx, my, Q, X, XC, lamp: 1 + (o.rojo ? .25 * Math.sin(o.T * 6) : .03 * Math.sin(o.T * 9.3) * Math.sin(o.T * 2.1)), rojo: o.rojo ? .5 + .5 * Math.sin(o.T * 5) : 0 }));
}
function vuelo(cv, t, vx, vy) { const e = V.get(cv); if (!e) return false; const s = cielo(t); s.dia = Math.max(.5, s.dia); return e.draw(cv, Object.assign(s, { T: t, z: cv.height / 500, mx: 0, my: 0, cx: 0, cy: vy * .06 })); }

/* ---------- el cuarto detrás de la mesa ---------- */
let A = null, aT = 0; const quita = () => document.querySelectorAll('.conluz').forEach(e => e.classList.remove('conluz'));
function ambiente(wrap, t, dt, tono) {
  const n = nivel(); if (!n || !wrap || !wrap.clientWidth) { if (A) { quita(); A.fin(); A = null; } return; }
  if (A && A.dead) { quita(); A.fin(); A = null; }
  if (!A) { const cn = document.createElement('canvas'); cn.className = 'amb'; cn.setAttribute('aria-hidden', 'true'); const g = gl2(cn, force()); if (!g) { sin = 1; return; } let p; try { p = prog(g, AMB, '#define OCT 3\n'); } catch (e) { console.warn(e.message); return; } const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); A = { cn, g, p, pul: 0, col: [1, .8, .4], get dead() { return g.isContextLost(); }, fin() { const x = g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); cn.remove(); } }; }
  if (A.cn.parentNode !== wrap) { quita(); wrap.prepend(A.cn); wrap.classList.add('conluz'); }
  aT += dt; A.pul *= Math.exp(-dt * 3.2); const w = Math.max(80, Math.round(wrap.clientWidth * (n > 1 ? .62 : .42))), h = Math.max(60, Math.round(wrap.clientHeight * (n > 1 ? .62 : .42))); if (aT < (n > 1 ? .03 : .05) && A.cn.width === w) return; aT = 0; if (A.cn.width !== w || A.cn.height !== h) { A.cn.width = w; A.cn.height = h; }
  const { g, p } = A, U = p.U; g.viewport(0, 0, w, h); g.useProgram(p.p); g.uniform2f(U.R, w, h); g.uniform1f(U.T, set().calm ? 40 : t % 3600); g.uniform1f(U.A, tono.alarma || 0); g.uniform3fv(U.C1, lin(tono.a)); g.uniform3fv(U.C2, lin(tono.b)); g.uniform3fv(U.F, hex(tono.f).map(v => v / 255)); g.uniform4f(U.X, A.col[0], A.col[1], A.col[2], A.pul); g.drawArrays(g.TRIANGLES, 0, 3);
}
const pulso = (c, k) => { if (A) { A.col = lin(c); A.pul = k || 1; } };

/* ---------- esfera con volumen (sin WebGL): normal, rugosidad, oclusión, piel, borde y trama ---------- */
const ESF = new Map();
function esfera(col, r, o) {
  const R = Math.max(6, Math.round(r / 2) * 2), k = col + R + (o || ''); let q = ESF.get(k); if (q) return q; const n = R * 2 + 4, cn = mk(n, n), x = cn.getContext('2d'), I = x.createImageData(n, n), d = I.data, [cr, cg, cb] = hex(col).map(v => (v / 255) ** 2.2), c0 = n / 2, L = [-.5, -.62, .6], HV = [-.28, -.35, .894], me = o === 'metal', piel = me ? .06 : .3, sat = Math.max(cr, cg, cb) || 1;
  const hs = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return s - Math.floor(s); }, vn = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, f = u * u * (3 - 2 * u), g = v * v * (3 - 2 * v); return (hs(i, j) * (1 - f) + hs(i + 1, j) * f) * (1 - g) + (hs(i, j + 1) * (1 - f) + hs(i + 1, j + 1) * f) * g; };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const X = (i + .5 - c0) / R, Y = (j + .5 - c0) / R, rr = X * X + Y * Y; if (rr > 1.02) continue; let nx = X, ny = Y, nz = Math.sqrt(Math.max(0, 1 - rr)); const b = vn(X * 5 + 9, Y * 5 + 4) - .5; nx += b * (me ? .1 : .05); ny += (vn(X * 5 + 31, Y * 5 + 2) - .5) * (me ? .1 : .05);
    const nl = nx * L[0] + ny * L[1] + nz * L[2]; let df = Math.max(0, (nl + piel) / (1 + piel)); df = df * .72 + Math.round(df * 4) / 4 * .28; const ao = 1 - .3 * Math.max(0, Y) * (1 - nz), nh = Math.max(0, nx * HV[0] + ny * HV[1] + nz * HV[2]), sp = Math.pow(nh, me ? 26 : 60) * (me ? .75 : .62), fr = Math.pow(1 - nz, 3), rim = fr * Math.max(0, .35 + nx * .5 + ny * .6) * .55;
    const li = .3 + df * 1.02, tr = piel * Math.pow(Math.max(0, 1 - Math.abs(nl) * 1.8), 2) * .5, z = [cr, cg, cb].map((v, m) => (v * li * ao + v / sat * tr * .3 + (me ? .3 + .7 * v : 1) * sp + [.32, .6, 1][m] * rim)); const p = (j * n + i) * 4, al = Math.min(1, (1.02 - rr) * R * .5); for (let m = 0; m < 3; m++) { const v = z[m] * 1.12, t = Math.min(1, v * (2.51 * v + .03) / (v * (2.43 * v + .59) + .14) * 1.12); d[p + m] = Math.pow(t, 1 / 2.2) * 255; } d[p + 3] = al * 255;
  }
  x.putImageData(I, 0, 0); if (ESF.size > 160) ESF.delete(ESF.keys().next().value); ESF.set(k, cn); return cn;
}
DE.luz = { nivel, nave, vuelo, ambiente, pulso, esfera, hora, fijar: h => { fija = h; }, reset: () => { sin = 0; }, off: k => (k === 'vuelo' ? V : N).off(), rehornear: () => N.off(), get on() { return N.on; } };
})();

const ART={"web":true,"maps":{"cliff_side_Diffuse":"./cliff_side_Diffuse.webp?v=66aa67d711","cliff_side_nor_gl":"./cliff_side_nor_gl.webp?v=6259f0d7ce","fabric_leather_02_nor_gl":"./fabric_leather_02_nor_gl.webp?v=e1c681b97a","knitted_fleece_nor_gl":"./knitted_fleece_nor_gl.webp?v=0b4b383cec","mossy_rock_Diffuse":"./mossy_rock_Diffuse.webp?v=1587e61266","mossy_rock_nor_gl":"./mossy_rock_nor_gl.webp?v=bc2e73e6ca"},"mesh":"./scene.bin?v=39001936ea","mobile":{"maps":{"cliff_side_Diffuse":"./m-cliff_side_Diffuse.webp?v=56ea831cdb","cliff_side_nor_gl":"./m-cliff_side_nor_gl.webp?v=c8ce6e0970","fabric_leather_02_nor_gl":"./m-fabric_leather_02_nor_gl.webp?v=d75299c388","knitted_fleece_nor_gl":"./m-knitted_fleece_nor_gl.webp?v=5409feea0c","mossy_rock_Diffuse":"./m-mossy_rock_Diffuse.webp?v=0579dc6789","mossy_rock_nor_gl":"./m-mossy_rock_nor_gl.webp?v=7b4437753a"},"mesh":"./pocket.bin?v=abdfcc30f1"},"pcm":"./orchestra.bin?v=00793972c7","bank":{"key0":[0,2232,0.09776],"key1":[2232,2232,0.10291],"key2":[4464,2232,0.08851],"key3":[6696,2232,0.12038],"key4":[8928,2232,0.09908],"key5":[11160,2232,0.08059],"key6":[13392,2232,0.10174],"key7":[15624,2232,0.1006],"key8":[17856,2232,0.09629],"key9":[20088,2232,0.14024],"key10":[22320,2232,0.12479],"key11":[24552,2232,0.15002],"key12":[26784,1464,0.14399],"key13":[28248,1464,0.21142],"key14":[29712,1464,0.15046],"key15":[31176,1464,0.21283],"key16":[32640,1464,0.22628],"harp55":[34104,55679,0.27648],"harp62":[89783,55679,0.29714],"harp69":[145462,55679,0.1801],"harp76":[201141,55679,0.36981],"piano40":[256820,75360,0.32302],"piano62":[332180,75360,0.36812],"bell71":[407540,55679,0.56229],"bell81":[463219,55679,0.53784],"wood55":[518898,34320,0.48594],"wood65":[553218,34320,0.43892]}};
(()=>{var nn=Uint8Array,ts=Uint16Array,Ou=Int32Array,tc=new nn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),nc=new nn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Bu=new nn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ic=function(i,e){for(var t=new ts(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var s=new Ou(t[30]),n=1;n<30;++n)for(var r=t[n];r<t[n+1];++r)s[r]=r-t[n]<<5|n;return{b:t,r:s}},sc=ic(tc,2),rc=sc.b,zu=sc.r;rc[28]=258,zu[258]=28;var ac=ic(nc,0),ku=ac.b,yg=ac.r,No=new ts(32768);for(it=0;it<32768;++it)kn=(it&43690)>>1|(it&21845)<<1,kn=(kn&52428)>>2|(kn&13107)<<2,kn=(kn&61680)>>4|(kn&3855)<<4,No[it]=((kn&65280)>>8|(kn&255)<<8)>>1;var kn,it,Vs=(function(i,e,t){for(var n=i.length,s=0,r=new ts(e);s<n;++s)i[s]&&++r[i[s]-1];var a=new ts(e);for(s=1;s<e;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(t){o=new ts(1<<e);var h=15-e;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],f=e-i[s],c=a[i[s]-1]++<<f,u=c|(1<<f)-1;c<=u;++c)o[No[c]>>h]=l}else for(o=new ts(n),s=0;s<n;++s)i[s]&&(o[s]=No[a[i[s]-1]++]>>15-i[s]);return o}),Hs=new nn(288);for(it=0;it<144;++it)Hs[it]=8;var it;for(it=144;it<256;++it)Hs[it]=9;var it;for(it=256;it<280;++it)Hs[it]=7;var it;for(it=280;it<288;++it)Hs[it]=8;var it,oc=new nn(32);for(it=0;it<32;++it)oc[it]=5;var it;var Vu=Vs(Hs,9,1);var Hu=Vs(oc,5,1),Lo=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},vn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Uo=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Gu=function(i){return(i+7)/8|0},Wu=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new nn(i.subarray(e,t))};var Xu=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],xn=function(i,e,t){var n=new Error(e||Xu[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,xn),!t)throw n;return n},qu=function(i,e,t,n){var s=i.length,r=n?n.length:0,a=s*8,o=!t,h=e.i,l=o||h!=2,f=e.f||0,c=e.p||0,u=e.b||0,p=e.l,v=e.d,_=e.m,m=e.n;if(!s||f&&!p)return o?new nn(0):t.subarray(0,e.b||0);o&&(t=new nn(s*3));var d=function(De){var we=t.length;if(De>we){var R=new nn(Math.max(we*2,De));R.set(t),t=R}};do{if(!p){f=vn(i,c,1);var w=vn(i,c+1,3);if(c+=3,w)if(w==1)p=Vu,v=Hu,_=9,m=5;else if(w==2){var E=vn(i,c,31)+257,I=vn(i,c+10,15)+4,N=E+vn(i,c+5,31)+1;c+=14;for(var M=new nn(N),x=new nn(19),A=0;A<I;++A)x[Bu[A]]=vn(i,c+A*3,7);c+=I*3;for(var D=Lo(x),V=(1<<D)-1,O=Vs(x,D,1),A=0;A<N;){var F=O[vn(i,c,V)];c+=F&15;var b=F>>4;if(b<16)M[A++]=b;else{var U=0,z=0;for(b==16?(z=3+vn(i,c,3),c+=2,U=M[A-1]):b==17?(z=3+vn(i,c,7),c+=3):b==18&&(z=11+vn(i,c,127),c+=7);z--;)M[A++]=U}}var P=M.subarray(0,E),H=M.subarray(E);_=Lo(P),m=Lo(H),p=Vs(P,_,1),v=Vs(H,m,1)}else xn(1);else{var b=Gu(c)+4,y=i[b-4]|i[b-3]<<8,T=b+y;if(T>s){h&&xn(0);break}l&&d(u+y),t.set(i.subarray(b,Math.min(T,b+t.length-u)),u),e.b=u+=y,e.p=c=T*8,e.f=f;continue}if(c>a){h&&xn(0);break}}l&&d(u+131072);for(var ne=(1<<_)-1,$=(1<<m)-1,le=c;;le=c){var U=p[Uo(i,c)&ne],_e=U>>4;if(c+=U&15,c>a){h&&xn(0);break}if(U||xn(2),_e<256)t[u++]=_e;else if(_e==256){le=c,p=null;break}else{var Q=_e-254;if(_e>264){var A=_e-257,de=tc[A];Q=vn(i,c,(1<<de)-1)+rc[A],c+=de}var Z=v[Uo(i,c)&$],Y=Z>>4;Z||xn(3),c+=Z&15;var H=ku[Y];if(Y>3){var de=nc[Y];H+=Uo(i,c)&(1<<de)-1,c+=de}if(c>a){h&&xn(0);break}l&&d(u+131072);var ue=u+Q;if(u<H){var Se=r-H,he=Math.min(H,ue);for(Se+u<0&&xn(3);u<he;++u)t[u]=n[Se+u]}for(;u<ue;++u)t[u]=t[u-H]}}e.l=p,e.p=le,e.b=u,e.f=f,p&&(f=1,e.m=_,e.d=v,e.n=m)}while(!f&&(l||u<t.length));return u!=t.length&&o?Wu(t,0,u):t.subarray(0,u)};var Yu=new nn(0);var Zu=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&xn(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},$u=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0};function lc(i,e){var t=Zu(i),n=i.length-t-8,s=$u(i);return(n<0||s>n*1032)&&xn(6,"invalid gzip data"),qu(i.subarray(t,-8),{i:2},e&&e.out||new nn(s),e&&e.dictionary)}var Ju=typeof TextDecoder<"u"&&new TextDecoder,Ku=0;try{Ju.decode(Yu,{stream:!0}),Ku=1}catch{}var Tt=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1||innerWidth<620;async function cc(i){if(!ART.web)return Uint8Array.from(atob(i),t=>t.charCodeAt(0));let e=await fetch(i);if(!e.ok)throw Error("Download failed for "+i);if(globalThis.DecompressionStream&&e.body){let t=e.body.pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(t).arrayBuffer())}return lc(new Uint8Array(await e.arrayBuffer()))}async function hc(){let i=Tt&&ART.web?ART.mobile:ART,[e,t]=await Promise.all([cc(i.mesh),cc(ART.pcm)]);ART.mesh=e,ART.pcm=t,ART.maps=i.maps}function uc(i,e,t){let n=b=>document.getElementById(b),s=n("pad"),r=n("joystick"),a=n("thumb"),o=n("hop"),h={x:0,y:0},l=null,f=null,c=0,u=0,p=0,v=()=>{l=null,h.x=h.y=0,a.style.transform="",r.classList.remove("active")},_=()=>{f=null,o.classList.remove("active")};function m(b){if(b.pointerId!==l)return;let y=(b.clientX-c)/p,T=(u-b.clientY)/p,E=Math.hypot(y,T),I=Math.max(1,E);a.style.transform="translate3d("+y*p/I+"px,"+-T*p/I+"px,0)";let N=Math.min(1,Math.max(0,(E-.13)/.82)),M=y/Math.max(.001,E),x=T/Math.max(.001,E);h.x=N*Math.sign(M)*Math.max(0,(Math.abs(M)-.168)/.832),h.y=N*(Math.abs(x)<.125?0:Math.abs(M)<.168?Math.sign(x):x)}s.onpointerdown=b=>{if(!i()||b.button!==0)return;b.preventDefault();let y=r.getBoundingClientRect();b.clientX<innerWidth*.52&&l===null?(e(),c=y.left+.5*y.width,u=y.top+.5*y.height,p=.298*y.width,l=b.pointerId,r.classList.add("active"),s.setPointerCapture(l),m(b)):b.clientX>=innerWidth*.52&&f===null&&(f=b.pointerId,o.classList.add("active"),s.setPointerCapture(f),t())},s.onpointermove=m;function d(b){b.pointerId===l&&v(),b.pointerId===f&&_()}s.onpointerup=s.onpointercancel=s.onlostpointercapture=d,o.onclick=b=>{!b.detail&&i()&&t()},s.oncontextmenu=b=>b.preventDefault();let w=()=>{v(),_()};return window.addEventListener("orientationchange",w),window.matchMedia("(orientation: portrait)").addEventListener?.("change",w),window.addEventListener("blur",w),{axes:h,reset:w}}var Oc=0,dl=1,Bc=2;var pl=1,zc=2,Ln=3,Yn=0,Gt=1,Nt=2,ei=0,Zn=1,ti=2,ml=3,gl=4,kc=5,xi=100,Vc=101,Hc=102,Gc=103,Wc=104,Xc=200,qc=201,Yc=202,Zc=203,ta=204,na=205,$c=206,Jc=207,Kc=208,jc=209,Qc=210,eh=211,th=212,nh=213,ih=214,Ra=0,Ia=1,Pa=2,Ni=3,Da=4,La=5,Ua=6,Na=7,vl=0,sh=1,rh=2,ni=0,ah=1,oh=2,lh=3,ch=4,hh=5,uh=6,fh=7;var xl=300,Bi=301,zi=302,Fa=303,Oa=304,gr=306,_i=1e3,vi=1001,ia=1002,Jt=1003,dh=1004;var vr=1005;var on=1006,Ba=1007;var Un=1008;var Nn=1009,_l=1010,yl=1011,Ts=1012,za=1013,Ti=1014,Sn=1015,Es=1016,ka=1017,Va=1018,As=1020,Ml=35902,bl=35899,Sl=1021,wl=1022,mn=1023,vs=1026,Cs=1027,Ha=1028,Ga=1029,xr=1030,Wa=1031;var Xa=1033,_r=33776,yr=33777,Mr=33778,br=33779,qa=35840,Ya=35841,Za=35842,$a=35843,Ja=36196,Ka=37492,ja=37496,Qa=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,ho=37819,uo=37820,fo=37821,po=36492,mo=36494,go=36495,vo=36283,xo=36284,_o=36285,yo=36286;var Ks=2300,sa=2301,Qr=2302,al=2400,ol=2401,ll=2402;var ph=3200,mh=3201;var gh=0,vh=1,ii="",an="srgb",Fi="srgb-linear",js="linear",ct="srgb";var Ui=7680;var cl=519,xh=512,_h=513,yh=514,Tl=515,Mh=516,bh=517,Sh=518,wh=519,hl=35044;var El="300 es",bn=2e3,Qs=2001;var $n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fo=Math.PI/180,ra=180/Math.PI;function Sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ft[i&255]+Ft[i>>8&255]+Ft[i>>16&255]+Ft[i>>24&255]+"-"+Ft[e&255]+Ft[e>>8&255]+"-"+Ft[e>>16&15|64]+Ft[e>>24&255]+"-"+Ft[t&63|128]+Ft[t>>8&255]+"-"+Ft[t>>16&255]+Ft[t>>24&255]+Ft[n&255]+Ft[n>>8&255]+Ft[n>>16&255]+Ft[n>>24&255]).toLowerCase()}function je(i,e,t){return Math.max(e,Math.min(t,i))}function ju(i,e){return(i%e+e)%e}function Oo(i,e,t){return(1-t)*i+t*e}function Gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let h=n[s+0],l=n[s+1],f=n[s+2],c=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=f,e[t+3]=c;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=v,e[t+3]=_;return}if(c!==_||h!==u||l!==p||f!==v){let m=1-o,d=h*u+l*p+f*v+c*_,w=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let T=Math.sqrt(b),E=Math.atan2(T,d*w);m=Math.sin(m*E)/T,o=Math.sin(o*E)/T}let y=o*w;if(h=h*m+u*y,l=l*m+p*y,f=f*m+v*y,c=c*m+_*y,m===1-o){let T=1/Math.sqrt(h*h+l*l+f*f+c*c);h*=T,l*=T,f*=T,c*=T}}e[t]=h,e[t+1]=l,e[t+2]=f,e[t+3]=c}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],f=n[s+3],c=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return e[t]=o*v+f*c+h*p-l*u,e[t+1]=h*v+f*u+l*c-o*p,e[t+2]=l*v+f*p+o*u-h*c,e[t+3]=f*v-o*c-h*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),f=o(s/2),c=o(r/2),u=h(n/2),p=h(s/2),v=h(r/2);switch(a){case"XYZ":this._x=u*f*c+l*p*v,this._y=l*p*c-u*f*v,this._z=l*f*v+u*p*c,this._w=l*f*c-u*p*v;break;case"YXZ":this._x=u*f*c+l*p*v,this._y=l*p*c-u*f*v,this._z=l*f*v-u*p*c,this._w=l*f*c+u*p*v;break;case"ZXY":this._x=u*f*c-l*p*v,this._y=l*p*c+u*f*v,this._z=l*f*v+u*p*c,this._w=l*f*c-u*p*v;break;case"ZYX":this._x=u*f*c-l*p*v,this._y=l*p*c+u*f*v,this._z=l*f*v-u*p*c,this._w=l*f*c+u*p*v;break;case"YZX":this._x=u*f*c+l*p*v,this._y=l*p*c+u*f*v,this._z=l*f*v-u*p*c,this._w=l*f*c-u*p*v;break;case"XZY":this._x=u*f*c-l*p*v,this._y=l*p*c-u*f*v,this._z=l*f*v+u*p*c,this._w=l*f*c+u*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],f=t[6],c=t[10],u=n+o+c;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-h)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>c){let p=2*Math.sqrt(1+n-o-c);this._w=(f-h)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>c){let p=2*Math.sqrt(1+o-n-c);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(h+f)/p}else{let p=2*Math.sqrt(1+c-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(h+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,f=t._w;return this._x=n*f+a*o+s*l-r*h,this._y=s*f+a*h+r*o-n*l,this._z=r*f+a*l+n*h-s*o,this._w=a*f-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(h),f=Math.atan2(l,o),c=Math.sin((1-t)*f)/l,u=Math.sin(t*f)/l;return this._w=a*c+this._w*u,this._x=n*c+this._x*u,this._y=s*c+this._y*u,this._z=r*c+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=2*(a*s-o*n),f=2*(o*t-r*s),c=2*(r*n-a*t);return this.x=t+h*l+a*c-o*f,this.y=n+h*f+o*l-r*c,this.z=s+h*c+r*f-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bo.copy(this).projectOnVector(e),this.sub(Bo)}reflect(e){return this.sub(Bo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new W,fc=new Jn,Ge=class i{constructor(e,t,n,s,r,a,o,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l)}set(e,t,n,s,r,a,o,h,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],f=n[4],c=n[7],u=n[2],p=n[5],v=n[8],_=s[0],m=s[3],d=s[6],w=s[1],b=s[4],y=s[7],T=s[2],E=s[5],I=s[8];return r[0]=a*_+o*w+h*T,r[3]=a*m+o*b+h*E,r[6]=a*d+o*y+h*I,r[1]=l*_+f*w+c*T,r[4]=l*m+f*b+c*E,r[7]=l*d+f*y+c*I,r[2]=u*_+p*w+v*T,r[5]=u*m+p*b+v*E,r[8]=u*d+p*y+v*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],f=e[8];return t*a*f-t*o*l-n*r*f+n*o*h+s*r*l-s*a*h}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],f=e[8],c=f*a-o*l,u=o*h-f*r,p=l*r-a*h,v=t*c+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=c*_,e[1]=(s*l-f*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(f*t-s*h)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*h-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-s*l,s*h,-s*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(zo.makeScale(e,t)),this}rotate(e){return this.premultiply(zo.makeRotation(-e)),this}translate(e,t){return this.premultiply(zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zo=new Ge;function Al(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Th(){let i=xs("canvas");return i.style.display="block",i}var dc={};function _s(i){i in dc||(dc[i]=!0,console.warn(i))}function Eh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pc=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mc=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qu(){let i={enabled:!0,workingColorSpace:Fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=qn(s.r),s.g=qn(s.g),s.b=qn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ii?js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:pc,fromXYZ:mc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}var et=Qu();function qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=xs("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qn(t[n]/255)*255):t[n]=qn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ko(s[a].image)):r.push(ko(s[a]))}else r=ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tf=0,Vo=new W,Bt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vi,s=vi,r=on,a=Un,o=mn,h=Nn,l=i.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Sr(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vo).x}get height(){return this.source.getSize(Vo).y}get depth(){return this.source.getSize(Vo).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _i:e.x=e.x-Math.floor(e.x);break;case vi:e.x=e.x<0?0:1;break;case ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _i:e.y=e.y-Math.floor(e.y);break;case vi:e.y=e.y<0?0:1;break;case ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=xl;Bt.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,h=e.elements,l=h[0],f=h[4],c=h[8],u=h[1],p=h[5],v=h[9],_=h[2],m=h[6],d=h[10];if(Math.abs(f-u)<.01&&Math.abs(c-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(c+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,y=(p+1)/2,T=(d+1)/2,E=(f+u)/4,I=(c+_)/4,N=(v+m)/4;return b>y&&b>T?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=I/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=N/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=I/r,s=N/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-v)*(m-v)+(c-_)*(c-_)+(u-f)*(u-f));return Math.abs(w)<.001&&(w=1),this.x=(m-v)/w,this.y=(c-_)/w,this.z=(u-f)/w,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oa=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Bt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:on,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends oa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ms=class extends Bt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var In=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ws),Pr.subVectors(this.max,Ws),is.subVectors(e.a,Ws),ss.subVectors(e.b,Ws),rs.subVectors(e.c,Ws),hi.subVectors(ss,is),ui.subVectors(rs,ss),Ii.subVectors(is,rs);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ii.z,Ii.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ii.z,0,-Ii.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ii.y,Ii.x,0];return!Ho(t,is,ss,rs,Pr)||(t=[1,0,0,0,1,0,0,0,1],!Ho(t,is,ss,rs,Pr))?!1:(Dr.crossVectors(hi,ui),t=[Dr.x,Dr.y,Dr.z],Ho(t,is,ss,rs,Pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vn=[new W,new W,new W,new W,new W,new W,new W,new W],_n=new W,Ir=new In,is=new W,ss=new W,rs=new W,hi=new W,ui=new W,Ii=new W,Ws=new W,Pr=new W,Dr=new W,Pi=new W;function Ho(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);let o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),h=e.dot(Pi),l=t.dot(Pi),f=n.dot(Pi);if(Math.max(-Math.max(h,l,f),Math.min(h,l,f))>o)return!1}return!0}var nf=new In,Xs=new W,Go=new W,Pn=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Go)),this.expandByPoint(Xs.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hn=new W,Wo=new W,Lr=new W,fi=new W,Xo=new W,Ur=new W,qo=new W,bs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hn.copy(this.origin).addScaledVector(this.direction,t),Hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wo.copy(e).add(t).multiplyScalar(.5),Lr.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Lr),o=fi.dot(this.direction),h=-fi.dot(Lr),l=fi.lengthSq(),f=Math.abs(1-a*a),c,u,p,v;if(f>0)if(c=a*h-o,u=a*o-h,v=r*f,c>=0)if(u>=-v)if(u<=v){let _=1/f;c*=_,u*=_,p=c*(c+a*u+2*o)+u*(a*c+u+2*h)+l}else u=r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*h)+l;else u=-r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*h)+l;else u<=-v?(c=Math.max(0,-(-a*r+o)),u=c>0?-r:Math.min(Math.max(-r,-h),r),p=-c*c+u*(u+2*h)+l):u<=v?(c=0,u=Math.min(Math.max(-r,-h),r),p=u*(u+2*h)+l):(c=Math.max(0,-(a*r+o)),u=c>0?r:Math.min(Math.max(-r,-h),r),p=-c*c+u*(u+2*h)+l);else u=a>0?-r:r,c=Math.max(0,-(a*u+o)),p=-c*c+u*(u+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(Wo).addScaledVector(Lr,u),p}intersectSphere(e,t){Hn.subVectors(e.center,this.origin);let n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,h,l=1/this.direction.x,f=1/this.direction.y,c=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(e.min.z-u.z)*c,h=(e.max.z-u.z)*c):(o=(e.max.z-u.z)*c,h=(e.min.z-u.z)*c),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hn)!==null}intersectTriangle(e,t,n,s,r){Xo.subVectors(t,e),Ur.subVectors(n,e),qo.crossVectors(Xo,Ur);let a=this.direction.dot(qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,e);let h=o*this.direction.dot(Ur.crossVectors(fi,Ur));if(h<0)return null;let l=o*this.direction.dot(Xo.cross(fi));if(l<0||h+l>a)return null;let f=-o*fi.dot(qo);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,a,o,h,l,f,c,u,p,v,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,h,l,f,c,u,p,v,_,m)}set(e,t,n,s,r,a,o,h,l,f,c,u,p,v,_,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=h,d[2]=l,d[6]=f,d[10]=c,d[14]=u,d[3]=p,d[7]=v,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/as.setFromMatrixColumn(e,0).length(),r=1/as.setFromMatrixColumn(e,1).length(),a=1/as.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),f=Math.cos(r),c=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*c,v=o*f,_=o*c;t[0]=h*f,t[4]=-h*c,t[8]=l,t[1]=p+v*l,t[5]=u-_*l,t[9]=-o*h,t[2]=_-u*l,t[6]=v+p*l,t[10]=a*h}else if(e.order==="YXZ"){let u=h*f,p=h*c,v=l*f,_=l*c;t[0]=u+_*o,t[4]=v*o-p,t[8]=a*l,t[1]=a*c,t[5]=a*f,t[9]=-o,t[2]=p*o-v,t[6]=_+u*o,t[10]=a*h}else if(e.order==="ZXY"){let u=h*f,p=h*c,v=l*f,_=l*c;t[0]=u-_*o,t[4]=-a*c,t[8]=v+p*o,t[1]=p+v*o,t[5]=a*f,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let u=a*f,p=a*c,v=o*f,_=o*c;t[0]=h*f,t[4]=v*l-p,t[8]=u*l+_,t[1]=h*c,t[5]=_*l+u,t[9]=p*l-v,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let u=a*h,p=a*l,v=o*h,_=o*l;t[0]=h*f,t[4]=_-u*c,t[8]=v*c+p,t[1]=c,t[5]=a*f,t[9]=-o*f,t[2]=-l*f,t[6]=p*c+v,t[10]=u-_*c}else if(e.order==="XZY"){let u=a*h,p=a*l,v=o*h,_=o*l;t[0]=h*f,t[4]=-c,t[8]=l*f,t[1]=u*c+_,t[5]=a*f,t[9]=p*c-v,t[2]=v*c-p,t[6]=o*f,t[10]=_*c+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,n){let s=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),di.crossVectors(n,sn),di.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),di.crossVectors(n,sn)),di.normalize(),Nr.crossVectors(sn,di),s[0]=di.x,s[4]=Nr.x,s[8]=sn.x,s[1]=di.y,s[5]=Nr.y,s[9]=sn.y,s[2]=di.z,s[6]=Nr.z,s[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],f=n[1],c=n[5],u=n[9],p=n[13],v=n[2],_=n[6],m=n[10],d=n[14],w=n[3],b=n[7],y=n[11],T=n[15],E=s[0],I=s[4],N=s[8],M=s[12],x=s[1],A=s[5],D=s[9],V=s[13],O=s[2],F=s[6],U=s[10],z=s[14],P=s[3],H=s[7],ne=s[11],$=s[15];return r[0]=a*E+o*x+h*O+l*P,r[4]=a*I+o*A+h*F+l*H,r[8]=a*N+o*D+h*U+l*ne,r[12]=a*M+o*V+h*z+l*$,r[1]=f*E+c*x+u*O+p*P,r[5]=f*I+c*A+u*F+p*H,r[9]=f*N+c*D+u*U+p*ne,r[13]=f*M+c*V+u*z+p*$,r[2]=v*E+_*x+m*O+d*P,r[6]=v*I+_*A+m*F+d*H,r[10]=v*N+_*D+m*U+d*ne,r[14]=v*M+_*V+m*z+d*$,r[3]=w*E+b*x+y*O+T*P,r[7]=w*I+b*A+y*F+T*H,r[11]=w*N+b*D+y*U+T*ne,r[15]=w*M+b*V+y*z+T*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],f=e[2],c=e[6],u=e[10],p=e[14],v=e[3],_=e[7],m=e[11],d=e[15];return v*(+r*h*c-s*l*c-r*o*u+n*l*u+s*o*p-n*h*p)+_*(+t*h*p-t*l*u+r*a*u-s*a*p+s*l*f-r*h*f)+m*(+t*l*c-t*o*p-r*a*c+n*a*p+r*o*f-n*l*f)+d*(-s*o*f-t*h*c+t*o*u+s*a*c-n*a*u+n*h*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],f=e[8],c=e[9],u=e[10],p=e[11],v=e[12],_=e[13],m=e[14],d=e[15],w=c*m*l-_*u*l+_*h*p-o*m*p-c*h*d+o*u*d,b=v*u*l-f*m*l-v*h*p+a*m*p+f*h*d-a*u*d,y=f*_*l-v*c*l+v*o*p-a*_*p-f*o*d+a*c*d,T=v*c*h-f*_*h-v*o*u+a*_*u+f*o*m-a*c*m,E=t*w+n*b+s*y+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=w*I,e[1]=(_*u*r-c*m*r-_*s*p+n*m*p+c*s*d-n*u*d)*I,e[2]=(o*m*r-_*h*r+_*s*l-n*m*l-o*s*d+n*h*d)*I,e[3]=(c*h*r-o*u*r-c*s*l+n*u*l+o*s*p-n*h*p)*I,e[4]=b*I,e[5]=(f*m*r-v*u*r+v*s*p-t*m*p-f*s*d+t*u*d)*I,e[6]=(v*h*r-a*m*r-v*s*l+t*m*l+a*s*d-t*h*d)*I,e[7]=(a*u*r-f*h*r+f*s*l-t*u*l-a*s*p+t*h*p)*I,e[8]=y*I,e[9]=(v*c*r-f*_*r-v*n*p+t*_*p+f*n*d-t*c*d)*I,e[10]=(a*_*r-v*o*r+v*n*l-t*_*l-a*n*d+t*o*d)*I,e[11]=(f*o*r-a*c*r-f*n*l+t*c*l+a*n*p-t*o*p)*I,e[12]=T*I,e[13]=(f*_*s-v*c*s+v*n*u-t*_*u-f*n*m+t*c*m)*I,e[14]=(v*o*s-a*_*s-v*n*h+t*_*h+a*n*m-t*o*m)*I,e[15]=(a*c*s-f*o*s+f*n*h-t*c*h-a*n*u+t*o*u)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,f=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,f*o+n,f*h-s*a,0,l*h-s*o,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,f=a+a,c=o+o,u=r*l,p=r*f,v=r*c,_=a*f,m=a*c,d=o*c,w=h*l,b=h*f,y=h*c,T=n.x,E=n.y,I=n.z;return s[0]=(1-(_+d))*T,s[1]=(p+y)*T,s[2]=(v-b)*T,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+d))*E,s[6]=(m+w)*E,s[7]=0,s[8]=(v+b)*I,s[9]=(m-w)*I,s[10]=(1-(u+_))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=as.set(s[0],s[1],s[2]).length(),a=as.set(s[4],s[5],s[6]).length(),o=as.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,f=1/a,c=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=f,yn.elements[5]*=f,yn.elements[6]*=f,yn.elements[8]*=c,yn.elements[9]*=c,yn.elements[10]*=c,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=bn,h=!1){let l=this.elements,f=2*r/(t-e),c=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),v,_;if(h)v=r/(a-r),_=a*r/(a-r);else if(o===bn)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=bn,h=!1){let l=this.elements,f=2/(t-e),c=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),v,_;if(h)v=1/(a-r),_=a/(a-r);else if(o===bn)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=c,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},as=new W,yn=new ut,sf=new W(0,0,0),rf=new W(1,1,1),di=new W,Nr=new W,sn=new W,gc=new ut,vc=new Jn,Dn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],f=s[9],c=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},af=0,xc=new W,os=new Jn,Gn=new ut,Fr=new W,qs=new W,of=new W,lf=new Jn,_c=new W(1,0,0),yc=new W(0,1,0),Mc=new W(0,0,1),bc={type:"added"},cf={type:"removed"},ls={type:"childadded",child:null},Yo={type:"childremoved",child:null},kt=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new Dn,n=new Jn,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new Ge}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Mc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(qs,Fr,this.up):Gn.lookAt(Fr,qs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),os.setFromRotationMatrix(Gn),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),ls.child=e,this.dispatchEvent(ls),ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),Yo.child=e,this.dispatchEvent(Yo),Yo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,f=h.length;l<f;l++){let c=h[l];r(e.shapes,c)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),l=a(e.textures),f=a(e.images),c=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),c.length>0&&(n.shapes=c),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let h=[];for(let l in o){let f=o[l];delete f.metadata,h.push(f)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};kt.DEFAULT_UP=new W(0,1,0);kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=new W,Wn=new W,Zo=new W,Xn=new W,cs=new W,hs=new W,Sc=new W,$o=new W,Jo=new W,Ko=new W,jo=new _t,Qo=new _t,el=new _t,gi=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Mn.subVectors(e,t),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Mn.subVectors(s,t),Wn.subVectors(n,t),Zo.subVectors(e,t);let a=Mn.dot(Mn),o=Mn.dot(Wn),h=Mn.dot(Zo),l=Wn.dot(Wn),f=Wn.dot(Zo),c=a*l-o*o;if(c===0)return r.set(0,0,0),null;let u=1/c,p=(l*h-o*f)*u,v=(a*f-o*h)*u;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,s,r,a,o,h){return this.getBarycoord(e,t,n,s,Xn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Xn.x),h.addScaledVector(a,Xn.y),h.addScaledVector(o,Xn.z),h)}static getInterpolatedAttribute(e,t,n,s,r,a){return jo.setScalar(0),Qo.setScalar(0),el.setScalar(0),jo.fromBufferAttribute(e,t),Qo.fromBufferAttribute(e,n),el.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jo,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(el,r.z),a}static isFrontFacing(e,t,n,s){return Mn.subVectors(n,t),Wn.subVectors(e,t),Mn.cross(Wn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),Mn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,n),hs.subVectors(r,n),$o.subVectors(e,n);let h=cs.dot($o),l=hs.dot($o);if(h<=0&&l<=0)return t.copy(n);Jo.subVectors(e,s);let f=cs.dot(Jo),c=hs.dot(Jo);if(f>=0&&c<=f)return t.copy(s);let u=h*c-f*l;if(u<=0&&h>=0&&f<=0)return a=h/(h-f),t.copy(n).addScaledVector(cs,a);Ko.subVectors(e,r);let p=cs.dot(Ko),v=hs.dot(Ko);if(v>=0&&p<=v)return t.copy(r);let _=p*l-h*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(hs,o);let m=f*v-p*c;if(m<=0&&c-f>=0&&p-v>=0)return Sc.subVectors(r,s),o=(c-f)/(c-f+(p-v)),t.copy(s).addScaledVector(Sc,o);let d=1/(m+_+u);return a=_*d,o=u*d,t.copy(n).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function tl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=ju(e,1),t=je(t,0,1),n=je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=tl(a,r,e+1/3),this.g=tl(a,r,e),this.b=tl(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return et.workingToColorSpace(Ot.copy(this),e),Math.round(je(Ot.r*255,0,255))*65536+Math.round(je(Ot.g*255,0,255))*256+Math.round(je(Ot.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,f=(o+a)/2;if(o===a)h=0,l=0;else{let c=a-o;switch(l=f<=.5?c/(a+o):c/(2-a-o),a){case n:h=(s-r)/c+(s<r?6:0);break;case s:h=(r-n)/c+2;break;case r:h=(n-s)/c+4;break}h/=6}return e.h=h,e.s=l,e.l=f,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=an){et.workingToColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Or);let n=Oo(pi.h,Or.h,t),s=Oo(pi.s,Or.s,t),r=Oo(pi.l,Or.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new Ze;Ze.NAMES=Ah;var hf=0,Kn=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=Sr(),this.name="",this.type="Material",this.blending=Zn,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ta,this.blendDst=na,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ni,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zn&&(n.blending=this.blending),this.side!==Yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ta&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ni&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new W,Br=new Qe,uf=0,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hl,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hl&&(e.usage=this.usage),e}};var nr=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Lt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},ff=0,dn=new ut,nl=new kt,us=new W,rn=new In,Ys=new In,Pt=new W,St=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Al(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ge().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return nl.lookAt(e),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(rn.min,Ys.min),rn.expandByPoint(Pt),Pt.addVectors(rn.max,Ys.max),rn.expandByPoint(Pt)):(rn.expandByPoint(Ys.min),rn.expandByPoint(Ys.max))}rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let l=0,f=o.count;l<f;l++)Pt.fromBufferAttribute(o,l),h&&(us.fromBufferAttribute(e,l),Pt.add(us)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let N=0;N<n.count;N++)o[N]=new W,h[N]=new W;let l=new W,f=new W,c=new W,u=new Qe,p=new Qe,v=new Qe,_=new W,m=new W;function d(N,M,x){l.fromBufferAttribute(n,N),f.fromBufferAttribute(n,M),c.fromBufferAttribute(n,x),u.fromBufferAttribute(r,N),p.fromBufferAttribute(r,M),v.fromBufferAttribute(r,x),f.sub(l),c.sub(l),p.sub(u),v.sub(u);let A=1/(p.x*v.y-v.x*p.y);isFinite(A)&&(_.copy(f).multiplyScalar(v.y).addScaledVector(c,-p.y).multiplyScalar(A),m.copy(c).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(A),o[N].add(_),o[M].add(_),o[x].add(_),h[N].add(m),h[M].add(m),h[x].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let N=0,M=w.length;N<M;++N){let x=w[N],A=x.start,D=x.count;for(let V=A,O=A+D;V<O;V+=3)d(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let b=new W,y=new W,T=new W,E=new W;function I(N){T.fromBufferAttribute(s,N),E.copy(T);let M=o[N];b.copy(M),b.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(E,M);let A=y.dot(h[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,A)}for(let N=0,M=w.length;N<M;++N){let x=w[N],A=x.start,D=x.count;for(let V=A,O=A+D;V<O;V+=3)I(e.getX(V+0)),I(e.getX(V+1)),I(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,h=new W,l=new W,f=new W,c=new W;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),o.fromBufferAttribute(n,v),h.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(f),h.add(f),l.add(f),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),c.subVectors(s,r),f.cross(c),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,h){let l=o.array,f=o.itemSize,c=o.normalized,u=new l.constructor(h.length*f),p=0,v=0;for(let _=0,m=h.length;_<m;_++){o.isInterleavedBufferAttribute?p=h[_]*o.data.stride+o.offset:p=h[_]*f;for(let d=0;d<f;d++)u[v++]=l[p++]}return new nt(u,f,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=e(h,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let f=0,c=l.length;f<c;f++){let u=l[f],p=e(u,n);h.push(p)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],f=[];for(let c=0,u=l.length;c<u;c++){let p=l[c];f.push(p.toJSON(e.data))}f.length>0&&(s[h]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let r=e.morphAttributes;for(let l in r){let f=[],c=r[l];for(let u=0,p=c.length;u<p;u++)f.push(c[u].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,f=a.length;l<f;l++){let c=a[l];this.addGroup(c.start,c.count,c.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wc=new ut,Di=new bs,zr=new Pn,Tc=new W,kr=new W,Vr=new W,Hr=new W,il=new W,Gr=new W,Ec=new W,Wr=new W,mt=class extends kt{constructor(e=new St,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Gr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let f=o[h],c=r[h];f!==0&&(il.fromBufferAttribute(c,e),a?Gr.addScaledVector(il,f):Gr.addScaledVector(il.sub(t),f))}t.add(Gr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Di.copy(e.ray).recast(e.near),!(zr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(zr,Tc)===null||Di.origin.distanceToSquared(Tc)>(e.far-e.near)**2))&&(wc.copy(r).invert(),Di.copy(e.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Di)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,f=r.attributes.uv1,c=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let m=u[v],d=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,T=b;y<T;y+=3){let E=o.getX(y),I=o.getX(y+1),N=o.getX(y+2);s=Xr(this,d,e,n,l,f,c,E,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let w=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);s=Xr(this,a,e,n,l,f,c,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let m=u[v],d=a[m.materialIndex],w=Math.max(m.start,p.start),b=Math.min(h.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,T=b;y<T;y+=3){let E=y,I=y+1,N=y+2;s=Xr(this,d,e,n,l,f,c,E,I,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),_=Math.min(h.count,p.start+p.count);for(let m=v,d=_;m<d;m+=3){let w=m,b=m+1,y=m+2;s=Xr(this,a,e,n,l,f,c,w,b,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function df(i,e,t,n,s,r,a,o){let h;if(e.side===Gt?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,e.side===Yn,o),h===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wr);return l<t.near||l>t.far?null:{distance:l,point:Wr.clone(),object:i}}function Xr(i,e,t,n,s,r,a,o,h,l){i.getVertexPosition(o,kr),i.getVertexPosition(h,Vr),i.getVertexPosition(l,Hr);let f=df(i,e,t,n,kr,Vr,Hr,Ec);if(f){let c=new W;gi.getBarycoord(Ec,kr,Vr,Hr,c),s&&(f.uv=gi.getInterpolatedAttribute(s,o,h,l,c,new Qe)),r&&(f.uv1=gi.getInterpolatedAttribute(r,o,h,l,c,new Qe)),a&&(f.normal=gi.getInterpolatedAttribute(a,o,h,l,c,new W),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:h,c:l,normal:new W,materialIndex:0};gi.getNormal(kr,Vr,Hr,u.normal),f.face=u,f.barycoord=c}return f}var jn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],f=[],c=[],u=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new Lt(l,3)),this.setAttribute("normal",new Lt(f,3)),this.setAttribute("uv",new Lt(c,2));function v(_,m,d,w,b,y,T,E,I,N,M){let x=y/I,A=T/N,D=y/2,V=T/2,O=E/2,F=I+1,U=N+1,z=0,P=0,H=new W;for(let ne=0;ne<U;ne++){let $=ne*A-V;for(let le=0;le<F;le++){let _e=le*x-D;H[_]=_e*w,H[m]=$*b,H[d]=O,l.push(H.x,H.y,H.z),H[_]=0,H[m]=0,H[d]=E>0?1:-1,f.push(H.x,H.y,H.z),c.push(le/I),c.push(1-ne/N),z+=1}}for(let ne=0;ne<N;ne++)for(let $=0;$<I;$++){let le=u+$+F*ne,_e=u+$+F*(ne+1),Q=u+($+1)+F*(ne+1),de=u+($+1)+F*ne;h.push(le,_e,de),h.push(_e,Q,de),P+=6}o.addGroup(p,P,M),p+=P,u+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Vt(i){let e={};for(let t=0;t<i.length;t++){let n=ki(i[t]);for(let s in n)e[s]=n[s]}return e}function pf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Ch={clone:ki,merge:Vt},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ki(e.uniforms),this.uniformsGroups=pf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},sr=class extends kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},mi=new W,Ac=new Qe,Cc=new Qe,Dt=class extends sr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ra*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Ac,Cc),t.subVectors(Cc,Ac)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,t-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fs=-90,ds=1,la=class extends kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dt(fs,ds,e,t);s.layers=this.layers,this.add(s);let r=new Dt(fs,ds,e,t);r.layers=this.layers,this.add(r);let a=new Dt(fs,ds,e,t);a.layers=this.layers,this.add(a);let o=new Dt(fs,ds,e,t);o.layers=this.layers,this.add(o);let h=new Dt(fs,ds,e,t);h.layers=this.layers,this.add(h);let l=new Dt(fs,ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,h]=t;for(let l of t)this.remove(l);if(e===bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,f]=this.children,c=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,h),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(c,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},rr=class extends Bt{constructor(e=[],t=Bi,n,s,r,a,o,h,l,f){super(e,t,n,s,r,a,o,h,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new rr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:ei});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===Un&&(t.minFilter=on),new la(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$t=class extends kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},vf={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),d=this._getHandJoint(l,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let f=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],u=f.position.distanceTo(c.position),p=.02,v=.005;l.inputState.pinching&&u>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vf)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var yi=class extends kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ha=class extends Bt{constructor(e=null,t=1,n=1,s,r,a,o,h,l=Jt,f=Jt,c,u){super(null,a,o,h,l,f,s,r,c,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new ut,Rc=new ut,qr=[],Ic=new In,xf=new ut,Zs=new mt,$s=new Pn,Mi=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),Ic.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Ic)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ps),$s.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union($s)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),e.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ps),Rc.multiplyMatrices(n,ps),Zs.matrixWorld=Rc,Zs.raycast(e,qr);for(let a=0,o=qr.length;a<o;a++){let h=qr[a];h.instanceId=r,h.object=this,t.push(h)}qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(s*this.count),s,this.count,Ha,Sn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*e;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},sl=new W,_f=new W,yf=new Ge,Rn=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sl.subVectors(n,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yf.getNormalMatrix(e),s=this.coplanarPoint(sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Li=new Pn,Mf=new Qe(.5,.5),Yr=new W,ar=class{constructor(e=new Rn,t=new Rn,n=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=bn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],h=r[2],l=r[3],f=r[4],c=r[5],u=r[6],p=r[7],v=r[8],_=r[9],m=r[10],d=r[11],w=r[12],b=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,p-f,d-v,T-w).normalize(),s[1].setComponents(l+a,p+f,d+v,T+w).normalize(),s[2].setComponents(l+o,p+c,d+_,T+b).normalize(),s[3].setComponents(l-o,p-c,d-_,T-b).normalize(),n)s[4].setComponents(h,u,m,y).normalize(),s[5].setComponents(l-h,p-u,d-m,T-y).normalize();else if(s[4].setComponents(l-h,p-u,d-m,T-y).normalize(),t===bn)s[5].setComponents(l+h,p+u,d+m,T+y).normalize();else if(t===Qs)s[5].setComponents(h,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);let t=Mf.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yr.x=s.normal.x>0?e.max.x:e.min.x,Yr.y=s.normal.y>0?e.max.y:e.min.y,Yr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ua=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fa=new W,da=new W,Pc=new ut,Js=new bs,Zr=new Pn,rl=new W,Dc=new W,pa=class extends kt{constructor(e=new St,t=new ua){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fa.fromBufferAttribute(t,s-1),da.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fa.distanceTo(da);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;Pc.copy(s).invert(),Js.copy(e.ray).applyMatrix4(Pc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){let p=Math.max(0,a.start),v=Math.min(f.count,a.start+a.count);for(let _=p,m=v-1;_<m;_+=l){let d=f.getX(_),w=f.getX(_+1),b=$r(this,e,Js,h,d,w,_);b&&t.push(b)}if(this.isLineLoop){let _=f.getX(v-1),m=f.getX(p),d=$r(this,e,Js,h,_,m,v-1);d&&t.push(d)}}else{let p=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let _=p,m=v-1;_<m;_+=l){let d=$r(this,e,Js,h,_,_+1,_);d&&t.push(d)}if(this.isLineLoop){let _=$r(this,e,Js,h,v-1,p,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $r(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(fa.fromBufferAttribute(o,s),da.fromBufferAttribute(o,r),t.distanceSqToSegment(fa,da,rl,Dc)>n)return;rl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:Dc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lc=new W,Uc=new W,or=class extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lc.fromBufferAttribute(t,s),Uc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lc.distanceTo(Uc);e.setAttribute("lineDistance",new Lt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ma=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nc=new ut,ul=new bs,Jr=new Pn,Kr=new W,lr=class extends kt{constructor(e=new St,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Nc.copy(s).invert(),ul.copy(e.ray).applyMatrix4(Nc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,c=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=u,_=p;v<_;v++){let m=l.getX(v);Kr.fromBufferAttribute(c,m),Fc(Kr,m,h,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=u,_=p;v<_;v++)Kr.fromBufferAttribute(c,v),Fc(Kr,v,h,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fc(i,e,t,n,s,r,a){let o=ul.distanceSqToPoint(i);if(o<t){let h=new W;ul.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends Bt{constructor(e,t,n,s,r,a,o,h,l){super(e,t,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},hr=class extends Bt{constructor(e,t,n=Ti,s,r,a,o=Jt,h=Jt,l,f=vs,c=1){if(f!==vs&&f!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:c};super(u,s,r,a,o,h,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ur=class extends Bt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ga=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),f(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let b=new W,y=new W,T=new W;for(let E=0;E<t.length;E+=3)p(t[E+0],b),p(t[E+1],y),p(t[E+2],T),h(b,y,T,w)}function h(w,b,y,T){let E=T+1,I=[];for(let N=0;N<=E;N++){I[N]=[];let M=w.clone().lerp(y,N/E),x=b.clone().lerp(y,N/E),A=E-N;for(let D=0;D<=A;D++)D===0&&N===E?I[N][D]=M:I[N][D]=M.clone().lerp(x,D/A)}for(let N=0;N<E;N++)for(let M=0;M<2*(E-N)-1;M++){let x=Math.floor(M/2);M%2===0?(u(I[N][x+1]),u(I[N+1][x]),u(I[N][x])):(u(I[N][x+1]),u(I[N+1][x+1]),u(I[N+1][x]))}}function l(w){let b=new W;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(w),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function f(){let w=new W;for(let b=0;b<r.length;b+=3){w.x=r[b+0],w.y=r[b+1],w.z=r[b+2];let y=m(w)/2/Math.PI+.5,T=d(w)/Math.PI+.5;a.push(y,1-T)}v(),c()}function c(){for(let w=0;w<a.length;w+=6){let b=a[w+0],y=a[w+2],T=a[w+4],E=Math.max(b,y,T),I=Math.min(b,y,T);E>.9&&I<.1&&(b<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),T<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function p(w,b){let y=w*3;b.x=e[y+0],b.y=e[y+1],b.z=e[y+2]}function v(){let w=new W,b=new W,y=new W,T=new W,E=new Qe,I=new Qe,N=new Qe;for(let M=0,x=0;M<r.length;M+=9,x+=6){w.set(r[M+0],r[M+1],r[M+2]),b.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),E.set(a[x+0],a[x+1]),I.set(a[x+2],a[x+3]),N.set(a[x+4],a[x+5]),T.copy(w).add(b).add(y).divideScalar(3);let A=m(T);_(E,x+0,w,A),_(I,x+2,b,A),_(N,x+4,y,A)}}function _(w,b,y,T){T<0&&w.x===1&&(a[b]=w.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function d(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var fr=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var pn=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(s),l=o+1,f=h+1,c=e/o,u=t/h,p=[],v=[],_=[],m=[];for(let d=0;d<f;d++){let w=d*u-a;for(let b=0;b<l;b++){let y=b*c-r;v.push(y,-w,0),_.push(0,0,1),m.push(b/o),m.push(1-d/h)}}for(let d=0;d<h;d++)for(let w=0;w<o;w++){let b=w+l*d,y=w+l*(d+1),T=w+1+l*(d+1),E=w+1+l*d;p.push(b,y,E),p.push(y,T,E)}this.setIndex(p),this.setAttribute("position",new Lt(v,3)),this.setAttribute("normal",new Lt(_,3)),this.setAttribute("uv",new Lt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},dr=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],h=[],l=[],f=[],c=e,u=(t-e)/s,p=new W,v=new Qe;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=c*Math.cos(d),p.y=c*Math.sin(d),h.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,f.push(v.x,v.y)}c+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let d=0;d<n;d++){let w=d+m,b=w,y=w+n+1,T=w+n+2,E=w+1;o.push(b,y,E),o.push(y,T,E)}}this.setIndex(o),this.setAttribute("position",new Lt(h,3)),this.setAttribute("normal",new Lt(l,3)),this.setAttribute("uv",new Lt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var va=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xa=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_a=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:al,endingEnd:al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=e,o=2*t-n;break;case ll:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case ol:a=e,h=2*n-t;break;case ll:a=1,h=n+s[1]-s[0];break;default:a=e-1,h=t}let l=(n-t)*.5,f=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,f=this._offsetPrev,c=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),_=v*v,m=_*v,d=-u*m+2*u*_-u*v,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*v+1,b=(-1-p)*m+(1.5+p)*_+.5*v,y=p*m-p*_;for(let T=0;T!==o;++T)r[T]=d*a[f+T]+w*a[l+T]+b*a[h+T]+y*a[c+T];return r}},ya=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,f=(n-t)/(s-t),c=1-f;for(let u=0;u!==o;++u)r[u]=a[l+u]*c+a[h+u]*f;return r}},Ma=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _a(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case sa:t=this.InterpolantFactoryMethodLinear;break;case Qr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return sa;case this.InterpolantFactoryMethodSmooth:return Qr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(s!==void 0&&bf(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qr,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=e[o],f=e[o+1];if(l!==f&&(o!==1||l!==e[0]))if(s)h=!0;else{let c=o*n,u=c-n,p=c+n;for(let v=0;v!==n;++v){let _=t[c+v];if(_!==t[u+v]||_!==t[p+v]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let c=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[c+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)t[h+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ln.prototype.ValueTypeName="";ln.prototype.TimeBufferType=Float32Array;ln.prototype.ValueBufferType=Float32Array;ln.prototype.DefaultInterpolation=sa;var bi=class extends ln{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ks;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};ba.prototype.ValueTypeName="color";var Sa=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Sa.prototype.ValueTypeName="number";var wa=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(s-t),l=e*o;for(let f=l+o;l!==f;l+=4)Jn.slerpFlat(r,0,a,l-o,a,l,h);return r}},pr=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends ln{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=Ks;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends ln{constructor(e,t,n,s){super(e,t,n,s)}};Ta.prototype.ValueTypeName="vector";var ea={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ea=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,c){return l.push(f,c),this},this.removeHandler=function(f){let c=l.indexOf(f);return c!==-1&&l.splice(c,2),this},this.getHandler=function(f){for(let c=0,u=l.length;c<u;c+=2){let p=l[c],v=l[c+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Rh=new Ea,ws=class{constructor(e){this.manager=e!==void 0?e:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ws.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms=new WeakMap,Aa=class extends ws{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ea.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let c=ms.get(a);c===void 0&&(c=[],ms.set(a,c)),c.push({onLoad:t,onError:s})}return a}let o=xs("img");function h(){f(),t&&t(this);let c=ms.get(this)||[];for(let u=0;u<c.length;u++){let p=c[u];p.onLoad&&p.onLoad(this)}ms.delete(this),r.manager.itemEnd(e)}function l(c){f(),s&&s(c),ea.remove(`image:${e}`);let u=ms.get(this)||[];for(let p=0;p<u.length;p++){let v=u[p];v.onError&&v.onError(c)}ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function f(){o.removeEventListener("load",h,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",h,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ea.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var mr=class extends ws{constructor(e){super(e)}load(e,t,n,s){let r=new Bt,a=new Aa(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var wi=class extends sr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,h=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=f*this.view.offsetY,h=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ca=class extends Dt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Rl="\\[\\]\\.:\\/",Sf=new RegExp("["+Rl+"]","g"),Il="[^"+Rl+"]",wf="[^"+Rl.replace("\\.","")+"]",Tf=/((?:WC+[\/:])*)/.source.replace("WC",Il),Ef=/(WCOD+)?/.source.replace("WCOD",wf),Af=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Rf=new RegExp("^"+Tf+Ef+Af+Cf+"$"),If=["material","materials","bones","map"],fl=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sf,"")}static parseTrackName(e){let t=Rf.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);If.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=fl;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);function Pl(i,e,t,n){let s=Pf(n);switch(t){case Sl:return i*e;case Ha:return i*e/s.components*s.byteLength;case Ga:return i*e/s.components*s.byteLength;case xr:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case wl:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case Xa:return i*e*4/s.components*s.byteLength;case _r:case yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mr:case br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case $a:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case uo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vo:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case _o:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pf(i){switch(i){case Nn:case _l:return{byteLength:1,components:1};case Ts:case yl:case Es:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case Ti:case za:case Sn:return{byteLength:4,components:1};case Ml:case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Qh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Lf(i){let e=new WeakMap;function t(o,h){let l=o.array,f=o.usage,c=l.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,l,f),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:c}}function n(o,h,l){let f=h.array,c=h.updateRanges;if(i.bindBuffer(l,o),c.length===0)i.bufferSubData(l,0,f);else{c.sort((p,v)=>p.start-v.start);let u=0;for(let p=1;p<c.length;p++){let v=c[u],_=c[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,c[u]=_)}c.length=u+1;for(let p=0,v=c.length;p<v;p++){let _=c[p];i.bufferSubData(l,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=e.get(o);h&&(i.deleteBuffer(h.buffer),e.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nf=`#ifdef USE_ALPHAHASH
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
#endif`,Ff=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,id=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,sd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,rd=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ad=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,od=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ld=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",ud=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_d=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Md=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Td=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ed=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Dd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ld=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ud=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gd=`#if defined( USE_POINTS_UV )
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
#endif`,Wd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$d=`#ifdef USE_MORPHTARGETS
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
#endif`,Jd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,np=`#ifdef USE_NORMALMAP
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
#endif`,ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,xp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,_p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ap=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Up=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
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
}`,kp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Hp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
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
}`,qp=`uniform vec3 diffuse;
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
}`,Yp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Kp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Qp=`#define NORMAL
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
}`,em=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tm=`#define PHONG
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
}`,nm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,im=`#define STANDARD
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
}`,sm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,rm=`#define TOON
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
}`,am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,om=`uniform float size;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,um=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:Uf,alphahash_pars_fragment:Nf,alphamap_fragment:Ff,alphamap_pars_fragment:Of,alphatest_fragment:Bf,alphatest_pars_fragment:zf,aomap_fragment:kf,aomap_pars_fragment:Vf,batching_pars_vertex:Hf,batching_vertex:Gf,begin_vertex:Wf,beginnormal_vertex:Xf,bsdfs:qf,iridescence_fragment:Yf,bumpmap_pars_fragment:Zf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:Kf,clipping_planes_vertex:jf,color_fragment:Qf,color_pars_fragment:ed,color_pars_vertex:td,color_vertex:nd,common:id,cube_uv_reflection_fragment:sd,defaultnormal_vertex:rd,displacementmap_pars_vertex:ad,displacementmap_vertex:od,emissivemap_fragment:ld,emissivemap_pars_fragment:cd,colorspace_fragment:hd,colorspace_pars_fragment:ud,envmap_fragment:fd,envmap_common_pars_fragment:dd,envmap_pars_fragment:pd,envmap_pars_vertex:md,envmap_physical_pars_fragment:Ed,envmap_vertex:gd,fog_vertex:vd,fog_pars_vertex:xd,fog_fragment:_d,fog_pars_fragment:yd,gradientmap_pars_fragment:Md,lightmap_pars_fragment:bd,lights_lambert_fragment:Sd,lights_lambert_pars_fragment:wd,lights_pars_begin:Td,lights_toon_fragment:Ad,lights_toon_pars_fragment:Cd,lights_phong_fragment:Rd,lights_phong_pars_fragment:Id,lights_physical_fragment:Pd,lights_physical_pars_fragment:Dd,lights_fragment_begin:Ld,lights_fragment_maps:Ud,lights_fragment_end:Nd,logdepthbuf_fragment:Fd,logdepthbuf_pars_fragment:Od,logdepthbuf_pars_vertex:Bd,logdepthbuf_vertex:zd,map_fragment:kd,map_pars_fragment:Vd,map_particle_fragment:Hd,map_particle_pars_fragment:Gd,metalnessmap_fragment:Wd,metalnessmap_pars_fragment:Xd,morphinstance_vertex:qd,morphcolor_vertex:Yd,morphnormal_vertex:Zd,morphtarget_pars_vertex:$d,morphtarget_vertex:Jd,normal_fragment_begin:Kd,normal_fragment_maps:jd,normal_pars_fragment:Qd,normal_pars_vertex:ep,normal_vertex:tp,normalmap_pars_fragment:np,clearcoat_normal_fragment_begin:ip,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:ap,opaque_fragment:op,packing:lp,premultiplied_alpha_fragment:cp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:fp,roughnessmap_fragment:dp,roughnessmap_pars_fragment:pp,shadowmap_pars_fragment:mp,shadowmap_pars_vertex:gp,shadowmap_vertex:vp,shadowmask_pars_fragment:xp,skinbase_vertex:_p,skinning_pars_vertex:yp,skinning_vertex:Mp,skinnormal_vertex:bp,specularmap_fragment:Sp,specularmap_pars_fragment:wp,tonemapping_fragment:Tp,tonemapping_pars_fragment:Ep,transmission_fragment:Ap,transmission_pars_fragment:Cp,uv_pars_fragment:Rp,uv_pars_vertex:Ip,uv_vertex:Pp,worldpos_vertex:Dp,background_vert:Lp,background_frag:Up,backgroundCube_vert:Np,backgroundCube_frag:Fp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:kp,distanceRGBA_vert:Vp,distanceRGBA_frag:Hp,equirect_vert:Gp,equirect_frag:Wp,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:Zp,meshlambert_vert:$p,meshlambert_frag:Jp,meshmatcap_vert:Kp,meshmatcap_frag:jp,meshnormal_vert:Qp,meshnormal_frag:em,meshphong_vert:tm,meshphong_frag:nm,meshphysical_vert:im,meshphysical_frag:sm,meshtoon_vert:rm,meshtoon_frag:am,points_vert:om,points_frag:lm,shadow_vert:cm,shadow_frag:hm,sprite_vert:um,sprite_frag:fm},Te={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Fn={basic:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Vt([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Vt([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Vt([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ze(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Vt([Te.points,Te.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Vt([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Vt([Te.common,Te.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Vt([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Vt([Te.sprite,Te.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Vt([Te.common,Te.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Vt([Te.lights,Te.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Fn.physical={uniforms:Vt([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Mo={r:0,b:0,g:0},Vi=new Dn,dm=new ut;function pm(i,e,t,n,s,r,a){let o=new Ze(0),h=r===!0?0:1,l,f,c=null,u=0,p=null;function v(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?t:e).get(y)),y}function _(b){let y=!1,T=v(b);T===null?d(o,h):T&&T.isColor&&(d(T,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,y){let T=v(y);T&&(T.isCubeTexture||T.mapping===gr)?(f===void 0&&(f=new mt(new jn(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ki(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,I,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Vi.copy(y.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),f.material.uniforms.envMap.value=T,f.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(Vi)),f.material.toneMapped=et.getTransfer(T.colorSpace)!==ct,(c!==T||u!==T.version||p!==i.toneMapping)&&(f.material.needsUpdate=!0,c=T,u=T.version,p=i.toneMapping),f.layers.enableAll(),b.unshift(f,f.geometry,f.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new mt(new pn(2,2),new yt({name:"BackgroundMaterial",uniforms:ki(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=et.getTransfer(T.colorSpace)!==ct,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(c!==T||u!==T.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,c=T,u=T.version,p=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function d(b,y){b.getRGB(Mo,Cl(i)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,a)}function w(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,y=1){o.set(b),h=y,d(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(b){h=b,d(o,h)},render:_,addToRenderList:m,dispose:w}}function mm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,A,D,V,O){let F=!1,U=c(V,D,A);r!==U&&(r=U,l(r.object)),F=p(x,V,D,O),F&&v(x,V,D,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(x,A,D,V),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function h(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function f(x){return i.deleteVertexArray(x)}function c(x,A,D){let V=D.wireframe===!0,O=n[x.id];O===void 0&&(O={},n[x.id]=O);let F=O[A.id];F===void 0&&(F={},O[A.id]=F);let U=F[V];return U===void 0&&(U=u(h()),F[V]=U),U}function u(x){let A=[],D=[],V=[];for(let O=0;O<t;O++)A[O]=0,D[O]=0,V[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:D,attributeDivisors:V,object:x,attributes:{},index:null}}function p(x,A,D,V){let O=r.attributes,F=A.attributes,U=0,z=D.getAttributes();for(let P in z)if(z[P].location>=0){let ne=O[P],$=F[P];if($===void 0&&(P==="instanceMatrix"&&x.instanceMatrix&&($=x.instanceMatrix),P==="instanceColor"&&x.instanceColor&&($=x.instanceColor)),ne===void 0||ne.attribute!==$||$&&ne.data!==$.data)return!0;U++}return r.attributesNum!==U||r.index!==V}function v(x,A,D,V){let O={},F=A.attributes,U=0,z=D.getAttributes();for(let P in z)if(z[P].location>=0){let ne=F[P];ne===void 0&&(P==="instanceMatrix"&&x.instanceMatrix&&(ne=x.instanceMatrix),P==="instanceColor"&&x.instanceColor&&(ne=x.instanceColor));let $={};$.attribute=ne,ne&&ne.data&&($.data=ne.data),O[P]=$,U++}r.attributes=O,r.attributesNum=U,r.index=V}function _(){let x=r.newAttributes;for(let A=0,D=x.length;A<D;A++)x[A]=0}function m(x){d(x,0)}function d(x,A){let D=r.newAttributes,V=r.enabledAttributes,O=r.attributeDivisors;D[x]=1,V[x]===0&&(i.enableVertexAttribArray(x),V[x]=1),O[x]!==A&&(i.vertexAttribDivisor(x,A),O[x]=A)}function w(){let x=r.newAttributes,A=r.enabledAttributes;for(let D=0,V=A.length;D<V;D++)A[D]!==x[D]&&(i.disableVertexAttribArray(D),A[D]=0)}function b(x,A,D,V,O,F,U){U===!0?i.vertexAttribIPointer(x,A,D,O,F):i.vertexAttribPointer(x,A,D,V,O,F)}function y(x,A,D,V){_();let O=V.attributes,F=D.getAttributes(),U=A.defaultAttributeValues;for(let z in F){let P=F[z];if(P.location>=0){let H=O[z];if(H===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(H=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(H=x.instanceColor)),H!==void 0){let ne=H.normalized,$=H.itemSize,le=e.get(H);if(le===void 0)continue;let _e=le.buffer,Q=le.type,de=le.bytesPerElement,Z=Q===i.INT||Q===i.UNSIGNED_INT||H.gpuType===za;if(H.isInterleavedBufferAttribute){let Y=H.data,ue=Y.stride,Se=H.offset;if(Y.isInstancedInterleavedBuffer){for(let he=0;he<P.locationSize;he++)d(P.location+he,Y.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let he=0;he<P.locationSize;he++)m(P.location+he);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let he=0;he<P.locationSize;he++)b(P.location+he,$/P.locationSize,Q,ne,ue*de,(Se+$/P.locationSize*he)*de,Z)}else{if(H.isInstancedBufferAttribute){for(let Y=0;Y<P.locationSize;Y++)d(P.location+Y,H.meshPerAttribute);x.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Y=0;Y<P.locationSize;Y++)m(P.location+Y);i.bindBuffer(i.ARRAY_BUFFER,_e);for(let Y=0;Y<P.locationSize;Y++)b(P.location+Y,$/P.locationSize,Q,ne,$*de,$/P.locationSize*Y*de,Z)}}else if(U!==void 0){let ne=U[z];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(P.location,ne);break;case 3:i.vertexAttrib3fv(P.location,ne);break;case 4:i.vertexAttrib4fv(P.location,ne);break;default:i.vertexAttrib1fv(P.location,ne)}}}}w()}function T(){N();for(let x in n){let A=n[x];for(let D in A){let V=A[D];for(let O in V)f(V[O].object),delete V[O];delete A[D]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let A=n[x.id];for(let D in A){let V=A[D];for(let O in V)f(V[O].object),delete V[O];delete A[D]}delete n[x.id]}function I(x){for(let A in n){let D=n[A];if(D[x.id]===void 0)continue;let V=D[x.id];for(let O in V)f(V[O].object),delete V[O];delete D[x.id]}}function N(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function gm(i,e,t){let n;function s(l){n=l}function r(l,f){i.drawArrays(n,l,f),t.update(f,n,1)}function a(l,f,c){c!==0&&(i.drawArraysInstanced(n,l,f,c),t.update(f,n,c))}function o(l,f,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,c);let p=0;for(let v=0;v<c;v++)p+=f[v];t.update(p,n,1)}function h(l,f,c,u){if(c===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)a(l[v],f[v],u[v]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,c);let v=0;for(let _=0;_<c;_++)v+=f[_]*u[_];t.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function vm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==mn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let N=I===Es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Nn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Sn&&!N)}function h(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=h(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let c=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=v>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:c,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:w,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:T,maxSamples:E}}function xm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Rn,o=new Ge,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let p=c.length!==0||u||n!==0||s;return s=u,n=c.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){t=f(c,u,0)},this.setState=function(c,u,p){let v=c.clippingPlanes,_=c.clipIntersection,m=c.clipShadows,d=i.get(c);if(!s||v===null||v.length===0||r&&!m)r?f(null):l();else{let w=r?0:n,b=w*4,y=d.clippingState||null;h.value=y,y=f(v,u,b,p);for(let T=0;T!==b;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(c,u,p,v){let _=c!==null?c.length:0,m=null;if(_!==0){if(m=h.value,v!==!0||m===null){let d=p+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,y=p;b!==_;++b,y+=4)a.copy(c[b]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}h.value=m,h.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function _m(i){let e=new WeakMap;function t(a,o){return o===Fa?a.mapping=Bi:o===Oa&&(a.mapping=zi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fa||o===Oa)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new ca(h.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Is=4,Ih=[.125,.215,.35,.446,.526,.582],Wi=20,Dl=new wi,Ph=new Ze,Ll=null,Ul=0,Nl=0,Fl=!1,Gi=(1+Math.sqrt(5))/2,Rs=1/Gi,Dh=[new W(-Gi,Rs,0),new W(Gi,Rs,0),new W(-Rs,0,Gi),new W(Rs,0,Gi),new W(0,Gi,-Rs),new W(0,Gi,Rs),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ym=new W,wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ym}=r;Ll=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,n,s,h,o),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ll,Ul,Nl),this._renderer.xr.enabled=Fl,e.scissorTest=!1,bo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bi||e.mapping===zi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ll=this._renderer.getRenderTarget(),Ul=this._renderer.getActiveCubeFace(),Nl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Es,format:mn,colorSpace:Fi,depthBuffer:!1},s=Lh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mm(r)),this._blurMaterial=bm(r,e,t)}return s}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Dl)}_sceneToCubeUV(e,t,n,s,r){let h=new Dt(90,1,t,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,p=c.toneMapping;c.getClearColor(Ph),c.toneMapping=ni,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));let _=new Kt({name:"PMREM.Background",side:Gt,depthWrite:!1,depthTest:!1}),m=new mt(new jn,_),d=!1,w=e.background;w?w.isColor&&(_.color.copy(w),e.background=null,d=!0):(_.color.copy(Ph),d=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x+f[b],r.y,r.z)):y===1?(h.up.set(0,0,l[b]),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y+f[b],r.z)):(h.up.set(0,l[b],0),h.position.set(r.x,r.y,r.z),h.lookAt(r.x,r.y,r.z+f[b]));let T=this._cubeSize;bo(s,y*T,b>2?T:0,T,T),c.setRenderTarget(s),d&&c.render(m,h),c.render(e,h)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=p,c.autoClear=u,e.background=w}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Bi||e.mapping===zi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Uh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let h=this._cubeSize;bo(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,Dl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dh[(s-r-1)%Dh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,c=new mt(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Wi-1),_=r/v,m=isFinite(r)?1+Math.floor(f*_):Wi;m>Wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Wi}`);let d=[],w=0;for(let I=0;I<Wi;++I){let N=I/_,M=Math.exp(-N*N/2);d.push(M),I===0?w+=M:I<m&&(w+=2*M)}for(let I=0;I<d.length;I++)d[I]=d[I]/w;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:b}=this;u.dTheta.value=v,u.mipInt.value=b-n;let y=this._sizeLods[s],T=3*y*(s>b-Is?s-b+Is:0),E=4*(this._cubeSize-y);bo(t,T,E,3*y,2*y),h.setRenderTarget(t),h.render(c,Dl)}};function Mm(i){let e=[],t=[],n=[],s=i,r=i-Is+1+Ih.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let h=1/o;a>i-Is?h=Ih[a-i+Is-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),f=-l,c=1+l,u=[f,f,c,f,c,c,f,f,c,c,f,c],p=6,v=6,_=3,m=2,d=1,w=new Float32Array(_*v*p),b=new Float32Array(m*v*p),y=new Float32Array(d*v*p);for(let E=0;E<p;E++){let I=E%3*2/3-1,N=E>2?0:-1,M=[I,N,0,I+2/3,N,0,I+2/3,N+1,0,I,N,0,I+2/3,N+1,0,I,N+1,0];w.set(M,_*v*E),b.set(u,m*v*E);let x=[E,E,E,E,E,E];y.set(x,d*v*E)}let T=new St;T.setAttribute("position",new nt(w,_)),T.setAttribute("uv",new nt(b,m)),T.setAttribute("faceIndex",new nt(y,d)),e.push(T),s>Is&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Lh(i,e,t){let n=new zt(i,e,t);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function bm(i,e,t){let n=new Float32Array(Wi),s=new W(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Wi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Uh(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Nh(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function ql(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Sm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===Fa||h===Oa,f=h===Bi||h===zi;if(l||f){let c=e.get(o),u=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new wo(i)),c=l?t.fromEquirectangular(o,c):t.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),c.texture;if(c!==void 0)return c.texture;{let p=o.image;return l&&p&&p.height>0||f&&p&&s(p)?(t===null&&(t=new wo(i)),c=l?t.fromEquirectangular(o):t.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,e.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function s(o){let h=0,l=6;for(let f=0;f<l;f++)o[f]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function wm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,e,t,n){let s={},r=new WeakMap;function a(c){let u=c.target;u.index!==null&&e.remove(u.index);for(let v in u.attributes)e.remove(u.attributes[v]);u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(c,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function h(c){let u=c.attributes;for(let p in u)e.update(u[p],i.ARRAY_BUFFER)}function l(c){let u=[],p=c.index,v=c.attributes.position,_=0;if(p!==null){let w=p.array;_=p.version;for(let b=0,y=w.length;b<y;b+=3){let T=w[b+0],E=w[b+1],I=w[b+2];u.push(T,E,E,I,I,T)}}else if(v!==void 0){let w=v.array;_=v.version;for(let b=0,y=w.length/3-1;b<y;b+=3){let T=b+0,E=b+1,I=b+2;u.push(T,E,E,I,I,T)}}else return;let m=new(Al(u)?ir:nr)(u,1);m.version=_;let d=r.get(c);d&&e.remove(d),r.set(c,m)}function f(c){let u=r.get(c);if(u){let p=c.index;p!==null&&u.version<p.version&&l(c)}else l(c);return r.get(c)}return{get:o,update:h,getWireframeAttribute:f}}function Em(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function h(u,p){i.drawElements(n,p,r,u*a),t.update(p,n,1)}function l(u,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,u*a,v),t.update(p,n,v))}function f(u,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,v);let m=0;for(let d=0;d<v;d++)m+=p[d];t.update(m,n,1)}function c(u,p,v,_){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<u.length;d++)l(u[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,v);let d=0;for(let w=0;w<v;w++)d+=p[w]*_[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=c}function Am(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,h){let l=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==c){let M=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],b=0;p===!0&&(b=1),v===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*c),I=new er(E,y,T,c);I.type=Sn,I.needsUpdate=!0;let N=b*4;for(let x=0;x<c;x++){let A=m[x],D=d[x],V=w[x],O=y*T*4*x;for(let F=0;F<A.count;F++){let U=F*N;p===!0&&(s.fromBufferAttribute(A,F),E[O+U+0]=s.x,E[O+U+1]=s.y,E[O+U+2]=s.z,E[O+U+3]=0),v===!0&&(s.fromBufferAttribute(D,F),E[O+U+4]=s.x,E[O+U+5]=s.y,E[O+U+6]=s.z,E[O+U+7]=0),_===!0&&(s.fromBufferAttribute(V,F),E[O+U+8]=s.x,E[O+U+9]=s.y,E[O+U+10]=s.z,E[O+U+11]=V.itemSize===4?s.w:1)}}u={count:c,texture:I,size:new Qe(y,T)},n.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let v=o.morphTargetsRelative?1:1-p;h.getUniforms().setValue(i,"morphTargetBaseInfluence",v),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Rm(i,e,t,n){let s=new WeakMap;function r(h){let l=n.render.frame,f=h.geometry,c=e.get(h,f);if(s.get(c)!==l&&(e.update(c),s.set(c,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==l&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let u=h.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return c}function a(){s=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var eu=new Bt,Fh=new hr(1,1),tu=new er,nu=new Ms,iu=new rr,Oh=[],Bh=[],zh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function Ds(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Eo(i,e){let t=Bh[e];t===void 0&&(t=new Int32Array(e),Bh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Im(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),It(t,n)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),It(t,n)}}function Fm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Rt(t,n))return;zh.set(n),i.uniformMatrix4fv(this.addr,!1,zh),It(t,n)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Bm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Xm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fh.compareFunction=Tl,r=Fh):r=eu,t.setTexture2D(e||r,s)}function qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nu,s)}function Ym(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||iu,s)}function Zm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tu,s)}function $m(i){switch(i){case 5126:return Im;case 35664:return Pm;case 35665:return Dm;case 35666:return Lm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Vm;case 36294:return Hm;case 36295:return Gm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return Zm}}function Jm(i,e){i.uniform1fv(this.addr,e)}function Km(i,e){let t=Ds(e,this.size,2);i.uniform2fv(this.addr,t)}function jm(i,e){let t=Ds(e,this.size,3);i.uniform3fv(this.addr,t)}function Qm(i,e){let t=Ds(e,this.size,4);i.uniform4fv(this.addr,t)}function e0(i,e){let t=Ds(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t0(i,e){let t=Ds(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n0(i,e){let t=Ds(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i0(i,e){i.uniform1iv(this.addr,e)}function s0(i,e){i.uniform2iv(this.addr,e)}function r0(i,e){i.uniform3iv(this.addr,e)}function a0(i,e){i.uniform4iv(this.addr,e)}function o0(i,e){i.uniform1uiv(this.addr,e)}function l0(i,e){i.uniform2uiv(this.addr,e)}function c0(i,e){i.uniform3uiv(this.addr,e)}function h0(i,e){i.uniform4uiv(this.addr,e)}function u0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||eu,r[a])}function f0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nu,r[a])}function d0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||iu,r[a])}function p0(i,e,t){let n=this.cache,s=e.length,r=Eo(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),It(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tu,r[a])}function m0(i){switch(i){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return e0;case 35675:return t0;case 35676:return n0;case 5124:case 35670:return i0;case 35667:case 35671:return s0;case 35668:case 35672:return r0;case 35669:case 35673:return a0;case 5125:return o0;case 36294:return l0;case 36295:return c0;case 36296:return h0;case 35678:case 36198:case 36298:case 36306:case 35682:return u0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return d0;case 36289:case 36303:case 36311:case 36292:return p0}}var Bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$m(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m0(t.type)}},kl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function g0(i,e,t){let n=i.name,s=n.length;for(Ol.lastIndex=0;;){let r=Ol.exec(n),a=Ol.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){Hh(t,l===void 0?new Bl(o,i,e):new zl(o,i,e));break}else{let c=t.map[o];c===void 0&&(c=new kl(o),Hh(t,c)),t=c}}}var Ps=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);g0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Gh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var v0=37297,x0=0;function _0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Wh=new Ge;function y0(i){et._getMatrix(Wh,et.workingColorSpace,i);let e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+_0(i.getShaderSource(e),o)}else return r}function M0(i,e){let t=y0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function b0(i,e){let t;switch(e){case ah:t="Linear";break;case oh:t="Reinhard";break;case lh:t="Cineon";break;case ch:t="ACESFilmic";break;case uh:t="AgX";break;case fh:t="Neutral";break;case hh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var So=new W;function S0(){et.getLuminanceCoefficients(So);let i=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function T0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function wr(i){return i!==""}function qh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Yh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vl(i){return i.replace(A0,R0)}var C0=new Map;function R0(i,e){let t=qe[e];if(t===void 0){let n=C0.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vl(t)}var I0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zh(i){return i.replace(I0,P0)}function P0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $h(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function D0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function L0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Bi:case zi:e="ENVMAP_TYPE_CUBE";break;case gr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function U0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zi&&(e="ENVMAP_MODE_REFRACTION"),e}function N0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vl:e="ENVMAP_BLENDING_MULTIPLY";break;case sh:e="ENVMAP_BLENDING_MIX";break;case rh:e="ENVMAP_BLENDING_ADD";break}return e}function F0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function O0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=D0(t),l=L0(t),f=U0(t),c=N0(t),u=F0(t),p=w0(t),v=T0(r),_=s.createProgram(),m,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wr).join(`
`),d.length>0&&(d+=`
`)):(m=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),d=[$h(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+c:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?qe.tonemapping_pars_fragment:"",t.toneMapping!==ni?b0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,M0("linearToOutputTexel",t.outputColorSpace),S0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=Vl(a),a=qh(a,t),a=Yh(a,t),o=Vl(o),o=qh(o,t),o=Yh(o,t),a=Zh(a),o=Zh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===El?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===El?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=w+m+a,y=w+d+o,T=Gh(s,s.VERTEX_SHADER,b),E=Gh(s,s.FRAGMENT_SHADER,y);s.attachShader(_,T),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(A){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",O=s.getShaderInfoLog(E)||"",F=D.trim(),U=V.trim(),z=O.trim(),P=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,E);else{let ne=Xh(s,T,"vertex"),$=Xh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+F+`
`+ne+`
`+$)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(U===""||z==="")&&(H=!1);H&&(A.diagnostics={runnable:P,programLog:F,vertexShader:{log:U,prefix:m},fragmentShader:{log:z,prefix:d}})}s.deleteShader(T),s.deleteShader(E),N=new Ps(s,_),M=E0(s,_)}let N;this.getUniforms=function(){return N===void 0&&I(this),N};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,v0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=E,this}var B0=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gl(e),t.set(e,n)),n}},Gl=class{constructor(e){this.id=B0++,this.code=e,this.usedTimes=0}};function z0(i,e,t,n,s,r,a){let o=new tr,h=new Hl,l=new Set,f=[],c=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,x,A,D,V){let O=D.fog,F=V.geometry,U=M.isMeshStandardMaterial?D.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||U),P=z&&z.mapping===gr?z.image.height:null,H=v[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=ne!==void 0?ne.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let _e,Q,de,Z;if(H){let Ye=Fn[H];_e=Ye.vertexShader,Q=Ye.fragmentShader}else _e=M.vertexShader,Q=M.fragmentShader,h.update(M),de=h.getVertexShaderID(M),Z=h.getFragmentShaderID(M);let Y=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Se=V.isInstancedMesh===!0,he=V.isBatchedMesh===!0,De=!!M.map,we=!!M.matcap,R=!!z,Xe=!!M.aoMap,Ce=!!M.lightMap,Ie=!!M.bumpMap,Ee=!!M.normalMap,Ke=!!M.displacementMap,Re=!!M.emissiveMap,ke=!!M.metalnessMap,lt=!!M.roughnessMap,st=M.anisotropy>0,C=M.clearcoat>0,g=M.dispersion>0,L=M.iridescence>0,k=M.sheen>0,J=M.transmission>0,q=st&&!!M.anisotropyMap,Me=C&&!!M.clearcoatMap,oe=C&&!!M.clearcoatNormalMap,be=C&&!!M.clearcoatRoughnessMap,ie=L&&!!M.iridescenceMap,ee=L&&!!M.iridescenceThicknessMap,te=k&&!!M.sheenColorMap,ve=k&&!!M.sheenRoughnessMap,ge=!!M.specularMap,fe=!!M.specularColorMap,Ne=!!M.specularIntensityMap,B=J&&!!M.transmissionMap,ce=J&&!!M.thicknessMap,me=!!M.gradientMap,ae=!!M.alphaMap,se=M.alphaTest>0,re=!!M.alphaHash,ye=!!M.extensions,Ue=ni;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ue=i.toneMapping);let $e={shaderID:H,shaderType:M.type,shaderName:M.name,vertexShader:_e,fragmentShader:Q,defines:M.defines,customVertexShaderID:de,customFragmentShaderID:Z,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:he,batchingColor:he&&V._colorsTexture!==null,instancing:Se,instancingColor:Se&&V.instanceColor!==null,instancingMorph:Se&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Fi,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:we,envMap:R,envMapMode:R&&z.mapping,envMapCubeUVHeight:P,aoMap:Xe,lightMap:Ce,bumpMap:Ie,normalMap:Ee,displacementMap:u&&Ke,emissiveMap:Re,normalMapObjectSpace:Ee&&M.normalMapType===vh,normalMapTangentSpace:Ee&&M.normalMapType===gh,metalnessMap:ke,roughnessMap:lt,anisotropy:st,anisotropyMap:q,clearcoat:C,clearcoatMap:Me,clearcoatNormalMap:oe,clearcoatRoughnessMap:be,dispersion:g,iridescence:L,iridescenceMap:ie,iridescenceThicknessMap:ee,sheen:k,sheenColorMap:te,sheenRoughnessMap:ve,specularMap:ge,specularColorMap:fe,specularIntensityMap:Ne,transmission:J,transmissionMap:B,thicknessMap:ce,gradientMap:me,opaque:M.transparent===!1&&M.blending===Zn&&M.alphaToCoverage===!1,alphaMap:ae,alphaTest:se,alphaHash:re,combine:M.combine,mapUv:De&&_(M.map.channel),aoMapUv:Xe&&_(M.aoMap.channel),lightMapUv:Ce&&_(M.lightMap.channel),bumpMapUv:Ie&&_(M.bumpMap.channel),normalMapUv:Ee&&_(M.normalMap.channel),displacementMapUv:Ke&&_(M.displacementMap.channel),emissiveMapUv:Re&&_(M.emissiveMap.channel),metalnessMapUv:ke&&_(M.metalnessMap.channel),roughnessMapUv:lt&&_(M.roughnessMap.channel),anisotropyMapUv:q&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:oe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ie&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:te&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:ve&&_(M.sheenRoughnessMap.channel),specularMapUv:ge&&_(M.specularMap.channel),specularColorMapUv:fe&&_(M.specularColorMap.channel),specularIntensityMapUv:Ne&&_(M.specularIntensityMap.channel),transmissionMapUv:B&&_(M.transmissionMap.channel),thicknessMapUv:ce&&_(M.thicknessMap.channel),alphaMapUv:ae&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||st),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!F.attributes.uv&&(De||ae),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ue,skinning:V.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:le,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ue,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:Re&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Nt,flipSided:M.side===Gt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ye&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&M.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function d(M){let x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(let A in M.defines)x.push(A),x.push(M.defines[A]);return M.isRawShaderMaterial===!1&&(w(x,M),b(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function w(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function b(M,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let x=v[M.type],A;if(x){let D=Fn[x];A=Ch.clone(D.uniforms)}else A=M.uniforms;return A}function T(M,x){let A;for(let D=0,V=f.length;D<V;D++){let O=f[D];if(O.cacheKey===x){A=O,++A.usedTimes;break}}return A===void 0&&(A=new O0(i,x,M,r),f.push(A)),A}function E(M){if(--M.usedTimes===0){let x=f.indexOf(M);f[x]=f[f.length-1],f.pop(),M.destroy()}}function I(M){h.remove(M)}function N(){h.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:y,acquireProgram:T,releaseProgram:E,releaseShaderCache:I,programs:f,dispose:N}}function k0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function V0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(c,u,p,v,_,m){let d=i[e];return d===void 0?(d={id:c.id,object:c,geometry:u,material:p,groupOrder:v,renderOrder:c.renderOrder,z:_,group:m},i[e]=d):(d.id=c.id,d.object=c,d.geometry=u,d.material=p,d.groupOrder=v,d.renderOrder=c.renderOrder,d.z=_,d.group=m),e++,d}function o(c,u,p,v,_,m){let d=a(c,u,p,v,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function h(c,u,p,v,_,m){let d=a(c,u,p,v,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(c,u){t.length>1&&t.sort(c||V0),n.length>1&&n.sort(u||Jh),s.length>1&&s.sort(u||Jh)}function f(){for(let c=e,u=i.length;c<u;c++){let p=i[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:f,sort:l}}function H0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Kh,i.set(n,[a])):s>=r.length?(a=new Kh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function G0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ze};break;case"SpotLight":t={position:new W,direction:new W,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function W0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var X0=0;function q0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Y0(i){let e=new G0,t=W0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new ut,a=new ut;function o(l){let f=0,c=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,v=0,_=0,m=0,d=0,w=0,b=0,y=0,T=0,E=0,I=0;l.sort(q0);for(let M=0,x=l.length;M<x;M++){let A=l[M],D=A.color,V=A.intensity,O=A.distance,F=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=D.r*V,c+=D.g*V,u+=D.b*V;else if(A.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(A.sh.coefficients[U],V);I++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let z=A.shadow,P=t.get(A);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=U,p++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(D).multiplyScalar(V),U.distance=O,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,n.spot[_]=U;let z=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,z.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[_]=z.matrix,A.castShadow){let P=t.get(A);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,n.spotShadow[_]=P,n.spotShadowMap[_]=F,y++}_++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(D).multiplyScalar(V),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=U,m++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let z=A.shadow,P=t.get(A);P.shadowIntensity=z.intensity,P.shadowBias=z.bias,P.shadowNormalBias=z.normalBias,P.shadowRadius=z.radius,P.shadowMapSize=z.mapSize,P.shadowCameraNear=z.camera.near,P.shadowCameraFar=z.camera.far,n.pointShadow[v]=P,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=A.shadow.matrix,b++}n.point[v]=U,v++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(V),U.groundColor.copy(A.groundColor).multiplyScalar(V),n.hemi[d]=U,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=c,n.ambient[2]=u;let N=n.hash;(N.directionalLength!==p||N.pointLength!==v||N.spotLength!==_||N.rectAreaLength!==m||N.hemiLength!==d||N.numDirectionalShadows!==w||N.numPointShadows!==b||N.numSpotShadows!==y||N.numSpotMaps!==T||N.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=v,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,N.directionalLength=p,N.pointLength=v,N.spotLength=_,N.rectAreaLength=m,N.hemiLength=d,N.numDirectionalShadows=w,N.numPointShadows=b,N.numSpotShadows=y,N.numSpotMaps=T,N.numLightProbes=I,n.version=X0++)}function h(l,f){let c=0,u=0,p=0,v=0,_=0,m=f.matrixWorldInverse;for(let d=0,w=l.length;d<w;d++){let b=l[d];if(b.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),c++}else if(b.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:h,state:n}}function jh(i){let e=new Y0(i),t=[],n=[];function s(f){l.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function a(f){n.push(f)}function o(){e.setup(t)}function h(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function Z0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new jh(i),e.set(s,[o])):r>=a.length?(o=new jh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function K0(i,e,t){let n=new ar,s=new Qe,r=new Qe,a=new _t,o=new va({depthPacking:mh}),h=new xa,l={},f=t.maxTextureSize,c={[Yn]:Gt,[Gt]:Yn,[Nt]:Nt},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:$0,fragmentShader:J0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new St;v.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pl;let d=this.type;this.render=function(E,I,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),x=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ei),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let V=d!==Ln&&this.type===Ln,O=d===Ln&&this.type!==Ln;for(let F=0,U=E.length;F<U;F++){let z=E[F],P=z.shadow;if(P===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let H=P.getFrameExtents();if(s.multiply(H),r.copy(P.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/H.x),s.x=r.x*H.x,P.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/H.y),s.y=r.y*H.y,P.mapSize.y=r.y)),P.map===null||V===!0||O===!0){let $=this.type!==Ln?{minFilter:Jt,magFilter:Jt}:{};P.map!==null&&P.map.dispose(),P.map=new zt(s.x,s.y,$),P.map.texture.name=z.name+".shadowMap",P.camera.updateProjectionMatrix()}i.setRenderTarget(P.map),i.clear();let ne=P.getViewportCount();for(let $=0;$<ne;$++){let le=P.getViewport($);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),D.viewport(a),P.updateMatrices(z,$),n=P.getFrustum(),y(I,N,P.camera,z,this.type)}P.isPointLightShadow!==!0&&this.type===Ln&&w(P,N),P.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,x,A)};function w(E,I){let N=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new zt(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,N,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,N,p,_,null)}function b(E,I,N,M){let x=null,A=N.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)x=A;else if(x=N.isPointLight===!0?h:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let D=x.uuid,V=I.uuid,O=l[D];O===void 0&&(O={},l[D]=O);let F=O[V];F===void 0&&(F=x.clone(),O[V]=F,I.addEventListener("dispose",T)),x=F}if(x.visible=I.visible,x.wireframe=I.wireframe,M===Ln?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:c[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,N.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let D=i.properties.get(x);D.light=N}return x}function y(E,I,N,M,x){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Ln)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,E.matrixWorld);let V=e.update(E),O=E.material;if(Array.isArray(O)){let F=V.groups;for(let U=0,z=F.length;U<z;U++){let P=F[U],H=O[P.materialIndex];if(H&&H.visible){let ne=b(E,H,M,x);E.onBeforeShadow(i,E,I,N,V,ne,P),i.renderBufferDirect(N,null,V,ne,E,P),E.onAfterShadow(i,E,I,N,V,ne,P)}}}else if(O.visible){let F=b(E,O,M,x);E.onBeforeShadow(i,E,I,N,V,F,null),i.renderBufferDirect(N,null,V,F,E,null),E.onAfterShadow(i,E,I,N,V,F,null)}}let D=E.children;for(let V=0,O=D.length;V<O;V++)y(D[V],I,N,M,x)}function T(E){E.target.removeEventListener("dispose",T);for(let N in l){let M=l[N],x=E.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}var j0={[Ra]:Ia,[Pa]:Ua,[Da]:Na,[Ni]:La,[Ia]:Ra,[Ua]:Pa,[Na]:Da,[La]:Ni};function Q0(i,e){function t(){let B=!1,ce=new _t,me=null,ae=new _t(0,0,0,0);return{setMask:function(se){me!==se&&!B&&(i.colorMask(se,se,se,se),me=se)},setLocked:function(se){B=se},setClear:function(se,re,ye,Ue,$e){$e===!0&&(se*=Ue,re*=Ue,ye*=Ue),ce.set(se,re,ye,Ue),ae.equals(ce)===!1&&(i.clearColor(se,re,ye,Ue),ae.copy(ce))},reset:function(){B=!1,me=null,ae.set(-1,0,0,0)}}}function n(){let B=!1,ce=!1,me=null,ae=null,se=null;return{setReversed:function(re){if(ce!==re){let ye=e.get("EXT_clip_control");re?ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.ZERO_TO_ONE_EXT):ye.clipControlEXT(ye.LOWER_LEFT_EXT,ye.NEGATIVE_ONE_TO_ONE_EXT),ce=re;let Ue=se;se=null,this.setClear(Ue)}},getReversed:function(){return ce},setTest:function(re){re?Y(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(re){me!==re&&!B&&(i.depthMask(re),me=re)},setFunc:function(re){if(ce&&(re=j0[re]),ae!==re){switch(re){case Ra:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case Pa:i.depthFunc(i.LESS);break;case Ni:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Na:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=re}},setLocked:function(re){B=re},setClear:function(re){se!==re&&(ce&&(re=1-re),i.clearDepth(re),se=re)},reset:function(){B=!1,me=null,ae=null,se=null,ce=!1}}}function s(){let B=!1,ce=null,me=null,ae=null,se=null,re=null,ye=null,Ue=null,$e=null;return{setTest:function(Ye){B||(Ye?Y(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ye){ce!==Ye&&!B&&(i.stencilMask(Ye),ce=Ye)},setFunc:function(Ye,Ut,Ct){(me!==Ye||ae!==Ut||se!==Ct)&&(i.stencilFunc(Ye,Ut,Ct),me=Ye,ae=Ut,se=Ct)},setOp:function(Ye,Ut,Ct){(re!==Ye||ye!==Ut||Ue!==Ct)&&(i.stencilOp(Ye,Ut,Ct),re=Ye,ye=Ut,Ue=Ct)},setLocked:function(Ye){B=Ye},setClear:function(Ye){$e!==Ye&&(i.clearStencil(Ye),$e=Ye)},reset:function(){B=!1,ce=null,me=null,ae=null,se=null,re=null,ye=null,Ue=null,$e=null}}}let r=new t,a=new n,o=new s,h=new WeakMap,l=new WeakMap,f={},c={},u=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,b=null,y=null,T=null,E=null,I=new Ze(0,0,0),N=0,M=!1,x=null,A=null,D=null,V=null,O=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,z=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(P)[1]),U=z>=1):P.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),U=z>=2);let H=null,ne={},$=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),_e=new _t().fromArray($),Q=new _t().fromArray(le);function de(B,ce,me,ae){let se=new Uint8Array(4),re=i.createTexture();i.bindTexture(B,re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ye=0;ye<me;ye++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,se):i.texImage2D(ce+ye,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,se);return re}let Z={};Z[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Ni),Ie(!1),Ee(dl),Y(i.CULL_FACE),Xe(ei);function Y(B){f[B]!==!0&&(i.enable(B),f[B]=!0)}function ue(B){f[B]!==!1&&(i.disable(B),f[B]=!1)}function Se(B,ce){return c[B]!==ce?(i.bindFramebuffer(B,ce),c[B]=ce,B===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ce),B===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function he(B,ce){let me=p,ae=!1;if(B){me=u.get(ce),me===void 0&&(me=[],u.set(ce,me));let se=B.textures;if(me.length!==se.length||me[0]!==i.COLOR_ATTACHMENT0){for(let re=0,ye=se.length;re<ye;re++)me[re]=i.COLOR_ATTACHMENT0+re;me.length=se.length,ae=!0}}else me[0]!==i.BACK&&(me[0]=i.BACK,ae=!0);ae&&i.drawBuffers(me)}function De(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let we={[xi]:i.FUNC_ADD,[Vc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};we[Gc]=i.MIN,we[Wc]=i.MAX;let R={[Xc]:i.ZERO,[qc]:i.ONE,[Yc]:i.SRC_COLOR,[ta]:i.SRC_ALPHA,[Qc]:i.SRC_ALPHA_SATURATE,[Kc]:i.DST_COLOR,[$c]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[na]:i.ONE_MINUS_SRC_ALPHA,[jc]:i.ONE_MINUS_DST_COLOR,[Jc]:i.ONE_MINUS_DST_ALPHA,[eh]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[nh]:i.CONSTANT_ALPHA,[ih]:i.ONE_MINUS_CONSTANT_ALPHA};function Xe(B,ce,me,ae,se,re,ye,Ue,$e,Ye){if(B===ei){_===!0&&(ue(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),B!==kc){if(B!==m||Ye!==M){if((d!==xi||y!==xi)&&(i.blendEquation(i.FUNC_ADD),d=xi,y=xi),Ye)switch(B){case Zn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFunc(i.ONE,i.ONE);break;case ml:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ml:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,b=null,T=null,E=null,I.set(0,0,0),N=0,m=B,M=Ye}return}se=se||ce,re=re||me,ye=ye||ae,(ce!==d||se!==y)&&(i.blendEquationSeparate(we[ce],we[se]),d=ce,y=se),(me!==w||ae!==b||re!==T||ye!==E)&&(i.blendFuncSeparate(R[me],R[ae],R[re],R[ye]),w=me,b=ae,T=re,E=ye),(Ue.equals(I)===!1||$e!==N)&&(i.blendColor(Ue.r,Ue.g,Ue.b,$e),I.copy(Ue),N=$e),m=B,M=!1}function Ce(B,ce){B.side===Nt?ue(i.CULL_FACE):Y(i.CULL_FACE);let me=B.side===Gt;ce&&(me=!me),Ie(me),B.blending===Zn&&B.transparent===!1?Xe(ei):Xe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ae=B.stencilWrite;o.setTest(ae),ae&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(B){x!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),x=B)}function Ee(B){B!==Oc?(Y(i.CULL_FACE),B!==A&&(B===dl?i.cullFace(i.BACK):B===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),A=B}function Ke(B){B!==D&&(U&&i.lineWidth(B),D=B)}function Re(B,ce,me){B?(Y(i.POLYGON_OFFSET_FILL),(V!==ce||O!==me)&&(i.polygonOffset(ce,me),V=ce,O=me)):ue(i.POLYGON_OFFSET_FILL)}function ke(B){B?Y(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function lt(B){B===void 0&&(B=i.TEXTURE0+F-1),H!==B&&(i.activeTexture(B),H=B)}function st(B,ce,me){me===void 0&&(H===null?me=i.TEXTURE0+F-1:me=H);let ae=ne[me];ae===void 0&&(ae={type:void 0,texture:void 0},ne[me]=ae),(ae.type!==B||ae.texture!==ce)&&(H!==me&&(i.activeTexture(me),H=me),i.bindTexture(B,ce||Z[B]),ae.type=B,ae.texture=ce)}function C(){let B=ne[H];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function g(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function k(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(B){_e.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),_e.copy(B))}function ve(B){Q.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function ge(B,ce){let me=l.get(ce);me===void 0&&(me=new WeakMap,l.set(ce,me));let ae=me.get(B);ae===void 0&&(ae=i.getUniformBlockIndex(ce,B.name),me.set(B,ae))}function fe(B,ce){let ae=l.get(ce).get(B);h.get(ce)!==ae&&(i.uniformBlockBinding(ce,ae,B.__bindingPointIndex),h.set(ce,ae))}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},H=null,ne={},c={},u=new WeakMap,p=[],v=null,_=!1,m=null,d=null,w=null,b=null,y=null,T=null,E=null,I=new Ze(0,0,0),N=0,M=!1,x=null,A=null,D=null,V=null,O=null,_e.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:ue,bindFramebuffer:Se,drawBuffers:he,useProgram:De,setBlending:Xe,setMaterial:Ce,setFlipSided:Ie,setCullFace:Ee,setLineWidth:Ke,setPolygonOffset:Re,setScissorTest:ke,activeTexture:lt,bindTexture:st,unbindTexture:C,compressedTexImage2D:g,compressedTexImage3D:L,texImage2D:ie,texImage3D:ee,updateUBOMapping:ge,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:be,texSubImage2D:k,texSubImage3D:J,compressedTexSubImage2D:q,compressedTexSubImage3D:Me,scissor:te,viewport:ve,reset:Ne}}function eg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,f=new WeakMap,c,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,g){return p?new OffscreenCanvas(C,g):xs("canvas")}function _(C,g,L){let k=1,J=st(C);if((J.width>L||J.height>L)&&(k=L/Math.max(J.width,J.height)),k<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(k*J.width),Me=Math.floor(k*J.height);c===void 0&&(c=v(q,Me));let oe=g?v(q,Me):c;return oe.width=q,oe.height=Me,oe.getContext("2d").drawImage(C,0,0,q,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Me+")."),oe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(C,g,L,k,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=g;if(g===i.RED&&(L===i.FLOAT&&(q=i.R32F),L===i.HALF_FLOAT&&(q=i.R16F),L===i.UNSIGNED_BYTE&&(q=i.R8)),g===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.R8UI),L===i.UNSIGNED_SHORT&&(q=i.R16UI),L===i.UNSIGNED_INT&&(q=i.R32UI),L===i.BYTE&&(q=i.R8I),L===i.SHORT&&(q=i.R16I),L===i.INT&&(q=i.R32I)),g===i.RG&&(L===i.FLOAT&&(q=i.RG32F),L===i.HALF_FLOAT&&(q=i.RG16F),L===i.UNSIGNED_BYTE&&(q=i.RG8)),g===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RG8UI),L===i.UNSIGNED_SHORT&&(q=i.RG16UI),L===i.UNSIGNED_INT&&(q=i.RG32UI),L===i.BYTE&&(q=i.RG8I),L===i.SHORT&&(q=i.RG16I),L===i.INT&&(q=i.RG32I)),g===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(q=i.RGB16UI),L===i.UNSIGNED_INT&&(q=i.RGB32UI),L===i.BYTE&&(q=i.RGB8I),L===i.SHORT&&(q=i.RGB16I),L===i.INT&&(q=i.RGB32I)),g===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),L===i.UNSIGNED_INT&&(q=i.RGBA32UI),L===i.BYTE&&(q=i.RGBA8I),L===i.SHORT&&(q=i.RGBA16I),L===i.INT&&(q=i.RGBA32I)),g===i.RGB&&(L===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),g===i.RGBA){let Me=J?js:et.getTransfer(k);L===i.FLOAT&&(q=i.RGBA32F),L===i.HALF_FLOAT&&(q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(q=Me===ct?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(C,g){let L;return C?g===null||g===Ti||g===As?L=i.DEPTH24_STENCIL8:g===Sn?L=i.DEPTH32F_STENCIL8:g===Ts&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Ti||g===As?L=i.DEPTH_COMPONENT24:g===Sn?L=i.DEPTH_COMPONENT32F:g===Ts&&(L=i.DEPTH_COMPONENT16),L}function T(C,g){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jt&&C.minFilter!==on?Math.log2(Math.max(g.width,g.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?g.mipmaps.length:1}function E(C){let g=C.target;g.removeEventListener("dispose",E),N(g),g.isVideoTexture&&f.delete(g)}function I(C){let g=C.target;g.removeEventListener("dispose",I),x(g)}function N(C){let g=n.get(C);if(g.__webglInit===void 0)return;let L=C.source,k=u.get(L);if(k){let J=k[g.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(C),Object.keys(k).length===0&&u.delete(L)}n.remove(C)}function M(C){let g=n.get(C);i.deleteTexture(g.__webglTexture);let L=C.source,k=u.get(L);delete k[g.__cacheKey],a.memory.textures--}function x(C){let g=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(g.__webglFramebuffer[k]))for(let J=0;J<g.__webglFramebuffer[k].length;J++)i.deleteFramebuffer(g.__webglFramebuffer[k][J]);else i.deleteFramebuffer(g.__webglFramebuffer[k]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[k])}else{if(Array.isArray(g.__webglFramebuffer))for(let k=0;k<g.__webglFramebuffer.length;k++)i.deleteFramebuffer(g.__webglFramebuffer[k]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let k=0;k<g.__webglColorRenderbuffer.length;k++)g.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[k]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let L=C.textures;for(let k=0,J=L.length;k<J;k++){let q=n.get(L[k]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(L[k])}n.remove(C)}let A=0;function D(){A=0}function V(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function O(C){let g=[];return g.push(C.wrapS),g.push(C.wrapT),g.push(C.wrapR||0),g.push(C.magFilter),g.push(C.minFilter),g.push(C.anisotropy),g.push(C.internalFormat),g.push(C.format),g.push(C.type),g.push(C.generateMipmaps),g.push(C.premultiplyAlpha),g.push(C.flipY),g.push(C.unpackAlignment),g.push(C.colorSpace),g.join()}function F(C,g){let L=n.get(C);if(C.isVideoTexture&&ke(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&L.__version!==C.version){let k=C.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(L,C,g);return}}else C.isExternalTexture&&(L.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+g)}function U(C,g){let L=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){Z(L,C,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+g)}function z(C,g){let L=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&L.__version!==C.version){Z(L,C,g);return}t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+g)}function P(C,g){let L=n.get(C);if(C.version>0&&L.__version!==C.version){Y(L,C,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+g)}let H={[_i]:i.REPEAT,[vi]:i.CLAMP_TO_EDGE,[ia]:i.MIRRORED_REPEAT},ne={[Jt]:i.NEAREST,[dh]:i.NEAREST_MIPMAP_NEAREST,[vr]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Un]:i.LINEAR_MIPMAP_LINEAR},$={[xh]:i.NEVER,[wh]:i.ALWAYS,[_h]:i.LESS,[Tl]:i.LEQUAL,[yh]:i.EQUAL,[Sh]:i.GEQUAL,[Mh]:i.GREATER,[bh]:i.NOTEQUAL};function le(C,g){if(g.type===Sn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===on||g.magFilter===Ba||g.magFilter===vr||g.magFilter===Un||g.minFilter===on||g.minFilter===Ba||g.minFilter===vr||g.minFilter===Un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,H[g.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,H[g.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,H[g.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[g.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[g.minFilter]),g.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Jt||g.minFilter!==vr&&g.minFilter!==Un||g.type===Sn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function _e(C,g){let L=!1;C.__webglInit===void 0&&(C.__webglInit=!0,g.addEventListener("dispose",E));let k=g.source,J=u.get(k);J===void 0&&(J={},u.set(k,J));let q=O(g);if(q!==C.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),J[q].usedTimes++;let Me=J[C.__cacheKey];Me!==void 0&&(J[C.__cacheKey].usedTimes--,Me.usedTimes===0&&M(g)),C.__cacheKey=q,C.__webglTexture=J[q].texture}return L}function Q(C,g,L){return Math.floor(Math.floor(C/L)/g)}function de(C,g,L,k){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,g.width,g.height,L,k,g.data);else{q.sort((ee,te)=>ee.start-te.start);let Me=0;for(let ee=1;ee<q.length;ee++){let te=q[Me],ve=q[ee],ge=te.start+te.count,fe=Q(ve.start,g.width,4),Ne=Q(te.start,g.width,4);ve.start<=ge+1&&fe===Ne&&Q(ve.start+ve.count-1,g.width,4)===fe?te.count=Math.max(te.count,ve.start+ve.count-te.start):(++Me,q[Me]=ve)}q.length=Me+1;let oe=i.getParameter(i.UNPACK_ROW_LENGTH),be=i.getParameter(i.UNPACK_SKIP_PIXELS),ie=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,g.width);for(let ee=0,te=q.length;ee<te;ee++){let ve=q[ee],ge=Math.floor(ve.start/4),fe=Math.ceil(ve.count/4),Ne=ge%g.width,B=Math.floor(ge/g.width),ce=fe,me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Ne,B,ce,me,L,k,g.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,oe),i.pixelStorei(i.UNPACK_SKIP_PIXELS,be),i.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function Z(C,g,L){let k=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(k=i.TEXTURE_3D);let J=_e(C,g),q=g.source;t.bindTexture(k,C.__webglTexture,i.TEXTURE0+L);let Me=n.get(q);if(q.version!==Me.__version||J===!0){t.activeTexture(i.TEXTURE0+L);let oe=et.getPrimaries(et.workingColorSpace),be=g.colorSpace===ii?null:et.getPrimaries(g.colorSpace),ie=g.colorSpace===ii||oe===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ee=_(g.image,!1,s.maxTextureSize);ee=lt(g,ee);let te=r.convert(g.format,g.colorSpace),ve=r.convert(g.type),ge=b(g.internalFormat,te,ve,g.colorSpace,g.isVideoTexture);le(k,g);let fe,Ne=g.mipmaps,B=g.isVideoTexture!==!0,ce=Me.__version===void 0||J===!0,me=q.dataReady,ae=T(g,ee);if(g.isDepthTexture)ge=y(g.format===Cs,g.type),ce&&(B?t.texStorage2D(i.TEXTURE_2D,1,ge,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,ge,ee.width,ee.height,0,te,ve,null));else if(g.isDataTexture)if(Ne.length>0){B&&ce&&t.texStorage2D(i.TEXTURE_2D,ae,ge,Ne[0].width,Ne[0].height);for(let se=0,re=Ne.length;se<re;se++)fe=Ne[se],B?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,te,ve,fe.data):t.texImage2D(i.TEXTURE_2D,se,ge,fe.width,fe.height,0,te,ve,fe.data);g.generateMipmaps=!1}else B?(ce&&t.texStorage2D(i.TEXTURE_2D,ae,ge,ee.width,ee.height),me&&de(g,ee,te,ve)):t.texImage2D(i.TEXTURE_2D,0,ge,ee.width,ee.height,0,te,ve,ee.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){B&&ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ge,Ne[0].width,Ne[0].height,ee.depth);for(let se=0,re=Ne.length;se<re;se++)if(fe=Ne[se],g.format!==mn)if(te!==null)if(B){if(me)if(g.layerUpdates.size>0){let ye=Pl(fe.width,fe.height,g.format,g.type);for(let Ue of g.layerUpdates){let $e=fe.data.subarray(Ue*ye/fe.data.BYTES_PER_ELEMENT,(Ue+1)*ye/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Ue,fe.width,fe.height,1,te,$e)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ee.depth,te,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,ge,fe.width,fe.height,ee.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,fe.width,fe.height,ee.depth,te,ve,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,ge,fe.width,fe.height,ee.depth,0,te,ve,fe.data)}else{B&&ce&&t.texStorage2D(i.TEXTURE_2D,ae,ge,Ne[0].width,Ne[0].height);for(let se=0,re=Ne.length;se<re;se++)fe=Ne[se],g.format!==mn?te!==null?B?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,te,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,ge,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,fe.width,fe.height,te,ve,fe.data):t.texImage2D(i.TEXTURE_2D,se,ge,fe.width,fe.height,0,te,ve,fe.data)}else if(g.isDataArrayTexture)if(B){if(ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ae,ge,ee.width,ee.height,ee.depth),me)if(g.layerUpdates.size>0){let se=Pl(ee.width,ee.height,g.format,g.type);for(let re of g.layerUpdates){let ye=ee.data.subarray(re*se/ee.data.BYTES_PER_ELEMENT,(re+1)*se/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,ee.width,ee.height,1,te,ve,ye)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,te,ve,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,ee.width,ee.height,ee.depth,0,te,ve,ee.data);else if(g.isData3DTexture)B?(ce&&t.texStorage3D(i.TEXTURE_3D,ae,ge,ee.width,ee.height,ee.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,te,ve,ee.data)):t.texImage3D(i.TEXTURE_3D,0,ge,ee.width,ee.height,ee.depth,0,te,ve,ee.data);else if(g.isFramebufferTexture){if(ce)if(B)t.texStorage2D(i.TEXTURE_2D,ae,ge,ee.width,ee.height);else{let se=ee.width,re=ee.height;for(let ye=0;ye<ae;ye++)t.texImage2D(i.TEXTURE_2D,ye,ge,se,re,0,te,ve,null),se>>=1,re>>=1}}else if(Ne.length>0){if(B&&ce){let se=st(Ne[0]);t.texStorage2D(i.TEXTURE_2D,ae,ge,se.width,se.height)}for(let se=0,re=Ne.length;se<re;se++)fe=Ne[se],B?me&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,te,ve,fe):t.texImage2D(i.TEXTURE_2D,se,ge,te,ve,fe);g.generateMipmaps=!1}else if(B){if(ce){let se=st(ee);t.texStorage2D(i.TEXTURE_2D,ae,ge,se.width,se.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,ve,ee)}else t.texImage2D(i.TEXTURE_2D,0,ge,te,ve,ee);m(g)&&d(k),Me.__version=q.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function Y(C,g,L){if(g.image.length!==6)return;let k=_e(C,g),J=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+L);let q=n.get(J);if(J.version!==q.__version||k===!0){t.activeTexture(i.TEXTURE0+L);let Me=et.getPrimaries(et.workingColorSpace),oe=g.colorSpace===ii?null:et.getPrimaries(g.colorSpace),be=g.colorSpace===ii||Me===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ie=g.isCompressedTexture||g.image[0].isCompressedTexture,ee=g.image[0]&&g.image[0].isDataTexture,te=[];for(let re=0;re<6;re++)!ie&&!ee?te[re]=_(g.image[re],!0,s.maxCubemapSize):te[re]=ee?g.image[re].image:g.image[re],te[re]=lt(g,te[re]);let ve=te[0],ge=r.convert(g.format,g.colorSpace),fe=r.convert(g.type),Ne=b(g.internalFormat,ge,fe,g.colorSpace),B=g.isVideoTexture!==!0,ce=q.__version===void 0||k===!0,me=J.dataReady,ae=T(g,ve);le(i.TEXTURE_CUBE_MAP,g);let se;if(ie){B&&ce&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ne,ve.width,ve.height);for(let re=0;re<6;re++){se=te[re].mipmaps;for(let ye=0;ye<se.length;ye++){let Ue=se[ye];g.format!==mn?ge!==null?B?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,0,0,Ue.width,Ue.height,ge,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,Ne,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,0,0,Ue.width,Ue.height,ge,fe,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye,Ne,Ue.width,Ue.height,0,ge,fe,Ue.data)}}}else{if(se=g.mipmaps,B&&ce){se.length>0&&ae++;let re=st(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ae,Ne,re.width,re.height)}for(let re=0;re<6;re++)if(ee){B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,te[re].width,te[re].height,ge,fe,te[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ne,te[re].width,te[re].height,0,ge,fe,te[re].data);for(let ye=0;ye<se.length;ye++){let $e=se[ye].image[re].image;B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,0,0,$e.width,$e.height,ge,fe,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,Ne,$e.width,$e.height,0,ge,fe,$e.data)}}else{B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,ge,fe,te[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,Ne,ge,fe,te[re]);for(let ye=0;ye<se.length;ye++){let Ue=se[ye];B?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,0,0,ge,fe,Ue.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ye+1,Ne,ge,fe,Ue.image[re])}}}m(g)&&d(i.TEXTURE_CUBE_MAP),q.__version=J.version,g.onUpdate&&g.onUpdate(g)}C.__version=g.version}function ue(C,g,L,k,J,q){let Me=r.convert(L.format,L.colorSpace),oe=r.convert(L.type),be=b(L.internalFormat,Me,oe,L.colorSpace),ie=n.get(g),ee=n.get(L);if(ee.__renderTarget=g,!ie.__hasExternalTextures){let te=Math.max(1,g.width>>q),ve=Math.max(1,g.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,q,be,te,ve,g.depth,0,Me,oe,null):t.texImage2D(J,q,be,te,ve,0,Me,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Re(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,J,ee.__webglTexture,0,Ke(g)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,J,ee.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(C,g,L){if(i.bindRenderbuffer(i.RENDERBUFFER,C),g.depthBuffer){let k=g.depthTexture,J=k&&k.isDepthTexture?k.type:null,q=y(g.stencilBuffer,J),Me=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=Ke(g);Re(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe,q,g.width,g.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,q,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Me,i.RENDERBUFFER,C)}else{let k=g.textures;for(let J=0;J<k.length;J++){let q=k[J],Me=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),be=b(q.internalFormat,Me,oe,q.colorSpace),ie=Ke(g);L&&Re(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,be,g.width,g.height):Re(g)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,be,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,be,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function he(C,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(g.depthTexture);k.__renderTarget=g,(!k.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),F(g.depthTexture,0);let J=k.__webglTexture,q=Ke(g);if(g.depthTexture.format===vs)Re(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(g.depthTexture.format===Cs)Re(g)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(C){let g=n.get(C),L=C.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==C.depthTexture){let k=C.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),k){let J=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,k.removeEventListener("dispose",J)};k.addEventListener("dispose",J),g.__depthDisposeCallback=J}g.__boundDepthTexture=k}if(C.depthTexture&&!g.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");let k=C.texture.mipmaps;k&&k.length>0?he(g.__webglFramebuffer[0],C):he(g.__webglFramebuffer,C)}else if(L){g.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[k]),g.__webglDepthbuffer[k]===void 0)g.__webglDepthbuffer[k]=i.createRenderbuffer(),Se(g.__webglDepthbuffer[k],C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else{let k=C.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Se(g.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(C,g,L){let k=n.get(C);g!==void 0&&ue(k.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&De(C)}function R(C){let g=C.texture,L=n.get(C),k=n.get(g);C.addEventListener("dispose",I);let J=C.textures,q=C.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=g.version,a.memory.textures++),q){L.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer[oe]=[];for(let be=0;be<g.mipmaps.length;be++)L.__webglFramebuffer[oe][be]=i.createFramebuffer()}else L.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer=[];for(let oe=0;oe<g.mipmaps.length;oe++)L.__webglFramebuffer[oe]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(Me)for(let oe=0,be=J.length;oe<be;oe++){let ie=n.get(J[oe]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&Re(C)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){let be=J[oe];L.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[oe]);let ie=r.convert(be.format,be.colorSpace),ee=r.convert(be.type),te=b(be.internalFormat,ie,ee,be.colorSpace,C.isXRRenderTarget===!0),ve=Ke(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,te,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,L.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(L.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),le(i.TEXTURE_CUBE_MAP,g);for(let oe=0;oe<6;oe++)if(g.mipmaps&&g.mipmaps.length>0)for(let be=0;be<g.mipmaps.length;be++)ue(L.__webglFramebuffer[oe][be],C,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,be);else ue(L.__webglFramebuffer[oe],C,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(g)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let oe=0,be=J.length;oe<be;oe++){let ie=J[oe],ee=n.get(ie),te=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,ee.__webglTexture),le(te,ie),ue(L.__webglFramebuffer,C,ie,i.COLOR_ATTACHMENT0+oe,te,0),m(ie)&&d(te)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(oe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,k.__webglTexture),le(oe,g),g.mipmaps&&g.mipmaps.length>0)for(let be=0;be<g.mipmaps.length;be++)ue(L.__webglFramebuffer[be],C,g,i.COLOR_ATTACHMENT0,oe,be);else ue(L.__webglFramebuffer,C,g,i.COLOR_ATTACHMENT0,oe,0);m(g)&&d(oe),t.unbindTexture()}C.depthBuffer&&De(C)}function Xe(C){let g=C.textures;for(let L=0,k=g.length;L<k;L++){let J=g[L];if(m(J)){let q=w(C),Me=n.get(J).__webglTexture;t.bindTexture(q,Me),d(q),t.unbindTexture()}}}let Ce=[],Ie=[];function Ee(C){if(C.samples>0){if(Re(C)===!1){let g=C.textures,L=C.width,k=C.height,J=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=n.get(C),oe=g.length>1;if(oe)for(let ie=0;ie<g.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let be=C.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ie=0;ie<g.length;ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ie]);let ee=n.get(g[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,L,k,0,0,L,k,J,i.NEAREST),h===!0&&(Ce.length=0,Ie.length=0,Ce.push(i.COLOR_ATTACHMENT0+ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ce.push(q),Ie.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let ie=0;ie<g.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Me.__webglColorRenderbuffer[ie]);let ee=n.get(g[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,ee,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&h){let g=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Ke(C){return Math.min(s.maxSamples,C.samples)}function Re(C){let g=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ke(C){let g=a.render.frame;f.get(C)!==g&&(f.set(C,g),C.update())}function lt(C,g){let L=C.colorSpace,k=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||L!==Fi&&L!==ii&&(et.getTransfer(L)===ct?(k!==mn||J!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),g}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=U,this.setTexture3D=z,this.setTextureCube=P,this.rebindTextures=we,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=Re}function tg(i,e){function t(n,s=ii){let r,a=et.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ml)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===_l)return i.BYTE;if(n===yl)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===Es)return i.HALF_FLOAT;if(n===Sl)return i.ALPHA;if(n===wl)return i.RGB;if(n===mn)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Ha)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===xr)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===_r||n===yr||n===Mr||n===br)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===$a)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ja||n===Ka)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===xo||n===_o||n===yo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ur(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xl=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,f=null,c=null,u=null,p=null,v=null,_=typeof XRWebGLBinding<"u",m=new Wl,d={},w=t.getContextAttributes(),b=null,y=null,T=[],E=[],I=new Qe,N=null,M=new Dt;M.viewport=new _t;let x=new Dt;x.viewport=new _t;let A=[M,x],D=new Ca,V=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ss,T[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ss,T[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=T[Z];return Y===void 0&&(Y=new Ss,T[Z]=Y),Y.getHandSpace()};function F(Z){let Y=E.indexOf(Z.inputSource);if(Y===-1)return;let ue=T[Y];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,l||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",z);for(let Z=0;Z<T.length;Z++){let Y=E[Z];Y!==null&&(E[Z]=null,T[Z].disconnect(Y))}V=null,O=null,m.reset();for(let Z in d)delete d[Z];e.setRenderTarget(b),p=null,u=null,c=null,s=null,y=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(N),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,t)),c},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",z),w.xrCompatible!==!0&&await t.makeXRCompatible(),N=e.getPixelRatio(),e.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Se=null,he=null;w.depth&&(he=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=w.stencil?Cs:vs,Se=w.stencil?As:Ti);let De={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};c=this.getBinding(),u=c.createProjectionLayer(De),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new zt(u.textureWidth,u.textureHeight,{format:mn,type:Nn,depthTexture:new hr(u.textureWidth,u.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let ue={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new zt(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(Z){for(let Y=0;Y<Z.removed.length;Y++){let ue=Z.removed[Y],Se=E.indexOf(ue);Se>=0&&(E[Se]=null,T[Se].disconnect(ue))}for(let Y=0;Y<Z.added.length;Y++){let ue=Z.added[Y],Se=E.indexOf(ue);if(Se===-1){for(let De=0;De<T.length;De++)if(De>=E.length){E.push(ue),Se=De;break}else if(E[De]===null){E[De]=ue,Se=De;break}if(Se===-1)break}let he=T[Se];he&&he.connect(ue)}}let P=new W,H=new W;function ne(Z,Y,ue){P.setFromMatrixPosition(Y.matrixWorld),H.setFromMatrixPosition(ue.matrixWorld);let Se=P.distanceTo(H),he=Y.projectionMatrix.elements,De=ue.projectionMatrix.elements,we=he[14]/(he[10]-1),R=he[14]/(he[10]+1),Xe=(he[9]+1)/he[5],Ce=(he[9]-1)/he[5],Ie=(he[8]-1)/he[0],Ee=(De[8]+1)/De[0],Ke=we*Ie,Re=we*Ee,ke=Se/(-Ie+Ee),lt=ke*-Ie;if(Y.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(lt),Z.translateZ(ke),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),he[10]===-1)Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let st=we+ke,C=R+ke,g=Ke-lt,L=Re+(Se-lt),k=Xe*R/C*st,J=Ce*R/C*st;Z.projectionMatrix.makePerspective(g,L,k,J,st,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function $(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Y=Z.near,ue=Z.far;m.texture!==null&&(m.depthNear>0&&(Y=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),D.near=x.near=M.near=Y,D.far=x.far=M.far=ue,(V!==D.near||O!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,O=D.far),D.layers.mask=Z.layers.mask|6,M.layers.mask=D.layers.mask&3,x.layers.mask=D.layers.mask&5;let Se=Z.parent,he=D.cameras;$(D,Se);for(let De=0;De<he.length;De++)$(he[De],Se);he.length===2?ne(D,M,x):D.projectionMatrix.copy(M.projectionMatrix),le(Z,D,Se)};function le(Z,Y,ue){ue===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ra*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return h},this.setFoveation=function(Z){h=Z,u!==null&&(u.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return d[Z]};let _e=null;function Q(Z,Y){if(f=Y.getViewerPose(l||a),v=Y,f!==null){let ue=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Se=!1;ue.length!==D.cameras.length&&(D.cameras.length=0,Se=!0);for(let R=0;R<ue.length;R++){let Xe=ue[R],Ce=null;if(p!==null)Ce=p.getViewport(Xe);else{let Ee=c.getViewSubImage(u,Xe);Ce=Ee.viewport,R===0&&(e.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(y))}let Ie=A[R];Ie===void 0&&(Ie=new Dt,Ie.layers.enable(R),Ie.viewport=new _t,A[R]=Ie),Ie.matrix.fromArray(Xe.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Xe.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),R===0&&(D.matrix.copy(Ie.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Se===!0&&D.cameras.push(Ie)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=n.getBinding();let R=c.getDepthInformation(ue[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),c=n.getBinding();for(let R=0;R<ue.length;R++){let Xe=ue[R].camera;if(Xe){let Ce=d[Xe];Ce||(Ce=new ur,d[Xe]=Ce);let Ie=c.getCameraImage(Xe);Ce.sourceTexture=Ie}}}}for(let ue=0;ue<T.length;ue++){let Se=E[ue],he=T[ue];Se!==null&&he!==void 0&&he.update(Se,Y,l||a)}_e&&_e(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}let de=new Qh;de.setAnimationLoop(Q),this.setAnimationLoop=function(Z){_e=Z},this.dispose=function(){}}},Hi=new Dn,sg=new ut;function rg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Cl(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,w,b,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),c(m,d)):d.isMeshPhongMaterial?(r(m,d),f(m,d)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,y)):d.isMeshMatcapMaterial?(r(m,d),v(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?h(m,d,w,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Gt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Gt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let w=e.get(d),b=w.envMap,y=w.envMapRotation;b&&(m.envMap.value=b,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(sg.makeRotationFromEuler(Hi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function h(m,d,w,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*w,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function f(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function c(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,w){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){let w=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ag(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(w,b){let y=b.program;n.uniformBlockBinding(w,y)}function l(w,b){let y=s[w.id];y===void 0&&(v(w),y=f(w),s[w.id]=y,w.addEventListener("dispose",m));let T=b.program;n.updateUBOMapping(w,T);let E=e.render.frame;r[w.id]!==E&&(u(w),r[w.id]=E)}function f(w){let b=c();w.__bindingPointIndex=b;let y=i.createBuffer(),T=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function c(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let b=s[w.id],y=w.uniforms,T=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,I=y.length;E<I;E++){let N=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,x=N.length;M<x;M++){let A=N[M];if(p(A,E,M,T)===!0){let D=A.__offset,V=Array.isArray(A.value)?A.value:[A.value],O=0;for(let F=0;F<V.length;F++){let U=V[F],z=_(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,D+O,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,O),O+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,b,y,T){let E=w.value,I=b+"_"+y;if(T[I]===void 0)return typeof E=="number"||typeof E=="boolean"?T[I]=E:T[I]=E.clone(),!0;{let N=T[I];if(typeof E=="number"||typeof E=="boolean"){if(N!==E)return T[I]=E,!0}else if(N.equals(E)===!1)return N.copy(E),!0}return!1}function v(w){let b=w.uniforms,y=0,T=16;for(let I=0,N=b.length;I<N;I++){let M=Array.isArray(b[I])?b[I]:[b[I]];for(let x=0,A=M.length;x<A;x++){let D=M[x],V=Array.isArray(D.value)?D.value:[D.value];for(let O=0,F=V.length;O<F;O++){let U=V[O],z=_(U),P=y%T,H=P%z.boundary,ne=P+H;y+=H,ne!==0&&T-ne<z.storage&&(y+=T-ne),D.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=z.storage}}}let E=y%T;return E>0&&(y+=T-E),w.__size=y,w.__cache={},this}function _(w){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=48,b.storage=48):w.isMatrix4?(b.boundary=64,b.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),b}function m(w){let b=w.target;b.removeEventListener("dispose",m);let y=a.indexOf(b.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:h,update:l,dispose:d}}var To=class{constructor(e={}){let{canvas:t=Th(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=new Uint32Array(4),_=new Int32Array(4),m=null,d=null,w=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,T=!1;this._outputColorSpace=an;let E=0,I=0,N=null,M=-1,x=null,A=new _t,D=new _t,V=null,O=new Ze(0),F=0,U=t.width,z=t.height,P=1,H=null,ne=null,$=new _t(0,0,U,z),le=new _t(0,0,U,z),_e=!1,Q=new ar,de=!1,Z=!1,Y=new ut,ue=new W,Se=new _t,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function we(){return N===null?P:1}let R=n;function Xe(S,G){return t.getContext(S,G)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",se,!1),R===null){let G="webgl2";if(R=Xe(G,S),R===null)throw Xe(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ce,Ie,Ee,Ke,Re,ke,lt,st,C,g,L,k,J,q,Me,oe,be,ie,ee,te,ve,ge,fe,Ne;function B(){Ce=new wm(R),Ce.init(),ge=new tg(R,Ce),Ie=new vm(R,Ce,e,ge),Ee=new Q0(R,Ce),Ie.reversedDepthBuffer&&u&&Ee.buffers.depth.setReversed(!0),Ke=new Am(R),Re=new k0,ke=new eg(R,Ce,Ee,Re,Ie,ge,Ke),lt=new _m(y),st=new Sm(y),C=new Lf(R),fe=new mm(R,C),g=new Tm(R,C,Ke,fe),L=new Rm(R,g,C,Ke),ee=new Cm(R,Ie,ke),oe=new xm(Re),k=new z0(y,lt,st,Ce,Ie,fe,oe),J=new rg(y,Re),q=new H0,Me=new Z0(Ce),ie=new pm(y,lt,st,Ee,L,p,h),be=new K0(y,L,Ie),Ne=new ag(R,Ke,Ie,Ee),te=new gm(R,Ce,Ke),ve=new Em(R,Ce,Ke),Ke.programs=k.programs,y.capabilities=Ie,y.extensions=Ce,y.properties=Re,y.renderLists=q,y.shadowMap=be,y.state=Ee,y.info=Ke}B();let ce=new Xl(y,R);this.xr=ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let S=Ce.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ce.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return P},this.setPixelRatio=function(S){S!==void 0&&(P=S,this.setSize(U,z,!1))},this.getSize=function(S){return S.set(U,z)},this.setSize=function(S,G,K=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=S,z=G,t.width=Math.floor(S*P),t.height=Math.floor(G*P),K===!0&&(t.style.width=S+"px",t.style.height=G+"px"),this.setViewport(0,0,S,G)},this.getDrawingBufferSize=function(S){return S.set(U*P,z*P).floor()},this.setDrawingBufferSize=function(S,G,K){U=S,z=G,P=K,t.width=Math.floor(S*K),t.height=Math.floor(G*K),this.setViewport(0,0,S,G)},this.getCurrentViewport=function(S){return S.copy(A)},this.getViewport=function(S){return S.copy($)},this.setViewport=function(S,G,K,j){S.isVector4?$.set(S.x,S.y,S.z,S.w):$.set(S,G,K,j),Ee.viewport(A.copy($).multiplyScalar(P).round())},this.getScissor=function(S){return S.copy(le)},this.setScissor=function(S,G,K,j){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,G,K,j),Ee.scissor(D.copy(le).multiplyScalar(P).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(S){Ee.setScissorTest(_e=S)},this.setOpaqueSort=function(S){H=S},this.setTransparentSort=function(S){ne=S},this.getClearColor=function(S){return S.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(S=!0,G=!0,K=!0){let j=0;if(S){let X=!1;if(N!==null){let pe=N.texture.format;X=pe===Xa||pe===Wa||pe===Ga}if(X){let pe=N.texture.type,Ae=pe===Nn||pe===Ti||pe===Ts||pe===As||pe===ka||pe===Va,Le=ie.getClearColor(),Pe=ie.getClearAlpha(),ze=Le.r,Ve=Le.g,Fe=Le.b;Ae?(v[0]=ze,v[1]=Ve,v[2]=Fe,v[3]=Pe,R.clearBufferuiv(R.COLOR,0,v)):(_[0]=ze,_[1]=Ve,_[2]=Fe,_[3]=Pe,R.clearBufferiv(R.COLOR,0,_))}else j|=R.COLOR_BUFFER_BIT}G&&(j|=R.DEPTH_BUFFER_BIT),K&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",se,!1),ie.dispose(),q.dispose(),Me.dispose(),Re.dispose(),lt.dispose(),st.dispose(),L.dispose(),fe.dispose(),Ne.dispose(),k.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ct),ce.removeEventListener("sessionend",An),qt.stop()};function me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ae(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let S=Ke.autoReset,G=be.enabled,K=be.autoUpdate,j=be.needsUpdate,X=be.type;B(),Ke.autoReset=S,be.enabled=G,be.autoUpdate=K,be.needsUpdate=j,be.type=X}function se(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function re(S){let G=S.target;G.removeEventListener("dispose",re),ye(G)}function ye(S){Ue(S),Re.remove(S)}function Ue(S){let G=Re.get(S).programs;G!==void 0&&(G.forEach(function(K){k.releaseProgram(K)}),S.isShaderMaterial&&k.releaseShaderCache(S))}this.renderBufferDirect=function(S,G,K,j,X,pe){G===null&&(G=he);let Ae=X.isMesh&&X.matrixWorld.determinant()<0,Le=Pu(S,G,K,j,X);Ee.setMaterial(j,Ae);let Pe=K.index,ze=1;if(j.wireframe===!0){if(Pe=g.getWireframeAttribute(K),Pe===void 0)return;ze=2}let Ve=K.drawRange,Fe=K.attributes.position,Je=Ve.start*ze,ht=(Ve.start+Ve.count)*ze;pe!==null&&(Je=Math.max(Je,pe.start*ze),ht=Math.min(ht,(pe.start+pe.count)*ze)),Pe!==null?(Je=Math.max(Je,0),ht=Math.min(ht,Pe.count)):Fe!=null&&(Je=Math.max(Je,0),ht=Math.min(ht,Fe.count));let wt=ht-Je;if(wt<0||wt===1/0)return;fe.setup(X,j,Le,K,Pe);let vt,pt=te;if(Pe!==null&&(vt=C.get(Pe),pt=ve,pt.setIndex(vt)),X.isMesh)j.wireframe===!0?(Ee.setLineWidth(j.wireframeLinewidth*we()),pt.setMode(R.LINES)):pt.setMode(R.TRIANGLES);else if(X.isLine){let Oe=j.linewidth;Oe===void 0&&(Oe=1),Ee.setLineWidth(Oe*we()),X.isLineSegments?pt.setMode(R.LINES):X.isLineLoop?pt.setMode(R.LINE_LOOP):pt.setMode(R.LINE_STRIP)}else X.isPoints?pt.setMode(R.POINTS):X.isSprite&&pt.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ce.get("WEBGL_multi_draw"))pt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Oe=X._multiDrawStarts,Mt=X._multiDrawCounts,tt=X._multiDrawCount,en=Pe?C.get(Pe).bytesPerElement:1,es=Re.get(j).currentProgram.getUniforms();for(let tn=0;tn<tt;tn++)es.setValue(R,"_gl_DrawID",tn),pt.render(Oe[tn]/en,Mt[tn])}else if(X.isInstancedMesh)pt.renderInstances(Je,wt,X.count);else if(K.isInstancedBufferGeometry){let Oe=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Mt=Math.min(K.instanceCount,Oe);pt.renderInstances(Je,wt,Mt)}else pt.render(Je,wt)};function $e(S,G,K){S.transparent===!0&&S.side===Nt&&S.forceSinglePass===!1?(S.side=Gt,S.needsUpdate=!0,Rr(S,G,K),S.side=Yn,S.needsUpdate=!0,Rr(S,G,K),S.side=Nt):Rr(S,G,K)}this.compile=function(S,G,K=null){K===null&&(K=S),d=Me.get(K),d.init(G),b.push(d),K.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),S!==K&&S.traverseVisible(function(X){X.isLight&&X.layers.test(G.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let j=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let pe=X.material;if(pe)if(Array.isArray(pe))for(let Ae=0;Ae<pe.length;Ae++){let Le=pe[Ae];$e(Le,K,X),j.add(Le)}else $e(pe,K,X),j.add(pe)}),d=b.pop(),j},this.compileAsync=function(S,G,K=null){let j=this.compile(S,G,K);return new Promise(X=>{function pe(){if(j.forEach(function(Ae){Re.get(Ae).currentProgram.isReady()&&j.delete(Ae)}),j.size===0){X(S);return}setTimeout(pe,10)}Ce.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Ye=null;function Ut(S){Ye&&Ye(S)}function Ct(){qt.stop()}function An(){qt.start()}let qt=new Qh;qt.setAnimationLoop(Ut),typeof self<"u"&&qt.setContext(self),this.setAnimationLoop=function(S){Ye=S,ce.setAnimationLoop(S),S===null?qt.stop():qt.start()},ce.addEventListener("sessionstart",Ct),ce.addEventListener("sessionend",An),this.render=function(S,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(G),G=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,G,N),d=Me.get(S,b.length),d.init(G),b.push(d),Y.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Q.setFromProjectionMatrix(Y,bn,G.reversedDepth),Z=this.localClippingEnabled,de=oe.init(this.clippingPlanes,Z),m=q.get(S,w.length),m.init(),w.push(m),ce.enabled===!0&&ce.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&ci(pe,G,-1/0,y.sortObjects)}ci(S,G,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(H,ne),De=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,De&&ie.addToRenderList(m,S),this.info.render.frame++,de===!0&&oe.beginShadows();let K=d.state.shadowsArray;be.render(K,S,G),de===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,X=m.transmissive;if(d.setupLights(),G.isArrayCamera){let pe=G.cameras;if(X.length>0)for(let Ae=0,Le=pe.length;Ae<Le;Ae++){let Pe=pe[Ae];Qi(j,X,S,Pe)}De&&ie.render(S);for(let Ae=0,Le=pe.length;Ae<Le;Ae++){let Pe=pe[Ae];Ci(m,S,Pe,Pe.viewport)}}else X.length>0&&Qi(j,X,S,G),De&&ie.render(S),Ci(m,S,G);N!==null&&I===0&&(ke.updateMultisampleRenderTarget(N),ke.updateRenderTargetMipmap(N)),S.isScene===!0&&S.onAfterRender(y,S,G),fe.resetDefaultState(),M=-1,x=null,b.pop(),b.length>0?(d=b[b.length-1],de===!0&&oe.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ci(S,G,K,j){if(S.visible===!1)return;if(S.layers.test(G.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(G);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||Q.intersectsSprite(S)){j&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Y);let Ae=L.update(S),Le=S.material;Le.visible&&m.push(S,Ae,Le,K,Se.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||Q.intersectsObject(S))){let Ae=L.update(S),Le=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Se.copy(Ae.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(Y)),Array.isArray(Le)){let Pe=Ae.groups;for(let ze=0,Ve=Pe.length;ze<Ve;ze++){let Fe=Pe[ze],Je=Le[Fe.materialIndex];Je&&Je.visible&&m.push(S,Ae,Je,K,Se.z,Fe)}}else Le.visible&&m.push(S,Ae,Le,K,Se.z,null)}}let pe=S.children;for(let Ae=0,Le=pe.length;Ae<Le;Ae++)ci(pe[Ae],G,K,j)}function Ci(S,G,K,j){let X=S.opaque,pe=S.transmissive,Ae=S.transparent;d.setupLightsView(K),de===!0&&oe.setGlobalState(y.clippingPlanes,K),j&&Ee.viewport(A.copy(j)),X.length>0&&Cn(X,G,K),pe.length>0&&Cn(pe,G,K),Ae.length>0&&Cn(Ae,G,K),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Qi(S,G,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new zt(1,1,{generateMipmaps:!0,type:Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float")?Es:Nn,minFilter:Un,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));let pe=d.state.transmissionRenderTarget[j.id],Ae=j.viewport||A;pe.setSize(Ae.z*y.transmissionResolutionScale,Ae.w*y.transmissionResolutionScale);let Le=y.getRenderTarget(),Pe=y.getActiveCubeFace(),ze=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(O),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),De&&ie.render(K);let Ve=y.toneMapping;y.toneMapping=ni;let Fe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),de===!0&&oe.setGlobalState(y.clippingPlanes,j),Cn(S,K,j),ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ht=0,wt=G.length;ht<wt;ht++){let vt=G[ht],pt=vt.object,Oe=vt.geometry,Mt=vt.material,tt=vt.group;if(Mt.side===Nt&&pt.layers.test(j.layers)){let en=Mt.side;Mt.side=Gt,Mt.needsUpdate=!0,zs(pt,K,j,Oe,Mt,tt),Mt.side=en,Mt.needsUpdate=!0,Je=!0}}Je===!0&&(ke.updateMultisampleRenderTarget(pe),ke.updateRenderTargetMipmap(pe))}y.setRenderTarget(Le,Pe,ze),y.setClearColor(O,F),Fe!==void 0&&(j.viewport=Fe),y.toneMapping=Ve}function Cn(S,G,K){let j=G.isScene===!0?G.overrideMaterial:null;for(let X=0,pe=S.length;X<pe;X++){let Ae=S[X],Le=Ae.object,Pe=Ae.geometry,ze=Ae.group,Ve=Ae.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),Le.layers.test(K.layers)&&zs(Le,G,K,Pe,Ve,ze)}}function zs(S,G,K,j,X,pe){S.onBeforeRender(y,G,K,j,X,pe),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(y,G,K,j,S,pe),X.transparent===!0&&X.side===Nt&&X.forceSinglePass===!1?(X.side=Gt,X.needsUpdate=!0,y.renderBufferDirect(K,G,j,X,S,pe),X.side=Yn,X.needsUpdate=!0,y.renderBufferDirect(K,G,j,X,S,pe),X.side=Nt):y.renderBufferDirect(K,G,j,X,S,pe),S.onAfterRender(y,G,K,j,X,pe)}function Rr(S,G,K){G.isScene!==!0&&(G=he);let j=Re.get(S),X=d.state.lights,pe=d.state.shadowsArray,Ae=X.state.version,Le=k.getParameters(S,X.state,pe,G,K),Pe=k.getProgramCacheKey(Le),ze=j.programs;j.environment=S.isMeshStandardMaterial?G.environment:null,j.fog=G.fog,j.envMap=(S.isMeshStandardMaterial?st:lt).get(S.envMap||j.environment),j.envMapRotation=j.environment!==null&&S.envMap===null?G.environmentRotation:S.envMapRotation,ze===void 0&&(S.addEventListener("dispose",re),ze=new Map,j.programs=ze);let Ve=ze.get(Pe);if(Ve!==void 0){if(j.currentProgram===Ve&&j.lightsStateVersion===Ae)return ec(S,Le),Ve}else Le.uniforms=k.getUniforms(S),S.onBeforeCompile(Le,y),Ve=k.acquireProgram(Le,Pe),ze.set(Pe,Ve),j.uniforms=Le.uniforms;let Fe=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Fe.clippingPlanes=oe.uniform),ec(S,Le),j.needsLights=Lu(S),j.lightsStateVersion=Ae,j.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.directionalShadowMap.value=X.state.directionalShadowMap,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotShadowMap.value=X.state.spotShadowMap,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMap.value=X.state.pointShadowMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Ve,j.uniformsList=null,Ve}function Ql(S){if(S.uniformsList===null){let G=S.currentProgram.getUniforms();S.uniformsList=Ps.seqWithValue(G.seq,S.uniforms)}return S.uniformsList}function ec(S,G){let K=Re.get(S);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.batchingColor=G.batchingColor,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function Pu(S,G,K,j,X){G.isScene!==!0&&(G=he),ke.resetTextureUnits();let pe=G.fog,Ae=j.isMeshStandardMaterial?G.environment:null,Le=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fi,Pe=(j.isMeshStandardMaterial?st:lt).get(j.envMap||Ae),ze=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ve=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Fe=!!K.morphAttributes.position,Je=!!K.morphAttributes.normal,ht=!!K.morphAttributes.color,wt=ni;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(wt=y.toneMapping);let vt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,pt=vt!==void 0?vt.length:0,Oe=Re.get(j),Mt=d.state.lights;if(de===!0&&(Z===!0||S!==x)){let Ht=S===x&&j.id===M;oe.setState(j,S,Ht)}let tt=!1;j.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Mt.state.version||Oe.outputColorSpace!==Le||X.isBatchedMesh&&Oe.batching===!1||!X.isBatchedMesh&&Oe.batching===!0||X.isBatchedMesh&&Oe.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Oe.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Oe.instancing===!1||!X.isInstancedMesh&&Oe.instancing===!0||X.isSkinnedMesh&&Oe.skinning===!1||!X.isSkinnedMesh&&Oe.skinning===!0||X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null||Oe.envMap!==Pe||j.fog===!0&&Oe.fog!==pe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==oe.numPlanes||Oe.numIntersection!==oe.numIntersection)||Oe.vertexAlphas!==ze||Oe.vertexTangents!==Ve||Oe.morphTargets!==Fe||Oe.morphNormals!==Je||Oe.morphColors!==ht||Oe.toneMapping!==wt||Oe.morphTargetsCount!==pt)&&(tt=!0):(tt=!0,Oe.__version=j.version);let en=Oe.currentProgram;tt===!0&&(en=Rr(j,G,X));let es=!1,tn=!1,ks=!1,bt=en.getUniforms(),un=Oe.uniforms;if(Ee.useProgram(en.program)&&(es=!0,tn=!0,ks=!0),j.id!==M&&(M=j.id,tn=!0),es||x!==S){Ee.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),bt.setValue(R,"projectionMatrix",S.projectionMatrix),bt.setValue(R,"viewMatrix",S.matrixWorldInverse);let Yt=bt.map.cameraPosition;Yt!==void 0&&Yt.setValue(R,ue.setFromMatrixPosition(S.matrixWorld)),Ie.logarithmicDepthBuffer&&bt.setValue(R,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&bt.setValue(R,"isOrthographic",S.isOrthographicCamera===!0),x!==S&&(x=S,tn=!0,ks=!0)}if(X.isSkinnedMesh){bt.setOptional(R,X,"bindMatrix"),bt.setOptional(R,X,"bindMatrixInverse");let Ht=X.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),bt.setValue(R,"boneTexture",Ht.boneTexture,ke))}X.isBatchedMesh&&(bt.setOptional(R,X,"batchingTexture"),bt.setValue(R,"batchingTexture",X._matricesTexture,ke),bt.setOptional(R,X,"batchingIdTexture"),bt.setValue(R,"batchingIdTexture",X._indirectTexture,ke),bt.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(R,"batchingColorTexture",X._colorsTexture,ke));let fn=K.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&ee.update(X,K,en),(tn||Oe.receiveShadow!==X.receiveShadow)&&(Oe.receiveShadow=X.receiveShadow,bt.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(un.envMap.value=Pe,un.flipEnvMap.value=Pe.isCubeTexture&&Pe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&G.environment!==null&&(un.envMapIntensity.value=G.environmentIntensity),tn&&(bt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&Du(un,ks),pe&&j.fog===!0&&J.refreshFogUniforms(un,pe),J.refreshMaterialUniforms(un,j,P,z,d.state.transmissionRenderTarget[S.id]),Ps.upload(R,Ql(Oe),un,ke)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ps.upload(R,Ql(Oe),un,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&bt.setValue(R,"center",X.center),bt.setValue(R,"modelViewMatrix",X.modelViewMatrix),bt.setValue(R,"normalMatrix",X.normalMatrix),bt.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ht=j.uniformsGroups;for(let Yt=0,Do=Ht.length;Yt<Do;Yt++){let Ri=Ht[Yt];Ne.update(Ri,en),Ne.bind(Ri,en)}}return en}function Du(S,G){S.ambientLightColor.needsUpdate=G,S.lightProbe.needsUpdate=G,S.directionalLights.needsUpdate=G,S.directionalLightShadows.needsUpdate=G,S.pointLights.needsUpdate=G,S.pointLightShadows.needsUpdate=G,S.spotLights.needsUpdate=G,S.spotLightShadows.needsUpdate=G,S.rectAreaLights.needsUpdate=G,S.hemisphereLights.needsUpdate=G}function Lu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(S,G,K){let j=Re.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Re.get(S.texture).__webglTexture=G,Re.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,G){let K=Re.get(S);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0};let Uu=R.createFramebuffer();this.setRenderTarget=function(S,G=0,K=0){N=S,E=G,I=K;let j=!0,X=null,pe=!1,Ae=!1;if(S){let Pe=Re.get(S);if(Pe.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Pe.__webglFramebuffer===void 0)ke.setupRenderTarget(S);else if(Pe.__hasExternalTextures)ke.rebindTextures(S,Re.get(S.texture).__webglTexture,Re.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Fe=S.depthTexture;if(Pe.__boundDepthTexture!==Fe){if(Fe!==null&&Re.has(Fe)&&(S.width!==Fe.image.width||S.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(S)}}let ze=S.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ae=!0);let Ve=Re.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ve[G])?X=Ve[G][K]:X=Ve[G],pe=!0):S.samples>0&&ke.useMultisampledRTT(S)===!1?X=Re.get(S).__webglMultisampledFramebuffer:Array.isArray(Ve)?X=Ve[K]:X=Ve,A.copy(S.viewport),D.copy(S.scissor),V=S.scissorTest}else A.copy($).multiplyScalar(P).floor(),D.copy(le).multiplyScalar(P).floor(),V=_e;if(K!==0&&(X=Uu),Ee.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&Ee.drawBuffers(S,X),Ee.viewport(A),Ee.scissor(D),Ee.setScissorTest(V),pe){let Pe=Re.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pe.__webglTexture,K)}else if(Ae){let Pe=G;for(let ze=0;ze<S.textures.length;ze++){let Ve=Re.get(S.textures[ze]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ze,Ve.__webglTexture,K,Pe)}}else if(S!==null&&K!==0){let Pe=Re.get(S.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pe.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(S,G,K,j,X,pe,Ae,Le=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe){Ee.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let ze=S.textures[Le],Ve=ze.format,Fe=ze.type;if(!Ie.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=S.width-j&&K>=0&&K<=S.height-X&&(S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(G,K,j,X,ge.convert(Ve),ge.convert(Fe),pe))}finally{let ze=N!==null?Re.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(S,G,K,j,X,pe,Ae,Le=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Re.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ae!==void 0&&(Pe=Pe[Ae]),Pe)if(G>=0&&G<=S.width-j&&K>=0&&K<=S.height-X){Ee.bindFramebuffer(R.FRAMEBUFFER,Pe);let ze=S.textures[Le],Ve=ze.format,Fe=ze.type;if(!Ie.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),S.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le),R.readPixels(G,K,j,X,ge.convert(Ve),ge.convert(Fe),0);let ht=N!==null?Re.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,ht);let wt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Eh(R,wt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(Je),R.deleteSync(wt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,G=null,K=0){let j=Math.pow(2,-K),X=Math.floor(S.image.width*j),pe=Math.floor(S.image.height*j),Ae=G!==null?G.x:0,Le=G!==null?G.y:0;ke.setTexture2D(S,0),R.copyTexSubImage2D(R.TEXTURE_2D,K,0,0,Ae,Le,X,pe),Ee.unbindTexture()};let Nu=R.createFramebuffer(),Fu=R.createFramebuffer();this.copyTextureToTexture=function(S,G,K=null,j=null,X=0,pe=null){pe===null&&(X!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=X,X=0):pe=0);let Ae,Le,Pe,ze,Ve,Fe,Je,ht,wt,vt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(K!==null)Ae=K.max.x-K.min.x,Le=K.max.y-K.min.y,Pe=K.isBox3?K.max.z-K.min.z:1,ze=K.min.x,Ve=K.min.y,Fe=K.isBox3?K.min.z:0;else{let fn=Math.pow(2,-X);Ae=Math.floor(vt.width*fn),Le=Math.floor(vt.height*fn),S.isDataArrayTexture?Pe=vt.depth:S.isData3DTexture?Pe=Math.floor(vt.depth*fn):Pe=1,ze=0,Ve=0,Fe=0}j!==null?(Je=j.x,ht=j.y,wt=j.z):(Je=0,ht=0,wt=0);let pt=ge.convert(G.format),Oe=ge.convert(G.type),Mt;G.isData3DTexture?(ke.setTexture3D(G,0),Mt=R.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ke.setTexture2DArray(G,0),Mt=R.TEXTURE_2D_ARRAY):(ke.setTexture2D(G,0),Mt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);let tt=R.getParameter(R.UNPACK_ROW_LENGTH),en=R.getParameter(R.UNPACK_IMAGE_HEIGHT),es=R.getParameter(R.UNPACK_SKIP_PIXELS),tn=R.getParameter(R.UNPACK_SKIP_ROWS),ks=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,vt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ve),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Fe);let bt=S.isDataArrayTexture||S.isData3DTexture,un=G.isDataArrayTexture||G.isData3DTexture;if(S.isDepthTexture){let fn=Re.get(S),Ht=Re.get(G),Yt=Re.get(fn.__renderTarget),Do=Re.get(Ht.__renderTarget);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let Ri=0;Ri<Pe;Ri++)bt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(S).__webglTexture,X,Fe+Ri),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Re.get(G).__webglTexture,pe,wt+Ri)),R.blitFramebuffer(ze,Ve,Ae,Le,Je,ht,Ae,Le,R.DEPTH_BUFFER_BIT,R.NEAREST);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Re.has(S)){let fn=Re.get(S),Ht=Re.get(G);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,Nu),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Fu);for(let Yt=0;Yt<Pe;Yt++)bt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,fn.__webglTexture,X,Fe+Yt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,fn.__webglTexture,X),un?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ht.__webglTexture,pe,wt+Yt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ht.__webglTexture,pe),X!==0?R.blitFramebuffer(ze,Ve,Ae,Le,Je,ht,Ae,Le,R.COLOR_BUFFER_BIT,R.NEAREST):un?R.copyTexSubImage3D(Mt,pe,Je,ht,wt+Yt,ze,Ve,Ae,Le):R.copyTexSubImage2D(Mt,pe,Je,ht,ze,Ve,Ae,Le);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else un?S.isDataTexture||S.isData3DTexture?R.texSubImage3D(Mt,pe,Je,ht,wt,Ae,Le,Pe,pt,Oe,vt.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(Mt,pe,Je,ht,wt,Ae,Le,Pe,pt,vt.data):R.texSubImage3D(Mt,pe,Je,ht,wt,Ae,Le,Pe,pt,Oe,vt):S.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,Je,ht,Ae,Le,pt,Oe,vt.data):S.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,Je,ht,vt.width,vt.height,pt,vt.data):R.texSubImage2D(R.TEXTURE_2D,pe,Je,ht,Ae,Le,pt,Oe,vt);R.pixelStorei(R.UNPACK_ROW_LENGTH,tt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,en),R.pixelStorei(R.UNPACK_SKIP_PIXELS,es),R.pixelStorei(R.UNPACK_SKIP_ROWS,tn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ks),pe===0&&G.generateMipmaps&&R.generateMipmap(Mt),Ee.unbindTexture()},this.initRenderTarget=function(S){Re.get(S).__webglFramebuffer===void 0&&ke.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ke.setTextureCube(S,0):S.isData3DTexture?ke.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ke.setTexture2DArray(S,0):ke.setTexture2D(S,0),Ee.unbindTexture()},this.resetState=function(){E=0,I=0,N=null,Ee.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var Tr=["Pistachio pines","Cocoa crossing","Winding wafers","Sugar rush","The brass owl","Lantern bay","Clockwork loft","Typewriter hall","Blackcurrant bells","Tempest crossing","Peppermint pass","Ice cream drift","The high wire","Crystal gallery","Aurora summit"],On=[36,44,48,48,58,50,54,54,56,64,55,60,60,66,76],rt=[0];On.forEach(i=>rt.push(rt.at(-1)+i));var He=(i,e,t)=>Math.max(e,Math.min(t,i)),at=(i,e,t)=>i+(e-i)*t,Be=i=>{let e=Math.sin(i*623.711+6172.94)*11612.723;return e-Math.floor(e)},Wt=(i,e,t)=>i>=e&&i<=t,si=(i,...e)=>e.includes(i),og=[["f8f0cd","94bf89","276344","114739","e2e7bc","aed5a3","cee39d"],["ffe1ae","f3ad58","dd7a37","582d22","fedd8d","85d6c7","f5c47d"],["e3f8fc","b6caff","98aaf4","66447f","d9e6ff","90e3e4","c8bafd"]],lg=["zxcvbnm","asdfghj","qwertyu","1234567","nm,./\u2190\u2192","ghjkl;\u21B5","tyuiop\u21B5","4567890"],Ao="abcdefghijklmnopqrstuvwxyz1234567890,./;\u2191\u2190\u2192\u21B5\u2726\u2318\u25C7\u2661\u2325\u21B9\u2193\u23CE",Et=[],cn=[],Ai=[],Er=(i,e,t,n,s={})=>cn.push({type:i,i:e,s:rt[e]+t,x:n,...s});for(let i=0;i<Tr.length;i++){let e=On[i],t=rt[i],n=Math.floor(i/5);for(let s=i===0?-5:0;s<e;s++){let r=s+t,a=s/e,o=s>=e-2||s<3,h=Math.min(1,s/8,(e-s)/7),l=o?4:3,f=0,c=!1,u=!1,p=!1;if(s>=3&&!o)switch(i){case 0:l=s<10?4:3;break;case 1:l=s<17?5:s<32?4:3,c=s===20||s===33;break;case 2:f=Math.round(Math.sin(a*Math.PI*3)*2.85*h),l=2;break;case 3:u=Wt(s,13,21)||Wt(s,30,34);break;case 4:c=si(s,15,33,44);break;case 5:l=Wt(s,18,34)?2:3,c=si(s,22,23,38);break;case 6:l=2,f=Wt(s,11,18)?-2:Wt(s,20,29)?1:Wt(s,31,39)?-1:0,c=si(s,19,30,40);break;case 7:l=3,f=Math.round(Math.sin(4*Math.PI*a)*2.3*h);break;case 8:u=Wt(s,21,29)||Wt(s,38,44),c=si(s,14,15);break;case 9:c=si(s,19,36,37,54),l=Wt(s,25,46)?2:3;break;case 10:c=si(s,13,14,28,29,40,41);break;case 11:l=2,f=Math.round(Math.sin(3*Math.PI*a)*3.1*h),c=si(s,20,33,48);break;case 12:l=Wt(s,13,42)?1:2,f=Wt(s,16,21)?1:Wt(s,27,33)?-1:0,c=si(s,23,38,47,48);break;case 13:u=Wt(s,11,22)||Wt(s,36,47),c=s===31||s===52;break;case 14:l=Wt(s,42,54)?2:3,c=si(s,18,19,37,38,60,61);break}p=s===0&&i>0;let v=Et[r]={s:r,i,mid:f,half:l,keys:[],skip:c,pad:p,split:u,lamps:!c&&s>3&&s<e-3&&(s%8===4||s===e-5)};if(c)continue;let _=lg[(r+16)%8];for(let m=-l;m<=l;m++){if(u&&m===0)continue;let d=Math.abs(m)===l,w=_[(m+10)%7]||"\u21B5";d&&(w=m<0?["\u2191","\u21E7","\u21B9","\u2318","\u2190","\u2325","\u2191","\u2661"][(r+16)%8]:["\u21B5","\u21B5","\u2192","\u2661","\u2192","\u2726","\u21B5","\u2193"][(r+16)%8]),w==="\u21E7"&&(w="\u2191");let b=i!==7&&i!==11&&(r+8)%8===6&&l>=3&&!u&&!p;if(b&&Math.abs(m)===1)continue;let y=b&&m===0?3:1;y===3&&(w="\u2726");let T=0,E=Be(r*31+m);i%5===1?T=d?1:E<.54?3:E<.72?1:0:i%5===2?T=d?3:Math.abs(m)%2?5:0:i%5===3?T=d?2:r%2?0:4:i%5===4?T=d?3:E<.24?1:0:T=d?r%3===0?3:2:E<.25?1:E<.39?4:E<.46?6:0,l>=3&&!d&&i%5===0&&Math.abs(m)===l-1&&(T=E<.35?3:1),y===3&&(T=2),p&&(w="\u2726"),v.keys.push({x:f+m,s:r,width:y,letter:Ao.indexOf(w),hex:p?"ffbd4f":og[n][T],dark:!p&&(T===3||n===0&&T===2),hit:-10})}if(s>=4&&s<e-3&&(s-4)%3===0){let m=f;u&&(m=2),i===0&&(m=s<10?0:s<14?-1:s<=22?-2:s<26?-1:0),i===1&&s<19&&(m=2),i===2&&(m=f),i%5===3&&!u&&(m=1),Ai.push({x:m,s:r,i,taken:!1})}}}var ft=(i,e,t,n,s=1.8)=>Er("wall",i,e,t,{n,h:s}),jt=(i,e,t,n,s)=>Er("roll",i,e,t,{range:n,pace:s}),ri=(i,e,t,n)=>Er("slide",i,e,0,{range:t,pace:n,n:3,h:1.8}),Xi=(i,e,t)=>Er("drop",i,e,t,{h:2.7,n:2});ft(0,17,0,1,.9);ft(0,17,1.5,2);ft(0,28,-2.5,2,.9);jt(1,11,-.5,2.4,1.85);ft(1,27,1.5,4);ft(2,12,3,2);ft(2,26,-2.5,2,.9);ft(2,38,1,2);jt(3,10,0,2.5,2);ri(3,26,2.6,1.7);jt(3,40,0,2.4,2.45);ft(4,9,1.5,4);ft(4,24,-1.5,4);jt(4,39,0,2.6,2.5);ft(4,50,0,5,.9);for(let i=5;i<=14;i++)switch(i){case 5:Xi(i,11,0),jt(i,30,0,2,2),ft(i,44,1,3);break;case 6:ft(i,14,-3,2),Xi(i,24,1.5),ft(i,36,.5,2),jt(i,46,0,2,2.25);break;case 7:ft(i,12,2,1,.9),ft(i,20,-3,2),ft(i,33,3,2),ri(i,46,2.4,2.3);break;case 8:ri(i,9,2.8,1.7),Xi(i,25,1.5),ri(i,34,2.8,2.1),jt(i,48,0,2.6,2);break;case 9:ft(i,11,-1,5),jt(i,26,0,2,2.3),ft(i,44,.5,4,.9),Xi(i,50,-1);break;case 10:jt(i,8,0,2.3,2.2),jt(i,21,-.5,2.3,2.5),ft(i,35,1,5),ri(i,48,2.65,2);break;case 11:ft(i,12,2,3),Xi(i,25,-2),jt(i,40,0,2,1.92),ft(i,54,2,3,.9);break;case 12:jt(i,9,0,2,2.45),ft(i,18,1,3,.9),ft(i,30,-1,3,.9),Xi(i,44,0),ri(i,53,2.7,2);break;case 13:ft(i,16,-2,3),jt(i,26,0,2.5,2.5),ft(i,41,2,3),ft(i,47,-2,3,.9),ri(i,59,2.6,2.32);break;case 14:ri(i,11,2.8,2.1),Xi(i,25,-1),ft(i,32,1.5,4),jt(i,46,0,1.9,2.35),ft(i,54,-.5,4,.9),ri(i,68,2.6,2.5);break}for(let[i,e]of[[4,[[11,1],[19,1.5],[28,-1],[37,-1],[48,-1]]],[9,[[13,-1],[21,2],[31,-2],[41,2],[50,-1],[58,-1]]],[14,[[9,-1],[16,-2],[23,0],[34,1],[40,1],[49,-1],[58,-1],[68,-1]]]])for(let[t,n]of e)Er("strike",i,t,n,{n:2,h:.73});for(let i of cn)i.i>=5&&i.type==="wall"&&i.h<1&&(i.type="spindle"),i.i>=6&&(i.type==="slide"||i.type==="wall")&&i.h>1&&(i.type="rotor");for(let i of Ai)cn.some(e=>e.s===i.s&&e.type==="wall"&&Math.abs(e.x-i.x)<e.n*.5)&&(i.x=Et[i.s].mid+cg(i.s)*Math.min(Et[i.s].half,2));function cg(i){return cn.find(e=>e.s===i).x>Et[i].mid?-1:1}for(let i of cn)i.cx=i.x,i.y=0;function su(i){for(let e of cn)e.range&&(e.cx=e.x+Math.sin(i*e.pace+e.s*.61)*e.range),e.type==="drop"&&(e.y=He((Math.sin(i*2.32+e.s*.842)+.1)*7.5,0,4))}function hn(i,e){let t=Et[Math.round(e)];if(!t||t.skip)return null;for(let n of t.keys)if(Math.abs(n.x-i)<=n.width*.5)return n;return null}for(let i=0;i<6;i++){let e=rt.at(-1)+i;Et[e]={...Et[rt[1]],i:14,s:e,keys:Et[rt[1]].keys.map(t=>({...t,s:e}))}}var ru=[];for(let i of Et){if(!i.skip||Et[i.s-1].skip)continue;let e=i.s+1;for(;Et[e].skip;)e++;let t=Et[i.s-1],n=Et[e],s={lip:i.s-.5,end:e-.5,stage:i.i};t.takeoff=n.landing=s,ru.push(s)}function Ls(i){if(!i.belt)return ru.find(e=>e.stage===i.stage&&e.end>i.s-.6&&e.lip<i.s+14)}function Yl(i,e){let t=rt.findIndex(a=>a>i)-1;if(![2,6,10,12].includes(t))return 0;let n=i-rt[t],s=On[t],r=He(Math.min(n,s-n)/5,0,1);return t===2?2.65*Math.sin(n*Math.PI/s)**2:t===6?r*.83*Math.sin(.339*n):t===12?r*(.7*Math.cos(.25*n+e*.66)+.831*Math.sin(.24*n)):r*.69*Math.sin(.265*n)}var Zl={1:"CocoaHall",6:"ClockHall",7:"ClockHall",11:"CrystalHall",13:"CrystalHall"};function au(i,e){let t=new mt(new pn(17,55,90,229),new yt({uniforms:e,vertexShader:`
 uniform float wind;
 varying vec3 P;
 void main(){
   vec4 pt=modelMatrix*vec4(position,1.);
   pt.y+=.106*sin(pt.x*2.1+wind+sin(pt.z+wind))+.077*sin(pt.z*2.03+wind*2.3);
   P=pt.xyz;
   gl_Position=projectionMatrix*viewMatrix*pt;
 }`,fragmentShader:`
 varying vec3 P;uniform float wind;uniform sampler2D mossy_rock_nor_gl;
 void main(){
   vec3 n=texture2D(mossy_rock_nor_gl,P.xz*.065+vec2(.0,wind*.031)).xyz;
   vec3 m=texture2D(mossy_rock_nor_gl,P.zx*.112+vec2(.0,wind*.027)).xyz;
   vec3 N=normalize(vec3(.55*(n.r+m.g-1.),1.,.36*(n.g+m.r-1.)));
   vec3 R=reflect(normalize(P-cameraPosition),N);
   vec3 color=mix(vec3(.192,.043,.016),vec3(.638,.261,.096),clamp(R.y,0.,1.));
   color+=vec3(1.,.823,.48)*(.4*pow(max(0.,R.x*.6+R.y*.8),14.)+.83*pow(max(0.,-.76*R.z+.65*R.y),55.));
   color*=.52+.48*smoothstep(1.72,4.25,abs(P.x));
   gl_FragColor=vec4(color,1.);
 }`}));return t.rotation.x=-Math.PI/2,i.add(t),(n,s,r,a)=>{if(t.visible=!1,!s.belt)for(let[o,h]of Object.entries(Zl)){let l=+o,f=rt[l],c=f+On[l];if(f-s.s>34||c+5<s.s)continue;let u=l===6?3:l===11?15:5,p=l===6?32:c-f-3;for(let v=u;v<p;v+=6){let _=-f-v;if(!(_>-s.s+6||_<-s.s-47)){n(h,0,0,_);for(let m of[-1,1]){let d=l===1?16748824:l<10?16757046:7661567;a(1,6.37*m,3.4,_-2.49,3.8,d,.872),l===1&&n("Bonbon",7.28*m,1.94,_,1.31,-m*1.21,m*.48),(l===6||l===7)&&n("Rotor",7.187*m,2.22,_,2.417,-m*1.57,r*.657*m),l>10&&n("Snowflake",6.83*m,2.64,_,1.19,m*1.51,r*.44*m)}}}l===1&&(t.visible=!0,t.position.set(0,-1.72,-f-On[1]/2))}}}function ou(i){let e=[],t=new fr(1,5),n=0;function s(){let r=new yt({depthWrite:!1,transparent:!0,uniforms:{life:{value:0},hot:{value:1}},vertexShader:`
   uniform float life;varying vec3 point,N,V;
   void main(){
     point=position;
     float bend=sin(6.*point.y+life*5.)*cos(7.*point.z+life*6.)*sin(5.*point.x-life*9.);
     vec4 p=modelViewMatrix*vec4(position*(1.+.17*bend),1.);
     N=normalMatrix*normal;V=-p.xyz;
     gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
    uniform float life,hot;
    varying vec3 point,N,V;
    float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float flow(vec3 v){
     vec3 q=floor(v),w=fract(v);w=w*w*(3.-2.*w);
     vec3 x=vec3(1,0,0),y=vec3(0,1,0),z=vec3(0,0,1);
     return mix(mix(mix(hash(q),hash(q+x),w.x),mix(hash(q+y),hash(q+y+x),w.x),w.y),
      mix(mix(hash(q+z),hash(q+z+x),w.x),mix(hash(q+y+z),hash(q+y+z+x),w.x),w.y),w.z);
    }
    void main(){
     vec3 p=point*(3.35+life*1.7);p.y-=life*3.74;
     float n=flow(p)*.52+flow(p*2.28)*.29+flow(p*4.43)*.146+flow(p*11.68)*.081;
     float f=max(0.,dot(normalize(N),normalize(V)));
     float heat=n*1.64+f*.32-life*1.34;
     vec3 smoke=mix(vec3(.076,.081,.132),vec3(.46,.29,.264),n);
     vec3 col=mix(smoke,mix(vec3(.078,.317,.823),vec3(.979,.16,.023),hot),smoothstep(.04,.439,heat));
     col=mix(col,mix(vec3(.191,.996,1.),vec3(1.,.761,.069),hot),smoothstep(.365,.743,heat));
     col=mix(col,vec3(1.,.976,.77),smoothstep(.739,1.017,heat));
     float a=smoothstep(.2,.467,n+.14*f-life*.48)*smoothstep(.0,.32,f);
     gl_FragColor=vec4(col,a*(1.-smoothstep(.36,.93,life)));}
   `}),a=new mt(t,r);return a.renderOrder=1,i.add(a),a}return{reset(){for(let r of e)r.visible=!1;n=0},burst(r,a,o,h,l,f){let c=e[n]||s();e[n++]=c,c.visible=!0,c.position.set(r,a+h*.31,o),c.scale.setScalar(h),c.material.uniforms.life.value=l,c.material.uniforms.hot.value=+f}}}var{sin:wn,cos:qi,PI:lu}=Math,Yi=(i,e,t)=>new W(i,e,t);function cu(i,e,t,n){let s=ou(i),r=n?2200:7500,a=new Float32Array(r*6);for(let F=0;F<r;F++)for(let U=0;U<6;U++)a[F*6+U]=U%3===0?F:U%3===1?U>2?1:0:Be(F);let o=new St;o.setAttribute("position",new nt(a,3));let h=new or(o,new yt({uniforms:t,depthWrite:!1,transparent:!0,blending:ti,vertexShader:`
   uniform float wind;
   varying float visibility;
   float hash(float x){return fract(sin(x)*4853.43);}
   void main(){
    float i=position.x;
    vec3 vol=vec3(23.,13.,25.);
    vec3 world=vec3(hash(i*7.),hash(i*.46),position.z)*vol;
    world=mod(world+vec3(-4.2,-22.-hash(i*2.)*7.,2.)*wind-vec3(cameraPosition.x,0.,cameraPosition.z),vol);
    world+=vec3(cameraPosition.x-11.5,-2.,cameraPosition.z-22.);
    world+=vec3(.087,.54,-.046)*position.y*(.35+.75*position.z);
    vec4 pt=viewMatrix*vec4(world,1.);
    visibility=smoothstep(.76,4.,-pt.z)*(1.-smoothstep(7.,22.,-pt.z))*(.18+.25*position.z)*position.y;
    gl_Position=projectionMatrix*pt;
   }`,fragmentShader:"varying float visibility;void main(){gl_FragColor=vec4(.646,.849,1.,visibility);}"}));h.frustumCulled=!1,h.renderOrder=3,i.add(h);let l=new $t,f=[];i.add(l);let c=new St,u=new Float32Array(6e3*3),p=new Float32Array(6e3*4),v=new nt(u,3),_=new nt(p,4);c.setAttribute("position",v),c.setAttribute("color",_);let m=new Kt({vertexColors:!0,transparent:!0,side:Nt,depthWrite:!1,blending:ti,forceSinglePass:!0}),d=new mt(c,m);d.frustumCulled=!1,d.renderOrder=3,l.add(d);let w=0;function b(F,U,z,P,H=1){if(w>5990)return;let ne=U.x-F.x,$=U.y-F.y,le=Math.max(.001,Math.hypot(ne,$));for(let _e of[0,1,2,1,2,3]){let Q=(_e%2-.5)*z,de=_e<2?F:U;v.setXYZ(w,de.x-$/le*Q,de.y+ne/le*Q,de.z),_.setXYZW(w++,P[0],P[1],P[2],H)}}let y=[.36,.77,1],T=[1,.314,.044],E=[1,.98,.831];function I(F,U,z,P,H,ne=.064,$=!1){let le=$?9:27,_e=F;for(let Q=1;Q<=le;Q++){let de=Q/le,Z=Math.floor(z*16)*37+Q+P*103,Y=F.clone().lerp(U,de),ue=wn(lu*de)*ne*($?9:17);Y.x+=(Be(Z)-.5)*ue,Y.y+=(Be(Z+11)-.5)*ue*.61,b(_e,Y,ne*7,H,.105),b(_e,Y,ne*2.7,H,.48),b(_e,Y,ne,E,.99),!$&&Q%6===2&&I(Y,Y.clone().add(Yi((Be(Z)-.5)*3.6,-1.71,1.13)),z,Z,H,ne*.364,!0),_e=Y}}let N=new dr(.914,1,64);for(let F=0;F<10;F++){let U=new mt(N,new Kt({transparent:!0,depthWrite:!1,side:Nt,blending:ti}));i.add(U),f.push(U)}let M=0;function x(F,U,z,P,H,ne,$=lu/2){let le=f[M++];le&&(le.visible=!0,le.position.set(F,U,z),le.scale.setScalar(P),le.rotation.x=$,le.material.color.set(H),le.material.opacity=ne)}function A(F,U,z,P,H,ne){if(P<0||P>1)return;let $=1-P,le=H*(1-$*$),_e=ne?16740641:4773887;s.burst(F,U,z,H*(.12+le/H*.73),P,ne),x(F,U,z,le*1.52,_e,$*.94),x(F,U,z,le*.82,16773052,$*$,.24),e(1,F,U,z,2.21*H,16776150,.48*$**4),e(1,F,U,z,3.6*H,_e,.58*$*$);for(let Q=0;Q<(n?72:147);Q++){let de=Q*2.399,Z=Be(4*Q+8)*2-1,Y=(.47+Be(Q*13)*.87)*Math.sqrt(1-Z*Z),ue=qi(de)*Y,Se=wn(de)*Y,he=le*(.68+Be(Q)*.43),De=F+ue*he,we=U+Z*he+H*(P*.81-P*P*.67),R=z+Se*he,Xe=He(P*8,0,1),Ce=Q%4?_e:16770454;e(0,De,we,R,H*$*(.022+.059*Be(Q)),Ce,.86*$*Xe),Q%4===0&&b(Yi(De,we,R),Yi(De+ue*H*.39*$,we+Z*H*.32*$,R+Se*H*.37*$),H*$*.014,ne?T:y,$*Xe),Q%5===2&&e(1,De,we,R,H*$*.613,Ce,.48*$*Xe)}}let D=-1,V=null,O=new Map;return(F,U,z,P,H,ne)=>{w=0,M=0,s.reset();for(let de of f)de.visible=!1;let $=U.stage===9,le=U.stage%5===4&&!U.belt;h.visible=$&&!H;let _e=U.stage===4,Q=0;if((U.stage!==D||U.fresh||U.s<rt[U.stage]+.05)&&(O.clear(),V=null,D=U.stage),le){let de=U.s-rt[U.stage],Z=_e?-1:1,Y=wn(z*.93)*1.77,ue=3.3+.41*wn(z*2.37),Se=-U.s-12.7-.9*qi(z*1.56),he=_e?1.91:1.84,De=.215*wn(z*.76);if(U.cleared){V||(V={t:z,x:Y,y:ue,z:-U.s-6.57});let we=(z-V.t)*1.042;if(!H){A(V.x,V.y,V.z,we,5.82,_e);for(let R of[-1,1])A(V.x+3.63*R,V.y+.27*R,V.z+1.46,we-.143,3.466,!_e);Q=.36*Math.exp(-we*5.8)}}else{if(_e){F("Owl",Y,ue,Se,he,De,.093*wn(z*2.9),.18);for(let we of[-1,1]){let R=.42*wn(z*4.76)+.04;F("Wing",Y+we*he*.814,ue+.112,Se-.08-we*De,we*he,De,R*we,.084,he,he),e(1,Y+.86*we,ue+.29,Se+1.63,1.91,16741142,.74)}}else{F("Wyrm",Y,ue,Se,he,De,.11*wn(z*2.3),.193);for(let we=0;we<21;we++){let R=we*.324,Xe=1-.031*we,Ce=Y+(.8+R*.47)*1.74*wn(z*1.43-R),Ie=ue+.82*R*qi(z*1.23-R*.82);F("Scale",Ce,Ie,Se-1.26-we*1.36,1.62*Xe,.71*qi(z*1.43-R),.24*wn(z-R),-.31*qi(z-R))}for(let we of[-1,1])e(1,Y+.93*we,ue+.15,Se+1.49,1.71,1620735,.89)}for(let we of cn){if(we.type!=="strike"||we.i!==U.stage)continue;let R=we.s-U.s;if(R<-6||R>13)continue;let Xe=Yi(Y,ue-.33,Se+1),Ce=Yi(we.cx,.176,-we.s),Ie=_e?16734986:4771839;if(R>1.15){x(Ce.x,.081,Ce.z,1.18+.09*qi(z*12),Ie,.93),x(Ce.x,.083,Ce.z,.841,16733479,.88);for(let Ee=0;Ee<18;Ee++){let Ke=Ee*.349;e(1,Ce.x+1.03*qi(Ke),.131,Ce.z+.55*wn(Ke),.51,16726037,.841)}e(1,Xe.x,Xe.y,Xe.z,He(6-R,0,4),Ie,.76)}else{O.has(we.s)||O.set(we.s,z);let Ee=z-O.get(we.s);!H&&R>-.65&&(I(Xe,Ce,z,we.s,_e?T:y,.094),e(1,Ce.x,.74,Ce.z,3.427,Ie,.89),Q=Math.max(Q,.26*Math.exp(-Ee*12))),x(Ce.x,.075,Ce.z,1.014,Ie,.91),H?e(1,Ce.x,.45,Ce.z,1.92,Ie,.91):A(Ce.x,.48,Ce.z,Ee*1.46,1.62,_e)}}}if($&&!H){let we=z%2.8;if(we<.435){let R=Math.floor(z/2.8)%2?1:-1;I(Yi(R*11,12,-U.s-23),Yi(R*6.9,-1,-U.s-16),z,7,y,.124),Q=Math.max(Q,.294*Math.exp(-we*8))}for(let R=0;R<113;R++){let Xe=-U.s+3-Be(R-364)*13,Ce=Be(R+14)*6-3,Ie=(z*1.63+Be(R))%1;Ie<.117&&e(0,Ce,.066+Ie*.83,Xe,.05,11922943,.84)}}}t.storm.value.set(+$,Q,0),c.setDrawRange(0,w),d.visible=!!w,v.needsUpdate=_.needsUpdate=!0}}function hg(){let e=new Float32Array(262144),t=24707,n=a=>a*a*(3-2*a);for(let a=4;a<=64;a*=2){let o=Float32Array.from({length:a*a*a},()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296-.5),h=a-1,l=.88*(4/a)**.94;for(let f=0,c=0;f<64;f++){let u=f*a/64,p=Math.floor(u),v=n(u-p);for(let _=0;_<64;_++){let m=_*a/64,d=Math.floor(m),w=n(m-d),b=(d+a*p)*a,y=((d+1&h)+a*p)*a,T=(d+a*(p+1&h))*a,E=((d+1&h)+a*(p+1&h))*a;for(let I=0;I<64;I++,c++){let N=I*a/64,M=Math.floor(N),x=n(N-M),A=M+1&h;e[c]+=l*((1-v)*((1-w)*(o[b+M]*(1-x)+o[b+A]*x)+w*(o[y+M]*(1-x)+o[y+A]*x))+v*((1-w)*(o[T+M]*(1-x)+o[T+A]*x)+w*(o[E+M]*(1-x)+o[E+A]*x)))}}}}let s=new Uint8Array(4096*64*2);for(let a=0;a<e.length;a++){let o=a&63,h=a>>6&63,l=a>>12,f=c=>e[(o-c&63)+64*(h+c&63)+4096*(l-c&63)];s[2*a]=He((.5+e[a])*255,0,255),s[2*a+1]=He((.5+2.38*(e[a]-.6*f(1)-.4*f(3)))*255,0,255)}let r=new Ms(s,64,64,64);return r.format=xr,r.magFilter=r.minFilter=on,r.wrapS=r.wrapT=r.wrapR=_i,r.needsUpdate=!0,r}function hu(i,e,t){let n=new yi,s=new wi(-1,1,1,-1,0,2),r=new zt(4,4,{depthBuffer:!1}),a={storm:{value:new W},volume:{value:hg()},axes:{value:new Ge},origin:{value:new W},clock:{value:0},zone:{value:new W(1,0,0)},aspect:{value:new Qe}},o=new yt({uniforms:a,depthWrite:!1,depthTest:!1,vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  precision highp sampler3D;
  uniform sampler3D volume;
  uniform vec3 origin,zone,storm;
  uniform vec2 aspect;
  uniform mat3 axes;
  uniform float clock;
  varying vec2 p;
  float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
  vec3 palette(vec3 a,vec3 b,vec3 c){return a*zone.x+b*zone.y+c*zone.z;}
  void main(){
   vec3 ray=normalize(axes*vec3(p*aspect,-1.));
   vec3 sun=normalize(vec3(-.282,.042,-1.));
   float h=ray.y;
   float d=distance(ray,sun);
   float hgt=smoothstep(-.23,.205,h);
   vec3 high=palette(vec3(.087,.623,.812),vec3(.034,.079,.276),vec3(.037,.167,.354));
   vec3 horizon=palette(vec3(.89,.944,.797),vec3(.68,.274,.51),vec3(.955,.643,.735));
   vec3 sky=mix(horizon,high,smoothstep(-.16,.113,h));
   sky+=vec3(.79,.353,.06)*exp(-d*5.6)*zone.x;
   sky+=vec3(.25,.07,.025)*exp(-d*12.)*(1.-zone.y);
   sky+=vec3(.87,.757,.56)*(1.-zone.y)*smoothstep(.0,.009,.037-d);
   sky+=vec3(1.,.55,.21)*(1.-zone.y)*.068/(.26+14.*d);
   vec2 projected=ray.xy/max(.23,-ray.z);
   vec2 star=projected*88.;
   float sparkle=hash(floor(star));
   sky+=step(.969,sparkle)*.744*exp(-length(fract(star)-.5)*9.)*(zone.y+zone.z)*hgt*(.7+.3*sin(370.*sparkle+clock*2.));
   float moon=distance(ray,normalize(vec3(.311,.064,-1.)));
   float inner=distance(ray,normalize(vec3(.292,.076,-1.)));
   sky+=zone.y*(vec3(.38,.55,.89)*exp(-moon*19.)+vec3(1.,.798,.514)*smoothstep(.0,.004,.057-moon)*smoothstep(.058,.063,inner));
   float ribbon=sin(projected.x*8.+1.+sin(projected.x*4.)+clock*.08);
   float band=h-.031-.045*ribbon-.041*sin(projected.x*5.);
   sky+=zone.z*vec3(.06,.71,.48)*exp(-abs(band)*14.)*(.76+.21*sin(195.*projected.x+clock)+.06*cos(projected.x*337.));
   vec3 shadow=palette(vec3(.241,.468,.558),vec3(.105,.128,.392),vec3(.22,.314,.681));
   vec3 mid=palette(vec3(.82,.891,.852),vec3(.387,.338,.656),vec3(.662,.686,.94));
   vec3 light=palette(vec3(1.,.958,.836),vec3(.945,.658,.677),vec3(1.,.88,.882));
   vec3 sum=vec3(0.);float trans=1.;
   vec3 eye=origin+vec3(clock*.83,0.,0.);
   float noise=hash(gl_FragCoord.xy);
   // World-space banks to either side and a second layer well below the path.
   for(int i=0;i<34;i++){
    float a=(float(i)+.32*noise);
    float dist=10.+a*(1.26+.079*a);
    vec3 at=eye+dist*ray;
    float bank=smoothstep(8.,44.,abs(at.x));
    float thick=1.-smoothstep(.12,1.12,abs(at.y+15.)/(16.+bank*21.));
    float mask=bank*.54+smoothstep(4.,25.,-at.y)*.43;
    if(thick<.025||mask<.024)continue;
    vec3 tc=(at+vec3(12.78,8.23,37.66))*vec3(.015,.018,.014);
    vec2 n=texture(volume,tc).rg;
    float density=thick*.32+n.r*.785+mask*.56-.893;
    if(density>-.085){
     float detail=texture(volume,tc*3.28).r;
     density+=(detail-.5)*.21;
     float opacity=smoothstep(0.,.26,density)*.92;
     float exposure=clamp(.485+1.14*(n.g-.5)+at.y*.009-.39*density+.24*exp(-3.1*d),.0,1.);
     vec3 cloud=mix(shadow,mid,smoothstep(.0,.53,exposure));
     cloud=mix(cloud,light,smoothstep(.45,.96,exposure));
     cloud+=vec3(.35,.151,.027)*exp(-d*4.)*zone.x;
     cloud=mix(cloud,horizon,.22*smoothstep(52.,144.,dist));
     sum+=cloud*trans*opacity;
     trans*=1.-opacity;
     if(trans<.017)break;
    }
   }
   sky=mix(sky,shadow,smoothstep(.22,.73,-h)*.91);
   vec3 rgb=sum+trans*sky;
   rgb+=zone.x*(vec3(.155,.1,.05)*exp(-d*12.)+vec3(.6,.57,.47)*(1.-smoothstep(.03,.034,d)));
   if(storm.x>0.){
    vec2 cloud=texture(volume,vec3(ray.xy*vec2(.7,1.4)+vec2(clock*.013,.8),ray.z*.52+clock*.008)).rg;
    vec3 thunder=vec3(.012,.034,.133)+vec3(.236,.348,.47)*smoothstep(.04,.95,cloud.x+.172*cloud.y);
    thunder+=vec3(.06,.119,.106)*(1.-smoothstep(-.14,.112,h));
    rgb=mix(rgb,thunder,.81*storm.x);
   }
   rgb+=storm.y*vec3(.47,.66,1.);
   gl_FragColor=vec4(rgb+.02*(noise-.5),1.);
 }`});n.add(new mt(new pn(2,2),o));let h=new mt(new pn(2,2),new yt({uniforms:{cloud:{value:r.texture}},depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 tc;void main(){tc=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:"varying vec2 tc;uniform sampler2D cloud;void main(){gl_FragColor=texture2D(cloud,tc);}"}));h.layers.enable(1),h.frustumCulled=!1,h.renderOrder=-100,e.add(h);let l=a.zone.value,f=new W,c=-1,u=-1;return(p,v,_,m,d,w,b)=>{a.storm.value.copy(b),f.set(+(m===0),+(m===1),+(m===2)),c===-1||w?l.copy(f):l.lerp(f,1-Math.exp(-_*3.6));let y=Math.round(405*d/Math.sqrt(Math.max(1,t.aspect/1.7))),T=Math.round(y*t.aspect);if((T!==r.width||y!==r.height)&&(r.setSize(T,y),u=-1),v>=u&&m===c&&!p.loss&&b.y<.04&&v-u<(d<.8?.067:.034))return;u=v,c=m;let E=Math.tan(t.fov*Math.PI/360);t.updateMatrixWorld(),a.axes.value.setFromMatrix4(t.matrixWorld),a.aspect.value.set(t.aspect*E,E),a.origin.value.copy(t.position),a.clock.value=w?0:v,i.setRenderTarget(r),i.render(n,s),i.setRenderTarget(null)}}function uu(i,e,t,n,s,r){let a=s<.94,o=a||r<.85,h=n===2,l=["Citadel","TeaHouse","IcePalace"][n],f=h?"Evergreen":n===1?"Blossom":"Fir";if(h)for(let c=Math.floor(e.s/42);c<=e.s/42+2;c++)for(let u of[-1,1])i("Alps",u*(67+Be(c+u)*15),-27,-c*42-76,20,c*.7,0,0,21+Be(c)*7,17);for(let c of[1,-1]){let u=c<0?28:0,p=Math.floor((e.s-u-42)/68);for(let v=p;v<=p+3;v++){let _=-62-v*68-u,m=11.8+Be(20*v+c)*2;if(_>-e.s+10||_<-e.s-127||Math.abs(-e.s-_)<(a?58:15))continue;let d=c*(42.6+Be(v*18)*4),w=-6.25+Be(v*44+c)*3,b=.67*v;if(i("Islet",d,w,_,m,b,0,0,m*.99,m*.86),i(l,d,w+.27,_,m*.701,b,0,0,m*(n===1?.58:.64),m*.74),n===1)for(let T of[-1,1])i(l,d+c*T*m*.55,w,_-3.8,3.66,.1,0,0,4.3,3.66);for(let T=0;T<(n?7:o?6:12);T++){let E=T*2.4,I=d+m*.868*Math.cos(E),N=_+m*.76*Math.sin(E);i(f,I,w+.02,N,(h?3.82:n?2.32:3.6)+Be(5*T+v)*3.16,E)}i("Viaduct",d+c*19,w+.68,_+3,12,-.22*c,0,0,9.4,8),i("Cascade",d-c*m*.46,w+.52,_+m*.971,1.8,-c*.37,0,0,m*2.41,7);let y=d-c*(7.2+Be(v)*3);i("Islet",y,w-3.84,_-24,5.3,2.9),i(l,y,w-3.72,_-24,3.9,1),i("Cascade",y,w-3.64,_-18.02,.85,0,0,0,11,1)}}for(let c=Math.floor(e.s/19);c<=e.s/19+3;c++){let u=c%2===0?-1:1,p=-c*19-21,v=u*(a?8.6+Be(c)*2:14.95+2.1*Be(c+5)),_=-5.51+Be(49*c)*1.54;if(Math.abs(v-e.x)-5>(-e.s-p+6)*s*.61)continue;let m=3.52+Be(c+2)*.64;if(i("Islet",v,_,p,m,c+.32,0,0,4.9,3.27),n)i(f,v,_,p,4.73+Be(49*c)*1.67,c*.81),i(f,v-1.96,_,p-1,2.11,c+.4);else{let d=5.98+1.74*Be(42*c);i("Maple",v-u*.82,_,p+1.05,d,c*2.4-.28,0,0,d*.972,d),i("Fir",v+u*2.04,_,p-1.6,6.2+Be(c)*1.58,c),i("Fir",v-u*1.48,_,p-1.97,3.2+Be(c*3)*1.8,c*.27),o||i("Oak",v+u*1.83,_,p+1.32,2.63,c*.17)}}}var fu=`
uniform vec4 expression;
uniform float wind;
uniform sampler2D cliff_side_Diffuse,cliff_side_nor_gl,mossy_rock_Diffuse,mossy_rock_nor_gl;
uniform sampler2D fabric_leather_02_nor_gl,knitted_fleece_nor_gl;
float saturate1(float x){return clamp(x,0.,1.);}
float mottling(vec2 uv){
 vec2 b=floor(uv),t=fract(uv);t=t*t*(3.-2.*t);
 return mix(mix(grain(b),grain(b+vec2(1,0)),t.x),mix(grain(b+vec2(0,1)),grain(b+1.),t.x),t.y);
}
vec3 triSample(sampler2D tex,vec3 p,vec3 m){
 return texture2D(tex,p.zy).rgb*m.x+texture2D(tex,p.xz).rgb*m.y+texture2D(tex,p.xy).rgb*m.z;
}
vec3 detailNormal(vec3 N,vec3 pos,vec2 uv,vec2 delta){
 vec3 dx=dFdx(pos),dy=dFdy(pos);
 vec2 du=dFdx(uv),dv=dFdy(uv);
 vec3 a=cross(dy,N),b=cross(N,dx);
 vec3 T=a*du.x+b*dv.x,B=a*du.y+b*dv.y;
 float s=inversesqrt(max(1.e-21,max(dot(T,T),dot(B,B))));
 return normalize(N+(delta.x*T+delta.y*B)*s);
}
float pad(vec2 p,vec2 radii){
 vec2 r=p/radii;return exp(-dot(r,r));
}
float line(vec2 p,vec2 a,vec2 b){
 vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));
}
vec3 muzzle(vec3 col,vec3 pos,float detail){
 vec2 p=vec2(abs(pos.x),pos.y-.145);
 float joy=expression.x,shock=expression.y,ouch=expression.z;
 float cheek=pad(p-vec2(.219,.01),vec2(.076,.046));
 col=mix(col,vec3(1.,.505,.295),cheek*(.615+joy*.17+detail*.21));
 float spots=min(length(p-vec2(.185,.009)),min(length(p-vec2(.216,.021)),length(p-vec2(.242,.004))));
 col=mix(col,vec3(.63,.29,.138),.72*(1.-smoothstep(.003,.009,spots)));
 col+=.028*pad(p-vec2(.043,.002),vec2(.073,.049));
 col*=1.-.107*pad(p-vec2(.135,.103),vec2(.083,.097));
 col*=1.-.17*pad(p-vec2(.002,.012),vec2(.049,.023));
 if(p.x<.106 && abs(p.y)<.081){
  float width=.067+joy*.018-shock*.032-ouch*.017;
  float x=clamp(p.x/width,0.,1.);
  float joinY=-.012+ouch*.004;
  float upper=joinY+sin(x*3.14159)*mix(-.011,.007,max(shock,ouch))+(.006+joy*.008-ouch*.027)*x*x;
  float aperture=(.005+.051*joy+.047*shock+.009*ouch)*sqrt(max(0.,1.-x*x));
  float bottom=upper-aperture;
  float d=length(vec2(max(0.,p.x-width),p.y-clamp(p.y,bottom,upper)));
  d=min(d,line(p,vec2(0.,.01),vec2(0.,joinY)));
  float aa=clamp(.54*fwidth(p.y),.002,.008);
  float mask=1.-smoothstep(.005-aa,.005+aa,d);
  vec3 inner=mix(vec3(.156,.051,.084),vec3(.37,.124,.126),smoothstep(-.04,.002,p.y));
  float tongue=1.-smoothstep(.026,.033,length((p-vec2(.008,-.068))*vec2(.68,1.)));
  inner=mix(inner,vec3(1.,.42,.369),tongue*smoothstep(.002,.012,p.y-bottom));
  float teeth=(1.-smoothstep(.011,.016,abs(p.x-.013)))*(1.-smoothstep(.01,.015,abs(p.y-upper+.005)));
  inner=mix(inner,vec3(1.,.984,.895),teeth*joy*smoothstep(.001,.006,upper-p.y));
  col=mix(col,inner,mask);
 }
 return col;
}`,du=`
 #ifdef ROCK
  vec3 weights=pow(abs(N),vec3(4.));weights/=max(.01,weights.x+weights.y+weights.z);
  vec3 p=P*vec3(.21,.18,.21);
  float patchiness=mottling(P.xy*.53+P.z*.37);
  float greenery=smoothstep(.85,1.17,base.g/(base.r+.004))*.65+.45*smoothstep(-.59,.17,local.y+.31*patchiness-.13+.095*N.y);
  float moss=saturate1(greenery);
  vec3 stone=triSample(cliff_side_Diffuse,p,weights);
  vec3 lichen=triSample(mossy_rock_Diffuse,p*1.38,weights);
  vec3 rockN=triSample(cliff_side_nor_gl,p,weights);
  vec3 mossN=triSample(mossy_rock_nor_gl,p*1.38,weights);
  vec2 slope=mix(rockN,mossN,moss).rg-.5;
  vec3 perturbed=normalize(N+vec3(slope.x,slope.y,slope.x*.79)*1.73);
  float sunward=max(0.,dot(perturbed,L));
  float cracks=smoothstep(.21,.598,stone.r);
  vec3 color=mix(stone*vec3(.715,.812,.804)*(.77+.29*cracks),lichen*vec3(.83,1.17,.61),moss);
  color*=.62+base*1.16;
  vec3 light=vec3(.5,.567,.648)+.27*perturbed.y+1.18*sun*sunward;
  col=color*light*ambient+.046*vec3(.69,.94,1.)*pow(f,2.);
  if(shine>.05){
   col=base*(.71+1.08*sunward+.42*N.y+patchiness*.37);
   col+=sun*.065*max(0.,dot(-N,L));
  }
  col*=.7+.3*smoothstep(-1.2,.0,local.y);
 #endif
 #ifdef WATER
  float streaks=mottling(vec2(P.x*9.+P.z*4.,P.y*.53+wind*3.));
  float froth=mottling(vec2(P.x*5.,P.y*.96+wind*5.));
  col=mix(vec3(.138,.543,.565),vec3(.771,1.,.986),streaks*.74+froth*.46);
  col+=.34*pow(froth,3.)+.29*pow(streaks,5.);
 #endif
 #if defined(BAKED) || defined(CANDY)
  vec2 uv=local.xy+local.z*vec2(.736,.437);
  vec2 rough=texture2D(fabric_leather_02_nor_gl,uv*.72).rg-.5;
  float variation=mottling(uv*19.)-.5;
  float fine=mottling(uv*107.)-.5;
  vec3 R=reflect(-V,N);
  #ifdef BAKED
   float shell=smoothstep(.096,.136,abs(local.y));
   float speck=grain(floor(uv*262.));
   float pit=smoothstep(.13,.41,fine);
   vec3 M=detailNormal(N,P,uv,rough*2.2*shell);
   float porous=1.+(.16*variation+fine*.148+speck*.076-.262*pit)*shell;
   vec3 cream=vec3(1.,.947,.773)*(.938+.054*cos(local.y*91.));
   col=mix(cream,base,shell)*porous*(vec3(.58,.585,.63)+.227*M.y+.66*max(dot(M,L),0.)*sun);
   col*=.825+.17*smoothstep(.096,.19,abs(local.y));
   col+=.153*sun*pow(f,2.);
  #else
   bool cocoa=base.r>base.g*1.64&&base.r<.82&&shine<.31;
   vec3 M=detailNormal(N,P,uv,rough*(cocoa?.35:.17));
   R=reflect(-V,M);
   if(shine<.44){
    vec3 tint=mix(vec3(.86,.908,1.),sun,.5+.5*M.y);
    float direct=clamp(dot(M,L)*.66+.34,0.,1.);
    float gloss=pow(max(0.,dot(M,H)),cocoa?46.:92.);
    float softbox=pow(max(0.,dot(R,normalize(vec3(-.39,.72,.72)))),23.);
    col=base*(.69+.246*M.y+.58*sun*direct+variation*.068+fine*.057);
    col+=tint*(.44*gloss+.14*softbox+.226*rim+.065*smoothstep(.06,.42,R.y));
    col+=.079*vec3(1.,.899,.623)*pow(max(.0,M.y),4.);
    col+=.068*sun*smoothstep(.73,.914,spec);
    if(cocoa)col*=.875+.14*smoothstep(-.46,-.06,local.y);
   }
  #endif
 #endif
`;function pu(){let i=ART.mesh,e=new DataView(i.buffer),t={},n=0;for(;n<e.byteLength;){let s=String.fromCharCode(...i.slice(n,n+16)).replaceAll("\0",""),r=new W(...new Float32Array(i.buffer,n+16,3)),a=e.getUint32(n+28,!0),o=e.getUint32(n+32,!0);n+=36;let h=new Float32Array(a*3),l=new Int8Array(a*3),f=new Uint8Array(a*4);for(let u=0;u<a;u++,n+=20){for(let p=0;p<3;p++)h[u*3+p]=e.getFloat32(n+4*p,!0),l[u*3+p]=e.getInt8(n+12+p);f.set(i.subarray(n+16,n+20),4*u)}let c=new St;c.setAttribute("position",new nt(h,3)),c.setAttribute("normal",new nt(l,3,!0)),c.setAttribute("paint",new nt(f,4,!0)),c.setIndex(new nt(new Uint16Array(i.buffer,n,o),1)),n+=2*o+o%2*2,c.userData.pivot=r,t[s]=c}return t}function mu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e;let s=n.getContext("2d");t(s,n);let r=new cr(n);return r.anisotropy=4,r}function gu(){return mu(1536,1536,i=>{i.textAlign="center",i.textBaseline="middle";for(let e=0;e<=Ao.length;e++){if(e===52){let n=e%8*192+96,s=Math.floor(e/8)*192+96;i.strokeStyle="#fff",i.lineWidth=16,i.lineCap="round",i.lineJoin="round";for(let r of[-18,23])i.beginPath(),i.moveTo(n-44,s+r+13),i.lineTo(n,s+r-18),i.lineTo(n+44,s+r+13),i.stroke();continue}let t=Ao[e];i.fillStyle="white",i.font=e>39?'bold 93px "Arial Unicode MS", "Apple Symbols", sans-serif':"565 99px Dm, sans-serif",i.fillText(t,e%8*192+96,Math.floor(e/8)*192+96,138)}})}function Co(i){return mu(128,128,e=>{if(i==="star")e.fillStyle="#fff",e.beginPath(),e.moveTo(64,0),e.bezierCurveTo(72,48,72,57,118,64),e.bezierCurveTo(72,71,72,80,64,128),e.bezierCurveTo(56,80,56,71,10,64),e.bezierCurveTo(56,57,56,48,64,0),e.fill();else if(i==="petal")e.fillStyle="#fff",e.beginPath(),e.ellipse(64,64,36,59,.58,0,Math.PI*2),e.fill();else{let t=e.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.16,.68],[.38,.32],[.73,.068],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");e.fillStyle=t,e.fillRect(0,0,128,128)}})}function Tn(i,e=!1,t=""){return new yt({uniforms:i,defines:e?{CAP:1}:["ROCK","WATER","CANOPY"].includes(t)?{[t]:1,FAR:1}:t?{[t]:1}:{},side:Nt,vertexShader:`
 attribute vec4 paint;
 uniform float wind;
 varying vec3 n,P,local;
 varying vec4 dye;
 #ifdef CAP
 attribute vec4 glaze,walls;
 attribute vec3 code;
 varying vec3 label; varying vec4 wallTop; varying float keyHeight;
 #endif
 void main(){
  local=position;vec4 p=vec4(position,1.);vec3 norm=normal;
  #ifdef CAP
   if(code.y>1.5){
    // The long bar keeps the same shoulder radius and wall thickness as a single key.
    p.x=(position.x+sign(position.x)*(code.y-1.)*.5*smoothstep(0.,.236,abs(position.x)))/code.y;
    local.x=p.x;
    float top=smoothstep(-.27,-.005,position.y);
    p.y+=top*(.035-.384*position.x*position.x-.39*position.z*position.z);
    norm=mix(norm,vec3(0.,1.,position.z*.21),smoothstep(.7,.952,normal.y)*top);
   }
  #endif
  #ifdef USE_INSTANCING
   p=instanceMatrix*p;mat3 mat=mat3(instanceMatrix);
   norm=mat*(norm/vec3(dot(mat[0],mat[0]),dot(mat[1],mat[1]),dot(mat[2],mat[2])));
  #endif
  #ifdef FAR
   if(paint.g>1.17*paint.r&&position.y>.22){
    p.x+=position.y*position.y*(.033*sin(wind*1.81+p.z*.33)+.026*sin(wind*2.23+p.x*.39));
   }
  #endif
  vec4 w=modelMatrix*p;P=w.xyz;
  n=normalize(mat3(modelMatrix)*norm);
  dye=paint;
  #ifdef CAP
   dye=glaze;label=code;wallTop=walls;keyHeight=instanceMatrix[3].y;
  #endif
  gl_Position=projectionMatrix*viewMatrix*w;
 }`,fragmentShader:`
 varying vec3 n,P,local;varying vec4 dye;
 uniform vec3 mist,ambient,sun;
 uniform vec3 paw,storm;uniform float mirrorPass;
 uniform sampler2D shadowTex;
 uniform mat4 shadowMat;
 #ifdef CAP
 varying vec3 label; varying vec4 wallTop; varying float keyHeight;
 uniform sampler2D atlas,rainGlass;uniform mat4 under;
 #endif
 float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 ${fu}
 #ifndef FAR
 uniform sampler2D horizon;
 vec3 reflected(vec3 r,float bias){
   vec2 uv=clamp(.5+r.xy*vec2(.212,.37)/max(abs(r.z),.38),.008,.992);
   return texture2D(horizon,uv,bias).rgb;
 }
 #endif
 void main(){
  if(mirrorPass>.5&&P.y<0.)discard;
  vec3 N=normalize(n);vec3 V=normalize(cameraPosition-P);
  vec3 L=normalize(vec3(-.64,.88,-.56));
  float nl=dot(L,N);
  vec3 base=dye.rgb;
  float shine=dye.a;
  float f=1.-clamp(dot(V,N),0.,1.);
  vec3 H=normalize(L+V);float spec=clamp(dot(H,N),0.,1.);
  float rim=pow(f,3.);
  float depth=length(cameraPosition-P);
  vec3 col;
  #ifdef CAP
   float y=local.y;
   float up=smoothstep(.44,.865,N.y);
   float face=smoothstep(-.47,.014,y-.087*label.z);
   vec2 st=vec2(local.x*label.y,local.z);
   vec2 field=st+vec2(local.y*.62,local.y*.37);
   float fine=(grain(floor(field*277.))-.5);
   float tooth=grain(floor(field*161.))-.5;
   float fade=1.-smoothstep(4.,9.,depth);
   vec3 nf=normalize(N+vec3(tooth,0.,fine)*.041*fade);
   vec3 R=reflect(-V,nf);
   float edge=smoothstep(.258,.365,length(max(abs(local.xz)-.206,vec2(0.)))+.206);
   // Local horizon angles to all four neighbours. The shadows move with each switch.
   vec4 clearances=vec4(.5*label.y+st.x,.5*label.y-st.x,.5+st.y,.5-st.y)+.072;
   vec4 h=(wallTop-P.y+keyHeight+.052-.183*label.z)/clearances;
   vec4 occ=smoothstep(vec4(-.08),vec4(1.43),h);
   vec4 toward=max(vec4(-N.x,N.x,-N.z,N.z),vec4(0.));
   float occlusion=clamp(dot(occ,vec4(.125)+.62*toward),0.,1.);
   float direct=1.-smoothstep(.46,1.28,max(h.x,h.z));
   float ao=mix(.41,1.,face)*(1.-.4*occlusion);
   float keyLight=max(dot(nf,L),0.);
   float skyLight=clamp(.5+.5*nf.y,0.,1.);
   // Satin PBT, coarse surface grain and a broad reflected window on the rolled rim.
   vec3 bounce=mix(vec3(.156,.133,.107),vec3(.079,.068,.038),up);
   vec3 indirect=vec3(.251,.287,.333)+skyLight*vec3(.321,.327,.335);
   col=(base*(indirect+keyLight*vec3(.343,.32,.265)*direct)+bounce*.32)*ambient;
   col+=vec3(.08,.067,.031)*max(0.,-N.x)*face;
   col*=ao*(.89+.093*up);
   col+=vec3(.032,.031,.023)*(1.-face);
   float gloss=pow(max(0.,dot(nf,H)),46.);
   float fres=pow(1.-max(0.,dot(nf,V)),3.);
   vec3 window=normalize(vec3(-.32,.61,-1.));
   float box=pow(max(dot(R,window),0.),14.);
   float lip=pow(max(dot(R,normalize(vec3(.1,.94,.35))),0.),18.);
   float sheen=(.037+.33*fres)*(.25+smoothstep(-.19,.57,R.y))+.086*box;
   sheen+=gloss*.095+.107*lip+.206*edge*fres;
   sheen+=.17*pow(clamp(dot(R,normalize(vec3(.11,.958,-.26))),0.,1.),42.);
   sheen+=.082*edge*smoothstep(.06,.38,N.y)*(1.-smoothstep(.48,.87,N.y));
   sheen*=1.-.58*occlusion;
   col+=mix(vec3(.78,.906,1.),sun,box)*sheen*ao;
   col+=ao*(reflected(R,2.7)-.44)*(.075+.137*fres);
   col+=fade*(.032*tooth+.049*fine)*(.61+1.8*sheen);
   col+=vec3(.92,.449,.097)*label.z*((1.-up)*(.43+.53*(1.-face))+.18*edge+.036);
   #ifdef TYPEWRITER
   if(length(local.xz)>.36 && y>.012 && (shine>.5||label.y<1.1) && length(local.xz)<.422){
    float brass=1.-smoothstep(.006,.013,abs(length(local.xz)-.379));
    col=mix(col,vec3(.953,.72,.317)*(.88+spec*.37),brass*smoothstep(.013,.02,y));
   }
   #endif
   float nearPaw=length(P.xz-paw.xz);
   if(nearPaw<4.&&y>-.37){
    vec4 coords=shadowMat*vec4(P,1.);
    float occ=0.;
    vec2 uv=(coords.xy/coords.w)*.5+.5;
    for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++)
     occ+=texture2D(shadowTex,uv+vec2(float(j),float(k))*.0046).a;
    col*=1.-vec3(.35,.355,.217)*occ/9.;
    col*=1.-vec3(.54,.52,.39)*exp(-nearPaw*nearPaw*9.)/(1.+max(paw.y,0.)*3.);
   }
   vec2 uv=(vec2(mod(label.x,8.),7.-floor(label.x/8.))+.5+vec2(local.x*label.y,-local.z)*1.39)/8.;
   if(up>.9){
    float glyph=texture2D(atlas,uv).a;
    if(label.x==5.||label.x==9.){
     float dx=max(abs(st.x)-.071,0.);
     float nub=length(vec2(dx,st.y-.23));
     col*=1.-.31*(1.-smoothstep(.012,.027,nub));
     col+=.41*(1.-smoothstep(.009,.017,length(vec2(dx,st.y-.223))));
    }
    float bevel=texture2D(atlas,uv+vec2(0.,.00059)).a;
    float cut=1.-smoothstep(.29,.34,max(abs(local.x*label.y),abs(local.z))); glyph*=cut;col=mix(col,vec3(1.,.945,.8),.43*bevel*cut);
    vec3 ink=shine>.5?vec3(1.,.952,.826):vec3(.065,.139,.13);
    col=mix(col,ink,glyph);
   }


  #else
   vec3 diffuse=vec3(.632,.583,.698)+vec3(.23,.258,.21)*N.y;
   diffuse+=sun*(.53*max(0.,nl)+.16);
   col=base*diffuse*ambient;
   float illum=smoothstep(-.1,.75,nl);
   col+=vec3(.19,.051,.047)*illum;
   col+=vec3(.084,.09,.18)*pow(max(dot(N,normalize(vec3(1.,.24,.24))),0.),3.);
   col+=sun*(.65*pow(spec,19.)*(shine+.08)+(.06+.85*shine)*pow(spec,138.)+rim*(.23+.62*illum));
   if(shine>.35){
    vec3 R=reflect(-V,N);
    float glint=smoothstep(.40,.52,R.y)*(1.-smoothstep(.57,.78,R.y));
    col+=shine*(glint*.49+vec3(.48,.213,.035)*abs(R.x));
    col*=.82+.18*smoothstep(-.3,.2,R.y);
   }
   if(shine>.97)col=base*1.21+vec3(.1,.068,0.);
  #endif
  ${du}
  #ifndef FAR
   #ifndef CAP
   if(shine>.185 && shine<.97){
    vec3 refl=reflected(reflect(-V,N),shine>.58?.4:1.2);
    col=mix(col,col*.58+refl*.67,shine*.76+rim*.12);
   }
   #endif
  #endif
  #ifdef PIP
    // Soft bands of light over a diffuse velvet base. All grain follows the joints.
    float l=dot(N,normalize(vec3(-.44,.91,.37)));
    float soft=.21*smoothstep(-.42,-.28,l)+.19*smoothstep(.205,.285,l)+.12*smoothstep(.72,.84,l);
    vec3 toon=base*(vec3(.52,.503,.557)+soft)+sun*.028;
    if(shine<.33) col=mix(col,toon,.69);
    else col=mix(col,toon,.14);
    vec2 uv=(local.xy+vec2(local.z*.53,-.2*local.z));
    float fuzz=grain(floor(uv*vec2(287.,111.)))-.5;
    float grit=grain(floor(uv*346.))-.5;
    float weave=sin((uv.x-uv.y)*274.)*sin((uv.y+uv.x)*267.);
    bool fur=base.g>.69&&base.b>.57&&shine<.11;
    bool fabric=(base.r<.26&&base.g>.24)||(base.r>.76&&base.g<.39);
    if(fur) {
     col+=(.064*fuzz+.021*grit)+.078*pow(f,1.25);
     col+=vec3(.035,.031,.017);
    }else if(shine<.21){
     col*=1.+grit*.091+fuzz*.032;
     if(fabric)col+=.043*weave;
    }
    float id=floor(shine*255.+.5);
    if(id==32. && local.z<-.185) col=muzzle(col,local,grit);
    if(id==33.)col=base*(.88+.043*max(0.,N.y)+.066*fuzz);
    bool leather=base.r>.31 && base.g<.49 && base.b<.28 && base.g<base.r*.69;
    if(shine<.09&&(fabric||leather)){
      vec2 texcoord=uv*(fabric?.427:1.41);
      vec2 d=fabric?texture2D(knitted_fleece_nor_gl,texcoord).rg:texture2D(fabric_leather_02_nor_gl,texcoord).rg;
      vec3 fn=detailNormal(N,P,texcoord,(d-.5)*(fabric?1.94:2.27));
      col+=.34*(dot(fn,L)-nl)*vec3(.84,.83,.71);
      col+=.14*pow(clamp(dot(fn,H),0.,1.),22.);
    }
    if(shine<.95 && id!=33.) col+=sun*.27*smoothstep(.48,.86,f)*(.38+smoothstep(-.6,.43,nl));
    if(shine<.45 && id!=33.)col*=1.-.42*smoothstep(.8,.997,f);
  #endif
  #ifdef FAR
    float haze=smoothstep(22.,151.,depth);
    #if !defined(ROCK) && !defined(WATER) && !defined(CANOPY)
    if(base.g>base.r*1.12 && base.g>base.b*.86){
      col=base*(vec3(.39,.477,.52)+.2*N.y+.68*max(nl,0.))+vec3(.05,.044,.0);
      col+=sun*.135*smoothstep(.52,.87,nl);
      col+=.085*(grain(floor((P.xy+P.z*.72)*9.4))-.5);
    }else{
     vec3 surface=texture2D(cliff_side_Diffuse,(P.xy+.53*P.z)*.36).rgb;
     col*=.86+.27*surface;
    }
    #endif
    #ifdef CANOPY
     float brush=mottling((local.xy+local.z*.28)*vec2(29.,47.));
     float canopyLight=smoothstep(.14,1.12,local.y+.24*sin(6.*local.x-2.9*local.y));
     if(base.r>base.g*1.22 && base.g<.28){
       vec2 uv=vec2(local.x+local.z*.42,local.y)*vec2(11.,1.4);
       vec3 bark=texture2D(cliff_side_Diffuse,uv).rgb;
       col=(base*.77+.54*bark)*(.43+.18*N.y+sun*1.05*max(0.,nl));
       col+=.12*sun*pow(f,2.);
     }else{
       float faceLight=smoothstep(-.26,.86,nl);
       float light=.12+.54*canopyLight+.16*faceLight+.18*brush;
       vec3 shade=base*vec3(.37,.62,.64)+vec3(.0,.039,.109);
       vec3 tip=base*vec3(1.24,1.34,.87)+vec3(.083,.084,.03);
       col=mix(shade,tip,light)*ambient;
       col+=vec3(.154,.096,.023)*faceLight*canopyLight;
       col+=sun*.14*pow(f,2.)*canopyLight;
     }
    #endif
    float veil=clamp(.071+haze*.79+max(0.,-P.y-6.)*.014,0.,1.);
    col=mix(col*vec3(1.,.958,1.04),mix(mist*.72, mist*1.14, smoothstep(-18.,5.,P.y)),veil);
    col+=.04*sun*max(0.,N.y);

  #else
  float haze=smoothstep(8.,62.,depth);
  col=mix(col,mist,haze*.92);
  #endif
  if(storm.x>0.){
    col=mix(col,col*vec3(.49,.617,.781)+vec3(.021,.027,.058),storm.x);
    #ifdef CAP
     // Reflect actual moving scenery through a shallow film and a second layer of beads.
     vec2 plane=P.xz;
     vec2 rings=plane*2.7;
     vec2 jitter=fract(rings)-.5;
     float seed=grain(floor(rings));
     float age=fract(seed*31.+wind*1.94);
     float r=length(jitter);
     float delta=r-age*.47;
     float capillary=sin(89.*delta)*exp(-abs(delta)*25.)*(1.-age);
     vec2 beads=plane*9.4;
     float q=grain(floor(beads));
     vec2 bead=fract(beads)-.5+vec2(q-.5,fract(q*183.6)-.5)*.5;
     float size=.068+.204*q;
     float w=1.-smoothstep(size-.045,size+.015,length(bead));
     w*=smoothstep(.29,.67,q)*(1.-smoothstep(4.9,10.,depth));
     vec2 slope=bead*w*2.86+normalize(jitter+.0001)*capillary*.115;
     vec3 water=normalize(mix(N,vec3(0.,1.,0.),.72)+vec3(slope.x,0.,slope.y));
     float bounce=pow(1.-clamp(dot(V,water),0.,1.),3.);
     vec3 reflectDir=reflect(-V,water);
     vec4 proj=under*vec4(P.x,.002,P.z,1.);
     vec2 sampleUV=.5+.5*proj.xy/proj.w+.294*water.xz;
     vec4 reflectedWorld=texture2D(rainGlass,clamp(sampleUV,.003,.997));
     vec3 environment=reflected(reflectDir,.81);
     vec3 reflectedSky=reflectedWorld.rgb+(1.-reflectedWorld.a)*environment*.872;
     col=mix(col,reflectedSky,up*(.204+.44*bounce+.064*w));
     float glint=pow(clamp(dot(water,normalize(vec3(.42,.53,-.721)+V)),.0,1.),89.);
     col+=up*(vec3(.136,.214,.259)*(bounce+glint)+(.27*max(0.,capillary)+.106*w));
     col+=up*(w*.67*smoothstep(.38,.84,dot(reflectDir,vec3(.3,.9,-.3)))+.16*pow(spec,41.));
    #endif
    #ifdef PIP
      col+=vec3(.092,.105,.148)*storm.x;
    #endif
  }
  col+=storm.y*vec3(.19,.327,.46)*max(N.y,.11);
  col+=(grain(floor(gl_FragCoord.xy*.77))-.5)*.029;
  gl_FragColor=vec4(col,1.);
 }`})}var{sin:ot,cos:gn}=Math;function $l(i,e){let t=new $t,n=new $t,s={},r=new $t,a=new $t;t.add(r),r.add(a),a.add(n),r.position.y=.565,a.position.y=-.565;function o(T,E){let I=i[T],N=new mt(I,e);N.position.copy(I.userData.pivot),E&&N.position.sub(i[E].userData.pivot),(E?s[E]:n).add(N),s[T]=N}o("Coat"),o("Head","Coat"),o("Collar","Coat"),o("Satchel","Coat");for(let T of["R","L"])o("Ear"+T,"Head"),o("Eye"+T,"Head"),o("Iris"+T,"Eye"+T),o("Brow"+T,"Head"),o("Arm"+T,"Coat"),o("Elbow"+T,"Arm"+T),o("Thigh"+T),o("Shin"+T,"Thigh"+T),o("Boot"+T,"Shin"+T);function h(T){let E=new St,I=[],N=[],M=26;for(let D=0;D<=M;D++){let V=D===22||D===24?[255,183,68]:[242,76+T*24,24+T*12];for(let O=0;O<4;O++)if(N.push(...V,0),D>0&&O>0){let F=D*4+O;I.push(F-5,F-4,F,F-5,F,F-1)}}let x=new nt(new Float32Array(12*(M+1)),3);E.setAttribute("position",x),E.setAttribute("paint",new nt(new Uint8Array(N),4,!0)),E.setIndex(I);let A=new mt(E,e);return A.frustumCulled=!1,s.Coat.add(A),(D,V,O)=>{for(let F=0;F<=M;F++){let U=F/M,z=ot(D*(4+V*5)-U*6+T);for(let P=0;P<4;P++){let H=P/3-.5,ne=U*(1-.23*T)*(1-(F===M&&P!==0&&P!==3?.068:0)),$=-.17-ne*(.598+.223*T-V*.21+ot(D*2+U*2)*.069)+-H*.072,le=.29+H*(.175-.037*T)+.013*ot(P*2)+ne*(z*.108+V*.135+.13*O-.154-.26*T+.091*ot(ne*5)),_e=.203+ne*(.407+.11*T+V*.62)-H*.059+z*.035*ne;x.setXYZ(F*4+P,$,le,_e)}}x.needsUpdate=!0,E.computeVertexNormals()}}let l=[h(0),h(1)],f=0,c=0,u=0,p=0,v=0,_=0,m=0,d=T=>He(T,0,1),w=T=>d(T)**2*(3-2*d(T)),b=T=>ot(d(T)*Math.PI);function y(T,E,I,N){let M=Math.hypot(T.vx,T.vs),x=T.crash,A=x?.age||0,D=1-Math.exp(-19*I);v=at(v,He(M/2.4,0,1),D),_=at(_,T.ground?0:1,D),f=M<.1&&T.ground&&!x?f+I:0;let V=T.fresh||f>2.35;if(T.fresh&&(p=2.17,v=_=m=0),V&&!T.fresh&&(p=at(p,2.17,D*.17)),M>.12){let he=Math.atan2(-T.vx,T.vs);p+=Math.atan2(ot(he-p),gn(he-p))*D}x&&(p=at(p,0,D*.7)),m=at(m,-T.vx*.028,D),u=T.strides??u+M*I/(.48+.106*M);let O=u%1,F=(u-.2)*Math.PI,U=gn(F),z=ot(F),P=v*(1-_),H=ot(E*3.14),ne=_*(x?0:1),$=x&&!x.drop?w(A/.18):0,le=x?.drop?w(A/.21):0,_e=b((E-T.landed)/.205)||0,Q=b((A-.63)/.21);if(t.position.set(T.x,T.y-.029-N,-T.s),t.rotation.y=p,r.rotation.set(0,0,0),r.position.y=.565,x)if(x.drop)r.rotation.set((x.side?2.25:1.62)*w(A/.49)+.15*ot(8*A),x.dir*.39*w(A/.75),x.dir*(.15+1.47*A)*le);else{let he=w((A-.055)/.535),De=w((A-.554)/.128);r.rotation.set(he*1.59+.14*b((A-.08)/.44)-.22*Q,x.dir*he*.63,x.dir*(.32*b(A/.65)+.128*he)),r.position.y=.565-.231*De+.056*Q}let de=(-.048+.122*(.5-.5*gn(2*F)))*P;n.position.set(-.032*U*P,.009*H*(1-P)+de-.082*_e+.022*ne,0),s.Coat.rotation.set(-.066-(.245+.073*He(M/10,0,1))*v+.045*z*P-.144*_e+.063*ne,.205*U*P,.092*U*P+m*.72+.018*ot(E*1.84)),s.Head.rotation.set(.165*v+.031*H+.116*ne-.052*ot(F*2-.4)*P+.34*$-.15*_e,.164*ot(E*1.2)*(1-v)-U*P*.16,-.082*U*P+.029*gn(E*2.3)),c=T.fresh?1:at(c,V?1:0,D*(V?.19:.62)),s.Head.rotation.y=at(s.Head.rotation.y,.64+.092*ot(1.56*E),c),s.Head.rotation.x=at(s.Head.rotation.x,.141+ot(E*3)*.038,c),s.Head.rotation.z=at(s.Head.rotation.z,.079+.052*gn(2*E),c);let Z=c*(.235+.765*w((gn(1.17*E-1.12)-.15)/.72)),Y=c*w((gn(.95*E-2.47)-.949)/.045),ue=d(le+ne*.53),Se=c*w((ot(E*1.23+2.04)-.68)/.27);e.uniforms&&e.uniforms.expression.value.set(Z,ue,$,He(.97-.4*v,0,1)),s.Head.rotation.y+=Se*.295,s.Head.rotation.z-=Y*.123+$*.18,s.Head.rotation.x-=.046*Z+.085*le,s.Satchel.rotation.set(-.041-.21*(.5+.5*ot(F*2-.81))*P-.27*ne-.13*_e,0,.152*z*P),s.Collar.rotation.z=P*.076*ot(F-.44);for(let he=0;he<2;he++){let De=he?"R":"L",we=he?1:-1,R=1-.953*b((E+he*.003+1.24)%3.68/.148),Xe=s["Iris"+De];Xe.position.x=-Se*.012+we*.002*Z+$*.011*gn(A*22),Xe.position.y=.004+ue*.007+ot(E*2.1)*.002+$*.009*ot(A*22),Xe.scale.setScalar(1-.18*ue),s["Eye"+De].scale.y=x&&!x.drop&&A<.68?.081:at(R,1.13,ue)*(1-.13*Z)*(1-(he?.13:.94)*Y),s["Brow"+De].position.y=.332+Z*.011+ue*.012+we*Se*.012-(he?.009:-.008)*Y-.009*v,s["Brow"+De].rotation.z=we*((x?.drop?.29:$?-.37:.05)+.092*gn(2.15*E));let Ce=(u+he)%2/2,Ie=U*(he?-1:1),Ee=s["Thigh"+De],Ke=s["Shin"+De],Re=s["Boot"+De],ke=T.phaseLen||1.02,lt=He(.145/ke,.086,.244),st=d((Ce-lt)/(1-lt)),C=ke*lt,g=Ce<=lt?at(-C,C,Ce/lt):C*gn(st*Math.PI)+.112*ot(2*st*Math.PI),k=(.22*b(st/.91)**1.45+.046*b((st-.47)/.46))*P+.094,J=.331+n.position.y,q=He(J-k,.036,.268),Me=g*P,oe=.144,be=.119,ie=He(Math.hypot(q,Me),.036,oe+be-5e-4),ee=Math.acos(He((ie*ie-oe*oe-be*be)/(2*oe*be),-1,1)),te=Math.atan2(-Me,q)+Math.atan2(be*ot(ee),oe+be*gn(ee)),ve=-ee,ge=-te-ve-1.31*b(st/.7)*P+.19*b((st-.65)/.35)*P;if(te=at(te,.32+we*.79,ne),ve=at(ve,-1.11+we*.28,ne),ge=at(ge,.09,ne),x){let ce=.4*ot(15*A+he*3.14);te=at(te,.14+ce+.42*we,le),te=at(te,.37+.74*b(A/.76)+ce*(1-w(A/.94)),$),ve=at(ve,-.68+.41*ce,le),ve=at(ve,-.69-.48*b((A-.14)/.63),$),ge=at(ge,.21,$+le)}Ee.rotation.set(te,-.09*we*P,we*(.061+.14*ne+.232*$+.21*le)),Ke.rotation.x=ve,Ke.position.y=-oe,Re.position.y=-be,Re.rotation.x=ge;let fe=ot(19*A+we*.6),Ne=s["Arm"+De],B=s["Elbow"+De];if(Ne.rotation.set(-Ie*1.13*P-.35*v+.081+ot(E*3.1+he)*.049+($+le)*.49*fe,0,we*(.122+.2*v+ne*1.15+le*(2.1+.37*fe)+$*(1.36+.63*b(A/.61)))),!he){let ce=c*w((ot(E*1.17-.18)-.52)/.4);Ne.rotation.z-=ce*(1.54+.26*ot(E*11.4)),Ne.rotation.x+=ce*.94,B.rotation.z=-ce*(1.1+.16*gn(12.7*E))}B.rotation.x=.14+(.89-.28*Ie)*P+.23*ne+.51*$+.36*le,s["Ear"+De].rotation.set(.072+.072*we+.06*ot(E*3+he)+v*.427+P*.21*ot(2*F-1.31+he*.37)+.112*ne+.4*_e+Z*.087*we+Y*.48*(1-he)+le*.36-$*(.64+.28*Q),.08*we*ot(E*2),-we*(.15+.106*v+.073*ot(E*3.14+he)+ne*.25+$*.38+le*.14))}l.forEach(he=>he(E,v,ne+le))}return{root:t,pose:y}}function vu(i){let e=[],t=[],n={};for(let o of["star","soft","petal"]){let h=Co(o),l=new St,f=new nt(new Float32Array(2400),3),c=new nt(new Float32Array(3200),4),u=new nt(new Float32Array(800),1);l.setAttribute("position",f),l.setAttribute("style",c),l.setAttribute("size",u);let p=new yt({transparent:!0,depthWrite:!1,blending:o==="soft"?ti:Zn,uniforms:{tex:{value:h},resolution:{value:800}},vertexShader:`attribute vec4 style;attribute float size;varying vec4 col;uniform float resolution;
  void main(){col=style;vec4 pt=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*pt;gl_PointSize=min(330.,size*resolution/(-pt.z));}`,fragmentShader:`uniform sampler2D tex;varying vec4 col;
  void main(){gl_FragColor=texture2D(tex,gl_PointCoord)*col;}`}),v=new lr(l,p);v.frustumCulled=!1,v.renderOrder=4,i.add(v),t.push({geo:l,mat:p,pos:f,style:c,size:u,count:0})}function s(o,h,l,f,c,u,p){let v=t[o],_=v.count;if(_>=800||p<.001)return;let m=n[u]||(n[u]=new Ze(u).convertLinearToSRGB());v.pos.setXYZ(_,h,l,f),v.style.setXYZW(_,m.r,m.g,m.b,p),v.size.setX(_,c),v.count++}function r(o,h,l,f,c=8,u=1,p=0){for(let v=0;v<c;v++){let _=Math.random()*6.28,m=(.5+Math.random()*1.3)*u;e.push({x:o,y:h,z:l,a:Math.cos(_)*m,b:(1+Math.random()*1.5)*u,d:Math.sin(_)*m,life:1,decay:1.45+Math.random(),r:u*(.04+Math.random()*.135),c:v%3?f:16776414,mode:p})}}function a(o,h,l,f,c){for(let u=0;u<210;u++){let p=29,v=(Be(u+21)*p+o.s*-1+p*201)%p-3,_=(Be(u+100)-.5)*28+Math.sin(u+h*.5)*1.27,m=(8+Be(u+34)*8-h*.153%8)%8-1.4,d=.025+Be(u+199)*.065,w=(.57+.39*Math.sin(u+h*1.5))*Math.min(1,v*.4+.9);!c&&u%4===0?s(2,_,m,-o.s-v,d*1.45,16768116,w*.92):s(0,_,m,-o.s-v,d,16774060,w)}for(let u=e.length-1;u>=0;u--){let p=e[u];if(p.life-=l*p.decay,p.life<=0){e.splice(u,1);continue}p.x+=l*p.a,p.y+=l*p.b,p.z+=l*p.d,p.b-=l*4.4,s(p.mode,p.x,p.y,p.z,p.r*p.life,p.c,p.life),s(1,p.x,p.y,p.z,p.r*p.life*2,p.c,p.life*.48)}for(let u of t)u.geo.setDrawRange(0,u.count),u.pos.needsUpdate=u.style.needsUpdate=u.size.needsUpdate=!0,u.mat.uniforms.resolution.value=f,u.count=0}return{point:s,update:a,burst:r}}var ug=i=>document.getElementById(i),ai=(i,e,t)=>new W(i,e,t),{sin:Xt,cos:Ro,PI:Io}=Math,Jl=i=>new Ze("#"+i).convertLinearToSRGB();function fg(i){let e=new St,t=[],n=[];for(let r of[2,5,7,9,11,14,17,18])for(let a=0;a<4;a++)for(let o of[0,2,4,7])n.push(r*40+a*10+o);for(let[r,a]of Object.entries(i.attributes)){let o=a.itemSize,h=new a.array.constructor(n.length*o);n.forEach((l,f)=>h.set(a.array.subarray(l*o,(l+1)*o),f*o)),e.setAttribute(r,new nt(h,o,a.normalized))}for(let r=0;r<n.length-16;r++){let a=r%16===15?r-15:r+1;t.push(r,r+16,a,a,r+16,a+16)}let s=n.length-16;for(let r=1;r<15;r++)t.push(s,s+r+1,s+r);return e.setIndex(t),e}function xu(i){if(i>.37)return 0;let e=He(i/.035,0,1),t=Math.max(0,i-.086);return e*e*(3-2*e)*Math.exp(-23*t)*Math.cos(32*t)}async function _u(){let i=new To({canvas:ug("sky"),antialias:!0,alpha:!0,powerPreference:"high-performance"}),e=new Dt(51,1,.065,213),t=new yi,n=new yi,s=new wi(-3.3,3.3,3.3,-3.3,.1,16),r=new zt(256,256),a=new mr,o={};await Promise.all(Object.entries(ART.maps).map(async([g,L])=>{let k=await a.loadAsync(L);k.wrapT=k.wrapS=_i,k.anisotropy=Tt?1:4,o[g]={value:k}}));let h=new Dt(107,1.77,.2,220),l=new zt(Tt?192:384,Tt?108:216,{generateMipmaps:!0,minFilter:Un});h.layers.set(1);let f=-10,c={horizon:{value:l.texture},rainGlass:{value:null},under:{value:new ut},mirrorPass:{value:0},...o,expression:{value:new _t},storm:{value:new W},wind:{value:0},sun:{value:ai(1,.884,.703)},ambient:{value:ai(1,1,1)},mist:{value:Jl("ffd6be")},paw:{value:ai(0,0,0)},atlas:{value:gu()},shadowTex:{value:r.texture},shadowMat:{value:new ut}},u=hu(i,t,e),p=Tn(c,!1,"FAR"),v=Tn(c,!1,"PIP"),_=Tn(c),m=Tn(c,!0),d=Tn(c,!0);d.defines.TYPEWRITER=1;let w=Tn(c,!1,"CANOPY"),b=Tn(c,!1,"ROCK"),y=Tn(c,!1,"CANDY"),T=Tn(c,!1,"BAKED"),E=Tn(c,!1,"WATER"),I=new Dt,N=new ut().makeScale(1,-1,1);I.matrixAutoUpdate=!1,I.matrixWorldAutoUpdate=!1,I.layers.set(2);let M=new zt(Tt?368:768,Tt?207:432);c.rainGlass.value=M.texture;let x=-10,A=pu(),D=$l(A,v),V=vu(t);n.overrideMaterial=new Kt({color:0,side:Nt}),n.add(D.root);let O=new Kt({color:6941439,transparent:!0,opacity:.33,depthWrite:!1}),F=$l(A,O);t.add(F.root);let U={},z=new kt,P={};A.DistantCap=fg(A.Cap);for(let[g,L]of Object.entries({Round:550,Ivory:690,CocoaHall:12,ClockHall:16,CrystalHall:15,Owl:2,Wyrm:2,Wing:6,Scale:28,Rotor:56,Spindle:24,Cap:265,DistantCap:590,Socket:220,Chocolate:90,Gate:3,Comet:34,Lamp:34,Macaron:18,Bonbon:46,Balloon:8,Mint:8,Lantern:24,Snowflake:64,Maple:16,Fir:172,Oak:30,Islet:32,Alps:24,Citadel:15,Blossom:72,Evergreen:72,Cascade:16,TeaHouse:30,IcePalace:15,Viaduct:10})){let k=A[g],J=["Cap","DistantCap","Round","Ivory"].includes(g);J&&(k.setAttribute("walls",new Qn(new Float32Array(L*4),4)),k.setAttribute("glaze",new Qn(new Float32Array(L*4),4)),k.setAttribute("code",new Qn(new Float32Array(L*3),3)));let q=new Mi(k,g==="Round"?d:J?m:["Maple","Oak","Blossom","Evergreen","Fir"].includes(g)?w:g==="Islet"?b:g==="Cascade"?E:g==="Macaron"?T:["Chocolate","Mint","Bonbon"].includes(g)?y:["Alps","Citadel","TeaHouse","IcePalace","Viaduct"].includes(g)?p:_,L);!J&&g!=="Socket"&&q.layers.enable(2),q.material.defines.FAR&&q.layers.enable(1),q.frustumCulled=!1,q.count=0,U[g]=q,t.add(q)}function H(g,L,k,J,q=1,Me=0,oe=0,be=0,ie=q,ee=q){if(Tt&&!["Cap","DistantCap","Round","Ivory"].includes(g)&&!D.root.userData.falling){let ve=J-D.root.position.z,ge=g==="Cascade"?3:Math.abs(q)*1.84;if(Math.abs(L-D.root.position.x)>Math.max(0,8-ve)*e.aspect*.72+ge+2.9)return}let te=U[g];if(!(te.count>=te.instanceMatrix.count))return Q&&(k+=de(-J)),z.position.set(L,k,J),z.scale.set(q,ie,ee),z.rotation.set(be,Me,oe),z.updateMatrix(),te.setMatrixAt(te.count,z.matrix),te.count++}let ne=new Mi(new jn(1,1,1),new Kt({color:726811}),740);ne.frustumCulled=!1,t.add(ne),U.Backing=ne;for(let[g,L]of[["Lip",16759357],["Ledge",11862011]]){let k=new Mi(new jn(1,1,1),new Kt({color:L}),16);k.frustumCulled=!1,U[g]=k,t.add(k)}let $=new pn(1,1),le=new Kt({map:Co("soft"),transparent:!0,depthWrite:!1,opacity:.82,color:1709353}),_e=new Mi($,le,64);_e.frustumCulled=!1,U.Shadow=_e,t.add(_e);let Q=!1,de=()=>0,Z=au(t,c),Y=(g,L,k,J,...q)=>V.point(g,L,k+(Q?de(-J):0),J,...q),ue=cu(t,Y,c,Tt),Se=-1,he=1;function De(){let g=innerWidth,L=innerHeight;i.setPixelRatio(Math.max(.65,Math.min(devicePixelRatio,Tt?1.78:1.8,Math.sqrt((Tt?94e4:31e5)/(g*L)))*he)),i.setSize(g,L,!1),e.aspect=g/L,e.updateProjectionMatrix()}De();let we=!1;window.addEventListener("resize",()=>{De(),we=!0}),i.domElement.addEventListener("webglcontextrestored",()=>{we=!0,f=-10});function R(g,L){let k=Math.floor(g/5);k!==Se&&(Se=k,c.mist.value=Jl(["8ac6be","9078b1","a8c8ff"][k]),c.ambient.value=[ai(.988,1.01,.956),ai(.89,.83,.99),ai(.92,.99,1.08)][k],c.sun.value=[ai(1,.946,.66),ai(1,.737,.62),ai(.8,.91,1)][k])}function Xe(g,L){let k=ie=>ie?-.207*xu(L-ie.hit):-1,J=0,q=g.crash,Me=q?.drop&&!q.side?He((q.age-.03)*3.2,0,1):0,oe=Me*Me*(3-2*Me),be=[-.046,-.012,.04,.097,-.047,-.012,.048,.098];for(let ie=Math.floor(g.s)-5;ie<g.s+(Tt?40:57);ie++){let ee=g.belt>0?Math.floor(g.belt):0,te=g.belt>0?Et[(ie+ee+8)%8]:Et[ie],ve=-ie+g.belt%1+(oe?Math.sign(q.targetS-ie)*.57*oe:0);if(!te||te.skip||Tt&&ie<g.s-2.9&&!q)continue;let{mid:ge,half:fe}=te,Ne=te.i===7||te.i===11,B=te.i===1||te.i===6||te.i===13,ce=Ne?"Round":B?"Ivory":ie-g.s>(Tt?7:14)?"DistantCap":"Cap",me=A[ce].attributes;for(let ae of te.keys){let se=g.belt>0&&ae.x===0&&ie===Math.round(g.belt%1)?g.belt%1*.22:L-ae.hit,re=xu(se),ye=se<.44?Math.max(re,.74*Math.exp(-8*se)):0,Ue=ae===g.key&&g.ground&&!g.fresh&&!g.belt?He(1-Math.hypot(g.vx,g.vs)*.45,0,1):0,$e=Math.max(Ue*.147,re*.207)+Math.min(0,re*.207),Ye=re*He((ae.touchX||0)*.07,-.034,.034);ae===g.key&&g.ground&&(J=$e*.64);let Ut=B||Ne?0:be[(ie+ee+8)%8],Ct=ae.x+(oe&&te.split?Math.sign(ae.x-ge)*.42*oe:0),An=H(ce,Ct,-$e,ve,ae.width,0,-Ye,Ut,1,1);if(ce==="Cap"&&!g.belt){let Cn=(ae.width+.98)*.5;if(me.walls.setXYZW(An,k(hn(ae.x-Cn,ie)),k(hn(ae.x+Cn,ie)),k(hn(ae.x,ie+1)),k(hn(ae.x,ie-1))),ye>.07&&!g.crash)for(let zs of[-1,1])Y(1,Ct+zs*.47*ae.width,-.084,ve+.193,.62,16757302,.82*ye),Y(1,Ct+zs*.167,-.094,ve+.472,.56,16747280,.62*ye)}else me.walls.setXYZW(An,0,0,0,0);ie<g.s+(Tt?4:11)&&H("Socket",Ct,0,ve);let qt=ae.hex,ci=ae.dark;if(Ne)ci=(te.s+Math.round(ae.x))%4!==0,qt=ci?te.i===7?"163b36":"233950":"fff5cc";else if(B&&!te.pad){let Cn=[1,2,4,5,6].includes((Math.round(ae.x)+21)%7);ci=te.i===1||Cn,qt=te.i===1?["682c19","943d1c","7c3524","562529"][(ie+Math.round(ae.x)+9)%4]:Cn?"202030":te.i===6?"fff2c6":"caefff"}let Ci=te.takeoff?"ffae32":qt,Qi=P[Ci]||(P[Ci]=Jl(Ci));me.glaze.setXYZW(An,Qi.r,Qi.g,Qi.b,te.takeoff?0:+ci),me.code.setXYZ(An,te.takeoff?52:ae.letter,ae.width,ye),H("Backing",Ct,-.923,ve,ae.width,0,0,0,.2,1)}if(!g.belt&&(te.takeoff||te.landing)){let ae=!!te.takeoff,se=ve+(ae?-.496:.496);if(H(ae?"Lip":"Ledge",ge,-.154,se,fe*2+1,0,0,0,.059,.032),ie-g.s<16&&!q?.drop)for(let re of[-1,1]){let ye=ge+re*(fe+.485);H(ae?"Lip":"Ledge",ye,.143,se,.046,0,0,0,.61,.068),Y(1,ye,.42,se,.94,ae?16751378:5439471,.83),Y(0,ye,.42,se,.21,16777161,.92)}}if(te.lamps&&!g.belt)for(let ae of[-1,1]){let se=ge+ae*(fe+.568);H("Lamp",se,0,-ie),Y(1,se,.741,-ie+.04,.99,16757578,.91),Y(1,se,.741,-ie+.07,.57,16766859,.67)}}for(let ie of[A.Cap,A.DistantCap,A.Round,A.Ivory]){let ee=ie.attributes;ee.glaze.needsUpdate=ee.code.needsUpdate=ee.walls.needsUpdate=!0}if(g.belt)return .04*(1+Xt(6.283*g.belt));for(let ie=1;ie<rt.length;ie++){let ee=rt[ie];if(!(ee<g.s-4.9||ee>g.s+59)){H("Gate",0,0,-ee);for(let te of[-1,1])Y(1,te*3.57,3.15,-ee,1.9,16751174,.77);Y(1,0,4.85,-ee+.38,1.69,16755781,.88);for(let te=0;te<18;te++)Y(0,(Be(te)-.5)*6,(Be(te+6)*5+L*.55)%4.3,-ee+.24,.106,16773801,.66)}}for(let ie of cn){if(ie.s<g.s-.95||ie.s>g.s+46)continue;let ee=-ie.s,te=ie.cx;if(ie.type!=="strike")if(ie.type==="rotor"||ie.type==="spindle"){let ve=ie.type==="rotor";for(let ge=0;ge<ie.n;ge++){let fe=te+ge-(ie.n-1)*.5;ve?H("Rotor",fe,.83,ee+ge%2*.15,.824,0,(ge%2?1:-1)*L*2.2,0,.817,.86):H("Spindle",fe,.44,ee,1,0,0,L*4.7),H("Shadow",fe,.038,ee,1.66,0,0,-Io*.5,1.3,1)}}else if(ie.type==="roll")H("Mint",te,.635,ee,.862,L,.41,L*2.74),H("Shadow",te,.023,ee,2.3,0,0,-Io*.5,1.4,1);else{if(ie.y>0)for(let ve=0;ve<12;ve++)Y(1,te+.9*Ro(ve*.524),.014,ee+.48*Xt(ve*.524),.44,16721676,.98);for(let ve=0;ve<ie.n;ve++){let ge=te+ve-(ie.n-1)*.5;for(let fe=0;fe<ie.h/.9-.002;fe++)H("Chocolate",ge,.45+ie.y+fe*.9,ee);H("Shadow",ge,.024,ee+.11,2.24,0,0,-Io*.5,2.05,1)}}}for(let ie of Ai){if(ie.taken||ie.s<g.s-1||ie.s>g.s+46)continue;let ee=.464+Xt(L*2.53+ie.s*.6)*.068;H("Comet",ie.x,ee,-ie.s,1,Xt(L*3+ie.s)*.68,.09*Ro(L*3+ie.s)),Y(1,ie.x,ee,-ie.s,.947,16762413,.73),Y(0,ie.x-.14,ee+.14,-ie.s+.1,.135,16774588,.6+.4*Xt(L*5+ie.s)),H("Shadow",ie.x,.004,-ie.s,.91,0,0,-Io*.5,.41,1)}return He(J,0,.19)}function Ce(g,L){for(let k=Math.floor(g.s/10)-1;k<Math.floor(g.s/10)+6;k++){let J=k%2===0?-1:1,q=-k*10-3,Me=Xt(k+L*.83)*.127,oe=J*(6+1.82*Be(k)+Be(k+3));if(q<-g.s+4.76&&((!Se||k%3===1)&&k%3!==2&&k>0&&H("Bonbon",oe,.76+Me+Be(k+1)*1.74,q,1.28+Be(k-1)*.9,-J*.31,J*-.39+Me*.28,-.13),(Se||k%2===1)&&H("Macaron",oe+J*1.87,-1.2-Me,q+1.74,1.984,J+L*.09,-J*.46,.36),k%3!==0&&H("Macaron",-oe*.89,.25+Me,q-2,1.24,-J,.21+J*.47,.39),!Se&&k%3===2&&H("Bonbon",-oe*1.32,1.9+Me,q-4.3,1.26,J*.17,J*.32)),Se){let be=Se===1,ie=be?"Lantern":"Snowflake";for(let ee=0;ee<2;ee++){let te=(ee?-J:J)*(6.8+Be(k+2*ee)*6),ve=1.4+4.25*Be(8*k+ee)+.62*Xt(L*.61+k+ee),ge=1.03+Be(k+ee)*1.22,fe=q-9-ee*6.4;H(ie,te,ve,fe,ge,.28*Xt(L*.43+ee+k),be?.11*Xt(k+L):L*.21+k),Y(1,te,ve,fe,ge*(be?3:1.4),be?16737548:8518399,.63)}}k%3===0&&!Se&&H("Balloon",J*(9.4+Be(k)*2.15),2.6+.49*Xt(L*.41+k)+Be(k)*1.83,q-20,1.51+Be(k+2)*1.19,L*.13,.069*Xt(k+L*.34))}}let Ie=0,Ee=0,Ke=0,Re=51,ke=0,lt=0;function st(g,L,k,J,q,Me){we=!1,R(g.stage,J.less),c.wind.value=J.less?0:L;for(let ae of Object.values(U))ae.count=0;let oe=J.less?0:1;D.root.userData.falling=!!g.crash,D.root.position.set(g.x,g.y,-g.s);let be=Yl(g.s,L);de=g.belt?()=>0:ae=>Yl(ae,L)-be,Q=!0;let ie=Xe(g,L);Q=!1,Z(H,g,L,Y),(!Zl[g.stage]||g.stage===11||g.stage===13)&&Ce(g,L),uu(H,g,L,Se,e.aspect,Tt?Math.min(.8,he):he),D.pose(g,L,k,ie),F.root.visible=!!Me,Me&&(O.opacity=.315*He((Math.hypot(g.x-Me.x,g.s-Me.s)-.4)*1.5,0,1)*He(1+Me.s-g.s,0,1),F.pose(Me,L,k,0));for(let ae of Object.values(U))ae.instanceMatrix.needsUpdate=!0;let ee=e.aspect,te=He(1.26/ee,1,1.53),ve=He(g.vs*.075,0,.8)*oe,ge=q?1:1-Math.exp(-k*9.4);Ee=at(Ee,g.x*.94,ge),Ke=at(Ke,He(g.y,0,1.45)*.35,ge),Re=at(Re,51+oe*He(g.vs*.66,0,8),ge*.6),e.fov=Re,e.updateProjectionMatrix();let fe=Ls(g),Ne=fe?He((14-fe.lip+g.s)/8,0,1)*He((fe.end+.6-g.s)/2.7,0,1):0,B=Ne*Ne*(3-2*Ne);Ie=at(Ie,B,q?1:1-Math.exp(-k*6));let ce=Ie*(J.less?.68:1);if(e.position.set(Ee,(2.46+ce*2.2)*te+Ke,4.93*te-g.s+ve*.31),e.rotation.set(-.218-.263*ce-He(1-ee,0,.6)*.095-.021*Ke,-g.vx*.008*oe,-g.vx*.003*oe,"YXZ"),g.stage%5===4&&!g.crash&&(e.rotation.x+=.051*(1-ce)),g.crash){let ae=g.crash,se=ae.age,re=ye=>{let Ue=He(ye,0,1);return Ue*Ue*(3-2*Ue)};if(ae.drop){let ye=re((se+.036)/(ae.side?.61:.425)),Ue=te*(J.less?3.5:3.12),$e=g.y+.74,Ye=ae.side?2.2*ae.dir:0;e.position.set(at(Ee,g.x+Ye,ye),at((2.46+ce*2.2)*te,Ue+Math.min(0,$e*.2),ye),-g.s+at(4.93*te,ae.side?3:.086,ye)),e.lookAt(g.x,at(1.29,$e,ye),-g.s);for(let Ut=0;Ut<16;Ut++){let Ct=Ut*2.38,An=.71+Be(Ut)*.69,qt=(se*6+Ut*.64)%3.3;Y(0,g.x+An*Ro(Ct),g.y+qt,-g.s+An*Xt(Ct),.07,16771489,(1-qt/3.3)*ye)}}else{let ye=re(se/.63),Ue=oe*.064*Math.exp(-se*9)*Xt(52*se);if(e.position.set(Ee+ae.dir*ye*2.44*oe+Ue,2.46*te+1.245*ye+Ue,-ae.s+4.93*te-.84*ye),e.lookAt(g.x,at(1.31,.52+g.y*.64,re(se/.45)),-g.s),se>.64&&!J.less)for(let $e=0;$e<4;$e++){let Ye=se*6+$e*1.571;Y(0,g.x+.43*Ro(Ye)+ae.dir*.21,1+.086*Xt(2*Ye+se*3),-g.s+.42+.26*Xt(Ye),.184,16768866,1)}}}if(ue(H,g,L,k,J.less,Se),J.aura&&Y(1,g.x,g.y+.67,-g.s,2.67,[0,16749336,4521960,13268223][J.aura],.69),g.chase>0){let ae=g.s-rt[g.stage]-g.chase;if(ae<9)for(let se=0;se<53;se++)Y(1,g.x+(Be(se)-.5)*10,-.04+Be(se+7)*3.5,-g.s+Math.min(4.4,ae)+Be(se),1.68,12989020,.22*He(1-ae/9,0,1))}let me=-g.s;c.paw.value.copy(D.root.position),s.position.set(g.x-3.1,7,me-2.2),s.lookAt(g.x,0,me),s.updateMatrixWorld(),c.shadowMat.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),V.update(g,L,k,i.domElement.height,J.less),u(g,L,k,Se,he*(Tt?.69:1),J.less,c.storm.value),(L-f>(Tt?.51:.195)||q)&&(f=L,h.position.set(g.x,1.08,-g.s),i.setRenderTarget(l),i.render(t,h)),g.stage===9&&(L-x>(Tt?.049:.022)||L<x||q)&&(x=L,e.updateMatrixWorld(),I.matrixWorld.multiplyMatrices(N,e.matrixWorld),I.matrixWorldInverse.copy(I.matrixWorld).invert(),I.projectionMatrix.copy(e.projectionMatrix),c.under.value.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),c.mirrorPass.value=1,i.setRenderTarget(M),i.render(t,I),c.mirrorPass.value=0),i.setRenderTarget(r),i.render(n,s),i.setRenderTarget(null),i.render(t,e),i.autoClear=!1,n.overrideMaterial=null,i.render(n,e),i.autoClear=!0,n.overrideMaterial=C,k>.001&&(lt++,ke+=k,lt>=(Tt?55:110)&&(ke/lt>(Tt?.0218:.027)&&he>.66&&(he*=.84,De()),ke=lt=0))}let C=n.overrideMaterial;return{draw:st,get resized(){return we},burst:V.burst,point:Y}}var yu=()=>({speed:0,wins:0,stage:0,unlocked:0,step:0,trail:0,aura:0,rebirth:0,best:[],ghosts:[],race:!0,sound:!0,effects:!0,music:55,keys:32,less:!!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,limit:100,auto:!1,times:0}),Mu=[16761694,16737170,7471067,14527743],oi=i=>(i.step+1)*(i.rebirth+1)*(1+i.trail+i.aura);function Zi(i){let e=i.speed,t=1;for(;t<100&&e>=t*5+10;)e-=t*5+10,t++;return[t,t===100?1:e/(t*5+10)]}function dg(i){let[e,t]=Zi(i);return Math.min(9.8,3.95+.53*(e-1+t)+Math.sqrt(i.speed)*.053)}function bu(i,e=()=>{}){let t={},n=null,s=0,r=0,a=0,o=0,h=0,l=!1,f=0,c=0,u=!1,p=0,v=[];function _(){!u||c>120||t.loss||v.length/3<=c*16&&v.push(Math.round(t.x*100),Math.round(t.y*100),Math.round((t.s-rt[t.stage])*100))}function m(){let x=i.ghosts[t.stage],A=c*16;if(!i.race||!x||!u||A>=x.length/3-1||l||t.loss)return;let D=Math.floor(A),V=D*3,O=F=>(x[V+F]+(x[V+3+F]-x[V+F])*(A-D))*.01;return{x:O(0),y:O(1),s:rt[t.stage]+O(2),vs:(x[V+5]-x[V+2])*.16,vx:(x[V+3]-x[V])*.16,ground:O(1)<.08}}function d(x=i.stage){v=[],x=He(x,0,14),Object.assign(t,{x:0,y:0,s:rt[x],vx:0,vy:0,vs:0,stage:x,ground:!0,fresh:!0,loss:"",chase:0,cleared:!1,struck:null,key:null,belt:0,strides:0,phaseLen:.72,landed:-5,crash:null,contact:null,carry:0,openS:null,openX:null});for(let A of Ai)A.i===x&&(A.taken=!1);for(let A=rt[x]-2;A<rt[x+1];A++)for(let D of Et[A]?.keys||[])D.hit=-10;l=!1,i.stage=x,n=null,s=a=0,r=.11,o=0,p=0,c=0,u=!1,f=0,e("reset",x)}d();function w(){s=.196}function b(x){let A=Zi(i)[0];i.speed+=x,e("step",x);let D=Zi(i)[0];D!==A&&e("level",D)}function y(x,A,D,V=!1){if(!A&&!V)return;t.phaseLen=.48+.106*A;let O=Math.floor(t.strides);V?(t.strides=O+1,t.landed=h):t.strides+=x/t.phaseLen,t.strides>=O+1&&(t.contact=D,D&&(D.touchX=t.x-D.x,(V||h-D.hit>.083)&&(D.hit=h)),e(V?"land":"foot",D))}function T(x,A){if(t.loss)return;t.loss=x;let D=x==="Missed the keys",V=t.openS??Math.round(t.s),O=Et[V],F=Math.sign(t.x-(A?.cx??0))||Math.sign(t.vx)||1,U=D&&O&&!O.skip&&Math.abs((t.openX??t.x)-O.mid)>O.half+.49;f=D?1.28:1.34;let z=t.s,P=A?.type==="roll"?.71:.33,H=hn(t.x+P*F,z-1.21);t.crash={drop:D,side:U,targetS:V,targetX:O?.split?O.mid:t.openX??t.x,age:0,duration:f,x:t.x,s:t.s,y:t.y,dir:F,back:H?1.21:.46,kick:H?P:0,forward:He(t.vs*.084,-.28,.28),tilt:Math.atan2(-t.vx,t.vs),speed:Math.abs(t.vy),bounced:!1},t.key=null,t.contact=null,t.vs=t.vx=0,t.ground=!1,e("lose",x)}function E(){let x=t.stage,A=(Math.floor(x/5)+1)*(1+x%5),D=i.best[x];(!D||c<D)&&(i.best[x]=c,i.ghosts[x]=c<=120?v:null),v=[],i.wins+=A;let V={i:x,reward:A,runTime:c,record:!!D&&D>c};if(x===14){i.times++,i.stage=14,d(14),e("complete",V);return}i.stage=t.stage=x+1,i.unlocked=Math.max(x+1,i.unlocked),t.chase=0,t.cleared=!1,t.struck=null,c=0,u=!0;for(let O of Ai)O.i===x+1&&(O.taken=!1);for(let O=rt[x+1];O<rt[x+2];O++)for(let F of Et[O].keys)F.hit=-10;e("win",V)}function I(x){t.belt=0,l=x,a=0,t.fresh=!x,t.vx=0,t.vs=0}function N(x,A){if(h+=x,su(h),t.loss){let Q=t.crash,de=Q.age+=x;if(Q.drop)t.y=Q.y-Math.min(1.64,Q.speed*.19)*de-6.5*de*de,t.x=Q.x+(Q.side?Q.dir*1.25*(1-Math.exp(-3*de)):(Q.targetX-Q.x)*(1-Math.exp(-14*de))),t.s=Q.s+(Q.side?Q.forward*de:(Q.targetS-Q.s)*(1-Math.exp(-14*de)));else{let Z=He((de-.046)/.6,0,1);if(t.s=Q.s-Q.back*(1-(1-Z)**2),t.x=Q.x+Q.kick*(1-(1-Z)**2),t.y=Q.y*(1-Z)+3.18*Z*(1-Z),Z===1){if(!Q.bounced){Q.bounced=!0;let ue=hn(t.x,t.s);ue&&(ue.hit=h),e("thud")}let Y=He((de-.646)/.245,0,1);t.y=.544*Y*(1-Y)}}f-=x,f<=0&&d();return}let D=rt[t.stage],V=On[t.stage],O=t.s-D,F=+A.right-+A.left,U=+A.up-+A.down,z=dg(i)*i.limit/100*(A.slow?.48:1);if(l){t.vs=z,y(z*x,z,hn(0,D)),a+=z*x,t.belt+=x*z,a>=.68&&(a-=.68,b(oi(i)),hn(0,D).hit=h,t.key=hn(0,D));return}(U||F||s>0)&&(t.fresh=!1,u=!0),u&&(c+=x),_();let P=i.auto&&u?A.down?0:1:U,H=Math.max(Math.hypot(F,P),1),ne=(Q,de)=>Q+He(de-Q,-x*58,x*58);if(t.vx=ne(t.vx,z*F/H),t.vs=ne(t.vs,z*P/H),t.ground?r=.18:r-=x,s>0&&r>0){t.y<0&&(t.y=0,t.openS=t.openX=null);let Q=Ls(t);Q&&Q.lip-t.s<1.52&&t.vs>0&&(t.carry=He((Q.end-t.s+.21)/.7,0,5.3)),t.vy=8.14,t.ground=!1,r=s=0,e("jump")}s-=x,!t.ground&&t.carry&&P>0&&(t.vs=Math.max(t.vs,t.carry)),t.s+=t.vs*x,t.x+=t.vx*x,t.s<D-.35&&(t.s=D-.35,t.vs=0);let $=hn(t.x,t.s),le=t.y;t.vy-=x*21.5,t.y+=x*t.vy;let _e=$&&t.vy<=0&&t.y<=.001&&le>=-.035;if(!$&&t.vs>0&&t.vy<-5&&le>=-.035&&t.y<.001&&Et[Math.round(t.s)]?.skip){let Q=hn(t.x,t.s+.235);Q&&(t.s=Q.s-.491,$=Q)}if(!$&&t.y<.02&&le>=-.04&&t.openS===null&&(t.openS=Math.round(t.s),t.openX=t.x),_e){t.carry=0,t.openS=t.openX=null;let Q=!t.ground;Q&&(t.key=$,a=.68),t.y=t.vy=0,t.ground=!0,t.key=$;let de=Math.hypot(t.vx,t.vs)*x;($!==n||Q)&&(t.fresh||($.hit=h,$.touchX=t.x-$.x),n=$),y(de,de/x,$,Q),a+=de,a>=.68&&h-o>.042&&(o=h,a-=.68,b(oi(i)))}else t.ground=!1,t.key=null,n=null;if(t.y<-.235&&r<=0){T("Missed the keys");return}if(t.s>=D+V-.05&&t.y>=-.01&&Math.abs(t.x)<3.57){E();return}if(t.s>D+V+.02){T("Aim for the arch");return}for(let Q of cn){if(Q.i!==t.stage||Math.abs(t.s-Q.s)>1.1)continue;let de=Math.abs(t.x-Q.cx),Z=Math.abs(t.s-Q.s);if(Q.type==="roll"){if(Math.hypot(de,Z,Math.max(0,t.y+.13-.65))<.838){T("Peppermint collision",Q);return}}else if(Z<.548&&de<Q.n*.5+.135&&t.y<Q.h+Q.y-.022&&t.y+1.14>Q.y){T({strike:"Jump or dodge the strike",spindle:"Jump over the roll",rotor:"Dodge the wheels"}[Q.type]||(Q.h>1?"Dodge the chocolate":"Jump over the chocolate"),Q);return}}for(let Q of Ai)Q.i===t.stage&&!Q.taken&&Math.abs(t.s-Q.s)<.44&&Math.abs(t.x-Q.x)<.555&&t.y<.95&&(Q.taken=!0,b(oi(i)*3),e("sweet",Q));if(!i.less&&(t.vs>1.8||Math.abs(t.vx)>1.8)&&(p-=x,p<=0&&(p=.06,e("trail"))),t.stage%5===4&&u){V-(t.s-D)<6.8&&!t.cleared&&(t.cleared=!0,e("defeat"));for(let de of cn)de.i===t.stage&&de.type==="strike"&&t.s>de.s-1.15&&t.s<de.s&&t.struck!==de.s&&(t.struck=de.s,e("strike"))}t.stage%5===4&&u&&(t.chase=Math.max(0,(c-2.4)*(2.52+t.stage*.134)),t.chase>0&&t.chase>=O+.1&&T("The storm caught up"))}function M(x,A){let D=Math.max(1,Math.ceil(x*120));for(let V=0;V<D;V++)N(x/D,A)}return{p:t,rival:m,advance:M,reset:d,jump:w,train:I,get time(){return h},get timer(){return c},get training(){return l}}}var Su=[[38,57,62,66,73,78,0,76,74,0,69],[45,57,61,64,71,73,0,0,0,71,73],[47,59,62,66,69,74,0,78,81,0,78],[43,55,59,62,69,76,0,0,74,0,0],[40,55,59,64,66,71,0,74,78,0,76],[42,57,61,64,69,73,0,0,69,0,0],[43,55,59,62,69,71,73,74,78,0,74],[45,57,62,64,69,76,0,0,0,0,0],[47,54,59,62,69,78,0,81,83,0,81],[42,57,61,64,69,76,0,0,73,0,69],[43,55,59,62,69,74,0,76,78,0,81],[38,57,62,66,71,83,0,0,81,0,0],[40,55,59,64,71,79,0,78,76,0,71],[43,55,59,62,69,74,0,0,71,0,74],[45,57,61,64,71,73,0,71,69,0,64],[38,57,62,66,69,74,0,0,0,0,0]],pg={piano:[40,62],wood:[55,65],bell:[71,81],harp:[55,62,69,76]};function wu(i){let e,t,n,s,r,a,o,h=!1,l={},f=0,c=0,u=.25,p=0,v=0,_=0,m=-1,d=Su[0],w=0,b=!1,y=!1;function T(){if(!i.sound||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume().catch(()=>{});return}e=new AudioContext({latencyHint:"interactive"});let O=new Int16Array(ART.pcm.buffer);for(let[le,[_e,Q,de]]of Object.entries(ART.bank)){let Z=e.createBuffer(1,Q,24e3),Y=Z.getChannelData(0);for(let ue=0;ue<Q;ue++)Y[ue]=O[_e+ue]/32768;l[le]={buffer:Z,rms:de}}t=e.createGain(),t.gain.value=.76,t.connect(e.destination),s=e.createGain(),s.connect(t),n=e.createGain();let F=e.createBiquadFilter();F.type="lowpass",F.frequency.value=2730,F.Q.value=-2,n.connect(F).connect(s),r=e.createGain(),r.connect(t);let U=e.createConvolver(),z=e.createGain(),P=e.createBuffer(2,Math.round(e.sampleRate*1.55),e.sampleRate);for(let le=0;le<2;le++){let _e=P.getChannelData(le),Q=0;for(let de=Math.floor(e.sampleRate*.023);de<_e.length;de++)Q=.58*Q+.42*(Math.random()*2-1),_e[de]=Q*(1-de/_e.length)**3}U.buffer=P,z.gain.value=.235,r.connect(U).connect(z).connect(t),o=e.createBuffer(1,48e3,24e3);let H=o.getChannelData(0);for(let le=0;le<H.length;le++)H[le]=Math.random()*2-1;let ne=e.createBufferSource(),$=e.createBiquadFilter();a=e.createGain(),a.gain.value=0,ne.buffer=o,ne.loop=!0,$.type="bandpass",$.frequency.value=2300,$.Q.value=.37,ne.connect($).connect(a).connect(s),ne.start(),v=e.currentTime,E()}function E(){if(!e)return;let O=e.currentTime;t.gain.setTargetAtTime(i.sound?.76:0,O,.02),n.gain.setTargetAtTime(i.keys*.01,O,.035),s.gain.setTargetAtTime(i.effects?1:0,O,.02),r.gain.setTargetAtTime(i.music*.01*(b?.14:y?.36:1),O,.09)}function I(O,F,U,z,P,H,ne=0){let $=l[O],le=e.createBufferSource(),_e=e.createGain(),Q=e.createStereoPanner();Q.pan.value=z,le.buffer=$.buffer,le.playbackRate.value=F;let de=Math.min(U/$.rms,1.16);_e.gain.setValueAtTime(de,P),ne&&_e.gain.setTargetAtTime(1e-5,P+ne,.115),le.connect(_e).connect(Q).connect(H),le.start(P),ne&&le.stop(P+ne+1.1)}function N(O,F,U,z,P,H=1.1,ne=r){let $=F+w,le=pg[O].reduce((_e,Q)=>Math.abs(Q-$)<Math.abs(_e-$)?Q:_e);I(O+le,2**(($-le+(O==="harp"?.1:0))/12),z,P,U,ne,H)}function M(O,F){let U=Math.floor(c/6)%16,z=c%6,P=Su[(U+[0,8,4][F])%16],H=.71+p*.35;d=P;let ne=F===1?"wood":F===2?"bell":"harp",$=P[z+5],le=[1,3,4,2,3,4];z===0&&(N("piano",P[0],O,.067*H,-.08,u*5.7),N("piano",P[2],O+.021,.028,-.27,u*4.3),p>.37&&N("piano",P[4],O+.034,.016,.17,u*3)),$&&(p>.18||z%3===0)&&(N(ne,$,O,.052*H,.21,u*(z%3===0?3.7:1.45)),p>.54&&z===0&&N("bell",$+12,O+.02,.011,-.24,1.7)),(z%3===0||p>.29&&z%2===0||p>.62)&&N(F===2?"piano":"harp",P[le[z]],O+.011,(z%3===0?.033:.022)*H,-.32+.05*z,u*3),p>.56&&(z===0||z===3||z===5&&U%2===1)&&N("wood",P[z===0?0:z===3?1:2]+(z===0?12:0),O,.027,.03,.23),c++}function x(O,F){if(!e)return;let U=O.stage===9&&!F;U!==h&&(a.gain.setTargetAtTime(U?.047:0,e.currentTime,.141),h=U),(b!==!!F||y!==!!O.loss)&&(b=!!F,y=!!O.loss,E());let z=e.currentTime,P=Math.min(.1,z-v);if(v=z,b||y||!i.music||!i.sound){f=z+.065;return}let H=Math.floor(O.stage/5);for(c||(w=[0,-3,2][H]),p+=(Math.min(1,Math.hypot(O.vs,O.vx)*.123)-p)*(1-Math.exp(-P*2.4)),u+=(.278-p*.079-(O.chase>0?.014:0)-u)*(1-Math.exp(-P*.92)),f=Math.max(z+.002,f);f<z+.133;)c%6===0&&(w=[0,-3,2][H]),M(f,H),f+=u}function A(O,F){let U=e.currentTime;if(!i.keys||U-m<.085&&!O)return;m=U;let z=F?.letter||0,P=(_++*5+z%3)%11,H=(_%2?1:-1)*.115,ne=(O?.68:F?.width===3?.735:F?.dark?.804:.863)*(1+(z%6-2.5)*.017+Math.random()*.026);I("key"+(O?11:P),ne,O?.094:.074-p*.023,H,U,n),(O||p<.64)&&I("key"+(12+_%5),ne*.98,.015,-H*.62,U+.085+.009*(1-p),n),(O||F?.width===3)&&I("key3",.49,.033,-H,U+.006,n)}function D(O,F=.024){!e||!i.sound||O.forEach((U,z)=>N("bell",69+12*Math.log2(U/440),e.currentTime+z*.084,F,.15,1.1,s))}function V(O,F,U){if(!e||!i.sound)return;let z=e.currentTime;if(O==="strike"||O==="defeat"){let P=O==="defeat",H=e.createBufferSource(),ne=e.createBiquadFilter(),$=e.createGain();H.buffer=o,ne.frequency.setValueAtTime(P?5200:3900,z),ne.frequency.exponentialRampToValueAtTime(79,z+(P?.96:.34)),$.gain.setValueAtTime(P?.29:.122,z),$.gain.exponentialRampToValueAtTime(1e-4,z+(P?1.93:.78)),H.connect(ne).connect($).connect(s),H.start(),P&&D([440,659.25,880,1108.72],.034)}O==="foot"&&A(!1,F),(O==="land"||O==="thud")&&A(!0,U),O==="level"&&D([587.3,740,880],.019),O==="jump"&&(I("key13",1.06,.021,0,z,n),N("harp",d[3]+12,z,.032,.22,.46,s)),O==="sweet"&&N("bell",d[1+F.s%4]+12,z,.025,.22,.4,s),O==="lose"&&(F!=="Missed the keys"&&(I("key11",.48,.089,0,z,n),I("key6",.52,.05,.15,z+.052,n)),[4,3,2,1].forEach((P,H)=>N("wood",d[P]-(H>1?12:0),z+.07*H,.05,-.1,.33,s))),(O==="win"||O==="complete")&&D([293.7,440,587.3,740,880,1174.6],.036)}return{wake:T,event:V,chime:D,update:x,volume:E,toggle(){i.sound=!i.sound,i.sound&&T(),E()}}}var dt=i=>document.getElementById(i),Eu="sugarstride.v1",xe=yu();try{Object.assign(xe,JSON.parse(localStorage.getItem(Eu)||"{}"))}catch{}var Bn=()=>{try{localStorage.setItem(Eu,JSON.stringify(xe))}catch{}},zn=wu(xe),$i,gt,We,ji=new Set,En="",Po=!0,Bs=0,Cr=0,Tu=-1,Kl=null,Os=dt("book"),Fs=dt("panel"),Ar=i=>i.toFixed(2)+" s";function Ki(i,e=1.2){Ns("notice",i),Bs=(gt?.time||0)+e}function mg(i,e){if(i==="reset"){Po=!0,Cr=0,Bn();return}zn.event(i,e,We.key);let t=gt.time,n=(s,r,a=1)=>$i.burst(We.x,We.y+.26,-We.s,s,r,a);switch(i){case"sweet":n(16764501,xe.less?2:10,.72);break;case"thud":case"land":xe.less||n(16770952,13,.79);break;case"level":t>Bs-.3&&!gt.training&&Ki("Level "+e,.83),xe.less||n(16773033,16);break;case"trail":$i.burst(We.x,We.y+.267,-We.s,Mu[xe.trail],1+xe.trail,.48);break;case"step":(t>Tu+.58||e>oi(xe))&&!xe.less&&(Tu=t,Cr=t+.49,dt("pop").textContent="+"+e);break;case"win":Bn(),Ki("+"+e.reward+(e.reward===1?" win":" wins")+"   \xB7   "+Ar(e.runTime)+(e.record?"   \xB7   Personal best":""),1.94),xe.less||(n(16754754,56,2),n(16740227,27,2.5));break;case"complete":Kl=e,Bn(),li("end");break;case"lose":Ki(e,We.crash.duration-.08),!xe.less&&!We.crash.drop&&$i.burst(We.x,We.y+.84,-We.s-.26,16756803,26,1.43);break}}function jl(){zn.toggle(),Au(),Bn()}function Au(){let i=xe.sound?"Mute sound":"Enable sound";dt("audio").title=i+" (m)",dt("audio").setAttribute("aria-label",i),dt("audio").querySelector("use").setAttribute("href",xe.sound?"#loud":"#quiet")}var gg=["Evergreen valley","Lantern city","Glacier crown"],Cu=[["step","Step power","Double","Triple","Quadruple",[2,6,12]],["trail","Trail","Rose","Mint","Orchid",[1,4,9]],["aura","Aura","Honey","Lagoon","Amethyst",[3,7,12]]],vg=(i,e,t,n,s)=>`<button class="offer" data-id="${i}" ${n===null||n>xe.wins?"disabled":""}><span>${e}<small>${s}</small></span><span>${n===null?"Fully upgraded":n+(n===1?" win":" wins")}</span></button>`,Qt=(i,e,t="")=>`<button data-id="${i}" class="${t}">${e}</button>`;function li(i,e=""){En=i,ji.clear(),Ji.reset();let t,n="",s="Keyboard Skies",r=`<p class="balance">${xe.wins} ${xe.wins===1?"win":"wins"} &nbsp; \xB7 &nbsp; +${oi(xe)} per step &nbsp; \xB7 &nbsp; Level ${Zi(xe)[0]}</p>`;if(i==="pause")t="Paused",n=`<p>${Tr[xe.stage]} \xB7 ${Ar(gt.timer)}${xe.best[xe.stage]?" \xB7 Best "+Ar(xe.best[xe.stage]):""}</p>
  <div class="grid">${Qt("resume","Resume","mainBtn")}${Qt("again","Restart stage")}${Qt("shop","Upgrades")}${Qt("select","Stage select")}${Qt("guide","How to play")}${Qt("train","Train speed")}</div>
  <div class="slider"><label for="pace">Speed limit</label><input type="range" min="65" max="100" step="5" id="pace" value="${xe.limit}"><output id="percent" for="pace">${xe.limit}%</output></div>
  <label class="setting">Automatic running<input id="running" type="checkbox" ${xe.auto?"checked":""}></label>
  <label class="setting">Race your best run<input id="race" type="checkbox" ${xe.race?"checked":""}></label>
  <label class="setting">Reduce motion<input id="motion" type="checkbox" ${xe.less?"checked":""}></label>
  <label class="setting">Sound effects<input id="sound" type="checkbox" ${xe.effects?"checked":""}></label>
  <div class="slider"><label for="keys">Key sounds</label><input type="range" min="0" max="100" step="1" id="keys" value="${xe.keys}"><output id="keyLevel" for="keys">${xe.keys}%</output></div>
  <div class="slider"><label for="music">Music</label><input type="range" min="0" max="100" step="5" id="music" value="${xe.music}"><output id="mix" for="music">${xe.music}%</output></div>`;else if(i==="shop"){t="Upgrades",n=r;for(let[h,l,...f]of Cu){let c=xe[h],u={...xe,[h]:c+1};n+=vg(h,l+(c>0?" \xB7 "+f[c-1]:""),c,c===3?null:f[3][c],c===3?"Highest tier":f[c]+" \xB7 +"+oi(u)+" per step")}let o=10+xe.rebirth*3;n+=`<button class="offer" data-id="rebirth" ${Zi(xe)[0]<o?"disabled":""}><span>Rebirth \xB7 \xD7${xe.rebirth+2}<small>Reset speed for a lasting multiplier</small></span><span>Level ${o}</span></button>`,n+=`<div class="grid small">${Qt("pause","Menu")}${Qt("resume","Resume","mainBtn")}</div>`}else if(i==="rebirth")t="Start a new life?",n=`<p>Your speed and level reset. Each step will give you +${oi({...xe,rebirth:xe.rebirth+1})} speed. Keep every upgrade, win and unlocked stage.</p><div class="grid">${Qt("shop","Go back")}${Qt("confirm","Rebirth","mainBtn")}</div>`;else if(i==="guide")t="How to play",n=`<div class="guide"><p>Run through each golden arch. Every step builds speed. Winged sparks give you three extra steps.</p>
  <p>Move with the arrow keys or w, a, s, d. Press space to jump. Hold shift to slow down. On a phone, drag the left stick forward to run and sideways to steer. Tilt gently to slow down. Tap Jump with your right thumb.</p>
  <p>The gold arrows mark the last row before a gap. Jump toward the pale blue edge or over low bars. Go around tall chocolate blocks. Dodge the wheels and jump over striped rolls. Every fifth stage has a guardian. Avoid its marked strike zones and outrun the storm.</p>
  <p>Spend wins on upgrades with u. Press m to toggle sound or escape to pause. With automatic running on, push forward to start and pull back to brake.</p></div>${Qt("pause","Back to menu","wide")}`;else if(i==="select"){t="Stage select",n=`<p>${xe.race?"Race the blue ghost of your best run and earn more wins.":"Replay a stage to beat your best time and earn more wins."}</p>`;for(let o=0;o<3;o++){n+="<h3>"+gg[o]+"</h3>";for(let h=o*5;h<o*5+5;h++)n+=`<button class="pick" data-id="stage${h}" ${h>xe.unlocked?"disabled":""}><span>${h+1} \xB7 ${Tr[h]}</span><span>${h>xe.unlocked?"Locked":xe.best[h]?Ar(xe.best[h]):"Play"}</span></button>`}n+=Qt("pause","Back to menu","wide")}else i==="end"&&(t="Above the clouds",n=`<p>You cleared all 15 stages. The last arch earned you ${Kl.reward} wins in ${Ar(Kl.runTime)}.</p>${r}<div class="grid">${Qt("stage0","Run again","mainBtn")}${Qt("select","Best times")}</div>`);Fs.innerHTML=`<button data-id="resume" aria-label="Close and resume" class="close"><svg aria-hidden="true"><use href="#cross"/></svg></button><div class="eyebrow"><svg aria-hidden="true"><use href="#wing"/></svg>${s}<svg aria-hidden="true"><use href="#wing"/></svg></div><h2 id="heading">${t}</h2>${n}`,Os.open||Os.showModal(),Os.scrollTop=0,((e?Fs.querySelector('[data-id="'+e+'"]:enabled'):null)||Fs.querySelector(".mainBtn")||Fs.querySelector("button")).focus({preventScroll:!0})}function Us(i){En="",ji.clear(),Ji.reset(),Os.open&&Os.close(),i!==void 0&&(gt.reset(i),Bs=0),document.activeElement?.blur(),Bn()}Fs.addEventListener("click",i=>{let e=i.target.closest("button")?.dataset.id;if(e)if(zn.wake(),e==="resume")Us();else if(e==="again")Us(xe.stage);else if(e.startsWith("stage"))Us(+e.slice(5));else if(e==="train")Us(xe.stage),gt.train(!0);else if(e==="confirm")xe.speed=0,xe.rebirth++,zn.chime([440,554,659,880,1108]),Us(xe.stage),Ki("Rebirth \xB7 +"+oi(xe)+" per step",1.7);else{let t=Cu.find(n=>n[0]===e);if(t){let n=t[5][xe[e]];xe.wins>=n&&(xe.wins-=n,xe[e]++,Bn(),zn.chime([554,659,988]),li("shop",e))}else li(e)}});Fs.addEventListener("input",i=>{let e=i.target;e.id==="pace"&&(dt("percent").textContent=e.value+"%",xe.limit=+e.value),e.id==="race"&&(xe.race=e.checked),e.id==="motion"&&(xe.less=e.checked),e.id==="running"&&(xe.auto=e.checked),(e.id==="sound"||e.id==="music"||e.id==="keys")&&(e.id==="sound"?xe.effects=e.checked:e.id==="keys"?(xe.keys=+e.value,dt("keyLevel").textContent=xe.keys+"%"):(xe.music=+e.value,dt("mix").textContent=xe.music+"%"),!xe.sound&&(e.id==="sound"?xe.effects:xe[e.id]>0)&&jl(),zn.wake(),zn.volume()),Bn()});Os.addEventListener("cancel",i=>{i.preventDefault(),En!=="pause"&&En!=="end"?li("pause"):Us()});dt("shop").onclick=()=>li("shop");dt("menu").onclick=()=>li("pause");dt("audio").onclick=()=>{jl(),dt("audio").blur()};function Ru(i){!gt||En||(zn.wake(),gt.training&&(gt.train(!1),Bs=0),i==="Space"&&gt.jump(),ji.add(i))}window.addEventListener("keydown",i=>{if(!gt||En||i.ctrlKey||i.altKey||i.metaKey)return;let e=i.code;if(!(e==="Space"&&i.target instanceof HTMLButtonElement)&&["Escape","KeyP","KeyU","KeyM","Space","ArrowUp","ArrowRight","ArrowLeft","ArrowDown","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e)){if(i.preventDefault(),i.repeat)return;if(e==="Escape"||e==="KeyP"){li("pause");return}if(e==="KeyU"){li("shop");return}if(e==="KeyM"){jl();return}document.activeElement?.blur(),Ru(e)}});window.addEventListener("keyup",i=>ji.delete(i.code));var Ji=uc(()=>!!gt&&!En,()=>{zn.wake(),gt.training&&(gt.train(!1),Bs=0)},()=>{Ru("Space"),ji.delete("Space")});function Iu(){ji.clear(),Ji.reset(),gt&&!En&&!We.fresh&&li("pause"),Bn()}window.addEventListener("blur",Iu);document.addEventListener("visibilitychange",()=>{document.hidden&&Iu()});window.addEventListener("pagehide",Bn);function Ns(i,e){let t=dt(i);t.textContent!==String(e)&&(t.textContent=e)}function xg(){let i=gt.time,[e,t]=Zi(xe);Ns("speed",xe.speed<1e4?xe.speed:xe.speed<1e6?Math.floor(xe.speed/1e3)+"k":Math.floor(xe.speed/1e6)+"m"),Ns("level","Level "+e),dt("exp").style.width=t*100+"%",Ns("stage","Stage "+(We.stage+1)),Ns("name",Tr[We.stage]),Ns("wins",xe.wins>=1e4?Math.floor(xe.wins/1e3)+"k":xe.wins),dt("done").style.width=He((We.s-rt[We.stage])/On[We.stage]*100,0,100)+"%";let n=Math.round(parseFloat(dt("done").style.width));+dt("road").getAttribute("aria-valuenow")!==n&&dt("road").setAttribute("aria-valuenow",n);let s=xe.less?16:We.ground?Math.hypot(We.vx,We.vs)<.15?16:Math.floor(We.strides%2*8):22+(We.vy<0?1:0);dt("mini").style.backgroundPosition=s%8*100/7+"% "+Math.floor(s/8)*50+"%",dt("hint").classList.toggle("hide",!We.fresh);let r=Ls(We),a=r&&!We.loss&&We.ground&&We.vs>0&&r.lip>=We.s&&r.lip-We.s<Math.min(.53*We.vs,Math.max(1.42,.71*We.vs-(r.end-r.lip)-.22));dt("hop").classList.toggle("cue",!!a),a?Ki("Jump",.09):gt.training?Ki("Training \xB7 Move to finish",.1):We.chase>0&&!We.loss&&We.s-rt[We.stage]-We.chase<7&&Ki("Outrun the storm",.1),dt("notice").style.opacity=i<Bs?1:0,dt("fade").style.opacity=We.crash&&!xe.less?He((We.crash.age-We.crash.duration+.21)*5.4,0,1):0,dt("pop").style.opacity=i<Cr?1:0,i<Cr&&(dt("pop").style.transform="translateY("+Math.round((Cr-i)*72-36)+"px)")}async function _g(){await Promise.all([hc(),document.fonts.load("600 110px Dm"),document.fonts.load("550 30px Fraunces")]),$i=await _u(),gt=bu(xe,mg),We=gt.p,Au();let i=performance.now(),e=0;function t(n){let s=He((n-i)/1e3,0,.072);if(i=n,zn.update(We,En),En&&$i.resized&&$i.draw(We,gt.time,0,xe,!0,gt.rival()),!En&&s>0){let r=(...a)=>a.some(o=>ji.has(o));gt.advance(s,{up:r("KeyW","ArrowUp")||Math.max(0,Ji.axes.y),down:r("KeyS","ArrowDown")||Math.max(0,-Ji.axes.y),left:r("KeyA","ArrowLeft")||Math.max(0,-Ji.axes.x),right:r("KeyD","ArrowRight")||Math.max(0,Ji.axes.x),slow:r("ShiftLeft","ShiftRight")}),$i.draw(We,gt.time,s,xe,Po,gt.rival()),Po&&(dt("loading").hidden=!0),Po=!1,xg(),gt.time-e>2&&(Bn(),e=gt.time)}requestAnimationFrame(t)}requestAnimationFrame(t)}_g().catch(i=>{console.error(i);let e=dt("loading");e.hidden=!1,e.querySelector("span").textContent=/WebGL/i.test(i.message)?"Open in a browser with WebGL 2 and hardware acceleration enabled.":"The course could not load. Check your connection and try again.";let t=e.querySelector("button");t.hidden=!1,t.onclick=()=>location.reload()});})();

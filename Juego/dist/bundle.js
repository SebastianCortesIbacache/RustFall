/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Zf=0,fu=1,Yf=2;var js=1,jf=2,Kr=3,$i=0,vi=1,Ht=2,Qi=0,xs=1,St=2,pu=3,mu=4,Kf=5;var Ks=100,Jf=101,$f=102,Qf=103,ep=104,tp=200,ip=201,np=202,sp=203,gu=204,xu=205,rp=206,op=207,ap=208,lp=209,cp=210,hp=211,up=212,dp=213,fp=214,gl=0,xl=1,vl=2,Nr=3,yl=4,_l=5,bl=6,Ml=7,vu=0,pp=1,mp=2,gn=0,oa=1,aa=2,la=3,ca=4,ha=5,Js=6,ua=7,tu="attached",gp="detached",yu=300,vs=301,$s=302,Jr=303,Ol=304,da=306,Gt=1e3,Xt=1001,ds=1002,Qt=1003,kl=1004;var Qs=1005;var Mt=1006,$r=1007;var ai=1008;var Hi=1009,_u=1010,bu=1011,Qr=1012,Vl=1013,xn=1014,Xi=1015,yi=1016,Gl=1017,Wl=1018,eo=1020,Mu=35902,Su=35899,Eu=1021,Tu=1022,qi=1023,Sn=1026,ys=1027,Xl=1028,ql=1029,_s=1030,Zl=1031;var Yl=1033,fa=33776,pa=33777,ma=33778,ga=33779,jl=35840,Kl=35841,Jl=35842,$l=35843,Ql=36196,ec=37492,tc=37496,ic=37488,nc=37489,xa=37490,sc=37491,rc=37808,oc=37809,ac=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,yc=36492,_c=36494,bc=36495,Mc=36283,Sc=36284,va=36285,Ec=36286;var zs=2300,Hs=2301,fl=2302,iu=2303,nu=2400,su=2401,ru=2402,xp=2500;var wu=0,ya=1,to=2,vp=3200;var Tc=0,yp=1,$n="",nt="srgb",Ii="srgb-linear",zo="linear",vt="srgb";var pl=7680;var _p=519,bp=512,Mp=513,Sp=514,wc=515,Ep=516,Tp=517,Rc=518,wp=519,Ru=35044,Qn=35048;var Au="300 es",hn=2e3,Br=2001;function S0(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function E0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rp(){let s=Ur("canvas");return s.style.display="block",s}var lf={},Fr=null;function Ho(...s){let e="THREE."+s.shift();Fr?Fr("log",e,...s):console.log(e,...s)}function Ap(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Oe(...s){s=Ap(s);let e="THREE."+s.shift();if(Fr)Fr("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Xe(...s){s=Ap(s);let e="THREE."+s.shift();if(Fr)Fr("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Fs(...s){let e=s.join(" ");e in lf||(lf[e]=!0,Oe(...s))}function Cp(s,e,t){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Ip={[gl]:xl,[vl]:bl,[yl]:Ml,[Nr]:_l,[xl]:gl,[bl]:vl,[Ml]:yl,[_l]:Nr},En=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,e);e.target=null}}},bi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cf=1234567,Uo=Math.PI/180,Os=180/Math.PI;function un(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(bi[s&255]+bi[s>>8&255]+bi[s>>16&255]+bi[s>>24&255]+"-"+bi[e&255]+bi[e>>8&255]+"-"+bi[e>>16&15|64]+bi[e>>24&255]+"-"+bi[t&63|128]+bi[t>>8&255]+"-"+bi[t>>16&255]+bi[t>>24&255]+bi[i&255]+bi[i>>8&255]+bi[i>>16&255]+bi[i>>24&255]).toLowerCase()}function at(s,e,t){return Math.max(e,Math.min(t,s))}function Cu(s,e){return(s%e+e)%e}function T0(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)}function w0(s,e,t){return s!==e?(t-s)/(e-s):0}function Fo(s,e,t){return(1-t)*s+t*e}function R0(s,e,t,i){return Fo(s,e,1-Math.exp(-t*i))}function A0(s,e=1){return e-Math.abs(Cu(s,e*2)-e)}function C0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function I0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function P0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function L0(s,e){return s+Math.random()*(e-s)}function D0(s){return s*(.5-Math.random())}function N0(s){s!==void 0&&(cf=s);let e=cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function B0(s){return s*Uo}function U0(s){return s*Os}function F0(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function z0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function H0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function O0(s,e,t,i,n){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+i)/2),h=o((e+i)/2),d=r((e-i)/2),u=o((e-i)/2),f=r((i-e)/2),m=o((i-e)/2);switch(n){case"XYX":s.set(a*h,c*d,c*u,a*l);break;case"YZY":s.set(c*u,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*u,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function wt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var qt={DEG2RAD:Uo,RAD2DEG:Os,generateUUID:un,clamp:at,euclideanModulo:Cu,mapLinear:T0,inverseLerp:w0,lerp:Fo,damp:R0,pingpong:A0,smoothstep:C0,smootherstep:I0,randInt:P0,randFloat:L0,randFloatSpread:D0,seededRandom:N0,degToRad:B0,radToDeg:U0,isPowerOfTwo:F0,ceilPowerOfTwo:z0,floorPowerOfTwo:H0,setQuaternionFromProperEuler:O0,normalize:wt,denormalize:cn},ge=class s{static{s.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*i-o*n+e.x,this.y=r*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Si=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],u=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(d!==x||c!==u||l!==f||h!==m){let p=c*u+l*f+h*m+d*x;p<0&&(u=-u,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let b=Math.acos(p),E=Math.sin(b);g=Math.sin(g*b)/E,a=Math.sin(a*b)/E,c=c*g+u*a,l=l*g+f*a,h=h*g+m*a,d=d*g+x*a}else{c=c*g+u*a,l=l*g+f*a,h=h*g+m*a,d=d*g+x*a;let b=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=b,l*=b,h*=b,d*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[o],u=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*d+c*f-l*u,e[t+1]=c*m+h*u+l*d-a*f,e[t+2]=l*m+h*f+a*u-c*d,e[t+3]=h*m-a*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),d=a(r/2),u=c(i/2),f=c(n/2),m=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d+u*f*m;break;case"YZX":this._x=u*h*d+l*f*m,this._y=l*f*d+u*h*m,this._z=l*h*m-u*f*d,this._w=l*h*d-u*f*m;break;case"XZY":this._x=u*h*d-l*f*m,this._y=l*f*d-u*h*m,this._z=l*h*m+u*f*d,this._w=l*h*d+u*f*m;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(r+l)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{static{s.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,o=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*n-a*i),h=2*(a*t-r*n),d=2*(r*i-o*t);return this.x=t+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=n+c*d+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ih.copy(this).projectOnVector(e),this.sub(Ih)}reflect(e){return this.sub(Ih.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ih=new C,hf=new Si,Ze=class s{static{s.prototype.isMatrix3=!0}constructor(e,t,i,n,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,c,l)}set(e,t,i,n,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],m=i[8],x=n[0],p=n[3],g=n[6],b=n[1],E=n[4],y=n[7],v=n[2],S=n[5],R=n[8];return r[0]=o*x+a*b+c*v,r[3]=o*p+a*E+c*S,r[6]=o*g+a*y+c*R,r[1]=l*x+h*b+d*v,r[4]=l*p+h*E+d*S,r[7]=l*g+h*y+d*R,r[2]=u*x+f*b+m*v,r[5]=u*p+f*E+m*S,r[8]=u*g+f*y+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,m=t*d+i*u+n*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(n*l-h*i)*x,e[2]=(a*i-n*o)*x,e[3]=u*x,e[4]=(h*t-n*c)*x,e[5]=(n*r-a*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-n*l,n*c,-n*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ph=new Ze,uf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),df=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let s={enabled:!0,workingColorSpace:Ii,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(n.r=Gn(n.r),n.g=Gn(n.g),n.b=Gn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(n.r=Dr(n.r),n.g=Dr(n.g),n.b=Dr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===$n?zo:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Fs("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Fs("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ii]:{primaries:e,whitePoint:i,transfer:zo,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:nt},outputColorSpaceConfig:{drawingBufferColorSpace:nt}},[nt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:uf,fromXYZ:df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:nt}}}),s}var $e=k0();function Gn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,Sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{mr===void 0&&(mr=Ur("canvas")),mr.width=e.width,mr.height=e.height;let n=mr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=mr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=Gn(r[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gn(t[i]/255)*255):t[i]=Gn(t[i]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Lh(n[o].image)):r.push(Lh(n[o]))}else r=Lh(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Lh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Sl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var G0=0,Dh=new C,li=class s extends En{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=Xt,n=Xt,r=Mt,o=ai,a=qi,c=Hi,l=s.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G0++}),this.uuid=un(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gt:e.x=e.x-Math.floor(e.x);break;case Xt:e.x=e.x<0?0:1;break;case ds:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gt:e.y=e.y-Math.floor(e.y);break;case Xt:e.y=e.y<0?0:1;break;case ds:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=yu;li.DEFAULT_ANISOTROPY=1;var Rt=class s{static{s.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,y=(f+1)/2,v=(g+1)/2,S=(h+u)/4,R=(d+x)/4,_=(m+p)/4;return E>y&&E>v?E<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(E),n=S/i,r=R/i):y>v?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=_/n):v<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(v),i=R/r,n=_/r),this.set(i,n,r,t),this}let b=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-m)/b,this.y=(d-x)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},El=class extends En{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let n={width:e,height:t,depth:i.depth},r=new li(n),o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends El{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends li{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=Xt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class s{static{s.prototype.isMatrix4=!0}constructor(e,t,i,n,r,o,a,c,l,h,d,u,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,o,a,c,l,h,d,u,f,m,x,p)}set(e,t,i,n,r,o,a,c,l,h,d,u,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+m*l,t[5]=u-x*l,t[9]=-a*c,t[2]=x-u*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let u=c*h,f=c*d,m=l*h,x=l*d;t[0]=u+x*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=x+u*a,t[10]=o*c}else if(e.order==="ZXY"){let u=c*h,f=c*d,m=l*h,x=l*d;t[0]=u-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=x-u*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let u=o*h,f=o*d,m=a*h,x=a*d;t[0]=c*h,t[4]=m*l-f,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let u=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+f,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=o*c,f=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=o*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,X0)}lookAt(e,t,i){let n=this.elements;return Gi.subVectors(e,t),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),os.crossVectors(i,Gi),os.lengthSq()===0&&(Math.abs(i.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),os.crossVectors(i,Gi)),os.normalize(),Ha.crossVectors(Gi,os),n[0]=os.x,n[4]=Ha.x,n[8]=Gi.x,n[1]=os.y,n[5]=Ha.y,n[9]=Gi.y,n[2]=os.z,n[6]=Ha.z,n[10]=Gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],b=i[3],E=i[7],y=i[11],v=i[15],S=n[0],R=n[4],_=n[8],w=n[12],A=n[1],I=n[5],D=n[9],N=n[13],P=n[2],H=n[6],X=n[10],q=n[14],$=n[3],k=n[7],O=n[11],J=n[15];return r[0]=o*S+a*A+c*P+l*$,r[4]=o*R+a*I+c*H+l*k,r[8]=o*_+a*D+c*X+l*O,r[12]=o*w+a*N+c*q+l*J,r[1]=h*S+d*A+u*P+f*$,r[5]=h*R+d*I+u*H+f*k,r[9]=h*_+d*D+u*X+f*O,r[13]=h*w+d*N+u*q+f*J,r[2]=m*S+x*A+p*P+g*$,r[6]=m*R+x*I+p*H+g*k,r[10]=m*_+x*D+p*X+g*O,r[14]=m*w+x*N+p*q+g*J,r[3]=b*S+E*A+y*P+v*$,r[7]=b*R+E*I+y*H+v*k,r[11]=b*_+E*D+y*X+v*O,r[15]=b*w+E*N+y*q+v*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],b=c*f-l*u,E=a*f-l*d,y=a*u-c*d,v=o*f-l*h,S=o*u-c*h,R=o*d-a*h;return t*(x*b-p*E+g*y)-i*(m*b-p*v+g*S)+n*(m*E-x*v+g*R)-r*(m*y-x*S+p*R)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-i*(r*h-a*c)+n*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],b=t*a-i*o,E=t*c-n*o,y=t*l-r*o,v=i*c-n*a,S=i*l-r*a,R=n*l-r*c,_=h*x-d*m,w=h*p-u*m,A=h*g-f*m,I=d*p-u*x,D=d*g-f*x,N=u*g-f*p,P=b*N-E*D+y*I+v*A-S*w+R*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return e[0]=(a*N-c*D+l*I)*H,e[1]=(n*D-i*N-r*I)*H,e[2]=(x*R-p*S+g*v)*H,e[3]=(u*S-d*R-f*v)*H,e[4]=(c*A-o*N-l*w)*H,e[5]=(t*N-n*A+r*w)*H,e[6]=(p*y-m*R-g*E)*H,e[7]=(h*R-u*y+f*E)*H,e[8]=(o*D-a*A+l*_)*H,e[9]=(i*A-t*D-r*_)*H,e[10]=(m*S-x*y+g*b)*H,e[11]=(d*y-h*S-f*b)*H,e[12]=(a*w-o*I-c*_)*H,e[13]=(t*I-i*w+n*_)*H,e[14]=(x*E-m*v-p*b)*H,e[15]=(h*v-d*E+u*b)*H,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,o){return this.set(1,i,r,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,m=r*d,x=o*h,p=o*d,g=a*d,b=c*l,E=c*h,y=c*d,v=i.x,S=i.y,R=i.z;return n[0]=(1-(x+g))*v,n[1]=(f+y)*v,n[2]=(m-E)*v,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(u+g))*S,n[6]=(p+b)*S,n[7]=0,n[8]=(m+E)*R,n[9]=(p-b)*R,n[10]=(1-(u+x))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let o=gr.set(n[0],n[1],n[2]).length(),a=gr.set(n[4],n[5],n[6]).length(),c=gr.set(n[8],n[9],n[10]).length();r<0&&(o=-o),rn.copy(this);let l=1/o,h=1/a,d=1/c;return rn.elements[0]*=l,rn.elements[1]*=l,rn.elements[2]*=l,rn.elements[4]*=h,rn.elements[5]*=h,rn.elements[6]*=h,rn.elements[8]*=d,rn.elements[9]*=d,rn.elements[10]*=d,t.setFromRotationMatrix(rn),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,n,r,o,a=hn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(i-n),u=(t+e)/(t-e),f=(i+n)/(i-n),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===hn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Br)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,r,o,a=hn,c=!1){let l=this.elements,h=2/(t-e),d=2/(i-n),u=-(t+e)/(t-e),f=-(i+n)/(i-n),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===hn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Br)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},gr=new C,rn=new je,W0=new C(0,0,0),X0=new C(1,1,1),os=new C,Ha=new C,Gi=new C,ff=new je,pf=new Si,Wn=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ff,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},q0=0,mf=new C,xr=new Si,Un=new je,Oa=new C,To=new C,Z0=new C,Y0=new Si,gf=new C(1,0,0),xf=new C(0,1,0),vf=new C(0,0,1),yf={type:"added"},j0={type:"removed"},vr={type:"childadded",child:null},Nh={type:"childremoved",child:null},At=class s extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new Wn,i=new Si,n=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new je},normalMatrix:{value:new Ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(xf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(xf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Oa.copy(e):Oa.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(To,Oa,this.up):Un.lookAt(Oa,To,this.up),this.quaternion.setFromRotationMatrix(Un),n&&(Un.extractRotation(n.matrixWorld),xr.setFromRotationMatrix(Un),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yf),vr.child=e,this.dispatchEvent(vr),vr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j0),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yf),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Z0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*n,r[13]+=i-r[1]*t-r[5]*i-r[9]*n,r[14]+=n-r[2]*t-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));n.material=a}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),d=o(e.shapes),u=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};At.DEFAULT_UP=new C(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ct=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},K0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K0)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},ka={h:0,s:0,l:0};function Bh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var re=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=$e.workingColorSpace){return this.r=e,this.g=t,this.b=i,$e.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=$e.workingColorSpace){if(e=Cu(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,o=2*i-r;this.r=Bh(o,r,e+1/3),this.g=Bh(o,r,e),this.b=Bh(o,r,e-1/3)}return $e.colorSpaceToWorking(this,n),this}setStyle(e,t=nt){function i(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nt){let i=Pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gn(e.r),this.g=Gn(e.g),this.b=Gn(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nt){return $e.workingToColorSpace(Mi.copy(this),e),Math.round(at(Mi.r*255,0,255))*65536+Math.round(at(Mi.g*255,0,255))*256+Math.round(at(Mi.b*255,0,255))}getHexString(e=nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Mi.copy(this),t);let i=Mi.r,n=Mi.g,r=Mi.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Mi.copy(this),t),e.r=Mi.r,e.g=Mi.g,e.b=Mi.b,e}getStyle(e=nt){$e.workingToColorSpace(Mi.copy(this),e);let t=Mi.r,i=Mi.g,n=Mi.b;return e!==nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(ka);let i=Fo(as.h,ka.h,t),n=Fo(as.s,ka.s,t),r=Fo(as.l,ka.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new re;re.NAMES=Pp;var Vo=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new re(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Go=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},on=new C,Fn=new C,Uh=new C,zn=new C,yr=new C,_r=new C,_f=new C,Fh=new C,zh=new C,Hh=new C,Oh=new Rt,kh=new Rt,Vh=new Rt,Vn=class s{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),on.subVectors(e,t),n.cross(on);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){on.subVectors(n,t),Fn.subVectors(i,t),Uh.subVectors(e,t);let o=on.dot(on),a=on.dot(Fn),c=on.dot(Uh),l=Fn.dot(Fn),h=Fn.dot(Uh),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(l*c-a*h)*u,m=(o*h-a*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,zn)===null?!1:zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(e,t,i,n,r,o,a,c){return this.getBarycoord(e,t,i,n,zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,zn.x),c.addScaledVector(o,zn.y),c.addScaledVector(a,zn.z),c)}static getInterpolatedAttribute(e,t,i,n,r,o){return Oh.setScalar(0),kh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(e,t),kh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Oh,r.x),o.addScaledVector(kh,r.y),o.addScaledVector(Vh,r.z),o}static isFrontFacing(e,t,i,n){return on.subVectors(i,t),Fn.subVectors(e,t),on.cross(Fn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),on.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,o,a;yr.subVectors(n,i),_r.subVectors(r,i),Fh.subVectors(e,i);let c=yr.dot(Fh),l=_r.dot(Fh);if(c<=0&&l<=0)return t.copy(i);zh.subVectors(e,n);let h=yr.dot(zh),d=_r.dot(zh);if(h>=0&&d<=h)return t.copy(n);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(yr,o);Hh.subVectors(e,r);let f=yr.dot(Hh),m=_r.dot(Hh);if(m>=0&&f<=m)return t.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(_r,a);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return _f.subVectors(r,n),a=(d-h)/(d-h+(f-m)),t.copy(n).addScaledVector(_f,a);let g=1/(p+x+u);return o=x*g,a=u*g,t.copy(i).addScaledVector(yr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,an):an.fromBufferAttribute(r,o),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Va.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Va.copy(i.boundingBox)),Va.applyMatrix4(e.matrixWorld),this.union(Va)}let n=e.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Ga.subVectors(this.max,wo),br.subVectors(e.a,wo),Mr.subVectors(e.b,wo),Sr.subVectors(e.c,wo),ls.subVectors(Mr,br),cs.subVectors(Sr,Mr),Ds.subVectors(br,Sr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ds.z,Ds.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ds.z,0,-Ds.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ds.y,Ds.x,0];return!Gh(t,br,Mr,Sr,Ga)||(t=[1,0,0,0,1,0,0,0,1],!Gh(t,br,Mr,Sr,Ga))?!1:(Wa.crossVectors(ls,cs),t=[Wa.x,Wa.y,Wa.z],Gh(t,br,Mr,Sr,Ga))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new C,new C,new C,new C,new C,new C,new C,new C],an=new C,Va=new xi,br=new C,Mr=new C,Sr=new C,ls=new C,cs=new C,Ds=new C,wo=new C,Ga=new C,Wa=new C,Ns=new C;function Gh(s,e,t,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Ns.fromArray(s,r);let a=n.x*Math.abs(Ns.x)+n.y*Math.abs(Ns.y)+n.z*Math.abs(Ns.z),c=e.dot(Ns),l=t.dot(Ns),h=i.dot(Ns);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var si=new C,Xa=new ge,J0=0,$t=class extends En{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ru,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Xa.fromBufferAttribute(this,t),Xa.applyMatrix3(e),this.setXY(t,Xa.x,Xa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix3(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyMatrix4(e),this.setXYZ(t,si.x,si.y,si.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.applyNormalMatrix(e),this.setXYZ(t,si.x,si.y,si.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)si.fromBufferAttribute(this,t),si.transformDirection(e),this.setXYZ(t,si.x,si.y,si.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}};var Wo=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ze=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}},$0=new xi,Ro=new C,Wh=new C,Ui=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$0.setFromPoints(e).getCenter(i);let n=0;for(let r=0,o=e.length;r<o;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ro.subVectors(e,this.center);let t=Ro.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Ro,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ro.copy(e.center).add(Wh)),this.expandByPoint(Ro.copy(e.center).sub(Wh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q0=0,Ji=new je,Xh=new At,Er=new C,Wi=new xi,Ao=new xi,pi=new C,st=class s extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S0(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return Xh.lookAt(e),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(pi.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(pi),pi.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(pi)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(pi.addVectors(Wi.min,Ao.min),Wi.expandByPoint(pi),pi.addVectors(Wi.max,Ao.max),Wi.expandByPoint(pi)):(Wi.expandByPoint(Ao.min),Wi.expandByPoint(Ao.max))}Wi.getCenter(i);let n=0;for(let r=0,o=e.count;r<o;r++)pi.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(pi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)pi.fromBufferAttribute(a,l),c&&(Er.fromBufferAttribute(e,l),pi.add(Er)),n=Math.max(n,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[];for(let _=0;_<i.count;_++)a[_]=new C,c[_]=new C;let l=new C,h=new C,d=new C,u=new ge,f=new ge,m=new ge,x=new C,p=new C;function g(_,w,A){l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,A),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,A),h.sub(l),d.sub(l),f.sub(u),m.sub(u);let I=1/(f.x*m.y-m.x*f.y);isFinite(I)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(I),p.copy(d).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(I),a[_].add(x),a[w].add(x),a[A].add(x),c[_].add(p),c[w].add(p),c[A].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let _=0,w=b.length;_<w;++_){let A=b[_],I=A.start,D=A.count;for(let N=I,P=I+D;N<P;N+=3)g(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let E=new C,y=new C,v=new C,S=new C;function R(_){v.fromBufferAttribute(n,_),S.copy(v);let w=a[_];E.copy(w),E.sub(v.multiplyScalar(v.dot(w))).normalize(),y.crossVectors(S,w);let I=y.dot(c[_])<0?-1:1;o.setXYZW(_,E.x,E.y,E.z,I)}for(let _=0,w=b.length;_<w;++_){let A=b[_],I=A.start,D=A.count;for(let N=I,P=I+D;N<P;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,d=new C;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),x=e.getX(u+1),p=e.getX(u+2);n.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),a.add(h),c.add(h),l.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)n.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h),f=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let g=0;g<h;g++)u[m++]=l[f++]}return new $t(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=e(c,i);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(n[c]=h,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ru,this.updateRanges=[],this.version=0,this.uuid=un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Ci=new C,dn=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Ci.fromBufferAttribute(this,t),Ci.applyMatrix4(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ci.fromBufferAttribute(this,t),Ci.applyNormalMatrix(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ci.fromBufferAttribute(this,t),Ci.transformDirection(e),this.setXYZ(t,Ci.x,Ci.y,Ci.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=cn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=wt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),i=wt(i,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ho("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ho("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qh=new C,eg=new C,tg=new Ze,ln=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=qh.subVectors(i,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(qh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tg.getNormalMatrix(e),n=this.coplanarPoint(qh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ig=0,Pi=class extends En{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=un(),this.name="",this.type="Material",this.blending=xs,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gu,this.blendDst=xu,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_p,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pl,this.stencilZFail=pl,this.stencilZPass=pl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=n(e.textures),o=n(e.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new re().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ln().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qn=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Co=new C,wr=new C,Rr=new C,Ar=new ge,Io=new ge,Lp=new je,qa=new C,Po=new C,Za=new C,bf=new ge,Zh=new ge,Mf=new ge,fs=class extends At{constructor(e=new qn){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new st;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xn(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new dn(i,3,0,!1)),Tr.setAttribute("uv",new dn(i,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),Lp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-Rr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;Ya(qa.set(-.5,-.5,0),Rr,o,wr,n,r),Ya(Po.set(.5,-.5,0),Rr,o,wr,n,r),Ya(Za.set(.5,.5,0),Rr,o,wr,n,r),bf.set(0,0),Zh.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(qa,Po,Za,!1,Co);if(a===null&&(Ya(Po.set(-.5,.5,0),Rr,o,wr,n,r),Zh.set(0,1),a=e.ray.intersectTriangle(qa,Za,Po,!1,Co),a===null))return;let c=e.ray.origin.distanceTo(Co);c<e.near||c>e.far||t.push({distance:c,point:Co.clone(),uv:Vn.getInterpolation(Co,qa,Po,Za,bf,Zh,Mf,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ya(s,e,t,i,n,r){Ar.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(Io.x=r*Ar.x-n*Ar.y,Io.y=n*Ar.x+r*Ar.y):Io.copy(Ar),s.copy(e),s.x+=Io.x,s.y+=Io.y,s.applyMatrix4(Lp)}var On=new C,Yh=new C,ja=new C,Ka=new C,ks=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,On)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=On.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(On.copy(this.origin).addScaledVector(this.direction,t),On.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Yh.copy(e).add(t).multiplyScalar(.5),ja.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Yh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(ja),a=Ka.dot(this.direction),c=-Ka.dot(ja),l=Ka.lengthSq(),h=Math.abs(1-o*o),d,u,f,m;if(h>0)if(d=o*c-a,u=o*a-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Yh).addScaledVector(ja,u),f}intersectSphere(e,t){if(e.radius<0)return null;On.subVectors(e.center,this.origin);let i=On.dot(this.direction),n=On.dot(On)-i*i,r=e.radius*e.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(a=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,On)!==null}intersectTriangle(e,t,i,n,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=e.x-o.x,u=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,b=i.y-o.y,E=i.z-o.z,y=Math.abs(c),v=Math.abs(l),S=Math.abs(h),R,_,w,A,I,D,N,P,H,X,q,$;if(y>=v&&y>=S?(w=c,D=d,H=m,$=g,c>=0?(R=l,_=h,A=u,I=f,N=x,P=p,X=b,q=E):(R=h,_=l,A=f,I=u,N=p,P=x,X=E,q=b)):v>=S?(w=l,D=u,H=x,$=b,l>=0?(R=h,_=c,A=f,I=d,N=p,P=m,X=E,q=g):(R=c,_=h,A=d,I=f,N=m,P=p,X=g,q=E)):(w=h,D=f,H=p,$=E,h>=0?(R=c,_=l,A=d,I=u,N=m,P=x,X=g,q=b):(R=l,_=c,A=u,I=d,N=x,P=m,X=b,q=g)),w===0)return null;let k=R/w,O=_/w,J=1/w,_e=A-k*D,pe=I-O*D,ie=N-k*H,me=P-O*H,Se=X-k*$,Y=q-O*$,K=Se*me-Y*ie,ce=_e*Y-pe*Se,Ae=ie*pe-me*_e;if(n){if(K<0||ce<0||Ae<0)return null}else if((K<0||ce<0||Ae<0)&&(K>0||ce>0||Ae>0))return null;let xe=K+ce+Ae;if(xe===0)return null;let qe=J*(K*D+ce*H+Ae*$);return(xe>0?qe<0:qe>0)?null:this.at(qe/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sf=new je,Bs=new ks,Ja=new Ui,Ef=new C,$a=new C,Qa=new C,el=new C,jh=new C,tl=new C,Tf=new C,il=new C,se=class extends At{constructor(e=new st,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(jh.fromBufferAttribute(d,e),o?tl.addScaledVector(jh,h):tl.addScaledVector(jh.sub(t),h))}t.add(tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ja.copy(i.boundingSphere),Ja.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ja.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ja,Ef)===null||Bs.origin.distanceToSquared(Ef)>(e.far-e.near)**2))&&(Sf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(Sf),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],b=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,v=E;y<v;y+=3){let S=a.getX(y),R=a.getX(y+1),_=a.getX(y+2);n=nl(this,g,e,i,l,h,d,S,R,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=a.getX(p),E=a.getX(p+1),y=a.getX(p+2);n=nl(this,o,e,i,l,h,d,b,E,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=u.length;m<x;m++){let p=u[m],g=o[p.materialIndex],b=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=b,v=E;y<v;y+=3){let S=y,R=y+1,_=y+2;n=nl(this,g,e,i,l,h,d,S,R,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let b=p,E=p+1,y=p+2;n=nl(this,o,e,i,l,h,d,b,E,y),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}};function ng(s,e,t,i,n,r,o,a){let c;if(e.side===vi?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,e.side===$i,a),c===null)return null;il.copy(a),il.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(il);return l<t.near||l>t.far?null:{distance:l,point:il.clone(),object:s}}function nl(s,e,t,i,n,r,o,a,c,l){s.getVertexPosition(a,$a),s.getVertexPosition(c,Qa),s.getVertexPosition(l,el);let h=ng(s,e,t,i,$a,Qa,el,Tf);if(h){let d=new C;Vn.getBarycoord(Tf,$a,Qa,el,d),n&&(h.uv=Vn.getInterpolatedAttribute(n,a,c,l,d,new ge)),r&&(h.uv1=Vn.getInterpolatedAttribute(r,a,c,l,d,new ge)),o&&(h.normal=Vn.getInterpolatedAttribute(o,a,c,l,d,new C),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new C,materialIndex:0};Vn.getNormal($a,Qa,el,u.normal),h.face=u,h.barycoord=d}return h}var Lo=new Rt,wf=new Rt,Rf=new Rt,sg=new Rt,Af=new je,sl=new C,Kh=new Ui,Cf=new je,Jh=new ks,qo=class extends se{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tu,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sl),this.boundingBox.expandByPoint(sl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ui),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,sl),this.boundingSphere.expandByPoint(sl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kh.copy(this.boundingSphere),Kh.applyMatrix4(n),e.ray.intersectsSphere(Kh)!==!1&&(Cf.copy(n).invert(),Jh.copy(e.ray).applyMatrix4(Cf),!(this.boundingBox!==null&&Jh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Rt,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;wf.fromBufferAttribute(n.attributes.skinIndex,e),Rf.fromBufferAttribute(n.attributes.skinWeight,e),t.isVector4?(Lo.copy(t),t.set(0,0,0,0)):(Lo.set(...t,1),t.set(0,0,0)),Lo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Rf.getComponent(r);if(o!==0){let a=wf.getComponent(r);Af.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(sg.copy(Lo).applyMatrix4(Af),o)}}return t.isVector4&&(t.w=Lo.w),t.applyMatrix4(this.bindMatrixInverse)}},Or=class extends At{constructor(){super(),this.isBone=!0,this.type="Bone"}},kr=class extends li{constructor(e=null,t=1,i=1,n,r,o,a,c,l=Qt,h=Qt,d,u){super(null,o,a,c,l,h,n,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},If=new je,rg=new je,Zo=class s{constructor(e=[],t=[]){this.uuid=un(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new je;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:rg;If.multiplyMatrices(a,t[r]),If.toArray(i,r*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new kr(t,e,e,qi,Xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let o=t[n];e.bones.push(o.uuid);let a=i[n];e.boneInverses.push(a.toArray())}return e}},Ei=class extends $t{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new je,Pf=new je,rl=[],Lf=new xi,og=new je,Do=new se,No=new Ui,fn=class extends se{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ei(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,og)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),Lf.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Lf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Cr),No.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=e*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Cr),Pf.multiplyMatrices(i,Cr),Do.matrixWorld=Pf,Do.raycast(e,rl);for(let o=0,a=rl.length;o<a;o++){let c=rl[o];c.instanceId=r,c.object=this,t.push(c)}rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(n*this.count),n,this.count,Xl,Xi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*e;return r[c]=a,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Us=new Ui,ag=new ge(.5,.5),ol=new C,Vr=class{constructor(e=new ln,t=new ln,i=new ln,n=new ln,r=new ln,o=new ln){this.planes=[e,t,i,n,r,o]}set(e,t,i,n,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hn,i=!1){let n=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],b=r[12],E=r[13],y=r[14],v=r[15];if(n[0].setComponents(l-o,f-h,g-m,v-b).normalize(),n[1].setComponents(l+o,f+h,g+m,v+b).normalize(),n[2].setComponents(l+a,f+d,g+x,v+E).normalize(),n[3].setComponents(l-a,f-d,g-x,v-E).normalize(),i)n[4].setComponents(c,u,p,y).normalize(),n[5].setComponents(l-c,f-u,g-p,v-y).normalize();else if(n[4].setComponents(l-c,f-u,g-p,v-y).normalize(),t===hn)n[5].setComponents(l+c,f+u,g+p,v+y).normalize();else if(t===Br)n[5].setComponents(c,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(e){Us.center.set(0,0,0);let t=ag.distanceTo(e.center);return Us.radius=.7071067811865476+t,Us.applyMatrix4(e.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(ol.x=n.normal.x>0?e.max.x:e.min.x,ol.y=n.normal.y>0?e.max.y:e.min.y,ol.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Gr=class extends Pi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wl=new C,Rl=new C,Df=new je,Bo=new ks,al=new Ui,$h=new C,Nf=new C,Vs=class extends At{constructor(e=new st,t=new Gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)wl.fromBufferAttribute(t,n-1),Rl.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=wl.distanceTo(Rl);e.setAttribute("lineDistance",new ze(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(n),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Df.copy(n).invert(),Bo.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=h.getX(x),b=h.getX(x+1),E=ll(this,e,Bo,c,g,b,x);E&&t.push(E)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(f),g=ll(this,e,Bo,c,x,p,m-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,p=m-1;x<p;x+=l){let g=ll(this,e,Bo,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ll(this,e,Bo,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ll(s,e,t,i,n,r,o){let a=s.geometry.attributes.position;if(wl.fromBufferAttribute(a,n),Rl.fromBufferAttribute(a,r),t.distanceSqToSegment(wl,Rl,$h,Nf)>i)return;$h.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo($h);if(!(l<e.near||l>e.far))return{distance:l,point:Nf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Bf=new C,Uf=new C,Yo=class extends Vs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Bf.fromBufferAttribute(t,n),Uf.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Bf.distanceTo(Uf);e.setAttribute("lineDistance",new ze(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},jo=class extends Vs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Wr=class extends Pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ff=new je,ou=new ks,cl=new Ui,hl=new C,Gs=class extends At{constructor(e=new st,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(n),cl.radius+=r,e.ray.intersectsSphere(cl)===!1)return;Ff.copy(n).invert(),ou.copy(e.ray).applyMatrix4(Ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){let u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=u,x=f;m<x;m++){let p=l.getX(m);hl.fromBufferAttribute(d,p),zf(hl,p,c,n,e,t,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,x=f;m<x;m++)hl.fromBufferAttribute(d,m),zf(hl,m,c,n,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zf(s,e,t,i,n,r,o){let a=ou.distanceSqToPoint(s);if(a<t){let c=new C;ou.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ko=class extends li{constructor(e=[],t=vs,i,n,r,o,a,c,l,h){super(e,t,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jo=class extends li{constructor(e,t,i,n,r,o,a,c,l){super(e,t,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends li{constructor(e,t,i=xn,n,r,o,a=Qt,c=Qt,l,h=Sn,d=1){if(h!==Sn&&h!==ys)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Al=class extends ps{constructor(e,t=xn,i=vs,n,r,o=Qt,a=Qt,c,l=Sn){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,r,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$o=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class s extends st{constructor(e=1,t=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,i,t,e,o,r,0),m("z","y","x",1,-1,i,t,-e,o,r,1),m("x","z","y",1,1,e,i,t,n,o,2),m("x","z","y",1,-1,e,i,-t,n,o,3),m("x","y","z",1,-1,e,t,i,n,r,4),m("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function m(x,p,g,b,E,y,v,S,R,_,w){let A=y/R,I=v/_,D=y/2,N=v/2,P=S/2,H=R+1,X=_+1,q=0,$=0,k=new C;for(let O=0;O<X;O++){let J=O*I-N;for(let _e=0;_e<H;_e++){let pe=_e*A-D;k[x]=pe*b,k[p]=J*E,k[g]=P,l.push(k.x,k.y,k.z),k[x]=0,k[p]=0,k[g]=S>0?1:-1,h.push(k.x,k.y,k.z),d.push(_e/R),d.push(1-O/_),q+=1}}for(let O=0;O<_;O++)for(let J=0;J<R;J++){let _e=u+J+H*O,pe=u+J+H*(O+1),ie=u+(J+1)+H*(O+1),me=u+(J+1)+H*O;c.push(_e,pe,me),c.push(pe,ie,me),$+=6}a.addGroup(f,$,w),f+=$,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var oi=class s extends st{constructor(e=1,t=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,x=[],p=i/2,g=0;b(),o===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(u,3)),this.setAttribute("uv",new ze(f,2));function b(){let y=new C,v=new C,S=0,R=(t-e)/i;for(let _=0;_<=r;_++){let w=[],A=_/r,I=A*(t-e)+e;for(let D=0;D<=n;D++){let N=D/n,P=N*c+a,H=Math.sin(P),X=Math.cos(P);v.x=I*H,v.y=-A*i+p,v.z=I*X,d.push(v.x,v.y,v.z),y.set(H,R,X).normalize(),u.push(y.x,y.y,y.z),f.push(N,1-A),w.push(m++)}x.push(w)}for(let _=0;_<n;_++)for(let w=0;w<r;w++){let A=x[w][_],I=x[w+1][_],D=x[w+1][_+1],N=x[w][_+1];(e>0||w!==0)&&(h.push(A,I,N),S+=3),(t>0||w!==r-1)&&(h.push(I,D,N),S+=3)}l.addGroup(g,S,0),g+=S}function E(y){let v=m,S=new ge,R=new C,_=0,w=y===!0?e:t,A=y===!0?1:-1;for(let D=1;D<=n;D++)d.push(0,p*A,0),u.push(0,A,0),f.push(.5,.5),m++;let I=m;for(let D=0;D<=n;D++){let P=D/n*c+a,H=Math.cos(P),X=Math.sin(P);R.x=w*X,R.y=p*A,R.z=w*H,d.push(R.x,R.y,R.z),u.push(0,A,0),S.x=H*.5+.5,S.y=X*.5*A+.5,f.push(S.x,S.y),m++}for(let D=0;D<n;D++){let N=v+D,P=I+D;y===!0?h.push(P,P+1,N):h.push(P+1,P,N),_+=3}l.addGroup(g,_,y===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class s extends oi{constructor(e=1,t=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class s extends st{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],o=[];a(n),l(i),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let E=new C,y=new C,v=new C;for(let S=0;S<t.length;S+=3)f(t[S+0],E),f(t[S+1],y),f(t[S+2],v),c(E,y,v,b)}function c(b,E,y,v){let S=v+1,R=[];for(let _=0;_<=S;_++){R[_]=[];let w=b.clone().lerp(y,_/S),A=E.clone().lerp(y,_/S),I=S-_;for(let D=0;D<=I;D++)D===0&&_===S?R[_][D]=w:R[_][D]=w.clone().lerp(A,D/I)}for(let _=0;_<S;_++)for(let w=0;w<2*(S-_)-1;w++){let A=Math.floor(w/2);w%2===0?(u(R[_][A+1]),u(R[_+1][A]),u(R[_][A])):(u(R[_][A+1]),u(R[_+1][A+1]),u(R[_+1][A]))}}function l(b){let E=new C;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(b),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let b=new C;for(let E=0;E<r.length;E+=3){b.x=r[E+0],b.y=r[E+1],b.z=r[E+2];let y=p(b)/2/Math.PI+.5,v=g(b)/Math.PI+.5;o.push(y,1-v)}m(),d()}function d(){for(let b=0;b<o.length;b+=6){let E=o[b+0],y=o[b+2],v=o[b+4],S=Math.max(E,y,v),R=Math.min(E,y,v);S>.9&&R<.1&&(E<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),v<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,E){let y=b*3;E.x=e[y+0],E.y=e[y+1],E.z=e[y+2]}function m(){let b=new C,E=new C,y=new C,v=new C,S=new ge,R=new ge,_=new ge;for(let w=0,A=0;w<r.length;w+=9,A+=6){b.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(o[A+0],o[A+1]),R.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),v.copy(b).add(E).add(y).divideScalar(3);let I=p(v);x(S,A+0,b,I),x(R,A+2,E,I),x(_,A+4,y,I)}}function x(b,E,y,v){v<0&&b.x===1&&(o[E]=b.x-1),y.x===0&&y.z===0&&(o[E]=v/2/Math.PI+.5)}function p(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var qr=class s extends st{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=at(n,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/t,d=new C,u=new ge,f=new C,m=new C,x=new C,p=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let b=0;b<=t;b++){let E=i+b*h*n,y=Math.sin(E),v=Math.cos(E);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*y,d.y=e[S].y,d.z=e[S].x*v,o.push(d.x,d.y,d.z),u.x=b/t,u.y=S/(e.length-1),a.push(u.x,u.y);let R=c[3*S+0]*y,_=c[3*S+1],w=c[3*S+0]*v;l.push(R,_,w)}}for(let b=0;b<t;b++)for(let E=0;E<e.length-1;E++){let y=E+b*e.length,v=y,S=y+e.length,R=y+e.length+1,_=y+1;r.push(v,S,_),r.push(R,_,S)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},Qo=class s extends Cl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},ei=class s extends st{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,o=t/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,d=e/a,u=t/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let b=g*u-o;for(let E=0;E<l;E++){let y=E*d-r;m.push(y,-b,0),x.push(0,0,1),p.push(E/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let b=0;b<a;b++){let E=b+l*g,y=b+l*(g+1),v=b+1+l*(g+1),S=b+1+l*g;f.push(E,y,S),f.push(y,v,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var pn=class s extends st{constructor(e=1,t=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new C,u=new C,f=[],m=[],x=[],p=[];for(let g=0;g<=i;g++){let b=[],E=g/i,y=o+E*a,v=e*Math.cos(y),S=Math.sqrt(e*e-v*v),R=0;g===0&&o===0?R=.5/t:g===i&&c===Math.PI&&(R=-.5/t);for(let _=0;_<=t;_++){let w=_/t,A=n+w*r;d.x=-S*Math.cos(A),d.y=v,d.z=S*Math.sin(A),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),p.push(w+R,1-E),b.push(l++)}h.push(b)}for(let g=0;g<i;g++)for(let b=0;b<t;b++){let E=h[g][b+1],y=h[g][b],v=h[g+1][b],S=h[g+1][b+1];(g!==0||o>0)&&f.push(E,y,S),(g!==i-1||c<Math.PI)&&f.push(y,v,S)}this.setIndex(f),this.setAttribute("position",new ze(m,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ci=class s extends st{constructor(e=1,t=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],d=[],u=new C,f=new C,m=new C;for(let x=0;x<=i;x++){let p=o+x/i*a;for(let g=0;g<=n;g++){let b=g/n*r;f.x=(e+t*Math.cos(p))*Math.cos(b),f.y=(e+t*Math.cos(p))*Math.sin(b),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),m.subVectors(f,u).normalize(),h.push(m.x,m.y,m.z),d.push(g/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let p=1;p<=n;p++){let g=(n+1)*x+p-1,b=(n+1)*(x-1)+p-1,E=(n+1)*(x-1)+p,y=(n+1)*x+p;c.push(g,b,y),c.push(b,E,y)}this.setIndex(c),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function er(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];if(Hf(n))n.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Hf(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();e[t][i]=r}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Ti(s){let e={};for(let t=0;t<s.length;t++){let i=er(s[t]);for(let n in i)e[n]=i[n]}return e}function Hf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function lg(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Iu(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var vn={clone:er,merge:Ti},cg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,et=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cg,this.fragmentShader=hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new re().setHex(n.value);break;case"v2":this.uniforms[i].value=new ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new C().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(n.value);break;case"m4":this.uniforms[i].value=new je().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zr=class extends et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fi=class extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Il=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pl=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function ml(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function ug(s){function e(n,r){return s[n]-s[r]}let t=s.length,i=new Array(t);for(let n=0;n!==t;++n)i[n]=n;return i.sort(e),i}function Of(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,o=0;o!==i;++r){let a=t[r]*e;for(let c=0;c!==e;++c)n[o++]=s[a+c]}return n}function dg(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let o=r[i];if(o!==void 0)if(Array.isArray(o))do o=r[i],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[n++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[i],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do o=r[i],o!==void 0&&(e.push(r.time),t.push(o)),r=s[n++];while(r!==void 0)}var Tn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=t[--i-1],e>=r)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let o=0;o!==n;++o)t[o]=i[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ll=class extends Tn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nu,endingEnd:nu}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,o=e+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case su:r=e,a=2*t-i;break;case ru:r=n.length-2,a=t+n[r]-n[r+1];break;default:r=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case su:o=e,c=2*i-t;break;case ru:o=1,c=i+n[1]-n[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(i-t)/(n-t),x=m*m,p=x*m,g=-u*p+2*u*x-u*m,b=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*x+.5*m,y=f*p-f*x;for(let v=0;v!==a;++v)r[v]=g*o[h+v]+b*o[l+v]+E*o[c+v]+y*o[d+v];return r}},Dl=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(n-t),d=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*d+o[c+u]*h;return r}},Nl=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},Bl=class extends Tn{interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-t)/(n-t),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let u=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=f*u+m*2,b=d[g],E=d[g+1],y=e*u+m*2,v=h[y],S=h[y+1],R=pg(i,t,b,v,n);r[m]=Dp(R,x,E,S,p)}return r}};function Dp(s,e,t,i,n){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*i+s*s*s*n}function fg(s,e,t,i,n){let r=1-s;return 3*r*r*(t-e)+6*r*s*(i-t)+3*s*s*(n-i)}function pg(s,e,t,i,n){let r=(s-e)/(n-e);for(let o=0;o<8;o++){let a=Dp(r,e,t,i,n)-s;if(Math.abs(a)<1e-10)break;let c=fg(r,e,t,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var zi=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),ml(e.settings)&&(i.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Bl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case Hs:t=this.InterpolantFactoryMethodLinear;break;case fl:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Oe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return Hs;case this.InterpolantFactoryMethodSmooth:return fl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;ml(this.settings)&&(kf(this.settings.inTangents,e),kf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<e;)++r;for(;o!==-1&&i[o]>t;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Xe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(n!==void 0&&E0(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===fl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(n)c=!0;else{let d=a*i,u=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,ml(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function kf(s,e){for(let t=0,i=s.length;t!==i;t+=2)s[t]*=e}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Hs;var Zn=class extends zi{constructor(e,t,i){super(e,t,i)}};Zn.prototype.ValueTypeName="bool";Zn.prototype.ValueBufferType=Array;Zn.prototype.DefaultInterpolation=zs;Zn.prototype.InterpolantFactoryMethodLinear=void 0;Zn.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};ea.prototype.ValueTypeName="color";var Yn=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};Yn.prototype.ValueTypeName="number";var Ul=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(n-t),l=e*a;for(let h=l+a;l!==h;l+=4)Si.slerpFlat(r,0,o,l-a,o,l,c);return r}},jn=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ul(this.times,this.values,this.getValueSize(),e)}};jn.prototype.ValueTypeName="quaternion";jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Kn=class extends zi{constructor(e,t,i){super(e,t,i)}};Kn.prototype.ValueTypeName="string";Kn.prototype.ValueBufferType=Array;Kn.prototype.DefaultInterpolation=zs;Kn.prototype.InterpolantFactoryMethodLinear=void 0;Kn.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends zi{constructor(e,t,i,n){super(e,t,i,n)}};ms.prototype.ValueTypeName="vector";var ta=class{constructor(e="",t=-1,i=[],n=xp){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=un(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(gg(i[o]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=i.length;r!==o;++r)t.push(zi.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=ug(c);c=Of(c,1,h),l=Of(l,1,h),!n&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Yn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(r);if(h&&h.length>1){let d=h[1],u=n[d];u||(n[d]=u=[]),u.push(l)}}let o=[];for(let a in n)o.push(this.CreateFromMorphTargetSequence(a,n[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,n=e.length;i!==n;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function mg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yn;case"vector":case"vector2":case"vector3":case"vector4":return ms;case"color":return ea;case"quaternion":return jn;case"bool":case"boolean":return Zn;case"string":return Kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function gg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mg(s.type);if(s.times===void 0){let i=[],n=[];dg(s.keys,i,n,"value"),s.times=i,s.values=n}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),ml(s.settings)&&(t.settings={inTangents:us(s.settings.inTangents,Float32Array),outTangents:us(s.settings.outTangents,Float32Array)}),t}var Mn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Vf(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Vf(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Vf(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var gs=class{constructor(e,t,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let f=l[d],m=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new gs,wn=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var kn={},au=class extends Error{constructor(e,t){super(e),this.response=t}},Yr=class extends wn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Mn.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(kn[e]!==void 0){kn[e].push({onLoad:t,onProgress:i,onError:n});return}kn[e]=[],kn[e].push({onLoad:t,onProgress:i,onError:n});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=kn[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,m=f!==0,x=0,p=new ReadableStream({start(g){b();function b(){d.read().then(({done:E,value:y})=>{if(E)g.close();else{x+=y.byteLength;let v=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:f});for(let S=0,R=h.length;S<R;S++){let _=h[S];_.onProgress&&_.onProgress(v)}g.enqueue(y),b()}},E=>{g.error(E)})}}});return new Response(p)}else throw new au(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Mn.add(`file:${e}`,l);let h=kn[e];delete kn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=kn[e];if(h===void 0)throw this.manager.itemError(e),l;delete kn[e];for(let d=0,u=h.length;d<u;d++){let f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=new WeakMap,Fl=class extends wn{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let d=Ir.get(o);d===void 0&&(d=[],Ir.set(o,d)),d.push({onLoad:t,onError:n})}return o}let a=Ur("img");function c(){h(),t&&t(this);let d=Ir.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Ir.delete(this),r.manager.itemEnd(e)}function l(d){h(),n&&n(d),Mn.remove(`image:${e}`);let u=Ir.get(this)||[];for(let f=0;f<u.length;f++){let m=u[f];m.onError&&m.onError(d)}Ir.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Mn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Ws=class extends wn{constructor(e){super(e)}load(e,t,i,n){let r=new li,o=new Fl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Xs=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ia=class extends Xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qh=new je,Gf=new C,Wf=new C,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Hi,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vr,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gf),Wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){Qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Qh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ul=new C,dl=new Si,bn=new C,na=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ul,dl,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ul,dl,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ul,dl,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new C,Xf=new ge,qf=new ge,ri=class extends na{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Xf,qf),t.subVectors(qf,Xf)}setViewOffset(e,t,i,n,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uo*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,t-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lu=class extends jr{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Os*2*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||n!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},sa=class extends Xs{constructor(e,t,i=0,n=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=n,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new lu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},cu=class extends jr{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends Xs{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Rn=class extends na{constructor(e=-1,t=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,o=i+e,a=n+t,c=n-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hu=class extends jr{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mn=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Jn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Zs=class extends st{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var eu=new WeakMap,ra=class extends wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Mn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{eu.has(o)===!0?(n&&n(eu.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mn.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){n&&n(l),eu.set(c,l),Mn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Mn.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=-90,Lr=1,zl=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ri(Pr,Lr,e,t);n.layers=this.layers,this.add(n);let r=new ri(Pr,Lr,e,t);r.layers=this.layers,this.add(r);let o=new ri(Pr,Lr,e,t);o.layers=this.layers,this.add(o);let a=new ri(Pr,Lr,e,t);a.layers=this.layers,this.add(a);let c=new ri(Pr,Lr,e,t);c.layers=this.layers,this.add(c);let l=new ri(Pr,Lr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===hn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Br)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Hl=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ys=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=xg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function xg(){this._document.hidden===!1&&this.reset()}var Pu="\\[\\]\\.:\\/",vg=new RegExp("["+Pu+"]","g"),Lu="[^"+Pu+"]",yg="[^"+Pu.replace("\\.","")+"]",_g=/((?:WC+[\/:])*)/.source.replace("WC",Lu),bg=/(WCOD+)?/.source.replace("WCOD",yg),Mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lu),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lu),Eg=new RegExp("^"+_g+bg+Mg+Sg+"$"),Tg=["material","materials","bones","map"],uu=class{constructor(e,t,i){let n=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vg,"")}static parseTrackName(e){let t=Eg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Tg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[n];if(o===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=uu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var du=class s{static{s.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=n,this}};function Du(s,e,t,i){let n=wg(i);switch(t){case Eu:return s*e;case Xl:return s*e/n.components*n.byteLength;case ql:return s*e/n.components*n.byteLength;case _s:return s*e*2/n.components*n.byteLength;case Zl:return s*e*2/n.components*n.byteLength;case Tu:return s*e*3/n.components*n.byteLength;case qi:return s*e*4/n.components*n.byteLength;case Yl:return s*e*4/n.components*n.byteLength;case fa:case pa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kl:case $l:return Math.max(s,16)*Math.max(e,8)/4;case jl:case Jl:return Math.max(s,8)*Math.max(e,8)/2;case Ql:case ec:case ic:case nc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tc:case xa:case sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case oc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case lc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case dc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case pc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case mc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case gc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yc:case _c:case bc:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Mc:case Sc:return Math.ceil(s/4)*Math.ceil(e/4)*8;case va:case Ec:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wg(s){switch(s){case Hi:case _u:return{byteLength:1,components:1};case Qr:case bu:case yi:return{byteLength:2,components:1};case Gl:case Wl:return{byteLength:2,components:4};case xn:case Vl:case Xi:return{byteLength:4,components:1};case Mu:case Su:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function im(){let s=null,e=!1,t=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ag(s){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}var Cg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ig=`#ifdef USE_ALPHAHASH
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
#endif`,Pg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bg=`#ifdef USE_AOMAP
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
#endif`,Ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fg=`#ifdef USE_BATCHING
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
#endif`,zg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vg=`#ifdef USE_IRIDESCENCE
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
#endif`,Gg=`#ifdef USE_BUMPMAP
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
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$g=`#define PI 3.141592653589793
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
} // validated`,Qg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,tx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,bx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ex=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wx=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Rx=`uniform sampler2D dfgLUT;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ax=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Px=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$x=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ev=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`#include <common>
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
}`,Uv=`#if DEPTH_PACKING == 3200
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
}`,Fv=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kv=`uniform float scale;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,Zv=`#define MATCAP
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
}`,Yv=`#define MATCAP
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
}`,jv=`#define NORMAL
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
}`,Kv=`#define NORMAL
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
}`,Jv=`#define PHONG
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
}`,$v=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,Qv=`#define STANDARD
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
}`,ey=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,iy=`#define TOON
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
}`,ny=`uniform float size;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:Cg,alphahash_pars_fragment:Ig,alphamap_fragment:Pg,alphamap_pars_fragment:Lg,alphatest_fragment:Dg,alphatest_pars_fragment:Ng,aomap_fragment:Bg,aomap_pars_fragment:Ug,batching_pars_vertex:Fg,batching_vertex:zg,begin_vertex:Hg,beginnormal_vertex:Og,bsdfs:kg,iridescence_fragment:Vg,bumpmap_pars_fragment:Gg,clipping_planes_fragment:Wg,clipping_planes_pars_fragment:Xg,clipping_planes_pars_vertex:qg,clipping_planes_vertex:Zg,color_fragment:Yg,color_pars_fragment:jg,color_pars_vertex:Kg,color_vertex:Jg,common:$g,cube_uv_reflection_fragment:Qg,defaultnormal_vertex:ex,displacementmap_pars_vertex:tx,displacementmap_vertex:ix,emissivemap_fragment:nx,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ox,envmap_fragment:ax,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:dx,fog_pars_vertex:fx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:vx,lights_lambert_pars_fragment:yx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:Ex,lights_phong_pars_fragment:Tx,lights_physical_fragment:wx,lights_physical_pars_fragment:Rx,lights_fragment_begin:Ax,lights_fragment_maps:Cx,lights_fragment_end:Ix,lightprobes_pars_fragment:Px,logdepthbuf_fragment:Lx,logdepthbuf_pars_fragment:Dx,logdepthbuf_pars_vertex:Nx,logdepthbuf_vertex:Bx,map_fragment:Ux,map_pars_fragment:Fx,map_particle_fragment:zx,map_particle_pars_fragment:Hx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:kx,morphinstance_vertex:Vx,morphcolor_vertex:Gx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Zx,normal_fragment_maps:Yx,normal_pars_fragment:jx,normal_pars_vertex:Kx,normal_vertex:Jx,normalmap_pars_fragment:$x,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:ev,clearcoat_pars_fragment:tv,iridescence_pars_fragment:iv,opaque_fragment:nv,packing:sv,premultiplied_alpha_fragment:rv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:hv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:dv,shadowmap_vertex:fv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:vv,specularmap_fragment:yv,specularmap_pars_fragment:_v,tonemapping_fragment:bv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:Ev,uv_pars_fragment:Tv,uv_pars_vertex:wv,uv_vertex:Rv,worldpos_vertex:Av,background_vert:Cv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Lv,cube_vert:Dv,cube_frag:Nv,depth_vert:Bv,depth_frag:Uv,distance_vert:Fv,distance_frag:zv,equirect_vert:Hv,equirect_frag:Ov,linedashed_vert:kv,linedashed_frag:Vv,meshbasic_vert:Gv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Zv,meshmatcap_frag:Yv,meshnormal_vert:jv,meshnormal_frag:Kv,meshphong_vert:Jv,meshphong_frag:$v,meshphysical_vert:Qv,meshphysical_frag:ey,meshtoon_vert:ty,meshtoon_frag:iy,points_vert:ny,points_frag:sy,shadow_vert:ry,shadow_frag:oy,sprite_vert:ay,sprite_frag:ly},Ee={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Cn={basic:{uniforms:Ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:Ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new re(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:Ti([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:Ti([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:Ti([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new re(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:Ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:Ti([Ee.points,Ee.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:Ti([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:Ti([Ee.common,Ee.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:Ti([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:Ti([Ee.sprite,Ee.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:Ti([Ee.common,Ee.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:Ti([Ee.lights,Ee.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Cn.physical={uniforms:Ti([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var Ac={r:0,b:0,g:0},cy=new je,nm=new Ze;nm.set(-1,0,0,0,1,0,0,0,1);function hy(s,e,t,i,n,r){let o=new re(0),a=n===!0?0:1,c,l,h=null,d=0,u=null;function f(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let y=b.backgroundBlurriness>0;E=e.get(E,y)}return E}function m(b){let E=!1,y=f(b);y===null?p(o,a):y&&y.isColor&&(p(y,1),E=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(b,E){let y=f(E);y&&(y.isCubeTexture||y.mapping===da)?(l===void 0&&(l=new se(new zt(1,1,1),new et({name:"BackgroundCubeMaterial",uniforms:er(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,S,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler(E.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nm),l.material.toneMapped=$e.getTransfer(y.colorSpace)!==vt,(h!==y||d!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new se(new ei(2,2),new et({name:"BackgroundMaterial",uniforms:er(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=$e.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,E){b.getRGB(Ac,Iu(s)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,E,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(b,E=1){o.set(b),a=E,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,p(o,a)},render:m,addToRenderList:x,dispose:g}}function uy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,o=!1;function a(I,D,N,P,H){let X=!1,q=d(I,P,N,D);r!==q&&(r=q,l(r.object)),X=f(I,P,N,H),X&&m(I,P,N,H),H!==null&&e.update(H,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(I,D,N,P),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return s.createVertexArray()}function l(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,D,N,P){let H=P.wireframe===!0,X=i[D.id];X===void 0&&(X={},i[D.id]=X);let q=I.isInstancedMesh===!0?I.id:0,$=X[q];$===void 0&&($={},X[q]=$);let k=$[N.id];k===void 0&&(k={},$[N.id]=k);let O=k[H];return O===void 0&&(O=u(c()),k[H]=O),O}function u(I){let D=[],N=[],P=[];for(let H=0;H<t;H++)D[H]=0,N[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,D,N,P){let H=r.attributes,X=D.attributes,q=0,$=N.getAttributes();for(let k in $)if($[k].location>=0){let J=H[k],_e=X[k];if(_e===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(_e=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(_e=I.instanceColor)),J===void 0||J.attribute!==_e||_e&&J.data!==_e.data)return!0;q++}return r.attributesNum!==q||r.index!==P}function m(I,D,N,P){let H={},X=D.attributes,q=0,$=N.getAttributes();for(let k in $)if($[k].location>=0){let J=X[k];J===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let _e={};_e.attribute=J,J&&J.data&&(_e.data=J.data),H[k]=_e,q++}r.attributes=H,r.attributesNum=q,r.index=P}function x(){let I=r.newAttributes;for(let D=0,N=I.length;D<N;D++)I[D]=0}function p(I){g(I,0)}function g(I,D){let N=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;N[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),H[I]!==D&&(s.vertexAttribDivisor(I,D),H[I]=D)}function b(){let I=r.newAttributes,D=r.enabledAttributes;for(let N=0,P=D.length;N<P;N++)D[N]!==I[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function E(I,D,N,P,H,X,q){q===!0?s.vertexAttribIPointer(I,D,N,H,X):s.vertexAttribPointer(I,D,N,P,H,X)}function y(I,D,N,P){x();let H=P.attributes,X=N.getAttributes(),q=D.defaultAttributeValues;for(let $ in X){let k=X[$];if(k.location>=0){let O=H[$];if(O===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){let J=O.normalized,_e=O.itemSize,pe=e.get(O);if(pe===void 0)continue;let ie=pe.buffer,me=pe.type,Se=pe.bytesPerElement,Y=me===s.INT||me===s.UNSIGNED_INT||O.gpuType===Vl;if(O.isInterleavedBufferAttribute){let K=O.data,ce=K.stride,Ae=O.offset;if(K.isInstancedInterleavedBuffer){for(let xe=0;xe<k.locationSize;xe++)g(k.location+xe,K.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let xe=0;xe<k.locationSize;xe++)p(k.location+xe);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let xe=0;xe<k.locationSize;xe++)E(k.location+xe,_e/k.locationSize,me,J,ce*Se,(Ae+_e/k.locationSize*xe)*Se,Y)}else{if(O.isInstancedBufferAttribute){for(let K=0;K<k.locationSize;K++)g(k.location+K,O.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let K=0;K<k.locationSize;K++)p(k.location+K);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let K=0;K<k.locationSize;K++)E(k.location+K,_e/k.locationSize,me,J,_e*Se,_e/k.locationSize*K*Se,Y)}}else if(q!==void 0){let J=q[$];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(k.location,J);break;case 3:s.vertexAttrib3fv(k.location,J);break;case 4:s.vertexAttrib4fv(k.location,J);break;default:s.vertexAttrib1fv(k.location,J)}}}}b()}function v(){w();for(let I in i){let D=i[I];for(let N in D){let P=D[N];for(let H in P){let X=P[H];for(let q in X)h(X[q].object),delete X[q];delete P[H]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let D=i[I.id];for(let N in D){let P=D[N];for(let H in P){let X=P[H];for(let q in X)h(X[q].object),delete X[q];delete P[H]}}delete i[I.id]}function R(I){for(let D in i){let N=i[D];for(let P in N){let H=N[P];if(H[I.id]===void 0)continue;let X=H[I.id];for(let q in X)h(X[q].object),delete X[q];delete H[I.id]}}}function _(I){for(let D in i){let N=i[D],P=I.isInstancedMesh===!0?I.id:0,H=N[P];if(H!==void 0){for(let X in H){let q=H[X];for(let $ in q)h(q[$].object),delete q[$];delete H[X]}delete N[P],Object.keys(N).length===0&&delete i[D]}}}function w(){A(),o=!0,r!==n&&(r=n,l(r.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:w,resetDefaultState:A,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:b}}function dy(s,e,t){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fy(s,e,t,i){let n;function r(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==qi&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let _=R===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Hi&&R!==Xi&&!_&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:b,maxVaryings:E,maxFragmentUniforms:y,maxSamples:v,samples:S}}function py(s){let e=this,t=null,i=0,n=!1,r=!1,o=new ln,a=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!n||m===null||m.length===0||r&&!p)r?h(null):l();else{let b=r?0:i,E=b*4,y=g.clippingState||null;c.value=y,y=h(m,u,E,f);for(let v=0;v!==E;++v)y[v]=t[v];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=f+x*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,y=f;E!==x;++E,y+=4)o.copy(d[E]).applyMatrix4(b,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var no=4,my=6,gy=20,xy=256,_a=new Rn,Bp=new re,Nu=null,Bu=0,Uu=0,Fu=!1,vy=new C,tr=new C,ro=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,r={}){let{size:o=256,position:a=vy}=r;Nu=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Nu,Bu,Uu),this._renderer.xr.enabled=Fu,e.scissorTest=!1,io(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===$s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nu=this._renderer.getRenderTarget(),Bu=this._renderer.getActiveCubeFace(),Uu=this._renderer.getActiveMipmapLevel(),Fu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:yi,format:qi,colorSpace:Ii,depthBuffer:!1},n=Up(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Up(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=yy(r)),this._blurMaterial=by(r,e,t),this._ggxMaterial=_y(r,e,t)}return n}_compileMaterial(e){let t=new se(new st,e);this._renderer.compile(t,_a)}_sceneToCubeUV(e,t,i,n,r){let c=new ri(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Bp),d.toneMapping=gn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new se(new zt,new rt({name:"PMREM.Background",side:vi,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,p=x.material,g=!1,b=e.background;b?b.isColor&&(p.color.copy(b),e.background=null,g=!0):(p.color.copy(Bp),g=!0);for(let E=0;E<6;E++){let y=E%3;y===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):y===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));let v=this._cubeSize;io(n,y*v,E>2?v:0,v,v),d.setRenderTarget(n),g&&d.render(x,c),d.render(e,c)}d.toneMapping=f,d.autoClear=u,e.background=b}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===vs||e.mapping===$s;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fp());let r=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=r;let a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;io(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,_a)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let n=this._renderer,r=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let c=o.uniforms,l=i/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),d=Math.sqrt(l*l-h*h),u=l*1.25,f=d*u,{_lodMax:m}=this,x=this._sizeLods[i],p=3*x*(i>m-no?i-m+no:0),g=4*(this._cubeSize-x);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=m-t,io(r,p,g,3*x,2*x),n.setRenderTarget(r),n.render(a,_a),c.envMap.value=r.texture,c.roughness.value=0,c.mipInt.value=m-i,io(e,p,g,3*x,2*x),n.setRenderTarget(e),n.render(a,_a)}_blur(e,t,i,n){let r=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,r,t,i,o),this._blurPass(r,e,i,i,o)}_blurPass(e,t,i,n,r){let o=this._renderer,a=this._blurMaterial,c=this._lodMeshes[n];c.material=a;let l=a.uniforms;l.envMap.value=e.texture,l.sigma.value=r,l.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-no?n-this._lodMax+no:0),u=4*(this._cubeSize-h);io(t,d,u,3*h,2*h),o.setRenderTarget(t),o.render(c,_a)}};function yy(s){let e=[],t=[],i=s,n=s-no+1+my;for(let r=0;r<n;r++){let o=Math.pow(2,i);e.push(o);let a=1/(o-2),c=-a,l=1+a,h=[c,c,l,c,l,l,c,c,l,l,c,l],d=6,u=6,f=3,m=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let g=0;g<d;g++){let b=g%3*2/3-1,E=g>2?0:-1,y=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];m.set(y,f*u*g);for(let v=0;v<u;v++){let S=h[v*2]*2-1,R=h[v*2+1]*2-1;g===0?tr.set(1,R,S):g===1?tr.set(-S,1,-R):g===2?tr.set(-S,R,1):g===3?tr.set(-1,R,-S):g===4?tr.set(-S,-1,R):tr.set(S,R,-1),tr.toArray(x,(g*u+v)*f)}}let p=new st;p.setAttribute("position",new $t(m,f)),p.setAttribute("outputDirection",new $t(x,f)),t.push(new se(p,null)),i>no&&i--}return{lodMeshes:t,sizeLods:e}}function Up(s,e,t){let i=new Kt(s,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function io(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function _y(s,e,t){return new et({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:xy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function by(s,e,t){return new et({name:"SphericalGaussianBlur",defines:{SAMPLES:gy,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Lc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Fp(){return new et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function zp(){return new et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Lc(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ic=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ko(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new zt(5,5,5),r=new et({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vi,blending:Qi});r.uniforms.tEquirect.value=t;let o=new se(n,r),a=t.minFilter;return t.minFilter===ai&&(t.minFilter=Mt),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(r)}};function My(s){let e=new WeakMap,t=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Jr||f===Ol)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Ic(m.height);return x.fromEquirectangularTexture(s,u),e.set(u,x),u.addEventListener("dispose",l),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,m=f===Jr||f===Ol,x=f===vs||f===$s;if(m||x){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new ro(s)),p=m?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return m&&b&&b.height>0||x&&b&&c(b)?(i===null&&(i=new ro(s)),p=m?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,f){return f===Jr?u.mapping=vs:f===Ol&&(u.mapping=$s),u}function c(u){let f=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&f++;return f===m}function l(u){let f=u.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Sy(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=s.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&Fs("WebGLRenderer: "+i+" extension not supported."),n}}}function Ey(s,e,t,i){let n={},r=new WeakMap;function o(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",o),delete n[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,t.memory.geometries++),u}function c(d){let u=d.attributes;for(let f in u)e.update(u[f],s.ARRAY_BUFFER)}function l(d){let u=[],f=d.index,m=d.attributes.position,x=0;if(m===void 0)return;if(f!==null){let b=f.array;x=f.version;for(let E=0,y=b.length;E<y;E+=3){let v=b[E+0],S=b[E+1],R=b[E+2];u.push(v,S,S,R,R,v)}}else{let b=m.array;x=m.version;for(let E=0,y=b.length/3-1;E<y;E+=3){let v=E+0,S=E+1,R=E+2;u.push(v,S,S,R,R,v)}}let p=new(m.count>=65535?Xo:Wo)(u,1);p.version=x;let g=r.get(d);g&&e.remove(g),r.set(d,p)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Ty(s,e,t){let i;function n(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(i,u,r,d*o),t.update(u,i,1)}function l(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*o,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let p=0;p<f;p++)x+=u[p];t.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function wy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Xe("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Ry(s,e,t){let i=new WeakMap,n=new Rt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let w=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),x===!0&&(E=3);let y=a.attributes.position.count*E,v=1;y>e.maxTextureSize&&(v=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*v*4*d),R=new Oo(S,y,v,d);R.type=Xi,R.needsUpdate=!0;let _=E*4;for(let A=0;A<d;A++){let I=p[A],D=g[A],N=b[A],P=y*v*4*A;for(let H=0;H<I.count;H++){let X=H*_;f===!0&&(n.fromBufferAttribute(I,H),S[P+X+0]=n.x,S[P+X+1]=n.y,S[P+X+2]=n.z,S[P+X+3]=0),m===!0&&(n.fromBufferAttribute(D,H),S[P+X+4]=n.x,S[P+X+5]=n.y,S[P+X+6]=n.z,S[P+X+7]=0),x===!0&&(n.fromBufferAttribute(N,H),S[P+X+8]=n.x,S[P+X+9]=n.y,S[P+X+10]=n.z,S[P+X+11]=N.itemSize===4?n.w:1)}}u={count:d,texture:R,size:new ge(y,v)},i.set(a,u),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Ay(s,e,t,i,n){let r=new WeakMap;function o(l){let h=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Cy={[oa]:"LINEAR_TONE_MAPPING",[aa]:"REINHARD_TONE_MAPPING",[la]:"CINEON_TONE_MAPPING",[ca]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[ua]:"NEUTRAL_TONE_MAPPING",[ha]:"CUSTOM_TONE_MAPPING"};function Iy(s,e,t,i,n,r){let o=new Kt(e,t,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=new st;l.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ze([0,2,0,0,2,0],2));let h=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new se(l,h),u=new Rn(-1,1,1,-1,0,1),f=null,m=null,x=!1,p,g=null,b=[],E=!1;this.setSize=function(y,v){o.setSize(y,v),a!==null&&a.setSize(y,v),c!==null&&c.setSize(y,v);for(let S=0;S<b.length;S++){let R=b[S];R.setSize&&R.setSize(y,v)}},this.setEffects=function(y){b=y,E=b.length>0&&b[0].isRenderPass===!0;let v=o.width,S=o.height;b.length>0&&a===null&&(a=new Kt(v,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(v,S,{type:yi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<b.length;R++){let _=b[R];_.setSize&&_.setSize(v,S)}},this.begin=function(y,v){if(x||y.toneMapping===gn&&b.length===0)return!1;if(g=v,v!==null){let S=v.width,R=v.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return E===!1&&y.setRenderTarget(o),p=y.toneMapping,y.toneMapping=gn,!0},this.hasRenderPass=function(){return E},this.end=function(y,v){y.toneMapping=p,x=!0;let S=o,R=a;for(let _=0;_<b.length;_++){let w=b[_];w.enabled!==!1&&(w.render(y,R,S,v),w.needsSwap!==!1&&(S=R,R=R===a?c:a))}if(f!==y.outputColorSpace||m!==y.toneMapping){f=y.outputColorSpace,m=y.toneMapping,h.defines={},$e.getTransfer(f)===vt&&(h.defines.SRGB_TRANSFER="");let _=Cy[m];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(g),y.render(d,u),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l.dispose(),h.dispose()}}var sm=new li,Ou=new ps(1,1),rm=new Oo,om=new Tl,am=new Ko,Hp=[],Op=[],kp=new Float32Array(16),Vp=new Float32Array(9),Gp=new Float32Array(4);function oo(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=Hp[n];if(r===void 0&&(r=new Float32Array(n),Hp[n]=r),e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function hi(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function ui(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function Dc(s,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Py(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Ly(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;s.uniform2fv(this.addr,e),ui(t,e)}}function Dy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hi(t,e))return;s.uniform3fv(this.addr,e),ui(t,e)}}function Ny(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;s.uniform4fv(this.addr,e),ui(t,e)}}function By(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;Gp.set(i),s.uniformMatrix2fv(this.addr,!1,Gp),ui(t,i)}}function Uy(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;Vp.set(i),s.uniformMatrix3fv(this.addr,!1,Vp),ui(t,i)}}function Fy(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(hi(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),ui(t,e)}else{if(hi(t,i))return;kp.set(i),s.uniformMatrix4fv(this.addr,!1,kp),ui(t,i)}}function zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;s.uniform2iv(this.addr,e),ui(t,e)}}function Oy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;s.uniform3iv(this.addr,e),ui(t,e)}}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;s.uniform4iv(this.addr,e),ui(t,e)}}function Vy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hi(t,e))return;s.uniform2uiv(this.addr,e),ui(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hi(t,e))return;s.uniform3uiv(this.addr,e),ui(t,e)}}function Xy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hi(t,e))return;s.uniform4uiv(this.addr,e),ui(t,e)}}function qy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ou.compareFunction=t.isReversedDepthBuffer()?Rc:wc,r=Ou):r=sm,t.setTexture2D(e||r,n)}function Zy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||om,n)}function Yy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||am,n)}function jy(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||rm,n)}function Ky(s){switch(s){case 5126:return Py;case 35664:return Ly;case 35665:return Dy;case 35666:return Ny;case 35674:return By;case 35675:return Uy;case 35676:return Fy;case 5124:case 35670:return zy;case 35667:case 35671:return Hy;case 35668:case 35672:return Oy;case 35669:case 35673:return ky;case 5125:return Vy;case 36294:return Gy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Yy;case 36289:case 36303:case 36311:case 36292:return jy}}function Jy(s,e){s.uniform1fv(this.addr,e)}function $y(s,e){let t=oo(e,this.size,2);s.uniform2fv(this.addr,t)}function Qy(s,e){let t=oo(e,this.size,3);s.uniform3fv(this.addr,t)}function e_(s,e){let t=oo(e,this.size,4);s.uniform4fv(this.addr,t)}function t_(s,e){let t=oo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function i_(s,e){let t=oo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function n_(s,e){let t=oo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function s_(s,e){s.uniform1iv(this.addr,e)}function r_(s,e){s.uniform2iv(this.addr,e)}function o_(s,e){s.uniform3iv(this.addr,e)}function a_(s,e){s.uniform4iv(this.addr,e)}function l_(s,e){s.uniform1uiv(this.addr,e)}function c_(s,e){s.uniform2uiv(this.addr,e)}function h_(s,e){s.uniform3uiv(this.addr,e)}function u_(s,e){s.uniform4uiv(this.addr,e)}function d_(s,e,t){let i=this.cache,n=e.length,r=Dc(t,n);hi(i,r)||(s.uniform1iv(this.addr,r),ui(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ou:o=sm;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,r[a])}function f_(s,e,t){let i=this.cache,n=e.length,r=Dc(t,n);hi(i,r)||(s.uniform1iv(this.addr,r),ui(i,r));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||om,r[o])}function p_(s,e,t){let i=this.cache,n=e.length,r=Dc(t,n);hi(i,r)||(s.uniform1iv(this.addr,r),ui(i,r));for(let o=0;o!==n;++o)t.setTextureCube(e[o]||am,r[o])}function m_(s,e,t){let i=this.cache,n=e.length,r=Dc(t,n);hi(i,r)||(s.uniform1iv(this.addr,r),ui(i,r));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||rm,r[o])}function g_(s){switch(s){case 5126:return Jy;case 35664:return $y;case 35665:return Qy;case 35666:return e_;case 35674:return t_;case 35675:return i_;case 35676:return n_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ky(t.type)}},Vu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(e,t[a.id],i)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Wp(s,e){s.seq.push(e),s.map[e.id]=e}function x_(s,e,t){let i=s.name,n=i.length;for(zu.lastIndex=0;;){let r=zu.exec(i),o=zu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){Wp(t,l===void 0?new ku(a,s,e):new Vu(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Gu(a),Wp(t,d)),t=d}}}var so=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);x_(a,c,this)}let n=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let o=e[n];o.id in t&&i.push(o)}return i}};function Xp(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var v_=37297,y_=0;function __(s,e){let t=s.split(`
`),i=[],n=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var qp=new Ze;function b_(s){$e._getMatrix(qp,$e.workingColorSpace,s);let e=`mat3( ${qp.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(s)){case zo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Zp(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+__(s.getShaderSource(e),a)}else return r}function M_(s,e){let t=b_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var S_={[oa]:"Linear",[aa]:"Reinhard",[la]:"Cineon",[ca]:"ACESFilmic",[Js]:"AgX",[ua]:"Neutral",[ha]:"Custom"};function E_(s,e){let t=S_[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new C;function T_(){$e.getLuminanceCoefficients(Cc);let s=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function w_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function R_(s){let e=[];for(let t in s){let i=s[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function A_(s,e){let t={},i=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(e,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ma(s){return s!==""}function Yp(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jp(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wu(s){return s.replace(C_,P_)}var I_=new Map;function P_(s,e){let t=tt[e];if(t===void 0){let i=I_.get(e);if(i!==void 0)t=tt[i],Oe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Wu(t)}var L_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(s){return s.replace(L_,D_)}function D_(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Jp(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var N_={[js]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function B_(s){return N_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var U_={[vs]:"ENVMAP_TYPE_CUBE",[$s]:"ENVMAP_TYPE_CUBE",[da]:"ENVMAP_TYPE_CUBE_UV"};function F_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":U_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var z_={[$s]:"ENVMAP_MODE_REFRACTION"};function H_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var O_={[vu]:"ENVMAP_BLENDING_MULTIPLY",[pp]:"ENVMAP_BLENDING_MIX",[mp]:"ENVMAP_BLENDING_ADD"};function k_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":O_[s.combine]||"ENVMAP_BLENDING_NONE"}function V_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function G_(s,e,t,i){let n=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=B_(t),l=F_(t),h=H_(t),d=k_(t),u=V_(t),f=w_(t),m=R_(r),x=n.createProgram(),p,g,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(p=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[Jp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gn?"#define TONE_MAPPING":"",t.toneMapping!==gn?tt.tonemapping_pars_fragment:"",t.toneMapping!==gn?E_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,M_("linearToOutputTexel",t.outputColorSpace),T_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),o=Wu(o),o=Yp(o,t),o=jp(o,t),a=Wu(a),a=Yp(a,t),a=jp(a,t),o=Kp(o),a=Kp(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=b+p+o,y=b+g+a,v=Xp(n,n.VERTEX_SHADER,E),S=Xp(n,n.FRAGMENT_SHADER,y);n.attachShader(x,v),n.attachShader(x,S),t.index0AttributeName!==void 0?n.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(I){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",N=n.getShaderInfoLog(v)||"",P=n.getShaderInfoLog(S)||"",H=D.trim(),X=N.trim(),q=P.trim(),$=!0,k=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,v,S);else{let O=Zp(n,v,"vertex"),J=Zp(n,S,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+O+`
`+J)}else H!==""?Oe("WebGLProgram: Program Info Log:",H):(X===""||q==="")&&(k=!1);k&&(I.diagnostics={runnable:$,programLog:H,vertexShader:{log:X,prefix:p},fragmentShader:{log:q,prefix:g}})}n.deleteShader(v),n.deleteShader(S),_=new so(n,x),w=A_(n,x)}let _;this.getUniforms=function(){return _===void 0&&R(this),_};let w;this.getAttributes=function(){return w===void 0&&R(this),w};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(x,v_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=v,this.fragmentShader=S,this}var W_=0,Xu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qu(e),t.set(e,i)),i}},qu=class{constructor(e){this.id=W_++,this.code=e,this.usedTimes=0}};function X_(s){return s===_s||s===xa||s===va}function q_(s,e,t,i,n,r){let o=new ko,a=new Xu,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,w,A,I,D,N){let P=I.fog,H=D.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||X,q),k=$&&$.mapping===da?$.image.height:null,O=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Oe("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let J=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,_e=J!==void 0?J.length:0,pe=0;H.morphAttributes.position!==void 0&&(pe=1),H.morphAttributes.normal!==void 0&&(pe=2),H.morphAttributes.color!==void 0&&(pe=3);let ie,me,Se,Y;if(O){let ut=Cn[O];ie=ut.vertexShader,me=ut.fragmentShader}else{ie=_.vertexShader,me=_.fragmentShader;let ut=a.getVertexShaderStage(_),ft=a.getFragmentShaderStage(_);a.update(_,ut,ft),Se=ut.id,Y=ft.id}let K=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),Ae=D.isInstancedMesh===!0,xe=D.isBatchedMesh===!0,qe=!!_.map,It=!!_.matcap,Ge=!!$,ot=!!_.aoMap,yt=!!_.lightMap,Qe=!!_.bumpMap&&_.wireframe===!1,Ct=!!_.normalMap,Zt=!!_.displacementMap,di=!!_.emissiveMap,Pt=!!_.metalnessMap,kt=!!_.roughnessMap,z=_.anisotropy>0,ni=_.clearcoat>0,gt=_.dispersion>0,L=_.retroreflectivity>0,M=_.iridescence>0,V=_.sheen>0,Z=_.transmission>0,Q=z&&!!_.anisotropyMap,de=ni&&!!_.clearcoatMap,ye=ni&&!!_.clearcoatNormalMap,ee=ni&&!!_.clearcoatRoughnessMap,ne=M&&!!_.iridescenceMap,be=M&&!!_.iridescenceThicknessMap,Pe=V&&!!_.sheenColorMap,Me=V&&!!_.sheenRoughnessMap,fe=!!_.specularMap,Ue=!!_.specularColorMap,He=!!_.specularIntensityMap,We=Z&&!!_.transmissionMap,U=Z&&!!_.thicknessMap,ve=!!_.gradientMap,te=!!_.alphaMap,he=_.alphaTest>0,Te=!!_.alphaHash,oe=!!_.extensions,Le=gn;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Le=s.toneMapping);let De={shaderID:O,shaderType:_.type,shaderName:_.name,vertexShader:ie,fragmentShader:me,defines:_.defines,customVertexShaderID:Se,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:xe,batchingColor:xe&&D._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&D.instanceColor!==null,instancingMorph:Ae&&D.morphTexture!==null,outputColorSpace:K===null?s.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:qe,matcap:It,envMap:Ge,envMapMode:Ge&&$.mapping,envMapCubeUVHeight:k,aoMap:ot,lightMap:yt,bumpMap:Qe,normalMap:Ct,displacementMap:Zt,emissiveMap:di,normalMapObjectSpace:Ct&&_.normalMapType===yp,normalMapTangentSpace:Ct&&_.normalMapType===Tc,packedNormalMap:Ct&&_.normalMapType===Tc&&X_(_.normalMap.format),metalnessMap:Pt,roughnessMap:kt,anisotropy:z,anisotropyMap:Q,clearcoat:ni,clearcoatMap:de,clearcoatNormalMap:ye,clearcoatRoughnessMap:ee,dispersion:gt,retroreflection:L,iridescence:M,iridescenceMap:ne,iridescenceThicknessMap:be,sheen:V,sheenColorMap:Pe,sheenRoughnessMap:Me,specularMap:fe,specularColorMap:Ue,specularIntensityMap:He,transmission:Z,transmissionMap:We,thicknessMap:U,gradientMap:ve,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:te,alphaTest:he,alphaHash:Te,combine:_.combine,mapUv:qe&&m(_.map.channel),aoMapUv:ot&&m(_.aoMap.channel),lightMapUv:yt&&m(_.lightMap.channel),bumpMapUv:Qe&&m(_.bumpMap.channel),normalMapUv:Ct&&m(_.normalMap.channel),displacementMapUv:Zt&&m(_.displacementMap.channel),emissiveMapUv:di&&m(_.emissiveMap.channel),metalnessMapUv:Pt&&m(_.metalnessMap.channel),roughnessMapUv:kt&&m(_.roughnessMap.channel),anisotropyMapUv:Q&&m(_.anisotropyMap.channel),clearcoatMapUv:de&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:ye&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:be&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Me&&m(_.sheenRoughnessMap.channel),specularMapUv:fe&&m(_.specularMap.channel),specularColorMapUv:Ue&&m(_.specularColorMap.channel),specularIntensityMapUv:He&&m(_.specularIntensityMap.channel),transmissionMapUv:We&&m(_.transmissionMap.channel),thicknessMapUv:U&&m(_.thicknessMap.channel),alphaMapUv:te&&m(_.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Ct||z),vertexNormals:!!H.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!H.attributes.uv&&(qe||te),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||H.attributes.normal===void 0&&Ct===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:Le,decodeVideoTexture:qe&&_.map.isVideoTexture===!0&&$e.getTransfer(_.map.colorSpace)===vt,decodeVideoTextureEmissive:di&&_.emissiveMap.isVideoTexture===!0&&$e.getTransfer(_.emissiveMap.colorSpace)===vt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ht,flipSided:_.side===vi,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:oe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&_.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return De.vertexUv1s=c.has(1),De.vertexUv2s=c.has(2),De.vertexUv3s=c.has(3),c.clear(),De}function p(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)w.push(A),w.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(g(w,_),b(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function E(_){let w=f[_.type],A;if(w){let I=Cn[w];A=vn.clone(I.uniforms)}else A=_.uniforms;return A}function y(_,w){let A=h.get(w);return A!==void 0?++A.usedTimes:(A=new G_(s,w,_,n),l.push(A),h.set(w,A)),A}function v(_){if(--_.usedTimes===0){let w=l.indexOf(_);l[w]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function R(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:E,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:R}}function Z_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:r}}function Y_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function $p(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Qp(){let s=[],e=0,t=[],i=[],n=[];function r(){e=0,t.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,m,x,p,g){let b=s[e];return b===void 0?(b={id:u.id,object:u,geometry:f,material:m,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:p,group:g},s[e]=b):(b.id=u.id,b.object=u,b.geometry=f,b.material=m,b.materialVariant=o(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=p,b.group=g),e++,b}function c(u,f,m,x,p,g,b){b.reversedDepth===!0&&(p=-p);let E=a(u,f,m,x,p,g);m.transmission>0?i.push(E):m.transparent===!0?n.push(E):t.push(E)}function l(u,f,m,x,p,g){let b=a(u,f,m,x,p,g);m.transmission>0?i.unshift(b):m.transparent===!0?n.unshift(b):t.unshift(b)}function h(u,f){t.length>1&&t.sort(u||Y_),i.length>1&&i.sort(f||$p),n.length>1&&n.sort(f||$p)}function d(){for(let u=e,f=s.length;u<f;u++){let m=s[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:d,sort:h}}function j_(){let s=new WeakMap;function e(i,n){let r=s.get(i),o;return r===void 0?(o=new Qp,s.set(i,[o])):n>=r.length?(o=new Qp,r.push(o)):o=r[n],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function K_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new C,color:new re};break;case"SpotLight":t={position:new C,direction:new C,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function J_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var $_=0;function Q_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function eb(s){let e=new K_,t=J_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new C);let n=new C,r=new je,o=new je;function a(l){let h=0,d=0,u=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,b=0,E=0,y=0,v=0,S=0,R=0,_=0,w=0,A=0;l.sort(Q_);for(let D=0,N=l.length;D<N;D++){let P=l[D],H=P.color,X=P.intensity,q=P.distance,$=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===_s?$=P.shadow.map.texture:$=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=H.r*X,d+=H.g*X,u+=H.b*X;else if(P.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(P.sh.coefficients[k],X);A++}else if(P.isSunLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,J=t.get(P);J.shadowIntensity=O.intensity,J.shadowBias=O.bias,J.shadowNormalBias=O.normalBias,J.shadowRadius=O.radius,J.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[m]=J,i.sunShadowMap[m]=$;let _e=O.getViewportCount();for(let pe=0;pe<_e;pe++)i.sunShadowMatrix[x+pe]=O.getMatrix(pe),i.sunShadowCascade[x+pe]=O._cascadeData[pe];x+=_e,m++}i.sun[f]=k,f++}else if(P.isDirectionalLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let O=P.shadow,J=t.get(P);J.shadowIntensity=O.intensity,J.shadowBias=O.bias,J.shadowNormalBias=O.normalBias,J.shadowRadius=O.radius,J.shadowMapSize=O.mapSize,i.directionalShadow[p]=J,i.directionalShadowMap[p]=$,i.directionalShadowMatrix[p]=P.shadow.matrix,v++}i.directional[p]=k,p++}else if(P.isSpotLight){let k=e.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(H).multiplyScalar(X),k.distance=q,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,i.spot[b]=k;let O=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,O.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[b]=O.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=O.intensity,J.shadowBias=O.bias,J.shadowNormalBias=O.normalBias,J.shadowRadius=O.radius,J.shadowMapSize=O.mapSize,i.spotShadow[b]=J,i.spotShadowMap[b]=$,R++}b++}else if(P.isRectAreaLight){let k=e.get(P);k.color.copy(H).multiplyScalar(X),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),i.rectArea[E]=k,E++}else if(P.isPointLight){let k=e.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let O=P.shadow,J=t.get(P);J.shadowIntensity=O.intensity,J.shadowBias=O.bias,J.shadowNormalBias=O.normalBias,J.shadowRadius=O.radius,J.shadowMapSize=O.mapSize,J.shadowCameraNear=O.camera.near,J.shadowCameraFar=O.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=k,g++}else if(P.isHemisphereLight){let k=e.get(P);k.skyColor.copy(P.color).multiplyScalar(X),k.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[y]=k,y++}}E>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==b||I.rectAreaLength!==E||I.hemiLength!==y||I.numSunShadows!==m||I.numDirectionalShadows!==v||I.numPointShadows!==S||I.numSpotShadows!==R||I.numSpotMaps!==_||I.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=p,i.spot.length=b,i.rectArea.length=E,i.point.length=g,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.directionalShadowMatrix.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=b,I.rectAreaLength=E,I.hemiLength=y,I.numSunShadows=m,I.numDirectionalShadows=v,I.numPointShadows=S,I.numSpotShadows=R,I.numSpotMaps=_,I.numLightProbes=A,i.version=$_++)}function c(l,h){let d=0,u=0,f=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let b=0,E=l.length;b<E;b++){let y=l[b];if(y.isSunLight){let v=i.sun[d];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),u++}else if(y.isSpotLight){let v=i.spot[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let v=i.rectArea[x];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let v=i.hemi[p];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:i}}function em(s){let e=new eb(s),t=[],i=[],n=[];function r(u){d.camera=u,t.length=0,i.length=0,n.length=0}function o(u){t.push(u)}function a(u){i.push(u)}function c(u){n.push(u)}function l(){e.setup(t)}function h(u){e.setupView(t,u)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:c}}function tb(s){let e=new WeakMap;function t(n,r=0){let o=e.get(n),a;return o===void 0?(a=new em(s),e.set(n,[a])):r>=o.length?(a=new em(s),o.push(a)):a=o[r],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nb=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sb=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],rb=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],tm=new je,ba=new C,Hu=new C;function ob(s,e,t){let i=new Vr,n=new ge,r=new ge,o=new Rt,a=new Il,c=new Pl,l={},h=t.maxTextureSize,d={[$i]:vi,[vi]:$i,[Ht]:Ht},u=new et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:ib,fragmentShader:nb}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new st;m.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let g=this.type;this.render=function(S,R,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===jf&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let w=s.getRenderTarget(),A=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Qi),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&R.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=S.length;P<H;P++){let X=S[P],q=X.shadow;if(q===void 0){Oe("WebGLShadowMap:",X,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;n.copy(q.mapSize);let $=q.getFrameExtents();n.multiply($),r.copy(q.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/$.x),n.x=r.x*$.x,q.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/$.y),n.y=r.y*$.y,q.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(q.camera._reversedDepth=k,q.map===null||N===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Kr){if(X.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Kt(n.x,n.y,{format:_s,type:yi,minFilter:Mt,magFilter:Mt,generateMipmaps:!1}),q.map.texture.name=X.name+".shadowMap",q.map.depthTexture=new ps(n.x,n.y,Xi),q.map.depthTexture.name=X.name+".shadowMapDepth",q.map.depthTexture.format=Sn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt}else X.isPointLight?(q.map=new Ic(n.x),q.map.depthTexture=new Al(n.x,xn)):(q.map=new Kt(n.x,n.y),q.map.depthTexture=new ps(n.x,n.y,xn)),q.map.depthTexture.name=X.name+".shadowMap",q.map.depthTexture.format=Sn,this.type===js?(q.map.depthTexture.compareFunction=k?Rc:wc,q.map.depthTexture.minFilter=Mt,q.map.depthTexture.magFilter=Mt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Qt,q.map.depthTexture.magFilter=Qt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==n.x||q.map.height!==n.y)&&q.map.setSize(n.x,n.y);let O=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();X.isPointLight!==!0&&q.updateMatrices(X,_);for(let J=0;J<O;J++){let _e=q.getCamera(J);if(X.isPointLight){let pe=q.camera,ie=q.matrix,me=X.distance||pe.far;me!==pe.far&&(pe.far=me,pe.updateProjectionMatrix()),ba.setFromMatrixPosition(X.matrixWorld),pe.position.copy(ba),Hu.copy(pe.position),Hu.add(sb[J]),pe.up.copy(rb[J]),pe.lookAt(Hu),pe.updateMatrixWorld(),ie.makeTranslation(-ba.x,-ba.y,-ba.z),tm.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),q._frustum.setFromProjectionMatrix(tm,pe.coordinateSystem,pe.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)s.setRenderTarget(q.map,J),s.clear();else{J===0&&(s.setRenderTarget(q.map),s.clear());let pe=q.getViewport(J);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),D.viewport(o)}i=q.getFrustum(J),y(R,_,_e,X,this.type)}q.isPointLightShadow!==!0&&this.type===Kr&&b(q,_),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(w,A,I)};function b(S,R){let _=e.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kt(n.x,n.y,{format:_s,type:yi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(R,null,_,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(R,null,_,f,x,null)}function E(S,R,_,w){let A=null,I=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)A=I;else if(A=_.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=A.uuid,N=R.uuid,P=l[D];P===void 0&&(P={},l[D]=P);let H=P[N];H===void 0&&(H=A.clone(),P[N]=H,R.addEventListener("dispose",v)),A=H}if(A.visible=R.visible,A.wireframe=R.wireframe,w===Kr?A.side=R.shadowSide!==null?R.shadowSide:R.side:A.side=R.shadowSide!==null?R.shadowSide:d[R.side],A.alphaMap=R.alphaMap,A.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,A.map=R.map,A.clipShadows=R.clipShadows,A.clippingPlanes=R.clippingPlanes,A.clipIntersection=R.clipIntersection,A.displacementMap=R.displacementMap,A.displacementScale=R.displacementScale,A.displacementBias=R.displacementBias,A.wireframeLinewidth=R.wireframeLinewidth,A.linewidth=R.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let D=s.properties.get(A);D.light=_}return A}function y(S,R,_,w,A){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&A===Kr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let N=e.update(S),P=S.material;if(Array.isArray(P)){let H=N.groups;for(let X=0,q=H.length;X<q;X++){let $=H[X],k=P[$.materialIndex];if(k&&k.visible){let O=E(S,k,w,A);S.onBeforeShadow(s,S,R,_,N,O,$),s.renderBufferDirect(_,null,N,O,S,$),S.onAfterShadow(s,S,R,_,N,O,$)}}}else if(P.visible){let H=E(S,P,w,A);S.onBeforeShadow(s,S,R,_,N,H,null),s.renderBufferDirect(_,null,N,H,S,null),S.onAfterShadow(s,S,R,_,N,H,null)}}let D=S.children;for(let N=0,P=D.length;N<P;N++)y(D[N],R,_,w,A)}function v(S){S.target.removeEventListener("dispose",v);for(let _ in l){let w=l[_],A=S.target.uuid;A in w&&(w[A].dispose(),delete w[A])}}}function ab(s,e){function t(){let U=!1,ve=new Rt,te=null,he=new Rt(0,0,0,0);return{setMask:function(Te){te!==Te&&!U&&(s.colorMask(Te,Te,Te,Te),te=Te)},setLocked:function(Te){U=Te},setClear:function(Te,oe,Le,De,ut){ut===!0&&(Te*=De,oe*=De,Le*=De),ve.set(Te,oe,Le,De),he.equals(ve)===!1&&(s.clearColor(Te,oe,Le,De),he.copy(ve))},reset:function(){U=!1,te=null,he.set(-1,0,0,0)}}}function i(){let U=!1,ve=!1,te=null,he=null,Te=null;return{setReversed:function(oe){if(ve!==oe){let Le=e.get("EXT_clip_control");oe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),ve=oe;let De=Te;Te=null,this.setClear(De)}},getReversed:function(){return ve},setTest:function(oe){oe?K(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(oe){te!==oe&&!U&&(s.depthMask(oe),te=oe)},setFunc:function(oe){if(ve&&(oe=Ip[oe]),he!==oe){switch(oe){case gl:s.depthFunc(s.NEVER);break;case xl:s.depthFunc(s.ALWAYS);break;case vl:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case yl:s.depthFunc(s.EQUAL);break;case _l:s.depthFunc(s.GEQUAL);break;case bl:s.depthFunc(s.GREATER);break;case Ml:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=oe}},setLocked:function(oe){U=oe},setClear:function(oe){Te!==oe&&(Te=oe,ve&&(oe=1-oe),s.clearDepth(oe))},reset:function(){U=!1,te=null,he=null,Te=null,ve=!1}}}function n(){let U=!1,ve=null,te=null,he=null,Te=null,oe=null,Le=null,De=null,ut=null;return{setTest:function(ft){U||(ft?K(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(ft){ve!==ft&&!U&&(s.stencilMask(ft),ve=ft)},setFunc:function(ft,Yt,Ki){(te!==ft||he!==Yt||Te!==Ki)&&(s.stencilFunc(ft,Yt,Ki),te=ft,he=Yt,Te=Ki)},setOp:function(ft,Yt,Ki){(oe!==ft||Le!==Yt||De!==Ki)&&(s.stencilOp(ft,Yt,Ki),oe=ft,Le=Yt,De=Ki)},setLocked:function(ft){U=ft},setClear:function(ft){ut!==ft&&(s.clearStencil(ft),ut=ft)},reset:function(){U=!1,ve=null,te=null,he=null,Te=null,oe=null,Le=null,De=null,ut=null}}}let r=new t,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,E=null,y=null,v=null,S=null,R=null,_=new re(0,0,0),w=0,A=!1,I=null,D=null,N=null,P=null,H=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,$=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),q=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),q=$>=2);let O=null,J={},_e=s.getParameter(s.SCISSOR_BOX),pe=s.getParameter(s.VIEWPORT),ie=new Rt().fromArray(_e),me=new Rt().fromArray(pe);function Se(U,ve,te,he){let Te=new Uint8Array(4),oe=s.createTexture();s.bindTexture(U,oe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<te;Le++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(ve,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,Te):s.texImage2D(ve+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Te);return oe}let Y={};Y[s.TEXTURE_2D]=Se(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(s.DEPTH_TEST),o.setFunc(Nr),Qe(!1),Ct(fu),K(s.CULL_FACE),ot(Qi);function K(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function ce(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function Ae(U,ve){return u[U]!==ve?(s.bindFramebuffer(U,ve),u[U]=ve,U===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ve),U===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ve),!0):!1}function xe(U,ve){let te=m,he=!1;if(U){te=f.get(ve),te===void 0&&(te=[],f.set(ve,te));let Te=U.textures;if(te.length!==Te.length||te[0]!==s.COLOR_ATTACHMENT0){for(let oe=0,Le=Te.length;oe<Le;oe++)te[oe]=s.COLOR_ATTACHMENT0+oe;te.length=Te.length,he=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,he=!0);he&&s.drawBuffers(te)}function qe(U){return x!==U?(s.useProgram(U),x=U,!0):!1}let It={[Ks]:s.FUNC_ADD,[Jf]:s.FUNC_SUBTRACT,[$f]:s.FUNC_REVERSE_SUBTRACT};It[Qf]=s.MIN,It[ep]=s.MAX;let Ge={[tp]:s.ZERO,[ip]:s.ONE,[np]:s.SRC_COLOR,[gu]:s.SRC_ALPHA,[cp]:s.SRC_ALPHA_SATURATE,[ap]:s.DST_COLOR,[rp]:s.DST_ALPHA,[sp]:s.ONE_MINUS_SRC_COLOR,[xu]:s.ONE_MINUS_SRC_ALPHA,[lp]:s.ONE_MINUS_DST_COLOR,[op]:s.ONE_MINUS_DST_ALPHA,[hp]:s.CONSTANT_COLOR,[up]:s.ONE_MINUS_CONSTANT_COLOR,[dp]:s.CONSTANT_ALPHA,[fp]:s.ONE_MINUS_CONSTANT_ALPHA};function ot(U,ve,te,he,Te,oe,Le,De,ut,ft){if(U===Qi){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(K(s.BLEND),p=!0),U!==Kf){if(U!==g||ft!==A){if((b!==Ks||v!==Ks)&&(s.blendEquation(s.FUNC_ADD),b=Ks,v=Ks),ft)switch(U){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case St:s.blendFunc(s.ONE,s.ONE);break;case pu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case mu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Xe("WebGLState: Invalid blending: ",U);break}else switch(U){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case St:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case pu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",U);break}E=null,y=null,S=null,R=null,_.set(0,0,0),w=0,g=U,A=ft}return}Te=Te||ve,oe=oe||te,Le=Le||he,(ve!==b||Te!==v)&&(s.blendEquationSeparate(It[ve],It[Te]),b=ve,v=Te),(te!==E||he!==y||oe!==S||Le!==R)&&(s.blendFuncSeparate(Ge[te],Ge[he],Ge[oe],Ge[Le]),E=te,y=he,S=oe,R=Le),(De.equals(_)===!1||ut!==w)&&(s.blendColor(De.r,De.g,De.b,ut),_.copy(De),w=ut),g=U,A=!1}function yt(U,ve){U.side===Ht?ce(s.CULL_FACE):K(s.CULL_FACE);let te=U.side===vi;ve&&(te=!te),Qe(te),U.blending===xs&&U.transparent===!1?ot(Qi):ot(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let he=U.stencilWrite;a.setTest(he),he&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),di(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(U){I!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),I=U)}function Ct(U){U!==Zf?(K(s.CULL_FACE),U!==D&&(U===fu?s.cullFace(s.BACK):U===Yf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),D=U}function Zt(U){U!==N&&(q&&s.lineWidth(U),N=U)}function di(U,ve,te){U?(K(s.POLYGON_OFFSET_FILL),(P!==ve||H!==te)&&(P=ve,H=te,o.getReversed()&&(ve=-ve),s.polygonOffset(ve,te))):ce(s.POLYGON_OFFSET_FILL)}function Pt(U){U?K(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function kt(U){U===void 0&&(U=s.TEXTURE0+X-1),O!==U&&(s.activeTexture(U),O=U)}function z(U,ve,te){te===void 0&&(O===null?te=s.TEXTURE0+X-1:te=O);let he=J[te];he===void 0&&(he={type:void 0,texture:void 0},J[te]=he),(he.type!==U||he.texture!==ve)&&(O!==te&&(s.activeTexture(te),O=te),s.bindTexture(U,ve||Y[U]),he.type=U,he.texture=ve)}function ni(){let U=J[O];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function gt(){try{s.compressedTexImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function L(){try{s.compressedTexImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function M(){try{s.texSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function V(){try{s.texSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Z(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function Q(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function de(){try{s.texStorage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ye(){try{s.texStorage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ee(){try{s.texImage2D(...arguments)}catch(U){Xe("WebGLState:",U)}}function ne(){try{s.texImage3D(...arguments)}catch(U){Xe("WebGLState:",U)}}function be(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function Pe(U,ve){d[U]!==ve&&(s.pixelStorei(U,ve),d[U]=ve)}function Me(U){ie.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ie.copy(U))}function fe(U){me.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),me.copy(U))}function Ue(U,ve){let te=l.get(ve);te===void 0&&(te=new WeakMap,l.set(ve,te));let he=te.get(U);he===void 0&&(he=s.getUniformBlockIndex(ve,U.name),te.set(U,he))}function He(U,ve){let he=l.get(ve).get(U);c.get(ve)!==he&&(s.uniformBlockBinding(ve,he,U.__bindingPointIndex),c.set(ve,he))}function We(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},O=null,J={},u={},f=new WeakMap,m=[],x=null,p=!1,g=null,b=null,E=null,y=null,v=null,S=null,R=null,_=new re(0,0,0),w=0,A=!1,I=null,D=null,N=null,P=null,H=null,ie.set(0,0,s.canvas.width,s.canvas.height),me.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:ce,bindFramebuffer:Ae,drawBuffers:xe,useProgram:qe,setBlending:ot,setMaterial:yt,setFlipSided:Qe,setCullFace:Ct,setLineWidth:Zt,setPolygonOffset:di,setScissorTest:Pt,activeTexture:kt,bindTexture:z,unbindTexture:ni,compressedTexImage2D:gt,compressedTexImage3D:L,texImage2D:ee,texImage3D:ne,pixelStorei:Pe,getParameter:be,updateUBOMapping:Ue,uniformBlockBinding:He,texStorage2D:de,texStorage3D:ye,texSubImage2D:M,texSubImage3D:V,compressedTexSubImage2D:Z,compressedTexSubImage3D:Q,scissor:Me,viewport:fe,reset:We}}function lb(s,e,t,i,n,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ge,h=new WeakMap,d=new Set,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,M){return m?new OffscreenCanvas(L,M):Ur("canvas")}function p(L,M,V){let Z=1,Q=gt(L);if((Q.width>V||Q.height>V)&&(Z=V/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let de=Math.floor(Z*Q.width),ye=Math.floor(Z*Q.height);u===void 0&&(u=x(de,ye));let ee=M?x(de,ye):u;return ee.width=de,ee.height=ye,ee.getContext("2d").drawImage(L,0,0,de,ye),Oe("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+de+"x"+ye+")."),ee}else return"data"in L&&Oe("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function b(L){s.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(L,M,V,Z,Q,de=!1){if(L!==null){if(s[L]!==void 0)return s[L];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ye;Z&&(ye=e.get("EXT_texture_norm16"),ye||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=M;if(M===s.RED&&(V===s.FLOAT&&(ee=s.R32F),V===s.HALF_FLOAT&&(ee=s.R16F),V===s.UNSIGNED_BYTE&&(ee=s.R8),V===s.UNSIGNED_SHORT&&ye&&(ee=ye.R16_EXT),V===s.SHORT&&ye&&(ee=ye.R16_SNORM_EXT)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.R8UI),V===s.UNSIGNED_SHORT&&(ee=s.R16UI),V===s.UNSIGNED_INT&&(ee=s.R32UI),V===s.BYTE&&(ee=s.R8I),V===s.SHORT&&(ee=s.R16I),V===s.INT&&(ee=s.R32I)),M===s.RG&&(V===s.FLOAT&&(ee=s.RG32F),V===s.HALF_FLOAT&&(ee=s.RG16F),V===s.UNSIGNED_BYTE&&(ee=s.RG8),V===s.UNSIGNED_SHORT&&ye&&(ee=ye.RG16_EXT),V===s.SHORT&&ye&&(ee=ye.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RG8UI),V===s.UNSIGNED_SHORT&&(ee=s.RG16UI),V===s.UNSIGNED_INT&&(ee=s.RG32UI),V===s.BYTE&&(ee=s.RG8I),V===s.SHORT&&(ee=s.RG16I),V===s.INT&&(ee=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),V===s.UNSIGNED_INT&&(ee=s.RGB32UI),V===s.BYTE&&(ee=s.RGB8I),V===s.SHORT&&(ee=s.RGB16I),V===s.INT&&(ee=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),V===s.UNSIGNED_INT&&(ee=s.RGBA32UI),V===s.BYTE&&(ee=s.RGBA8I),V===s.SHORT&&(ee=s.RGBA16I),V===s.INT&&(ee=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_SHORT&&ye&&(ee=ye.RGB16_EXT),V===s.SHORT&&ye&&(ee=ye.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),M===s.RGBA){let ne=de?zo:$e.getTransfer(Q);V===s.FLOAT&&(ee=s.RGBA32F),V===s.HALF_FLOAT&&(ee=s.RGBA16F),V===s.UNSIGNED_BYTE&&(ee=ne===vt?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ye&&(ee=ye.RGBA16_EXT),V===s.SHORT&&ye&&(ee=ye.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(L,M){let V;return L?M===null||M===xn||M===eo?V=s.DEPTH24_STENCIL8:M===Xi?V=s.DEPTH32F_STENCIL8:M===Qr&&(V=s.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===xn||M===eo?V=s.DEPTH_COMPONENT24:M===Xi?V=s.DEPTH_COMPONENT32F:M===Qr&&(V=s.DEPTH_COMPONENT16),V}function S(L,M){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Qt&&L.minFilter!==Mt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function R(L){let M=L.target;M.removeEventListener("dispose",R),w(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(L){let M=L.target;M.removeEventListener("dispose",_),I(M)}function w(L){let M=i.get(L);if(M.__webglInit===void 0)return;let V=L.source,Z=f.get(V);if(Z){let Q=Z[M.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(L),Object.keys(Z).length===0&&f.delete(V)}i.remove(L)}function A(L){let M=i.get(L);s.deleteTexture(M.__webglTexture);let V=L.source,Z=f.get(V);delete Z[M.__cacheKey],o.memory.textures--}function I(L){let M=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let Q=0;Q<M.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(M.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)s.deleteFramebuffer(M.__webglFramebuffer[Z]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=L.textures;for(let Z=0,Q=V.length;Z<Q;Z++){let de=i.get(V[Z]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(L)}let D=0;function N(){D=0}function P(){return D}function H(L){D=L}function X(){let L=D;return L>=n.maxTextures&&Oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),D+=1,L}function q(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function $(L,M){let V=i.get(L);if(L.isVideoTexture&&z(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let Z=L.image;if(Z===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(V,L,M);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function k(L,M){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ce(V,L,M);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function O(L,M){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){ce(V,L,M);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function J(L,M){let V=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&V.__version!==L.version){Ae(V,L,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let _e={[Gt]:s.REPEAT,[Xt]:s.CLAMP_TO_EDGE,[ds]:s.MIRRORED_REPEAT},pe={[Qt]:s.NEAREST,[kl]:s.NEAREST_MIPMAP_NEAREST,[Qs]:s.NEAREST_MIPMAP_LINEAR,[Mt]:s.LINEAR,[$r]:s.LINEAR_MIPMAP_NEAREST,[ai]:s.LINEAR_MIPMAP_LINEAR},ie={[bp]:s.NEVER,[wp]:s.ALWAYS,[Mp]:s.LESS,[wc]:s.LEQUAL,[Sp]:s.EQUAL,[Rc]:s.GEQUAL,[Ep]:s.GREATER,[Tp]:s.NOTEQUAL};function me(L,M){if(M.type===Xi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Mt||M.magFilter===$r||M.magFilter===Qs||M.magFilter===ai||M.minFilter===Mt||M.minFilter===$r||M.minFilter===Qs||M.minFilter===ai)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,_e[M.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,_e[M.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,_e[M.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,pe[M.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,pe[M.minFilter]),M.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,ie[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==Qs&&M.minFilter!==ai||M.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Se(L,M){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",R));let Z=M.source,Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));let de=q(M);if(de!==L.__cacheKey){Q[de]===void 0&&(Q[de]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[de].usedTimes++;let ye=Q[L.__cacheKey];ye!==void 0&&(Q[L.__cacheKey].usedTimes--,ye.usedTimes===0&&A(M)),L.__cacheKey=de,L.__webglTexture=Q[de].texture}return V}function Y(L,M,V){return Math.floor(Math.floor(L/V)/M)}function K(L,M,V,Z){let de=L.updateRanges;if(de.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,Z,M.data);else{de.sort((Pe,Me)=>Pe.start-Me.start);let ye=0;for(let Pe=1;Pe<de.length;Pe++){let Me=de[ye],fe=de[Pe],Ue=Me.start+Me.count,He=Y(fe.start,M.width,4),We=Y(Me.start,M.width,4);fe.start<=Ue+1&&He===We&&Y(fe.start+fe.count-1,M.width,4)===He?Me.count=Math.max(Me.count,fe.start+fe.count-Me.start):(++ye,de[ye]=fe)}de.length=ye+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),ne=t.getParameter(s.UNPACK_SKIP_PIXELS),be=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Pe=0,Me=de.length;Pe<Me;Pe++){let fe=de[Pe],Ue=Math.floor(fe.start/4),He=Math.ceil(fe.count/4),We=Ue%M.width,U=Math.floor(Ue/M.width),ve=He,te=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,We),t.pixelStorei(s.UNPACK_SKIP_ROWS,U),t.texSubImage2D(s.TEXTURE_2D,0,We,U,ve,te,V,Z,M.data)}L.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(s.UNPACK_SKIP_ROWS,be)}}function ce(L,M,V){let Z=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=s.TEXTURE_3D);let Q=Se(L,M),de=M.source;t.bindTexture(Z,L.__webglTexture,s.TEXTURE0+V);let ye=i.get(de);if(de.version!==ye.__version||Q===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let te=$e.getPrimaries($e.workingColorSpace),he=M.colorSpace===$n?null:$e.getPrimaries(M.colorSpace),Te=M.colorSpace===$n||te===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let ne=p(M.image,!1,n.maxTextureSize);ne=ni(M,ne);let be=r.convert(M.format,M.colorSpace),Pe=r.convert(M.type),Me=y(M.internalFormat,be,Pe,M.normalized,M.colorSpace,M.isVideoTexture);me(Z,M);let fe,Ue=M.mipmaps,He=M.isVideoTexture!==!0,We=ye.__version===void 0||Q===!0,U=de.dataReady,ve=S(M,ne);if(M.isDepthTexture)Me=v(M.format===ys,M.type),We&&(He?t.texStorage2D(s.TEXTURE_2D,1,Me,ne.width,ne.height):t.texImage2D(s.TEXTURE_2D,0,Me,ne.width,ne.height,0,be,Pe,null));else if(M.isDataTexture)if(Ue.length>0){He&&We&&t.texStorage2D(s.TEXTURE_2D,ve,Me,Ue[0].width,Ue[0].height);for(let te=0,he=Ue.length;te<he;te++)fe=Ue[te],He?U&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,fe.width,fe.height,be,Pe,fe.data):t.texImage2D(s.TEXTURE_2D,te,Me,fe.width,fe.height,0,be,Pe,fe.data);M.generateMipmaps=!1}else He?(We&&t.texStorage2D(s.TEXTURE_2D,ve,Me,ne.width,ne.height),U&&K(M,ne,be,Pe)):t.texImage2D(s.TEXTURE_2D,0,Me,ne.width,ne.height,0,be,Pe,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&We&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Me,Ue[0].width,Ue[0].height,ne.depth);for(let te=0,he=Ue.length;te<he;te++)if(fe=Ue[te],M.format!==qi)if(be!==null)if(He){if(U)if(M.layerUpdates.size>0){let Te=Du(fe.width,fe.height,M.format,M.type);for(let oe of M.layerUpdates){let Le=fe.data.subarray(oe*Te/fe.data.BYTES_PER_ELEMENT,(oe+1)*Te/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,oe,fe.width,fe.height,1,be,Le)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,be,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Me,fe.width,fe.height,ne.depth,0,fe.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,fe.width,fe.height,ne.depth,be,Pe,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Me,fe.width,fe.height,ne.depth,0,be,Pe,fe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{He&&We&&t.texStorage2D(s.TEXTURE_2D,ve,Me,Ue[0].width,Ue[0].height);for(let te=0,he=Ue.length;te<he;te++)fe=Ue[te],M.format!==qi?be!==null?He?U&&t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,fe.width,fe.height,be,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Me,fe.width,fe.height,0,fe.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,fe.width,fe.height,be,Pe,fe.data):t.texImage2D(s.TEXTURE_2D,te,Me,fe.width,fe.height,0,be,Pe,fe.data)}else if(M.isDataArrayTexture)if(He){if(We&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ve,Me,ne.width,ne.height,ne.depth),U)if(M.layerUpdates.size>0){let te=Du(ne.width,ne.height,M.format,M.type);for(let he of M.layerUpdates){let Te=ne.data.subarray(he*te/ne.data.BYTES_PER_ELEMENT,(he+1)*te/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,ne.width,ne.height,1,be,Pe,Te)}M.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,be,Pe,ne.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,ne.width,ne.height,ne.depth,0,be,Pe,ne.data);else if(M.isData3DTexture)He?(We&&t.texStorage3D(s.TEXTURE_3D,ve,Me,ne.width,ne.height,ne.depth),U&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,be,Pe,ne.data)):t.texImage3D(s.TEXTURE_3D,0,Me,ne.width,ne.height,ne.depth,0,be,Pe,ne.data);else if(M.isFramebufferTexture){if(We)if(He)t.texStorage2D(s.TEXTURE_2D,ve,Me,ne.width,ne.height);else{let te=ne.width,he=ne.height;for(let Te=0;Te<ve;Te++)t.texImage2D(s.TEXTURE_2D,Te,Me,te,he,0,be,Pe,null),te>>=1,he>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let te=s.canvas;if(te.hasAttribute("layoutsubtree")||te.setAttribute("layoutsubtree","true"),ne.parentNode!==te){te.appendChild(ne),d.add(M),te.onpaint=he=>{let Te=he.changedElements;for(let oe of d)Te.includes(oe.image)&&(oe.needsUpdate=!0)},te.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ne);else{let Te=s.RGBA,oe=s.RGBA,Le=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Te,oe,Le,ne)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(He&&We){let te=gt(Ue[0]);t.texStorage2D(s.TEXTURE_2D,ve,Me,te.width,te.height)}for(let te=0,he=Ue.length;te<he;te++)fe=Ue[te],He?U&&t.texSubImage2D(s.TEXTURE_2D,te,0,0,be,Pe,fe):t.texImage2D(s.TEXTURE_2D,te,Me,be,Pe,fe);M.generateMipmaps=!1}else if(He){if(We){let te=gt(ne);t.texStorage2D(s.TEXTURE_2D,ve,Me,te.width,te.height)}U&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Pe,ne)}else t.texImage2D(s.TEXTURE_2D,0,Me,be,Pe,ne);g(M)&&b(Z),ye.__version=de.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Ae(L,M,V){if(M.image.length!==6)return;let Z=Se(L,M),Q=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);let de=i.get(Q);if(Q.version!==de.__version||Z===!0){t.activeTexture(s.TEXTURE0+V);let ye=$e.getPrimaries($e.workingColorSpace),ee=M.colorSpace===$n?null:$e.getPrimaries(M.colorSpace),ne=M.colorSpace===$n||ye===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let be=M.isCompressedTexture||M.image[0].isCompressedTexture,Pe=M.image[0]&&M.image[0].isDataTexture,Me=[];for(let oe=0;oe<6;oe++)!be&&!Pe?Me[oe]=p(M.image[oe],!0,n.maxCubemapSize):Me[oe]=Pe?M.image[oe].image:M.image[oe],Me[oe]=ni(M,Me[oe]);let fe=Me[0],Ue=r.convert(M.format,M.colorSpace),He=r.convert(M.type),We=y(M.internalFormat,Ue,He,M.normalized,M.colorSpace),U=M.isVideoTexture!==!0,ve=de.__version===void 0||Z===!0,te=Q.dataReady,he=S(M,fe);me(s.TEXTURE_CUBE_MAP,M);let Te;if(be){U&&ve&&t.texStorage2D(s.TEXTURE_CUBE_MAP,he,We,fe.width,fe.height);for(let oe=0;oe<6;oe++){Te=Me[oe].mipmaps;for(let Le=0;Le<Te.length;Le++){let De=Te[Le];M.format!==qi?Ue!==null?U?te&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,De.width,De.height,Ue,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,We,De.width,De.height,0,De.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,0,0,De.width,De.height,Ue,He,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le,We,De.width,De.height,0,Ue,He,De.data)}}}else{if(Te=M.mipmaps,U&&ve){Te.length>0&&he++;let oe=gt(Me[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,he,We,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Pe){U?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Me[oe].width,Me[oe].height,Ue,He,Me[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,Me[oe].width,Me[oe].height,0,Ue,He,Me[oe].data);for(let Le=0;Le<Te.length;Le++){let ut=Te[Le].image[oe].image;U?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,ut.width,ut.height,Ue,He,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,We,ut.width,ut.height,0,Ue,He,ut.data)}}else{U?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ue,He,Me[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,We,Ue,He,Me[oe]);for(let Le=0;Le<Te.length;Le++){let De=Te[Le];U?te&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,0,0,Ue,He,De.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Le+1,We,Ue,He,De.image[oe])}}}g(M)&&b(s.TEXTURE_CUBE_MAP),de.__version=Q.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function xe(L,M,V,Z,Q,de){let ye=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),ne=y(V.internalFormat,ye,ee,V.normalized,V.colorSpace),be=i.get(M),Pe=i.get(V);if(Pe.__renderTarget=M,!be.__hasExternalTextures){let Me=Math.max(1,M.width>>de),fe=Math.max(1,M.height>>de);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?t.texImage3D(Q,de,ne,Me,fe,M.depth,0,ye,ee,null):t.texImage2D(Q,de,ne,Me,fe,0,ye,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Z,Q,Pe.__webglTexture,0,Pt(M)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Z,Q,Pe.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function qe(L,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),M.depthBuffer){let Z=M.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,de=v(M.stencilBuffer,Q),ye=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;kt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(M),de,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(M),de,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,de,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ye,s.RENDERBUFFER,L)}else{let Z=M.textures;for(let Q=0;Q<Z.length;Q++){let de=Z[Q],ye=r.convert(de.format,de.colorSpace),ee=r.convert(de.type),ne=y(de.internalFormat,ye,ee,de.normalized,de.colorSpace);kt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pt(M),ne,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt(M),ne,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,ne,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(L,M,V){let Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(M.depthTexture);if(Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Z){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,M.depthTexture.addEventListener("dispose",R)),Q.__webglTexture===void 0){Q.__webglTexture=s.createTexture(),t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),me(s.TEXTURE_CUBE_MAP,M.depthTexture);let be=r.convert(M.depthTexture.format),Pe=r.convert(M.depthTexture.type),Me;M.depthTexture.format===Sn?Me=s.DEPTH_COMPONENT24:M.depthTexture.format===ys&&(Me=s.DEPTH24_STENCIL8);for(let fe=0;fe<6;fe++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Me,M.width,M.height,0,be,Pe,null)}}else $(M.depthTexture,0);let de=Q.__webglTexture,ye=Pt(M),ee=Z?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ne=M.depthTexture.format===ys?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Sn)kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ee,de,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,ne,ee,de,0);else if(M.depthTexture.format===ys)kt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ne,ee,de,0,ye):s.framebufferTexture2D(s.FRAMEBUFFER,ne,ee,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(L){let M=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Z=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let Q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),M.__depthDisposeCallback=Q}M.__boundDepthTexture=Z}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(V)for(let Z=0;Z<6;Z++)It(M.__webglFramebuffer[Z],L,Z);else{let Z=L.texture.mipmaps;Z&&Z.length>0?It(M.__webglFramebuffer[0],L,0):It(M.__webglFramebuffer,L,0)}else if(V){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=s.createRenderbuffer(),qe(M.__webglDepthbuffer[Z],L,!1);else{let Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[Z];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,de)}}else{let Z=L.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),qe(M.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,de)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(L,M,V){let Z=i.get(L);M!==void 0&&xe(Z.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ge(L)}function yt(L){let M=L.texture,V=i.get(L),Z=i.get(M);L.addEventListener("dispose",_);let Q=L.textures,de=L.isWebGLCubeRenderTarget===!0,ye=Q.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=s.createTexture()),Z.__version=M.version,o.memory.textures++),de){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let ne=0;ne<M.mipmaps.length;ne++)V.__webglFramebuffer[ee][ne]=s.createFramebuffer()}else V.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<M.mipmaps.length;ee++)V.__webglFramebuffer[ee]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ye)for(let ee=0,ne=Q.length;ee<ne;ee++){let be=i.get(Q[ee]);be.__webglTexture===void 0&&(be.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&kt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<Q.length;ee++){let ne=Q[ee];V.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let be=r.convert(ne.format,ne.colorSpace),Pe=r.convert(ne.type),Me=y(ne.internalFormat,be,Pe,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),fe=Pt(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,Me,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),qe(V.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),me(s.TEXTURE_CUBE_MAP,M);for(let ee=0;ee<6;ee++)if(M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)xe(V.__webglFramebuffer[ee][ne],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else xe(V.__webglFramebuffer[ee],L,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);g(M)&&b(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ee=0,ne=Q.length;ee<ne;ee++){let be=Q[ee],Pe=i.get(be),Me=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Me=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Me,Pe.__webglTexture),me(Me,be),xe(V.__webglFramebuffer,L,be,s.COLOR_ATTACHMENT0+ee,Me,0),g(be)&&b(Me)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,Z.__webglTexture),me(ee,M),M.mipmaps&&M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)xe(V.__webglFramebuffer[ne],L,M,s.COLOR_ATTACHMENT0,ee,ne);else xe(V.__webglFramebuffer,L,M,s.COLOR_ATTACHMENT0,ee,0);g(M)&&b(ee),t.unbindTexture()}L.depthBuffer&&Ge(L)}function Qe(L){let M=L.textures;for(let V=0,Z=M.length;V<Z;V++){let Q=M[V];if(g(Q)){let de=E(L),ye=i.get(Q).__webglTexture;t.bindTexture(de,ye),b(de),t.unbindTexture()}}}let Ct=[],Zt=[];function di(L){if(L.samples>0){if(kt(L)===!1){let M=L.textures,V=L.width,Z=L.height,Q=s.COLOR_BUFFER_BIT,de=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=i.get(L),ee=M.length>1;if(ee)for(let be=0;be<M.length;be++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer);let ne=L.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let be=0;be<M.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let Pe=i.get(M[be]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pe,0)}s.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,s.NEAREST),c===!0&&(Ct.length=0,Zt.length=0,Ct.push(s.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(Ct.push(de),Zt.push(de),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Zt)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let be=0;be<M.length;be++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,ye.__webglColorRenderbuffer[be]);let Pe=i.get(M[be]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,Pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let M=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Pt(L){return Math.min(n.maxSamples,L.samples)}function kt(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function z(L){let M=o.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function ni(L,M){let V=L.colorSpace,Z=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==Ii&&V!==$n&&($e.getTransfer(V)===vt?(Z!==qi||Q!==Hi)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",V)),M}function gt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.getTextureUnits=P,this.setTextureUnits=H,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=J,this.rebindTextures=ot,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Qe,this.updateMultisampleRenderTarget=di,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=kt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function cb(s,e){function t(i,n=$n){let r,o=$e.getTransfer(n);if(i===Hi)return s.UNSIGNED_BYTE;if(i===Gl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Mu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Su)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return s.BYTE;if(i===bu)return s.SHORT;if(i===Qr)return s.UNSIGNED_SHORT;if(i===Vl)return s.INT;if(i===xn)return s.UNSIGNED_INT;if(i===Xi)return s.FLOAT;if(i===yi)return s.HALF_FLOAT;if(i===Eu)return s.ALPHA;if(i===Tu)return s.RGB;if(i===qi)return s.RGBA;if(i===Sn)return s.DEPTH_COMPONENT;if(i===ys)return s.DEPTH_STENCIL;if(i===Xl)return s.RED;if(i===ql)return s.RED_INTEGER;if(i===_s)return s.RG;if(i===Zl)return s.RG_INTEGER;if(i===Yl)return s.RGBA_INTEGER;if(i===fa||i===pa||i===ma||i===ga)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jl||i===Kl||i===Jl||i===$l)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ql||i===ec||i===tc||i===ic||i===nc||i===xa||i===sc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ql||i===ec)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xa)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yc||i===_c||i===bc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===yc)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mc||i===Sc||i===va||i===Ec)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===eo?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:t}}var hb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ub=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $o(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new et({vertexShader:hb,fragmentShader:ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new se(new ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends En{constructor(e,t){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new Zu,g={},b=t.getContextAttributes(),E=null,y=null,v=[],S=[],R=new ge,_=null,w=null,A=new ri;A.viewport=new Rt;let I=new ri;I.viewport=new Rt;let D=[A,I],N=new Hl,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=v[Y];return K===void 0&&(K=new Hr,v[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=v[Y];return K===void 0&&(K=new Hr,v[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=v[Y];return K===void 0&&(K=new Hr,v[Y]=K),K.getHandSpace()};function X(Y){let K=S.indexOf(Y.inputSource);if(K===-1)return;let ce=v[K];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,l||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function q(){n.removeEventListener("select",X),n.removeEventListener("selectstart",X),n.removeEventListener("selectend",X),n.removeEventListener("squeeze",X),n.removeEventListener("squeezestart",X),n.removeEventListener("squeezeend",X),n.removeEventListener("end",q),n.removeEventListener("inputsourceschange",$);for(let Y=0;Y<v.length;Y++){let K=S[Y];K!==null&&(S[Y]=null,v[Y].disconnect(K))}P=null,H=null,p.reset();for(let Y in g)delete g[Y];if(e.setRenderTarget(E),f=null,u=null,d=null,n=null,y=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(R.width,R.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(E=e.getRenderTarget(),n.addEventListener("select",X),n.addEventListener("selectstart",X),n.addEventListener("selectend",X),n.addEventListener("squeeze",X),n.addEventListener("squeezestart",X),n.addEventListener("squeezeend",X),n.addEventListener("end",q),n.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Ae=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?ys:Sn,Ae=b.stencil?eo:xn);let qe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(qe),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new Kt(u.textureWidth,u.textureHeight,{format:qi,type:Hi,depthTexture:new ps(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,t,ce),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Kt(f.framebufferWidth,f.framebufferHeight,{format:qi,type:Hi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Se.setContext(n),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Y){for(let K=0;K<Y.removed.length;K++){let ce=Y.removed[K],Ae=S.indexOf(ce);Ae>=0&&(S[Ae]=null,v[Ae].disconnect(ce))}for(let K=0;K<Y.added.length;K++){let ce=Y.added[K],Ae=S.indexOf(ce);if(Ae===-1){for(let qe=0;qe<v.length;qe++)if(qe>=S.length){S.push(ce),Ae=qe;break}else if(S[qe]===null){S[qe]=ce,Ae=qe;break}if(Ae===-1)break}let xe=v[Ae];xe&&xe.connect(ce)}}let k=new C,O=new C;function J(Y,K,ce){k.setFromMatrixPosition(K.matrixWorld),O.setFromMatrixPosition(ce.matrixWorld);let Ae=k.distanceTo(O),xe=K.projectionMatrix.elements,qe=ce.projectionMatrix.elements,It=xe[14]/(xe[10]-1),Ge=xe[14]/(xe[10]+1),ot=(xe[9]+1)/xe[5],yt=(xe[9]-1)/xe[5],Qe=(xe[8]-1)/xe[0],Ct=(qe[8]+1)/qe[0],Zt=It*Qe,di=It*Ct,Pt=Ae/(-Qe+Ct),kt=Pt*-Qe;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(kt),Y.translateZ(Pt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xe[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let z=It+Pt,ni=Ge+Pt,gt=Zt-kt,L=di+(Ae-kt),M=ot*Ge/ni*z,V=yt*Ge/ni*z;Y.projectionMatrix.makePerspective(gt,L,M,V,z,ni),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function _e(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,ce=Y.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(ce=p.depthFar)),N.near=I.near=A.near=K,N.far=I.far=A.far=ce,(P!==N.near||H!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,H=N.far),N.layers.mask=Y.layers.mask|6,A.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let Ae=Y.parent,xe=N.cameras;_e(N,Ae);for(let qe=0;qe<xe.length;qe++)_e(xe[qe],Ae);xe.length===2?J(N,A,I):N.projectionMatrix.copy(A.projectionMatrix),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,N,Ae)};function pe(Y,K,ce){ce===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Os*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let ie=null;function me(Y,K){if(h=K.getViewerPose(l||o),m=K,h!==null){let ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ae=!1;ce.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let Ge=0;Ge<ce.length;Ge++){let ot=ce[Ge],yt=null;if(f!==null)yt=f.getViewport(ot);else{let Ct=d.getViewSubImage(u,ot);yt=Ct.viewport,Ge===0&&(e.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(y))}let Qe=D[Ge];Qe===void 0&&(Qe=new ri,Qe.layers.enable(Ge),Qe.viewport=new Rt,D[Ge]=Qe),Qe.matrix.fromArray(ot.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(ot.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(yt.x,yt.y,yt.width,yt.height),Ge===0&&(N.matrix.copy(Qe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(Qe)}let xe=n.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Ge=d.getDepthInformation(ce[0]);Ge&&Ge.isValid&&Ge.texture&&p.init(Ge,n.renderState)}if(xe&&xe.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let Ge=0;Ge<ce.length;Ge++){let ot=ce[Ge].camera;if(ot){let yt=g[ot];yt||(yt=new $o,g[ot]=yt);let Qe=d.getCameraImage(ot);yt.sourceTexture=Qe}}}}for(let ce=0;ce<v.length;ce++){let Ae=S[ce],xe=v[ce];Ae!==null&&xe!==void 0&&xe.update(Ae,K,l||o)}ie&&ie(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}let Se=new im;Se.setAnimationLoop(me),this.setAnimationLoop=function(Y){ie=Y},this.dispose=function(){}}},db=new je,lm=new Ze;lm.set(-1,0,0,0,1,0,0,0,1);function fb(s,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Iu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,b,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,b,E):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===vi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===vi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let b=e.get(g),E=b.envMap,y=b.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(db.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,b,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*b,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,b){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===vi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let b=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pb(s,e,t,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let S=v.program;i.uniformBlockBinding(y,S)}function l(y,v){let S=n[y.id];S===void 0&&(p(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",b));let R=v.program;i.updateUBOMapping(y,R);let _=e.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let v=d();y.__bindingPointIndex=v;let S=s.createBuffer(),R=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,R,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,S),S}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=n[y.id],S=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let _=0,w=S.length;_<w;_++){let A=S[_];if(Array.isArray(A))for(let I=0,D=A.length;I<D;I++)f(A[I],_,I,R);else f(A,_,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,S,R){if(x(y,v,S,R)===!0){let _=y.__offset,w=y.value;if(Array.isArray(w)){let A=0;for(let I=0;I<w.length;I++){let D=w[I],N=g(D);m(D,y.__data,A),typeof D!="number"&&typeof D!="boolean"&&!D.isMatrix3&&!ArrayBuffer.isView(D)&&(A+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(w,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function m(y,v,S){typeof y=="number"||typeof y=="boolean"?v[0]=y:y.isMatrix3?(v[0]=y.elements[0],v[1]=y.elements[1],v[2]=y.elements[2],v[3]=0,v[4]=y.elements[3],v[5]=y.elements[4],v[6]=y.elements[5],v[7]=0,v[8]=y.elements[6],v[9]=y.elements[7],v[10]=y.elements[8],v[11]=0):ArrayBuffer.isView(y)?v.set(new y.constructor(y.buffer,y.byteOffset,v.length)):y.toArray(v,S)}function x(y,v,S,R){let _=y.value,w=v+"_"+S;if(R[w]===void 0)return typeof _=="number"||typeof _=="boolean"?R[w]=_:ArrayBuffer.isView(_)?R[w]=_.slice():R[w]=_.clone(),!0;{let A=R[w];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return R[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function p(y){let v=y.uniforms,S=0,R=16;for(let w=0,A=v.length;w<A;w++){let I=Array.isArray(v[w])?v[w]:[v[w]];for(let D=0,N=I.length;D<N;D++){let P=I[D],H=Array.isArray(P.value)?P.value:[P.value];for(let X=0,q=H.length;X<q;X++){let $=H[X],k=g($),O=S%R,J=O%k.boundary,_e=O+J;S+=J,_e!==0&&R-_e<k.storage&&(S+=R-_e),P.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=k.storage}}}let _=S%R;return _>0&&(S+=R-_),y.__size=S,y.__cache={},this}function g(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",y),v}function b(y){let v=y.target;v.removeEventListener("dispose",b);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function E(){for(let y in n)s.deleteBuffer(n[y]);o=[],n={},r={}}return{bind:c,update:l,dispose:E}}var mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function gb(){return An===null&&(An=new kr(mb,16,16,_s,yi),An.name="DFG_LUT",An.minFilter=Mt,An.magFilter=Mt,An.wrapS=Xt,An.wrapT=Xt,An.generateMipmaps=!1,An.needsUpdate=!0),An}var Pc=class{constructor(e={}){let{canvas:t=Rp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Hi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=f,p=new Set([Yl,Zl,ql]),g=new Set([Hi,xn,Qr,eo,Gl,Wl]),b=new Uint32Array(4),E=new Int32Array(4),y=new C,v=null,S=null,R=[],_=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,D=null,N=null,P=null,H=null;this._outputColorSpace=nt;let X=0,q=0,$=null,k=-1,O=null,J=new Rt,_e=new Rt,pe=null,ie=new re(0),me=0,Se=t.width,Y=t.height,K=1,ce=null,Ae=null,xe=new Rt(0,0,Se,Y),qe=new Rt(0,0,Se,Y),It=!1,Ge=new Vr,ot=!1,yt=!1,Qe=new je,Ct=new C,Zt=new Rt,di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function kt(){return $===null?K:1}let z=i;function ni(T,F){return t.getContext(T,F)}let gt,L,M,V,Z,Q,de,ye,ee,ne,be,Pe,Me,fe,Ue,He,We,U,ve,te,he,Te,oe;try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"186"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),z===null){let F="webgl2";if(z=ni(F,T),z===null)throw ni(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(T){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Xe("WebGLRenderer: "+T.message),T}function Le(){gt=new Sy(z),gt.init(),he=new cb(z,gt),L=new fy(z,gt,e,he),M=new ab(z,gt),L.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),N=z.createFramebuffer(),P=z.createFramebuffer(),H=z.createFramebuffer(),V=new wy(z),Z=new Z_,Q=new lb(z,gt,M,Z,L,he,V),de=new My(A),ye=new Ag(z),Te=new uy(z,ye),ee=new Ey(z,ye,V,Te),ne=new Ay(z,ee,ye,Te,V),U=new Ry(z,L,Q),Ue=new py(Z),be=new q_(A,de,gt,L,Te,Ue),Pe=new fb(A,Z),Me=new j_,fe=new tb(gt),We=new hy(A,de,M,ne,m,c),He=new ob(A,ne,L),oe=new pb(z,V,L,M),ve=new dy(z,gt,V),te=new Ty(z,gt,V),V.programs=be.programs,A.capabilities=L,A.extensions=gt,A.properties=Z,A.renderLists=Me,A.shadowMap=He,A.state=M,A.info=V}x!==Hi&&(w=new Iy(x,t.width,t.height,a,n,r));let De=new Yu(A,z);this.xr=De,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(T){T!==void 0&&(K=T,this.setSize(Se,Y,!1))},this.getSize=function(T){return T.set(Se,Y)},this.setSize=function(T,F,j=!0){if(De.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=T,Y=F,t.width=Math.floor(T*K),t.height=Math.floor(F*K),j===!0&&(t.style.width=T+"px",t.style.height=F+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Se*K,Y*K).floor()},this.setDrawingBufferSize=function(T,F,j){Se=T,Y=F,K=j,t.width=Math.floor(T*j),t.height=Math.floor(F*j),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(x===Hi){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(xe)},this.setViewport=function(T,F,j,G){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,F,j,G),M.viewport(J.copy(xe).multiplyScalar(K).round())},this.getScissor=function(T){return T.copy(qe)},this.setScissor=function(T,F,j,G){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,F,j,G),M.scissor(_e.copy(qe).multiplyScalar(K).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(T){M.setScissorTest(It=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){Ae=T},this.getClearColor=function(T){return T.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,j=!0){let G=0;if(T){let W=!1;if($!==null){let Re=$.texture.format;W=p.has(Re)}if(W){let Re=$.texture.type,Ie=g.has(Re),we=We.getClearColor(),Ne=We.getClearAlpha(),Fe=we.r,Je=we.g,it=we.b;Ie?(b[0]=Fe,b[1]=Je,b[2]=it,b[3]=Ne,z.clearBufferuiv(z.COLOR,0,b)):(E[0]=Fe,E[1]=Je,E[2]=it,E[3]=Ne,z.clearBufferiv(z.COLOR,0,E))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),D=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),We.dispose(),Me.dispose(),fe.dispose(),Z.dispose(),de.dispose(),ne.dispose(),Te.dispose(),oe.dispose(),be.dispose(),De.dispose(),De.removeEventListener("sessionstart",Ua),De.removeEventListener("sessionend",Fa),Dn.stop()};function ut(T){T.preventDefault(),Ho("WebGLRenderer: Context Lost."),I=!0}function ft(){Ho("WebGLRenderer: Context Restored."),I=!1;let T=V.autoReset,F=He.enabled,j=He.autoUpdate,G=He.needsUpdate,W=He.type;Le(),V.autoReset=T,He.enabled=F,He.autoUpdate=j,He.needsUpdate=G,He.type=W}function Yt(T){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ki(T){let F=T.target;F.removeEventListener("dispose",Ki),Eh(F)}function Eh(T){Th(T),Z.remove(T)}function Th(T){let F=Z.get(T).programs;F!==void 0&&(F.forEach(function(j){be.releaseProgram(j)}),T.isShaderMaterial&&be.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,j,G,W,Re){F===null&&(F=di);let Ie=W.isMesh&&W.matrixWorld.determinantAffine()<0,we=Rh(T,F,j,G,W);M.setMaterial(G,Ie);let Ne=j.index,Fe=1;if(G.wireframe===!0){if(Ne=ee.getWireframeAttribute(j),Ne===void 0)return;Fe=2}let Je=j.drawRange,it=j.attributes.position,Be=Je.start*Fe,xt=(Je.start+Je.count)*Fe;Re!==null&&(Be=Math.max(Be,Re.start*Fe),xt=Math.min(xt,(Re.start+Re.count)*Fe)),Ne!==null?(Be=Math.max(Be,0),xt=Math.min(xt,Ne.count)):it!=null&&(Be=Math.max(Be,0),xt=Math.min(xt,it.count));let Vt=xt-Be;if(Vt<0||Vt===1/0)return;Te.setup(W,G,we,j,Ne);let Lt,Et=ve;if(Ne!==null&&(Lt=ye.get(Ne),Et=te,Et.setIndex(Lt)),W.isMesh)G.wireframe===!0?(M.setLineWidth(G.wireframeLinewidth*kt()),Et.setMode(z.LINES)):Et.setMode(z.TRIANGLES);else if(W.isLine){let fi=G.linewidth;fi===void 0&&(fi=1),M.setLineWidth(fi*kt()),W.isLineSegments?Et.setMode(z.LINES):W.isLineLoop?Et.setMode(z.LINE_LOOP):Et.setMode(z.LINE_STRIP)}else W.isPoints?Et.setMode(z.POINTS):W.isSprite&&Et.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Et.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let fi=W._multiDrawStarts,Ce=W._multiDrawCounts,gi=W._multiDrawCount,dt=Ne?ye.get(Ne).bytesPerElement:1,Bi=Z.get(G).currentProgram.getUniforms();for(let Vi=0;Vi<gi;Vi++)Bi.setValue(z,"_gl_DrawID",Vi),Et.render(fi[Vi]/dt,Ce[Vi])}else if(W.isInstancedMesh)Et.renderInstances(Be,Vt,W.count);else if(j.isInstancedBufferGeometry){let fi=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ce=Math.min(j.instanceCount,fi);Et.renderInstances(Be,Vt,Ce)}else Et.render(Be,Vt)};function Ba(T,F,j,G){D!==null&&T.isNodeMaterial&&D.setObject(G,T),ot===!0&&Ue.setState(T,j,!1),T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=vi,T.needsUpdate=!0,Nn(T,F,G),T.side=$i,T.needsUpdate=!0,Nn(T,F,G),T.side=Ht):Nn(T,F,G)}this.compile=function(T,F,j=null){j===null&&(j=T),D!==null&&D.renderStart(T,F,j),S=fe.get(j),S.init(F),_.push(S),j.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),T!==j&&T.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),yt=this.localClippingEnabled,ot=Ue.init(this.clippingPlanes,yt),ot===!0&&Ue.setGlobalState(this.clippingPlanes,F),D!==null&&He.render(S.state.shadowsArray,j,F);let G=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let Re=W.material;if(Re)if(Array.isArray(Re))for(let Ie=0;Ie<Re.length;Ie++){let we=Re[Ie];Ba(we,j,F,W),G.add(we)}else Ba(Re,j,F,W),G.add(Re)}),S=_.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(T,F,j=null){let G=this.compile(T,F,j);return new Promise(W=>{function Re(){if(G.forEach(function(Ie){let Ne=Z.get(Ie).currentProgram;(Ne===void 0||Ne.isReady())&&G.delete(Ie)}),G.size===0){W(T);return}setTimeout(Re,10)}gt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let _o=null;function Rs(T){_o&&_o(T)}function Ua(){Dn.stop()}function Fa(){Dn.start()}let Dn=new im;Dn.setAnimationLoop(Rs),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(T){_o=T,De.setAnimationLoop(T),T===null?Dn.stop():Dn.start()},De.addEventListener("sessionstart",Ua),De.addEventListener("sessionend",Fa),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(T,F);let j=De.enabled===!0&&De.isPresenting===!0,G=w!==null&&($===null||j)&&w.begin(A,$);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(F),F=De.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,F,$),S=fe.get(T,_.length),S.init(F),S.state.textureUnits=Q.getTextureUnits(),_.push(S),Qe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Ge.setFromProjectionMatrix(Qe,hn,F.reversedDepth),yt=this.localClippingEnabled,ot=Ue.init(this.clippingPlanes,yt),v=Me.get(T,R.length),v.init(),R.push(v),De.enabled===!0&&De.isPresenting===!0){let Ie=A.xr.getDepthSensingMesh();Ie!==null&&As(Ie,F,-1/0,A.sortObjects)}As(T,F,0,A.sortObjects),v.finish(),D!==null&&D.updateLights(S.state.lightsArray),A.sortObjects===!0&&v.sort(ce,Ae),Pt=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,Pt&&We.addToRenderList(v,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ot===!0&&Ue.beginShadows();let W=S.state.shadowsArray;if(He.render(W,T,F),ot===!0&&Ue.endShadows(),(G&&w.hasRenderPass())===!1){let Ie=v.opaque,we=v.transmissive;if(S.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(we.length>0)for(let Fe=0,Je=Ne.length;Fe<Je;Fe++){let it=Ne[Fe];jt(Ie,we,T,it)}Pt&&We.render(T);for(let Fe=0,Je=Ne.length;Fe<Je;Fe++){let it=Ne[Fe];tn(v,T,it,it.viewport)}}else we.length>0&&jt(Ie,we,T,F),Pt&&We.render(T),tn(v,T,F)}$!==null&&q===0&&(Q.updateMultisampleRenderTarget($),Q.updateRenderTargetMipmap($)),G&&w.end(A),T.isScene===!0&&T.onAfterRender(A,T,F),Te.resetDefaultState(),k=-1,O=null,_.pop(),_.length>0?(S=_[_.length-1],Q.setTextureUnits(S.state.textureUnits),ot===!0&&Ue.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,R.pop(),R.length>0?v=R[R.length-1]:v=null,D!==null&&D.renderEnd()};function As(T,F,j,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Ge)){G&&Zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Qe);let Ie=ne.update(T),we=T.material;we.visible&&v.push(T,Ie,we,j,Zt.z,null,F)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Ge))){let Ie=ne.update(T),we=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Zt.copy(T.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Zt.copy(Ie.boundingSphere.center)),Zt.applyMatrix4(T.matrixWorld).applyMatrix4(Qe)),Array.isArray(we)){let Ne=Ie.groups;for(let Fe=0,Je=Ne.length;Fe<Je;Fe++){let it=Ne[Fe],Be=we[it.materialIndex];Be&&Be.visible&&v.push(T,Ie,Be,j,Zt.z,it,F)}}else we.visible&&v.push(T,Ie,we,j,Zt.z,null,F)}}let Re=T.children;for(let Ie=0,we=Re.length;Ie<we;Ie++)As(Re[Ie],F,j,G)}function tn(T,F,j,G){let{opaque:W,transmissive:Re,transparent:Ie}=T;S.setupLightsView(j),ot===!0&&Ue.setGlobalState(A.clippingPlanes,j),G&&M.viewport(J.copy(G)),W.length>0&&Cs(W,F,j),Re.length>0&&Cs(Re,F,j),Ie.length>0&&Cs(Ie,F,j),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function jt(T,F,j,G){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Be=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Kt(1,1,{generateMipmaps:!0,type:Be?yi:Hi,minFilter:ai,samples:Math.max(4,L.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let Re=S.state.transmissionRenderTarget[G.id],Ie=G.viewport||J;Re.setSize(Ie.z*A.transmissionResolutionScale,Ie.w*A.transmissionResolutionScale);let we=A.getRenderTarget(),Ne=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(Re),A.getClearColor(ie),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),Pt&&We.render(j);let Je=A.toneMapping;A.toneMapping=gn;let it=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),ot===!0&&Ue.setGlobalState(A.clippingPlanes,G),Cs(T,j,G),Q.updateMultisampleRenderTarget(Re),Q.updateRenderTargetMipmap(Re),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let xt=0,Vt=F.length;xt<Vt;xt++){let Lt=F[xt],{object:Et,geometry:fi,material:Ce,group:gi}=Lt;if(Ce.side===Ht&&Et.layers.test(G.layers)){let dt=Ce.side;Ce.side=vi,Ce.needsUpdate=!0,bo(Et,j,G,fi,Ce,gi),Ce.side=dt,Ce.needsUpdate=!0,Be=!0}}Be===!0&&(Q.updateMultisampleRenderTarget(Re),Q.updateRenderTargetMipmap(Re))}A.setRenderTarget(we,Ne,Fe),A.setClearColor(ie,me),it!==void 0&&(G.viewport=it),A.toneMapping=Je}function Cs(T,F,j){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,Re=T.length;W<Re;W++){let Ie=T[W],{object:we,geometry:Ne,group:Fe}=Ie,Je=Ie.material;Je.allowOverride===!0&&G!==null&&(Je=G),we.layers.test(j.layers)&&bo(we,F,j,Ne,Je,Fe)}}function bo(T,F,j,G,W,Re){D!==null&&W.isNodeMaterial&&D.setObject(T,W),T.onBeforeRender(A,F,j,G,W,Re),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(A,F,j,G,T,Re),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=vi,W.needsUpdate=!0,A.renderBufferDirect(j,F,G,W,T,Re),W.side=$i,W.needsUpdate=!0,A.renderBufferDirect(j,F,G,W,T,Re),W.side=Ht):A.renderBufferDirect(j,F,G,W,T,Re),T.onAfterRender(A,F,j,G,W,Re)}function Nn(T,F,j){F.isScene!==!0&&(F=di);let G=Z.get(T),W=S.state.lights,Re=S.state.shadowsArray,Ie=W.state.version,we=be.getParameters(T,W.state,Re,F,j,S.state.lightProbeGridArray),Ne=be.getProgramCacheKey(we),Fe=G.programs;G.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Je=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;G.envMap=de.get(T.envMap||G.environment,Je),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Fe===void 0&&(T.addEventListener("dispose",Ki),Fe=new Map,G.programs=Fe);let it=Fe.get(Ne);if(it!==void 0){if(G.currentProgram===it&&G.lightsStateVersion===Ie)return za(T,we),it}else we.uniforms=be.getUniforms(T),D!==null&&T.isNodeMaterial&&D.build(T,j,we),T.onBeforeCompile(we,A),it=be.acquireProgram(we,Ne),Fe.set(Ne,it),G.uniforms=we.uniforms;let Be=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=Ue.uniform),za(T,we),G.needsLights=Ah(T),G.lightsStateVersion=Ie,G.needsLights&&(Be.ambientLightColor.value=W.state.ambient,Be.lightProbe.value=W.state.probe,Be.sunLights.value=W.state.sun,Be.sunLightShadows.value=W.state.sunShadow,Be.directionalLights.value=W.state.directional,Be.directionalLightShadows.value=W.state.directionalShadow,Be.spotLights.value=W.state.spot,Be.spotLightShadows.value=W.state.spotShadow,Be.rectAreaLights.value=W.state.rectArea,Be.ltc_1.value=W.state.rectAreaLTC1,Be.ltc_2.value=W.state.rectAreaLTC2,Be.pointLights.value=W.state.point,Be.pointLightShadows.value=W.state.pointShadow,Be.hemisphereLights.value=W.state.hemi,Be.sunShadowMatrix.value=W.state.sunShadowMatrix,Be.sunShadowCascade.value=W.state.sunShadowCascade,Be.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Be.spotLightMatrix.value=W.state.spotLightMatrix,Be.spotLightMap.value=W.state.spotLightMap,Be.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=S.state.lightProbeGridArray.length>0,G.currentProgram=it,G.uniformsList=null,it}function Mo(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function za(T,F){let j=Z.get(T);j.outputColorSpace=F.outputColorSpace,j.batching=F.batching,j.batchingColor=F.batchingColor,j.instancing=F.instancing,j.instancingColor=F.instancingColor,j.instancingMorph=F.instancingMorph,j.skinning=F.skinning,j.morphTargets=F.morphTargets,j.morphNormals=F.morphNormals,j.morphColors=F.morphColors,j.morphTargetsCount=F.morphTargetsCount,j.numClippingPlanes=F.numClippingPlanes,j.numIntersection=F.numClipIntersection,j.vertexAlphas=F.vertexAlphas,j.vertexTangents=F.vertexTangents,j.toneMapping=F.toneMapping}function wh(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let j=0,G=T.length;j<G;j++){let W=T[j];if(W.texture!==null&&W.boundingBox.containsPoint(y))return W}return null}function Rh(T,F,j,G,W){F.isScene!==!0&&(F=di),Q.resetTextureUnits();let Re=F.fog,Ie=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,we=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:$e.workingColorSpace,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Fe=de.get(G.envMap||Ie,Ne),Je=G.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,it=!!j.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Be=!!j.morphAttributes.position,xt=!!j.morphAttributes.normal,Vt=!!j.morphAttributes.color,Lt=gn;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=A.toneMapping);let Et=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,fi=Et!==void 0?Et.length:0,Ce=Z.get(G),gi=S.state.lights;if(ot===!0&&(yt===!0||T!==O)){let bt=T===O&&G.id===k;Ue.setState(G,T,bt)}let dt=!1;G.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==gi.state.version||Ce.outputColorSpace!==we||W.isBatchedMesh&&Ce.batching===!1||!W.isBatchedMesh&&Ce.batching===!0||W.isBatchedMesh&&Ce.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ce.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ce.instancing===!1||!W.isInstancedMesh&&Ce.instancing===!0||W.isSkinnedMesh&&Ce.skinning===!1||!W.isSkinnedMesh&&Ce.skinning===!0||W.isInstancedMesh&&Ce.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ce.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ce.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ce.instancingMorph===!1&&W.morphTexture!==null||Ce.envMap!==Fe||G.fog===!0&&Ce.fog!==Re||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==Ue.numPlanes||Ce.numIntersection!==Ue.numIntersection)||Ce.vertexAlphas!==Je||Ce.vertexTangents!==it||Ce.morphTargets!==Be||Ce.morphNormals!==xt||Ce.morphColors!==Vt||Ce.toneMapping!==Lt||Ce.morphTargetsCount!==fi||!!Ce.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(dt=!0):(dt=!0,Ce.__version=G.version);let Bi=Ce.currentProgram;dt===!0&&(Bi=Nn(G,F,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Bi,Ce));let Vi=!1,_n=!1,ns=!1,_t=Bi.getUniforms(),Wt=Ce.uniforms;if(M.useProgram(Bi.program)&&(Vi=!0,_n=!0,ns=!0),G.id!==k&&(k=G.id,_n=!0),Ce.needsLights){let bt=wh(S.state.lightProbeGridArray,W);Ce.lightProbeGrid!==bt&&(Ce.lightProbeGrid=bt,_n=!0)}if(Vi||O!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),_t.setValue(z,"projectionMatrix",T.projectionMatrix),_t.setValue(z,"viewMatrix",T.matrixWorldInverse);let sn=_t.map.cameraPosition;sn!==void 0&&sn.setValue(z,Ct.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&_t.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_t.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,_n=!0,ns=!0)}if(Ce.needsLights&&(gi.state.sunShadowMap.length>0&&_t.setValue(z,"sunShadowMap",gi.state.sunShadowMap,Q),gi.state.directionalShadowMap.length>0&&_t.setValue(z,"directionalShadowMap",gi.state.directionalShadowMap,Q),gi.state.spotShadowMap.length>0&&_t.setValue(z,"spotShadowMap",gi.state.spotShadowMap,Q),gi.state.pointShadowMap.length>0&&_t.setValue(z,"pointShadowMap",gi.state.pointShadowMap,Q)),W.isSkinnedMesh){_t.setOptional(z,W,"bindMatrix"),_t.setOptional(z,W,"bindMatrixInverse");let bt=W.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),_t.setValue(z,"boneTexture",bt.boneTexture,Q))}W.isBatchedMesh&&(_t.setOptional(z,W,"batchingTexture"),_t.setValue(z,"batchingTexture",W._matricesTexture,Q),_t.setOptional(z,W,"batchingIdTexture"),_t.setValue(z,"batchingIdTexture",W._indirectTexture,Q),_t.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&_t.setValue(z,"batchingColorTexture",W._colorsTexture,Q));let nn=j.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&U.update(W,j,Bi),(_n||Ce.receiveShadow!==W.receiveShadow)&&(Ce.receiveShadow=W.receiveShadow,_t.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Wt.envMapIntensity.value=F.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=gb()),_n){if(_t.setValue(z,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&So(Wt,ns),Re&&G.fog===!0&&Pe.refreshFogUniforms(Wt,Re),Pe.refreshMaterialUniforms(Wt,G,K,Y,S.state.transmissionRenderTarget[T.id]),Ce.needsLights&&Ce.lightProbeGrid){let bt=Ce.lightProbeGrid;Wt.probesSH.value=bt.texture,Wt.probesMin.value.copy(bt.boundingBox.min),Wt.probesMax.value.copy(bt.boundingBox.max),Wt.probesResolution.value.copy(bt.resolution)}so.upload(z,Mo(Ce),Wt,Q)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(so.upload(z,Mo(Ce),Wt,Q),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_t.setValue(z,"center",W.center),_t.setValue(z,"modelViewMatrix",W.modelViewMatrix),_t.setValue(z,"normalMatrix",W.normalMatrix),_t.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let bt=G.uniformsGroups;for(let sn=0,Bn=bt.length;sn<Bn;sn++){let Eo=bt[sn];oe.update(Eo,Bi),oe.bind(Eo,Bi)}}return Bi}function So(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ah(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(T,F,j){let G=Z.get(T);G.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Z.get(T.texture).__webglTexture=F,Z.get(T.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:j,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let j=Z.get(T);j.__webglFramebuffer=F,j.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,j=0){$=T,X=F,q=j;let G=null,W=!1,Re=!1;if(T){let we=Z.get(T);if(we.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(z.FRAMEBUFFER,we.__webglFramebuffer),J.copy(T.viewport),_e.copy(T.scissor),pe=T.scissorTest,M.viewport(J),M.scissor(_e),M.setScissorTest(pe),k=-1;return}else if(we.__webglFramebuffer===void 0)Q.setupRenderTarget(T);else if(we.__hasExternalTextures)Q.rebindTextures(T,Z.get(T.texture).__webglTexture,Z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Je=T.depthTexture;if(we.__boundDepthTexture!==Je){if(Je!==null&&Z.has(Je)&&(T.width!==Je.image.width||T.height!==Je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(T)}}let Ne=T.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Re=!0);let Fe=Z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Fe[F])?G=Fe[F][j]:G=Fe[F],W=!0):T.samples>0&&Q.useMultisampledRTT(T)===!1?G=Z.get(T).__webglMultisampledFramebuffer:Array.isArray(Fe)?G=Fe[j]:G=Fe,J.copy(T.viewport),_e.copy(T.scissor),pe=T.scissorTest}else J.copy(xe).multiplyScalar(K).floor(),_e.copy(qe).multiplyScalar(K).floor(),pe=It;if(j!==0&&(G=N),M.bindFramebuffer(z.FRAMEBUFFER,G)&&M.drawBuffers(T,G),M.viewport(J),M.scissor(_e),M.setScissorTest(pe),W){let we=Z.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,we.__webglTexture,j)}else if(Re){let we=F;for(let Ne=0;Ne<T.textures.length;Ne++){let Fe=Z.get(T.textures[Ne]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ne,Fe.__webglTexture,j,we)}}else if(T!==null&&j!==0){let we=Z.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,we.__webglTexture,j)}k=-1};function Is(T){let F=Z.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=L.textureFormatReadable(T.format),F.__typeReadable=L.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,j,G,W,Re,Ie,we=0){if(!(T&&T.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne){M.bindFramebuffer(z.FRAMEBUFFER,Ne);try{let Fe=T.textures[we],Je=Fe.format,it=Fe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);let Be=Is(Fe);if(Be.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&j>=0&&j<=T.height-W&&z.readPixels(F,j,G,W,he.convert(Je),he.convert(it),Re)}finally{let Fe=$!==null?Z.get($).__webglFramebuffer:null;M.bindFramebuffer(z.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(T,F,j,G,W,Re,Ie,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ie!==void 0&&(Ne=Ne[Ie]),Ne)if(F>=0&&F<=T.width-G&&j>=0&&j<=T.height-W){M.bindFramebuffer(z.FRAMEBUFFER,Ne);let Fe=T.textures[we],Je=Fe.format,it=Fe.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+we);let Be=Is(Fe);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,Re.byteLength,z.STREAM_READ),z.readPixels(F,j,G,W,he.convert(Je),he.convert(it),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Vt=$!==null?Z.get($).__webglFramebuffer:null;M.bindFramebuffer(z.FRAMEBUFFER,Vt);let Lt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Cp(z,Lt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Re),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xt),z.deleteSync(Lt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,j=0){let G=Math.pow(2,-j),W=Math.floor(T.image.width*G),Re=Math.floor(T.image.height*G),Ie=F!==null?F.x:0,we=F!==null?F.y:0;Q.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,j,0,0,Ie,we,W,Re),M.unbindTexture()},this.copyTextureToTexture=function(T,F,j=null,G=null,W=0,Re=0){let Ie,we,Ne,Fe,Je,it,Be,xt,Vt,Lt=T.isCompressedTexture?T.mipmaps[Re]:T.image;if(j!==null)Ie=j.max.x-j.min.x,we=j.max.y-j.min.y,Ne=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,Je=j.min.y,it=j.isBox3?j.min.z:0;else{let Wt=Math.pow(2,-W);Ie=Math.floor(Lt.width*Wt),we=Math.floor(Lt.height*Wt),T.isDataArrayTexture?Ne=Lt.depth:T.isData3DTexture?Ne=Math.floor(Lt.depth*Wt):Ne=1,Fe=0,Je=0,it=0}G!==null?(Be=G.x,xt=G.y,Vt=G.z):(Be=0,xt=0,Vt=0);let Et=he.convert(F.format),fi=he.convert(F.type),Ce;F.isData3DTexture?(Q.setTexture3D(F,0),Ce=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),Ce=z.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),Ce=z.TEXTURE_2D),M.activeTexture(z.TEXTURE0),M.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),M.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),M.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let gi=M.getParameter(z.UNPACK_ROW_LENGTH),dt=M.getParameter(z.UNPACK_IMAGE_HEIGHT),Bi=M.getParameter(z.UNPACK_SKIP_PIXELS),Vi=M.getParameter(z.UNPACK_SKIP_ROWS),_n=M.getParameter(z.UNPACK_SKIP_IMAGES);M.pixelStorei(z.UNPACK_ROW_LENGTH,Lt.width),M.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Lt.height),M.pixelStorei(z.UNPACK_SKIP_PIXELS,Fe),M.pixelStorei(z.UNPACK_SKIP_ROWS,Je),M.pixelStorei(z.UNPACK_SKIP_IMAGES,it);let ns=T.isDataArrayTexture||T.isData3DTexture,_t=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Wt=Z.get(T),nn=Z.get(F),bt=Z.get(Wt.__renderTarget),sn=Z.get(nn.__renderTarget);M.bindFramebuffer(z.READ_FRAMEBUFFER,bt.__webglFramebuffer),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Bn=0;Bn<Ne;Bn++)ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Z.get(T).__webglTexture,W,it+Bn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Z.get(F).__webglTexture,Re,Vt+Bn)),z.blitFramebuffer(Fe,Je,Ie,we,Be,xt,Ie,we,z.DEPTH_BUFFER_BIT,z.NEAREST);M.bindFramebuffer(z.READ_FRAMEBUFFER,null),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Z.has(T)){let Wt=Z.get(T),nn=Z.get(F);M.bindFramebuffer(z.READ_FRAMEBUFFER,P),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let bt=0;bt<Ne;bt++)ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,W,it+bt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,W),_t?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Re,Vt+bt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Re),W!==0?z.blitFramebuffer(Fe,Je,Ie,we,Be,xt,Ie,we,z.COLOR_BUFFER_BIT,z.NEAREST):_t?z.copyTexSubImage3D(Ce,Re,Be,xt,Vt+bt,Fe,Je,Ie,we):z.copyTexSubImage2D(Ce,Re,Be,xt,Fe,Je,Ie,we);M.bindFramebuffer(z.READ_FRAMEBUFFER,null),M.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else _t?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Ce,Re,Be,xt,Vt,Ie,we,Ne,Et,fi,Lt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ce,Re,Be,xt,Vt,Ie,we,Ne,Et,Lt.data):z.texSubImage3D(Ce,Re,Be,xt,Vt,Ie,we,Ne,Et,fi,Lt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Re,Be,xt,Ie,we,Et,fi,Lt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Re,Be,xt,Lt.width,Lt.height,Et,Lt.data):z.texSubImage2D(z.TEXTURE_2D,Re,Be,xt,Ie,we,Et,fi,Lt);M.pixelStorei(z.UNPACK_ROW_LENGTH,gi),M.pixelStorei(z.UNPACK_IMAGE_HEIGHT,dt),M.pixelStorei(z.UNPACK_SKIP_PIXELS,Bi),M.pixelStorei(z.UNPACK_SKIP_ROWS,Vi),M.pixelStorei(z.UNPACK_SKIP_IMAGES,_n),Re===0&&F.generateMipmaps&&z.generateMipmap(Ce),M.unbindTexture()},this.initRenderTarget=function(T){Z.get(T).__webglFramebuffer===void 0&&Q.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Q.setTextureCube(T,0):T.isData3DTexture?Q.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Q.setTexture2DArray(T,0):Q.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){X=0,q=0,$=null,M.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var Sa={mouseSensitivity:1,invertY:!1,musicVolume:.65,effectsVolume:.9,voiceVolume:.88,fov:76,quality:"auto",reducedMotion:!1,guides:!0,ghost:!0,musicMuted:!1,crtEnabled:!1},Di=[{label:"2.0x",fov:38,sensScale:.5},{label:"3.5x",fov:22,sensScale:.3},{label:"5.0x",fov:15,sensScale:.2}],ti={wuschelkopf:{id:"wuschelkopf",name:"Wuschelkopf",role:"Tanque Blindado • 3 Armas",accentHex:"#fb923c",accentColor:16486972,badgeText:"BLINDAJE",abilityName:"ARSENAL PESADO",abilityDesc:"-82% AUTO-DAÑO RJ • 200 HP • PESADO",maxHp:200,moveSpeed:10.6,groundAccel:51,groundFriction:6.4,airAccel:21,airSpeedCap:4.2,gravity:26.5,fallGravityMult:1.13,jumpSpeed:10.85,slideBoost:14.2,slideJumpBoost:20,landingDip:.19,stepInterval:.43,stepPitch:.68,rocketSelfDamageMult:.18,canRocketJump:!0,canSlideJump:!1,hasZoom:!1,ammoMult:1,weapons:["rocket","grenade","chaingun"],cooldownMult:1,damageMult:1,recoilMult:.92,luckChance:0},ospen:{id:"ospen",name:"Ospen",role:"Velocidad Extrema • Salto-Deslizamiento",accentHex:"#22d3ee",accentColor:2282478,badgeText:"VELOCIDAD",abilityName:"IMPULSO CINÉTICO",abilityDesc:"SALTO-DESLIZAMIENTO EXCLUSIVO • SIN RJ",maxHp:95,moveSpeed:14.4,groundAccel:88,groundFriction:9.2,airAccel:44,airSpeedCap:7.4,gravity:23,fallGravityMult:1.1,jumpSpeed:9.8,slideBoost:19.8,slideJumpBoost:21.5,landingDip:.05,stepInterval:.24,stepPitch:1.32,rocketSelfDamageMult:.95,canRocketJump:!1,canSlideJump:!0,hasZoom:!1,ammoMult:1,weapons:["shotgun","rocket","blaster"],cooldownMult:.9,damageMult:1,recoilMult:.95,luckChance:0},crisnow:{id:"crisnow",name:"Crisnow",role:"Francotirador • Zoom 3 Distancias",accentHex:"#38bdf8",accentColor:3718648,badgeText:"+45% DAÑO",abilityName:"MIRA DE PRECISIÓN",abilityDesc:"ZOOM 3 DIST. (CLIC DER / Z + RUEDA) • +45% CRIT",maxHp:100,moveSpeed:12.2,groundAccel:62,groundFriction:7.8,airAccel:27,airSpeedCap:5.4,gravity:24,fallGravityMult:1,jumpSpeed:9.9,slideBoost:16.2,slideJumpBoost:22.5,landingDip:.13,stepInterval:.33,stepPitch:1.04,rocketSelfDamageMult:2.65,canRocketJump:!0,canSlideJump:!1,hasZoom:!0,ammoMult:1,weapons:["blaster","rocket","railgun"],cooldownMult:.9,damageMult:1.45,recoilMult:.18,luckChance:0},nocode:{id:"nocode",name:"NoCode",role:"Fortuna Caótica • 0 Daño RJ",accentHex:"#c084fc",accentColor:12616956,badgeText:"FORTUNA",abilityName:"FORTUNA CAÓTICA",abilityDesc:"0 AUTO-DAÑO RJ • PAQUETES EXTRA",maxHp:100,moveSpeed:12.5,groundAccel:64,groundFriction:7.8,airAccel:28,airSpeedCap:5.6,gravity:24,fallGravityMult:1,jumpSpeed:9.9,slideBoost:16.4,slideJumpBoost:22.5,landingDip:.13,stepInterval:.31,stepPitch:1.08,rocketSelfDamageMult:0,canRocketJump:!0,canSlideJump:!1,hasZoom:!1,ammoMult:.58,weapons:["blaster","rocket","railgun"],cooldownMult:.88,damageMult:1.05,recoilMult:.85,luckChance:.3}},Oi={blaster:{id:"blaster",name:"Bláster de Pulso",shortName:"Bláster",ammoLabel:"CÉLULA PULSO",colorHex:"#ffe033",cooldown:.125,damage:26,color:16769075,magSize:12,maxReserve:1/0,reloadDuration:1.15},shotgun:{id:"shotgun",name:"Escopeta Táctica",shortName:"Escopeta",ammoLabel:"CARTUCHOS x7",colorHex:"#22d3ee",cooldown:.66,damage:18,color:2282478,magSize:6,maxReserve:1/0,reloadDuration:1.38},rocket:{id:"rocket",name:"Lanzacohetes",shortName:"Cohetes",ammoLabel:"COHETES",colorHex:"#ff6b22",cooldown:1.28,damage:96,color:16739106,magSize:4,maxReserve:16,reloadDuration:1.5},railgun:{id:"railgun",name:"Cañón de Riel",shortName:"Riel",ammoLabel:"CONDENSADOR",colorHex:"#38bdf8",cooldown:1.48,damage:145,color:3718648,magSize:5,maxReserve:15,reloadDuration:1.55},grenade:{id:"grenade",name:"Lanzagranadas",shortName:"Granadas",ammoLabel:"TAMBOR 40MM",colorHex:"#f59e0b",cooldown:.82,damage:120,color:16096779,magSize:6,maxReserve:18,reloadDuration:1.6},chaingun:{id:"chaingun",name:"Ametralladora",shortName:"Rotativa",ammoLabel:"ROTATIVA 6x",colorHex:"#fb923c",cooldown:.072,damage:21,color:16486972,magSize:60,maxReserve:180,reloadDuration:1.85}},bE=Object.values(Oi);var cm={foundry:0,spire:3,void:6,reactor:9,citadel:12},Ni={foundry:{id:"foundry",index:1,name:"Fundición Industrial",kicker:"ZONA 1 DE 5",skyZenith:"#19202c",skyHorizon:"#ed7635",skyGround:"#47170c",skyTint:"#ffdacc",skyAzimuthOffset:0,fogColor:"#764030",fogDensity:.0176,hemiSky:11786495,hemiGround:8204832,hemiIntensity:1.13,dirColor:16760710,dirIntensity:2.9,rimColor:8309759,rimIntensity:.75,accentHex:"#ff7833",portalColor:2282478,tag:"INICIAL • PORTAL 1",description:"Fosos de magma, muros destructibles y saltos con cohete."},spire:{id:"spire",index:2,name:"Aguja Cibernética",kicker:"ZONA 2 DE 5",skyZenith:"#090f21",skyHorizon:"#97d1ec",skyGround:"#102333",skyTint:"#708599",skyAzimuthOffset:1.25,fogColor:"#344f62",fogDensity:.0182,hemiSky:11920895,hemiGround:3157048,hemiIntensity:1.26,dirColor:13820671,dirIntensity:2.45,rimColor:3792126,rimIntensity:1.05,accentHex:"#22d3ee",portalColor:12616956,tag:"TÉCNICO • PORTAL 4",description:"Túneles láser de deslizamiento, prensas móviles y cañón de riel."},void:{id:"void",index:3,name:"Arena del Vacío",kicker:"ZONA 3 DE 5",skyZenith:"#130d22",skyHorizon:"#d588c1",skyGround:"#220e25",skyTint:"#957095",skyAzimuthOffset:2.5,fogColor:"#48304d",fogDensity:.0166,hemiSky:14735359,hemiGround:4334648,hemiIntensity:1.24,dirColor:16761212,dirIntensity:2.1,rimColor:10514687,rimIntensity:1.38,accentHex:"#f59e0b",portalColor:1096065,tag:"PRECISIÓN • PORTAL 7",description:"Monolitos flotantes rápidos, acechadores y puentes de energía."},reactor:{id:"reactor",index:4,name:"Reactor de Plasma",kicker:"ZONA 4 DE 5",skyZenith:"#0b191d",skyHorizon:"#94f9cd",skyGround:"#0c221d",skyTint:"#739c8b",skyAzimuthOffset:3.85,fogColor:"#234940",fogDensity:.0181,hemiSky:13303794,hemiGround:2112815,hemiIntensity:1.24,dirColor:13626069,dirIntensity:2.35,rimColor:2555844,rimIntensity:1.22,accentHex:"#10b981",portalColor:16007006,tag:"INTENSIVO • PORTAL 10",description:"Compuertas de plasma cronometradas y bestias pesadas blindadas."},citadel:{id:"citadel",index:5,name:"Ciudadela Hiperveloz",kicker:"ZONA 5 DE 5",skyZenith:"#190912",skyHorizon:"#ff855b",skyGround:"#250815",skyTint:"#ff9884",skyAzimuthOffset:5.1,fogColor:"#6a2733",fogDensity:.0174,hemiSky:11255288,hemiGround:5710641,hemiIntensity:1.06,dirColor:16758157,dirIntensity:2.6,rimColor:16722258,rimIntensity:1.36,accentHex:"#f43f5e",portalColor:16498468,tag:"ÉLITE • PORTAL 13",description:"Circuito hiperveloz final hasta el Núcleo Dimensional."}};var Ea=[[0,0],[20,0],[41,3],[54,3],[65,7],[75,7],[91,3],[115,3],[127,1],[143,-4],[155,-4],[163,-7],[168,-7],[177,-10],[188,-10],[198,-6],[226,-6],[242,-2],[270,3],[301,3],[312,4],[326,7],[334,10],[355,10],[366,6],[380,6],[402,2],[417,-2],[435,-4],[449,-8],[463,-8],[493,-5],[508,0],[526,0],[542,4],[557,7],[574,7],[590,3],[604,-1],[612,-1],[631,-5],[650,-5]];function ki(s){let e=Math.max(0,-s);for(let t=1;t<Ea.length;t++){let[i,n]=Ea[t];if(e>i)continue;let[r,o]=Ea[t-1],a=(e-r)/(i-r);return o+(n-o)*a*a*(3-2*a)}return Ea[Ea.length-1][1]}var bs=[],Ta=[],ju=[],Nt=[],es="foundry";function In(s,e,t,i,n,r,o={}){let a={x:ki(-s)+r,z:-s,y:e+i/2,w:t,d:n,h:i,zone:es,kind:"solid",...o};return bs.push(a),a}function ht(s,e,t,i,n=0,r={}){let o=r.h??1.25;return In((s+e)/2,t-o,i,o,e-s,n,{detail:"deck",trimColor:parseInt(Ni[es].accentHex.slice(1),16),...r})}function ao(s,e,t,i,n,r,o,a,c="x",l=0){ht(e,t,i,n,l,{id:s,kind:"moving",moveAxis:c,moveAmp:r,moveSpeed:o,movePhase:a})}function Zi(s,e,t,i=1.45){In(s,e,i,i,i,t,{detail:"crate"})}function Nc(s,e,t,i=4.6){for(let n of[-1,1])In(s,e,.78,i,1.05,n*(t/2+.39),{detail:"post"});In(s,e+i,t+1.56,.62,1.05,0,{detail:"beam"})}function Ku(s,e,t,i,n){Nc(e,t,i),In(e,t,i,4.6,.96,0,{id:s,kind:"destructible",hp:n})}function Ms(s,e,t,i,n,r,o={}){Nc(e,t,i),In(e,t+n,i,r,.36,0,{id:s,kind:"laser",trimColor:16717628,...o})}function hm(s,e,t,i,n){Nc(e,t,i*2+3.3,4.8),In(e,t+.04,3.1,3.7,1.7,0,{id:s,kind:"crusher",moveAxis:"x",moveAmp:i,moveSpeed:n,movePhase:0,trimColor:16729884})}function wi(s,e,t,i=!1){let n=Nt.length;Nt.push({checkpointIndex:n,x:ki(-s),y:e,z:-s,targetZone:es,hint:t,isVictory:i})}function ir(s,e,t,i,n){Ta.push({x:ki(-s),y:e+.02,z:-s,radius:1.7,boostY:n,targetX:ki(-t),targetY:i,targetZ:-t,zone:es})}function Bc(s,e,t,i,n,r){ju.push({id:s,triggerId:e,x:ki(-t)+n,y:i,z:-t,zone:es,radius:1.12,label:r})}function Ju(s,e,t,i,n){ht(t,i,n,6,0,{id:s,triggerId:e,kind:"bridge",h:.42,trimColor:3731199})}wi(2,0,"Corre y salta desde la franja amarilla. Dispara al muro agrietado.");ht(-3,14,0,12);for(let s of[-1,1])In(5.5,0,.5,.78,16,s*5.75,{detail:"rail"});ht(16.1,23.8,.25,7.8,-1.2);ao("mov_foundry_1",26.4,33.7,.6,7.1,1.3,1.25,.4,"x",.8);ht(36,54.9,1,12);Ku("wall_foundry_1",40.6,1,10.4,45);Zi(45,1,4.65);wi(48,1,"Pisa el propulsor azul para cruzar la colada.");ir(52.6,1,66.5,4.2,15.4);ht(60,74,4.2,13);ht(74,83.5,4.2,11.5);ht(83.5,91,4.2,11.5);Zi(78.5,4.2,-4.1);Zi(88.6,4.2,4.1,1.3);wi(76.5,4.2,"Pasa cuando el láser se apague. Dispara al núcleo rojo para desplegar el puente.");Ms("laser_foundry_pulse",81.7,4.2,9.4,.03,3.8,{pulsePeriod:3.5,pulseDuty:.41,pulsePhase:0});Ju("bridge_foundry_1","foundry_bridge",91,103,4.2);Bc("sw_foundry_1","foundry_bridge",98,8.45,0,"Puente de Fundición");ht(103,116,4.2,13);Zi(106.5,4.2,-4.8);es="spire";wi(112,4.2,"Mantén deslizar para pasar por debajo de los dos haces.");ht(116,130,4.2,12);ht(130,141,4.2,12);Ms("laser_slide_1",123.4,4.2,10.15,1.22,3.35);Ms("laser_slide_2",135.5,4.2,10.15,1.22,3.35);ht(144.6,155.7,4.5,12);Zi(147,4.5,4.5);wi(148,4.5,"Sube por los dos propulsores y rodea la prensa móvil.");ir(153,4.5,160.8,9.8,18.4);ht(157.4,169.7,9.8,12.3);hm("crusher_spire_1",164,9.8,3.5,1.7);ir(167.6,9.8,177.8,15.2,18.5);ht(172.5,183.4,15.2,12);ht(186.3,196,15.2,12);ht(196,208,15.2,12);wi(188.5,15.2,"Esquiva el haz móvil. Dispara a los dos blancos de las torres laterales.");Zi(190,15.2,-4.2);Ms("laser_spire_sweep",194,15.2,10,1.52,.42,{moveAxis:"y",moveAmp:1.32,moveSpeed:2.15});for(let s of[-1,1]){let e=s<0?"1":"2";In(205,5.2,4.5,16.6,4,s*10,{detail:"pylon"}),Bc("sw_spire_"+e,"spire_gate_"+e,202.65,19.4,s*10,s<0?"Cierre izquierdo":"Cierre derecho")}Nc(204,15.2,10.4);for(let s of[1,2])In(204,15.2,5.2,4.6,.46,s===1?-2.6:2.6,{kind:"laser",id:"laser_gate_"+s,triggerId:"spire_gate_"+s,trimColor:16722237});ht(211.5,229.1,15.2,13);es="void";wi(220,15.2,"Sincroniza los saltos con las plataformas móviles o usa la cornisa izquierda.");ht(233.2,244.6,15.2,11.5);ao("mov_void_1",248,256,15.8,7.1,2.75,1.55,.5);ao("mov_void_2",259.6,267.7,16.45,7,2.8,1.5,Math.PI);ht(245.9,252.8,15.52,4.4,-8.7);ht(255.8,262.7,16.1,4.2,-9.55);ht(265.7,271.4,16.82,4.4,-8.85);ht(271.6,284.5,17.25,13);wi(277,17.25,"Activa el puente y rompe el blindaje de obsidiana.");Ju("bridge_void_1","void_bridge",284.5,300.5,17.25);Bc("sw_void_1","void_bridge",295.5,21.4,0,"Puente del Vacío");ht(300.5,315.3,17.25,12);Ku("wall_void_1",306,17.25,10.4,75);ht(318.3,327,18,10.8);wi(321,18,"Salta desde el propulsor y esquiva el fuego del ejecutor.");ir(324.8,18,335,23.3,18.5);ht(330.4,339.8,23.3,9.4);ht(343,358.5,24.5,14);es="reactor";wi(349,24.5,"Cruza las compuertas por turnos. Espera en el tramo central.");ht(362.2,382.7,24.5,12.3);Zi(365.6,24.5,4.5);for(let s of[1,2])Ms("laser_react_"+s,s===1?369:378,24.5,10.6,.02,4.3,{pulsePeriod:2.8,pulseDuty:.48,pulsePhase:s===1?0:1.4});ht(386.4,394.7,24.8,7.6,-1.9);ht(398.3,407.2,25.4,7.5,1.55);ao("mov_react_1",410.7,420.4,25.85,8.55,.83,1.9,.3,"y",1.25);ht(424,438,26.2,12.8);Zi(427,26.2,-4.9);wi(429,26.2,"Usa el propulsor. Aterriza antes de la prensa y pasa por un lateral.");ir(435.6,26.2,449.1,30.8,18.2);ht(445.2,462,30.8,13.6);hm("crusher_react_1",453.7,30.8,3.85,2.1);wi(458,30.8,"Abre el conducto de plasma con un disparo al núcleo rojo.");Ju("bridge_react_1","reactor_bridge",462,480,30.8);Bc("sw_reactor_1","reactor_bridge",473,35,0,"Conducto de plasma");ht(480,496.8,30.8,13.6);es="citadel";wi(488,30.8,"Deslízate bajo el primer láser. Salta sobre el siguiente.");ht(501,528.2,30.8,12);Zi(505,30.8,-4.3);Ms("laser_cit_slide1",510,30.8,10.2,1.23,3.34);Ms("laser_cit_jump",516.9,30.8,10.2,.13,.71);ao("mov_cit_1",530.8,539.3,31.25,8.8,2.75,1.96,0);ao("mov_cit_2",543,552.9,32,7.8,3.1,1.84,Math.PI);ht(557,575.5,33,13.1);wi(561,33,"Abre la compuerta blindada y busca cobertura frente a las torretas.");Ku("wall_citadel_1",568,33,11.4,90);Zi(563.8,33,-4.8);Zi(570.3,33,2.1);ht(579.6,592,33.4,11.5);wi(584,33.4,"Encadena los dos propulsores. Cruza el último haz para alcanzar el núcleo.");ir(589.6,33.4,604.7,38.2,19.2);ht(600.5,613.9,38.2,11.2);Ms("laser_cit_final_sweep",608,38.2,9.6,1.54,.48,{moveAxis:"y",moveAmp:1.3,moveSpeed:2.45});ir(611.8,38.2,629,41.2,18.8);ht(624,660,41.2,18);for(let s of[-1,1])Zi(632.4,41.2,s*5.2,2.35),Zi(643.5,41.2,s*6.4,1.7);wi(653,41.2,"Núcleo dimensional alcanzado.",!0);var xb=[{id:"en_f_turret",type:"turret",x:3.8,y:4.2,z:-70,patrolRadius:0,zone:"foundry"},{id:"en_f_turret2",type:"turret",x:-4.25,y:1,z:-44.3,patrolRadius:0,zone:"foundry"},{id:"en_f_beast",type:"beast",x:0,y:4.2,z:-85,patrolRadius:3.6,zone:"foundry"},{id:"en_s_enforcer",type:"enforcer",x:0,y:20.4,z:-170.8,patrolRadius:4.4,zone:"spire"},{id:"en_s_turret",type:"turret_rapid",x:-3.5,y:15.2,z:-199,patrolRadius:0,zone:"spire"},{id:"en_s_turret2",type:"turret",x:3.5,y:15.2,z:-199,patrolRadius:0,zone:"spire"},{id:"en_v_enforcer",type:"enforcer",x:0,y:21.7,z:-260,patrolRadius:5.2,zone:"void"},{id:"en_v_turret_laser",type:"turret_laser",x:4,y:17.25,z:-281,patrolRadius:0,zone:"void"},{id:"en_v_stalker",type:"beast_stalker",x:0,y:17.25,z:-311,patrolRadius:4,zone:"void"},{id:"en_v_enforcer2",type:"enforcer",x:0,y:30.1,z:-346,patrolRadius:4.6,zone:"void"},{id:"en_r_turret_rapid",type:"turret_rapid",x:-3.8,y:26.2,z:-433,patrolRadius:0,zone:"reactor"},{id:"en_r_enforcer1",type:"enforcer",x:0,y:31.2,z:-406,patrolRadius:5,zone:"reactor"},{id:"en_r_beast_heavy",type:"beast_heavy",x:-3.5,y:30.8,z:-459,patrolRadius:1.6,zone:"reactor"},{id:"en_r_turret_laser",type:"turret_laser",x:4.2,y:30.8,z:-486,patrolRadius:0,zone:"reactor"},{id:"en_c_enforcer1",type:"enforcer",x:0,y:37.6,z:-543,patrolRadius:5.5,zone:"citadel"},{id:"en_c_stalker",type:"beast_stalker",x:2.8,y:33,z:-565.5,patrolRadius:1.1,zone:"citadel"},{id:"en_c_turret_rapid",type:"turret_rapid",x:-4.2,y:33,z:-571,patrolRadius:0,zone:"citadel"},{id:"en_c_turret_laser",type:"turret_laser",x:4.2,y:33,z:-571,patrolRadius:0,zone:"citadel"},{id:"en_c_enforcer2",type:"enforcer",x:0,y:44.2,z:-647,patrolRadius:5.4,zone:"citadel"},{id:"en_c_beast_heavy",type:"beast_heavy",x:1.7,y:41.2,z:-642.2,patrolRadius:2.4,zone:"citadel"}],um=xb.map(s=>({...s,x:Number((s.x+ki(s.z)).toFixed(2))})),vb=[{id:"pk_f_ammo_1",kind:"ammo",x:2.6,y:0,z:-10.5,zone:"foundry",fortuneOnly:!0},{id:"pk_f_hp_1",kind:"health",x:-2.6,y:1,z:-37.6,zone:"foundry",fortuneOnly:!0},{id:"pk_f_ammo_2",kind:"ammo",x:2.8,y:1,z:-48.5,zone:"foundry"},{id:"pk_f_hp_2",kind:"health",x:-3.2,y:4.2,z:-66,zone:"foundry"},{id:"pk_f_ammo_3",kind:"ammo",x:2.4,y:4.2,z:-83,zone:"foundry",fortuneOnly:!0},{id:"pk_f_hp_3",kind:"health",x:0,y:4.2,z:-106.5,zone:"foundry",fortuneOnly:!0},{id:"pk_s_ammo_1",kind:"ammo",x:-2.8,y:4.2,z:-120.5,zone:"spire",fortuneOnly:!0},{id:"pk_s_hp_1",kind:"health",x:2.3,y:4.5,z:-149,zone:"spire"},{id:"pk_s_ammo_2",kind:"ammo",x:-2.8,y:9.8,z:-162,zone:"spire",fortuneOnly:!0},{id:"pk_s_hp_2",kind:"health",x:3,y:15.2,z:-176.5,zone:"spire",fortuneOnly:!0},{id:"pk_s_ammo_3",kind:"ammo",x:-2.6,y:15.2,z:-191,zone:"spire"},{id:"pk_s_hp_3",kind:"health",x:2.8,y:15.2,z:-217,zone:"spire",fortuneOnly:!0},{id:"pk_v_ammo_1",kind:"ammo",x:-2.8,y:15.2,z:-239,zone:"void",fortuneOnly:!0},{id:"pk_v_hp_1",kind:"health",x:-9.55,y:16.1,z:-259,zone:"void"},{id:"pk_v_ammo_2",kind:"ammo",x:1.65,y:17.25,z:-281.5,zone:"void",fortuneOnly:!0},{id:"pk_v_hp_2",kind:"health",x:-3,y:17.25,z:-303,zone:"void",fortuneOnly:!0},{id:"pk_v_ammo_3",kind:"ammo",x:2.5,y:18,z:-322,zone:"void"},{id:"pk_v_hp_3",kind:"health",x:-3.4,y:24.5,z:-348.5,zone:"void",fortuneOnly:!0},{id:"pk_r_ammo_1",kind:"ammo",x:-2.8,y:24.5,z:-366.5,zone:"reactor",fortuneOnly:!0},{id:"pk_r_hp_1",kind:"health",x:3,y:26.2,z:-429.5,zone:"reactor"},{id:"pk_r_ammo_2",kind:"ammo",x:-3,y:26.2,z:-432.5,zone:"reactor",fortuneOnly:!0},{id:"pk_r_hp_2",kind:"health",x:3.2,y:30.8,z:-451,zone:"reactor",fortuneOnly:!0},{id:"pk_r_ammo_3",kind:"ammo",x:-3.2,y:30.8,z:-485,zone:"reactor"},{id:"pk_r_hp_3",kind:"health",x:3,y:30.8,z:-489,zone:"reactor",fortuneOnly:!0},{id:"pk_c_ammo_1",kind:"ammo",x:2.8,y:30.8,z:-506,zone:"citadel",fortuneOnly:!0},{id:"pk_c_hp_1",kind:"health",x:-3.4,y:33,z:-562,zone:"citadel"},{id:"pk_c_ammo_2",kind:"ammo",x:3.4,y:33,z:-562,zone:"citadel",fortuneOnly:!0},{id:"pk_c_hp_2",kind:"health",x:-2.8,y:33.4,z:-585.5,zone:"citadel",fortuneOnly:!0},{id:"pk_c_ammo_3",kind:"ammo",x:2.8,y:38.2,z:-606,zone:"citadel"},{id:"pk_c_hp_3",kind:"health",x:-2.3,y:41.2,z:-630.5,zone:"citadel"}],dm=vb.map(s=>({...s,x:Number((s.x+ki(s.z)).toFixed(2))}));var Uc=class{markers=[];targets=[];walls=new Map;location=new C;shown=!0;hint=document.getElementById("hint-bar");constructor(e){this.targets=e.switches;for(let t of e.colliders)t.kind==="destructible"&&this.walls.set(t.id,t);for(let t=0;t<2;t++){let i=document.createElement("div");i.className="aim-guide",i.hidden=!0,i.setAttribute("aria-hidden","true"),document.getElementById("hud").append(i),this.markers.push(i)}}put(e,t,i){let n=this.markers[i],r=this.location.copy(e.mesh.position).applyMatrix4(t.matrixWorldInverse),o=Math.max(.05,-r.z),a=e.def.radius*.63*t.projectionMatrix.elements[5]/o,c=r.z>=-.1,l=r.x<0?-1:1;r.applyMatrix4(t.projectionMatrix);let h=c||Math.abs(r.x)>.88||Math.abs(r.y)>.82,d=c?l*.86:qt.clamp(r.x,-.86,.86),u=c?0:h?qt.clamp(r.y,-.5,.5):Math.min(.59,r.y+a+.066),f=h?c||Math.abs(r.x)>.88?l<0?"◀":"▶":r.y>0?"▲":"▼":"▼";n.textContent!==f&&(n.textContent=f),n.classList.toggle("edge",h),n.style.left=(50+50*d).toFixed(2)+"%",n.style.top=(50-50*u).toFixed(2)+"%",n.hidden=!1}update(e,t,i,n,r,o,a){if(!n){if(this.shown)for(let d of this.markers)d.hidden=!0;this.shown=!1;return}this.shown=!0;let c=0;for(let d of this.targets){if(d.activated)continue;let u=-d.def.z-i;if(!(u>22||u<-2.3)&&(r||(c||e.updateMatrixWorld(),this.put(d,e,c)),++c===this.markers.length))break}for(let d=r?0:c;d<this.markers.length;d++)this.markers[d].hidden=!0;let l=Nt[t].hint,h=i;t===0?h<17?l=a?"Corre y pulsa A al llegar a las flechas amarillas.":o?"Corre y pulsa SALTAR al llegar a las flechas.":"Corre y pulsa Espacio al llegar a las flechas amarillas.":this.walls.get("wall_foundry_1")?.active?l="Dispara a la diana del muro. Sigue saltando entre plataformas.":l="Cruza el aro para recuperar salud y fijar tu reaparición.":t===2?l=h<82?"Rojo detiene el paso. Cruza en verde antes del aviso ámbar.":c?"Dispara al núcleo rojo para desplegar el puente.":"Puente activo. Cruza hacia la Aguja.":t===3?l=h<136.3?a?"Mantén B bajo los dos haces.":o?"Mantén DESLIZAR bajo los dos haces.":"Mantén C o Mayús bajo los dos haces.":"Suelta el deslizamiento y salta desde la franja amarilla.":t===4&&h>168?l="Al aterrizar, salta hasta la plataforma de las dos torres.":t===5?l=h<194.4?"Deslízate bajo el haz cuando suba.":c===2?"Dispara a los dos núcleos rojos de las torres laterales.":c===1?"Un cierre abierto. Dispara al núcleo del lado opuesto.":"Compuerta abierta. Salta al otro lado.":t===7?l=c?"Dispara al núcleo para desplegar el puente.":this.walls.get("wall_void_1")?.active?"Puente activo. Destruye el muro del otro lado.":"Salta desde el extremo hacia el propulsor.":t===9&&h>379?l="Apunta al centro de las plataformas. El último montacargas cambia de altura.":t===11&&!c&&h>462?l="Conducto activo. Evita el láser de la torreta antes de cruzar el portal.":t===12&&h>519.9?l="Busca el centro de las dos plataformas móviles.":t===13&&!this.walls.get("wall_citadel_1")?.active?l="Usa las cajas como cobertura y salta hacia el último portal de control.":t===14&&(h>621?l="Alcanza el portal dorado. Usa las cajas para esquivar al guardián.":h>592&&(l="Espera a que suba el haz y deslízate hacia el segundo propulsor.")),this.hint.textContent!==l&&(this.hint.textContent=l)}};var fm=new WeakSet;function $u(){return globalThis.pillowfort}function pm(s,e){return fm.has(s)?Promise.reject(new Error("Host storage timed out")):new Promise((t,i)=>{let n=!1,r=setTimeout(()=>{n||(n=!0,fm.add(s),console.warn("[web-kit] host storage timed out; falling back to localStorage for this session."),i(new Error("Host storage timed out")))},2e3);Promise.resolve().then(e).then(o=>{clearTimeout(r),n||(n=!0,t(o))},o=>{clearTimeout(r),n||(n=!0,i(o))})})}function yb(s,e){try{let t=globalThis.localStorage?.getItem(s);return t==null?e:JSON.parse(t)}catch{return e}}function _b(s,e){try{if(e===void 0){globalThis.localStorage?.removeItem(s);return}let t=JSON.stringify(e);t!==void 0&&globalThis.localStorage?.setItem(s,t)}catch{}}async function nr(s,e){let t=$u()?.storage;if(t?.get)try{let i=await pm(t,()=>t.get(s,e));return i??e}catch{}return yb(s,e)}async function sr(s,e){let t=$u()?.storage;if(t?.set)try{return await pm(t,()=>t.set(s,e))}catch{}return _b(s,e),e}function Qu(s){try{let e=$u()?.gamepad;return e?.setControls?(e.setControls(s),!0):!1}catch{return!1}}var rr={campaign:{label:"Campaña",hint:"Desde la zona elegida hasta el núcleo de la Ciudadela."},trial:{label:"Contrarreloj",hint:"Una zona con enemigos. Supera al fantasma de tu mejor carrera."},practice:{label:"Práctica",hint:"Sin enemigos. Elige el tramo que quieras ensayar desde la pausa."}},mm="rustfall_v2_times",gm="rustfall_v2_ghost_",td=15,id=td,xm=600,Fc=4*td*xm,ed=s=>Math.min(32767,Math.max(-32768,Math.round(s))),zc=class{data=new Int16Array(Fc);length=0;add(e,t,i,n,r,o){if(this.length>=Fc)return;let a=this.length;this.data[a]=ed(e*40),this.data[a+1]=ed(t*40),this.data[a+2]=ed(i*40),this.data[a+3]=Math.round(n*16384/(2*Math.PI))&16383|(r?16384:0)|(o?32768:0),this.length+=4}serialize(){let e=new Uint8Array(this.data.buffer,0,this.length*2),t="";for(let i=0;i<e.length;i+=8192)t+=String.fromCharCode(...e.subarray(i,i+8192));return btoa(t)}static decode(e){if(!e||typeof e!="string"||e.length>Fc*3)return null;try{let t=atob(e);if(t.length<16||t.length%8!==0||t.length>Fc*2)return null;let i=new Uint8Array(t.length);for(let n=0;n<t.length;n++)i[n]=t.charCodeAt(n);return new Int16Array(i.buffer)}catch{return null}}},Hc=class{board={};trace=new zc;currentKey="";splits=[];prior=null;start=0;finish=15;mode="campaign";zone="foundry";runner="wuschelkopf";started=!1;valid=!0;restarts=0;async load(){let e=await nr(mm,{}).catch(()=>({}));if(e&&typeof e=="object"&&!Array.isArray(e))for(let[t,i]of Object.entries(e))/^(campaign|trial)_(foundry|spire|void|reactor|citadel)_(wuschelkopf|ospen|crisnow|nocode)$/.test(t)&&Number.isFinite(i?.time)&&i.time>0&&Array.isArray(i.splits)&&i.splits.length<=15&&i.splits.every(Number.isFinite)&&(this.board[t]=i)}best(e,t,i){return this.board[[e,t,i].join("_")]?.time??0}begin(e,t,i){this.zone=t,this.runner=i,this.mode=e,this.currentKey=[e,t,i].join("_"),this.start=cm[t],this.finish=e==="campaign"?15:this.start+3,this.trace.length=0,this.prior=this.board[this.currentKey]??null,this.splits=[],this.restarts=0,this.started=!1,this.valid=!0}async loadGhost(){if(this.mode!=="trial"||!this.prior)return null;let e=this.currentKey,t=await nr(gm+e,null).catch(()=>null);return!t||this.currentKey!==e||t.time!==this.prior?.time?null:zc.decode(t.frames)}sample(e,t,i){this.mode==="trial"&&this.valid&&e*td+1e-5>=this.trace.length/4&&this.trace.add(t.x,t.y,t.z,i,t.grounded,t.sliding)}mark(e,t){let i=e-this.start-1;if(i<0||i>=15)return null;i!==this.splits.length&&(this.valid=!1),this.splits[i]=t;let n=this.prior?.splits[i];return n&&this.valid?t-n:null}complete(e,t,i){let n=this.prior?.time??0,r=this.valid&&this.started&&e>0&&this.splits.length===this.finish-this.start&&this.mode!=="practice",o=r&&(!n||e<n-.001);return o&&(this.board[this.currentKey]={time:e,splits:[...this.splits]},sr(mm,this.board).catch(()=>{}),this.mode==="trial"&&e<xm&&sr(gm+this.currentKey,{time:e,frames:this.trace.serialize()}).catch(()=>{})),{mode:this.mode,zone:this.zone,runner:this.runner,elapsed:e,kills:t,deaths:i,restarts:this.restarts,previous:n,improved:o,valid:r}}};function lo(s,e=!1){let t=e?2:1,i=Math.floor(Math.max(0,s)*10**t+1e-6),n=Math.floor(i/(60*10**t)),r=Math.floor(i/10**t)%60,o=i%10**t;return String(n).padStart(2,"0")+":"+String(r).padStart(2,"0")+"."+String(o).padStart(t,"0")}function Pn(s){return window.rustfallResource?.(s)??s}function nd(s,e){if(e===wu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===to||e===ya){let t=s.getIndex();if(t===null){let r=[],o=s.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===to)for(let r=1;r<=i;r++)n.push(t.getX(0)),n.push(t.getX(r)),n.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(t.getX(r)),n.push(t.getX(r+1)),n.push(t.getX(r+2))):(n.push(t.getX(r+2)),n.push(t.getX(r+1)),n.push(t.getX(r)));return n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(n),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function vm(s){let e=new Map,t=new Map,i=s.clone();return ym(s,i,function(n,r){e.set(r,n),t.set(n,r)}),i.traverse(function(n){if(!n.isSkinnedMesh)return;let r=n,o=e.get(n),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ym(s,e,t){t(s,e);for(let i=0;i<s.children.length;i++)ym(s.children[i],e.children[i],t)}var ho=class extends wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new ad(t)}),this.register(function(t){return new Oc(t,lt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Oc(t,lt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sd(t)})}load(e,t,i,n){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Jn.extractUrlBase(e);o=Jn.resolveURL(l,this.path)}else o=Jn.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){n?n(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Yr(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,n){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Em){try{o[lt.KHR_BINARY_GLTF]=new Ed(e)}catch(d){n&&n(d);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Pd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let d=this.pluginCallbacks[h](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let d=r.extensionsUsed[h],u=r.extensionsRequired||[];switch(d){case lt.KHR_MATERIALS_UNLIT:o[d]=new ld;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[d]=new Td(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[d]=new wd;break;case lt.KHR_MESH_QUANTIZATION:o[d]=new Rd;break;default:u.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,n)}parseAsync(e,t){let i=this;return new Promise(function(n,r){i.parse(e,t,n,r)})}};function bb(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function ii(s,e,t){let i=s.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ad=class{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,n=t.length;i<n;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,n=t.cache.get(i);if(n)return n;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Ii);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new mn(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new qs(h),l.distance=d;break;case"spot":l=new sa(h),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ln(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),n=Promise.resolve(l),t.cache.add(i,n),n}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},ld=class{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,i){let n=[];e.color=new re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ii),e.opacity=o[3]}r.baseColorTexture!==void 0&&n.push(i.assignTexture(e,"map",r.baseColorTexture,nt))}return Promise.all(n)}},cd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},hd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(n.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(r,r)}return Promise.all(n)}},ud=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},dd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(n)}},fd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];if(t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Ii)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,nt)),i.sheenRoughnessTexture!==void 0&&n.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(n)}},pd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&n.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(n)}},md=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&n.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(r[0],r[1],r[2],Ii),Promise.all(n)}},gd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},xd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(r[0],r[1],r[2],Ii),i.specularColorTexture!==void 0&&n.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,nt)),Promise.all(n)}},vd=class{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&n.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(n)}},yd=class{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ii(this.parser,e,this.name)!==null?Fi:null}extendMaterialParams(e,t){let i=ii(this.parser,e,this.name);if(i===null)return Promise.resolve();let n=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&n.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(n)}},_d=class{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,n=i.textures[e];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},bd=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=n.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Md=class{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,n=i.json,r=n.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=n.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Oc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let n=i.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=n.byteOffset||0,l=n.byteLength||0,h=n.count,d=n.byteStride,u=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,d,u,n.mode,n.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*d);return o.decodeGltfBuffer(new Uint8Array(f),h,d,u,n.mode,n.filter),f})})}else return null}},Sd=class{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let n=t.meshes[i.mesh];for(let l of n.primitives)if(l.mode!==en.TRIANGLES&&l.mode!==en.TRIANGLE_STRIP&&l.mode!==en.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),d=h.isGroup?h.children:[h],u=l[0].count,f=[];for(let m of d){let x=new je,p=new C,g=new Si,b=new C(1,1,1),E=new fn(m.geometry,m.material,u);for(let v=0;v<u;v++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,v),c.SCALE&&b.fromBufferAttribute(c.SCALE,v),E.setMatrixAt(v,x.compose(p,g,b));let y=null;for(let v in c)if(v==="_COLOR_0"){let S=c[v];E.instanceColor=new Ei(S.array,S.itemSize,S.normalized)}else if(v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"){if(y===null){let R=E.geometry;y=new st,y.name=R.name;for(let _ in R.attributes)y.setAttribute(_,R.attributes[_]);for(let _ in R.morphAttributes)y.morphAttributes[_]=R.morphAttributes[_];R.index!==null&&y.setIndex(R.index),y.morphTargetsRelative=R.morphTargetsRelative;for(let _ of R.groups)y.addGroup(_.start,_.count,_.materialIndex);R.boundingBox!==null&&(y.boundingBox=R.boundingBox.clone()),R.boundingSphere!==null&&(y.boundingSphere=R.boundingSphere.clone()),y.drawRange.start=R.drawRange.start,y.drawRange.count=R.drawRange.count,y.userData=Object.assign({},R.userData),E.geometry=y}let S=c[v];y.setAttribute(v,new Ei(S.array,S.itemSize,S.normalized))}At.prototype.copy.call(E,m),this.parser.assignFinalMaterial(E),f.push(E)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Em="glTF",wa=12,_m={JSON:1313821514,BIN:5130562},Ed=class{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,wa),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Em)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-wa,r=new DataView(e,wa),o=0;for(;o<n;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===_m.JSON){let l=new Uint8Array(e,wa+o,a);this.content=i.decode(l)}else if(c===_m.BIN){let l=wa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Td=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,n=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let d=Cd[h]||h.toLowerCase();a[d]=o[h]}for(let h in e.attributes){let d=Cd[h]||h.toLowerCase();if(o[h]!==void 0){let u=i.accessors[e.attributes[h]],f=co[u.componentType];l[d]=f.name,c[d]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(d,u){n.decodeDracoFile(h,function(f){for(let m in f.attributes){let x=f.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}d(f)},a,l,Ii,u)})})}},wd=class{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Rd=class{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}},kc=class extends Tn{constructor(e,t,i,n){super(e,t,i,n)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n*3+n;for(let o=0;o!==n;o++)t[o]=i[r+o];return t}interpolate_(e,t,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=n-t,d=(i-t)/h,u=d*d,f=u*d,m=e*l,x=m-l,p=-2*f+3*u,g=f-u,b=1-p,E=g-u+d;for(let y=0;y!==a;y++){let v=o[x+y+a],S=o[x+y+c]*h,R=o[m+y+a],_=o[m+y]*h;r[y]=b*v+E*S+p*R+g*_}return r}},Mb=new Si,Ad=class extends kc{interpolate_(e,t,i,n){let r=super.interpolate_(e,t,i,n);return Mb.fromArray(r).normalize().toArray(r),r}},en={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},co={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bm={9728:Qt,9729:Mt,9984:kl,9985:$r,9986:Qs,9987:ai},Mm={33071:Xt,33648:ds,10497:Gt},sd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Sb={CUBICSPLINE:void 0,LINEAR:Hs,STEP:zs},rd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Eb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ke({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:$i})),s.DefaultMaterial}function or(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ln(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tb(s,e,t){let i=!1,n=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let d=e[l];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(n=!0),d.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let d=e[l];if(i){let u=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):s.attributes.position;o.push(u)}if(n){let u=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):s.attributes.normal;a.push(u)}if(r){let u=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):s.attributes.color;c.push(u)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],d=l[1],u=l[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=d),r&&(s.morphAttributes.color=u),s.morphTargetsRelative=!0,s})}function wb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Rb(s){let e,t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+od(t.attributes):e=s.indices+":"+od(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+od(s.targets[i]);return e}function od(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Id(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ab(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Cb=new je,Pd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new bb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);n=i&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||r&&o<98?this.textureLoader=new Ws(this.options.manager):this.textureLoader=new ra(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Yr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][n.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:n.asset,parser:i,userData:{}};return or(r,a,n),Ln(a,n),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let o=t[n].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let n=0,r=e.length;n<r;n++){let o=e[n];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let n=i.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(i,n),n.name+="_instance_"+e.uses[t]++,n}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let n=e(t[i]);if(n)return n}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let n=0;n<t.length;n++){let r=e(t[n]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,n=this.cache.get(i);if(!n){switch(e){case"scene":n=this.loadScene(t);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":n=this.loadAccessor(t);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":n=this.loadBuffer(t);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":n=this.loadSkin(t);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":n=this.loadCamera(t);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!n)throw new Error("Unknown type: "+e);break}this.cache.add(i,n)}return n}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,n=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(n.map(function(r,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,o){i.load(Jn.resolveURL(t.uri,n.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let n=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+n)})}loadAccessor(e){let t=this,i=this.json,n=this.json.accessors[e];if(n.bufferView===void 0&&n.sparse===void 0){let o=sd[n.type],a=co[n.componentType],c=n.normalized===!0,l=new a(n.count*o);return Promise.resolve(new $t(l,o,c))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=sd[n.type],l=co[n.componentType],h=l.BYTES_PER_ELEMENT,d=h*c,u=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,m=n.normalized===!0,x,p;if(f&&f!==d){let g=Math.floor(u/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+g+":"+n.count,E=t.cache.get(b);E||(x=new l(a,g*f,n.count*f/h),E=new Xn(x,f/h),t.cache.add(b,E)),p=new dn(E,c,u%f/h,m)}else a===null?x=new l(n.count*c):x=new l(a,u,n.count*c),p=new $t(x,c,m);if(n.sparse!==void 0){let g=sd.SCALAR,b=co[n.sparse.indices.componentType],E=n.sparse.indices.byteOffset||0,y=n.sparse.values.byteOffset||0,v=new b(o[1],E,n.sparse.count*g),S=new l(o[2],y,n.sparse.count*c);a!==null&&(p=new $t(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,_=v.length;R<_;R++){let w=v[R];if(p.setX(w,S[R*c]),c>=2&&p.setY(w,S[R*c+1]),c>=3&&p.setZ(w,S[R*c+2]),c>=4&&p.setW(w,S[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,i){let n=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let u=(r.samplers||{})[o.sampler]||{};return h.magFilter=bm[u.magFilter]||Mt,h.minFilter=bm[u.minFilter]||ai,h.wrapS=Mm[u.wrapS]||Gt,h.wrapT=Mm[u.wrapT]||Gt,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Qt&&h.minFilter!==Mt,n.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,n=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=n.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:o.mimeType});return c=a.createObjectURL(u),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(d){return new Promise(function(u,f){let m=u;t.isImageBitmapLoader===!0&&(m=function(x){let p=new li(x);p.needsUpdate=!0,u(p)}),t.load(Jn.resolveURL(d,r.path),m,void 0,f)})}).then(function(d){return l===!0&&a.revokeObjectURL(c),Ln(d,o),d.userData.mimeType=o.mimeType||Ab(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,i,n){let r=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return n!==void 0&&(o.colorSpace=n),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,n=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Wr,Pi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new Gr,Pi.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(n||r||o){let a="ClonedMaterial:"+i.uuid+":";n&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),n&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ke}loadMaterial(e){let t=this,i=this.json,n=this.extensions,r=i.materials[e],o,a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){let d=n[lt.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),l.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new re(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let u=d.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],Ii),a.opacity=u[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",d.baseColorTexture,nt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ht);let h=r.alphaMode||rd.OPAQUE;if(h===rd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===rd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==rt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ge(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&o!==rt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==rt){let d=r.emissiveFactor;a.emissive=new re().setRGB(d[0],d[1],d[2],Ii)}return r.emissiveTexture!==void 0&&o!==rt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,nt)),Promise.all(l).then(function(){let d=new o(a);return r.name&&(d.name=r.name),Ln(d,r),t.associations.set(d,{materials:e}),r.extensions&&or(n,d,r),d})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,n=this.primitiveCache;function r(a){return i[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Sm(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=Rb(l),d=n[h];if(d)o.push(d.promise);else{let u;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?u=r(l):u=Sm(new st,l,t),l.mode===en.TRIANGLE_STRIP?u=u.then(f=>nd(f,ya)):l.mode===en.TRIANGLE_FAN&&(u=u.then(f=>nd(f,to))),n[h]={primitive:l,promise:u},o.push(u)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,n=this.extensions,r=i.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Eb(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],d=[];for(let f=0,m=h.length;f<m;f++){let x=h[f],p=o[f],g,b=l[f];if(p.mode===en.TRIANGLES||p.mode===en.TRIANGLE_STRIP||p.mode===en.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");E&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=E&&y?new qo(x,b):new se(x,b),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===en.LINES)g=new Yo(x,b);else if(p.mode===en.LINE_STRIP)g=new Vs(x,b);else if(p.mode===en.LINE_LOOP)g=new jo(x,b);else if(p.mode===en.POINTS)g=new Gs(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&wb(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Ln(g,r),p.extensions&&or(n,g,p),t.assignFinalMaterial(g),d.push(g)}for(let f=0,m=d.length;f<m;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&or(n,d[0],r),d[0];let u=new ct;r.extensions&&or(n,u,r),t.associations.set(u,{meshes:e});for(let f=0,m=d.length;f<m;f++)u.add(d[f]);return u})}loadCamera(e){let t,i=this.json.cameras[e],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new ri(qt.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(t=new Rn(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ln(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let n=0,r=t.joints.length;n<r;n++)i.push(this._loadNodeShallow(t.joints[n]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){let r=n.pop(),o=n,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let d=o[l];if(d){a.push(d);let u=new je;r!==null&&u.fromArray(r.array,l*16),c.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Zo(a,c)})}loadAnimation(e){let t=this.json,i=this,n=t.animations[e],r=n.name?n.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let d=0,u=n.channels.length;d<u;d++){let f=n.channels[d],m=n.samplers[f.sampler],x=f.target,p=x.node,g=n.parameters!==void 0?n.parameters[m.input]:m.input,b=n.parameters!==void 0?n.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",b)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(d){let u=d[0],f=d[1],m=d[2],x=d[3],p=d[4],g=[];for(let E=0,y=u.length;E<y;E++){let v=u[E],S=f[E],R=m[E],_=x[E],w=p[E];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let A=i._createAnimationTracks(v,S,R,_,w);if(A)for(let I=0;I<A.length;I++)g.push(A[I])}let b=new ta(r,void 0,g);return Ln(b,n),b})}createNodeMesh(e){let t=this.json,i=this,n=t.nodes[e];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(r){let o=i._getNodeRef(i.meshCache,n.mesh,r);return n.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=n.weights.length;c<l;c++)a.morphTargetInfluences[c]=n.weights[c]}),o})}loadNode(e){let t=this.json,i=this,n=t.nodes[e],r=i._loadNodeShallow(e),o=[],a=n.children||[];for(let l=0,h=a.length;l<h;l++)o.push(i.getDependency("node",a[l]));let c=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],d=l[1],u=l[2];u!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(u,Cb)});for(let f=0,m=d.length;f<m;f++)h.add(d[f]);if(h.userData.pivot!==void 0&&d.length>0){let f=h.userData.pivot,m=d[0];h.pivot=new C().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,n=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?n.createUniqueName(r.name):"",a=[],c=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(n.getDependency("camera",r.camera).then(function(l){return n._getNodeRef(n.cameraCache,r.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Or:l.length>1?h=new ct:l.length===1?h=l[0]:h=new At,h!==l[0])for(let d=0,u=l.length;d<u;d++)h.add(l[d]);if(r.name&&(h.userData.name=r.name,h.name=o),Ln(h,r),r.extensions&&or(i,h,r),r.matrix!==void 0){let d=new je;d.fromArray(r.matrix),h.applyMatrix4(d)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!n.associations.has(h))n.associations.set(h,{});else if(r.mesh!==void 0&&n.meshCache.refs[r.mesh]>1){let d=n.associations.get(h);n.associations.set(h,{...d})}return n.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],n=this,r=new ct;i.name&&(r.name=n.createUniqueName(i.name)),Ln(r,i),i.extensions&&or(t,r,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(n.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,d=c.length;h<d;h++){let u=c[h];u.parent!==null?r.add(vm(u)):r.add(u)}let l=h=>{let d=new Map;for(let[u,f]of n.associations)(u instanceof Pi||u instanceof li)&&d.set(u,f);return h.traverse(u=>{let f=n.associations.get(u);f!=null&&d.set(u,f)}),d};return n.associations=l(r),r})}_createAnimationTracks(e,t,i,n,r){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ss[r.path]===Ss.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let h;switch(Ss[r.path]){case Ss.weights:h=Yn;break;case Ss.rotation:h=jn;break;case Ss.translation:case Ss.scale:h=ms;break;default:i.itemSize===1?h=Yn:h=ms;break}let d=n.interpolation!==void 0?Sb[n.interpolation]:Hs,u=this._getArrayFromAccessor(i);for(let f=0,m=c.length;f<m;f++){let x=new h(c[f]+"."+Ss[r.path],t.array,u,d);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Id(t.constructor),n=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)n[r]=t[r]*i;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let n=this instanceof jn?Ad:kc;return new n(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Ib(s,e,t){let i=e.attributes,n=new xi;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(n.set(new C(c[0],c[1],c[2]),new C(l[0],l[1],l[2])),a.normalized){let h=Id(co[a.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,c=new C;for(let l=0,h=r.length;l<h;l++){let d=r[l];if(d.POSITION!==void 0){let u=t.json.accessors[d.POSITION],f=u.min,m=u.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),u.normalized){let x=Id(co[u.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(a)}s.boundingBox=n;let o=new Ui;n.getCenter(o.center),o.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=o}function Sm(s,e,t){let i=e.attributes,n=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(let o in i){let a=Cd[o]||o.toLowerCase();a in s.attributes||n.push(r(i[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});n.push(o)}return $e.workingColorSpace!==Ii&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${$e.workingColorSpace}" not supported.`),Ln(s,e),Ib(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?Tb(s,e.targets,t):s})}var ts={body:.995,thigh:.995,shin:.57,arm:1.49,forearm:1.19};function Pb(s){let e=new Map;return s.traverse(t=>{if(!(t instanceof se))return;let{index:i,attributes:n}=t.geometry,r=n.position,o=n.normal,a=Array.from({length:r.count},(x,p)=>p),c=x=>a[x]===x?x:a[x]=c(a[x]),l=new Map;for(let x=0;x<r.count;x++){let p=[Math.round(r.getX(x)*2e3),Math.round(r.getY(x)*2e3),Math.round(r.getZ(x)*2e3)].join(),g=l.get(p);g!==void 0?a[x]=g:l.set(p,x)}let h=i?.count??r.count,d=x=>i?i.getX(x):x;for(let x=0;x<h;x+=3){let p=c(d(x));a[c(d(x+1))]=p,a[c(d(x+2))]=p}let u=new Map,f=new C;for(let x=0;x<r.count;x++){let p=c(x);u.has(p)||u.set(p,new xi),u.get(p).expandByPoint(f.fromBufferAttribute(r,x))}let m=new Map;for(let[x,p]of u){let g=p.getCenter(f),b=g.x<0?-1:1,E=Math.abs(g.x)>.317&&p.min.y>.78,y="body";E?y=g.y<1.2?"forearm":"arm":g.y<.99&&Math.abs(g.x)>.06&&p.max.y<1.12&&(y=g.y<=.58?"shin":"thigh");let v=y==="body"?y:y+b;e.has(v)||e.set(v,[]),m.set(x,{offset:ts[y],vertices:e.get(v)})}for(let x=0;x<h;x++){let p=d(x),{offset:g,vertices:b}=m.get(c(p));b.push(r.getX(p),r.getY(p)-g,r.getZ(p),o.getX(p),o.getY(p),o.getZ(p))}}),e}function Lb(){return new et({uniforms:{uAlpha:{value:0},uTime:{value:0}},transparent:!0,depthWrite:!1,toneMapped:!1,vertexShader:`
      varying vec3 vNormal, vView;
      void main(){
        vNormal=normalize(normalMatrix*normal);
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vView=-mv.xyz;
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying vec3 vNormal, vView;
      uniform float uTime,uAlpha;
      void main(){
        float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),1.6);
        float line=.5+.5*cos(gl_FragCoord.y*1.9+uTime*3.);
        vec3 light=mix(vec3(0.015,0.68,0.94),vec3(0.56,1.,1.),rim+0.12*line);
        gl_FragColor=vec4(light,uAlpha*(.16+.45*rim+.12*line));
        #include <colorspace_fragment>
      }`})}function Db(s,e){let t=new ct;t.name="Repetición",t.scale.setScalar(.89);let i=Pb(s);function n(a,c,l){let h=i.get(c),d=new st;if(h?.length){let f=new Xn(new Float32Array(h),6);d.setAttribute("position",new dn(f,3,0)),d.setAttribute("normal",new dn(f,3,3))}else d.setAttribute("position",new ze([],3));let u=new se(d,e);return u.name=c,u.position.y=l,a.add(u),u}let r=n(t,"body",ts.body),o=[1,-1].map(a=>{let c=n(t,"thigh"+a,ts.thigh),l=n(c,"shin"+a,ts.shin-ts.thigh),h=n(r,"arm"+a,ts.arm-ts.body),d=n(h,"forearm"+a,ts.forearm-ts.arm);return{thigh:c,shin:l,arm:h,forearm:d,side:a}});return{root:t,body:r,limbs:o}}var Vc=class{constructor(e){this.scene=e}scene;source=null;material=Lb();rigs=new Map;rig=null;frames=null;strides=new Float32Array(0);token=0;previous=new C;next=new C;stop(){this.token++,this.rig?.root.removeFromParent(),this.rig=null,this.frames=null}async start(e,t){this.stop();let i=this.token,n=await t;if(!(i!==this.token||!n))try{let r=this.rigs.get(e);if(!r){this.source??=new ho(new gs().setURLModifier(Pn)).loadAsync("assets/models/runners.glb").then(c=>c.scene);let o=await this.source;if(i!==this.token)return;let a=o.children.find(c=>c.name.toLowerCase()==="runner_"+e);if(!a)return;r=Db(a,this.material),this.rigs.set(e,r)}this.frames=n,this.strides=new Float32Array(n.length/4);for(let o=1;o<this.strides.length;o++){let a=o*4,c=Math.hypot(n[a]-n[a-4],n[a+2]-n[a-2])/40;this.strides[o]=this.strides[o-1]+Math.min(1.5,c)*1.23}this.rig=r,r.root.visible=!1,this.scene.add(r.root)}catch(r){this.source=null,console.warn("Repetición 3D no disponible",r)}}update(e,t,i){let n=this.frames,r=this.rig;if(!n||!r)return;let{root:o,body:a,limbs:c}=r;o.visible=!1;let l=e*id,h=Math.floor(l),d=h*4,u=l-h;if(!i||d+7>=n.length)return;this.previous.set(n[d]/40,n[d+1]/40,n[d+2]/40),this.next.set(n[d+4]/40,n[d+5]/40,n[d+6]/40);let f=this.previous.distanceTo(this.next);if(f>3.6)return;o.position.lerpVectors(this.previous,this.next,u);let m=o.position.distanceTo(t),x=qt.smoothstep(m,1.5,4)*(1-qt.smoothstep(m,42,59));if(x<.03)return;o.visible=!0,this.material.uniforms.uAlpha.value=x,this.material.uniforms.uTime.value=e;let p=n[d+3],g=p&16383,b=n[d+7]&16383;o.rotation.y=(g+((b-g+8192&16383)-8192)*u)*Math.PI/8192;let E=!!(p&32768),y=!(p&16384),v=qt.lerp(this.strides[h],this.strides[h+1],u),S=Math.min(1,f*id/8);a.rotation.x=E?-.68:.16*S,o.position.y-=E?.68:y?0:.038*(1+Math.cos(v*2))*S;for(let R of c){let _=Math.sin(v)*R.side,w=Math.max(0,Math.cos(v)*R.side);R.thigh.rotation.x=E?1.45:y?.67+R.side*.35:.12+S*(.18+_*.77),R.shin.rotation.x=E?-.18:y?-1:-.2-S*(.19+.95*w),R.arm.rotation.x=E?.84:-.49-(y?.39*R.side:_*.72*S),R.forearm.rotation.x=E?.38:1.08}}};var Ra=.008333333333333333,Dd=.4,Ld=1.75,Gc=.94,Nb=.235,mi=1e-5,Tm=.115,wm=.15,uo=(s,e,t)=>Math.max(e,Math.min(s,t));function Rm(s,e){let{ax:t,ay:i,az:n,bx:r,by:o,bz:a,radius:c}=s,l=r-t,h=o-i,d=a-n,u=is({id:"pipe_"+e,x:(t+r)/2,y:(i+o)/2,z:(n+a)/2,w:0,h:2*c,d:0,zone:"foundry"},e);return u.pipe={ax:t,ay:i,az:n,dx:l,dy:h,dz:d,r:c,invLengthSq:1/Math.max(mi,l*l+d*d)},u}var Wc=class{cells=new Map;empty=[];constructor(e){for(let t of e){let i=t.pipe?Math.abs(t.pipe.dz)/2+t.pipe.r:t.d/2,n=t.id.startsWith("hull_")?7:t.moveAxis==="z"?t.moveAmp??0:0,r=i+n+2,o=Math.floor((t.bz-r)/16),a=Math.floor((t.bz+r)/16);for(let c=o;c<=a;c++){let l=this.cells.get(c);l||(l=[],this.cells.set(c,l)),l.push(t)}}}at(e){return this.cells.get(Math.floor(e/16))??this.empty}};function is(s,e){let{x:t,y:i,z:n,w:r,h:o,d:a,kind:c="solid"}=s;return{id:s.id??"box_"+e,kind:c,detail:s.detail,active:c!=="bridge",disabledBySwitch:!1,triggerId:s.triggerId,hp:s.hp??9999,maxHp:s.hp??9999,bx:t,by:i,bz:n,cx:t,cy:i,cz:n,w:r,h:o,d:a,vx:0,vy:0,vz:0,moveAxis:s.moveAxis,moveAmp:s.moveAmp,moveSpeed:s.moveSpeed,movePhase:s.movePhase,pulsePeriod:s.pulsePeriod,pulseDuty:s.pulseDuty,pulsePhase:s.pulsePhase}}function Am(s,e,t){if(s.moveAxis){let i=Math.sin(e*(s.moveSpeed??0)+(s.movePhase??0))*(s.moveAmp??0),n=s.bx+(s.moveAxis==="x"?i:0),r=s.by+(s.moveAxis==="y"?i:0),o=s.bz+(s.moveAxis==="z"?i:0);s.vx=t>0?(n-s.cx)/t:0,s.vy=t>0?(r-s.cy)/t:0,s.vz=t>0?(o-s.cz)/t:0,s.cx=n,s.cy=r,s.cz=o}s.pulsePeriod&&!s.disabledBySwitch&&(s.active=(e+(s.pulsePhase??0))%s.pulsePeriod<s.pulsePeriod*(s.pulseDuty??.45))}function fo(s,e,t,i=Dd){t.pipe&&(i+=t.pipe.r);let n=Math.max(Math.abs(s-t.cx)-t.w*.5,0),r=Math.max(Math.abs(e-t.cz)-t.d*.5,0);return n*n+r*r<i*i-mi}var Xc=class{x=0;y=0;z=0;vx=0;vy=0;vz=0;grounded=!1;sliding=!1;support=null;slideTime=0;slideCooldown=0;slideLatch=!1;grace=0;buffer=0;padTime=0;near=[];events={jump:!1,dash:!1,slide:!1,landing:0,hazard:null,pad:!1,bump:0};reset(e,t,i){this.x=e,this.y=t,this.z=i,this.vx=this.vy=this.vz=0,this.support=null,this.grounded=!0,this.sliding=this.slideLatch=!1,this.slideCooldown=this.slideTime=this.buffer=this.padTime=0,this.grace=Tm}jump(){this.buffer=wm}clearInput(){this.buffer=0,this.slideLatch=!1}detach(){this.grounded=this.sliding=!1,this.grace=this.buffer=this.slideTime=0,this.support=null}step(e,t,i,n,r){let o=this.events;o.jump=o.dash=o.slide=o.pad=!1,o.landing=o.bump=0,o.hazard=null;let a=this.near;a.length=0;for(let _ of n){if(_.pipe){let w=_.pipe,A=uo(((this.x-w.ax)*w.dx+(this.z-w.az)*w.dz)*w.invLengthSq,0,1);_.cx=w.ax+w.dx*A,_.cy=w.ay+w.dy*A,_.cz=w.az+w.dz*A;let I=Math.max(0,Math.hypot(this.x-_.cx,this.z-_.cz)-Dd);_.h=2*Math.sqrt(Math.max(0,w.r*w.r-I*I))}!_.active||Math.abs(this.z-_.cz)>_.d*.5+2||Math.abs(this.x-_.cx)>_.w*.5+2||_.cy+_.h*.5<this.y-2||_.cy-_.h*.5>this.y+3||a.push(_)}let c=this.support;if(c&&c.active&&this.grounded&&c.kind==="moving"&&(this.x+=c.vx*e,this.y=c.cy+c.h*.5,this.z+=c.vz*e),!this.grounded)for(let _ of a){if(_.kind!=="moving"||_.vy<=0||_.vy<this.vy)continue;let w=_.cy+_.h/2;this.y<w-_.vy*e-mi||this.y>=w||!fo(this.x,this.z,_)||this.headroom(w,this.sliding?Gc:Ld)&&(this.y=w)}let l=Math.hypot(i.forward,i.right),h=Math.max(1,l),d=Math.sin(i.yaw),u=Math.cos(i.yaw),f=(-d*i.forward+u*i.right)/h,m=(-u*i.forward-d*i.right)/h,x=Math.min(1,l),p=Math.hypot(this.vx,this.vz);if(this.slideCooldown=Math.max(0,this.slideCooldown-e),this.slideTime=Math.max(0,this.slideTime-e),this.padTime=Math.max(0,this.padTime-e),this.grace=this.grounded?Tm:Math.max(0,this.grace-e),i.jumpHeld&&(this.buffer=wm),i.crouch||(this.slideLatch=!1),i.crouch&&!this.slideLatch&&this.grounded&&this.slideCooldown===0&&(p>2.6||x>.35)){this.slideLatch=!0,this.slideTime=t.canSlideJump?.59:.38,this.slideCooldown=t.canSlideJump?.66:.82;let _=uo(p*1.03,t.slideBoost,t.slideBoost*1.25);this.vx=_*(x>.01?f/x:this.vx/p),this.vz=_*(x>.01?m/x:this.vz/p),o.slide=!0}let g=this.sliding&&!this.headroom(this.y,Ld);this.sliding=this.slideTime>0||i.crouch&&this.grounded||g;let b=this.buffer>0&&this.grace>0&&!g;if(this.grounded)if(this.slideTime>0){let _=Math.exp(-e*1.08);this.vx*=_,this.vz*=_}else{let _=t.moveSpeed*(this.sliding?.67:1),w=f*_-this.vx,A=m*_-this.vz,I=x>.01?t.groundAccel:t.moveSpeed*t.groundFriction,D=Math.min(1,I*e/Math.max(mi,Math.hypot(w,A)));(!b||p<_||f*this.vx+m*this.vz<0)&&(this.vx+=w*D,this.vz+=A*D)}else if(x>.01){let _=f/x,w=m/x,A=this.vx*_+this.vz*w;if(p>3&&A>0&&!this.padTime){let q=(this.vx*w-this.vz*_)/p*Math.min(1,e*t.airAccel*.076)*x*uo(A/(p*.3),0,1),$=Math.cos(q),k=Math.sin(q),O=this.vx*$-this.vz*k;this.vz=this.vx*k+this.vz*$,this.vx=O}let I=Math.min(t.moveSpeed,t.airSpeedCap+Math.max(0,t.moveSpeed-p)*.64)*x,D=this.padTime>0?.32:1,N=Math.max(0,Math.min(I-A,t.airAccel*e*D*(A<0?1.8:1.15)));this.vx+=_*N,this.vz+=w*N;let P=Math.hypot(this.vx,this.vz),H=Math.max(p,t.moveSpeed*1.38);P>H&&(this.vx*=H/P,this.vz*=H/P)}if(b){let _=this.slideTime>0&&t.canSlideJump;if(_||this.slideTime>0){let w=Math.hypot(this.vx,this.vz),A=_?t.slideJumpBoost:Math.min(w,t.moveSpeed*1.06);this.vx=w>.01?this.vx*A/w:-d*A,this.vz=w>.01?this.vz*A/w:-u*A}this.vy=t.jumpSpeed*(_?1.04:1),this.detach(),o.dash=_,o.jump=!0}this.buffer=Math.max(0,this.buffer-e);let E=this.grounded;this.vy=Math.max(-55,this.vy-e*t.gravity*(this.vy<0?t.fallGravityMult:1));let y=-this.vy,v=this.sliding?Gc:Ld,S=Math.max(1,Math.ceil(e*Math.max(Math.abs(this.vx),Math.abs(this.vz),Math.abs(this.vy))/.21)),R=e/S;for(let _=0;_<S;_++)this.x+=this.vx*R,this.z+=this.vz*R,this.resolveSides(v),this.resolveVertical(v,R);if(!E&&this.grounded&&y>3&&(o.landing=uo((y-3)/14,.18,1)),!this.padTime&&this.grounded){for(let _ of r)if(!(Math.abs(_.z-this.z)>_.radius||Math.abs(_.y-this.y)>.26||(this.x-_.x)**2+(this.z-_.z)**2>_.radius**2)){this.launch(_,t,e),o.pad=!0;break}}}launch(e,t,i){let n=e.boostY*Math.sqrt(t.gravity/24),r=n/t.gravity,o=n*n/(2*t.gravity)-n*i*.5,a=Math.max(0,this.y+o-e.targetY),c=Math.max(i,r+Math.sqrt(2*a/(t.gravity*t.fallGravityMult)));this.vx=(e.targetX-this.x)/c,this.vz=(e.targetZ-this.z)/c,this.vy=n,this.padTime=c*.83,this.detach()}eyeLimit(e){if(!this.sliding||e<=Gc-.15)return e;for(let t of this.near){let i=t.cy-t.h*.5-this.y;i<Gc-mi||i>=e+.15||!fo(this.x,this.z,t)||(e=i-.15)}return e}headroom(e,t){for(let i of this.near)if(!(i.cy+i.h/2<=e+mi||i.cy-i.h/2>=e+t-mi)&&fo(this.x,this.z,i))return!1;return!0}resolveSides(e){for(let t of this.near){let i=t.cy+t.h*.5;if(i<=this.y+mi||t.cy-t.h*.5>=this.y+e-mi)continue;let n=this.x-t.cx,r=this.z-t.cz,o=t.w*.5,a=t.d*.5,c=n-uo(n,-o,o),l=r-uo(r,-a,a),h=c*c+l*l,d=Dd+(t.pipe?.r??0);if(h>=d*d-mi)continue;let u=t.kind==="laser"||t.kind==="crusher";if(u&&(this.events.hazard=t),!u&&this.grounded&&i-this.y<=Nb&&this.headroom(i,e)){this.y=i;continue}let f;if(h>mi*mi){let x=Math.sqrt(h);c/=x,l/=x,f=d-x}else{let x=o-Math.abs(n),p=a-Math.abs(r);c=x<p?n<0?-1:1:0,l=x<p?0:r<0?-1:1,f=d+Math.min(x,p)}this.x+=c*(f+mi),this.z+=l*(f+mi);let m=(this.vx-t.vx)*c+(this.vz-t.vz)*l;m<0&&(this.events.bump=Math.max(this.events.bump,-m),this.vx-=m*c,this.vz-=m*l)}}resolveVertical(e,t){let i=this.y,n=i+this.vy*t;this.grounded=!1,this.support=null;for(let r of this.near){if(!fo(this.x,this.z,r))continue;let o=r.cy+r.h*.5,a=r.cy-r.h*.5,c=r.kind==="laser"||r.kind==="crusher";this.vy<=0&&i>=o-mi&&n<=o+mi?(c&&(this.events.hazard=r),n=o,this.vy=0,this.support=r,this.grounded=!0):this.vy>0&&i+e<=a+mi&&n+e>=a-mi&&(c&&(this.events.hazard=r),n=a-e,this.vy=0)}this.y=n}};function Cm(s){let e=s.type==="beast_heavy",t=s.type.startsWith("turret"),i=e?1.66:t?1.34:1.1,n=e?2.48:t?1.62:s.type==="beast_stalker"?1.43:1.86;return is({x:s.x,y:s.y+n/2,z:s.z,w:i,h:n,d:i,zone:s.zone,id:"hull_"+s.id},0)}function Nd(s,e,t,i,n,r){let o=!1;for(let a of r){if(!a.active||Math.abs(a.cz-t)>a.d/2+n||Math.abs(a.cx-s)>a.w/2+n)continue;let c=a.cy+a.h/2;if(Math.abs(c-e)<.17&&(a.detail==="deck"||a.detail==="step")){Math.abs(a.cx-s)<a.w/2-.14&&Math.abs(a.cz-t)<a.d/2-.14&&(o=!0);continue}if(c>e+.17&&a.cy-a.h/2<e+i&&fo(s,t,a,n))return!1}return o}var Bb="button:not(:disabled),input:not(:disabled),select:not(:disabled)";function qc(s){s.focus({preventScroll:!0}),s.scrollIntoView({block:"nearest",inline:"nearest"})}function Ub(){return document.querySelector("#settings-overlay.visible,#pause-overlay.visible,#victory-overlay.visible")??document.querySelector("#title-overlay.visible .menu-view:not([hidden])")?.closest("#title-overlay")}function Zc(){let s=Ub();return s?Array.from(s.querySelectorAll(Bb)).filter(e=>e.getClientRects().length>0):[]}function Yc(s){return s.find(e=>["btn-resume","btn-start","btn-play-again"].includes(e.id))??s.find(e=>e.classList.contains("selected"))??s.find(e=>e.getAttribute("aria-pressed")==="true")??s[0]}function Im(s,e){if(s instanceof HTMLInputElement&&s.type==="range"){let t=s.step==="1"&&s.max==="100"?5:1;return e>0?s.stepUp(t):s.stepDown(t),s.dispatchEvent(new Event("input",{bubbles:!0})),!0}return s instanceof HTMLSelectElement?(s.selectedIndex=Math.min(s.options.length-1,Math.max(0,s.selectedIndex+e)),s.dispatchEvent(new Event("change",{bubbles:!0})),!0):!1}var jc=class{constructor(e){this.sound=e;window.addEventListener("pointerdown",()=>{document.body.classList.remove("pad-focus"),this.focusStyle=!1},{capture:!0,passive:!0})}sound;dir=0;repeatAfter=0;focusStyle=!1;enableFocus(){this.focusStyle||(document.body.classList.add("pad-focus"),this.focusStyle=!0)}move(e,t){let i=Zc();if(!i.length)return;let n=document.activeElement;if(!i.includes(n)){qc(Yc(i));return}if(e&&Im(n,e))return;let r=n.getBoundingClientRect(),o=r.x+r.width/2,a=r.y+r.height/2,c=null,l=1/0;for(let h of i){if(h===n)continue;let d=h.getBoundingClientRect(),u=d.x+d.width/2-o,f=d.y+d.height/2-a,m=u*e+f*t;if(m<=3)continue;let x=Math.abs(e?f:u),p=m+1.3*x+x*x/(m*1.6);p<l&&(l=p,c=h)}c&&(qc(c),this.sound())}confirm(){let e=Zc();if(!e.length)return;let t=document.activeElement,i=e.includes(t)?t:Yc(e);i instanceof HTMLSelectElement?Im(i,i.selectedIndex>=i.options.length-1?-i.selectedIndex:1):i instanceof HTMLInputElement&&i.type==="range"||i.click();let n=Zc();n.length&&qc(n.includes(i)?i:Yc(n))}keyboard(e){if(!(e.altKey||e.ctrlKey||e.metaKey))if(e.key==="Tab"){let t=Zc();if(!t.length)return;let i=t.indexOf(document.activeElement);e.preventDefault(),this.enableFocus(),qc(i<0?Yc(t):t[(i+t.length+(e.shiftKey?-1:1))%t.length])}else e.key.startsWith("Arrow")?(this.enableFocus(),e.preventDefault(),this.move(+(e.key==="ArrowRight")-+(e.key==="ArrowLeft"),+(e.key==="ArrowDown")-+(e.key==="ArrowUp"))):e.key==="Enter"&&!(document.activeElement instanceof HTMLSelectElement)&&(this.enableFocus(),e.preventDefault(),this.confirm())}gamepad(e,t,i,n){let r=h=>+!!e.buttons[h]?.pressed,o=h=>Math.abs(e.axes[h]??0)>.55?Math.sign(e.axes[h]):0,a=r(15)-r(14)||o(0),c=r(13)-r(12)||o(1),l=a||c*2;this.repeatAfter-=Math.min(.05,i),(t||l)&&this.enableFocus(),t&2?n():t&1?this.confirm():l&&(l!==this.dir||this.repeatAfter<=0)&&(this.move(a,a?0:c),this.repeatAfter=l===this.dir?.155:.395),this.dir=l}};var Fb=`
  <div id="thumb-base"><div></div></div>
  <button type="button" data-action="zoom" aria-label="Cambiar aumento">MIRA</button>
  <button type="button" data-action="next" aria-label="Cambiar arma">ARMA</button>
  <button type="button" data-action="reload" aria-label="Recargar">↻</button>
  <button type="button" data-action="jump" aria-label="Saltar">SALTAR</button>
  <button type="button" data-action="crouch" aria-label="Deslizarse">DESLIZAR</button>
  <button type="button" data-action="fire" aria-label="Disparar">
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2"><circle r="13" cx="20" cy="20"/><path d="M20 1V13 M20 27V39 M1 20H13 M27 20H39"/><circle cx="20" cy="20" r="3" fill="currentColor"/></svg>
  </button>`,Kc=class{constructor(e){this.cb=e;let t=this.root;t.id="touch-pad",t.hidden=!0,t.innerHTML=Fb,document.body.appendChild(t),this.ring=t.querySelector("#thumb-base"),this.thumb=this.ring.querySelector("div"),t.addEventListener("contextmenu",n=>n.preventDefault()),t.addEventListener("pointerdown",n=>{if(t.hidden)return;n.preventDefault();let r=n.target.closest("[data-action]"),o=r?.dataset.action??"look";switch(!r&&n.clientX<innerWidth*.44&&!this.held("move")&&(o="move"),t.setPointerCapture(n.pointerId),this.fingers.set(n.pointerId,{role:o,x:n.clientX,y:n.clientY,target:r??void 0}),r?.classList.add("pressed"),o){case"move":this.ring.style.left=n.clientX+"px",this.ring.style.top=n.clientY+"px",this.ring.classList.add("pressed");break;case"jump":this.cb.jump();break;case"fire":this.cb.fire();break;case"next":this.cb.next();break;case"reload":this.cb.reload();break;case"zoom":this.cb.zoom();break}this.refresh()}),t.addEventListener("pointermove",n=>{let r=this.fingers.get(n.pointerId);if(!r)return;let o=n.clientX-r.x,a=n.clientY-r.y;if(r.role==="move"){let c=Math.max(26,this.ring.offsetWidth*.4),l=Math.hypot(o,a),h=Math.max(c,l);this.right=l>5?o/h:0,this.forward=l>5?-a/h:0,this.thumb.style.transform="translate("+this.right*c+"px,"+-this.forward*c+"px)"}else(r.role==="look"||r.role==="fire")&&(Math.hypot(o,a)<200&&this.cb.look(o,a),r.x=n.clientX,r.y=n.clientY)});let i=n=>this.release(n.pointerId);t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}cb;root=document.createElement("div");ring;thumb;fingers=new Map;forward=0;right=0;fire=!1;jump=!1;crouch=!1;held(e){for(let t of this.fingers.values())if(t.role===e)return!0;return!1}refresh(){this.jump=this.held("jump"),this.fire=this.held("fire"),this.crouch=this.held("crouch")}release(e){let t=this.fingers.get(e);t&&(this.fingers.delete(e),t.role==="move"&&(this.right=this.forward=0,this.ring.removeAttribute("style"),this.thumb.style.transform="",this.ring.classList.remove("pressed")),this.held(t.role)||t.target?.classList.remove("pressed"),this.refresh())}setActive(e,t=!1){for(let i of this.fingers.keys())this.release(i);this.root.hidden=!e,this.root.querySelector("[data-action=zoom]").hidden=!t,document.body.classList.toggle("touch-active",e)}};function Jc(s,e=Sa){let t=(n,r,o)=>{let a=s?.[n];return typeof a=="number"&&Number.isFinite(a)?Number(Math.max(r,Math.min(o,a)).toFixed(2)):e[n]},i=n=>typeof s?.[n]=="boolean"?s[n]:e[n];return{mouseSensitivity:t("mouseSensitivity",.2,3),invertY:i("invertY"),musicVolume:t("musicVolume",0,1),musicMuted:i("musicMuted"),effectsVolume:t("effectsVolume",0,1),voiceVolume:t("voiceVolume",0,1),crtEnabled:i("crtEnabled"),reducedMotion:i("reducedMotion"),guides:i("guides"),ghost:i("ghost"),fov:Math.round(t("fov",65,100)),quality:s?.quality==="high"||s?.quality==="fast"||s?.quality==="auto"?s.quality:e.quality}}var Pm={Sonido:[{key:"musicVolume",id:"music-vol",name:"Música",type:"level"},{key:"effectsVolume",id:"effects",name:"Efectos y ambiente",type:"level"},{key:"voiceVolume",id:"voices",name:"Voces y radio",type:"level"},{key:"musicMuted",id:"music-mute",name:"Banda sonora",type:"toggle"}],Imagen:[{key:"quality",id:"quality",name:"Calidad gráfica",type:"select"},{key:"fov",id:"fov",name:"Campo de visión",type:"fov"},{key:"reducedMotion",id:"motion",name:"Reducir movimiento",type:"toggle"},{key:"crtEnabled",id:"crt",name:"Filtro CRT",type:"toggle"}],Control:[{key:"mouseSensitivity",id:"sens",name:"Sensibilidad",type:"sens"},{key:"invertY",id:"invert",name:"Invertir eje Y",type:"toggle"},{key:"ghost",id:"ghost",name:"Fantasma en contrarreloj",type:"toggle"},{key:"guides",id:"guides",name:"Consejos de ruta",type:"toggle"}]};function Lm(s){let e=[];for(let t of["title","pause"]){let i=document.getElementById("settings-"+t),n=document.createElement("div");n.className="cfg-tabs";let r=document.createElement("div");i.append(n,r);let o=t==="pause"?{...Pm,Tramos:[]}:Pm;for(let[a,c]of Object.entries(o)){let l=document.createElement("div");l.className="cfg-group";let h=document.createElement("button");h.type="button",h.textContent=a,h.className="cfg-tab",h.setAttribute("aria-pressed",String(a==="Sonido")),l.hidden=a!=="Sonido",n.append(h),r.append(l),h.addEventListener("click",()=>{for(let d of n.children)d.setAttribute("aria-pressed",String(d===h));for(let d of r.children)d.hidden=d!==l}),a==="Tramos"&&(h.id="practice-tab",h.hidden=!0,l.id="practice-stages");for(let d of c){let u="opt-"+d.id+"-"+t,f=document.createElement("div");f.className="setting-row",f.innerHTML='<div class="setting-label-wrap"><span class="hub-led led-sm hub-led-green" aria-hidden="true"></span><label class="setting-label" for="'+u+'">'+d.name+"</label></div>";let m=document.createElement(d.type==="toggle"?"label":"div");if(m.className=d.type==="toggle"?"toggle-wrap":"setting-control",f.append(m),l.append(f),d.type==="select"){let g=document.createElement("select");g.id=u,g.innerHTML='<option value="auto">Automática</option><option value="high">Alta</option><option value="fast">Rendimiento</option>',m.append(g),g.onchange=()=>s({quality:g.value}),e.push(b=>{g.value=b.quality});continue}let x=document.createElement("input");x.id=u;let p=document.createElement("span");if(p.id="opt-"+d.id+"-value-"+t,m.append(x,p),d.type==="toggle"){let g=d.key==="musicMuted";x.type="checkbox",x.onchange=()=>s({[d.key]:g?!x.checked:x.checked}),e.push(b=>{x.checked=g?!b[d.key]:!!b[d.key],p.textContent=x.checked?"Sí":"No"})}else{let g=d.type==="level",b=d.type==="fov";x.type="range",x.className="setting-range",p.className="setting-val",x.min=g?"0":b?"65":"0.2",x.max=g||b?"100":"3",x.step=g||b?"1":"0.05",x.oninput=()=>s({[d.key]:x.valueAsNumber/(g?100:1)}),e.push(E=>{let y=E[d.key];x.value=String(g?Math.round(y*100):y),p.textContent=g?x.value+"%":b?x.value+"°":y.toFixed(2)+"×"})}}if(a==="Control"){let d=document.createElement("div");d.className="cfg-help";let u=matchMedia("(pointer: coarse)").matches?"<b>Izquierda</b> Mover · <b>Derecha</b> Apuntar<br>Arrastra el botón de tiro para apuntar mientras disparas. Pulsa <b>MIRA</b> para cambiar de aumento con Crisnow.":"<b>WASD</b> Mover · <b>Espacio</b> Saltar · <b>Mayús / C</b> Deslizar<br><b>Clic / F</b> Disparar · <b>1–3 / Rueda</b> Arma · <b>R</b> Recargar<br><b>Z / Clic derecho</b> Mira de Crisnow · <b>Esc / P</b> Pausa<br><b>M</b> Silencio · <b>T</b> Reiniciar práctica o contrarreloj",f="<b>LS</b> Mover · <b>RS</b> Apuntar · <b>A</b> Saltar · <b>B</b> Deslizar<br><b>RT</b> Disparar · <b>LB / RB</b> Arma · <b>X</b> Recargar<br><b>LT</b> Mira de Crisnow · <b>Y</b> Aumento · <b>Start</b> Pausa";d.innerHTML='<div class="basic-controls">'+u+'</div><div class="controller-controls">'+f+"</div>",l.append(d)}}}return t=>{for(let i of e)i(t);document.body.classList.toggle("crt-enabled",t.crtEnabled),document.body.classList.toggle("no-motion",t.reducedMotion),document.body.classList.toggle("no-guides",!t.guides)}}var po={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zb=new Rn(-1,1,1,-1,0,1),Bd=class extends st{constructor(){super(),this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}},Hb=new Bd,Es=class{constructor(e){this._mesh=new se(Hb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $c=class extends Yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof et?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vn.clone(e.uniforms),this.material=new et({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Es(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Aa=class extends Yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},Qc=class extends Yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var eh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new ge);this._width=i.width,this._height=i.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $c(po),this.copyPass.material.blending=Qi,this.timer=new Ys}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Aa!==void 0&&(o instanceof Aa?i=!0:o instanceof Qc&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var th=class extends Yi{constructor(e,t,i=null,n=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new re}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}};var Dm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new re(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var mo=class s extends Yi{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new re(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(r,o,{type:yi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Kt(r,o,{type:yi,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Kt(r,o,{type:yi,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Dm;this.highPassUniforms=vn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new et({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ge(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vn.clone(po.uniforms),this.blendMaterial=new et({uniforms:this.copyUniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader,premultipliedAlpha:!0,blending:St,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new re,this._oldClearAlpha=1,this._basic=new rt,this._fsQuad=new Es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],c=o+1<e?t[o+1]:0,l=a+c;n.push((o*a+(o+1)*c)/l),r.push(l)}return new et({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new et({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};mo.BlurDirectionX=new ge(1,0);mo.BlurDirectionY=new ge(0,1);var Ca={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ih=class extends Yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=vn.clone(Ca.uniforms),this.material=new Zr({name:Ca.name,uniforms:this.uniforms,vertexShader:Ca.vertexShader,fragmentShader:Ca.fragmentShader}),this._fsQuad=new Es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},$e.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===aa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===la?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ca?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Js?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ua?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nh=class extends ih{amount={value:0};time={value:0};constructor(){super(),this.uniforms.rush=this.amount,this.uniforms.clock=this.time,this.material.fragmentShader=this.material.fragmentShader.replace("void main()","void outputColour()")+`
      uniform float rush;
      uniform float clock;
      void main() {
        outputColour();
        if (rush > .001) {
          vec2 radial = vUv * 2. - 1.;
          float radius = length(radial);
          if(radius > .59) {
            float sector = atan(radial.y, radial.x) * 13.369015;
            float index = floor(sector);
            float lengthFactor = fract(sin(index * 78.233) * 142.71);
            float line = abs(fract(sector) - .5);
            float weight = 1. - smoothstep(.008,.066,line);
            float edge = smoothstep(.59 + .25 * lengthFactor,1.38,radius);
            float flow = fract(1.2*radius - clock * .88 + lengthFactor);
            float beam = weight * smoothstep(.0,.35,flow) * (1.-smoothstep(.53,.99,flow));
            vec3 hue = mix(vec3(.14,.64,.87),vec3(.96,.49,.15),smoothstep(.63,1.42,radius));
            gl_FragColor.rgb += rush * edge * (.12*hue + .24*beam*vec3(.63,.86,1.));
          }
        }
      }
    `}movement(e,t,i,n,r){if(r){this.amount.value=0;return}let o=Math.min(1,Math.max(0,(e-12.2)/12)+(t?.43:0)+.82*i),a=this.amount;a.value+=(o-a.value)*(1-Math.exp(-n*(o>a.value?23:10))),this.time.value=(this.time.value+n*(1+a.value))%100}};var Ud=s=>Math.max(0,Math.min(s,1)),sh=s=>s<=0?0:Math.pow(10,30*(Ud(s)-1)/20),Fd=new Set(["blaster_reload","weapon_switch","weapon_ready","zoom","pickup","portal","switch","hurt","hit","crit_hit","victory","explosion"]),Ob={blaster:"blaster_fire",shotgun:"shotgun_fire",railgun:"railgun_fire",chaingun:"chain"},kb=s=>"assets/audio/"+(Fd.has(s)?"":"mix/")+(Ob[s]??s)+".wav",Nm=["ui_click","ui_hover","ui_select","ui_menu_open","ui_menu_close","ui_back","ui_play_start","ui_character_confirm","ui_slider_tick","ui_notification","ui_error"],Bm=["blaster","shotgun","rocket_fire","grenade_fire","railgun","chaingun","shotgun_reload","rocket_reload","railgun_reload","grenade_reload","chaingun_reload","pulse_warn","press","gate","launch","dash","laser_lock","laser_burst","bolt","beast","dry","recovery","collapse","relay","bullet_impact_metal","bullet_ricochet","railgun_impact_metal","blaster_impact_metal","hit_armor","shotgun_shell_drop","chaingun_shell_drop","chaingun_spin_up","chaingun_spin_down","grenade_bounce","rocket_explosion","grenade_explosion"],Um=["step0","step1","land","slide","takeoff","hurt","critical","death","fall","effort","dash"],zd=class{constructor(e){this.options=e;nr(e.muteStorageKey,!1).then(t=>{this.touchedMute||(this.muted=t===!0,this.sync())})}options;context=null;bgmGain=null;sfxGain=null;voiceGain=null;master=null;wind=null;machinery=null;airFilter=null;muted=!1;touchedMute=!1;settings={effects:.88,voices:.89};cache=new Map;last=new Map;playing=new Set;speech=null;voiceAfter=0;duckEnd=0;listener={x:0,y:0,z:0,c:1,s:0};ambienceAt=0;resetSerial=0;unlock(){if(!this.context){if(typeof AudioContext>"u")return;try{let e=this.context=new AudioContext({latencyHint:"interactive"});this.master=e.createGain();let t=e.createDynamicsCompressor();t.threshold.value=-9,t.knee.value=6,t.ratio.value=10,t.attack.value=.002,t.release.value=.17;let i=e.createGain();i.gain.value=.84,this.master.connect(t).connect(i).connect(e.destination),this.bgmGain=e.createGain(),this.sfxGain=e.createGain(),this.voiceGain=e.createGain();for(let n of[this.bgmGain,this.sfxGain,this.voiceGain])n.connect(this.master);this.sync(),this.buildAmbience(e),this.prime(Nm)}catch(e){console.warn("No se ha podido abrir el dispositivo de sonido.",e);return}}this.context.state==="suspended"&&this.context.resume().catch(()=>{})}sync(){if(!this.context||!this.master||!this.sfxGain||!this.voiceGain)return;let e=this.context.currentTime;this.master.gain.setTargetAtTime(this.muted?0:1,e,.009),this.sfxGain.gain.setTargetAtTime(this.options.sfxVolume*sh(this.settings.effects),e,.018),this.voiceGain.gain.setTargetAtTime(.93*sh(this.settings.voices),e,.018),this.bgmGain&&this.duckEnd===0&&(this.bgmGain.gain.value=this.options.bgmVolume)}setMix(e,t){this.settings={effects:e,voices:t},this.sync()}toggleMute(){return this.touchedMute=!0,this.muted=!this.muted,this.sync(),sr(this.options.muteStorageKey,this.muted),this.muted}isMuted(){return this.muted}duck(e,t=.49){let i=this.context;if(!i||!this.bgmGain||this.muted)return;let n=i.currentTime,r=n+e;if(this.duckEnd>r&&t>.5)return;this.duckEnd=Math.max(r,this.duckEnd);let o=this.bgmGain.gain;o.cancelScheduledValues(n),o.setTargetAtTime(this.options.bgmVolume*t,n,.032),o.setTargetAtTime(this.options.bgmVolume,this.duckEnd,.26)}radio(e){this.settings.voices!==0&&(this.speech?.stop(),this.voiceAfter=performance.now()+e*1e3,this.duck(e,.42))}async prepare(e){if(!(typeof OfflineAudioContext>"u"))try{let t=new OfflineAudioContext(1,1,32e3),i=[...Nm,"radio","wind","factory",...Um.map(r=>e+"_"+r),...Fd,...Bm],n=async()=>{for(let r=i.shift();r;r=i.shift())await this.resolve(r,t)};await Promise.all(Array.from({length:4},n))}catch{}}resolve(e,t=this.context){let i=this.cache.get(e);if(i)return i;if(!t)return Promise.resolve(null);let n=kb(e),r=fetch(Pn(n)).then(o=>{if(!o.ok)throw new Error(String(o.status));return o.arrayBuffer()}).then(o=>t.decodeAudioData(o)).catch(o=>(console.warn("Efecto sin cargar",n,o),this.cache.delete(e),null));return this.cache.set(e,r),r}prime(e){for(let t of e)this.resolve(t)}primeRunner(e){this.prime(Um.map(t=>e+"_"+t)),this.prime([...Fd,...Bm])}reset(){this.resetSerial++;for(let e of this.playing)e.stop();if(this.playing.clear(),this.speech=null,this.context&&this.bgmGain){let e=this.context.currentTime;this.bgmGain.gain.cancelScheduledValues(e),this.bgmGain.gain.setTargetAtTime(this.options.bgmVolume,e,.08)}this.duckEnd=0,this.voiceAfter=0,this.last.clear()}playSfx(e,t={}){if(this.muted||!this.context)return;let i=performance.now(),n=t.minGapMs??45;if(i-(this.last.get(e)??-1/0)<n||t.voice&&i<this.voiceAfter)return;this.last.set(e,i);let r=this.resetSerial;this.resolve(e).then(o=>{let a=this.context;if(!a||this.muted||!o||!this.sfxGain||!this.voiceGain||r!==this.resetSerial||t.voice&&performance.now()<this.voiceAfter||this.playing.size>=36&&!t.voice)return;let c=a.createBufferSource();c.buffer=o,c.playbackRate.value=Math.max(.25,(t.rate??1)+(Math.random()*2-1)*(t.jitter??0));let l=a.createGain();l.gain.value=Ud(t.volume??.7),c.connect(l);let h=t.voice?this.voiceGain:this.sfxGain,d;t.pan&&a.createStereoPanner?(d=a.createStereoPanner(),d.pan.value=Math.max(-1,Math.min(1,t.pan)),l.connect(d).connect(h)):l.connect(h),t.voice&&(this.speech=c,this.voiceAfter=performance.now()+o.duration*1e3+380,this.settings.voices>0&&this.duck(o.duration,.7)),this.playing.add(c),c.onended=()=>{this.playing.delete(c),this.speech===c&&(this.speech=null),c.disconnect(),l.disconnect(),d?.disconnect()},c.start(a.currentTime+(t.delay??0))})}at(e,t,i,n,r,o={}){let a=this.listener,c=t-a.x,l=i-a.y,h=n-a.z,d=Math.hypot(c,l,h);if(d>66)return;let u=(c*a.c-h*a.s)/Math.max(d,2),f=Math.min(1,10/(7+d))*Math.min(1,(66-d)/12);this.playSfx(e,{...o,volume:r*f,pan:u*.93})}buildAmbience(e){this.wind=e.createGain(),this.machinery=e.createGain(),this.wind.gain.value=this.machinery.gain.value=0,this.wind.connect(this.sfxGain),this.machinery.connect(this.sfxGain);let t=this.airFilter=e.createBiquadFilter();t.type="lowpass",t.Q.value=.41,t.frequency.value=710,t.connect(this.wind);let i=(n,r)=>{this.resolve(n).then(o=>{if(!o||this.context!==e||e.state==="closed")return;let a=e.createBufferSource();a.buffer=o,a.loop=!0,a.connect(r),a.start()})};i("wind",t),i("factory",this.machinery)}listen(e,t,i,n,r,o,a=!0){let c=this.listener;if(c.x=e,c.y=t,c.z=i,c.c=Math.cos(n),c.s=Math.sin(n),!this.context||!this.machinery||!this.wind||!this.airFilter)return;let l=this.context.currentTime;if(a&&l<this.ambienceAt)return;this.ambienceAt=l+.05;let h=Ud((r-6)/18);this.wind.gain.setTargetAtTime(a?(o==="void"?.23:.105)+.54*h*h:0,l,.14),this.airFilter.frequency.setTargetAtTime(1100+4700*h,l,.1),this.machinery.gain.setTargetAtTime(a?o==="void"?.04:o==="reactor"?.21:.14:0,l,.24)}};function Fm(s){return new zd(s)}var Hd=5,Pa=11,Ia=Hd*Pa,rh=s=>{let e=Math.sin(23.73*s+32.11)*26241.82;return e-Math.floor(e)},oh=class{debris;dummy=new At;state=Array.from({length:Ia},()=>({pos:new C,vel:new C,spin:new C,size:new C,life:0,bounced:!1}));age=0;floor=0;constructor(e,t){let i=new zt(1,1,1),n=i.getAttribute("uv"),r=i.getAttribute("position");for(let l=0;l<n.count;l++){let h=r.getX(l),d=r.getY(l),u=r.getZ(l);r.setXYZ(l,h*(1-.52*d)+.22*d-.08*u,d*(1+.41*h)+.09*u,u*(1+.36*h)+.17*h*d),n.setXY(l,.12+n.getX(l)*.245,.37+n.getY(l)*.248)}r.needsUpdate=!0,i.computeVertexNormals();let o=t.mesh.material.clone();o.emissive.setHex(16738073),o.metalness=.5,o.roughness=.58,o.emissiveIntensity=0;let a=this.debris=new fn(i,o,Ia);a.name="Fragmentos del blindaje",a.frustumCulled=!1,a.instanceMatrix.setUsage(Qn),a.visible=!1;let c=new re;for(let l=0;l<Ia;l++)a.setColorAt(l,c.setScalar(.4+rh(l+71)*.79));e.add(a)}burst(e,t,i){this.age=0,this.floor=e.cy-e.h*.5;let n=e.w/Pa,r=e.h/Hd,o=e.d,a=i?.45:1,c=Math.abs(t-e.cz)<5,l=Math.sign(t-e.cz)||1;for(let h=0;h<Ia;h++){let d=this.state[h],u=h%Pa-(Pa-1)*.5,f=Math.floor(h/Pa)-(Hd-1)*.5,m=Math.sign(u)||(h%2===0?1:-1),x=Math.max(0,1-(u*u+f*f)/35),p=rh(h+9),g=rh(h+100),b=rh(h+190);d.pos.set(e.cx+(u+p*.34-.17)*n,e.cy+(f+.29*b-.145)*r,e.cz),d.vel.set(m*(1.8+3*p+x*5.2),1+3.7*g+f*.7,l*(c?-1.3-g*4:(b-.67)*8)).multiplyScalar(a),d.spin.set((g-.5)*16,(b-.5)*13,(p-.5)*14).multiplyScalar(a),d.size.set(n*(.29+.66*b),r*(.36+.58*p),o*(.1+g*.32)),d.life=(.67+.5*b)*(i?.63:1),d.bounced=!1}this.debris.visible=!0,this.update(0)}update(e){let t=this.debris;if(!t.visible)return;let i=this.dummy;this.age+=e;let n=this.age;t.material.emissiveIntensity=1.32*Math.exp(-n*31);let r=0;for(let o=0;o<Ia;o++){let a=this.state[o];if(n>=a.life)continue;let{pos:c,vel:l,spin:h,size:d}=a,u=1-qt.smoothstep(n/a.life,.12,1);c.addScaledVector(l,e),c.y-=13.5*e*e,l.y-=27*e;let f=this.floor+d.y*u*.41;c.y<f&&l.y<0&&(c.y=f,l.y=a.bounced?0:-l.y*.26,a.bounced||(l.x*=.53,l.z*=.53,a.bounced=!0)),i.position.copy(c),i.rotation.set(n*h.x,n*h.y,o%4*Math.PI*.5+n*h.z),i.scale.copy(d).multiplyScalar(u),i.updateMatrix(),t.setMatrixAt(r++,i.matrix)}t.count=r,t.instanceMatrix.needsUpdate=!0,r||this.clear()}clear(){this.debris.visible=!1,this.age=0}};var Vb=56,Gb=32,Wb=16,Xb=8,qb=3,Zb=[0,1,2,3,4,5,6,16,17,18,19,20,21,22,23],Yb=[0,1,2,7,8,9,10,16,19,20],zm=[11,12,13,14,15,17,18,22,23];function jb(s,e){let t=[];for(let r=0;r<e;r++)for(let o=0;o<s;o++){let a=new ei(1,1),c=a.attributes.uv,l=o/s+.004,h=(o+1)/s-.004,d=1-r/e-.006,u=1-(r+1)/e+.006;for(let f=0;f<c.count;f++){let m=c.getX(f),x=c.getY(f);c.setXY(f,m<.5?l:h,x<.5?u:d)}c.needsUpdate=!0,t.push(a)}return t}var ah=class{group=new ct;cellGeos;bulletPool=[];scorchPool=[];railPool=[];bulletIdx=0;scorchIdx=0;railIdx=0;up=new C(0,0,1);tmpQuat=new Si;spinQuat=new Si;constructor(e,t,i){this.group.name="ImpactDecals",e.add(this.group),this.cellGeos=jb(Xb,qb);let n=new rt({map:i,transparent:!0,opacity:.94,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r=new rt({map:t,transparent:!0,opacity:.94,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new rt({map:i,color:10347775,transparent:!0,opacity:.96,alphaTest:.02,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),a=(c,l,h)=>{for(let d=0;d<c;d++){let u=new se(this.cellGeos[d%this.cellGeos.length],l);u.visible=!1,u.renderOrder=2,this.group.add(u),h.push({mesh:u})}};a(Vb,n,this.bulletPool),a(Gb,r,this.scorchPool),a(Wb,o,this.railPool)}spawn(e,t,i,n,r){if(r&&!r.active)return;let o,a=n??.52,c=0;if(i==="scorch")o=this.scorchPool[this.scorchIdx%this.scorchPool.length],this.scorchIdx++,a=n??2.45+Math.random()*.72,c=Math.floor(Math.random()*this.cellGeos.length);else if(i==="rail")o=this.railPool[this.railIdx%this.railPool.length],this.railIdx++,a=n??1.05+Math.random()*.25,c=zm[Math.floor(Math.random()*zm.length)];else{o=this.bulletPool[this.bulletIdx%this.bulletPool.length],this.bulletIdx++,a=n??.48+Math.random()*.22;let u=n!==void 0&&n<=.36?Yb:Zb;c=u[Math.floor(Math.random()*u.length)]}o.mesh.geometry=this.cellGeos[c];let l=t.lengthSq()>.001?t.clone().normalize():new C(0,1,0),h=r&&r.kind!=="solid",d=h?r.mesh:this.group;if(o.mesh.parent!==d&&d.add(o.mesh),o.mesh.position.copy(e).addScaledVector(l,.009+Math.random()*.003),h&&o.mesh.position.sub(r.mesh.position),r){let u=Math.min(Math.abs(l.x)>.5?1/0:r.w*.5-Math.abs(e.x-r.cx),Math.abs(l.y)>.5?1/0:r.h*.5-Math.abs(e.y-r.cy),Math.abs(l.z)>.5?1/0:r.d*.5-Math.abs(e.z-r.cz));if(a=Math.min(a,u*1.42),a<.05){o.mesh.visible=!1;return}}Math.abs(l.dot(this.up))>.999?this.tmpQuat.setFromAxisAngle(new C(0,1,0),l.z<0?Math.PI:0):this.tmpQuat.setFromUnitVectors(this.up,l),this.spinQuat.setFromAxisAngle(l,Math.random()*Math.PI*2),o.mesh.quaternion.copy(this.spinQuat).multiply(this.tmpQuat),o.mesh.scale.set(a,a,1),o.mesh.visible=!0}clear(){for(let e of this.bulletPool)e.mesh.visible=!1;for(let e of this.scorchPool)e.mesh.visible=!1;for(let e of this.railPool)e.mesh.visible=!1}};var Kb={menu:"bgm_menu.mp3",foundry:"mix/foundry.mp3",spire:"mix/spire.mp3",void:"mix/void.mp3",reactor:"mix/reactor.mp3",citadel:"mix/citadel.mp3"},lh=class{constructor(e){this.audio=e}audio;current="menu";deck=null;volume=.55;muted=!1;paused=!1;intensity=.38;master=null;tone=null;nextMix=0;lastIntensity=-1;getTrackId(){return this.current}getIntensity(){return this.intensity}setMuted(e){this.muted=e,this.mix()}setVolume(e){this.volume=e,this.mix()}setPaused(e){this.paused=e,this.mix()}setIntensity(e,t){this.intensity+=(e-this.intensity)*(1-Math.exp(-t*2.9));let i=this.audio.context?.currentTime??0;i>this.nextMix&&Math.abs(this.lastIntensity-this.intensity)>.009&&(this.nextMix=i+.12,this.mix())}mix(){let e=this.audio.context?.currentTime??0;if(!this.master||!this.tone)return;this.lastIntensity=this.intensity;let t=this.muted?0:sh(this.volume)*(this.paused?.32:.93+.37*this.intensity);this.master.gain.setTargetAtTime(t,e,.075),this.tone.frequency.setTargetAtTime(this.paused?1100:11200+this.intensity*8e3,e,.16)}startIfUnlocked(){let e=this.audio.context;!e||!this.audio.bgmGain||(this.master||(this.master=e.createGain(),this.master.gain.value=0,this.tone=e.createBiquadFilter(),this.tone.type="lowpass",this.tone.Q.value=.24,this.tone.connect(this.master).connect(this.audio.bgmGain),this.mix()),this.deck?this.deck.element.paused&&this.deck.element.play().catch(()=>{}):this.transition(this.current))}setTrack(e){e===this.current&&this.deck||(this.current=e,this.intensity=e==="menu"?.38:.56,this.master&&this.transition(e),this.mix())}transition(e){let t=this.audio.context;if(!t||!this.tone)return;let i=new Audio;i.preload="auto",i.loop=!0;let n=t.createMediaElementSource(i),r=t.createGain();r.gain.value=0,n.connect(r).connect(this.tone);let o=this.deck,a=this.deck={track:e,element:i,source:n,gain:r},c=e==="menu"||o?.track==="menu"?.8:1.55,l=t.currentTime;if(r.gain.setValueAtTime(0,l),r.gain.linearRampToValueAtTime(1,l+c),o){let d=o.gain.gain,u=d.value;d.cancelScheduledValues(l),d.setValueAtTime(u,l),d.linearRampToValueAtTime(0,l+c),window.setTimeout(()=>{o.element.pause(),o.element.removeAttribute("src"),o.element.load(),o.source.disconnect(),o.gain.disconnect()},c*1e3+90)}let h=(d=!1)=>{this.deck===a&&(i.src=Pn("assets/audio/"+(d?"bgm_arena.mp3":Kb[e])),i.play().catch(u=>{this.deck!==a||u.name==="AbortError"||u.name==="NotAllowedError"||(!d&&e!=="menu"?h(!0):console.warn("Pista sin reproducir",e,u.message))}))};h()}};var Hm={portal_active:{url:"assets/audio/vo_portal_1.mp3",transcript:"¡Portal activado!"},portal_sector:{url:"assets/audio/vo_portal_2.mp3",transcript:"¡Sector completado!"},portal_jump:{url:"assets/audio/vo_portal_3.mp3",transcript:"¡Salto dimensional!"},crit_damage:{url:"assets/audio/vo_crit_1.mp3",transcript:"¡Daño crítico!"},crit_integrity:{url:"assets/audio/vo_crit_2.mp3",transcript:"¡Integridad baja!"},crit_armor:{url:"assets/audio/vo_crit_3.mp3",transcript:"¡Alerta de blindaje!"}},Om=["portal_active","portal_jump","portal_sector"],km=["portal_sector","portal_jump"],Vm=["crit_damage","crit_integrity","crit_armor"],Jb=2200,$b=6500,ch=class{audio;ctx=null;graphReady=!1;radioInput=null;highpass=null;lowpass=null;presencePeak=null;gritShaper=null;compressor=null;masterGain=null;serial=0;active=new Set;rawBytes=new Map;decoding=new Map;portalIdx=0;zoneIdx=0;critIdx=0;lastPortalAt=-1/0;lastCritAt=-1/0;lastTranscript="";constructor(e){this.audio=e}getLastTranscript(){return this.lastTranscript}async preload(){let e=Object.entries(Hm);await Promise.all(e.map(async([t,i])=>{try{let n=await fetch(Pn(i.url));if(!n.ok)return;let r=await n.arrayBuffer();this.rawBytes.set(t,r),this.ctx&&this.decodeVoice(t)}catch{}}))}warmDecode(){if(this.ensureGraph(),!!this.ctx){this.audio.resolve("radio");for(let e of this.rawBytes.keys())this.decodeVoice(e)}}stop(){this.serial++;for(let e of this.active)e.stop();this.active.clear(),this.lastTranscript=""}resetCooldowns(){this.stop(),this.lastPortalAt=-1/0,this.lastCritAt=-1/0}playPortalAlert(e){let t=performance.now();if(t-this.lastPortalAt<Jb)return;this.lastPortalAt=t;let i=e?km[this.zoneIdx++%km.length]:Om[this.portalIdx++%Om.length];this.transmit(i,"portal")}playCriticalDamageAlert(){let e=performance.now();if(e-this.lastCritAt<$b)return;this.lastCritAt=e;let t=Vm[this.critIdx++%Vm.length];this.transmit(t,"critical")}transmit(e,t){this.stop();let i=this.serial;if(this.lastTranscript=Hm[e].transcript,this.audio.isMuted())return;this.ensureGraph();let n=this.ctx,r=this.radioInput;!n||!r||Promise.all([this.decodeVoice(e),this.audio.resolve("radio")]).then(([o,a])=>{if(this.serial!==i||this.audio.isMuted()||n.state==="closed")return;let c=n.currentTime+.01,l=(d,u,f,m,x=0,p=d.duration)=>{let g=n.createBufferSource(),b=n.createGain();g.buffer=d,g.playbackRate.value=m,b.gain.setValueAtTime(f,u);let E=u+Math.min(p,d.duration-x)/m;return b.gain.setValueAtTime(f,Math.max(u,E-.016)),b.gain.linearRampToValueAtTime(0,E),g.connect(b).connect(r),this.active.add(g),g.onended=()=>{this.active.delete(g),g.disconnect(),b.disconnect()},g.start(u,x,p),E};if(a&&l(a,c,.34,t==="critical"?1.22:1,0,.126),!o)return;let h=l(o,c+.09,.84,t==="critical"?1.04:1.01);this.audio.radio(h-c+.12),a&&l(a,h-.02,.27,1.1,.25,.14)})}decodeVoice(e){let t=this.decoding.get(e);if(t)return t;let i=this.rawBytes.get(e);if(!this.ctx||!i)return Promise.resolve(null);let n=this.ctx.decodeAudioData(i.slice(0)).catch(()=>null);return this.decoding.set(e,n),n}ensureGraph(){if(this.graphReady)return;let e=this.audio.context,t=this.audio.voiceGain;!e||!t||(this.ctx=e,this.radioInput=e.createGain(),this.radioInput.gain.value=1,this.highpass=e.createBiquadFilter(),this.highpass.type="highpass",this.highpass.frequency.value=360,this.highpass.Q.value=.85,this.lowpass=e.createBiquadFilter(),this.lowpass.type="lowpass",this.lowpass.frequency.value=2850,this.lowpass.Q.value=1.1,this.presencePeak=e.createBiquadFilter(),this.presencePeak.type="peaking",this.presencePeak.frequency.value=1550,this.presencePeak.Q.value=1.4,this.presencePeak.gain.value=5.5,this.gritShaper=e.createWaveShaper(),this.gritShaper.oversample="2x",this.gritShaper.curve=Qb(6.5),this.compressor=e.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=8,this.compressor.ratio.value=6,this.compressor.attack.value=.004,this.compressor.release.value=.12,this.masterGain=e.createGain(),this.masterGain.gain.value=.96,this.radioInput.connect(this.highpass),this.highpass.connect(this.lowpass),this.lowpass.connect(this.presencePeak),this.presencePeak.connect(this.gritShaper),this.gritShaper.connect(this.compressor),this.compressor.connect(this.masterGain),this.masterGain.connect(t),this.graphReady=!0)}dispose(){this.stop();try{this.radioInput?.disconnect(),this.highpass?.disconnect(),this.lowpass?.disconnect(),this.presencePeak?.disconnect(),this.gritShaper?.disconnect(),this.compressor?.disconnect(),this.masterGain?.disconnect()}catch{}this.graphReady=!1}};function Qb(s){let t=new Float32Array(new ArrayBuffer(1024));for(let i=0;i<256;i++){let n=i*2/256-1;t[i]=Math.tanh((n+.06*n*n)*s)/Math.tanh(s)}return t}var Gm=()=>new Promise(s=>requestAnimationFrame(()=>s()));async function eM(s){let e=s.getContext();if(!e.fenceSync)return;let t=e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE,0);if(!t)return;let i=performance.now();e.flush();try{for(;!e.isContextLost()&&performance.now()-i<12e3&&e.clientWaitSync(t,0,0)===e.TIMEOUT_EXPIRED;)await Gm()}finally{e.deleteSync(t)}}async function Wm({renderer:s,scene:e,camera:t,composer:i,deferredObjects:n,status:r,lowMemory:o}){let a=new ct;for(let f of n)f.parent||(f.position.set(0,2.25,-2),a.add(f));a.visible=!1,e.add(a);let c=s.getRenderTarget(),l=new Kt(96,64,{type:i.readBuffer.texture.type}),h=s.shadowMap.autoUpdate,d=[],u=new Set;try{s.setRenderTarget(i.readBuffer),await s.compileAsync(e,t),s.setRenderTarget(c),i.render(),r?.("Preparando arsenal"),await Gm(),s.shadowMap.autoUpdate=!1,e.traverse(f=>{d.push([f,f.visible,f.frustumCulled]);let m=f;if(f.visible=!0,!m.material)return;let p=(Array.isArray(m.material)?m.material:[m.material]).map(g=>g.uuid).join(",")+"/"+m.geometry?.id;if(u.has(p)){f.visible=!1;return}if(u.add(p),o&&Math.abs(f.position.z)>110){f.visible=!1;return}f.frustumCulled=!1}),s.setRenderTarget(l),s.render(e,t),r?.("Ajustando sistemas"),await eM(s)}finally{for(let[f,m,x]of d)f.visible=m,f.frustumCulled=x;s.shadowMap.autoUpdate=h,s.setRenderTarget(c),e.remove(a),a.clear(),l.dispose()}}var tM={blaster:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 7h18l6 3-6 3H12l-2 6H6l1.5-6H2V7z"/>
    <line x1="25" y1="10" x2="31" y2="10"/>
    <circle cx="11" cy="10" r="1.5" fill="currentColor"/>
  </svg>`,shotgun:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 12l4-4h22v3H14l-3 5H7l1-4H2z"/>
    <line x1="12" y1="11" x2="25" y2="11"/>
    <rect x="14" y="11" width="7" height="3" rx="0.5"/>
  </svg>`,rocket:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="2" y="6" width="19" height="9" rx="1.5"/>
    <path d="M21 6l8 4.5-8 4.5"/>
    <line x1="7" y1="15" x2="7" y2="20"/>
    <line x1="15" y1="15" x2="15" y2="19"/>
    <line x1="6" y1="10.5" x2="17" y2="10.5"/>
  </svg>`,railgun:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <path d="M2 8h25M2 14h22"/>
    <rect x="3" y="6" width="9" height="10" rx="1"/>
    <path d="M24 4l5 7-5 7"/>
    <line x1="14" y1="11" x2="23" y2="11" stroke-dasharray="2 2"/>
  </svg>`,grenade:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="3" y="8" width="8" height="6" rx="1"/>
    <circle cx="15" cy="11" r="4.5"/>
    <path d="M19.5 8h9.5v6h-9.5"/>
    <line x1="7" y1="14" x2="6" y2="19"/>
  </svg>`,chaingun:`<svg viewBox="0 0 32 22" width="30" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">
    <rect x="2" y="6" width="11" height="10" rx="1"/>
    <line x1="13" y1="7" x2="30" y2="7"/>
    <line x1="13" y1="11" x2="30" y2="11"/>
    <line x1="13" y1="15" x2="30" y2="15"/>
    <line x1="25" y1="5" x2="25" y2="17"/>
  </svg>`},iM={blaster:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 6h14l4 2-4 2H9l-2 4H4l1-4H2V6z"/><line x1="19" y1="8" x2="23" y2="8"/></svg>',shotgun:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 10l3-4h17v3H11l-2 4H6l1-3H2z"/><rect x="11" y="9" width="6" height="2.5"/></svg>',rocket:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="14" height="6" rx="1"/><path d="M16 5l5 3-5 3"/><line x1="5" y1="11" x2="5" y2="14"/></svg>',railgun:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 7h19M2 10h16"/><rect x="3" y="5" width="7" height="6"/><path d="M18 4l3 4-3 4"/></svg>',grenade:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="6" height="4"/><circle cx="11.5" cy="8" r="3.5"/><path d="M15 6h7v4h-7"/></svg>',chaingun:'<svg class="wep-mini-icon" viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="8" height="8"/><line x1="10" y1="5.5" x2="22" y2="5.5"/><line x1="10" y1="8" x2="22" y2="8"/><line x1="10" y1="10.5" x2="22" y2="10.5"/></svg>'},nM={wuschelkopf:`<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
    <path d="M9 1.5L3 4v4.6c0 3.7 2.6 6.8 6 7.9 3.4-1.1 6-4.2 6-7.9V4L9 1.5z"/>
  </svg>`,ospen:`<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
    <path d="M10.5 1.5L3.5 10h5l-1 6.5L14.5 8h-5l1-6.5z"/>
  </svg>`,crisnow:`<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8">
    <circle cx="9" cy="9" r="5.5"/>
    <line x1="9" y1="1.5" x2="9" y2="5"/>
    <line x1="9" y1="13" x2="9" y2="16.5"/>
    <line x1="1.5" y1="9" x2="5" y2="9"/>
    <line x1="13" y1="9" x2="16.5" y2="9"/>
  </svg>`,nocode:`<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">
    <path d="M9 1.5L11.2 6.8 16.5 9l-5.3 2.2L9 16.5l-2.2-5.3L1.5 9l5.3-2.2L9 1.5z"/>
  </svg>`},sM={wuschelkopf:"🛡",ospen:"⚡",crisnow:"◎",nocode:"✦"},uh=class{constructor(e){this.cb=e;for(let i of document.querySelectorAll(".mode-picker button"))i.onclick=()=>e.onSelectMode(i.dataset.mode);document.getElementById("btn-restart").onclick=()=>e.onRestart(),document.getElementById("btn-continue-route").onclick=()=>e.onContinueRoute();for(let i of this.runnerCards)i.addEventListener("click",()=>{let n=i.dataset.runner;this.cb.onSelectRunner(n)});for(let i of this.worldCards)i.addEventListener("click",()=>{let n=i.dataset.zone;this.cb.onSelectZone(n)});let t=()=>{this.ready&&!this.btnStart.disabled&&this.cb.onStart()};this.btnStart.addEventListener("click",t),this.btnWorldsPlay?.addEventListener("click",t),this.btnRunnersPlay?.addEventListener("click",t),document.getElementById("btn-open-worlds")?.addEventListener("click",()=>this.setMenuView("worlds")),document.getElementById("btn-open-runners")?.addEventListener("click",()=>this.setMenuView("runners")),document.getElementById("btn-worlds-back")?.addEventListener("click",()=>this.setMenuView("home")),document.getElementById("btn-runners-back")?.addEventListener("click",()=>this.setMenuView("home")),document.getElementById("btn-worlds-to-runners")?.addEventListener("click",()=>this.setMenuView("runners")),document.getElementById("btn-runners-to-worlds")?.addEventListener("click",()=>this.setMenuView("worlds")),document.getElementById("btn-open-settings")?.addEventListener("click",()=>{this.settingsOverlay.classList.add("visible"),this.titleOverlay.inert=!0}),document.getElementById("btn-close-settings")?.addEventListener("click",()=>{this.closeSettings()}),document.getElementById("btn-resume")?.addEventListener("click",()=>this.cb.onResume()),document.getElementById("btn-respawn")?.addEventListener("click",()=>this.cb.onRespawn()),document.getElementById("btn-menu")?.addEventListener("click",()=>this.cb.onMenu()),document.getElementById("btn-play-again")?.addEventListener("click",()=>this.cb.onPlayAgain()),document.getElementById("btn-vic-menu")?.addEventListener("click",()=>this.cb.onMenu()),document.getElementById("btn-pause")?.addEventListener("click",()=>this.cb.onPauseClick()),document.getElementById("btn-hud-settings")?.addEventListener("click",()=>this.cb.onPauseClick()),this.btnMute.addEventListener("click",()=>{this.setMuted(this.cb.onToggleMute())}),this.refreshSettings=Lm(i=>this.cb.onSettingsChange(i)),this.rebuildWeaponBar(ti.wuschelkopf.weapons),aM()}cb;hud=document.getElementById("hud");titleOverlay=document.getElementById("title-overlay");pauseOverlay=document.getElementById("pause-overlay");settingsOverlay=document.getElementById("settings-overlay");victoryOverlay=document.getElementById("victory-overlay");btnStart=document.getElementById("btn-start");btnWorldsPlay=document.getElementById("btn-worlds-play");btnRunnersPlay=document.getElementById("btn-runners-play");btnMute=document.getElementById("btn-mute");screenFlash=document.getElementById("screen-flash");sniperScope=document.getElementById("sniper-scope");crosshairWrap=document.getElementById("crosshair-wrap");zoneBanner=document.getElementById("zone-banner");pointerHint=document.getElementById("pointer-hint");hitmarker=document.getElementById("hitmarker");elZoneKicker=document.getElementById("hud-zone-kicker");elZoneName=document.getElementById("hud-zone-name");elCpText=document.getElementById("hud-cp-text");elTimer=document.getElementById("hud-timer");elSpeed=document.getElementById("hud-speed");elHealthPlate=document.getElementById("hud-health-plate");elRunnerEmblem=document.getElementById("hud-runner-emblem");elRunnerName=document.getElementById("hud-runner-name");elRunnerBadge=document.getElementById("hud-runner-badge");elHp=document.getElementById("hud-hp");elHpMax=document.getElementById("hud-hp-max");elHpLabel=document.getElementById("hud-hp-label");elHpBar=document.getElementById("hud-hp-bar");elAbilityPlate=document.getElementById("hud-ability-plate");elAbilityIcon=document.getElementById("hud-ability-icon");elAbilityName=document.getElementById("hud-ability-name");elAbilityStatus=document.getElementById("hud-ability-status");elAbilityBar=document.getElementById("hud-ability-bar");elZoomPill=document.getElementById("hud-zoom-pill");elScopeTag=document.getElementById("scope-tag");elScopeZoomSteps=Array.from(document.querySelectorAll(".scope-zoom-step"));elAbilityToast=document.getElementById("ability-toast");elAbilityToastIcon=document.getElementById("ability-toast-icon");elAbilityToastText=document.getElementById("ability-toast-text");elRightCluster=document.getElementById("hud-right-cluster");elWeaponBar=document.getElementById("weapon-bar");elActiveWeapon=document.getElementById("hud-active-weapon");elWepIcon=document.getElementById("hud-wep-icon");elWepType=document.getElementById("hud-wep-type");elWepName=document.getElementById("hud-wep-name");elAmmoVal=document.getElementById("hud-ammo-val");elAmmoState=document.getElementById("hud-ammo-state");elWepChargeBar=document.getElementById("hud-wep-charge-bar");elHint=document.getElementById("hint-bar");elHomeZonePill=document.getElementById("home-zone-pill");elHomeRunnerPill=document.getElementById("home-runner-pill");elWorldsRunnerLabel=document.getElementById("worlds-runner-label");elRunnersZoneLabel=document.getElementById("runners-zone-label");elVicTime=document.getElementById("vic-time");elVicRunner=document.getElementById("vic-runner");elVicKills=document.getElementById("vic-kills");refreshSettings;wepSlots=[];cdBars=[];currentLoadout=[];runnerCards=Array.from(document.querySelectorAll(".runner-card"));worldCards=Array.from(document.querySelectorAll(".world-card"));menuView="home";ready=!1;routeAction="INICIAR CAMPAÑA";bannerTimer=0;hitmarkerTimer=0;flashTimer=0;abilityToastTimer=0;abilityProcTimer=0;hpHitTimer=0;lastHp=-1;lastWeaponId=null;isCoarse=window.matchMedia("(pointer: coarse)").matches;rebuildWeaponBar(e){if(e.length===this.currentLoadout.length&&e.every((i,n)=>i===this.currentLoadout[n])){this.syncActiveWeaponDisplay(e[0]);for(let i=0;i<this.wepSlots.length;i++)this.wepSlots[i].classList.toggle("active",i===0),this.cdBars[i].style.width="100%";return}this.currentLoadout=[...e];let t=e.length>3;this.elRightCluster.classList.toggle("wide-arsenal",t),this.elWeaponBar.classList.toggle("slots-4",e.length===4),this.elWeaponBar.classList.toggle("slots-5",e.length>=5),this.elWeaponBar.innerHTML="",this.wepSlots=[],this.cdBars=[],e.forEach((i,n)=>{let r=Oi[i],o=document.createElement("button");o.className=n===0?"wep-slot active":"wep-slot",o.dataset.wep=String(n),o.style.setProperty("--slot-color",r.colorHex),o.innerHTML=`
        <div class="wep-slot-top">
          <span class="wep-key">${n+1}</span>
          ${iM[i]}
        </div>
        <div class="wep-name">${r.shortName}</div>
        <div class="wep-cd-track"><div class="wep-cd-fill" id="cd-bar-${n}"></div></div>
      `,o.addEventListener("click",()=>this.cb.onSwitchWeapon(n)),this.elWeaponBar.appendChild(o),this.wepSlots.push(o),this.cdBars.push(o.querySelector(".wep-cd-fill"))}),this.lastWeaponId=null,e.length>0&&this.syncActiveWeaponDisplay(e[0])}padMode=!1;setInputMode(e,t,i){this.padMode=e,document.body.classList.toggle("pad-controls",e),this.showStartGuide(),this.setZoomed(t,i),e&&this.setPointerHintVisible(!1)}setZoomed(e,t=0){let i=Math.max(0,Math.min(Di.length-1,t)),n=Di[i];this.sniperScope.classList.toggle("active",e),this.crosshairWrap.style.opacity=e?"0":"1",this.elZoomPill.classList.toggle("active",e);let r=this.padMode?"Y":this.isCoarse?"MIRA":"RUEDA",o=n.label+" ("+(i+1)+"/"+Di.length+")";this.elZoomPill.textContent=e?"ZOOM "+o+" · "+r:this.padMode?"LT · MIRA　 Y · AUMENTO":"CLIC DER. / Z · MIRA　 RUEDA · AUMENTO",this.elScopeTag&&(this.elScopeTag.textContent="ÓPTICA TÁCTICA "+o+" · "+r+" PARA CAMBIAR"),this.elScopeZoomSteps.forEach((a,c)=>{a.classList.toggle("active",c===i)})}getMenuView(){return this.menuView}isSettingsOpen(){return this.settingsOverlay.classList.contains("visible")}closeSettings(){this.settingsOverlay.classList.remove("visible"),this.titleOverlay.inert=!1}setMenuView(e){this.menuView=e,this.titleOverlay.dataset.view=e,this.cb.onMenuViewChange(e)}setMuted(e){this.btnMute.textContent=e?"🔇":"🔊",this.btnMute.title=e?"Activar sonido":"Silenciar sonido",this.btnMute.setAttribute("aria-pressed",String(e))}graphicsDialog;graphicsUnavailable(e){if(!e){this.graphicsDialog?.close(),this.graphicsDialog?.remove(),this.graphicsDialog=void 0;return}if(this.graphicsDialog)return;let t=this.graphicsDialog=document.createElement("dialog");t.id="graphics-recovery",t.setAttribute("aria-labelledby","graphics-title"),t.innerHTML='<h2 id="graphics-title">Recuperando la imagen</h2><p>El motor 3D se ha detenido. Podrás continuar en cuanto vuelva la imagen.</p><div hidden><p>Si la imagen sigue sin volver, puedes recargar el juego. Perderás la carrera actual.</p><button class="btn-primary" type="button">RECARGAR JUEGO</button></div>',t.oncancel=i=>i.preventDefault(),t.querySelector("button").onclick=()=>location.reload(),document.body.append(t),t.showModal(),setTimeout(()=>{t.open&&(t.querySelector("div").hidden=!1)},8e3)}loading(e,t,i){let n=document.getElementById("load-status");!n||this.ready||(n.textContent=e.toUpperCase()+(t&&i?" · "+t+" / "+i:"…"),t&&i?n.style.setProperty("--loaded",(100*t/i).toFixed(1)+"%"):n.style.removeProperty("--loaded"))}setReady(){this.ready=!0,this.btnStart.disabled=!1,this.btnStart.dataset.gate="ready",this.btnStart.textContent="JUGAR",this.btnWorldsPlay&&(this.btnWorldsPlay.textContent=this.routeAction,this.btnWorldsPlay.disabled=!1),this.btnRunnersPlay&&(this.btnRunnersPlay.textContent="JUGAR AHORA",this.btnRunnersPlay.disabled=!1)}syncSettings(e){this.refreshSettings(e)}setSelectedZone(e){let t=Ni[e];if(t){this.elHomeZonePill&&(this.elHomeZonePill.textContent=`ZONA ${t.index} • ${t.name.toUpperCase()}`,this.elHomeZonePill.style.setProperty("--pill-color",t.accentHex)),this.elRunnersZoneLabel&&(this.elRunnersZoneLabel.textContent=`ZONA ${t.index} • ${t.name.toUpperCase()}`);for(let i of this.worldCards)i.classList.toggle("selected",i.dataset.zone===e)}}setSelectedRunner(e){let t=ti[e];document.documentElement.style.setProperty("--accent",t.accentHex),document.documentElement.style.setProperty("--accent-glow",`${t.accentHex}73`),this.elRunnerName.textContent=t.name.toUpperCase(),this.elRunnerEmblem.textContent=sM[e],this.elRunnerBadge.textContent=t.badgeText,this.elHpMax.textContent=`/ ${t.maxHp}`,this.elAbilityIcon.innerHTML=nM[e],this.elAbilityName.textContent=t.abilityName,this.elAbilityStatus.textContent=t.badgeText,this.elZoomPill.classList.toggle("visible",t.hasZoom),this.lastHp=t.maxHp,this.rebuildWeaponBar(t.weapons),this.elHomeRunnerPill&&(this.elHomeRunnerPill.textContent=t.name.toUpperCase(),this.elHomeRunnerPill.style.setProperty("--pill-color",t.accentHex)),this.elWorldsRunnerLabel&&(this.elWorldsRunnerLabel.textContent=t.name.toUpperCase());for(let i of this.runnerCards)i.classList.toggle("selected",i.dataset.runner===e)}setScreen(e){this.titleOverlay.classList.toggle("visible",e==="title"),this.pauseOverlay.classList.toggle("visible",e==="paused"),this.victoryOverlay.classList.toggle("visible",e==="gameover"),this.hud.classList.toggle("visible",e==="playing"),e!=="title"&&this.closeSettings(),e!=="playing"&&(this.elAbilityToast.classList.remove("show"),this.abilityToastTimer=0,this.setZoomed(!1))}intro=document.getElementById("race-start");delta=document.getElementById("race-delta");fill=document.getElementById("route-fill");race=null;lastProgress=-1;lastSegment="";splitTime=0;hudStarted=!1;setRoute(e,t,i,n){let r=rr[e].label.toUpperCase();for(let a of document.querySelectorAll(".mode-picker button"))a.setAttribute("aria-pressed",String(e===a.dataset.mode));document.getElementById("mode-hint").textContent=rr[e].hint;for(let a of this.worldCards){let c=a.dataset.zone,l=n.best(e,c,i),h=a.querySelector(".wc-record");h.textContent=e==="practice"?"SIN ENEMIGOS":l?"MEJOR  "+lo(l,!0):"SIN MARCA",a.setAttribute("aria-pressed",String(c===t))}for(let a of this.runnerCards)a.setAttribute("aria-pressed",String(a.dataset.runner===i));let o=["FUNDICIÓN","AGUJA","VACÍO","REACTOR","CIUDADELA"][Ni[t].index-1];this.elHomeZonePill&&(this.elHomeZonePill.textContent=r+" · "+o),this.elRunnersZoneLabel&&(this.elRunnersZoneLabel.textContent=r+" · "+o),this.routeAction=e==="practice"?"PRACTICAR":e==="trial"?"CORRER AHORA":"INICIAR CAMPAÑA",this.ready&&this.btnWorldsPlay&&(this.btnWorldsPlay.textContent=this.routeAction)}prepareHud(e){this.hud.classList.toggle("preparing",e),this.hud.inert=e}practiceStart=0;practicePanel(e,t){let i=document.getElementById("practice-tab"),n=document.getElementById("practice-stages"),r=i.parentElement,o=e.mode==="practice";if(this.practiceStart=t,r.classList.toggle("has-practice",o),i.hidden=!o,n.replaceChildren(),!o){n.hidden||r.querySelector("button").click();return}let a=["Plataformas y blindaje","Salto sobre la colada","Láser y primer puente","Túnel láser","Torres de impulso","Doble cierre","Cornisa y plataformas","Blindaje de obsidiana","Ascenso al Reactor","Compuertas y elevadores","Prensa móvil","Conducto de plasma","Deslizamiento y salto","Barrera blindada","Impulso final"];for(let c=0;c<3;c++){let l=e.start+c,h=document.createElement("button");h.type="button",h.dataset.stage=String(c),h.setAttribute("aria-pressed",String(c===t)),h.innerHTML="<span>0"+(c+1)+"</span><strong>"+a[l]+"</strong><small>INICIAR →</small>",h.addEventListener("click",()=>this.cb.onPracticeFrom(c)),n.append(h)}i.click()}beginRace(e,t=0){this.practicePanel(e,t),this.race=e,this.hudStarted=!1,document.getElementById("attack-direction").getAnimations().forEach(i=>i.cancel()),this.elAbilityToastText.textContent="",this.elAbilityToastIcon.textContent="",this.elAbilityToast.getAnimations().forEach(i=>i.cancel()),this.zoneBanner.textContent="",this.lastSegment="",this.lastProgress=-1,this.lastHp=-1,this.hitmarker.classList.remove("active","crit"),this.hitmarkerTimer=0,this.screenFlash.style.opacity="0",this.flashTimer=0,this.elAbilityToast.classList.remove("show"),this.abilityToastTimer=0,this.intro.hidden=!1,this.delta.hidden=!0,this.splitTime=0,this.zoneBanner.classList.remove("show"),this.bannerTimer=0,this.elHealthPlate.classList.remove("hp-hit"),this.elAbilityPlate.classList.remove("proc"),this.abilityProcTimer=0,this.showStartGuide()}showStartGuide(){let e=this.padMode;this.intro.innerHTML=this.isCoarse&&!e?"<b>IZQUIERDA</b> Mover　<b>DERECHA</b> Apuntar":e?"<b>LS</b> Mover　<b>A</b> Saltar　<b>RT</b> Disparar　<b>B</b> Deslizar":"<b>WASD</b> Mover　<b>ESPACIO</b> Saltar　<b>CLIC</b> Disparar　<b>C</b> Deslizar"}updateProgress(e,t,i,n,r){e.started&&!this.hudStarted&&(this.hudStarted=!0,this.intro.hidden=!0);let o=t+"_"+n+"_"+r;if(o!==this.lastSegment){let h=Math.min(t+1,e.finish)-e.start;this.elCpText.textContent="Tramo "+h+" / "+(e.finish-e.start)+(e.mode==="practice"?"":"　"+n+" "+(n===1?"baja":"bajas")),this.lastSegment=o}let a=-Nt[e.start].z,c=-Nt[e.finish].z,l=Math.round(1e3*Math.max(0,Math.min(1,(i-a)/(c-a))));l!==this.lastProgress&&(this.fill.style.transform="scaleX("+l/1e3+")",this.lastProgress=l)}setSplit(e){this.delta.hidden=e===null,e!==null&&(this.splitTime=2.35,this.delta.style.color=e<=0?"#5affc0":"#ff9657",this.delta.textContent=(e>0?"+":"−")+Math.abs(e).toFixed(2)+" s")}setZone(e,t,i,n){let r=Ni[e],o=this.race?.mode??"campaign";this.elZoneKicker.textContent=rr[o].label.toUpperCase()+"  /  ZONA 0"+r.index,this.elZoneName.textContent=r.name,this.race&&this.updateProgress(this.race,t,-Nt[t].z,0,0),n&&this.race?.started&&this.showBanner("0"+r.index+"　"+r.name.toUpperCase(),1.8)}setHint(e){Ri(this.elHint,e)}showBanner(e,t=2.5){this.zoneBanner.textContent=e,this.zoneBanner.classList.add("show"),this.bannerTimer=t}showAbilityNotice(e,t="✦",i,n=1.65){i?(this.elAbilityToast.style.setProperty("--toast-color",i),this.elAbilityToast.style.setProperty("--toast-glow",`${i}73`)):(this.elAbilityToast.style.removeProperty("--toast-color"),this.elAbilityToast.style.removeProperty("--toast-glow")),this.elAbilityToastIcon.textContent=t,this.elAbilityToastText.textContent=e,this.elAbilityToast.classList.add("show"),this.abilityToastTimer=n,this.pulseAbilityPlate(Math.min(n,.9))}pulseAbilityPlate(e=.65){this.elAbilityPlate.classList.add("proc"),this.abilityProcTimer=Math.max(this.abilityProcTimer,e)}flashScreen(e,t=.22){this.screenFlash.style.background=e,this.screenFlash.style.opacity="0.28",this.flashTimer=t}showAttackDirection(e){let t=document.getElementById("attack-direction");t.style.transform="translate(-50%,-50%) rotate("+e+"rad)",t.getAnimations().forEach(i=>i.cancel()),t.animate([{opacity:.98},{opacity:.87,offset:.32},{opacity:0}],{duration:690})}triggerHitmarker(e=!1){this.hitmarker.classList.add("active"),this.hitmarker.classList.toggle("crit",e),this.hitmarkerTimer=e?.19:.14}setPointerHintVisible(e){this.pointerHint.classList.toggle("show",e&&!this.isCoarse&&!this.padMode)}syncActiveWeaponDisplay(e){if(e===this.lastWeaponId)return;this.lastWeaponId=e;let t=Oi[e];this.elActiveWeapon.style.setProperty("--wep-color",t.colorHex),this.elWepIcon.innerHTML=tM[e],this.elWepType.textContent=t.ammoLabel,this.elWepName.textContent=t.name}updateHUD(e,t,i,n,r,o,a,c,l,h,d){this.splitTime>0&&(this.splitTime-=e)<=0&&(this.delta.hidden=!0);let u=Math.max(0,Math.ceil(i));this.lastHp>=0&&u<this.lastHp&&(this.elHealthPlate.classList.add("hp-hit"),this.hpHitTimer=.16),this.lastHp=u,Ri(this.elHp,String(u)),Ri(this.elHpMax,`/ ${n}`);let f=Math.max(0,Math.min(100,i/Math.max(1,n)*100));this.elHpBar.style.width=`${f}%`;let m=f<30,x=!m&&f<60;if(this.elHealthPlate.classList.toggle("hp-low",m),this.elHealthPlate.classList.toggle("hp-mid",x),this.elHealthPlate.classList.toggle("hp-high",!m&&!x),Ri(this.elHpLabel,m?"¡SALUD BAJA!":"SALUD"),Ri(this.elTimer,lo(r,this.race?.mode==="trial")),Ri(this.elSpeed,`${(Math.round(o*10)/10).toFixed(1)} m/s`),t==="wuschelkopf")this.elAbilityBar.style.width=`${Math.round(f)}%`,Ri(this.elAbilityStatus,this.abilityProcTimer>0?"¡ABSORBIDO!":"−82% DAÑO PROPIO");else if(t==="ospen"){let g=Math.max(0,Math.min(100,o/23.5*100));this.elAbilityBar.style.width=`${Math.round(g)}%`;let b=o>=15;Ri(this.elAbilityStatus,b?`¡VELOZ! ${o.toFixed(0)}`:this.padMode?"B + A":this.isCoarse?"DESLIZA + SALTA":"C + ESPACIO"),this.elAbilityPlate.classList.toggle("proc",b||this.abilityProcTimer>0)}else if(t==="crisnow"){let g=Math.max(0,Math.min(Di.length-1,d)),b=Di[g];this.elAbilityBar.style.width=h?`${Math.round((g+1)/Di.length*100)}%`:"100%",Ri(this.elAbilityStatus,h?`ZOOM ${b.label} (${g+1}/${Di.length})`:this.abilityProcTimer>0?"IMPACTO +45%":"+45% DAÑO")}else if(t==="nocode")if(l<=.05)this.elAbilityBar.style.width="100%",Ri(this.elAbilityStatus,this.abilityProcTimer>0?"¡FORTUNA!":"30% EVASIÓN");else{let g=Math.max(0,Math.min(100,(1-l/4)*100));this.elAbilityBar.style.width=`${Math.round(g)}%`,Ri(this.elAbilityStatus,`CD ${l.toFixed(1)}s`)}let p=this.currentLoadout[a]??this.currentLoadout[0]??"blaster";this.syncActiveWeaponDisplay(p);for(let g=0;g<this.wepSlots.length;g++){let b=c[g];if(!b)continue;this.wepSlots[g].classList.toggle("active",g===a);let E=b.reloadTimer>.01,y=E?Math.max(0,Math.min(1,1-b.reloadTimer/Math.max(.01,b.reloadDuration))):b.mag/Math.max(1,b.maxMag),v=Math.round(y*100);if(this.cdBars[g].style.width=`${v}%`,g===a){this.elWepChargeBar.style.width=`${v}%`;let S=Number.isFinite(b.reserve)?String(b.reserve):"∞";Ri(this.elAmmoVal,`${b.mag} / ${S}`),E?(Ri(this.elAmmoState,"RECARGANDO"),this.elAmmoState.classList.add("cycling")):b.mag<=0&&Number.isFinite(b.reserve)&&b.reserve<=0?(Ri(this.elAmmoState,"SIN MUNICIÓN"),this.elAmmoState.classList.add("cycling")):b.mag<=Math.max(1,Math.floor(b.maxMag*.25))&&(!Number.isFinite(b.reserve)||b.reserve>0)?(Ri(this.elAmmoState,this.padMode?"X · RECARGAR":this.isCoarse?"RECARGAR":"R · RECARGAR"),this.elAmmoState.classList.add("cycling")):(Ri(this.elAmmoState,"LISTO"),this.elAmmoState.classList.remove("cycling"))}}this.bannerTimer>0&&(this.bannerTimer-=e,this.bannerTimer<=0&&this.zoneBanner.classList.remove("show")),this.abilityToastTimer>0&&(this.abilityToastTimer-=e,this.abilityToastTimer<=0&&this.elAbilityToast.classList.remove("show")),this.abilityProcTimer>0&&(this.abilityProcTimer-=e,this.abilityProcTimer<=0&&t!=="ospen"&&this.elAbilityPlate.classList.remove("proc")),this.hpHitTimer>0&&(this.hpHitTimer-=e,this.hpHitTimer<=0&&this.elHealthPlate.classList.remove("hp-hit")),this.hitmarkerTimer>0&&(this.hitmarkerTimer-=e,this.hitmarkerTimer<=0&&(this.hitmarker.classList.remove("active"),this.hitmarker.classList.remove("crit"))),this.flashTimer>0&&(this.flashTimer-=e,this.flashTimer<=0&&(this.screenFlash.style.opacity="0"))}showVictory(e){let{mode:t,elapsed:i,runner:n,kills:r,deaths:o,restarts:a,previous:c,valid:l,improved:h,zone:d}=e,u=(p,g)=>{document.getElementById(p).textContent=g};u("vic-mode",rr[t].label.toUpperCase()+"  /  "+Ni[d].name.toUpperCase());let f=t==="practice"&&this.practiceStart>0,m=document.getElementById("btn-continue-route");m.hidden=t==="campaign"||t==="trial"&&d==="citadel",m.textContent=t==="practice"?"PROBAR CONTRARRELOJ":"SIGUIENTE ZONA",u("btn-play-again",f?"REPETIR DESDE EL TRAMO "+(this.practiceStart+1):"JUGAR DE NUEVO"),u("vic-title",t==="campaign"?"NÚCLEO ALCANZADO":f?"TRAMO COMPLETADO":"ZONA COMPLETADA"),u("vic-tag",t==="practice"?"PRÁCTICA":h?"NUEVA MARCA":"VICTORIA");let x=Math.abs(i-c).toFixed(2);u("victory-sub",t==="practice"?"Prueba ahora la ruta con los enemigos activos.":l?c?h?"Mejoraste tu marca por "+x+" s.":x+" s de diferencia con tu mejor carrera.":"Primera marca personal con "+ti[n].name+".":"Recorrido de prueba. El tiempo queda fuera de la clasificación."),u("vic-deaths",String(o)),u("vic-retries",String(a)),u("vic-best",h?lo(i,!0):c?lo(c,!0):"—"),this.elVicTime.textContent=lo(i,!0),this.elVicRunner.textContent=ti[n].name.toUpperCase(),this.elVicKills.textContent=String(r),this.setScreen("gameover")}};function Ri(s,e){s.textContent!==e&&(s.textContent=e)}function Xm(s){return`<svg viewBox="0 0 68 30" aria-hidden="true">
    <defs>
      <radialGradient id="lamp-glow-${s}" cx="50%" cy="46%" r="55%">
        <stop offset="0%" stop-color="#fff8d4"/>
        <stop offset="48%" stop-color="#ffc244"/>
        <stop offset="86%" stop-color="#de6f12"/>
        <stop offset="100%" stop-color="#8a3808"/>
      </radialGradient>
    </defs>
    <!-- Iron mounting rim -->
    <rect x="3" y="13" width="62" height="13" rx="6" fill="#2b2622" stroke="#121315" stroke-width="2.5"/>
    <!-- Glowing amber capsule dome -->
    <rect x="7" y="4" width="54" height="20" rx="10" fill="url(#lamp-glow-${s})" stroke="#121315" stroke-width="2.5"/>
    <!-- Specular warm glass streak -->
    <rect x="14" y="7" width="40" height="4" rx="2" fill="#fffbe0" fill-opacity="0.58"/>
    <!-- Protective wire cage -->
    <path d="M18 5v18M28 4v20M40 4v20M50 5v18" stroke="#2d2014" stroke-width="2.1" stroke-linecap="round"/>
    <path d="M8 14h52" stroke="#2d2014" stroke-width="2.1"/>
    <rect x="7" y="4" width="54" height="20" rx="10" fill="none" stroke="#121315" stroke-width="2.5"/>
    <!-- Side clamp rivets -->
    <circle cx="5.5" cy="19.5" r="2.2" fill="#6d747c" stroke="#121315" stroke-width="1.4"/>
    <circle cx="62.5" cy="19.5" r="2.2" fill="#6d747c" stroke="#121315" stroke-width="1.4"/>
  </svg>`}function hh(s){return`<svg viewBox="0 0 60 60" aria-hidden="true">
    <defs>
      <clipPath id="corner-clip-${s}">
        <path d="M12 2 H56 V19 H20 V56 H2 V12 Z"/>
      </clipPath>
    </defs>
    <!-- Weathered hazard stripe fill inside chamfered L-bracket -->
    <g clip-path="url(#corner-clip-${s})">
      <rect x="0" y="0" width="60" height="60" fill="#cfa02a"/>
      <path d="M-12 24 L24 -12 M-12 44 L44 -12 M-12 64 L64 -12 M8 64 L64 8 M28 64 L64 28" stroke="#1e1d19" stroke-width="10"/>
      <!-- Subtle grime & top highlight -->
      <path d="M2 12 L12 2 H56" stroke="#ffe59a" stroke-opacity="0.34" stroke-width="2" fill="none"/>
      <path d="M36 4 l-6 12 M6 38 l11 -7" stroke="#121315" stroke-opacity="0.45" stroke-width="1.3" stroke-linecap="round"/>
    </g>
    <!-- Crisp varied-weight comic ink outline -->
    <path d="M12 2 H56 V19 H20 V56 H2 V12 Z" fill="none" stroke="#121315" stroke-width="2.8" stroke-linejoin="round"/>
    <!-- Slotted industrial screws -->
    <g stroke="#121315" stroke-width="1.6">
      <circle cx="12" cy="12" r="4.2" fill="#7c858e"/>
      <line x1="9.6" y1="9.6" x2="14.4" y2="14.4" stroke-width="1.5"/>
      <circle cx="48" cy="10.5" r="3.2" fill="#7c858e"/>
      <line x1="46.2" y1="12.2" x2="49.8" y2="8.8" stroke-width="1.4"/>
      <circle cx="10.5" cy="48" r="3.2" fill="#7c858e"/>
      <line x1="8.8" y1="46.2" x2="12.2" y2="49.8" stroke-width="1.4"/>
    </g>
  </svg>`}function rM(){return`<svg viewBox="0 0 32 116" aria-hidden="true">
    <!-- Curved ribbed black conduit body -->
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#121315" stroke-width="13" stroke-linecap="round"/>
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#22262b" stroke-width="8.5" stroke-linecap="round"/>
    <!-- Corrugated rib highlights -->
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#454c54" stroke-width="7.2" stroke-dasharray="2.4 4.2" stroke-linecap="butt"/>
    <path d="M4 14 C25 22, 26 78, 6 92" fill="none" stroke="#0d0e10" stroke-width="9" stroke-dasharray="1.4 5.2" stroke-linecap="butt"/>
    <!-- Bolted steel clamp bracket -->
    <rect x="0" y="82" width="13" height="22" rx="2.5" fill="#464d55" stroke="#121315" stroke-width="2.3"/>
    <circle cx="6.5" cy="87.5" r="1.7" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
    <circle cx="6.5" cy="98.5" r="1.7" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
  </svg>`}function oM(){return`<svg viewBox="0 0 118 30" aria-hidden="true">
    <!-- Curved ribbed black conduit looping along bottom rim -->
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#121315" stroke-width="13" stroke-linecap="round"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#22262b" stroke-width="8.5" stroke-linecap="round"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#454c54" stroke-width="7.2" stroke-dasharray="2.4 4.2" stroke-linecap="butt"/>
    <path d="M12 6 C28 24, 86 24, 102 6" fill="none" stroke="#0d0e10" stroke-width="9" stroke-dasharray="1.4 5.2" stroke-linecap="butt"/>
    <!-- Dual bolted clamps -->
    <rect x="4" y="0" width="18" height="10" rx="2" fill="#464d55" stroke="#121315" stroke-width="2.2"/>
    <circle cx="13" cy="5" r="1.8" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
    <rect x="92" y="0" width="18" height="10" rx="2" fill="#464d55" stroke="#121315" stroke-width="2.2"/>
    <circle cx="101" cy="5" r="1.8" fill="#929ca6" stroke="#121315" stroke-width="1.1"/>
  </svg>`}function aM(){Array.from(document.querySelectorAll(".comic-bulkhead")).forEach((e,t)=>{if(e.querySelector(".bulkhead-chrome"))return;let i=document.createElement("div");i.className="bulkhead-chrome",i.setAttribute("aria-hidden","true");let n=rM();i.innerHTML=`
      <div class="bh-lamp bh-lamp-left">${Xm(`l-${t}`)}</div>
      <div class="bh-lamp bh-lamp-right">${Xm(`r-${t}`)}</div>
      <div class="bh-corner bh-corner-tl">${hh(`tl-${t}`)}</div>
      <div class="bh-corner bh-corner-tr">${hh(`tr-${t}`)}</div>
      <div class="bh-corner bh-corner-bl">${hh(`bl-${t}`)}</div>
      <div class="bh-corner bh-corner-br">${hh(`br-${t}`)}</div>
      <div class="bh-cable bh-cable-tr">${n}</div>
      <div class="bh-cable bh-cable-bl" style="transform: scale(-1, -1);">${n}</div>
      <div class="bh-cable bh-cable-br">${oM()}</div>
    `,e.prepend(i)})}var dh=224,fh=class{start=new Ei(new Float32Array(dh*4),4);impulse=new Ei(new Float32Array(dh*4),4);tint=new Ei(new Float32Array(dh*4),4);color=new re;now={value:0};expires=0;next=0;mesh;constructor(e){let t=new zt(1,1,1),i=new Zs;i.setIndex(t.index),i.setAttribute("position",t.getAttribute("position")),i.setAttribute("start",this.start.setUsage(Qn)),i.setAttribute("impulse",this.impulse.setUsage(Qn)),i.setAttribute("tint",this.tint.setUsage(Qn)),i.instanceCount=0;let n=new et({transparent:!0,blending:St,depthWrite:!1,uniforms:{clock:this.now},vertexShader:`
        uniform float clock;
        attribute vec4 start,impulse,tint;
        varying vec4 vColor;
        void main(){
          float age=clock-start.w;
          float life=abs(tint.w);
          if(age<0.||age>=life){
            gl_Position=vec4(0.,0.,2.,1.);
            vColor=vec4(0.);
            return;
          }
          float remain=1.-age/life;
          bool streak=tint.w<0.;
          vec3 gravity=vec3(0.,-impulse.w,0.);
          vec3 center=start.xyz+impulse.xyz*age+0.5*gravity*age*age;
          vec3 velocity=impulse.xyz+gravity*age;
          vec3 forward=normalize(velocity+vec3(.0001,0.,0.));
          vec3 up=abs(forward.y)<.99?vec3(0.,1.,0.):vec3(0.,0.,1.);
          vec3 side=normalize(cross(up,forward));
          vec3 top=cross(forward,side);
          float radius=streak?.036*(.6+.5*remain):.08*(.35+.75*remain);
          float lengthZ=streak?.34*(.45+1.15*remain):.22*(.35+.75*remain);
          vec3 offset=radius*(side*position.x+top*position.y)+forward*lengthZ*position.z;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(center+offset,1.);
          vColor=vec4(tint.rgb,remain*(streak?.9:.55));
        }`,fragmentShader:`
        varying vec4 vColor;
        void main(){
          gl_FragColor=vColor;
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`});this.mesh=new se(i,n),this.mesh.name="Partículas de impacto",this.mesh.frustumCulled=!1,this.mesh.visible=!1,e.add(this.mesh)}emit(e,t,i,n,r,o,a,c){let l=this.next;this.next=(l+1)%dh;let h=this.color.setHex(t);this.start.setXYZW(l,e.x+(c?.x??0)*.06,e.y+(c?.y??0)*.06,e.z+(c?.z??0)*.06,this.now.value),this.impulse.setXYZW(l,i,n,r,o),this.tint.setXYZW(l,h.r,h.g,h.b,c?-a:a),this.start.needsUpdate=!0,this.impulse.needsUpdate=!0,this.tint.needsUpdate=!0,this.expires=Math.max(this.expires,this.now.value+a),this.mesh.geometry.instanceCount=Math.max(this.mesh.geometry.instanceCount,l+1),this.mesh.visible=!0}step(e){this.mesh.visible&&(this.now.value+=e,this.now.value>this.expires&&this.clear())}clear(){this.now.value=this.expires=this.next=this.mesh.geometry.instanceCount=0,this.mesh.visible=!1}};function qm(s,e,t,i,n){let r=new zt(.53,1.44,.14),o=r.attributes.position;for(let p=0;p<o.count;p++){let g=o.getY(p)>0;o.setX(p,o.getX(p)*(g?1.13:.6)+(g?.18:-.15)),o.setZ(p,o.getZ(p)+o.getX(p)*.36)}r.computeVertexNormals();let a=new Ke({map:e,color:9343376,metalness:.65,roughness:.47}),c=new fn(r,a,i.length*8);c.frustumCulled=!1,c.name="Extractores",c.instanceMatrix.setUsage(Qn);let l=new At;s.add(c);let h=new ei(1,1),d=new Zs;d.setAttribute("position",h.attributes.position),d.setAttribute("uv",h.attributes.uv),d.setIndex(h.index);let u=[],f=[];n.forEach((p,g)=>{let b=p.hot?11:8;for(let E=0;E<b;E++)u.push(p.x,p.y,p.z,p.scale),f.push(Number(p.hot),(g*7.431+E*2.019)%6.28,E/b,g*.32%1)}),d.setAttribute("origin",new Ei(new Float32Array(u),4)),d.setAttribute("plume",new Ei(new Float32Array(f),4)),d.instanceCount=u.length/4;let m=new et({transparent:!0,depthWrite:!1,uniforms:{uFx:{value:t},uTime:{value:0}},vertexShader:`
      attribute vec4 origin,plume;
      uniform float uTime;
      varying vec3 shade;
      varying vec2 cell;
      varying float opacity;
      void main(){
        float d=distance(cameraPosition,origin.xyz);
        if(d>77.0){
          gl_Position=vec4(0.,0.,2.,1.);
          opacity=0.;cell=vec2(0.);shade=vec3(0.);
          return;
        }
        float hot=plume.x;
        float seed=plume.y;
        float phase=fract(plume.z+plume.w+uTime*mix(.56,.24,hot));
        float size=origin.w*(.84+phase*2.5);
        float drift=phase*phase*(.79+.3*hot);
        float rot=sin(seed)*.35+phase*(.2+.4*cos(seed));
        float c=cos(rot),s=sin(rot);
        vec2 p=mat2(c,s,-s,c)*position.xy;
        vec3 offset=vec3(drift+phase*sin(seed)*.48,
          phase*mix(2.1,4.7,hot),phase*cos(seed)*.6)*(origin.w*.82);
        vec4 mv=viewMatrix*vec4(origin.xyz+offset,1.);
        mv.xy+=p*size;
        gl_Position=projectionMatrix*mv;
        cell=vec2(mix(.204,.404,hot)+uv.x*.192,.011+uv.y*.311);
        shade=mix(vec3(1.34,1.52,1.68),vec3(0.38,0.29,0.24)+
          vec3(2.1,.38,.07)*pow(1.-phase,4.),hot);
        opacity=(1.-smoothstep(.21,1.,phase))*smoothstep(0.,.1,phase)
          *mix(.21,.32,hot)*(1.-smoothstep(48.,77.,d))*smoothstep(.65,4.,d);
      }`,fragmentShader:`
      varying vec3 shade;
      varying vec2 cell;
      varying float opacity;
      uniform sampler2D uFx;
      void main(){
        vec4 texel=texture2D(uFx,cell);
        float alpha=texel.a*opacity;
        if(alpha<.008)discard;
        gl_FragColor=vec4(shade*(.12+texel.rgb),alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),x=new se(d,m);return x.name="Respiraderos",x.frustumCulled=!1,x.renderOrder=-1,s.add(x),{update(p,g,b){x.visible=b,m.uniforms.uTime.value=p;let E=0;for(let y of i)if(!(Math.abs(g-y.z)>80))for(let v=0;v<8;v++){let S=p*y.speed+v*Math.PI/4;l.position.set(y.x-1.03*Math.sin(S),y.y+1.03*Math.cos(S),y.z),l.rotation.set(0,0,S),l.updateMatrix(),c.setMatrixAt(E++,l.matrix)}c.count=E,c.visible=E>0,E&&(c.instanceMatrix.needsUpdate=!0)}}}function Ym(s,e){return new et({transparent:!0,depthWrite:!1,side:$i,uniforms:{uSize:{value:new C(s.w,s.h,s.d)},uTime:{value:0},uPower:{value:1},uWarning:{value:0},uMap:{value:e}},vertexShader:`
      varying vec3 vPosition;
      void main(){
        vPosition=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform vec3 uSize;
      uniform float uPower;
      uniform float uWarning;
      uniform float uTime;
      uniform sampler2D uMap;
      varying vec3 vPosition;
      void main(){
        vec3 uvw = vPosition/uSize+0.5;
        float edgeX = uSize.x * (0.5-abs(uvw.x-0.5));
        float edgeY = uSize.y * (0.5-abs(uvw.y-0.5));
        float rows=max(1.,ceil(uSize.y*1.55));
        float y=fract(uvw.y*rows);
        float arc=sin(vPosition.x*38.+uTime*14.)*0.008+sin(vPosition.x*6.-uTime*9.)*0.012;
        float d=abs(y-0.5+arc)*uSize.y/rows;
        float line=exp(-d*32.);
        float halo=exp(-d*9.);
        float flicker=0.94+0.06*sin(uvw.x*32.-uTime*12.);
        float fringe=1.-smoothstep(0.008,0.08,edgeY);
        float rim=1.-smoothstep(0.015,0.06,edgeX);
        vec3 core=vec3(5.7,1.56,0.8)*line+vec3(1.82,0.032,0.01)*(halo+0.14);
        vec3 col=core*flicker;
        float alpha=clamp(line+halo+0.09,0.,1.);
        if(uPower<0.5) {
          float warn=clamp(uWarning*1.8,0.,1.);
          col=mix(vec3(0.02,2.2,0.74),vec3(3.8,1.2,0.06),warn);
          alpha = max(0.72*rim,fringe*mix(0.3,0.95,warn)) + warn*line*0.26;
        }else{
          alpha=max(alpha,0.36*fringe);
        }
        if(edgeX<0.34) {
          vec3 casing=texture2D(uMap,vec2(0.036+edgeX*0.18,0.666+y*0.33)).rgb;
          float slit=1.-smoothstep(0.012,0.031,abs(edgeX-0.274));
          col=casing*1.26+col*(slit+0.12);
          alpha=1.;
        }
        if(alpha<0.02)discard;
        gl_FragColor=vec4(col,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function jm(s,e){let t=s.mesh.material;if(t.uniforms.uTime.value=e,t.uniforms.uPower.value=Number(s.active),s.pulsePeriod){let i=s.pulsePeriod-(e+(s.pulsePhase??0))%s.pulsePeriod;t.uniforms.uWarning.value=Math.max(0,1-i/.6)}s.mesh.visible=!s.disabledBySwitch}var Zm={foundry:16742690,spire:10280191,void:16165720,reactor:4513449,citadel:16731447};function Km(s){let t=new Float32Array(5700),i=3185;for(let c=0;c<t.length;c++)t[c]=(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296;let n=new st;n.setAttribute("position",new $t(t,3));let r=new et({depthTest:!0,depthWrite:!1,transparent:!0,blending:St,uniforms:{uTime:{value:0},uColor:{value:new re(Zm.foundry)}},vertexShader:`
      uniform float uTime;
      varying float vFade;
      void main(){
        vec3 span=vec3(53.,30.,72.);
        float phase=position.x*51.+position.z*37.;
        float t=uTime*(0.5+position.y*1.45);
        vec3 wind=vec3(sin(phase+t*0.49)*1.4+t*0.34,t*0.7,cos(phase+t*0.65)*0.8);
        vec3 offset=mod(position*span+wind-cameraPosition,span)-span*0.5;
        float d=length(offset);
        vFade=(1.-smoothstep(14.,25.,d))*smoothstep(0.9,3.8,d);
        vFade*=1.-smoothstep(11.,15.,abs(offset.y));
        vFade*=0.65+0.3*sin(phase+t*1.7);
        vec4 mv=viewMatrix*vec4(cameraPosition+offset,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=clamp((19.+position.y*25.)/max(0.5,-mv.z),1.0,7.0);
      }`,fragmentShader:`
      uniform vec3 uColor;
      varying float vFade;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;
        float r=dot(p,p);
        if(r>1. || vFade<0.008)discard;
        float f=(1.-smoothstep(0.,1.,r));
        gl_FragColor=vec4(uColor*2.4+vec3(0.23)*f*f,vFade*f);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),o=new Gs(n,r);o.frustumCulled=!1,o.name="Ceniza",s.add(o);let a=new re;return{update(c,l,h){r.uniforms.uTime.value=c,r.uniforms.uColor.value.lerp(a.setHex(Zm[l]),Math.min(1,h*3))},points:o}}var La=48,ph=class{fixed=new ct;cells=new Map;dynamic=new Map;surfaces=new Map;p=new C;n=new C;normalMatrix=new Ze;cell(e,t){let i=Math.floor((12-t)/La),n=e.get(i);return n||(n=new ct,n.name=(e===this.cells?"Arquitectura ":"Mecanismos ")+i,e.set(i,n)),n}addMoving(e,t=e.position.z){this.cell(this.dynamic,t).add(e)}append(e){let t=e.geometry,{position:i,normal:n,uv:r}=t.attributes;if(!i||!n||!r)throw Error("Geometría estática sin posición, normal o UV");this.normalMatrix.getNormalMatrix(e.matrixWorld);let o=e.matrixWorld.elements[14],a=t.index,c=a?.count??i.count,l=Array.isArray(e.material)?e.material:[e.material],h=l.length>1?t.groups:[{start:0,count:c,materialIndex:0}];for(let d of h){let u=l[d.materialIndex??0],f=[Math.floor((12-o)/La),u.uuid,e.castShadow,e.receiveShadow].join("/"),m=this.surfaces.get(f);m||(m={position:[],normal:[],uv:[],material:u,casts:e.castShadow,receives:e.receiveShadow},this.surfaces.set(f,m));for(let x=d.start;x<d.start+d.count;x++){let p=a?a.getX(x):x;this.p.fromBufferAttribute(i,p).applyMatrix4(e.matrixWorld),this.n.fromBufferAttribute(n,p).applyNormalMatrix(this.normalMatrix),m.position.push(this.p.x,this.p.y,this.p.z),m.normal.push(this.n.x,this.n.y,this.n.z),m.uv.push(r.getX(p),r.getY(p))}}}bake(e){this.fixed.updateMatrixWorld(!0),this.fixed.traverse(t=>{t instanceof se&&this.append(t)});for(let[t,i]of this.surfaces){let n=new st;n.setAttribute("position",new ze(i.position,3)),n.setAttribute("normal",new ze(i.normal,3)),n.setAttribute("uv",new ze(i.uv,2)),n.computeBoundingSphere();let r=new se(n,i.material);r.castShadow=i.casts,r.receiveShadow=i.receives,r.matrixAutoUpdate=!1,this.cell(this.cells,12-Number(t.split("/")[0])*La).add(r)}this.surfaces.clear(),this.fixed.clear();for(let t of[...this.cells.values(),...this.dynamic.values()])e.add(t);this.cull(0)}cull(e){for(let[t,i]of this.cells)i.visible=Math.abs(e-(12-(t+.5)*La))<169;for(let[t,i]of this.dynamic)i.visible=Math.abs(e-(12-(t+.5)*La))<105}};var lM=["SALTA","DESLÍZATE","DISPARA","PELIGRO","PROPULSOR","ESPERA","AVANZA","META","NÚCLEO","PRENSA","DOBLE CIERRE","PUENTE","SERVICIO"],Jm={foundry:"FUNDICIÓN",spire:"AGUJA",void:"VACÍO",reactor:"REACTOR",citadel:"CIUDADELA"},mh=class{slots=new Map;material;canvas=document.createElement("canvas");constructor(){this.canvas.width=2048,this.canvas.height=1024;let e=this.canvas.getContext("2d"),t=(h,d)=>{let u=this.slots.size;this.slots.set(h,u),e.save(),e.translate(u%4*512,Math.floor(u/4)*128),e.beginPath(),e.rect(0,0,512,128),e.clip(),d(),e.restore()},i=(h,d,u,f,m)=>{e.fillStyle=h,e.fillRect(d,u,f,m)},n=(h,d,u,f,m,x,p="left")=>{e.font="bold "+d+"px ChakraPetch, sans-serif",e.textBaseline="middle",e.textAlign=p,e.fillStyle=m,e.fillText(h,u,f,x)},r=h=>{i("#101318",0,0,512,128),e.fillStyle=h;for(let d=-100;d<660;d+=64)e.beginPath(),e.moveTo(d,0),e.lineTo(d+32,0),e.lineTo(d-30,128),e.lineTo(d-62,128),e.fill()},o=(h,d)=>{r(d),i("#14181c",35,0,442,128),i(d,38,5,436,5),i(d,38,118,436,5),n(h,73,256,68,"#fff5dd",395,"center")};for(let h of lM)t(h,()=>o(h,["PRENSA","PELIGRO","ESPERA"].includes(h)?"#ff592d":["PUENTE","PROPULSOR","AVANZA"].includes(h)?"#58ffff":"#ffbc27"));t("caution",()=>r("#ffbb1f")),t("arrow",()=>{e.fillStyle="#ffcf4f";for(let h of[48,204,360])e.beginPath(),e.moveTo(h,122),e.lineTo(h+54,5),e.lineTo(h+108,122),e.lineTo(h+78,122),e.lineTo(h+54,71),e.lineTo(h+30,122),e.fill()}),t("reticle",()=>{e.strokeStyle="#ffcc67",e.lineWidth=9,e.beginPath(),e.arc(256,64,40,0,Math.PI*2),e.stroke(),i("#ffcc67",185,60,52,8),i("#ffcc67",275,60,52,8),i("#ffcc67",252,0,8,46),i("#ffcc67",252,82,8,46)});for(let h of Object.keys(Jm))t(h,()=>{let d=Ni[h];i("#0b1014",0,0,512,128),i(d.accentHex,4,4,128,120),i(d.accentHex,139,116,368,7),n("0"+d.index,96,68,70,"#101519",110,"center"),n("R U S T F A L L     /     S E C T O R",20,154,25,d.accentHex,335),n(Jm[h],68,153,79,"#f4f2de",340)});let a=481,c=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;e.globalCompositeOperation="source-atop";for(let h=0;h<56e3;h++)i("rgba(3,6,8,0.23)",c()*2048,c()*1024,c()*8,.4+c()*1.6);let l=new Jo(this.canvas);l.colorSpace=nt,l.anisotropy=8,this.material=new rt({map:l,color:new re().setScalar(1.65),alphaTest:.46,side:Ht})}mount(e,t,i,n,r,o,a,c=0,l=0){let h=this.slots.get(t);if(h===void 0)throw new Error("Señal desconocida "+t);let d=new ei(o,a),u=d.attributes.uv;for(let m=0;m<u.count;m++)u.setXY(m,(h%4+.005+u.getX(m)*.99)/4,1-(Math.floor(h/4)+.018+(1-u.getY(m))*.964)/8);let f=new se(d,this.material);return f.position.set(i,n,r),f.rotation.order="YXZ",f.rotation.set(c,l,0),e.add(f),f}};function ar(s,e,t,i,n=3.2,r=3.6,o=r,a=n){let c=s.attributes.uv;if(!c||c.count<24)return;let l=[[i/r,t/o],[i/r,t/o],[e/n,i/a],[e/n,i/a],[e/r,t/o],[e/r,t/o]];for(let h=0;h<6;h++){let[d,u]=l[h],f=h*4;for(let m=0;m<4;m++){let x=f+m;c.setXY(x,c.getX(x)*d,c.getY(x)*u)}}c.needsUpdate=!0}var ji=Math.PI,Da={foundry:16741668,spire:2740222,void:16760122,reactor:2621370,citadel:16721481},Ts=(s,e=2)=>new rt({color:new re(s).multiplyScalar(e)}),ws={foundry:Ts(Da.foundry),spire:Ts(Da.spire),void:Ts(Da.void),reactor:Ts(Da.reactor),citadel:Ts(Da.citadel)},gh=Ts(9825791,2.1),lr=Ts(16763239,2.2),go=Ts(16730400,3.8),mt=new Ke({color:5330786,metalness:.66,roughness:.5}),yn=new Ke({color:1514016,metalness:.35,roughness:.88});function ke(s,e,t,i,n,r,o,a,c=!1){let l=new zt(r,o,a);e.map&&ar(l,r,o,a,7.2,7.2,4.05,4.05);let h=new se(l,e);return h.position.set(t,i,n),h.castShadow=c,h.receiveShadow=c,s.add(h),h}function Jt(s,e,t,i,n,r,o,a="y",c=12){let l=new oi(r,r,o,c);if(e.map){let d=l.attributes.uv,u=l.attributes.normal;for(let f=0;f<d.count;f++)Math.abs(u.getY(f))<.01&&d.setXY(f,d.getY(f)*o/5.4,d.getX(f)*Math.max(1,Math.round(r*1.4)))}let h=new se(l,e);return h.position.set(t,i,n),a==="x"&&(h.rotation.z=ji/2),a==="z"&&(h.rotation.x=ji/2),s.add(h),h}var cM={41:"DISPARA",82:"ESPERA",123:"DESLÍZATE",136:"DESLÍZATE",164:"PRENSA",194:"PELIGRO",204:"DOBLE CIERRE",306:"DISPARA",369:"ESPERA",378:"ESPERA",454:"PRENSA",510:"DESLÍZATE",517:"SALTA",568:"DISPARA",608:"PELIGRO"};function $m(s,e,t,i){let{w:n,h:r,d:o,zone:a}=e,c=Math.round(-e.z);if(e.kind==="destructible"){t.mount(s,"reticle",0,0,o/2+.015,6.2,1.7);for(let f of[-1,1])ke(s,go,f*(n/2-.14),0,o/2+.025,.075,r-.3,.06)}if(e.detail==="beam"){t.mount(s,cM[c]??"PELIGRO",0,0,o/2+.1,4.5,1.07);for(let f of[-1,1])ke(s,ws[a],f*n*.36,0,o/2+.05,n*.21,.107,.11)}if(e.detail==="post"){ke(s,mt,0,0,o/2+.045,n*.78,r,.09),ke(s,ws[a],0,0,o/2+.1,.085,r*.62,.05);for(let f of[-1,1])ke(s,i,0,f*(r/2-.48),0,n+.07,.78,o+.15)}if(e.detail==="rail"){ke(s,i,0,0,0,n+.04,r+.04,o+.02);for(let f=0;f<5;f++)ke(s,gh,0,r/2+.035,(f-2)*3.6,n*.76,.055,1.5)}if(e.kind==="crusher"){for(let f of[-1,1])ke(s,go,f*(n/2-.15),0,o/2+.04,.12,r-.25,.12),ke(s,i,0,f*(r/2-.33),o/2+.02,n-.4,.53,.08);ke(s,mt,0,r/2+.54,0,1.4,1.1,.8)}if(e.detail!=="deck"||e.kind==="bridge")return;let l=r/2,h=e.z-o/2,d=!bs.some(f=>f!==e&&f.detail==="deck"&&Math.abs(f.z+f.d/2-h)<.04&&Math.abs(e.x-f.x)<n/2+f.w/2)&&-h<655,u=[55,156,170,327,438,592,614].includes(Math.round(-h));if(d&&!u){let f=Math.max(1,Math.round(n/3.2));for(let m=0;m<f;m++)t.mount(s,"caution",(m+.5)*n/f-n/2,l+.014,-o/2+.28,n/f,.54,-ji/2);t.mount(s,"arrow",0,l+.02,-o/2+1.38,Math.min(n*.65,3.4),1.08,-ji/2)}for(let f of[-1,1]){ke(s,mt,f*(n/2-.14),l+.017,0,.25,.046,o-.1);let m=e.kind==="moving"?gh:ws[a];for(let x=0;x<Math.ceil(o/3.2);x++){let p=o/Math.ceil(o/3.2);ke(s,m,f*(n/2-.14),l+.053,(x+.5)*p-o/2,.065,.032,p*.57)}ke(s,gh,f*(n/2-.56),l-.21,o/2+.09,.85,.12,.055),ke(s,mt,f*(n/2-.3),-r/2+.11,0,.57,.24,o+.06)}if(e.kind==="moving")for(let f of[-1,1])ke(s,mt,f*(n/2-.8),-r/2-.19,0,1.04,.5,o*.7),ke(s,gh,f*(n/2-.8),-r/2-.45,0,.55,.08,o*.6);-e.z<6&&t.mount(s,"SALTA",0,l+.017,-o/2+3.48,3.72,1.16,-ji/2)}function Qm({batches:s,colliders:e,scenic:t,walls:i,pipeTextures:n,logo:r,signs:o,hazard:a}){let c=[],l=[],h=s.fixed;mt.map=n[1];let d=n.map(A=>new Ke({map:A,metalness:.72,roughness:.46})),u=new rt({map:r,alphaTest:.49,color:13553355}),f=631,m=()=>(f=Math.imul(1664525,f)+1013904223>>>0)/4294967296,x=A=>{for(let I=1;I<Nt.length;I++){let D=Nt[I-1],N=Nt[I];if(A<=-N.z)return{zone:D.targetZone,y:qt.lerp(D.y,N.y,Math.max(0,(A+D.z)/(D.z-N.z)))}}return{zone:"citadel",y:41.2}},p=(A,I,D,N,P,H,X,q,$=!0)=>{let k=ke(h,A,I,D,N,P,H,X,$);return e.push({...is({x:I,y:D,z:N,w:P,h:H,d:X,zone:q,detail:"pylon"},e.length),mesh:k}),k};for(let A of bs){if(A.detail!=="deck"||A.kind!=="solid")continue;let{x:I,y:D,z:N,w:P,h:H,d:X,zone:q}=A,$=D-H/2+7.3;if(q==="void"&&X<9)continue;let k=Math.min(4.8,P*.61),O=Math.min(4.4,X*.7);p(i[q],I,-7.3+$/2,N,k,$,O,q,!1),ke(h,mt,I,D-H/2-.37,N,P*.91,.66,X*.82);for(let J of[-1,1]){ke(h,ws[q],I+J*(k/2-.2),D-H/2-1.82,N+O/2+.03,.095,2.3,.09);let _e=ke(h,mt,I+J*P*.27,D-H/2-1.1,N,.46,P*.4,.48);_e.rotation.z=J*-.85}}for(let A=-30;A<705;A+=10){let{y:I,zone:D}=x(A);for(let N of[-1,1]){let P=ki(-A)+N*(31+m()*39),H=-A+m()*6,X=I+18+m()**2*45,q=8+m()*15,$=9+m()*16;ke(h,i[D],P,X/2-8,H,q,X,$),ke(h,yn,P,X-8,H,q+1.6,1.2,$+1.4);let k=1+Math.floor(m()*3);for(let O=0;O<k;O++){let J=m()*13+2,_e=.58+m()*1.25,pe=P+(O-(k-1)*.5)*3.8;Jt(h,mt,pe,X-8+J/2,H,_e,J,"y",8),Jt(h,go,pe,X-8+J-.6,H,_e+.06,.23,"y",8)}for(let O=0;O<5;O++){let J=X-11-O*2.6;ke(h,m()<.55?ws[D]:yn,P-N*(q/2+.025),J,H,.07,.3,$*.5)}}}for(let A of[-24,678])for(let I=-5;I<=5;I++){let{zone:D,y:N}=x(A),P=26+N+m()*28;ke(h,i[D],I*11,P/2-9,-A,11,P,12)}for(let A=0;A<=660;A+=18){let{y:I,zone:D}=x(A),N=ki(-A),P=-A,H=A/18,X=D==="void"?18:D==="reactor"?15:13.8,q=i[D],$=ws[D];for(let k of[-1,1]){let O=N+k*X,J=I+11+(H%3===0?6:1)+m()*6,_e=D==="spire"?6:4.8;p(q,O,(J-8)*.5,P,_e,J+8,6.2,D);for(let ie of[-1.2,4.8,10.4])ke(h,mt,O,I+ie,P,_e+.6,.68,6.7),ke(h,$,O-k*(_e*.5+.32),I+ie,P,.09,.13,5.6);ke(h,yn,O-k*(_e/2+.04),I+2.2,P,.25,4.54,4);for(let ie=-3;ie<=3;ie++)ke(h,ie%3===0?$:mt,O-k*(_e/2+.23),I+2.2+ie*.54,P,.2,.18,3.7);if(ke(h,$,O+k*(_e/2-.44),I+5,P+3.14,.105,10.9,.08),D==="foundry"||D==="citadel"){Jt(h,d[H%2],O,J+2.4,P,1.67,5.2);for(let ie of[J+2.8,J+4.85])Jt(h,mt,O,ie,P,1.85,.38);Jt(h,go,O,J+4.52,P,1.76,.22)}else if(D==="reactor"){Jt(h,mt,O,J+2,P,1.98,5.2);for(let ie=0;ie<5;ie++)Jt(h,$,O,J+ie*.82,P,2.07,.27)}let pe=P+3.13;if(D==="foundry"||D==="reactor"){let ie=I+2.88;Jt(h,yn,O,ie,pe,2.19,.39,"z",24),Jt(h,D==="foundry"?lr:$,O,ie,pe+.22,1.76,.05,"z",24);for(let me of[.6,1.26,1.84]){let Se=new se(new ci(me,.063,5,24),mt);Se.position.set(O,ie,pe+.65),h.add(Se)}for(let me=0;me<3;me++){let Se=ke(h,mt,O,ie,pe+.7,.08,3.85,.1);Se.rotation.z=me*ji/3}Jt(h,mt,O,ie,pe+.54,.39,.57,"z",12),Jt(h,$,O,ie,pe+.86,.15,.04,"z",10),c.push({x:O,y:ie,z:pe+.43,speed:(1.24+.45*(H%4))*k}),l.push({x:O,y:J+4.9,z:P,scale:1.67,hot:D==="foundry"})}if((H+k)%2!==0&&D!=="void"){let ie=O-k*(_e/2+.88);Jt(h,d[1],ie,I-2.75,P+.6,.39,5.8),Jt(h,mt,ie,I+.26,P+.6,.57,.48),Jt(h,$,ie,I+.5,P+.6,.52,.085),l.push({x:ie,y:I+.49,z:P+.6,hot:!1,scale:1.36})}if(D==="spire"){let ie=I+3.6;for(let me of[-1,1]){let Se=O+me*1.92;ke(h,mt,Se,ie,pe,.32,17.1,.32),ke(h,$,Se,ie,pe+.19,.12,17,.08);for(let Y=0;Y<4;Y++){let K=ke(h,mt,O+me*.93,ie-5.1+Y*3.2,pe+.15,.38,2.87,.56);K.rotation.z=me*.83}}}else if(D==="void"){let ie=ke(h,q,O+k*6.9,I+4,P-5,2.8,19,2.6);ie.rotation.z=k*.32;let me=ke(h,$,O+k*6.9,I+4,P-3.62,.17,19.2,.12);me.rotation.z=ie.rotation.z;for(let Se=0;Se<3;Se++){let Y=ke(h,mt,O+k*6.9-k*(Se-1)*2.42,I+4+(Se-1)*7.28,P-5,3.2,.6,3.2);Y.rotation.z=ie.rotation.z}}else if(D==="reactor"){let ie=O+k*3.43;Jt(h,d[1],ie,I+2,P+3,1.32,16);for(let me=0;me<7;me++)Jt(h,mt,ie,I-5+me*2.3,P+3,1.61,.62),Jt(h,$,ie,I-4.65+me*2.3,P+3,1.47,.14)}else if(D==="citadel"){if((H+ +(k>0))%2===0){let ie=I+8.7;ke(h,q,O,ie,pe+.7,4.25,2.33,3.5),ke(h,a,O,ie-.96,pe+2.46,3.97,.34,.08);for(let me of[-1,1]){let Se=O+me*.88,Y=Jt(h,d[1],Se,ie+.96,pe+4.72,.42,6.12,"z");Y.rotation.x=ji/2-.32;for(let ce of[.85,2.87]){let Ae=Jt(h,mt,Se,ie+.96+ce*Math.sin(.32),pe+4.72+ce*Math.cos(.32),.55,.48,"z");Ae.rotation.x=Y.rotation.x}let K=Jt(h,yn,Se,ie+1.95,pe+7.69,.36,.13,"z");K.rotation.x=Y.rotation.x}}for(let ie=0;ie<3;ie++)ke(h,yn,O,I+1.4+ie*1.05,pe,3.94,.8,.29),ke(h,$,O,I+1.4+ie*1.05,pe+.18,2.68,.18,.11)}if(H%2===0){let ie=new se(new ei(_e*.88,_e*.18),u);ie.position.set(O,I+6.5,P+3.12),h.add(ie)}if(A<660){let ie=x(A+18),me=ki(-A-18)+k*(ie.zone==="void"?18:ie.zone==="reactor"?15:13.8);for(let Se of[0,1.56]){let Y=new C(O,I+5.78+Se,P),K=new C(me,ie.y+5.78+Se,P-18),ce=Se?.28:.72,Ae=Y.clone().lerp(K,.5),xe=K.clone().sub(Y).normalize(),qe=Jt(h,d[Se?1:0],Ae.x,Ae.y,Ae.z,ce,Y.distanceTo(K));qe.quaternion.setFromUnitVectors(new C(0,1,0),xe);for(let It of[.21,.5,.79]){let Ge=Y.clone().lerp(K,It);Jt(h,mt,Ge.x,Ge.y,Ge.z,ce*1.2,.23).quaternion.copy(qe.quaternion)}t.push({shape:"capsule",ax:Y.x,ay:Y.y,az:Y.z,bx:K.x,by:K.y,bz:K.z,radius:ce})}}if((H+ +(k>0))%3!==0){let ie=O+k*6.3,me=I+6+m()*11;p(q,ie,(me-8)/2,P-7,7.2,me+8,14,D,!1);for(let Se=0;Se<4;Se++)ke(h,yn,ie-k*3.68,me-1.7-Se*2.2,P-7,.2,1.22,12.7),ke(h,Se===1?$:mt,ie-k*3.82,me-1.7-Se*2.2,P-7,.16,.42,12.4)}}if(H%3===1||H===0){let k=I+10.8;p(q,N,k,P,X*2+2,1.57,2.6,D),ke(h,mt,N,k+.85,P,X*2+2.4,.33,3.1),ke(h,mt,N,k-.89,P,X*2+2.4,.37,3.1);for(let O of[-1,1]){let J=ke(h,mt,N+O*(X-4.65),k-2.55,P,.63,7.1,1.24);J.rotation.z=O*.84;for(let _e=0;_e<3;_e++)ke(h,$,N+O*(4.35+_e*2.4),k-.41,P+1.34,1.9,.15,.09)}ke(h,yn,N,k,P+1.35,7.44,2.04,.3),o.mount(h,D,N,k,P+1.51,7.18,1.8)}if(D==="void"||D==="reactor"&&H%3===1||D==="citadel"&&A>=620){let k=new se(new ci(X-.6,.32,7,40),mt);k.position.set(N,I+.5,P),h.add(k);let O=new se(new ci(X-.88,.095,6,40),$);O.position.set(N,I+.5,P+.16),h.add(O)}}for(let[A,I,D]of[[-3.55,"foundry",0],[660.5,"citadel",41.2]])p(i[I],ki(-A),D+3,-A,23,10,1,I);for(let A of bs)A.kind==="bridge"&&o.mount(h,"PUENTE",A.x,A.y+A.h/2+.016,A.z+A.d/2+1.16,3.2,1.02,-ji/2);let g=Nt[Nt.length-1],{x:b,y:E,z:y}=g,v=E+2.82,S=y-2.3;p(i.citadel,b,E+6,y-4.1,23,17,3,"citadel",!1);let R=(A,I,D,N)=>{let P=new se(new ci(A,I,6,56),D);P.position.set(b,v,S+N),h.add(P)};R(5.34,.67,yn,.11),R(5.81,.31,mt,.46),R(5.71,.082,lr,.79),R(4.32,.36,mt,.35),R(4.11,.083,go,.61);for(let A=0;A<28;A++){let I=A*ji/14,D=Math.sin(I),N=Math.cos(I);if(v+N*5.4<E-.1)continue;let P=ke(h,mt,b+D*5.31,v+N*5.31,S+.32,.86,2.8,.71);P.rotation.z=-I;let H=ke(h,A%2===0?lr:go,b+D*6.28,v+N*6.28,S+.72,.55,.2,.08);H.rotation.z=-I;let X=ke(h,yn,b+D*4.24,v+N*4.24,S+.82,.44,.72,.25);X.rotation.z=-I}let _=new fn(new ci(5.09,.092,6,10,ji/9),lr,12);_.name="Anillo de confinamiento";let w=new je;for(let A=0;A<12;A++)_.setMatrixAt(A,w.makeRotationZ(A*ji/6));_.position.set(b,v,S+.95),s.addMoving(_);for(let A of[-1,1]){let I=b+A*7.45;p(i.citadel,I,E+5.9,y-2.15,2.82,11.8,5.2,"citadel");for(let D of[-1,1])ke(h,mt,I+D*1.24,E+5.9,y+.57,.24,11.8,.35),ke(h,ws.citadel,I+D*1.16,E+6.5,y+.77,.083,10.45,.08);ke(h,yn,I,E+5.83,y+.54,1.92,10.94,.15);for(let D=0;D<13;D++){let N=ke(h,d[0],I,E+1.38+D*.7,y+.68,1.83,.51,.39);N.rotation.x=-.25,ke(h,D%3===0?lr:ws.citadel,I,E+1.09+D*.7,y+.72,1.58,.141,.17)}for(let D of[1.2,10.9])ke(h,a,I,E+D,y+.91,2.69,.51,.26);l.push({x:I,y:E+1.5,z:y+1.1,hot:!0,scale:1.25});for(let D=0;D<12;D++)ke(h,D%3===2?lr:mt,b+A*2.68,E+.011,y+2.6+D*1.92,.105,.02,1.36);for(let D=0;D<4;D++){let N=b+A*3.36,P=y+3.55+D*4.04,H=ke(h,lr,N,E+.012,P,.14,.02,1.12);H.rotation.y=A*.69}}return p(mt,b,E+6.49,y-.18,6.21,1.49,1.23,"citadel",!1),o.mount(h,"NÚCLEO",b,E+6.49,y+.45,5.94,1.4),o.mount(h,"META",b,E+.013,y+5,4.2,1.29,-ji/2),o.mount(h,"arrow",b,E+.013,y+8.8,3.15,.94,-ji/2),{rotors:c,vents:l,rotor:_}}function e0(s,e){return new et({side:vi,depthWrite:!1,fog:!1,uniforms:{uSkyTexA:{value:s},uSkyTexB:{value:e},uZenith:{value:new re("#1b0c09")},uHorizon:{value:new re("#b8471a")},uGround:{value:new re("#260d08")},uSkyTint:{value:new re("#fff4eb")},uAzimuthOffset:{value:0},uTime:{value:0}},vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uSkyTexA;
      uniform sampler2D uSkyTexB;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform vec3 uSkyTint;
      uniform float uAzimuthOffset;
      uniform float uTime;
      varying vec3 vWorldDir;

      const float PI = 3.14159265359;

      void main() {
        vec3 d = normalize(vWorldDir);
        float azim = atan(d.z, d.x) + uAzimuthOffset + uTime * 0.003;
        float uNorm = azim / (2.0 * PI) + 0.5;

        // Dual 180-degree mirrored bands offset by 90 degrees so each texture's
        // mirror folds occur where its blend weight is strictly 0.0 (zero seams).
        float uA = uNorm * 2.0;
        float uB = uNorm * 2.0 + 0.5;
        float s = sin(2.0 * PI * uNorm);
        float blendW = s * s;

        // Map elevation from slightly below horizon up toward zenith
        float elev = asin(clamp(d.y, -1.0, 1.0)) / (0.5 * PI);
        float v = clamp((elev + 0.07) / 0.92, 0.005, 0.995);

        vec3 texA = texture2D(uSkyTexA, vec2(uA, v)).rgb;
        vec3 texB = texture2D(uSkyTexB, vec2(uB, v)).rgb;
        vec3 source = mix(texB, texA, blendW);
        float smoke = dot(source, vec3(0.41,0.43,0.16));
        vec3 clouds = mix(uZenith, uHorizon, clamp(smoke * 2.75,0.0,1.0));
        vec3 col = mix(clouds, source * uSkyTint, 0.12 + 0.53 * uSkyTint.r);
        col += uHorizon * max(0., smoke - 0.34) * 1.75;

        // Pale eclipse above the skyline, with the same moving cloud layer in front.
        vec3 axis=normalize(vec3(-0.117,0.303,-1.0));
        float limb=length(d-axis);
        float gap=abs(limb-.077);
        float shade=1.-smoothstep(.073,.078,limb);
        float haze=1.-smoothstep(.09,.72,smoke);
        float rim=exp(-gap*265.)*.94+exp(-gap*60.)*.22;
        vec3 plasma=mix(uHorizon,vec3(1.0,.82,.57),.45);
        float phase=dot(d-axis,vec3(-8.0,6.0,0.7))+.8;
        col=mix(col,uZenith*.62+plasma*.008,shade*haze*.94);
        col+=plasma*(rim*(.75+max(0.,phase)*.88)+exp(-limb*11.)*.27)*haze;
        // A sparse trail of hot debris descends through the clouds.
        float meteor=uTime*.125;
        float progress=fract(meteor);
        float seed=fract(sin(floor(meteor)*78.13+2.3)*6587.6);
        vec3 tip=normalize(vec3(-.56+.83*seed+.39*progress,.83-.73*progress,-1.));
        vec3 away=d-tip;
        float tail=clamp(dot(away,vec3(-.472,.875,0.)),0.,.191);
        float line=length(away-vec3(-.472,.875,0.)*tail);
        float exposure=smoothstep(.03,.2,progress)*(1.-smoothstep(.76,.94,progress));
        col+=(plasma+vec3(.35,.03,.01))*haze*exposure*(exp(-line*470.)+exp(-line*126.)*.28)*exp(-tail*21.)*1.75;

        // Smooth zenith cap to eliminate spherical UV pinching overhead
        float zenithFade = smoothstep(0.70, 0.96, elev);
        col = mix(col, uZenith, zenithFade * 0.85);

        // Smooth horizon glow band + smoky abyss fade below horizon
        float horizonBand = exp(-abs(elev - 0.01) * 16.0);
        col += uHorizon * horizonBand * 0.14;

        float groundFade = (1.0-smoothstep(-0.22, 0.02, elev));
        col = mix(col, uGround, groundFade);

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function t0(s,e){return new et({fog:!0,uniforms:vn.merge([Ee.fog,{uLavaTexA:{value:s},uLavaTexB:{value:e},uTime:{value:0},uColorA:{value:new re("#2a0804")},uColorB:{value:new re("#e6420e")},uColorC:{value:new re("#ffcc44")},uZoneMix:{value:.48}}]),vertexShader:`
      varying vec3 vWorldPos;
      #include <fog_pars_vertex>
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      uniform sampler2D uLavaTexA;
      uniform sampler2D uLavaTexB;
      uniform float uTime;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      uniform vec3 uColorC;
      uniform float uZoneMix;
      varying vec3 vWorldPos;
      #include <fog_pars_fragment>

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }
      float fbm2(vec2 p) {
        float v = 0.0;
        v += 0.65 * noise(p);
        v += 0.35 * noise(p * 2.13 + vec2(9.2, 4.7));
        return v;
      }

      void main() {
        // World-space UV tiling preserving exact 16:9 aspect ratio (20.8m x 11.7m per tile)
        // so volcanic rocks, rusted grates, bolts, and lava cracks stay crisp and unstretched.
        vec2 tileScale = vec2(1.0 / 20.8, 1.0 / 11.7);
        vec2 uvA = vWorldPos.xz * tileScale;
        // Phase-shifted and slightly rescaled UVs for Texture B to eliminate large-scale grid repetition
        vec2 uvB = vWorldPos.xz * (tileScale * 0.92) + vec2(0.41, 0.63);

        // Smooth macro patches switch organically between volcanic rock+grates (A) and fissure magma (B)
        float macro = fbm2(vWorldPos.xz * 0.026 + vec2(3.1, 7.4));
        float mixMask = smoothstep(uZoneMix - 0.14, uZoneMix + 0.14, macro);

        vec3 texA = texture2D(uLavaTexA, uvA).rgb;
        vec3 texB = texture2D(uLavaTexB, uvB).rgb;
        vec3 texCol = mix(texA, texB, mixMask);

        // Isolate only the glowing orange-red molten lava cracks (leaving dark basalt & rusted steel crisp)
        float warmth = max(texCol.r - texCol.b * 1.38, 0.0);
        float luma = dot(texCol, vec3(0.299, 0.587, 0.114));
        float lavaMask = smoothstep(0.13, 0.40, warmth) * smoothstep(0.08, 0.28, luma);
        float hotCore = smoothstep(0.30, 0.68, warmth) * smoothstep(0.22, 0.52, luma);

        // Subtle organic molten heat pulse flowing along the cracks while solid rock/metal stays anchored
        float flowA = noise(vWorldPos.xz * 0.16 + vec2(uTime * 0.26, -uTime * 0.34));
        float flowB = noise(vWorldPos.xz * 0.34 + vec2(-uTime * 0.20, uTime * 0.29) + 5.7);
        float heatPulse = 0.66 + 0.34 * (flowA * 0.6 + flowB * 0.4);

        // Balanced exposure for dark volcanic rock & rusted metal detail without washing out
        vec3 rockBase = texCol * 1.24 + uColorA * (0.045 * (1.0 - lavaMask));
        vec3 veinGlow = mix(texCol * 1.35, uColorB * 1.22, 0.32) * lavaMask * (0.30 + 0.38 * heatPulse);
        vec3 coreGlow = uColorC * hotCore * (0.24 + 0.36 * heatPulse);

        vec3 col = rockBase * 0.67 + veinGlow * 1.74 + coreGlow * 2.5;

        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function i0(s,e){return new et({transparent:!0,depthWrite:!1,side:Ht,blending:St,uniforms:{uTime:{value:0},uColor:{value:new re(s)},uVortexMap:{value:e??null},uHasMap:{value:e?1:0}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uColor;
      uniform sampler2D uVortexMap;
      uniform float uHasMap;
      varying vec2 vUv;

      vec2 rotate2d(vec2 p, float a) {
        float c = cos(a);
        float s = sin(a);
        return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
      }

      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float edgeMask = 1.0 - smoothstep(0.68, 1.0, r);
        if (edgeMask <= 0.002) discard;

        float ang = atan(p.y, p.x);
        float swirlWave = sin(ang * 5.0 - uTime * 3.8 + r * 8.5) * 0.5 + 0.5;
        float coreGlow = exp(-r * 2.5);

        if (uHasMap > 0.5) {
          // Aspect-correct 16:9 plasma texture (0.5625 x 1.0) and counter-rotate two spiral layers
          vec2 pA = rotate2d(p, -uTime * 0.72 + r * 1.55);
          vec2 uvA = vec2(pA.x * 0.5625, pA.y) * 0.46 + vec2(0.5 + uTime * 0.025, 0.5);

          vec2 pB = rotate2d(p, uTime * 0.44 - r * 2.1);
          vec2 uvB = vec2(pB.x * 0.5625, pB.y) * 0.34 + vec2(0.5 - uTime * 0.02, 0.5 + uTime * 0.015);

          vec3 texA = texture2D(uVortexMap, uvA).rgb;
          vec3 texB = texture2D(uVortexMap, uvB).rgb;

          vec3 plasma = mix(texA, texB, 0.42) + texA * texB * 1.15;
          plasma = pow(max(plasma, vec3(0.0)), vec3(1.18));
          float lum = dot(plasma, vec3(0.299, 0.587, 0.114));

          // Preserve rich fiery plasma texture while subtly accenting the outer rim with zone color
          float rimHalo = smoothstep(0.58, 0.90, r) * (1.0 - smoothstep(0.88, 1.0, r));
          vec3 hotCore = mix(vec3(1.0, 0.62, 0.18), vec3(1.0, 0.94, 0.80), coreGlow) * coreGlow * 0.65;
          vec3 col = plasma * (1.85 + 0.35 * swirlWave) + hotCore + uColor * rimHalo * 0.42;

          float alpha = clamp(edgeMask * (0.35 + lum * 1.05 + coreGlow * 0.42 + rimHalo * 0.28), 0.0, 0.95);
          gl_FragColor = vec4(col, alpha);
        } else {
          float ring = smoothstep(1.0, 0.25, r);
          float alpha = clamp((ring * (0.45 + 0.45 * swirlWave) + coreGlow * 0.7), 0.0, 0.92);
          vec3 col = mix(uColor, vec3(1.0), coreGlow * 0.65 + swirlWave * 0.2) * 1.6;
          gl_FragColor = vec4(col, alpha);
        }
      }
    `})}function n0(){return new et({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,uniforms:{uOpacity:{value:.48}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float d = length(vUv - 0.5) * 2.0;
        float alpha = (1.0 - smoothstep(0.15, 1.0, d)) * uOpacity;
        gl_FragColor = vec4(0.02, 0.03, 0.06, alpha);
      }
    `})}function vh(s,e=.42){let t=[0,Math.PI/3,2*Math.PI/3],i=-s*.5,n=s*.5,r=.32,o=.68,a=[],c=[],l=[],h=[];for(let u=0;u<t.length;u++){let f=t[u],m=Math.cos(f)*e,x=Math.sin(f)*e,p=-Math.sin(f),g=Math.cos(f),b=u*4;a.push(-m,-x,i,m,x,i,m,x,n,-m,-x,n);for(let E=0;E<4;E++)c.push(p,g,0);l.push(0,r,0,o,1,o,1,r),h.push(b,b+1,b+2,b,b+2,b+3)}let d=new st;return d.setAttribute("position",new ze(a,3)),d.setAttribute("normal",new ze(c,3)),d.setAttribute("uv",new ze(l,2)),d.setIndex(h),d}function yh(s,e){return new et({transparent:!0,depthWrite:!1,side:Ht,blending:St,fog:!1,uniforms:{uMap:{value:s},uOpacity:{value:e?.opacity??1},uBoost:{value:e?.boost??1.75},uBeamLen:{value:e?.beamLen??14},uTime:{value:0},uScrollSpeed:{value:e?.scrollSpeed??2.6}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uOpacity;
      uniform float uBoost;
      uniform float uBeamLen;
      uniform float uTime;
      uniform float uScrollSpeed;
      varying vec2 vUv;
      void main() {
        float repeatU = max(1.0, uBeamLen / 7.5);
        vec2 uv = vec2(vUv.x * repeatU - uTime * uScrollSpeed, vUv.y);
        vec3 tex = texture2D(uMap, uv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.04, 0.18, luma);
        // Subtle vertical edge feather so the ribbon never clips sharply
        float edgeV = 1.0 - smoothstep(0.38, 0.50, abs(vUv.y - 0.5));
        float alpha = key * edgeV * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uBoost * key * edgeV, alpha);
      }
    `})}var cr=16/9;function xh(s,e,t,i,n=4.5){let r=n*cr;ar(s,e,t,i,r,r,n,n)}function xo(s){s.position.set(0,0,0),s.updateMatrixWorld(!0);let e=new xi().setFromObject(s);isFinite(e.min.y)&&(s.position.y-=e.min.y)}function Na(s,e){let t=s.attributes.uv;for(let i=0;i<6;i++){let[n,r,o,a,c]=e[i]??e[0],l=i*4;for(let h=0;h<4;h++){let d=t.getX(l+h),u=t.getY(l+h),f=c?u:d,m=c?d:u;t.setXY(l+h,n+f*(o-n),r+m*(a-r))}}t.needsUpdate=!0}async function s0(s,e){let t=new gs().setURLModifier(Pn);t.onProgress=(B,le,Ye)=>e?.(le,Ye);let i=new Ws(t),n=new ho(t),r=[],[o,a,c,l,h,d,u,f,m,x,p,g,b,E,y,v,S,R,_,w,A,I,D,N,P,H,X,q,$,k,O,J,_e,pe,ie,me,Se,Y,K,ce,Ae,xe,qe,It,Ge,ot,yt,Qe,Ct,Zt,di,Pt,kt,z,ni,gt,L,M,V,Z,Q,de,ye,ee,ne,be,Pe,Me,fe,Ue]=await Promise.all([n.loadAsync("assets/models/weapons.glb"),n.loadAsync("assets/models/enemies.glb"),n.loadAsync("assets/models/portal.glb"),i.loadAsync("assets/optimized/textures/skybox_ember_1.webp"),i.loadAsync("assets/optimized/textures/skybox_ember_2.webp"),i.loadAsync("assets/optimized/textures/lava_volcanic_metal.webp"),i.loadAsync("assets/optimized/textures/lava_volcanic_fissure.webp"),i.loadAsync("assets/optimized/textures/pipe_industrial_1.webp"),i.loadAsync("assets/optimized/textures/pipe_industrial_2.webp"),i.loadAsync("assets/optimized/textures/floor_foundry.webp"),i.loadAsync("assets/optimized/textures/floor_spire.webp"),i.loadAsync("assets/optimized/textures/floor_void.webp"),i.loadAsync("assets/optimized/textures/floor_reactor.webp"),i.loadAsync("assets/optimized/textures/floor_citadel.webp"),i.loadAsync("assets/optimized/textures/arch_foundry.webp"),i.loadAsync("assets/optimized/textures/arch_spire.webp"),i.loadAsync("assets/optimized/textures/arch_void.webp"),i.loadAsync("assets/optimized/textures/arch_reactor.webp"),i.loadAsync("assets/optimized/textures/arch_citadel.webp"),i.loadAsync("assets/optimized/textures/weapon_blaster_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_chaingun_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_shotgun_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_rocket_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_railgun_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_railgun_parts_sheet.webp"),i.loadAsync("assets/optimized/textures/weapon_grenade_sheet.webp"),i.loadAsync("assets/optimized/textures/projectile_blaster_energy.webp"),i.loadAsync("assets/optimized/textures/projectile_rocket_sheet.webp"),i.loadAsync("assets/optimized/textures/projectile_grenade_sheet.webp"),i.loadAsync("assets/optimized/textures/projectile_shotgun_shell_sheet.webp"),i.loadAsync("assets/optimized/textures/projectile_chaingun_shell_sheet.webp"),i.loadAsync("assets/optimized/textures/projectile_railgun_beam.webp"),i.loadAsync("assets/optimized/textures/projectile_shotgun_pellets.webp"),i.loadAsync("assets/optimized/textures/enemy_plasma_core.webp"),i.loadAsync("assets/optimized/textures/enemy_tracking_laser.webp"),i.loadAsync("assets/optimized/textures/decal_scorch_atlas.webp"),i.loadAsync("assets/optimized/textures/decal_bullet_atlas.webp"),i.loadAsync("assets/optimized/textures/fx_particles_atlas.webp"),i.loadAsync("assets/optimized/textures/prop_crates_sheet.webp"),i.loadAsync("assets/optimized/textures/prop_cargo_crate.webp"),i.loadAsync("assets/optimized/textures/prop_crusher.webp"),i.loadAsync("assets/optimized/textures/prop_destructible_wall.webp"),i.loadAsync("assets/optimized/textures/prop_target_switch.webp"),i.loadAsync("assets/optimized/textures/prop_laser_barrier.webp"),i.loadAsync("assets/optimized/textures/prop_energy_bridge.webp"),i.loadAsync("assets/optimized/textures/prop_jump_pad.webp"),i.loadAsync("assets/optimized/textures/prop_trim_lights.webp"),i.loadAsync("assets/optimized/textures/prop_hazard_barrier.webp"),i.loadAsync("assets/optimized/textures/turret_steel.webp"),i.loadAsync("assets/optimized/textures/turret_rust.webp"),i.loadAsync("assets/optimized/textures/turret_hazard.webp"),i.loadAsync("assets/optimized/textures/turret_sensor.webp"),i.loadAsync("assets/optimized/textures/turret_welds.webp"),i.loadAsync("assets/optimized/textures/turret_grime.webp"),i.loadAsync("assets/optimized/textures/enforcer_steel.webp"),i.loadAsync("assets/optimized/textures/enforcer_rust.webp"),i.loadAsync("assets/optimized/textures/enforcer_hazard.webp"),i.loadAsync("assets/optimized/textures/enforcer_visor.webp"),i.loadAsync("assets/optimized/textures/enforcer_rings.webp"),i.loadAsync("assets/optimized/textures/enforcer_armor.webp"),i.loadAsync("assets/optimized/textures/mutant_steel.webp"),i.loadAsync("assets/optimized/textures/mutant_hazard.webp"),i.loadAsync("assets/optimized/textures/mutant_cables.webp"),i.loadAsync("assets/optimized/textures/mutant_visor.webp"),i.loadAsync("assets/optimized/textures/mutant_vent.webp"),i.loadAsync("assets/optimized/textures/mutant_pistons.webp"),i.loadAsync("assets/optimized/textures/portal_frame.webp"),i.loadAsync("assets/optimized/textures/portal_vortex.webp"),i.loadAsync("assets/optimized/textures/portal_rings.webp"),i.loadAsync("assets/optimized/textures/portal_pedestal.webp")]),He={foundry:x,spire:p,void:g,reactor:b,citadel:E},We={foundry:y,spire:v,void:S,reactor:R,citadel:_};for(let B of[l,h])B.colorSpace=nt,B.wrapS=ds,B.wrapT=Xt,B.anisotropy=4,B.needsUpdate=!0;for(let B of[d,u])B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.needsUpdate=!0;for(let B of[f,m])B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.needsUpdate=!0;for(let B of Object.values(He))B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of Object.values(We))B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of[K,ce,Ae,xe,qe,It,Ge,ot,yt,Qe])B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of[w,A,I,D,N,P,H])B.colorSpace=nt,B.flipY=!1,B.wrapS=Xt,B.wrapT=Xt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of[X,q,$,k,O,J,_e,pe,ie,me,Se,Y])B.colorSpace=nt,B.flipY=!0,B.wrapS=Xt,B.wrapT=Xt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;ie.wrapS=Gt,ie.needsUpdate=!0;for(let B of[Ct,Zt,di,kt,z,ni,gt,L,Z,Q,de,ye,be])B.colorSpace=nt,B.flipY=!1,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of[Pt,M,V,ee,ne])B.colorSpace=nt,B.flipY=!1,B.wrapS=Xt,B.wrapT=Xt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;for(let B of[Pe,Me,fe,Ue])B.colorSpace=nt,B.wrapS=Gt,B.wrapT=Gt,B.anisotropy=8,B.minFilter=ai,B.magFilter=Mt,B.needsUpdate=!0;Pe.flipY=!1,Pe.repeat.set(.5625*.85,.85),Pe.needsUpdate=!0,fe.repeat.set(3,1),fe.needsUpdate=!0,r.push(l,h,d,u,f,m,x,p,g,b,E,y,v,S,R,_,w,A,I,D,N,P,H,X,q,$,k,O,J,_e,pe,ie,me,Se,Y,K,ce,Ae,xe,qe,It,Ge,ot,yt,Qe,Ct,Zt,di,Pt,kt,z,ni,gt,L,M,V,Z,Q,de,ye,ee,ne,be,Pe,Me,fe,Ue);let U=Ni.foundry,ve=new Vo(U.fogColor,U.fogDensity);s.fog=ve;let te=new ia(U.hemiSky,U.hemiGround,U.hemiIntensity);s.add(te);let he=new mn(U.dirColor,U.dirIntensity);he.position.set(22,42,18),he.castShadow=!0,he.shadow.mapSize.set(1024,1024),he.shadow.camera.near=2,he.shadow.camera.far=140;let Te=32;he.shadow.camera.left=-Te,he.shadow.camera.right=Te,he.shadow.camera.top=Te,he.shadow.camera.bottom=-Te,he.shadow.bias=-6e-4,s.add(he),s.add(he.target);let oe=new mn(U.rimColor,U.rimIntensity);oe.position.set(-24,18,-32),s.add(oe);let Le=e0(l,h),De=new se(new pn(320,32,20),Le);De.frustumCulled=!1,De.renderOrder=999,s.add(De);let ut=t0(d,u),ft=new se(new ei(280,760,1,1),ut);ft.rotation.x=-Math.PI/2,ft.position.set(0,-6.5,-340),s.add(ft);let Yt=(B,le,Ye,ae)=>new Ke({map:B,bumpMap:B,bumpScale:ae,color:16777215,roughness:le,metalness:Ye}),Ki=new Ke({map:xe,bumpMap:xe,bumpScale:.06,color:16777215,emissive:new re(3807240),emissiveIntensity:.24,roughness:.72,metalness:.32}),Eh=new Ke({map:Ae,bumpMap:Ae,bumpScale:.065,color:16777215,roughness:.44,metalness:.72}),Th=new Ke({map:ce,bumpMap:ce,bumpScale:.05,color:16777215,roughness:.6,metalness:.56}),Ba=new Ke({map:Ge,emissiveMap:Ge,color:16777215,emissive:new re(16777215),emissiveIntensity:1.35,transparent:!0,opacity:.92,roughness:.28,metalness:.55}),_o={foundry:[.835,.995],spire:[.67,.83],void:[.835,.995],reactor:[.67,.83],citadel:[.5,.665]},Rs=B=>new Ke({map:yt,emissiveMap:yt,color:new re(16777215).lerp(new re(B),.32),emissive:new re(16777215).lerp(new re(B),.45),emissiveIntensity:1.55,roughness:.3,metalness:.62}),Ua={foundry:Rs(16746530),spire:Rs(2282478),void:Rs(16498468),reactor:Rs(1096065),citadel:Rs(16007006)},Fa={foundry:4.5,spire:4.5,void:4.5,reactor:4.2,citadel:4.5},Dn={foundry:Yt(He.foundry,.68,.58,.06),spire:Yt(He.spire,.76,.34,.055),void:Yt(He.void,.54,.56,.06),reactor:Yt(He.reactor,.62,.62,.065),citadel:Yt(He.citadel,.46,.72,.05)},As={foundry:Yt(We.foundry,.66,.56,.05),spire:Yt(We.spire,.76,.34,.045),void:Yt(We.void,.58,.52,.055),reactor:Yt(We.reactor,.56,.62,.048),citadel:Yt(We.citadel,.46,.72,.042)},tn=[],jt=new ph,Cs=new mh,bo=new Ke({map:Qe,color:16777215,roughness:.6,metalness:.38});for(let B=0;B<bs.length;B++){let le=bs[B],Ye=le.kind??"solid",ae=new zt(le.w,le.h,le.d),ue;if(Ye==="destructible")xh(ae,le.w,le.h,le.d,4.2),ue=Ki.clone();else if(Ye==="crusher")xh(ae,le.w,le.h,le.d,3.6),ue=Eh.clone();else if(Ye==="bridge"){let Bt=Math.max(1,Math.round(le.d/(le.w*.5625)));Na(ae,[[0,0,.14,Bt],[.86,0,1,Bt],[0,0,1,Bt],[0,0,1,Bt],[0,0,1,.15],[0,0,1,.15]]),ue=Ba.clone(),le.trimColor&&ue.emissive.setHex(16777215).lerp(new re(le.trimColor),.35)}else if(Ye==="laser")ue=Ym(le,It);else{let Bt=(le.h>=2.2||le.detail==="beam"||le.detail==="rail")&&(Ye==="solid"||Ye==="moving"),Ut=!Bt&&Math.abs(le.w-le.h)<.08&&Math.abs(le.h-le.d)<.08&&le.w<=2;if(Bt)xh(ae,le.w,le.h,le.d,4.5),ue=As[le.zone];else if(Ut)xh(ae,le.w,le.h,le.d,1.8),ue=Th;else{let Tt=Fa[le.zone],Ft=Tt*cr,pt=4.2,_i=pt*cr;ar(ae,le.w,le.h,le.d,Ft,_i,pt,Tt);let Ai=As[le.zone],rs=Dn[le.zone];ue=[Ai,Ai,rs,rs,Ai,Ai]}}let Ve=new se(ae,ue);if(Ve.position.set(le.x,le.y,le.z),Ve.castShadow=Ye!=="laser"&&Ye!=="bridge",Ve.receiveShadow=Ye!=="laser",le.trimColor&&(Ye==="solid"||Ye==="moving"||Ye==="crusher")){let Bt=Ua[le.zone],[Ut,Tt]=_o[le.zone],Ft=.16,pt=le.w+.06,_i=Math.max(1,pt/2.2),Ai=new zt(pt,Ft,.14);Na(Ai,[[0,Ut,.12,Tt],[0,Ut,.12,Tt],[0,Ut,_i,Tt],[0,Ut,_i,Tt],[0,Ut,_i,Tt],[0,Ut,_i,Tt]]);let rs=new se(Ai,Bt);rs.position.set(0,le.h/2-Ft/2,-le.d/2),Ve.add(rs);let Ls=new se(Ai,Bt);Ls.position.set(0,le.h/2-Ft/2,le.d/2),Ve.add(Ls)}let Ot=Ye!=="bridge";Ve.visible=Ot,$m(Ve,le,Cs,bo),Ye==="solid"?jt.fixed.add(Ve):jt.addMoving(Ve),tn.push({...is(le,B),mesh:Ve})}let Nn=i.load("assets/optimized/ui/rustfall_logo.webp");Nn.colorSpace=nt,Nn.anisotropy=4,r.push(Nn);let Mo=[],{rotors:za,vents:wh,rotor:Rh}=Qm({batches:jt,colliders:tn,scenic:Mo,signs:Cs,hazard:bo,walls:As,pipeTextures:[f,m],logo:Nn}),So=[],Ah=new Ke({map:ot,emissiveMap:ot,color:16777215,emissive:new re(16777215),emissiveIntensity:.78,metalness:.62,roughness:.36});for(let B of Ta){let le=new ct;le.position.set(B.x,B.y,B.z);let Ye=new oi(B.radius,B.radius*1.12,.24,24),ae=Ye.attributes.uv,ue=Ye.attributes.normal;for(let Tt=0;Tt<ae.count;Tt++){let Ft=ue.getY(Tt),pt=ae.getX(Tt),_i=ae.getY(Tt);Math.abs(Ft)>.5?ae.setXY(Tt,.28125+(pt-.5)*.51,.5+(_i-.5)*.91):ae.setXY(Tt,.57+pt*.41,.04+_i*.16)}ae.needsUpdate=!0;let Ve=new se(Ye,Ah);Ve.position.y=-.035,le.add(Ve);let Ot=1949403,Bt=new Ke({color:Ot,emissive:new re(Ot),emissiveIntensity:1.9,roughness:.2}),Ut=new se(new ci(B.radius*.88,.08,10,24),Bt);Ut.rotation.x=Math.PI/2,Ut.position.y=.12,le.add(Ut),So.push(Ut),jt.addMoving(le)}let Is=[];for(let B of ju){let le=new Ke({map:qe,emissiveMap:qe,color:16777215,emissive:new re(16729122),emissiveIntensity:1.55,roughness:.4,metalness:.62}),Ye=new zt(B.radius*1.48,B.radius*1.48,B.radius*.44),ae=[.375,.25,.415,.75],ue=[.375,.25,.625,.75];Na(Ye,[ae,ae,ae,ae,ue,ue]);let Ve=new se(Ye,le);Ve.position.set(B.x,B.y,B.z),jt.addMoving(Ve);let Ot=new Ke({color:16777215,emissive:new re(16733508),emissiveIntensity:1.45,roughness:.3}),Bt=new se(new ci(B.radius*1.05,.1,10,24),Ot);Bt.position.set(B.x,B.y,B.z),jt.addMoving(Bt),Is.push({def:B,mesh:Ve,ring:Bt,activated:!1})}let T=c.scene.getObjectByName("Portal_Arch")??c.scene;T.traverse(B=>{if(!B.isMesh)return;let le=B,Ye=Array.isArray(le.material)?le.material:[le.material];for(let ae of Ye)ae instanceof Ke&&(ae.name==="PortalFrame"?(ae.map=Pe,ae.bumpMap=Pe,ae.bumpScale=.042,ae.color.setHex(16777215),ae.metalness=.72,ae.roughness=.42,ae.envMapIntensity=1.25,ae.needsUpdate=!0):ae.name==="PortalTrim"?(ae.map=Pe,ae.bumpMap=Pe,ae.bumpScale=.032,ae.color.setHex(14870768),ae.metalness=.8,ae.roughness=.34,ae.envMapIntensity=1.35,ae.needsUpdate=!0):ae.name==="PortalNodeGlow"&&(ae.color.setHex(16747556),ae.emissive.setHex(16734730),ae.emissiveIntensity=.95,ae.metalness=.35,ae.roughness=.25,ae.needsUpdate=!0))});let F=new Ke({map:Ue,bumpMap:Ue,bumpScale:.045,metalness:.62,roughness:.48,envMapIntensity:1.15,emissive:new re(16751164),emissiveMap:Ue,emissiveIntensity:.16}),j=new zt(6.4,.1,2.8);ar(j,6.4,.1,2.8,2.6*cr,1.6*cr,1.6,2.6);let G=new zt(5.5,.08,1.9);ar(G,5.5,.08,1.9,2.6*cr,1.6*cr,1.6,2.6);let W=new Ke({map:fe,bumpMap:fe,bumpScale:.035,metalness:.78,roughness:.34,envMapIntensity:1.3,emissive:new re(16747556),emissiveMap:fe,emissiveIntensity:.58}),Re=new ci(1.74,.14,12,40),Ie=new ci(1.38,.095,10,36),we=new ei(3.45,3.45),Ne=[],Fe=[],Je=new Set([3,6,9,12]);for(let B of Nt){let le=Je.has(B.checkpointIndex)||B.isVictory===!0,Ye=B.isVictory?16498468:Ni[B.targetZone].portalColor;if(le){let ae=new se(j,F);ae.position.set(B.x,B.y+.05,B.z),ae.castShadow=!0,ae.receiveShadow=!0,jt.fixed.add(ae);let ue=new se(G,F);ue.position.set(B.x,B.y+.14,B.z),ue.castShadow=!0,ue.receiveShadow=!0,jt.fixed.add(ue);for(let[pt,_i,Ai,rs]of[[ae,6.4,.1,2.8],[ue,5.5,.08,1.9]]){let{x:Ls,y:Ch,z:M0}=pt.position;tn.push({...is({x:Ls,y:Ch,z:M0,w:_i,h:Ai,d:rs,detail:"step",zone:B.targetZone},tn.length),mesh:pt})}let Ve=T.clone(!0);xo(Ve),Ve.position.set(B.x,B.y+.16,B.z),Ve.traverse(pt=>{pt.isMesh&&(pt.castShadow=!0,pt.receiveShadow=!0)}),jt.addMoving(Ve);for(let pt of[-1,1]){let _i={x:B.x+pt*2.52,y:B.y+2.35,z:B.z,w:.96,h:4.5,d:1.26,zone:B.targetZone,detail:"post"};tn.push({...is(_i,tn.length),mesh:Ve})}let Ot=B.y+2.82,Bt=new se(Re,W);Bt.position.set(B.x,Ot,B.z),Bt.scale.set(1,1,.55),Bt.castShadow=!0,Bt.receiveShadow=!0,jt.addMoving(Bt);let Ut=new se(Ie,W);Ut.position.set(B.x,Ot,B.z),Ut.scale.set(1,1,.48),Ut.castShadow=!0,Ut.receiveShadow=!0,jt.addMoving(Ut),Fe.push({outer:Bt,inner:Ut,phase:B.checkpointIndex*.9});let Tt=i0(Ye,Me);Ne.push(Tt);let Ft=new se(we,Tt);Ft.position.set(B.x,Ot,B.z),jt.addMoving(Ft)}else if(B.checkpointIndex>0){let ae=new Ke({map:fe,color:Ye,emissive:new re(Ye),emissiveMap:fe,emissiveIntensity:1.65,metalness:.65,roughness:.28}),ue=new se(new ci(1.5,.1,10,28),ae);ue.rotation.x=Math.PI/2,ue.position.set(B.x,B.y+.12,B.z),jt.fixed.add(ue)}}let it={TurretMatSteel:{tex:Ct,bumpScale:.032,metalness:.74,roughness:.4,envMapIntensity:1.25},TurretMatRust:{tex:Zt,bumpScale:.048,metalness:.36,roughness:.74,envMapIntensity:.85},TurretMatHazard:{tex:di,bumpScale:.024,metalness:.28,roughness:.48,envMapIntensity:1},TurretMatSensor:{tex:Pt,metalness:.24,roughness:.16,envMapIntensity:1.35,emissiveHex:16742178,emissiveIntensity:1.85},TurretMatWelds:{tex:kt,bumpScale:.042,metalness:.64,roughness:.48,envMapIntensity:1.15},TurretMatGrime:{tex:z,bumpScale:.036,metalness:.48,roughness:.64,envMapIntensity:.95},EnforcerMatSteel:{tex:ni,bumpScale:.032,metalness:.78,roughness:.36,envMapIntensity:1.28},EnforcerMatRust:{tex:gt,bumpScale:.048,metalness:.36,roughness:.72,envMapIntensity:.85},EnforcerMatHazard:{tex:L,bumpScale:.024,metalness:.28,roughness:.46,envMapIntensity:1},EnforcerMatVisor:{tex:M,metalness:.2,roughness:.16,envMapIntensity:1.35,emissiveHex:16726808,emissiveIntensity:2.1},EnforcerMatRings:{tex:V,metalness:.18,roughness:.16,envMapIntensity:1.4,emissiveHex:16739864,emissiveIntensity:2.4},EnforcerMatArmor:{tex:Z,bumpScale:.038,metalness:.7,roughness:.42,envMapIntensity:1.2},MutantMatSteel:{tex:Q,bumpScale:.036,metalness:.74,roughness:.4,envMapIntensity:1.25},MutantMatHazard:{tex:de,bumpScale:.024,metalness:.28,roughness:.46,envMapIntensity:1},MutantMatCables:{tex:ye,bumpScale:.052,metalness:.46,roughness:.5,envMapIntensity:1.12},MutantMatVisor:{tex:ee,metalness:.24,roughness:.18,envMapIntensity:1.35,emissiveHex:16726548,emissiveIntensity:2},MutantMatVent:{tex:ne,metalness:.22,roughness:.2,envMapIntensity:1.35,emissiveHex:16734738,emissiveIntensity:2.15},MutantMatPistons:{tex:be,bumpScale:.042,metalness:.76,roughness:.34,envMapIntensity:1.3}};a.scene.traverse(B=>{if(!B.isMesh)return;let le=B,Ye=Array.isArray(le.material)?le.material:[le.material];for(let ae of Ye){if(!(ae instanceof Ke))continue;let ue=it[ae.name];ue&&(ae.map=ue.tex,ae.color.setHex(16777215),ae.metalness=ue.metalness,ae.roughness=ue.roughness,ae.envMapIntensity=ue.envMapIntensity,ue.bumpScale!==void 0&&(ae.bumpMap=ue.tex,ae.bumpScale=ue.bumpScale),ue.emissiveHex!==void 0&&(ae.emissiveMap=ue.tex,ae.emissive.setHex(ue.emissiveHex),ae.emissiveIntensity=ue.emissiveIntensity??1.75),ae.needsUpdate=!0)}});let Be=a.scene.getObjectByName("Enemy_Turret_Base"),xt=a.scene.getObjectByName("Enemy_Turret_Heavy_Base")??Be,Vt=a.scene.getObjectByName("Enemy_Turret_Head"),Lt=a.scene.getObjectByName("Enemy_Turret_Rapid_Head")??Vt,Et=a.scene.getObjectByName("Enemy_Turret_Laser_Head")??Vt,fi=a.scene.getObjectByName("Enemy_Enforcer"),Ce=a.scene.getObjectByName("Enemy_Beast"),gi=a.scene.getObjectByName("Enemy_Beast_Stalker")??Ce,dt=a.scene.getObjectByName("Enemy_Beast_Heavy")??Ce,Bi=n0(),Vi=new ei(2.3,2.3);Vi.rotateX(-Math.PI/2);let _n=vh(1,.36),ns=new ei(1.45,.16),_t=new rt({color:658708,side:Ht}),Wt=new ei(1.37,.1),nn=[];for(let B of um){let le=new ct;le.position.set(B.x,B.y,B.z);let Ye,ae,ue=135,Ve=2.35;if(B.type==="turret"||B.type==="turret_rapid"||B.type==="turret_laser"){let _i=(B.type==="turret_rapid"?xt:Be).clone(!0);xo(_i),le.add(_i);let Ai=new ct;Ai.position.set(0,1.05,0);let Ls=(B.type==="turret_rapid"?Lt:B.type==="turret_laser"?Et:Vt).clone(!0);if(Ls.position.set(0,0,0),Ai.add(Ls),le.add(Ai),Ye=Ai,ue=B.type==="turret_laser"?185:B.type==="turret_rapid"?165:135,Ve=B.type==="turret_rapid"?2.35:2.15,B.type==="turret_laser"){let Ch=yh(ie,{boost:1.6,opacity:.78,beamLen:18,scrollSpeed:2.4});ae=new se(_n,Ch),ae.visible=!1,jt.addMoving(ae,B.z)}}else if(B.type==="enforcer"){let pt=fi.clone(!0);xo(pt),le.add(pt),ue=205,Ve=2.55}else if(B.type==="beast_stalker"){let pt=gi.clone(!0);xo(pt),le.add(pt),ue=190,Ve=2.15}else if(B.type==="beast_heavy"){let pt=dt.clone(!0);xo(pt),le.add(pt),ue=380,Ve=2.85}else{let pt=Ce.clone(!0);xo(pt),le.add(pt),ue=230,Ve=2.25}le.traverse(pt=>{pt.isMesh&&(pt.castShadow=!0,pt.receiveShadow=!0)});let Ot=new ct;Ot.position.set(0,Ve,0);let Bt=new se(ns,_t),Ut=new rt({color:B.type==="beast_heavy"?16347926:16726832,side:Ht}),Tt=new se(Wt,Ut);Tt.position.z=.012,Ot.add(Bt,Tt),Ot.visible=!1,le.add(Ot),jt.addMoving(le);let Ft=new se(Vi,Bi);Ft.position.set(B.x,B.y+.03,B.z),B.type==="beast_heavy"&&Ft.scale.setScalar(1.35),jt.addMoving(Ft),nn.push({def:B,hull:Cm(B),aim:new C,alerted:!1,root:le,head:Ye,shadow:Ft,telegraph:ae,hpBarGroup:Ot,hpBarFill:Tt,x:B.x,y:B.y,z:B.z,hp:ue,maxHp:ue,alive:!0,fireTimer:.7+Math.random()*.7,burstLeft:0,chargeTimer:0,lungeTimer:0,phase:Math.random()*Math.PI*2,hurtFlash:0})}let bt=[],sn=new zt(.76,.52,.56),Bn=[.005,.505,.278,.995],Eo=[.282,.505,.438,.995],Xd=[.005,.165,.278,.495];Na(sn,[Eo,Eo,Xd,Xd,Bn,Bn]);let qd=new zt(.76,.52,.56),Zd=[.502,.505,.768,.995],Yd=[.772,.505,.935,.995],jd=[.502,.165,.768,.495];Na(qd,[Yd,Yd,jd,jd,Zd,Zd]);let d0=new ci(.64,.055,8,20),f0=new Ke({map:K,emissiveMap:K,color:16777215,emissive:new re(16777215),emissiveIntensity:.36,metalness:.46,roughness:.52}),p0=new Ke({color:2287016,emissive:new re(1096065),emissiveIntensity:2,roughness:.2}),m0=new Ke({map:K,emissiveMap:K,color:16777215,emissive:new re(16777215),emissiveIntensity:.36,metalness:.48,roughness:.5}),g0=new Ke({color:16498468,emissive:new re(16096779),emissiveIntensity:2,roughness:.2});for(let B of dm){let le=new ct;le.position.set(B.x,B.y+.72,B.z);let Ye=new se(B.kind==="health"?sn:qd,B.kind==="health"?f0:m0);Ye.castShadow=!0,Ye.receiveShadow=!0,le.add(Ye);let ae=new se(d0,B.kind==="health"?p0:g0);ae.rotation.x=Math.PI/2,ae.position.y=-.52,le.add(ae),jt.addMoving(le),bt.push({def:B,root:le,ring:ae,active:!B.fortuneOnly,collected:!1,phase:Math.random()*Math.PI*2})}let ur=B=>{let le=(o.scene.getObjectByName(B)??o.scene).clone(!0);return le.position.set(0,0,0),le},Ps=(B,le,Ye,ae=16769126,ue=.92)=>{B.traverse(Ve=>{if(!Ve.isMesh)return;let Ot=Ve,Ut=(Array.isArray(Ot.material)?Ot.material:[Ot.material]).map(Tt=>{if(!(Tt instanceof Ke)||!Tt.name.startsWith(Ye))return Tt;let Ft=Tt.clone();return Ft.map=le,Ft.color.setHex(16777215),Ft.envMapIntensity=Ft.name.endsWith("Barrel")?1.55:1.25,Ft.name.endsWith("Glow")&&(Ft.emissiveMap=le,Ft.emissive.setHex(ae),Ft.emissiveIntensity=ue),Ft.needsUpdate=!0,Ft});Ot.material=Array.isArray(Ot.material)?Ut:Ut[0]})},ss={blaster:ur("Weapon_Blaster"),shotgun:ur("Weapon_Shotgun"),rocket:ur("Weapon_Rocket"),railgun:ur("Weapon_Railgun"),grenade:ur("Weapon_Grenade"),chaingun:ur("Weapon_Chaingun")};Ps(ss.blaster,w,"BlasterSheet",16769126,.92),Ps(ss.chaingun,A,"ChaingunSheet"),Ps(ss.shotgun,I,"ShotgunSheet"),Ps(ss.rocket,D,"RocketSheet"),Ps(ss.railgun,N,"RailgunSheet",3718648,1.45),Ps(ss.railgun,P,"RailgunParts"),Ps(ss.grenade,H,"GrenadeSheet");let Kd=new re,Jd=new re,$d=new re,Qd=new re,ef=new re,tf=new re,nf=new re,sf=new re,rf=new re,dr=new re,fr=new re,pr=new re,x0=Km(s),v0=qm(s,m,Y,za,wh),of="foundry",y0=tn.filter(B=>B.kind==="laser"),_0=(B,le,Ye=!1)=>{of=B;let ae=Ni[B],ue=Ye?1:Math.min(1,le*2.4);Kd.set(ae.skyZenith),Jd.set(ae.skyHorizon),$d.set(ae.skyGround),Qd.set(ae.skyTint),ef.set(ae.fogColor),tf.setHex(ae.hemiSky),nf.setHex(ae.hemiGround),sf.setHex(ae.dirColor),rf.setHex(ae.rimColor);let Ve=.48;B==="foundry"?(dr.set("#2a0804"),fr.set("#e6420e"),pr.set("#ffcc44"),Ve=.46):B==="spire"?(dr.set("#1c0c0a"),fr.set("#b83e18"),pr.set("#ff9e44"),Ve=.56):B==="void"?(dr.set("#1c070d"),fr.set("#a82230"),pr.set("#fbbf24"),Ve=.42):B==="reactor"?(dr.set("#141008"),fr.set("#c44a16"),pr.set("#34d399"),Ve=.54):(dr.set("#1a0408"),fr.set("#bd1d2e"),pr.set("#fbbf24"),Ve=.44),Le.uniforms.uZenith.value.lerp(Kd,ue),Le.uniforms.uHorizon.value.lerp(Jd,ue),Le.uniforms.uGround.value.lerp($d,ue),Le.uniforms.uSkyTint.value.lerp(Qd,ue),Le.uniforms.uAzimuthOffset.value+=(ae.skyAzimuthOffset-Le.uniforms.uAzimuthOffset.value)*ue,ut.uniforms.uColorA.value.lerp(dr,ue),ut.uniforms.uColorB.value.lerp(fr,ue),ut.uniforms.uColorC.value.lerp(pr,ue),ut.uniforms.uZoneMix.value+=(Ve-ut.uniforms.uZoneMix.value)*ue,ve.color.lerp(ef,ue),ve.density+=(ae.fogDensity-ve.density)*ue,te.color.lerp(tf,ue),te.groundColor.lerp(nf,ue),te.intensity+=(ae.hemiIntensity-te.intensity)*ue,he.color.lerp(sf,ue),he.intensity+=(ae.dirIntensity-he.intensity)*ue,oe.color.lerp(rf,ue),oe.intensity+=(ae.rimIntensity-oe.intensity)*ue},af=0,b0=(B,le,Ye=!0)=>{af+=le;let ae=af;x0.update(ae,of,le),v0.update(ae,De.position.z,Ye),Rh.rotation.z=-ae*.29;for(let ue of y0)jm(ue,B);Le.uniforms.uTime.value=ae,ut.uniforms.uTime.value=ae;for(let ue of Ne)ue.uniforms.uTime.value=ae;for(let ue of Fe)ue.outer.rotation.z=ae*.55+ue.phase,ue.inner.rotation.z=-ae*.95-ue.phase;for(let ue of So){ue.rotation.z=ae*2.4;let Ve=.94+Math.sin(ae*5.2)*.06;ue.scale.set(Ve,Ve,1)}for(let ue=0;ue<Is.length;ue++){let Ve=Is[ue],Ot=Ve.ring.material;Ot.emissive.setHex(Ve.activated?64949:16722194),Ot.emissiveIntensity=Ve.activated?.72:1.4+.24*Math.sin(ae*3.8),Ve.activated?Ve.mesh.rotation.y+=le*.55:Ve.mesh.rotation.y=Math.sin(ae*1.9+ue*1.3)*.34,Ve.ring.rotation.z-=le*1.7}for(let ue of bt)!ue.active||ue.collected||(ue.root.rotation.y+=le*1.9,ue.root.position.y=ue.def.y+.72+Math.sin(ae*3+ue.phase)*.14,ue.ring.rotation.z=-ae*2.1)};return jt.bake(s),{batches:jt,colliders:tn,scenicColliders:Mo,switches:Is,enemies:nn,pickups:bt,skyDome:De,skyMat:Le,skyEnvSource:l,magmaMat:ut,portalMats:Ne,jumpPadRings:So,hemiLight:te,dirLight:he,rimLight:oe,fog:ve,textures:r,weaponTemplates:ss,projectileTextures:{blasterEnergy:X,rocketSheet:q,grenadeSheet:$,shotgunShellSheet:k,chaingunShellSheet:O,railgunBeam:J,shotgunPellets:_e,enemyPlasmaCore:pe,enemyTrackingLaser:ie,decalScorchAtlas:me,decalBulletAtlas:Se,fxParticlesAtlas:Y},applyZoneAtmosphere:_0,updateVisuals:b0}}function hM(){let s=[new ge(5e-4,-.042),new ge(.0155,-.042),new ge(.0155,-.036),new ge(.0125,-.033),new ge(.0148,-.029),new ge(.0142,.014),new ge(.0096,.026),new ge(.0094,.042),new ge(.0072,.042)];return new qr(s,12)}function uM(){let a=[0,Math.PI/3,2*Math.PI/3],c=[],l=[],h=[],d=[];for(let f=0;f<a.length;f++){let m=a[f],x=Math.cos(m)*.25,p=Math.sin(m)*.25,g=-Math.sin(m),b=Math.cos(m),E=f*4;c.push(-x,-p,-1.12,x,p,-1.12,x,p,.72,-x,-p,.72);for(let y=0;y<4;y++)l.push(g,b,0);h.push(.06,.22,.06,.78,.89,.78,.89,.22),d.push(E,E+1,E+2,E,E+2,E+3)}let u=new st;return u.setAttribute("position",new ze(c,3)),u.setAttribute("normal",new ze(l,3)),u.setAttribute("uv",new ze(h,2)),u.setIndex(d),u}function r0(s){let e=[0,Math.PI/3,2*Math.PI/3],t=.25,i=.73,n=-s*.5,r=s*.5,o=Math.min(s,2.8),a=n+o,c=[{z0:n,z1:a,u0:.01,u1:.24,halfW:.62}],l=r-a;if(l>.05){let p=Math.max(1,Math.round(l/6.5)),g=l/p;for(let b=0;b<p;b++){let E=a+b*g,y=b===p-1?r:E+g,v=b%2===1;c.push({z0:E,z1:y,u0:v?.98:.18,u1:v?.18:.98,halfW:.52})}}let h=[],d=[],u=[],f=[],m=0;for(let p of e){let g=Math.cos(p),b=Math.sin(p),E=-b,y=g;for(let v of c){let S=g*v.halfW,R=b*v.halfW;h.push(-S,-R,v.z0,S,R,v.z0,S,R,v.z1,-S,-R,v.z1);for(let _=0;_<4;_++)d.push(E,y,0);u.push(v.u0,t,v.u0,i,v.u1,i,v.u1,t),f.push(m,m+1,m+2,m,m+2,m+3),m+=4}}let x=new st;return x.setAttribute("position",new ze(h,3)),x.setAttribute("normal",new ze(d,3)),x.setAttribute("uv",new ze(u,2)),x.setIndex(f),x}function dM(){let a=[0,Math.PI/3,2*Math.PI/3],c=[],l=[],h=[],d=[];for(let f=0;f<a.length;f++){let m=a[f],x=Math.cos(m)*1.18,p=Math.sin(m)*1.18,g=-Math.sin(m),b=Math.cos(m),E=f*4;c.push(-x,-p,0,x,p,0,x,p,6.2,-x,-p,6.2);for(let y=0;y<4;y++)l.push(g,b,0);h.push(.08,.07,.08,.95,.96,.95,.96,.07),d.push(E,E+1,E+2,E,E+2,E+3)}let u=new st;return u.setAttribute("position",new ze(c,3)),u.setAttribute("normal",new ze(l,3)),u.setAttribute("uv",new ze(h,2)),u.setIndex(d),u}function fM(){let a=[0,Math.PI/3,2*Math.PI/3],c=[],l=[],h=[],d=[];for(let f=0;f<a.length;f++){let m=a[f],x=Math.cos(m)*.15,p=Math.sin(m)*.15,g=-Math.sin(m),b=Math.cos(m),E=f*4;c.push(-x,-p,-.82,x,p,-.82,x,p,.16,-x,-p,.16);for(let y=0;y<4;y++)l.push(g,b,0);h.push(.81,.595,.81,.655,.95,.655,.95,.595),d.push(E,E+1,E+2,E,E+2,E+3)}let u=new st;return u.setAttribute("position",new ze(c,3)),u.setAttribute("normal",new ze(l,3)),u.setAttribute("uv",new ze(h,2)),u.setIndex(d),u}function _h(s,e=1.25,t=1){return new et({transparent:!0,depthWrite:!1,side:Ht,blending:St,fog:!1,uniforms:{uMap:{value:s},uOpacity:{value:t},uBoost:{value:e}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uOpacity;
      uniform float uBoost;
      varying vec2 vUv;
      void main() {
        vec3 tex = texture2D(uMap, vUv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.05, 0.22, luma);
        float alpha = key * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uBoost * key, alpha);
      }
    `})}function pM(s=.21){let e=new pn(s,12,10),t=e.attributes.uv;for(let i=0;i<t.count;i++){let n=t.getX(i),r=t.getY(i);t.setXY(i,.26+n*.48,.26+r*.48)}return t.needsUpdate=!0,e}function o0(s,e=16777215,t=1.48,i=1.24){return new et({transparent:!0,depthWrite:!1,side:Ht,blending:St,fog:!1,uniforms:{uMap:{value:s},uTint:{value:new re(e)},uBoost:{value:t},uOpacity:{value:1},uScale:{value:i},uTime:{value:0}},vertexShader:`
      uniform float uScale;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvCenter = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float seed = modelMatrix[3].x * 0.65 + modelMatrix[3].z * 0.45;
        float ang = uTime * 2.6 + seed;
        float c = cos(ang);
        float s = sin(ang);
        vec2 off = position.xy * uScale;
        mvCenter.xy += vec2(off.x * c - off.y * s, off.x * s + off.y * c);
        gl_Position = projectionMatrix * mvCenter;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform vec3 uTint;
      uniform float uBoost;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        float r = length((vUv - 0.5) * 2.0);
        float radialMask = 1.0 - smoothstep(0.58, 0.98, r);
        vec3 tex = texture2D(uMap, vUv).rgb;
        float luma = max(tex.r, max(tex.g, tex.b));
        float key = smoothstep(0.11, 0.30, luma);
        float alpha = key * radialMask * uOpacity;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(tex * uTint * uBoost * key * radialMask, alpha);
      }
    `})}function hr(s,e,t,i){let n=s.attributes.position,r=s.attributes.normal,o=s.attributes.uv,a=e.u1-e.u0,c=e.v1-e.v0;for(let l=0;l<o.count;l++){let h=r.getY(l),d=o.getX(l),u=o.getY(l);if(Math.abs(h)<.7)o.setXY(l,e.u0+d*a,e.v0+u*c);else if(h>0&&t){let f=(d-.5)*2,m=(u-.5)*2;o.setXY(l,t.uc+f*t.ru,t.vc+m*t.rv)}else if(h<0&&i){let f=(d-.5)*2,m=(u-.5)*2;o.setXY(l,i.uc+f*i.ru,i.vc+m*i.rv)}else o.setXY(l,e.u0+a*.5,e.v0+c*.5)}o.needsUpdate=!0}function mM(){let s=new Xr(.108,.32,16,4,!1),e=s.attributes.normal,t=s.attributes.uv,i=.155,n=.962,r=16/9,o=.03,a=.326,c=-135*Math.PI/180,l=-20*Math.PI/180;for(let h=0;h<t.count;h++){let d=e.getY(h),u=t.getX(h),f=t.getY(h);if(d<-.8)t.setXY(h,.54,.5);else{let m=o+(1-f)*(a-o),x=c+u*(l-c),p=i+m*Math.cos(x)/r,g=n+m*Math.sin(x);t.setXY(h,p,g)}}return t.needsUpdate=!0,s.rotateX(Math.PI/2),s}function gM(){let s=[new ge(.118,0),new ge(.116,.028),new ge(.106,.058),new ge(.088,.086),new ge(.068,.105),new ge(.052,.116)],e=new qr(s,18),t=e.attributes.uv,i=.538,n=1.028,r=16/9,o=.082,a=.278,c=-134*Math.PI/180,l=-46*Math.PI/180;for(let h=0;h<t.count;h++){let d=t.getX(h),u=t.getY(h),f=a-u*(a-o),m=c+d*(l-c),x=i+f*Math.cos(m)/r,p=n+f*Math.sin(m);t.setXY(h,x,p)}return t.needsUpdate=!0,e}function xM(){let a=[[.092,-.04,.606,.955],[.092,-.34,.642,.778],[.255,-.35,.507,.79],[.255,-.15,.484,.908]],c=[],l=[],h=[],d=(m,x,p,g,b,E,y)=>{c.push(...m,...x,...p),l.push(...y,...y,...y),h.push(...g,...b,...E)},u=a;d([u[0][0],.011,u[0][1]],[u[1][0],.011,u[1][1]],[u[2][0],.011,u[2][1]],[u[0][2],u[0][3]],[u[1][2],u[1][3]],[u[2][2],u[2][3]],[0,1,0]),d([u[0][0],.011,u[0][1]],[u[2][0],.011,u[2][1]],[u[3][0],.011,u[3][1]],[u[0][2],u[0][3]],[u[2][2],u[2][3]],[u[3][2],u[3][3]],[0,1,0]),d([u[0][0],-.011,u[0][1]],[u[2][0],-.011,u[2][1]],[u[1][0],-.011,u[1][1]],[u[0][2],u[0][3]],[u[2][2],u[2][3]],[u[1][2],u[1][3]],[0,-1,0]),d([u[0][0],-.011,u[0][1]],[u[3][0],-.011,u[3][1]],[u[2][0],-.011,u[2][1]],[u[0][2],u[0][3]],[u[3][2],u[3][3]],[u[2][2],u[2][3]],[0,-1,0]);for(let m=0;m<4;m++){let x=u[m],p=u[(m+1)%4],g=p[0]-x[0],b=p[1]-x[1],E=Math.hypot(g,b)||1,y=b/E,v=-g/E;d([x[0],.011,x[1]],[x[0],-.011,x[1]],[p[0],-.011,p[1]],[x[2],x[3]],[x[2],x[3]],[p[2],p[3]],[y,0,v]),d([x[0],.011,x[1]],[p[0],-.011,p[1]],[p[0],.011,p[1]],[x[2],x[3]],[p[2],p[3]],[p[2],p[3]],[y,0,v])}let f=new st;return f.setAttribute("position",new ze(c,3)),f.setAttribute("normal",new ze(l,3)),f.setAttribute("uv",new ze(h,2)),f}function vM(){let s=new oi(.07,.114,.21,14,1,!0),e=s.attributes.uv;for(let t=0;t<e.count;t++){let i=e.getX(t),r=.716-e.getY(t)*(.716-.638),a=.055+(1-Math.abs(i*2-1))*(.285-.055);e.setXY(t,r,a)}return e.needsUpdate=!0,s.rotateX(Math.PI/2),s}var a0=5,Od=3;function yM(s){let i=1/a0,n=1/Od,r=[];for(let o=0;o<Od;o++){let a=[];for(let c=0;c<a0;c++){let l=s.clone();l.colorSpace=nt,l.wrapS=Xt,l.wrapT=Xt,l.repeat.set(i-.006*2,n-.008*2),l.offset.set(c*i+.006,(Od-1-o)*n+.008),l.needsUpdate=!0,a.push(l)}r.push(a)}return r}var bh=class{loadout=["blaster","rocket","railgun"];activeIndex=0;cooldowns=[0,0,0];ammoStates=[];viewRoot=new ct;projectiles=[];ejectedShells=[];beams=[];explosions=[];ammoMult=1;shotgunBlasts=[];trails=[];particles;smokePuffs=[];fxSprites=[];shockwaves=[];fxWarmSparks=[];fxBlueSpark;fxSmokeTextures=[];fxFlameTextures=[];fxExplosionCloudTex;fxExplosionBurstTex;modelsById;chaingunBarrels=null;chaingunSpinSpeed=0;grenadeDrum=null;grenadeDrumAngle=0;grenadeDrumTarget=0;railgunGlowMats=[];railgunGlowPhase=0;railgunDischarge=0;muzzleGroup=new ct;muzzleLight;muzzleMat;muzzleTimer=0;muzzlePeakIntensity=1.4;recoil=0;recoilPitch=0;bobPhase=0;swayX=0;swayY=0;landDip=0;restX=.28;restY=-.24;setAspect(e){let t=qt.clamp((.91-e)/.49,0,1);this.restX=.28-.119*t,this.restY=-.24-.063*t,this.viewRoot.position.x=this.muzzleLight.position.x=this.restX,this.viewRoot.position.y=this.restY}resetPose(){this.muzzleTimer=this.recoil=this.recoilPitch=this.swayX=this.swayY=this.landDip=this.bobPhase=0,this.muzzleGroup.visible=!1,this.muzzleLight.intensity=0,this.viewRoot.position.set(this.restX,this.restY,-.5),this.viewRoot.rotation.set(0,0,0),this.cooldowns.fill(0)}scene;blasterEnergyGeo=uM();blasterEnergyMat;blasterCoreGeo=new pn(.048,8,8);blasterCoreMat=new rt({color:16774328,transparent:!0,opacity:.92,blending:St,depthWrite:!1});railgunBeamTex;railgunWarmupGeo=r0(12);railgunWarmupMat;shotgunPelletsTex;shotgunBlastConeGeo=dM();shotgunPelletGeo=fM();shotgunPelletMat;shotgunPelletCoreGeo=new pn(.034,6,6);shotgunPelletCoreMat=new rt({color:16765578,transparent:!0,opacity:.95,blending:St,depthWrite:!1,fog:!1});shellHullGeo=new oi(.024,.024,.078,14,1,!1);shellBrassGeo=new oi(.0265,.0265,.03,14,1,!1);shellHullMat;shellBrassMat;chaingunShellGeo=hM();chaingunShellMat;chaingunTracerGeo=new oi(.026,.026,1.45,6);chaingunTracerMat=new rt({color:16628340});missileBodyGeo=new oi(.105,.112,.68,16,1,!1);missileConeGeo=mM();missileFinGeo=xM();missileNozzleGeo=vM();missileFlameGeo=new Xr(.078,.28,10);missileSheetMat;missileNozzleMat;missileFlameMat=new rt({color:16754744,transparent:!0,opacity:.92,blending:St,depthWrite:!1});grenadeBodyGeo=new oi(.118,.114,.22,18,1,!1);grenadeRingGeo=new oi(.126,.126,.038,18,1,!1);grenadeDomeGeo=gM();grenadeFuseGeo=new oi(.048,.056,.028,16,1,!1);grenadeBaseGeo=new oi(.098,.092,.032,16,1,!1);grenadeLedGeo=new ci(.054,.0085,6,16);grenadeSheetMat;grenadeMetalMat;grenadeGlowMat=new Ke({color:16096779,emissive:new re(16096779),emissiveIntensity:1.8,roughness:.2});trailGeo=new pn(.11,6,6);shockwaveGeo=new ci(.65,.06,8,24);expGeo=new pn(1,14,12);enemyPlasmaCoreGeo=pM(.21);enemyPlasmaHaloGeo=new ei(1,1);enemyPlasmaCoreMat;enemyPlasmaCoreRapidMat;enemyPlasmaHaloMat;enemyPlasmaHaloRapidMat;enemyTrackingLaserTex;enemyLaserWarmupGeo=vh(12,.56);enemyLaserWarmupMat;muzzleOffsets={blaster:new C(0,.032,-.58),shotgun:new C(0,.05,-.66),rocket:new C(0,.055,-.64),railgun:new C(0,.042,-.74),grenade:new C(0,.052,-.58),chaingun:new C(0,.022,-.78)};constructor(e,t,i,n){this.scene=e,this.particles=new fh(e),this.blasterEnergyMat=new rt({map:n.blasterEnergy,color:16777215,transparent:!0,opacity:1,blending:St,depthWrite:!1,side:Ht,fog:!1}),this.railgunBeamTex=n.railgunBeam,this.railgunWarmupMat=_h(this.railgunBeamTex,1.45,1),this.shotgunPelletsTex=n.shotgunPellets,this.shotgunPelletMat=_h(this.shotgunPelletsTex,1.4,1),this.enemyPlasmaCoreMat=new rt({map:n.enemyPlasmaCore,color:16777215,transparent:!0,opacity:.96,blending:St,depthWrite:!1,fog:!1}),this.enemyPlasmaCoreRapidMat=new rt({map:n.enemyPlasmaCore,color:16764023,transparent:!0,opacity:.96,blending:St,depthWrite:!1,fog:!1}),this.enemyPlasmaHaloMat=o0(n.enemyPlasmaCore,16777215,1.52,1.26),this.enemyPlasmaHaloRapidMat=o0(n.enemyPlasmaCore,16764023,1.48,1.08),this.enemyTrackingLaserTex=n.enemyTrackingLaser,this.enemyLaserWarmupMat=yh(this.enemyTrackingLaserTex,{boost:1.85,opacity:1,beamLen:12,scrollSpeed:3.4});let r=yM(n.fxParticlesAtlas);this.fxWarmSparks=[r[0][0],r[0][2],r[0][3],r[0][4],r[1][0],r[1][1]],this.fxBlueSpark=r[0][1],this.fxSmokeTextures=[r[1][3],r[2][1],r[2][2]],this.fxFlameTextures=[r[1][2],r[1][4],r[2][0]],this.fxExplosionCloudTex=r[2][3],this.fxExplosionBurstTex=r[2][4],hr(this.missileBodyGeo,{u0:.012,v0:.025,u1:.495,v1:.595},{uc:.54,vc:.5,ru:.022,rv:.036},{uc:.54,vc:.5,ru:.022,rv:.036}),this.missileBodyGeo.rotateX(Math.PI/2),this.missileFlameGeo.rotateX(-Math.PI/2),this.missileSheetMat=new Ke({map:n.rocketSheet,metalness:.62,roughness:.36}),this.missileNozzleMat=new Ke({map:n.rocketSheet,metalness:.78,roughness:.32,side:Ht}),hr(this.grenadeBodyGeo,{u0:.01,v0:.515,u1:.318,v1:.93},{uc:.854,vc:.74,ru:.039,rv:.069},{uc:.854,vc:.74,ru:.039,rv:.069}),hr(this.grenadeRingGeo,{u0:.548,v0:.466,u1:.75,v1:.492},{uc:.854,vc:.74,ru:.039,rv:.069},{uc:.854,vc:.74,ru:.039,rv:.069}),hr(this.grenadeFuseGeo,{u0:.548,v0:.466,u1:.75,v1:.492},{uc:.854,vc:.905,ru:.039,rv:.069},{uc:.854,vc:.905,ru:.039,rv:.069}),hr(this.grenadeBaseGeo,{u0:.548,v0:.466,u1:.75,v1:.492},{uc:.854,vc:.74,ru:.039,rv:.069},{uc:.854,vc:.74,ru:.039,rv:.069}),this.grenadeLedGeo.rotateX(Math.PI/2),this.grenadeSheetMat=new Ke({map:n.grenadeSheet,metalness:.62,roughness:.36}),this.grenadeMetalMat=new Ke({map:n.grenadeSheet,metalness:.8,roughness:.28}),hr(this.shellHullGeo,{u0:.042,v0:.36,u1:.303,v1:.646},{uc:.832,vc:.895,ru:.038,rv:.068},{uc:.355,vc:.895,ru:.038,rv:.068}),hr(this.shellBrassGeo,{u0:.772,v0:.254,u1:.876,v1:.306},{uc:.355,vc:.895,ru:.038,rv:.068},{uc:.355,vc:.895,ru:.039,rv:.07}),this.shellHullMat=new Ke({map:n.shotgunShellSheet,metalness:.22,roughness:.42}),this.shellBrassMat=new Ke({map:n.shotgunShellSheet,metalness:.86,roughness:.24}),this.chaingunShellMat=new Ke({map:n.chaingunShellSheet,metalness:.86,roughness:.26,side:Ht}),this.chaingunTracerGeo.rotateX(Math.PI/2),this.viewRoot.position.set(.28,-.24,-.5),t.add(this.viewRoot),this.muzzleLight=new qs(16769075,0,7,2),this.muzzleLight.position.set(.28,-.15,-1.15),t.add(this.muzzleLight);let o=["blaster","shotgun","rocket","railgun","grenade","chaingun"],a={};for(let u of o){let f=i[u].clone(!0);f.visible=!1,f.traverse(m=>{m.isMesh&&(m.castShadow=!1,m.receiveShadow=!1)}),u==="chaingun"?this.chaingunBarrels=f.getObjectByName("Chaingun_Barrels")??null:u==="grenade"?this.grenadeDrum=f.getObjectByName("Grenade_Drum")??null:u==="railgun"&&f.traverse(m=>{if(!m.isMesh)return;let x=m,g=(Array.isArray(x.material)?x.material:[x.material]).map(b=>{if(b instanceof Ke&&b.name.startsWith("RailgunSheetGlow")){let E=b.clone();return this.railgunGlowMats.push(E),E}return b});x.material=Array.isArray(x.material)?g:g[0]}),this.viewRoot.add(f),a[u]=f}this.modelsById=a,this.muzzleMat=new rt({color:16769075,transparent:!0,opacity:.42,blending:St,depthWrite:!1});let c=new se(new Qo(.11,0),this.muzzleMat),l=new se(new zt(.32,.045,.045),this.muzzleMat),h=new se(new zt(.045,.32,.045),this.muzzleMat),d=new se(new zt(.24,.035,.035),this.muzzleMat);d.rotation.z=Math.PI/4,this.muzzleGroup.add(c,l,h,d),this.muzzleGroup.position.copy(this.muzzleOffsets.blaster),this.muzzleGroup.visible=!1,this.viewRoot.add(this.muzzleGroup),this.setLoadout(["blaster","rocket","railgun"],1)}referenceSprites;getWarmupMeshes(){return this.referenceSprites??=[new se(this.chaingunTracerGeo,this.chaingunTracerMat),new se(this.shockwaveGeo,new rt({color:16742450,transparent:!0,blending:St,depthWrite:!1})),new se(this.blasterEnergyGeo,this.blasterEnergyMat),new se(this.blasterCoreGeo,this.blasterCoreMat),new se(this.railgunWarmupGeo,this.railgunWarmupMat),new se(this.enemyPlasmaCoreGeo,this.enemyPlasmaCoreMat),new se(this.enemyPlasmaHaloGeo,this.enemyPlasmaHaloMat),new se(this.enemyLaserWarmupGeo,this.enemyLaserWarmupMat),new se(this.shotgunBlastConeGeo,this.shotgunPelletMat),new se(this.shotgunPelletGeo,this.shotgunPelletMat),new se(this.shotgunPelletCoreGeo,this.shotgunPelletCoreMat),new se(this.missileBodyGeo,this.missileSheetMat),new se(this.missileNozzleGeo,this.missileNozzleMat),new se(this.missileFlameGeo,this.missileFlameMat),new se(this.grenadeBodyGeo,this.grenadeSheetMat),new se(this.grenadeDomeGeo,this.grenadeSheetMat),new se(this.grenadeFuseGeo,this.grenadeMetalMat),new se(this.grenadeLedGeo,this.grenadeGlowMat),new se(this.shellHullGeo,this.shellHullMat),new se(this.shellBrassGeo,this.shellBrassMat),new se(this.chaingunShellGeo,this.chaingunShellMat),new fs(new qn({map:this.fxWarmSparks[0],transparent:!0,opacity:.72,blending:St,depthWrite:!1,fog:!1})),new fs(new qn({map:this.fxSmokeTextures[0],transparent:!0,opacity:.55,depthWrite:!1}))]}setLoadout(e,t=1){this.loadout=[...e],this.ammoMult=t,this.activeIndex=0,this.cooldowns=this.loadout.map(()=>0),this.ammoStates=this.loadout.map(i=>this.makeAmmoState(i,t)),this.syncVisibleModel()}makeAmmoState(e,t){let i=Oi[e],n=Math.max(1,Math.round(i.magSize*t)),r=Number.isFinite(i.maxReserve)?Math.max(n,Math.round(i.maxReserve*t)):1/0;return{mag:n,maxMag:n,reserve:r,maxReserve:r,reloadTimer:0,reloadDuration:i.reloadDuration}}syncVisibleModel(){let e=this.activeWeapon.id;for(let t of Object.keys(this.modelsById))this.modelsById[t].visible=t===e;this.muzzleGroup.position.copy(this.muzzleOffsets[e])}get activeWeapon(){let e=this.loadout[this.activeIndex]??this.loadout[0]??"blaster";return Oi[e]}get activeAmmo(){return this.ammoStates[this.activeIndex]??this.ammoStates[0]}resetAmmo(){for(let e=0;e<this.loadout.length;e++)this.ammoStates[e]=this.makeAmmoState(this.loadout[e],this.ammoMult),this.cooldowns[e]=0}refillAmmo(e=1){let t=!1;for(let i=0;i<this.ammoStates.length;i++){let n=this.ammoStates[i];if(n.mag<n.maxMag&&(n.mag=n.maxMag,n.reloadTimer=0,t=!0),Number.isFinite(n.maxReserve)&&n.reserve<n.maxReserve){let r=Math.max(1,Math.ceil(n.maxReserve*e));n.reserve=Math.min(n.maxReserve,n.reserve+r),t=!0}}return t}startReload(){let e=this.activeAmmo;return!e||e.reloadTimer>0||e.mag>=e.maxMag||Number.isFinite(e.reserve)&&e.reserve<=0?!1:(e.reloadTimer=e.reloadDuration,this.recoilPitch=Math.max(this.recoilPitch,.16),!0)}switchTo(e){let t=this.loadout.length;if(t===0)return;let i=(e%t+t)%t;i!==this.activeIndex&&(this.activeIndex=i,this.syncVisibleModel(),this.recoil=.085,this.recoilPitch=.14)}canFire(){let e=this.activeAmmo;return e?this.cooldowns[this.activeIndex]<=0&&e.reloadTimer<=0&&e.mag>0:!1}hasNoAmmo(){let e=this.activeAmmo;return e?e.mag<=0&&Number.isFinite(e.reserve)&&e.reserve<=0:!1}triggerFire(e,t=1){let i=this.activeWeapon,n=this.activeAmmo;this.cooldowns[this.activeIndex]=i.cooldown*e;let r=!1;n.mag=Math.max(0,n.mag-1),n.mag<=0&&(!Number.isFinite(n.reserve)||n.reserve>0)&&(n.reloadTimer=n.reloadDuration,r=!0),i.id==="chaingun"?this.chaingunSpinSpeed=Math.min(28,this.chaingunSpinSpeed+12):i.id==="grenade"?this.grenadeDrumTarget+=Math.PI/3:i.id==="railgun"&&(this.railgunDischarge=1);let o={blaster:[.045,.075,.55,1.3],shotgun:[.165,.26,.92,2.2],rocket:[.18,.28,.85,2.1],railgun:[.15,.24,.8,2.1],grenade:[.15,.22,.78,1.9],chaingun:[.032,.048,.62,1.4]},[a,c,l,h]=o[i.id];if(this.recoil=a*t,this.recoilPitch=c*t,i.id==="blaster")this.muzzleTimer=0,this.muzzleGroup.visible=!1,this.muzzleLight.intensity=0;else{this.muzzleTimer=i.id==="chaingun"?.045:.065,this.muzzleGroup.position.copy(this.muzzleOffsets[i.id]),this.muzzleGroup.visible=!0;let d=i.id==="shotgun"?16747576:i.color;this.muzzleMat.color.setHex(d),this.muzzleGroup.rotation.z=Math.random()*Math.PI,this.muzzleGroup.scale.setScalar(l),this.muzzleLight.color.setHex(d),this.muzzlePeakIntensity=h,this.muzzleLight.intensity=this.muzzlePeakIntensity}return{startedReload:r,weaponId:i.id}}triggerLanding(e){this.landDip=Math.min(.11,this.landDip+e*.055)}spawnParticles(e,t,i=10,n=9.5,r=16){let o=Math.min(i,16);for(let a=0;a<o;a++){let c=Math.random()*Math.PI*2,l=(Math.random()-.35)*Math.PI,h=n*(.45+Math.random()*.85);this.particles.emit(e,t,Math.cos(c)*Math.cos(l)*h,Math.abs(Math.sin(l))*h+1.5,Math.sin(c)*Math.cos(l)*h,r,.22+Math.random()*.2)}}spawnFxSprite(e,t,i){if(this.fxSprites.length>=96)return;let n=i.additive??!0,r=new qn({map:t,color:i.colorHex??16777215,transparent:!0,opacity:i.maxOpacity,blending:n?St:xs,depthWrite:!1,fog:!n});r.rotation=Math.random()*Math.PI*2;let o=new fs(r);o.position.copy(e),o.scale.setScalar(i.startScale),o.renderOrder=n?5:4,this.scene.add(o),this.fxSprites.push({sprite:o,vel:i.vel?i.vel.clone():new C,life:i.maxLife,maxLife:i.maxLife,startScale:i.startScale,endScale:i.endScale,maxOpacity:i.maxOpacity,gravity:i.gravity??0,drag:i.drag??3,spin:i.spin??(Math.random()-.5)*2.2,fadePow:i.fadePow??1.25})}spawnSurfaceSparks(e,t,i=16757575,n=12,r=11.5){let o=t.lengthSq()>.001?t.clone().normalize():new C(0,1,0),a=Math.abs(o.y)<.92?new C(0,1,0):new C(1,0,0),c=new C().crossVectors(o,a).normalize(),l=new C().crossVectors(o,c).normalize(),h=i>>16&255,u=(i&255)>h+45,f=n>=14?2:1;for(let x=0;x<f;x++){let p=u?this.fxBlueSpark:this.fxWarmSparks[Math.floor(Math.random()*this.fxWarmSparks.length)],g=e.clone().addScaledVector(o,.14+x*.1).addScaledVector(c,(Math.random()-.5)*.18).addScaledVector(l,(Math.random()-.5)*.18),b=n>=14?1.05+Math.random()*.45:.62+Math.random()*.28;this.spawnFxSprite(g,p,{vel:o.clone().multiplyScalar(1.4+Math.random()*1.8),startScale:b*.68,endScale:b*1.38,maxOpacity:u?.72:.76,maxLife:.16+Math.random()*.1,additive:!0,gravity:2.5,drag:5.5,spin:(Math.random()-.5)*1.6,fadePow:1.4})}let m=Math.min(Math.max(4,Math.round(n*.72)),16);for(let x=0;x<m;x++){let p=u?x%2===0?14412542:i:x%3===0?16774084:x%3===1?16752440:i,g=Math.random()*Math.PI*2,b=.28+Math.random()*.95,E=.45+Math.random()*.85,y=o.clone().multiplyScalar(E).addScaledVector(c,Math.cos(g)*b).addScaledVector(l,Math.sin(g)*b).normalize(),v=r*(.45+Math.random()*.85),S=y.multiplyScalar(v);S.y+=1.2+Math.random()*2,this.particles.emit(e,p,S.x,S.y,S.z,22,.22+Math.random()*.24,o)}}spawnSmokePuffs(e,t,i=4,n=.75,r=14078154,o=.54){if(this.smokePuffs.length>72)return;let a=t.lengthSq()>.001?t.clone().normalize():new C(0,1,0),c=Math.abs(a.y)<.92?new C(0,1,0):new C(1,0,0),l=new C().crossVectors(a,c).normalize(),h=new C().crossVectors(a,l).normalize(),d=Math.min(i,10);for(let u=0;u<d;u++){let f=this.fxSmokeTextures[Math.floor(Math.random()*this.fxSmokeTextures.length)],m=new qn({map:f,color:r,transparent:!0,opacity:o,depthWrite:!1}),x=new fs(m),p=n*.28,g=Math.random()*Math.PI*2;x.position.copy(e).addScaledVector(a,.14+Math.random()*.18).addScaledVector(l,Math.cos(g)*p).addScaledVector(h,Math.sin(g)*p);let b=n*(.52+Math.random()*.35),E=b*(2.15+Math.random()*.95);x.scale.setScalar(b),x.renderOrder=3,m.rotation=Math.random()*Math.PI*2,this.scene.add(x);let y=a.clone().multiplyScalar(1.2+Math.random()*2.2).addScaledVector(l,(Math.random()-.5)*2.4).addScaledVector(h,(Math.random()-.5)*2.4);y.y+=.6+Math.random()*1.1;let v=.58+Math.random()*.55;this.smokePuffs.push({sprite:x,vel:y,life:v,maxLife:v,startScale:b,endScale:E,maxOpacity:o,buoyancy:1.8+Math.random()*1.4,spin:(Math.random()-.5)*1.4})}}spawnStructureImpact(e,t,i,n=1){this.spawnSurfaceSparks(e,t,i,Math.max(6,Math.round(11*n)),9.5+3*n),this.spawnSmokePuffs(e,t,Math.max(2,Math.round(3.5*n)),.55*n,13157052,.48),this.spawnExplosion(e,.55*n,i)}spawnShockwave(e,t,i){let n=new rt({color:i,transparent:!0,opacity:.42,blending:St,depthWrite:!1}),r=new se(this.shockwaveGeo,n);r.position.copy(e),r.rotation.x=Math.PI/2,r.scale.setScalar(.35),this.scene.add(r),this.shockwaves.push({mesh:r,life:.34,maxLife:.34,maxScale:t})}spawnImpactBurst(e,t,i=1){this.spawnParticles(e,t,Math.round(6*i),7.5*i,15),this.spawnExplosion(e,.72*i,t)}spawnBlasterBolt(e,t,i=1){let n=new ct,r=new se(this.blasterEnergyGeo,this.blasterEnergyMat);r.rotation.z=Math.random()*Math.PI;let o=new se(this.blasterCoreGeo,this.blasterCoreMat);o.position.z=.5,o.scale.set(.95,.95,2.4),n.add(r,o),n.position.copy(e),n.lookAt(e.clone().add(t)),this.scene.add(n),this.projectiles.push({kind:"blaster",mesh:n,pos:e.clone(),vel:t.clone().multiplyScalar(74),life:1.9,damage:Math.round(Oi.blaster.damage*i)})}spawnShotgunShell(e,t,i){if(this.ejectedShells.length>=36){let f=this.ejectedShells.shift();f&&this.scene.remove(f.mesh)}let n=new ct,r=new se(this.shellHullGeo,this.shellHullMat);r.position.y=.015;let o=new se(this.shellBrassGeo,this.shellBrassMat);o.position.y=-.039,n.add(r,o);let a=1.35;n.scale.setScalar(a);let c=new C(0,0,-1).applyQuaternion(e.quaternion).normalize(),l=new C(1,0,0).applyQuaternion(e.quaternion).normalize(),h=new C(0,1,0).applyQuaternion(e.quaternion).normalize();n.position.copy(e.position).addScaledVector(l,.34).addScaledVector(h,-.15).addScaledVector(c,.58),n.quaternion.copy(e.quaternion),n.rotateZ(Math.PI*.42),n.rotateX((Math.random()-.5)*.5),this.scene.add(n);let d=i.clone().multiplyScalar(.55).addScaledVector(l,2.4+Math.random()*1.1).addScaledVector(h,1.85+Math.random()*.75).addScaledVector(c,-.35-Math.random()*.55),u=new C((Math.random()-.5)*14,(Math.random()-.5)*10,-(12+Math.random()*9));this.ejectedShells.push({mesh:n,vel:d,rotVel:u,floorY:t,life:2.4,maxLife:2.4,bounces:0,baseScale:a})}spawnChaingunShell(e,t,i){if(this.ejectedShells.length>=36){let d=this.ejectedShells.shift();d&&this.scene.remove(d.mesh)}let n=new se(this.chaingunShellGeo,this.chaingunShellMat),r=1.28;n.scale.setScalar(r);let o=new C(0,0,-1).applyQuaternion(e.quaternion).normalize(),a=new C(1,0,0).applyQuaternion(e.quaternion).normalize(),c=new C(0,1,0).applyQuaternion(e.quaternion).normalize();n.position.copy(e.position).addScaledVector(a,.36).addScaledVector(c,-.18).addScaledVector(o,.56),n.quaternion.copy(e.quaternion),n.rotateZ(Math.PI*.45+(Math.random()-.5)*.35),n.rotateX((Math.random()-.5)*.6),this.scene.add(n);let l=i.clone().multiplyScalar(.55).addScaledVector(a,2.8+Math.random()*1.3).addScaledVector(c,1.55+Math.random()*.85).addScaledVector(o,-.25-Math.random()*.65),h=new C((Math.random()-.5)*18,(Math.random()-.5)*14,-(15+Math.random()*12));this.ejectedShells.push({mesh:n,vel:l,rotVel:h,floorY:t,life:1.9,maxLife:1.9,bounces:0,baseScale:r})}spawnShotgunBlast(e,t,i=1,n){let r=Math.abs(t.y)<.92?new C(0,1,0):new C(1,0,0),o=new C().crossVectors(t,r).normalize(),a=new C().crossVectors(o,t).normalize(),c=n??e,l=e.clone().addScaledVector(t,14),h=l.clone().sub(c).normalize(),d=_h(this.shotgunPelletsTex,1.45,.98),u=new se(this.shotgunBlastConeGeo,d);u.position.copy(c),u.lookAt(l),u.rotateZ(Math.random()*Math.PI),u.scale.set(.72,.72,.85),this.scene.add(u),this.shotgunBlasts.push({mesh:u,mat:d,dir:h,life:.24,maxLife:.24});let f=[[0,0],[-.048,.012],[.048,.012],[-.028,.038],[.028,.038],[-.032,-.034],[.032,-.034]],m=Math.round(Oi.shotgun.damage*i);for(let[x,p]of f){let g=(Math.random()-.5)*.014,b=(Math.random()-.5)*.014,E=t.clone().addScaledVector(o,x+g).addScaledVector(a,p+b).normalize(),y=new ct,v=new se(this.shotgunPelletGeo,this.shotgunPelletMat);v.rotation.z=Math.random()*Math.PI;let S=new se(this.shotgunPelletCoreGeo,this.shotgunPelletCoreMat);S.position.z=.11,y.add(v,S),y.position.copy(e),y.lookAt(e.clone().add(E)),this.scene.add(y),this.projectiles.push({kind:"shotgun_pellet",mesh:y,pos:e.clone(),vel:E.multiplyScalar(78),life:.72,damage:m})}}spawnChaingunRound(e,t,i=1){let n=Math.abs(t.y)<.92?new C(0,1,0):new C(1,0,0),r=new C().crossVectors(t,n).normalize(),o=new C().crossVectors(r,t).normalize(),a=(Math.random()-.5)*.026,c=(Math.random()-.5)*.026,l=t.clone().addScaledVector(r,a).addScaledVector(o,c).normalize(),h=new se(this.chaingunTracerGeo,this.chaingunTracerMat);h.position.copy(e),h.lookAt(e.clone().add(l)),this.scene.add(h),this.projectiles.push({kind:"chaingun",mesh:h,pos:e.clone(),vel:l.multiplyScalar(86),life:1.5,damage:Math.round(Oi.chaingun.damage*i)})}spawnRocket(e,t,i=1){let n=new ct,r=new se(this.missileBodyGeo,this.missileSheetMat),o=new se(this.missileConeGeo,this.missileSheetMat);o.position.z=.5;for(let l=0;l<4;l++){let h=new se(this.missileFinGeo,this.missileSheetMat);h.rotation.z=l*Math.PI/2+Math.PI/4,n.add(h)}let a=new se(this.missileNozzleGeo,this.missileNozzleMat);a.position.z=-.43;let c=new se(this.missileFlameGeo,this.missileFlameMat);c.position.z=-.58,n.add(r,o,a,c),n.position.copy(e),n.lookAt(e.clone().add(t)),this.scene.add(n),this.projectiles.push({kind:"rocket",mesh:n,pos:e.clone(),vel:t.clone().multiplyScalar(39),life:3.2,damage:Math.round(Oi.rocket.damage*i),trailTimer:0})}spawnGrenade(e,t,i=1){let n=new ct,r=new se(this.grenadeBodyGeo,this.grenadeSheetMat);r.position.y=-.02;let o=new se(this.grenadeRingGeo,this.grenadeMetalMat);o.position.y=.092;let a=new se(this.grenadeDomeGeo,this.grenadeSheetMat);a.position.y=.102;let c=new se(this.grenadeFuseGeo,this.grenadeMetalMat);c.position.y=.224;let l=new se(this.grenadeLedGeo,this.grenadeGlowMat);l.position.y=.212;let h=new se(this.grenadeBaseGeo,this.grenadeMetalMat);h.position.y=-.142,n.add(r,o,a,c,l,h),n.position.copy(e),this.scene.add(n);let d=t.clone().multiplyScalar(27.5);d.y+=5.4,this.projectiles.push({kind:"grenade",mesh:n,pos:e.clone(),vel:d,life:1.55,damage:Math.round(Oi.grenade.damage*i),gravity:22,bounces:2,trailTimer:0})}spawnMissileTrail(e,t=15105570){let i=new rt({color:t,transparent:!0,opacity:.48,blending:St,depthWrite:!1}),n=new se(this.trailGeo,i);n.position.copy(e),this.scene.add(n),this.trails.push({mesh:n,life:.24,maxLife:.24})}spawnEnemyBolt(e,t,i=25,n=16720452,r=14){let o=n===16759586,a=new ct,c=new se(this.enemyPlasmaCoreGeo,o?this.enemyPlasmaCoreRapidMat:this.enemyPlasmaCoreMat),l=new se(this.enemyPlasmaHaloGeo,o?this.enemyPlasmaHaloRapidMat:this.enemyPlasmaHaloMat);a.add(c,l),a.position.copy(e),this.scene.add(a),this.projectiles.push({kind:"enemy_bolt",mesh:a,pos:e.clone(),vel:t.clone().multiplyScalar(i),life:3.5,damage:r})}spawnEnemyLaserBeam(e,t){let i=Math.max(.5,e.distanceTo(t)),n=new ct;n.position.copy(e).lerp(t,.5),n.lookAt(t);let r=new oi(.04,.04,i,8,1,!0);r.rotateX(Math.PI/2);let o=new rt({color:16765660,transparent:!0,opacity:.78,blending:St,depthWrite:!1,fog:!1}),a=new se(r,o);n.add(a);let c=vh(i,.56),l=yh(this.enemyTrackingLaserTex,{boost:1.9,opacity:1,beamLen:i,scrollSpeed:3.6}),h=new se(c,l);h.rotation.z=Math.random()*Math.PI,n.add(h),this.scene.add(n),this.beams.push({group:n,coreMat:o,ribbonMat:l,ribbonMesh:h,life:.45,maxLife:.45}),this.spawnImpactBurst(t,16720469,1)}spawnRailBeam(e,t,i=3718648){let n=Math.max(.5,e.distanceTo(t)),r=new ct;r.position.copy(e).lerp(t,.5),r.lookAt(t);let o=new oi(.036,.036,n,8,1,!0);o.rotateX(Math.PI/2);let a=new rt({color:14218751,transparent:!0,opacity:.72,blending:St,depthWrite:!1,fog:!1}),c=new se(o,a);r.add(c);let l=r0(n),h=_h(this.railgunBeamTex,1.75,1),d=new se(l,h);d.rotation.z=Math.random()*Math.PI,r.add(d),this.scene.add(r),this.beams.push({group:r,coreMat:a,ribbonMat:h,ribbonMesh:d,life:.5,maxLife:.5}),this.spawnImpactBurst(t,i,1)}spawnExplosion(e,t,i=16739106,n){let r=n&&n.lengthSq()>.001?n.clone().normalize():new C(0,1,0),o=t>=2,a=i>>16&255,l=(i&255)>a+45;if(this.spawnFxSprite(e.clone().addScaledVector(r,o?.22:.08),this.fxExplosionCloudTex,{vel:r.clone().multiplyScalar(o?1.3:.45),startScale:t*(o?.58:.72),endScale:t*(o?1.52:1.38),maxOpacity:o?.78:.56,maxLife:o?.46:.28,additive:!1,colorHex:l?10082549:15918812,gravity:-1.1,drag:3.4,spin:(Math.random()-.5)*1.6,fadePow:1.3}),this.spawnFxSprite(e.clone().addScaledVector(r,o?.28:.1),l?this.fxBlueSpark:this.fxExplosionBurstTex,{vel:r.clone().multiplyScalar(o?.8:.3),startScale:t*(o?.48:.62),endScale:t*(o?1.32:1.18),maxOpacity:o?.58:.46,maxLife:o?.3:.2,additive:!0,colorHex:l?12119807:16768957,gravity:0,drag:4.5,spin:(Math.random()-.5)*2.2,fadePow:1.45}),t>=2.2){let h=Math.abs(r.y)<.92?new C(0,1,0):new C(1,0,0),d=new C().crossVectors(r,h).normalize(),u=new C().crossVectors(r,d).normalize();for(let f=0;f<3;f++){let m=f/3*Math.PI*2+Math.random()*.9,x=r.clone().multiplyScalar(.55+Math.random()*.45).addScaledVector(d,Math.cos(m)*.85).addScaledVector(u,Math.sin(m)*.85).normalize(),p=this.fxFlameTextures[f%this.fxFlameTextures.length];this.spawnFxSprite(e.clone().addScaledVector(x,t*.16),p,{vel:x.multiplyScalar(3.6+Math.random()*3.2),startScale:t*.28,endScale:t*.68,maxOpacity:.62,maxLife:.28+Math.random()*.14,additive:!0,gravity:5.5,drag:3.2,spin:(Math.random()-.5)*3,fadePow:1.35})}this.spawnShockwave(e,t*1.35,i),this.spawnSurfaceSparks(e,r,i,16,14.5),this.spawnSmokePuffs(e,r,5,Math.min(2.1,t*.46),13354430,.64),this.spawnSmokePuffs(e,r,3,Math.min(1.5,t*.34),12094317,.44)}}updateViewmodel(e,t,i,n,r=0,o=0,a=!1,c=!1){for(let y=0;y<this.cooldowns.length;y++)this.cooldowns[y]>0&&(this.cooldowns[y]=Math.max(0,this.cooldowns[y]-e));let l=!1;for(let y=0;y<this.ammoStates.length;y++){let v=this.ammoStates[y];if(v.reloadTimer>0&&(v.reloadTimer=Math.max(0,v.reloadTimer-e),v.reloadTimer<=0)){if(Number.isFinite(v.reserve)){let S=v.maxMag-v.mag,R=Math.min(S,v.reserve);v.mag+=R,v.reserve-=R}else v.mag=v.maxMag;y===this.activeIndex&&(l=!0)}}if(this.chaingunSpinSpeed>.05&&(this.chaingunBarrels&&(this.chaingunBarrels.rotation.z+=this.chaingunSpinSpeed*e),this.chaingunSpinSpeed=Math.max(0,this.chaingunSpinSpeed-e*18)),this.grenadeDrum&&(this.activeWeapon.id==="grenade"&&this.activeAmmo!==void 0&&this.activeAmmo.reloadTimer>0&&(this.grenadeDrumTarget+=e*4.5),this.grenadeDrumAngle+=(this.grenadeDrumTarget-this.grenadeDrumAngle)*Math.min(1,e*15),this.grenadeDrum.rotation.z=this.grenadeDrumAngle),this.railgunGlowMats.length>0){this.railgunGlowPhase+=e*4.8,this.railgunDischarge>0&&(this.railgunDischarge=Math.max(0,this.railgunDischarge-e*1.15));let y=1-this.railgunDischarge*.72,S=(1.35+Math.sin(this.railgunGlowPhase)*.25)*y;for(let R of this.railgunGlowMats)R.emissiveIntensity=S}this.muzzleTimer>0&&(this.muzzleTimer-=e,this.muzzleLight.intensity=Math.max(0,this.muzzleTimer/.065*this.muzzlePeakIntensity),this.muzzleTimer<=0&&(this.muzzleGroup.visible=!1,this.muzzleLight.intensity=0)),this.recoil=Math.max(0,this.recoil-e*.85),this.recoilPitch=Math.max(0,this.recoilPitch-e*1.5),this.landDip+=(0-this.landDip)*Math.min(1,e*12);let h=c?0:Math.max(-.045,Math.min(.045,-r*.55)),d=c?0:Math.max(-.035,Math.min(.035,o*.45)),u=Math.min(1,e*11);this.swayX+=(h-this.swayX)*u,this.swayY+=(d-this.swayY)*u,i&&t>1.2&&!n&&(this.bobPhase+=e*(7.2+t*.34));let f=c?0:i&&!n?Math.min(1,t/10):.2,m=Math.cos(this.bobPhase)*.014*f,x=Math.abs(Math.sin(this.bobPhase))*.015*f,p=!c&&n?-.24:0,b=this.activeAmmo&&this.activeAmmo.reloadTimer>0?.09:0,E=a?-.35:0;this.viewRoot.position.set(this.restX+m+this.swayX,this.restY-x-(c?0:this.landDip)-b+E+this.swayY-(n?.045:0),-.5+this.recoil*(c?.35:1)),this.viewRoot.rotation.set(this.recoilPitch*(c?.28:1)+this.swayY*.8-b*2.2,this.swayX*1.2,p-this.swayX*1.1),this.enemyPlasmaHaloMat.uniforms.uTime.value+=e,this.enemyPlasmaHaloRapidMat.uniforms.uTime.value+=e;for(let y=this.beams.length-1;y>=0;y--){let v=this.beams[y];if(v.life-=e,v.life<=0)this.scene.remove(v.group),v.group.traverse(S=>{S.isMesh&&S.geometry.dispose()}),v.coreMat.dispose(),v.ribbonMat.dispose(),this.beams.splice(y,1);else{let S=v.life/v.maxLife;v.coreMat.opacity=S*.75,v.ribbonMat.uniforms.uOpacity.value=Math.pow(S,.7),v.ribbonMat.uniforms.uTime&&(v.ribbonMat.uniforms.uTime.value+=e),v.ribbonMesh.rotation.z+=e*3.8;let R=.85+(1-S)*.45;v.ribbonMesh.scale.set(R,R,1)}}for(let y=this.shotgunBlasts.length-1;y>=0;y--){let v=this.shotgunBlasts[y];if(v.life-=e,v.life<=0)this.scene.remove(v.mesh),v.mat.dispose(),this.shotgunBlasts.splice(y,1);else{let S=1-v.life/v.maxLife;v.mesh.position.addScaledVector(v.dir,e*8.5);let R=.72+S*.65,_=.85+S*.45;v.mesh.scale.set(R,R,_),v.mat.uniforms.uOpacity.value=Math.pow(1-S,1.2)*.96}}for(let y=this.trails.length-1;y>=0;y--){let v=this.trails[y];if(v.life-=e,v.life<=0)this.scene.remove(v.mesh),v.mesh.material.dispose(),this.trails.splice(y,1);else{let S=v.life/v.maxLife;v.mesh.scale.setScalar(.5+(1-S)*1.5),v.mesh.material.opacity=S*.45}}this.particles.step(e);for(let y=this.smokePuffs.length-1;y>=0;y--){let v=this.smokePuffs[y];if(v.life-=e,v.life<=0)this.scene.remove(v.sprite),v.sprite.material.dispose(),this.smokePuffs.splice(y,1);else{let S=Math.max(0,1-e*2.8);v.vel.x*=S,v.vel.z*=S,v.vel.y=v.vel.y*S+v.buoyancy*e,v.sprite.position.addScaledVector(v.vel,e);let R=1-v.life/v.maxLife,_=v.startScale+(v.endScale-v.startScale)*Math.pow(R,.75);v.sprite.scale.setScalar(_),v.sprite.material.rotation+=v.spin*e;let w=Math.min(1,R*5),A=Math.pow(1-R,1.35);v.sprite.material.opacity=v.maxOpacity*w*A}}for(let y=this.fxSprites.length-1;y>=0;y--){let v=this.fxSprites[y];if(v.life-=e,v.life<=0)this.scene.remove(v.sprite),v.sprite.material.dispose(),this.fxSprites.splice(y,1);else{let S=Math.max(0,1-e*v.drag);v.vel.x*=S,v.vel.z*=S,v.vel.y=v.vel.y*S-v.gravity*e,v.sprite.position.addScaledVector(v.vel,e);let R=1-v.life/v.maxLife,_=v.startScale+(v.endScale-v.startScale)*Math.pow(R,.72);v.sprite.scale.setScalar(_),v.sprite.material.rotation+=v.spin*e;let w=Math.min(1,R*8),A=Math.pow(1-R,v.fadePow);v.sprite.material.opacity=v.maxOpacity*w*A}}for(let y=this.shockwaves.length-1;y>=0;y--){let v=this.shockwaves[y];if(v.life-=e,v.life<=0)this.scene.remove(v.mesh),v.mesh.material.dispose(),this.shockwaves.splice(y,1);else{let S=1-v.life/v.maxLife;v.mesh.scale.setScalar(.35+S*v.maxScale),v.mesh.material.opacity=(1-S)*.42}}for(let y=this.ejectedShells.length-1;y>=0;y--){let v=this.ejectedShells[y];if(v.life-=e,v.life<=0)this.scene.remove(v.mesh),this.ejectedShells.splice(y,1);else{v.vel.y-=17.5*e,v.mesh.position.addScaledVector(v.vel,e),v.mesh.rotation.x+=v.rotVel.x*e,v.mesh.rotation.y+=v.rotVel.y*e,v.mesh.rotation.z+=v.rotVel.z*e;let S=v.floorY+.035;v.mesh.position.y<S&&v.vel.y<0&&(v.mesh.position.y=S,v.vel.y=-v.vel.y*.42,v.vel.x*=.65,v.vel.z*=.65,v.rotVel.multiplyScalar(.58),v.bounces++,(Math.abs(v.vel.y)<.35||v.bounces>=3)&&(v.vel.set(0,0,0),v.rotVel.set(0,0,0))),v.life<.35&&v.mesh.scale.setScalar(v.baseScale*Math.max(.05,v.life/.35))}}for(let y=this.explosions.length-1;y>=0;y--){let v=this.explosions[y];if(v.life-=e,v.life<=0)this.scene.remove(v.mesh),v.mesh.material.dispose(),this.explosions.splice(y,1);else{let S=1-v.life/v.maxLife,R=.3+S*v.maxScale;v.mesh.scale.setScalar(R),v.mesh.material.opacity=(1-S)*.48}}return{reloadFinished:l}}clearProjectiles(){for(let e of this.projectiles)this.scene.remove(e.mesh);this.projectiles.length=0,this.particles.clear();for(let e of[this.shockwaves,this.explosions]){for(let t of e)this.scene.remove(t.mesh),t.mesh.material.dispose();e.length=0}for(let e of this.ejectedShells)this.scene.remove(e.mesh);this.ejectedShells.length=0;for(let e of this.trails)this.scene.remove(e.mesh),e.mesh.material.dispose();this.trails.length=0;for(let e of this.smokePuffs)this.scene.remove(e.sprite),e.sprite.material.dispose();this.smokePuffs.length=0;for(let e of this.fxSprites)this.scene.remove(e.sprite),e.sprite.material.dispose();this.fxSprites.length=0;for(let e of this.beams)this.scene.remove(e.group),e.group.traverse(t=>{t.isMesh&&t.geometry.dispose()}),e.coreMat.dispose(),e.ribbonMat.dispose();this.beams.length=0;for(let e of this.shotgunBlasts)this.scene.remove(e.mesh),e.mat.dispose();this.shotgunBlasts.length=0}};var l0="rustfall_settings",kd=1.54,_M=.78,c0=1.46,bM=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","KeyF","ShiftLeft","ShiftRight","KeyC"],Gd=class extends mo{setSize(e,t){super.setSize(Math.max(1,Math.floor(e/2)),Math.max(1,Math.floor(t/2)))}},Sh=class{canvas;renderer;output=new nh;scene;race=new Hc;selectedMode="campaign";ghost;guidance;coarse=matchMedia("(pointer:coarse)").matches;camera;composer;bloomPass;timer=new Ys;audio;music;radio;world;weapons;decals;fragments;ui;contextLost=!1;composerFailed=!1;environment;resizeObserver=null;combatHeat=0;rocketReloadSfxTimer=0;screen="title";runnerId="wuschelkopf";selectedZone="foundry";currentZone="foundry";checkpoint=0;hp=200;maxHp=200;kills=0;deaths=0;elapsed=0;worldTime=0;victory=!1;zoomed=!1;zoomLevel=0;speedBurst=0;settings={...Sa,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches};startupChanges={};savingSettings=!1;motion=new Xc;solids=[];collisionGrid;purgeShots=!1;accumulator=0;gamepad=null;padMode=!1;usePad(e){e!==this.padMode&&(this.padMode=e,this.ui.setInputMode(e,this.zoomed,this.zoomLevel))}gamepadButtons=0;padSuppressed=0;nav=new jc(()=>this.audio.playSfx("ui_hover",{volume:.19,minGapMs:75}));padHeld(e){return!!(this.gamepadButtons&~this.padSuppressed&1<<e)}touch=null;padAim=!1;yaw=0;pitch=0;targetYaw=0;targetPitch=0;frameLookDX=0;frameLookDY=0;currentEyeHeight=kd;landingDipOffset=0;stepTimer=0;hurtInvuln=0;fortuneCooldown=0;critNoticeCooldown=0;prevCooldowns=[0,0,0,0,0];keys=new Set;firingHeld=!1;pointerLocked=!1;pointerLockIgnoreCount=0;dragLooking=!1;lastPointerX=0;lastPointerY=0;rafId=0;disposed=!1;handle;constructor(e){this.canvas=e,this.renderer=new Pc({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=nt,this.renderer.toneMapping=Js,this.renderer.toneMappingExposure=1.08,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=js,this.scene=new Go,this.ghost=new Vc(this.scene);let{w:t,h:i}=this.getViewportSize();this.camera=new ri(76,t/i,.1,380),this.camera.rotation.order="YXZ",this.scene.add(this.camera);let n=new mn(13560831,.66);n.position.set(1.6,2.2,2),n.target=this.camera,this.camera.add(n);let r=new mn(16756338,.47);r.position.set(-2,.8,-1.5),r.target=this.camera,this.camera.add(r),this.renderer.setSize(t,i,!1),this.composer=new eh(this.renderer),this.composer.addPass(new th(this.scene,this.camera)),this.bloomPass=new Gd(new ge(Math.max(1,Math.floor(t/2)),Math.max(1,Math.floor(i/2))),.23,.42,.94),this.composer.addPass(this.bloomPass),this.composer.addPass(this.output),this.audio=Fm({bgmVolume:.42,sfxVolume:.74,muteStorageKey:"rustfall_mute"}),this.music=new lh(this.audio),this.radio=new ch(this.audio)}getViewportSize(){let e=window.innerWidth||this.canvas.clientWidth||1280,t=window.innerHeight||this.canvas.clientHeight||720;return{w:Math.max(2,Math.round(e)),h:Math.max(2,Math.round(t))}}unlockAudioAndMusic(){this.audio.unlock(),this.music.startIfUnlocked(),this.radio.warmDecode()}async init(){this.ui=new uh({onSelectMode:i=>this.selectMode(i),onRestart:()=>this.startGame(this.practiceOffset),onPracticeFrom:i=>{this.screen==="paused"&&this.race.mode==="practice"&&this.startGame(i)},onContinueRoute:()=>{if(this.screen==="gameover"){if(this.race.mode==="practice")this.selectMode("trial");else if(this.race.mode==="trial"&&this.race.finish<Nt.length-1)this.selectZone(Nt[this.race.finish].targetZone);else return;this.startGame()}},onSelectRunner:i=>this.selectRunner(i),onSelectZone:i=>this.selectZone(i),onMenuViewChange:i=>{this.unlockAudioAndMusic(),this.screen==="title"&&this.music.setTrack("menu"),this.handle&&this.syncHandleState()},onStart:()=>this.startGame(),onResume:()=>this.resume(),onRespawn:()=>{this.race.restarts++,this.respawnAtCheckpoint(!1),this.resume()},onMenu:()=>this.returnToMenu(),onPlayAgain:()=>this.startGame(this.practiceOffset),onSwitchWeapon:i=>this.switchWeapon(i),onToggleMute:()=>this.audio.toggleMute(),onPauseClick:()=>{this.screen==="playing"?this.pause():this.screen==="paused"&&this.resume()},onSettingsChange:i=>this.updateSettings(i)}),this.ui.syncSettings(this.settings),this.refreshSelection(),this.radio.preload(),this.audio.prepare(this.runnerId);let[e]=await Promise.all([s0(this.scene,(i,n)=>this.ui.loading("Recursos",i,n)),nr(l0,{}).catch(()=>({})).then(i=>this.applyLoadedSettings(i)),this.race.load()]);this.ui.loading("Preparando iluminación"),await new Promise(i=>requestAnimationFrame(()=>i())),this.world=e,this.guidance=new Uc(e),this.solids=[...e.colliders,...e.enemies.map(i=>i.hull)];for(let i of e.scenicColliders)i.shape==="capsule"&&this.solids.push(Rm(i,this.solids.length));this.collisionGrid=new Wc(this.solids);let t=e.colliders.find(i=>i.kind==="destructible");t&&(this.fragments=new oh(this.scene,t)),this.weapons=new bh(this.scene,this.camera,e.weaponTemplates,e.projectileTextures),this.weapons.viewRoot.visible=!1,this.weapons.setAspect(this.camera.aspect),this.decals=new ah(this.scene,e.projectileTextures.decalScorchAtlas,e.projectileTextures.decalBulletAtlas),this.buildEnvironment(),this.ui.setSelectedRunner(this.runnerId),this.ui.prepareHud(!0),this.weapons.viewRoot.visible=!0,this.weapons.spawnParticles(new C(0,3.5,-1),16763537,2),this.camera.position.set(0,4.2,5.5),this.camera.lookAt(0,2.2,-32),this.world.skyDome.position.copy(this.camera.position),this.world.applyZoneAtmosphere("foundry",1,!0),this.onResize();try{this.ui.loading("Preparando materiales"),await Wm({renderer:this.renderer,scene:this.scene,camera:this.camera,composer:this.composer,deferredObjects:this.weapons.getWarmupMeshes(),status:i=>this.ui.loading(i),lowMemory:this.coarse||this.settings.quality==="fast"})}catch(i){console.warn("Precalentamiento de shaders omitido:",i)}finally{this.weapons.clearProjectiles(),this.weapons.viewRoot.visible=!1,this.ui.prepareHud(!1)}this.bindMenuSounds(),this.bindEvents(),this.registerHandle(),this.selectRunner(this.runnerId),this.selectZone(this.selectedZone),this.ui.setMuted(this.audio.isMuted()),this.ui.setReady(),this.timer.reset(),this.loop(performance.now())}buildEnvironment(){let e=this.world.skyEnvSource.clone(),t=new ro(this.renderer);try{e.mapping=Jr,e.colorSpace=nt,e.needsUpdate=!0,this.environment=t.fromEquirectangular(e),this.scene.environment=this.environment.texture,this.scene.environmentIntensity=.32}catch(i){console.warn("Reflejos ambientales no disponibles",i)}finally{t.dispose(),e.dispose()}}releaseRenderTargets(){let e=this.bloomPass;for(let t of[this.composer.renderTarget1,this.composer.renderTarget2,e.renderTargetBright,...e.renderTargetsHorizontal,...e.renderTargetsVertical])t.dispose();this.scene.environment=null,this.environment?.dispose(),this.environment=void 0}applyLoadedSettings(e){let t={...Sa,reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},i=this.startupChanges??{};this.startupChanges=null,this.settings=Jc(i,Jc(e,t)),this.applyMix(),this.applyGraphics(),Object.keys(i).length&&this.persistSettings()}applyMix(){this.music.setVolume(this.settings.musicVolume),this.music.setMuted(this.settings.musicMuted),this.audio.setMix(this.settings.effectsVolume,this.settings.voiceVolume),this.ui.syncSettings(this.settings)}resolution=1;sampleTime=0;sampleCount=0;applyGraphics(){let e=this.settings.quality==="fast",t=this.settings.quality==="auto";this.resolution=e?.8:t&&window.matchMedia("(pointer: coarse)").matches?.86:1,this.sampleTime=this.sampleCount=0,this.renderer.shadowMap.enabled=!e,this.bloomPass.enabled=!e,this.onResize()}updateSettings(e){let t=this.settings;this.settings=Jc(e,this.settings),this.applyMix(),t.quality!==this.settings.quality&&this.applyGraphics(),this.handle&&this.syncHandleState(),this.startupChanges?Object.assign(this.startupChanges,e):this.persistSettings()}async persistSettings(){if(!this.savingSettings){this.savingSettings=!0;try{let e;do e=this.settings,await sr(l0,e);while(e!==this.settings)}finally{this.savingSettings=!1}}}registerHandle(){this.handle={state:{screen:this.screen,menuView:this.ui.getMenuView(),score:0,lives:-1,hp:this.hp,maxHp:this.maxHp,runner:this.runnerId,selectedZone:this.selectedZone,mode:this.selectedMode,bestTime:0,started:!1,weapon:this.weapons.activeWeapon.id,weapons:[...this.weapons.loadout],zoomed:this.zoomed,zoomLevel:this.zoomLevel,zoomLabel:Di[this.zoomLevel]?.label??"2.0x",zone:this.currentZone,checkpoint:this.checkpoint,totalCheckpoints:Nt.length-1,kills:this.kills,deaths:this.deaths,elapsed:this.elapsed,victory:this.victory,musicTrack:this.music.getTrackId(),musicIntensity:this.music.getIntensity(),settings:{...this.settings},player:{x:this.motion.x,y:this.motion.y,z:this.motion.z,vx:this.motion.vx,vy:this.motion.vy,vz:this.motion.vz,grounded:this.motion.grounded}},sim:e=>{this.screen==="playing"&&(this.race.valid=!1),this.advance(Math.min(e,120))},selectMode:e=>this.selectMode(e),pause:()=>this.pause(),resume:()=>this.resume(),startGame:(e,t)=>{e&&this.selectRunner(e),t&&this.selectZone(t),this.startGame()},selectRunner:e=>this.selectRunner(e),selectZone:e=>this.selectZone(e),setMenuView:e=>this.setMenuView(e),teleportToCheckpoint:e=>{this.screen!=="playing"||!Number.isFinite(e)||(this.race.valid=!1,this.teleportToCheckpoint(Math.floor(e)))},switchWeapon:e=>this.switchWeapon(e),setZoom:e=>this.setZoom(e),setZoomLevel:e=>this.setZoomLevel(e),fireWeapon:()=>this.fireWeapon(),setSettings:e=>this.updateSettings(e)},window.game=this.handle}syncHandleState(){let e=this.handle.state;e.screen=this.screen,e.menuView=this.ui.getMenuView(),e.score=this.checkpoint*100+this.kills*50+(this.victory?500:0),e.hp=Math.round(this.hp),e.maxHp=this.maxHp,e.runner=this.runnerId,e.selectedZone=this.selectedZone,e.mode=this.selectedMode,e.started=this.race.started,e.bestTime=this.bestTime,e.weapon=this.weapons.activeWeapon.id,(this.weapons.loadout.length!==e.weapons.length||this.weapons.loadout.some((t,i)=>e.weapons[i]!==t))&&(e.weapons=[...this.weapons.loadout]),e.zoomed=this.zoomed,e.zoomLevel=this.zoomLevel,e.zoomLabel=Di[this.zoomLevel]?.label??"2.0x",e.zone=this.currentZone,e.checkpoint=this.checkpoint,e.kills=this.kills,e.deaths=this.deaths,e.elapsed=Number(this.elapsed.toFixed(2)),e.victory=this.victory,e.musicTrack=this.music.getTrackId(),e.musicIntensity=this.music.getIntensity(),Object.assign(e.settings,this.settings),e.player.x=Number(this.motion.x.toFixed(2)),e.player.y=Number(this.motion.y.toFixed(2)),e.player.z=Number(this.motion.z.toFixed(2)),e.player.vx=Number(this.motion.vx.toFixed(2)),e.player.vy=Number(this.motion.vy.toFixed(2)),e.player.vz=Number(this.motion.vz.toFixed(2)),e.player.grounded=this.motion.grounded}bestTime=0;refreshSelection(){this.bestTime=this.race.best(this.selectedMode,this.selectedZone,this.runnerId),this.ui.setRoute(this.selectedMode,this.selectedZone,this.runnerId,this.race)}selectMode(e){Object.hasOwn(rr,e)&&(this.selectedMode=e,this.refreshSelection(),this.handle&&this.syncHandleState())}selectRunner(e){if(!ti[e])return;this.runnerId=e;let t=ti[e];this.maxHp=t.maxHp,this.hp=t.maxHp,this.zoomLevel=0,this.weapons?.setLoadout(t.weapons,t.ammoMult),this.setZoom(!1),this.ui.setSelectedRunner(e),this.refreshSelection(),this.handle&&this.syncHandleState()}selectZone(e){Ni[e]&&(this.selectedZone=e,this.ui.setSelectedZone(e),this.refreshSelection(),this.handle&&this.syncHandleState())}setMenuView(e){this.ui.setMenuView(e)}setZoom(e){let i=(ti[this.runnerId]?.hasZoom??!1)&&this.screen==="playing"?e:!1;if(i!==this.zoomed){if(this.zoomed=i,this.ui.setZoomed(i,this.zoomLevel),this.screen==="playing"){let n=.94+this.zoomLevel*.16;this.audio.playSfx("zoom",{volume:.48,rate:i?n:.84})}this.handle&&this.syncHandleState()}}setZoomLevel(e){if(!ti[this.runnerId]?.hasZoom)return;let t=Math.max(0,Math.min(Di.length-1,Math.round(e)));t!==this.zoomLevel&&(this.zoomLevel=t,this.ui.setZoomed(this.zoomed,this.zoomLevel),this.zoomed&&this.screen==="playing"&&this.audio.playSfx("zoom",{volume:.42,rate:.94+t*.16}),this.handle&&this.syncHandleState())}practiceOffset=0;startGame(e=0){if(this.contextLost)return;this.audio.unlock(),this.radio.warmDecode(),this.firingHeld=this.dragLooking=!1,this.padSuppressed=this.gamepadButtons,document.activeElement?.blur?.();let t=ti[this.runnerId];this.race.begin(this.selectedMode,this.selectedZone,this.runnerId),this.ghost.stop(),this.selectedMode==="trial"&&this.ghost.start(this.runnerId,this.race.loadGhost()),this.practiceOffset=this.selectedMode==="practice"?Math.max(0,Math.min(2,e|0)):0;let i=this.race.start+this.practiceOffset;this.maxHp=t.maxHp,this.hp=t.maxHp,this.kills=0,this.deaths=0,this.elapsed=0,this.victory=!1,this.zoomed=!1,this.zoomLevel=0,this.speedBurst=0,this.combatHeat=.25,this.checkpoint=i,this.currentZone=this.selectedZone,this.weapons.setLoadout(t.weapons,t.ammoMult),this.prevCooldowns=t.weapons.map(()=>0),this.ui.rebuildWeaponBar(t.weapons),this.ui.setZoomed(!1,0),this.audio.reset(),this.vocalGate=this.bumpGate=this.critNoticeCooldown=0,this.sampleTime=this.sampleCount=0,this.chainRunning=!1,this.audio.primeRunner(this.runnerId),this.audio.playSfx("ui_play_start",{volume:.6}),this.worldTime=0,this.accumulator=0,this.keys.clear(),this.motion.clearInput(),this.resetWorldEntities(),this.updateDynamicColliders(0),this.weapons.resetAmmo(),this.rocketReloadSfxTimer=0,this.weapons.switchTo(0),this.weapons.viewRoot.visible=!0,this.ui.beginRace(this.race,this.practiceOffset),this.teleportToCheckpoint(i,!1),this.race.sample(0,this.motion,this.yaw),this.music.setPaused(!1),this.music.setTrack(this.currentZone),this.music.startIfUnlocked(),this.radio.resetCooldowns(),this.screen="playing",this.ui.setScreen("playing"),this.ui.setZone(this.selectedZone,i,Nt.length-1,!0),this.ui.setHint(Nt[i].hint),this.ui.setPointerHintVisible(!this.pointerLocked),this.onResize(),this.render(),this.enableTouchControls(),this.timer.reset(),this.requestPointerLockSafe(),this.syncHandleState()}resetWorldEntities(){this.weapons.clearProjectiles(),this.decals?.clear();for(let t of this.world.colliders)t.disabledBySwitch=!1,t.kind==="destructible"?(t.hp=t.maxHp,t.active=!0,t.mesh.visible=!0):t.kind==="bridge"?(t.active=!1,t.mesh.visible=!1):t.kind==="laser"&&(t.active=!0,t.mesh.visible=!0);for(let t of this.world.switches){t.activated=!1;let i=t.mesh.material;i.color.setHex(16777215),i.emissive.setHex(16729122)}for(let t of this.world.enemies)t.alive=this.race.mode!=="practice",t.alerted=!1,t.hull.active=t.alive,t.hull.cx=t.def.x,t.hull.cy=t.def.y+t.hull.h/2,t.hull.cz=t.def.z,t.phase=0,t.hurtFlash=0,t.root.scale.setScalar(1),t.hp=t.maxHp,t.x=t.def.x,t.y=t.def.y,t.z=t.def.z,t.root.position.set(t.x,t.y,t.z),t.root.rotation.set(0,0,0),t.root.visible=t.alive,t.shadow.visible=t.alive,t.telegraph&&(t.telegraph.visible=!1),t.hpBarGroup&&(t.hpBarGroup.visible=!1),t.hpBarFill&&(t.hpBarFill.scale.x=1,t.hpBarFill.position.x=0),t.fireTimer=.8,t.burstLeft=0,t.chargeTimer=0,t.lungeTimer=0;let e=this.runnerId==="nocode";for(let t of this.world.pickups)t.active=!t.def.fortuneOnly||e,t.collected=!1,t.root.visible=t.active}pause(){this.screen==="playing"&&(this.setZoom(!1),this.screen="paused",this.radio.stop(),this.audio.reset(),this.audio.listen(0,0,0,0,0,this.currentZone,!1),this.audio.playSfx("ui_menu_open",{volume:.32}),this.firingHeld=!1,this.dragLooking=!1,this.keys.clear(),this.motion.clearInput(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.disableTouchControls(),this.music.setPaused(!0),this.ui.setScreen("paused"),this.syncHandleState())}resume(){this.screen!=="paused"||this.contextLost||(this.unlockAudioAndMusic(),this.screen="playing",this.padSuppressed=this.gamepadButtons,document.activeElement?.blur?.(),this.timer.reset(),this.music.setPaused(!1),this.ui.setScreen("playing"),this.ui.setPointerHintVisible(!this.pointerLocked),this.enableTouchControls(),this.requestPointerLockSafe(),this.syncHandleState())}returnToMenu(){this.setZoom(!1),this.screen="title",this.ghost.stop(),this.refreshSelection(),this.audio.listen(0,0,0,0,0,this.currentZone,!1),this.radio.stop(),this.audio.reset(),this.audio.playSfx("ui_back",{volume:.45}),this.firingHeld=!1,this.dragLooking=!1,this.keys.clear(),this.motion.clearInput(),this.weapons.viewRoot.visible=!1,document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.disableTouchControls(),this.music.setPaused(!1),this.music.setTrack("menu"),this.ui.setScreen("title"),this.ui.setMenuView("home"),this.syncHandleState()}applyLookDelta(e,t,i){let n=this.zoomed?Di[this.zoomLevel]?.sensScale??.42:1,r=i*this.settings.mouseSensitivity*n,o=this.settings.invertY?-1:1,a=-e*r,c=-t*r*o;this.targetYaw+=a,this.targetPitch=Math.max(-c0,Math.min(c0,this.targetPitch+c)),this.frameLookDX+=a,this.frameLookDY+=c}enableTouchControls(){let e=Qu({dpad:"wasd",a:{label:"SALTAR",key:"Space"},b:{label:"DISPARAR",key:"KeyF"},x:{label:"DESLIZAR",key:"ShiftLeft"},y:{label:"ARMA",key:"KeyE"},look:(t,i)=>{this.screen==="playing"&&this.applyLookDelta(t,i,.0052)}});!window.matchMedia("(pointer: coarse)").matches||e||(this.touch??=new Kc({look:(t,i)=>this.applyLookDelta(t,i,.0052),next:()=>this.switchWeapon(this.weapons.activeIndex+1),fire:()=>this.fireWeapon(),jump:()=>{this.race.started=!0,this.motion.jump()},reload:()=>this.reload(),zoom:()=>{this.zoomed?this.zoomLevel<2?this.setZoomLevel(this.zoomLevel+1):this.setZoom(!1):(this.setZoomLevel(0),this.setZoom(!0))}}),this.touch.setActive(!0,ti[this.runnerId].hasZoom))}disableTouchControls(){Qu(null),this.touch?.setActive(!1),this.padAim=!1}reload(){this.weapons.startReload()&&this.audio.playSfx(this.weapons.activeWeapon.id+"_reload",{volume:.65})}switchWeapon(e){let t=this.weapons.activeIndex;if(this.weapons.switchTo(e),this.weapons.activeIndex!==t&&this.screen==="playing"){let i=[1.1,.86,.98,.78,.72];this.audio.playSfx("weapon_switch",{volume:.56,rate:i[this.weapons.activeIndex]??1,jitter:.03})}this.syncHandleState()}teleportToCheckpoint(e,t=!0){let i=Math.max(0,Math.min(Nt.length-1,e)),n=Nt[i];this.checkpoint=i;let r=i>0&&i%3===0&&!n.isVictory;this.motion.reset(n.x,n.y,n.z-(r?2.05:0)),this.stepTimer=0,this.fortuneCooldown=0,this.hurtInvuln=1.3,this.speedBurst=0,this.output.movement(0,!1,0,0,!0);let o=ki(n.z-12),a=Math.atan2(-(o-n.x),12);this.yaw=a,this.pitch=-.105,this.targetYaw=a,this.targetPitch=this.pitch,this.landingDipOffset=0,this.currentEyeHeight=kd,this.motion.grounded=!0,this.motion.sliding=!1,this.camera.position.set(this.motion.x,this.motion.y+this.currentEyeHeight,this.motion.z),this.camera.rotation.set(this.pitch,this.yaw,0),this.camera.fov=this.baseFov(),this.weapons.resetPose(),this.fragments?.clear(),this.camera.updateProjectionMatrix(),this.setZoom(!1),this.rocketReloadSfxTimer=0,this.weapons.resetAmmo(),this.inProjectileStep?this.purgeShots=!0:(this.weapons.clearProjectiles(),this.purgeShots=!1);for(let l of this.world.enemies)!l.alive||Math.abs(l.def.z-n.z)>52||(l.chargeTimer=0,l.fireTimer=1.25,l.burstLeft=0,l.telegraph&&(l.telegraph.visible=!1),l.x=l.def.x,l.y=l.def.y,l.z=l.def.z,l.root.position.set(l.x,l.y,l.z),l.hull.cx=l.x,l.hull.cy=l.y+l.hull.h/2,l.hull.cz=l.z);this.hp=this.maxHp;let c=this.currentZone;this.currentZone=n.targetZone,this.screen==="playing"&&c!==this.currentZone&&this.music.setTrack(this.currentZone),this.world.applyZoneAtmosphere(this.currentZone,1,!0),this.world.batches.cull(this.motion.z),this.world.skyDome.position.copy(this.camera.position),this.world.updateVisuals(this.worldTime,0,this.settings.quality!=="fast"),this.ui.setZone(this.currentZone,this.checkpoint,Nt.length-1,c!==this.currentZone),this.ui.setHint(n.hint),t&&(this.audio.playSfx("portal",{volume:.7}),this.screen==="playing"&&this.radio.playPortalAlert(c!==this.currentZone),this.ui.flashScreen("rgba(34, 211, 238, 0.24)",.22)),this.syncHandleState()}respawnAtCheckpoint(e=!0){e&&this.deaths++,this.audio.reset(),this.audio.playSfx("recovery",{volume:.65}),e&&this.expression(this.hp<=0?"death":"fall",.47),this.radio.resetCooldowns(),this.ui.flashScreen("rgba(255, 50, 20, 0.28)",.24),this.teleportToCheckpoint(this.checkpoint,!1)}onFirstGesture=e=>{if(this.usePad(!1),this.audio.context?.state!=="running"){if(e.target instanceof Element&&e.target.closest("#btn-start,#btn-worlds-play,#btn-runners-play")){this.audio.unlock();return}this.unlockAudioAndMusic()}};bindEvents(){window.addEventListener("resize",this.onResize),typeof ResizeObserver<"u"&&(this.resizeObserver=new ResizeObserver(()=>this.onResize()),this.resizeObserver.observe(this.canvas)),window.addEventListener("pointerdown",this.onFirstGesture,{passive:!0}),window.addEventListener("keydown",this.onFirstGesture,{passive:!0}),window.addEventListener("blur",()=>this.pause()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.pause(),this.audio.context?.suspend().catch(()=>{})):this.audio.context&&this.unlockAudioAndMusic()}),this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.contextLost=!0,this.pause(),this.ui.graphicsUnavailable(!0),this.releaseRenderTargets()}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,this.lastViewport=void 0,this.composerFailed=!1,this.renderer.shadowMap.needsUpdate=!0,this.buildEnvironment(),this.onResize(),this.ui.graphicsUnavailable(!1),this.timer.reset()}),this.canvas.addEventListener("contextmenu",e=>{e.preventDefault()}),window.addEventListener("keydown",e=>{if(e.repeat||this.contextLost)return;if(e.code==="Escape"||e.code==="KeyP"){this.screen==="playing"?this.pause():this.screen==="paused"?this.resume():this.screen==="title"&&e.code==="Escape"&&(this.ui.isSettingsOpen()?this.ui.closeSettings():this.ui.getMenuView()!=="home"&&this.ui.setMenuView("home"));return}if(this.screen!=="playing"){this.nav.keyboard(e);return}["Space","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Tab"].includes(e.code)&&e.preventDefault(),this.keys.add(e.code);let t=this.weapons.loadout.length;e.code==="Space"?(this.race.started=!0,this.motion.jump()):e.code==="Digit1"?this.switchWeapon(0):e.code==="Digit2"&&t>1?this.switchWeapon(1):e.code==="Digit3"&&t>2?this.switchWeapon(2):e.code==="Digit4"&&t>3?this.switchWeapon(3):e.code==="Digit5"&&t>4?this.switchWeapon(4):e.code==="KeyE"?this.switchWeapon((this.weapons.activeIndex+1)%t):e.code==="KeyQ"?this.switchWeapon((this.weapons.activeIndex+t-1)%t):e.code==="KeyZ"?ti[this.runnerId].hasZoom&&this.setZoom(!this.zoomed):e.code==="KeyR"?this.reload():e.code==="KeyF"?this.fireWeapon():e.code==="KeyT"&&this.race.mode!=="campaign"?this.startGame(this.practiceOffset):e.code==="KeyM"&&this.ui.setMuted(this.audio.toggleMute())}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("wheel",e=>{if(this.screen==="playing"&&Math.abs(e.deltaY)>4)if(this.zoomed&&ti[this.runnerId].hasZoom){let t=e.deltaY<0?1:-1;this.setZoomLevel(this.zoomLevel+t)}else this.switchWeapon(this.weapons.activeIndex+(e.deltaY>0?1:-1))}),document.addEventListener("pointerlockchange",()=>{let e=document.pointerLockElement===this.canvas;if(e&&this.screen!=="playing"){document.exitPointerLock?.(),this.pointerLocked=!1;return}e&&!this.pointerLocked&&(this.pointerLockIgnoreCount=2);let t=this.pointerLocked&&!e;this.pointerLocked=e,t&&this.screen==="playing"&&this.pause(),this.dragLooking=!1,this.ui.setPointerHintVisible(this.screen==="playing"&&!this.pointerLocked)}),this.canvas.addEventListener("mousedown",e=>{this.screen==="playing"&&(this.unlockAudioAndMusic(),this.pointerLocked||(this.requestPointerLockSafe(),this.dragLooking=!0,this.lastPointerX=e.clientX,this.lastPointerY=e.clientY),e.button===0?(this.firingHeld=!0,this.fireWeapon()):e.button===2&&ti[this.runnerId].hasZoom&&this.setZoom(!0))}),window.addEventListener("mouseup",e=>{e.button===0&&(this.firingHeld=!1),e.button===2&&this.zoomed&&this.setZoom(!1),this.dragLooking=!1}),window.addEventListener("mousemove",e=>{if(this.screen==="playing"){if(this.pointerLocked){if(this.pointerLockIgnoreCount>0){this.pointerLockIgnoreCount--;return}let t=e.movementX||0,i=e.movementY||0;if(Math.hypot(t,i)>360)return;let n=Math.max(-140,Math.min(140,t)),r=Math.max(-140,Math.min(140,i));this.applyLookDelta(n,r,.002)}else if(this.dragLooking){let t=e.clientX-this.lastPointerX,i=e.clientY-this.lastPointerY;if(this.lastPointerX=e.clientX,this.lastPointerY=e.clientY,Math.hypot(t,i)>220)return;this.applyLookDelta(t,i,.0036)}}})}requestPointerLockSafe(){if(!(this.pointerLocked||this.padMode||window.matchMedia("(pointer: coarse)").matches))try{this.canvas.requestPointerLock?.()?.catch(()=>this.ui.setPointerHintVisible(this.screen==="playing"&&!this.pointerLocked))}catch{}}baseFov(){let e=this.settings.fov;return this.camera.aspect>=.8?e:Math.min(106,qt.radToDeg(2*Math.atan(Math.tan(qt.degToRad(e/2))*Math.min(1.51,.8/this.camera.aspect))))}lastViewport;onResize=()=>{let{w:e,h:t}=this.getViewportSize();this.camera.aspect=e/t,this.zoomed||(this.camera.fov=this.baseFov()),this.weapons?.setAspect(this.camera.aspect),this.camera.updateProjectionMatrix();let i=Math.min(window.devicePixelRatio||1,this.settings.quality==="high"?1.5:1.15),n=this.settings.quality==="high"?42e5:215e4,r=Math.min(i,Math.sqrt(n/(e*t)))*this.resolution,o=this.lastViewport;o&&e===o.w&&t===o.h&&r===o.ratio||(this.lastViewport={w:e,h:t,ratio:r},this.renderer.setDrawingBufferSize(e,t,r),(!o||r!==o.ratio)&&this.composer.setPixelRatio(r),(!o||e!==o.w||t!==o.h)&&this.composer.setSize(e,t))};adaptResolution(e){if(this.settings.quality!=="auto"||e<=0||this.elapsed<1.5||(this.sampleTime+=e,this.sampleCount++,this.sampleTime<2.5))return;let t=this.sampleCount/this.sampleTime;this.sampleTime=this.sampleCount=0;let i=t<46?Math.max(.68,this.resolution-.1):t>57?Math.min(1,this.resolution+.05):this.resolution;i!==this.resolution&&(this.resolution=i,this.onResize())}loop=e=>{if(this.disposed||(this.rafId=requestAnimationFrame(this.loop),this.timer.update(e),this.contextLost||document.hidden))return;let t=Math.min(.1,Math.max(0,this.timer.getDelta()));this.pollHardwareGamepad(t),this.screen==="playing"&&(this.advance(t),this.adaptResolution(t),this.render())};advance(e){if(this.screen!=="playing"||!Number.isFinite(e)||e<=0)return;this.accumulator+=e;let t=0;for(;this.accumulator>=Ra-1e-9&&this.screen==="playing";)this.accumulator-=Ra,this.stepSimulation(Ra),t++;if(!t||this.screen!=="playing")return;let i=Ra*t;this.world.applyZoneAtmosphere(this.currentZone,i),this.world.updateVisuals(this.worldTime,i,this.settings.quality!=="fast"&&this.resolution>.72),this.fragments?.update(i),this.ghost.update(this.elapsed,this.camera.position,this.settings.ghost),this.guidance.update(this.camera,this.checkpoint,-this.motion.z,this.settings.guides,this.zoomed,this.coarse,this.padMode);let n=Math.hypot(this.motion.vx,this.motion.vz);this.audio.listen(this.motion.x,this.motion.y+this.currentEyeHeight,this.motion.z,this.yaw,n,this.currentZone);let r=Math.min(1,this.combatHeat),o=qt.clamp((n-8)/12,0,1);this.music.setIntensity(Math.min(1,.43+o*.28+r*.29),i),this.world.dirLight.position.set(this.motion.x+20,this.motion.y+38,this.motion.z+16),this.world.dirLight.target.position.set(this.motion.x,this.motion.y,this.motion.z),this.ui.updateProgress(this.race,this.checkpoint,-this.motion.z,this.kills,this.deaths),this.output.movement(n,this.motion.sliding,this.speedBurst,i,this.settings.reducedMotion||this.zoomed),this.ui.updateHUD(i,this.runnerId,this.hp,this.maxHp,this.elapsed,n,this.weapons.activeIndex,this.weapons.ammoStates,this.fortuneCooldown,this.zoomed,this.zoomLevel),this.syncHandleState()}stepSimulation(e){if(!this.race.started){let l=this.gamepad;if(this.race.started=bM.some(h=>this.keys.has(h))||this.firingHeld||!!(this.touch?.forward||this.touch?.right||this.touch?.jump||this.touch?.crouch)||!!(l&&(Math.abs(l.axes[0])>.17||Math.abs(l.axes[1])>.17||this.padHeld(0)||this.padHeld(1)||this.padHeld(7))),!this.race.started){this.yaw=this.targetYaw,this.pitch=this.targetPitch,this.camera.rotation.set(this.pitch,this.yaw,0);let h=this.zoomed?Di[this.zoomLevel]?.fov??38:this.baseFov();this.camera.fov!==h&&(this.camera.fov=h,this.camera.updateProjectionMatrix()),this.frameLookDX=this.frameLookDY=0;return}}this.worldTime+=e,this.elapsed+=e,this.purgeShots&&(this.weapons.clearProjectiles(),this.purgeShots=!1),this.combatHeat=Math.max(0,this.combatHeat-e*.28),this.hurtInvuln>0&&(this.hurtInvuln-=e),this.fortuneCooldown>0&&(this.fortuneCooldown-=e),this.critNoticeCooldown>0&&(this.critNoticeCooldown-=e),this.speedBurst>0&&(this.speedBurst=Math.max(0,this.speedBurst-e*1.9));let t=1-Math.exp(-44*e);this.yaw+=(this.targetYaw-this.yaw)*t,this.pitch+=(this.targetPitch-this.pitch)*t,this.updateDynamicColliders(e),this.updatePlayerMovement(e),this.camera.rotation.set(this.pitch,this.yaw,this.motion.sliding&&!this.settings.reducedMotion?-.035:0),(this.firingHeld||this.keys.has("KeyF")||this.padHeld(7)||this.touch?.fire)&&this.fireWeapon(),this.chainRunning&&this.elapsed-this.lastChain>.16&&(this.chainRunning=!1,this.audio.playSfx("chaingun_spin_down",{volume:.34})),this.inProjectileStep=!0,this.updateProjectiles(e),this.inProjectileStep=!1,this.updateEnemies(e),this.checkPickups(),this.race.sample(this.elapsed,this.motion,this.yaw),this.checkPortalsAndHazards();let i=Math.hypot(this.motion.vx,this.motion.vz),{reloadFinished:n}=this.weapons.updateViewmodel(e,i,this.motion.grounded,this.motion.sliding,this.frameLookDX,this.frameLookDY,this.zoomed,this.settings.reducedMotion);this.frameLookDX=0,this.frameLookDY=0,n&&this.audio.playSfx("weapon_ready",{volume:.44,rate:1.04}),this.rocketReloadSfxTimer>0&&(this.rocketReloadSfxTimer-=e,this.rocketReloadSfxTimer<=0&&(this.rocketReloadSfxTimer=0,this.audio.playSfx("rocket_reload",{volume:.68})));for(let l=0;l<this.weapons.cooldowns.length;l++){if((this.prevCooldowns[l]??0)>0&&this.weapons.cooldowns[l]<=0&&l===this.weapons.activeIndex){let h=this.weapons.loadout[l];(h==="rocket"||h==="grenade"||h==="railgun")&&this.audio.playSfx("weapon_ready",{volume:.34,rate:h==="rocket"?.9:1.02})}this.prevCooldowns[l]=this.weapons.cooldowns[l]}let r=this.motion.sliding?_M:kd;this.currentEyeHeight+=(r-this.currentEyeHeight)*Math.min(1,e*16),this.landingDipOffset+=(0-this.landingDipOffset)*Math.min(1,e*11),this.camera.position.set(this.motion.x,this.motion.y+this.currentEyeHeight+this.landingDipOffset,this.motion.z),this.camera.rotation.set(this.pitch,this.yaw,this.motion.sliding&&!this.settings.reducedMotion?-.035:0);let o=this.baseFov()+(this.settings.reducedMotion?0:Math.min(12,Math.max(0,i-10.5)*.9)+(this.motion.sliding?3:0)+this.speedBurst*3),a=Di[this.zoomLevel]?.fov??38,c=this.zoomed?a:o;Math.abs(this.camera.fov-c)>.08&&(this.camera.fov+=(c-this.camera.fov)*Math.min(1,e*(this.zoomed?16:11)),this.camera.updateProjectionMatrix())}pollHardwareGamepad(e){let t;try{t=navigator.getGamepads?.()}catch{return}let i=this.gamepad=t?.find(l=>!!l&&l.connected&&l.mapping==="standard")??null;if(!i){this.padAim&&(this.setZoom(!1),this.padAim=!1),this.padMode&&(this.usePad(!1),this.screen==="playing"&&this.pause()),this.gamepadButtons=this.padSuppressed=0;return}let n=0;for(let l=0;l<i.buttons.length&&l<30;l++)i.buttons[l].pressed&&(n|=1<<l);let r=n&~this.gamepadButtons;if(this.gamepadButtons=n,this.padSuppressed&=n,(r||i.axes.some(l=>Math.abs(l)>.24))&&this.usePad(!0),r&512&&(this.screen==="playing"||this.screen==="paused")){this.screen==="playing"?this.pause():this.resume();return}if(this.screen!=="playing"){this.nav.gamepad(i,r,e,()=>{this.screen==="paused"?this.resume():this.screen==="gameover"?this.returnToMenu():this.ui.isSettingsOpen()?this.ui.closeSettings():this.ui.getMenuView()!=="home"&&this.ui.setMenuView("home")});return}let o=(l=0)=>Math.abs(l)>.14?Math.sign(l)*Math.pow((Math.abs(l)-.14)/.86,1.36):0,a=o(i.axes[2]),c=o(i.axes[3]);if((a||c||r)&&this.ui.setPointerHintVisible(!1),(a||c)&&this.applyLookDelta(a*280*e,c*218*e,.011),r&1&&this.motion.jump(),r&4&&this.reload(),r&16&&this.switchWeapon(this.weapons.activeIndex-1),r&32&&this.switchWeapon(this.weapons.activeIndex+1),ti[this.runnerId].hasZoom){let l=this.padHeld(6);l!==this.padAim&&this.setZoom(l),this.padAim=l,this.zoomed&&r&8&&this.setZoomLevel((this.zoomLevel+1)%3)}}updateDynamicColliders(e){for(let t of this.world.colliders){if(!t.moveAxis&&!t.pulsePeriod)continue;let i=t.active,n=t.vx;if(Am(t,this.worldTime,e),e>0&&Math.abs(t.cz-this.motion.z)<21&&(t.kind==="crusher"&&n*t.vx<0&&this.audio.at("press",t.cx,t.cy,t.cz,.8,{jitter:.053}),t.pulsePeriod&&!t.disabledBySwitch)){let r=t.pulsePeriod-(this.worldTime+(t.pulsePhase??0))%t.pulsePeriod;r<=.6&&r+e>.6&&this.audio.at("pulse_warn",t.cx,t.cy,t.cz,.63),i!==t.active&&this.audio.at("gate",t.cx,t.cy,t.cz,.66,{rate:t.active?1.1:.78})}t.mesh.position.set(t.cx,t.cy,t.cz),t.mesh.visible=t.active}}updatePlayerMovement(e){let t=ti[this.runnerId],i=(c,l)=>Number(this.keys.has(c)||this.keys.has(l)),n=this.gamepad,r=c=>{let l=n?.axes[c]??0;return Math.abs(l)>.17?Math.sign(l)*(Math.abs(l)-.17)/.83:0};this.motion.step(e,t,{forward:i("KeyW","ArrowUp")-i("KeyS","ArrowDown")-r(1)+(this.touch?.forward??0),right:i("KeyD","ArrowRight")-i("KeyA","ArrowLeft")+r(0)+(this.touch?.right??0),yaw:this.yaw,crouch:!!i("ShiftLeft","ShiftRight")||this.keys.has("KeyC")||this.padHeld(1)||!!this.touch?.crouch,jumpHeld:this.keys.has("Space")||this.padHeld(0)||!!this.touch?.jump},this.collisionGrid.at(this.motion.z),Ta),this.currentEyeHeight=this.motion.eyeLimit(this.currentEyeHeight);let o=this.motion.events;o.hazard&&this.damagePlayer(o.hazard.kind==="crusher"?24:20,this.enemyFrom.set(o.hazard.cx,o.hazard.cy,o.hazard.cz)),o.bump>7.8&&this.elapsed>=this.bumpGate&&(this.bumpGate=this.elapsed+.55,this.audio.playSfx("hit_armor",{volume:.27,rate:.74})),o.slide&&(this.speedBurst=Math.max(this.speedBurst,.72),this.audio.playSfx(this.runnerId+"_slide",{volume:.57,jitter:.04})),o.jump&&(this.audio.playSfx(this.runnerId+"_takeoff",{volume:.49,jitter:.045}),o.dash?(this.audio.playSfx("dash",{volume:.59}),this.expression("dash",.36,4.5)):this.elapsed>2.5&&this.expression("effort",.3,7.4),o.dash&&(this.speedBurst=1,this.ui.flashScreen("rgba(34,211,238,0.14)",.14),this.ui.pulseAbilityPlate(.45))),o.pad&&(this.speedBurst=Math.max(this.speedBurst,.85),this.audio.playSfx("launch",{volume:.85,jitter:.032}),this.ui.flashScreen("rgba(34,211,238,0.16)",.16)),o.landing>0&&(this.landingDipOffset=this.settings.reducedMotion?0:-t.landingDip*o.landing,this.weapons.triggerLanding(o.landing*(t.landingDip/.14)),this.playRunnerFootstep(!0,o.landing),this.stepTimer=.16);let a=Math.hypot(this.motion.vx,this.motion.vz);this.motion.grounded&&!this.motion.sliding&&a>2.2?(this.stepTimer-=e,this.stepTimer<=0&&(this.playRunnerFootstep(!1,1),this.stepTimer=t.stepInterval*qt.clamp(t.moveSpeed/a,.72,1.25))):this.stepTimer=Math.min(this.stepTimer,.08)}fireWeapon(){if(this.screen!=="playing")return;if(this.race.started=!0,!this.weapons.canFire()){this.weapons.hasNoAmmo()&&this.audio.playSfx("dry",{volume:.49,minGapMs:385});return}let e=ti[this.runnerId],{startedReload:t,weaponId:i}=this.weapons.triggerFire(e.cooldownMult,e.recoilMult);this.combatHeat=Math.min(1,this.combatHeat+.24);let n=new C(this.motion.x,this.motion.y+this.currentEyeHeight-.08,this.motion.z),r=new C(0,0,-1).applyEuler(this.camera.rotation).normalize(),o=this.raycastWorld(n,r,.72,.04),a=o?Math.max(.05,o.dist-.05):.72,c=n.clone().addScaledVector(r,a);if(i==="blaster")this.weapons.spawnBlasterBolt(c,r,e.damageMult),this.audio.playSfx("blaster",{volume:.62,jitter:.05}),t&&this.audio.playSfx("blaster_reload",{volume:.65});else if(i==="shotgun"){let l=new C(1,0,0).applyEuler(this.camera.rotation).normalize(),h=new C(0,1,0).applyEuler(this.camera.rotation).normalize(),d=n.clone().addScaledVector(r,.92).addScaledVector(l,.23).addScaledVector(h,-.15);this.weapons.spawnShotgunBlast(c,r,e.damageMult,d),this.weapons.spawnShotgunShell(this.camera,this.motion.y,new C(this.motion.vx,this.motion.vy,this.motion.vz)),this.audio.playSfx("shotgun",{volume:.78,jitter:.04}),t&&this.audio.playSfx("shotgun_reload",{volume:.61,delay:.25}),this.audio.playSfx("shotgun_shell_drop",{volume:.32,pan:.56,delay:.31,jitter:.07})}else i==="rocket"?(this.weapons.spawnRocket(c,r,e.damageMult),this.audio.playSfx("rocket_fire",{volume:.78}),this.rocketReloadSfxTimer=.48):i==="railgun"?(this.fireRailgun(n,r,e.damageMult),this.audio.playSfx("railgun",{volume:.8}),t&&this.audio.playSfx("railgun_reload",{volume:.53,delay:.26})):i==="grenade"?(this.weapons.spawnGrenade(c,r,e.damageMult),this.audio.playSfx("grenade_fire",{volume:.76,jitter:.04}),t&&this.audio.playSfx("grenade_reload",{volume:.58,delay:.3})):i==="chaingun"&&(this.weapons.spawnChaingunRound(c,r,e.damageMult),this.weapons.spawnChaingunShell(this.camera,this.motion.y,new C(this.motion.vx,this.motion.vy,this.motion.vz)),this.audio.playSfx("chaingun",{volume:.54,jitter:.06,minGapMs:55}),t&&this.audio.playSfx("chaingun_reload",{volume:.57,delay:.23}),this.audio.playSfx("chaingun_shell_drop",{volume:.19,pan:.48,delay:.22,minGapMs:215,jitter:.1}),this.chainRunning||this.audio.playSfx("chaingun_spin_up",{volume:.28}),this.chainRunning=!0,this.lastChain=this.elapsed);e.luckChance>0&&this.fortuneCooldown<=0&&Math.random()<e.luckChance*.45&&this.tryTriggerNoCodeFortune("shot")}tryTriggerNoCodeFortune(e){let t=ti[this.runnerId];if(t.luckChance<=0)return!1;if(e==="hurt")return Math.random()<t.luckChance?(this.hurtInvuln=.65,this.audio.playSfx("switch",{volume:.7,rate:1.4}),this.ui.flashScreen("rgba(192, 132, 252, 0.28)",.22),this.ui.showAbilityNotice("¡FORTUNA! DAÑO ANULADO","✦","#c084fc",1.8),!0):!1;for(let i of this.world.switches){if(i.activated)continue;if(Math.hypot(i.def.x-this.motion.x,i.def.y-this.motion.y,i.def.z-this.motion.z)<44)return this.fortuneCooldown=4,this.activateSwitch(i,!0),!0}return e==="kill"?(this.fortuneCooldown=3.2,this.hp=Math.min(this.maxHp,this.hp+20),this.weapons.refillAmmo(.35),this.audio.playSfx("pickup",{volume:.65,rate:1.15}),this.ui.flashScreen("rgba(251, 191, 36, 0.20)",.18),this.ui.showAbilityNotice("¡FORTUNA! +20 SALUD Y MUNICIÓN","✦","#fbbf24",1.7),!0):Math.random()<.45?(this.fortuneCooldown=3.5,this.hp=Math.min(this.maxHp,this.hp+10),this.weapons.refillAmmo(.18),this.audio.playSfx("pickup",{volume:.5,rate:1.32}),this.ui.showAbilityNotice("FORTUNA · SUMINISTROS","✦","#fbbf24",1.4),!0):!1}footPhase=0;vocalGate=0;lastChain=-1;chainRunning=!1;bumpGate=0;expression(e,t,i=2){this.elapsed<this.vocalGate&&e!=="fall"&&e!=="death"||(this.vocalGate=this.elapsed+i,this.audio.playSfx(this.runnerId+"_"+e,{volume:t,voice:!0,minGapMs:500}))}playRunnerFootstep(e,t){let i=this.footPhase++%2,n=i===0?-.14:.14,r=this.runnerId==="wuschelkopf",o=e?.4+t*.31:r?.39:.3,a=this.runnerId+(e?"_land":"_step"+i);this.audio.playSfx(a,{volume:o,pan:e?0:n,jitter:.05}),this.motion.support?.kind==="bridge"&&this.audio.playSfx("ui_notification",{volume:.2,rate:1.54,jitter:.12})}bindMenuSounds(){document.addEventListener("pointerover",e=>{if(this.screen==="playing"||!this.audio.context||e.pointerType==="touch")return;let t=e.target?.closest("button:not(:disabled)");!t||t.contains(e.relatedTarget)||this.audio.playSfx("ui_hover",{volume:.18,minGapMs:100,jitter:.025})}),document.addEventListener("click",e=>{let t=e.target?.closest("button:not(:disabled)");if(!t||!this.handle||!e.isTrusted&&this.screen!=="paused"&&t.classList.contains("cfg-tab"))return;let i=t.id;if(["btn-start","btn-worlds-play","btn-runners-play","btn-play-again","btn-menu","btn-continue-route"].includes(i))return;this.unlockAudioAndMusic();let n=t.hasAttribute("data-runner")?"ui_character_confirm":t.hasAttribute("data-zone")?"ui_select":i.includes("back")?"ui_back":i.includes("open")?"ui_menu_open":i.includes("close")||i==="btn-resume"?"ui_menu_close":"ui_click";this.audio.playSfx(n,{volume:.38,jitter:.035})},!0),document.addEventListener("input",e=>{e.target?.type==="range"&&this.audio.playSfx("ui_slider_tick",{volume:.21,minGapMs:95})})}raycastWorld(e,t,i,n=0){let r=i,o=null,a=null,c;for(let l of this.world.colliders){if(!l.active||l.kind==="laser"||Math.abs(e.z-l.cz)>l.d*.5+n+Math.abs(t.z)*r||Math.abs(e.x-l.cx)>l.w*.5+n+Math.abs(t.x)*r||Math.abs(e.y-l.cy)>l.h*.5+n+Math.abs(t.y)*r)continue;let h=u0(e,t,r,l.cx,l.cy,l.cz,l.w,l.h,l.d,0,0,n);h&&h.dist<=r&&(r=h.dist,o=h.point,a=h.normal,c=l)}for(let l of this.world.scenicColliders){if(l.shape==="capsule"&&(Math.abs(e.z-(l.az+l.bz)*.5)>Math.abs(l.az-l.bz)*.5+l.radius+n+Math.abs(t.z)*r||Math.abs(e.x-(l.ax+l.bx)*.5)>Math.abs(l.ax-l.bx)*.5+l.radius+n+Math.abs(t.x)*r))continue;let h=MM(e,t,r,l,n);h&&h.dist<=r&&(r=h.dist,o=h.point,a=h.normal,c=void 0)}return!o||!a?null:{dist:r,point:o,normal:a,surface:c}}fireRailgun(e,t,i){let r=Math.round(Oi.railgun.damage*i),o=this.raycastWorld(e,t,145,0),a=o?o.dist:145;o?.surface?.kind==="destructible"&&this.damageDestructible(o.surface,r);for(let u of this.world.switches){if(u.activated)continue;let f=yo(e,t,u.def.x,u.def.y,u.def.z,u.def.radius+.15);f!==null&&f<=a&&this.activateSwitch(u)}for(let u of this.world.enemies){if(!u.alive)continue;let f=u.hull.w*.5+.22,m=Mh(e,t,a,u.x,u.hull.cy-u.hull.h*.22,u.z,u.x,u.hull.cy+u.hull.h*.22,u.z,f)?.dist??null;m!==null&&m<=a&&this.damageEnemy(u,r)}let c=new C(1,0,0).applyEuler(this.camera.rotation).normalize(),l=new C(0,1,0).applyEuler(this.camera.rotation).normalize(),h=e.clone().addScaledVector(t,.98).addScaledVector(c,this.zoomed?.04:.24).addScaledVector(l,this.zoomed?-.06:-.14),d=o?o.point.clone():e.clone().addScaledVector(t,a);this.weapons.spawnRailBeam(h,d,3718648),o&&(this.audio.at("railgun_impact_metal",o.point.x,o.point.y,o.point.z,.69),this.decals.spawn(o.point,o.normal,"rail",void 0,o.surface),this.weapons.spawnStructureImpact(o.point,o.normal,3718648,1.15))}inProjectileStep=!1;updateProjectiles(e){let t=this.weapons.projectiles,i=new C;for(let n=t.length-1;n>=0&&!this.purgeShots;n--){let r=t[n];if(r.life-=e,r.life<=0){r.kind==="grenade"&&(this.detonateExplosive(r.pos,6.2,r.damage,!1),this.stampNearestSurfaceScorch(r.pos)),this.scene.remove(r.mesh),t.splice(n,1);continue}r.gravity&&(r.vel.y-=r.gravity*e);let o=r.pos.clone();r.pos.addScaledVector(r.vel,e),r.mesh.position.copy(r.pos),r.kind==="grenade"?(r.mesh.rotation.x+=e*9.5,r.mesh.rotation.z+=e*6,r.trailTimer=(r.trailTimer??0)-e,r.trailTimer<=0&&(r.trailTimer=.045,this.weapons.spawnMissileTrail(r.pos,16096779))):r.kind==="rocket"?(r.trailTimer=(r.trailTimer??0)-e,r.trailTimer<=0&&(r.trailTimer=.028,this.weapons.spawnMissileTrail(r.pos,15105570))):r.kind==="enemy_bolt"&&(r.mesh.rotation.y+=e*4.4,r.mesh.rotation.x+=e*2.9);let a=i.subVectors(r.pos,o).length();a>1e-6?i.divideScalar(a):i.set(0,0,-1);let c=r.kind==="grenade"?.1:r.kind==="rocket"?.06:.02,l=this.raycastWorld(o,i,a,c),h=l?l.dist:a,d=!1;if(r.kind==="enemy_bolt")this.hitsPlayer(o,i,h)&&(this.damagePlayer(r.damage,o),d=!0);else{let u=null,f=h;for(let m of this.world.switches){if(m.activated)continue;let x=yo(o,i,m.def.x,m.def.y,m.def.z,m.def.radius+.15);x!==null&&x<=f&&(f=x,u=m)}if(u){let m=o.clone().addScaledVector(i,f);this.activateSwitch(u),this.weapons.spawnImpactBurst(m,2293640,1.1),d=!0}if(!d){let m=null,x=h;for(let p of this.world.enemies){if(!p.alive)continue;let g=p.hull.w*.5+.22,b=Mh(o,i,x,p.x,p.hull.cy-p.hull.h*.22,p.z,p.x,p.hull.cy+p.hull.h*.22,p.z,g)?.dist??null;b!==null&&b<=x&&(x=b,m=p)}if(m){let p=o.clone().addScaledVector(i,x);if(r.kind==="rocket")this.detonateExplosive(p,6.8,r.damage,!0),this.stampNearestSurfaceScorch(p);else if(r.kind==="grenade")this.detonateExplosive(p,6.4,r.damage,!1),this.stampNearestSurfaceScorch(p);else{this.damageEnemy(m,r.damage);let g=r.kind==="shotgun_pellet"?16747576:r.kind==="chaingun"?16486972:16769075;this.weapons.spawnImpactBurst(p,g,r.kind==="shotgun_pellet"?.6:.95)}d=!0}}}if(!d&&l){let{point:u,normal:f,surface:m}=l,x=m?.kind==="destructible"?m:void 0;if(r.kind==="rocket")this.detonateExplosive(u,6.8,r.damage,!0,f),this.decals.spawn(u,f,"scorch",void 0,m),d=!0;else if(r.kind==="grenade")if(x||(r.bounces??0)<=0)this.detonateExplosive(u,6.4,r.damage,!1,f),this.decals.spawn(u,f,"scorch",void 0,m),d=!0;else{r.bounces=(r.bounces??1)-1,r.pos.copy(u).addScaledVector(f,.14);let p=r.vel.dot(f);Math.abs(f.y)>.5?(p<0&&r.vel.addScaledVector(f,-(1+.54)*p),r.vel.x*=.78,r.vel.z*=.78):p<0&&r.vel.addScaledVector(f,-(1+.56)*p),r.mesh.position.copy(r.pos),this.weapons.spawnSurfaceSparks(u,f,16096779,5,7),this.audio.at("grenade_bounce",u.x,u.y,u.z,.74,{jitter:.08})}else if(r.kind==="blaster"||r.kind==="shotgun_pellet"||r.kind==="chaingun"){x&&this.damageDestructible(x,r.damage);let p=r.kind==="blaster"?"blaster_impact_metal":r.kind==="shotgun_pellet"?"bullet_impact_metal":"bullet_ricochet";this.audio.at(p,u.x,u.y,u.z,.46,{minGapMs:110,jitter:.1});let g=r.kind==="shotgun_pellet"?16747576:r.kind==="chaingun"?16486972:16769075;this.weapons.spawnStructureImpact(u,f,g,r.kind==="shotgun_pellet"?.6:.92),this.decals.spawn(u,f,"bullet",r.kind==="shotgun_pellet"?.34:.5,m),d=!0}else this.weapons.spawnStructureImpact(u,f,16729139,.7),this.decals.spawn(u,f,"bullet",.38,m),d=!0}d&&(this.scene.remove(r.mesh),t.splice(n,1))}}stampNearestSurfaceScorch(e){let t=2.8,i,n=null;for(let r of this.world.colliders){if(!r.active||r.kind==="laser")continue;let o=Vd(e,r.cx,r.cy,r.cz,r.w,r.h,r.d,0,0);o.dist<t&&(t=o.dist,n=o,i=r)}for(let r of this.world.scenicColliders){let o=r.shape==="capsule"?SM(e,r.ax,r.ay,r.az,r.bx,r.by,r.bz,r.radius):Vd(e,r.cx,r.cy,r.cz,r.w,r.h,r.d,r.rotY??0,r.rotZ??0);o.dist<t&&(t=o.dist,n=o,i=void 0)}n&&(this.decals.spawn(n.point,n.normal,"scorch",void 0,i),this.weapons.spawnSmokePuffs(n.point,n.normal,4,1.15,12893880,.56))}detonateExplosive(e,t,i,n,r){let o=n?16739106:16096779;this.weapons.spawnExplosion(e,n?4.2:3.9,o,r),this.audio.at(n?"rocket_explosion":"grenade_explosion",e.x,e.y,e.z,.93,{jitter:.04}),this.audio.duck(.2,.73);let a=ti[this.runnerId],c=r?e.clone().addScaledVector(r,.035):e,l=new C,h=(m,x,p,g)=>{l.set(m,x,p).sub(c);let b=l.length();if(b<.08)return!0;let E=this.raycastWorld(c,l.multiplyScalar(1/b),b-.02);return!E||!!g&&E.surface===g},u=new C(this.motion.x,this.motion.y+(this.motion.sliding?.5:.9),this.motion.z).sub(e),f=u.length();if(f<t&&h(this.motion.x,this.motion.y+(this.motion.sliding?.5:.9),this.motion.z)){let m=1-f/t;if(a.canRocketJump){let x=f>.05?u.normalize():new C(0,1,0),p=Math.sqrt(a.gravity/24),b=(n?19.2:13.5)*(.48+.52*m);this.motion.vx+=x.x*b*1.12,this.motion.vz+=x.z*b*1.12,this.motion.vy=Math.max(this.motion.vy+Math.max(.6,x.y)*b*p,(n?15.6:11.5)*p*(.55+.45*m)),this.motion.detach(),this.speedBurst=Math.max(this.speedBurst,.88);let y=Math.round((n?14:11)*m*a.rocketSelfDamageMult);if(y>0)if(this.runnerId==="crisnow"){if(this.hp-=y,this.ui.showAbilityNotice(`DAÑO PROPIO · −${y}`,"◎","#ff453a",1.5),this.hp<=0){this.respawnAtCheckpoint(!0);return}this.hp/Math.max(1,this.maxHp)<=.35&&this.radio.playCriticalDamageAlert()}else this.hp-y>8&&(this.hp-=y,this.hp/Math.max(1,this.maxHp)<=.35&&this.radio.playCriticalDamageAlert());this.runnerId==="nocode"?this.ui.showAbilityNotice("SALTO CON COHETE · SIN DAÑO","✦","#c084fc",1.4):this.runnerId==="wuschelkopf"&&this.ui.showAbilityNotice("BLINDAJE · −82% DE DAÑO PROPIO","🛡","#fb923c",1.4)}else{let x=Math.round(12*m*a.rocketSelfDamageMult);x>0&&this.hp-x>10&&(this.hp-=x),n&&this.ui.showAbilityNotice("OSPEN · USA EL SALTO DESLIZADO","⚡","#22d3ee",1.35)}this.ui.flashScreen("rgba(255, 120, 34, 0.20)",.16),this.settings.reducedMotion||navigator.vibrate?.(20)}for(let m of this.world.enemies){if(!m.alive)continue;let x=Math.hypot(m.x-e.x,m.y+1-e.y,m.z-e.z);x<t&&h(m.x,m.hull.cy,m.z)&&this.damageEnemy(m,Math.round(i*(1-x/t*.42)))}for(let m of this.world.switches){if(m.activated)continue;let{x,y:p,z:g}=m.def;Math.hypot(x-e.x,p-e.y,g-e.z)<t&&h(x,p,g)&&this.activateSwitch(m)}for(let m of this.world.colliders){if(!m.active||m.kind!=="destructible")continue;let x=Vd(e,m.cx,m.cy,m.cz,m.w,m.h,m.d,0,0),p=x.point;x.dist<t&&h(p.x,p.y,p.z,m)&&this.damageDestructible(m,i)}}damageDestructible(e,t){if(!e.active)return;e.hp=Math.max(0,e.hp-t);let i=this.runnerId==="crisnow";if(this.ui.triggerHitmarker(i),this.audio.playSfx(i?"crit_hit":"hit",{volume:i?.65:.6}),i&&(this.ui.pulseAbilityPlate(.55),this.critNoticeCooldown<=0&&(this.ui.showAbilityNotice("PRECISIÓN · +45% DE DAÑO","◎","#38bdf8",1.15),this.critNoticeCooldown=5.2)),e.hp<=0){e.active=!1,e.mesh.visible=!1,this.fragments?.burst(e,this.camera.position.z,this.settings.reducedMotion);let n=new C(e.cx,e.cy,e.cz);this.weapons.spawnExplosion(n,this.settings.reducedMotion?1.6:3.5,16746547),this.settings.reducedMotion||(this.weapons.spawnParticles(n,16756039,16,12,23),this.weapons.spawnSmokePuffs(n,new C(0,1,0),5,1.97,11701363,.36)),this.audio.at("collapse",e.cx,e.cy,e.cz,.9),this.ui.showBanner("¡MURO DESTRUIDO!",1.6)}}activateSwitch(e,t=!1){if(e.activated)return;e.activated=!0;let i=e.mesh.material;i.color.setHex(8978363),i.emissive.setHex(1096065),this.ui.triggerHitmarker(),this.audio.playSfx("relay",{volume:.65,rate:t?1.25:1});let n=e.def.triggerId.startsWith("spire_gate_"),r=n&&this.world.switches.some(o=>o.def.triggerId.startsWith("spire_gate_")&&!o.activated);if(t?(this.ui.showAbilityNotice(`¡FORTUNA! ${(e.def.label??"OBJETIVO").toUpperCase()} DESBLOQUEADO`,"✦","#c084fc",2),this.ui.flashScreen("rgba(192, 132, 252, 0.24)",.22)):this.ui.showBanner(n?r?"CIERRE 1 / 2":"CIERRE 2 / 2 · PASO LIBRE":(e.def.label??"INTERRUPTOR").toUpperCase()+" · ACTIVO",1.55),!r)for(let o of this.world.colliders)(n?!o.triggerId?.startsWith("spire_gate_"):o.triggerId!==e.def.triggerId)||(o.kind==="bridge"?(o.active=!0,o.mesh.visible=!0):o.kind==="laser"&&(o.active=!1,o.disabledBySwitch=!0,o.mesh.visible=!1))}damageEnemy(e,t){e.hp-=t,e.hurtFlash=.14,this.combatHeat=Math.min(1,this.combatHeat+.35);let i=this.runnerId==="crisnow";if(this.ui.triggerHitmarker(i),this.audio.playSfx(i?"crit_hit":"hit",{volume:i?.74:.7,minGapMs:45}),i&&(this.ui.pulseAbilityPlate(.6),this.critNoticeCooldown<=0&&(this.ui.showAbilityNotice("PRECISIÓN · +45% DE DAÑO","◎","#38bdf8",1.15),this.critNoticeCooldown=5.2)),e.hpBarGroup&&e.hpBarFill){let n=Math.max(0,Math.min(1,e.hp/Math.max(1,e.maxHp)));e.hpBarGroup.visible=e.hp>0&&n<.999,e.hpBarFill.scale.x=Math.max(.01,n),e.hpBarFill.position.x=-.685*(1-n)}if(e.hp<=0){e.alive=!1,e.hull.active=!1,e.root.visible=!1,e.shadow.visible=!1,e.telegraph&&(e.telegraph.visible=!1),e.hpBarGroup&&(e.hpBarGroup.visible=!1),this.kills++,this.combatHeat=Math.min(1,this.combatHeat+.55),this.weapons.spawnExplosion(new C(e.x,e.y+1,e.z),3,16729139),this.audio.at("explosion",e.x,e.y,e.z,.72);let n=ti[this.runnerId];n.luckChance>0&&this.fortuneCooldown<=0&&Math.random()<n.luckChance*1.4&&this.tryTriggerNoCodeFortune("kill")}}damagePlayer(e,t){if(!(this.hurtInvuln>0)&&!this.tryTriggerNoCodeFortune("hurt"))if(this.hp-=e,t&&this.ui.showAttackDirection(Math.atan2(t.x-this.motion.x,this.motion.z-t.z)+this.yaw),this.hurtInvuln=.42,this.combatHeat=Math.min(1,this.combatHeat+.5),this.audio.playSfx("hurt",{volume:.34}),this.hp>this.maxHp*.35?this.expression("hurt",.58):this.hp>0&&this.expression("critical",.5,4),this.ui.flashScreen("rgba(255, 36, 20, 0.24)",.2),this.settings.reducedMotion||navigator.vibrate?.(25),this.hp<=0)this.respawnAtCheckpoint(!0);else{let i=this.hp/Math.max(1,this.maxHp);(i<=.35||e>=this.maxHp*.25&&i<=.5)&&this.radio.playCriticalDamageAlert()}}checkPickups(){for(let e of this.world.pickups){if(!e.active||e.collected)continue;let t=this.motion.x-e.def.x,i=this.motion.y+.8-(e.def.y+.72),n=this.motion.z-e.def.z;if(t*t+i*i+n*n<1.65*1.65)if(e.def.kind==="health"){if(this.hp>=this.maxHp)continue;let r=45;this.hp=Math.min(this.maxHp,this.hp+r),e.collected=!0,e.root.visible=!1,this.audio.playSfx("pickup",{volume:.72,rate:1.05}),this.ui.flashScreen("rgba(34, 229, 168, 0.18)",.16);let o=e.def.fortuneOnly?"¡FORTUNA! ":"";this.ui.showAbilityNotice(`${o}+${r} SALUD`,"✚","#22e5a8",1.5)}else{this.weapons.refillAmmo(.65),e.collected=!0,e.root.visible=!1,this.audio.playSfx("pickup",{volume:.72,rate:.92}),this.ui.flashScreen("rgba(251, 191, 36, 0.18)",.16);let r=e.def.fortuneOnly?"¡FORTUNA! ":"";this.ui.showAbilityNotice(`${r}+MUNICIÓN RECARGADA`,"▣","#fbbf24",1.5)}}}enemyFrom=new C;enemyAim=new C;enemyDir=new C;enemyEnd=new C;hitsPlayer(e,t,i){let{x:n,y:r,z:o,sliding:a}=this.motion;return Mh(e,t,i,n,r+.37,o,n,r+(a?.61:1.39),o,.39,.09)}updateEnemies(e){let t=this.motion;for(let i of this.world.enemies){if(!i.alive||Math.abs(t.z-i.z)>68)continue;let{def:n,root:r,hull:o}=i,a=n.type==="enforcer",c=n.type==="beast_stalker",l=n.type==="beast_heavy",h=n.type.startsWith("beast");i.phase+=e,i.hurtFlash=Math.max(0,i.hurtFlash-e),r.scale.setScalar(1+i.hurtFlash*.25),i.hpBarGroup?.visible&&i.hpBarGroup.lookAt(this.camera.position),a&&(i.x=n.x+Math.sin(i.phase*1.55)*n.patrolRadius,i.y=n.y+Math.sin(i.phase*2.9)*.56,r.position.set(i.x,i.y,i.z),r.rotation.z=.11*Math.cos(i.phase*1.55),i.shadow.visible=!1);let d=this.enemyFrom.set(i.x,i.y+(l?1.4:1.14),i.z),u=this.enemyAim.set(t.x,t.y+(t.sliding?.51:.98),t.z),f=this.enemyDir.subVectors(u,d),m=Math.max(.001,f.length());f.divideScalar(m);let x=m<(h?c?21:17:a?34:39),p=Math.atan2(f.x,f.z)+Math.PI,b=x&&!this.raycastWorld(d,f,m-.1)&&this.hurtInvuln<.84;if(i.fireTimer=Math.max(0,i.fireTimer-e),h){let E=l?2.38:1.86,y=0,v=n.x-i.x,S=n.z+Math.sin(i.phase*1.38)*n.patrolRadius-i.z,R=2.1*e;if(b){if(i.alerted||this.audio.at("beast",i.x,i.y,i.z,.63,{minGapMs:1300,rate:l?.8:c?1.26:1}),r.rotation.y=p,c){i.lungeTimer-=e,i.lungeTimer<=0&&m>3&&m<10&&(i.lungeTimer=1.56);let N=Math.max(0,i.lungeTimer-1.08)/.48;y=Math.sin(N*Math.PI)*1.12}R=e*(c?7.7:l?3.55:4.96)*(y>.1?1.48:1),v=t.x-i.x,S=t.z-i.z,m<E+.2&&(R=0,i.fireTimer<=0&&(i.fireTimer=l?1.48:1.14,i.chargeTimer=l?.46:.3,this.audio.at("beast",i.x,i.y,i.z,.69,{rate:l?.79:1.23,minGapMs:350}))),i.chargeTimer>0&&(i.chargeTimer-=e,i.chargeTimer<=0&&m<E+.4&&this.damagePlayer(l?30:18,d))}else i.chargeTimer=0,Math.abs(S)>.03&&(r.rotation.y=S<0?0:Math.PI);i.alerted=b;let _=Math.max(.001,Math.hypot(v,S));R=Math.min(R,_);let w=qt.clamp(i.x+v/_*R,n.x-4.25,n.x+4.25),A=qt.clamp(i.z+S/_*R,n.z-6.7,n.z+6.7),I=(N,P)=>Nd(N,i.y,P,o.h,o.w/2,this.world.colliders)&&(Math.abs(t.y-i.y)>2.2||Math.hypot(N-t.x,P-t.z)>o.w/2+.56);I(w,i.z)&&(i.x=w),I(i.x,A)&&(i.z=A),Nd(i.x,i.y,i.z,o.h,o.w/2,this.world.colliders)||(i.x=n.x,i.z=n.z);let D=Math.sin(i.phase*(c?14:9));r.rotation.x=i.chargeTimer>0?-.19:D*(R>.002?.057:.018),r.rotation.z=D*.042,r.position.set(i.x,i.y+y+Math.abs(D)*.046,i.z),i.shadow.position.set(i.x,i.y+.022,i.z)}else if(x&&(i.head?i.head.rotation.y=p:r.rotation.y=p),n.type==="turret_laser"){if(!b&&i.chargeTimer>.26&&(i.chargeTimer=0),i.chargeTimer<=0&&b&&i.fireTimer<=0&&(i.chargeTimer=.86,i.aim.copy(u),this.audio.at("laser_lock",i.x,i.y,i.z,.88)),i.chargeTimer>0){i.chargeTimer>.28&&i.aim.copy(u),i.chargeTimer-=e,f.subVectors(i.aim,d).normalize();let E=Math.max(.1,d.distanceTo(i.aim)),y=this.raycastWorld(d,f,i.chargeTimer>0?E:54),v=this.enemyEnd.copy(d).addScaledVector(f,y?.dist??(i.chargeTimer>0?E:54));if(i.telegraph){let S=i.telegraph;S.visible=!0;let R=d.distanceTo(v);S.position.copy(d).lerp(v,.5),S.scale.set(.54,.54,R),S.lookAt(v),S.rotateZ(this.elapsed*1.5);let _=S.material.uniforms;_.uBeamLen.value=R,_.uTime.value=this.elapsed,_.uOpacity.value=i.chargeTimer<.28?.97:.4}if(i.chargeTimer<=0){let S=this.hitsPlayer(d,f,y?.dist??54);S&&v.copy(S.point),this.weapons.spawnEnemyLaserBeam(d,v),this.audio.at("laser_burst",i.x,i.y,i.z,.89),S&&this.damagePlayer(23,d),i.fireTimer=2.06}}i.telegraph&&i.chargeTimer<=0&&(i.telegraph.visible=!1)}else if(b&&i.fireTimer<=0){let E=n.type==="turret_rapid";this.weapons.spawnEnemyBolt(d,f,E?31:a?27:25,E?16759586:16720452,E?11:15),this.audio.at("bolt",i.x,i.y,i.z,.72,{rate:E?1.15:a?.86:1,jitter:.075}),E?(i.burstLeft=(i.burstLeft+1)%3,i.fireTimer=i.burstLeft?.16:1.54):i.fireTimer=a?1.46:1.62}else b||(i.fireTimer=Math.max(i.fireTimer,.38));o.cx=i.x,o.cz=i.z,o.cy=r.position.y+o.h*.5}}checkPortalsAndHazards(){let{x:e,y:t,z:i}=this.motion,n=Nt[this.checkpoint].y;if(t<-5.2||t<n-10.5){this.respawnAtCheckpoint(!0);return}let r=Math.min(this.race.finish,this.checkpoint+1),o=Nt[r],a=Math.abs(e-o.x),c=t-o.y,l=i-o.z,h=r===this.race.finish,d=l<=.55&&c>=-.45&&c<4.1&&(h?l>=-1.05&&a<1.98:a<3.3),u=l<=-.1&&t>=o.y-.3&&(a<7.6||l<-6);if(!d&&(h||!u))return;let f=this.currentZone;this.checkpoint=r;let m=this.race.mark(r,this.elapsed);if(h){this.setZoom(!1),this.victory=!0,this.screen="gameover",this.radio.resetCooldowns(),this.audio.reset(),this.audio.listen(0,0,0,0,0,this.currentZone,!1),this.firingHeld=this.dragLooking=!1,this.keys.clear(),this.motion.clearInput(),document.pointerLockElement===this.canvas&&document.exitPointerLock?.(),this.disableTouchControls(),this.music.setIntensity(.45,.2),this.audio.playSfx("victory",{volume:.83}),this.radio.playPortalAlert(!0);let p=this.race.complete(this.elapsed,this.kills,this.deaths);this.refreshSelection(),this.ui.showVictory(p),this.syncHandleState();return}this.currentZone=o.targetZone,this.hp=this.maxHp,this.weapons.refillAmmo(.5);let x=f!==this.currentZone;x&&this.music.setTrack(this.currentZone),this.audio.playSfx("portal",{volume:.72}),this.radio.playPortalAlert(x),this.ui.flashScreen("rgba(34,211,238,0.18)",.2),this.ui.setZone(this.currentZone,this.checkpoint,this.race.finish,x),x||this.ui.showBanner("Punto de control  ·  "+r,1.36),this.ui.setSplit(m),this.ui.setHint(o.hint)}render(){if(!this.contextLost){if(this.world&&(this.world.skyDome.position.copy(this.camera.position),this.world.batches.cull(this.camera.position.z)),!this.composerFailed)try{this.composer.render();return}catch(e){this.composerFailed=!0,console.warn("EffectComposer falló, usando renderizado directo:",e)}this.renderer.render(this.scene,this.camera)}}};function Wd(s,e,t,i,n){let r=s,o=e,a=t;if(i!==0){let c=Math.cos(i),l=Math.sin(i),h=r*c-a*l,d=r*l+a*c;r=h,a=d}if(n!==0){let c=Math.cos(n),l=Math.sin(n),h=r*c+o*l,d=-r*l+o*c;r=h,o=d}return[r,o,a]}function vo(s,e,t,i,n){let r=s,o=e,a=t;if(n!==0){let c=Math.cos(n),l=Math.sin(n),h=r*c-o*l,d=r*l+o*c;r=h,o=d}if(i!==0){let c=Math.cos(i),l=Math.sin(i),h=r*c+a*l,d=-r*l+a*c;r=h,a=d}return[r,o,a]}function h0(s,e,t,i,n,r){let o=Math.abs(Math.abs(s)-i),a=Math.abs(Math.abs(e)-n),c=Math.abs(Math.abs(t)-r),l=Math.max(-i,Math.min(i,s)),h=Math.max(-n,Math.min(n,e)),d=Math.max(-r,Math.min(r,t));if(a<=o&&a<=c){let f=e>=0?1:-1;return{px:l,py:f*n,pz:d,nx:0,ny:f,nz:0}}if(o<=c){let f=s>=0?1:-1;return{px:f*i,py:h,pz:d,nx:f,ny:0,nz:0}}let u=t>=0?1:-1;return{px:l,py:h,pz:u*r,nx:0,ny:0,nz:u}}function u0(s,e,t,i,n,r,o,a,c,l=0,h=0,d=0){let[u,f,m]=Wd(s.x-i,s.y-n,s.z-r,l,h),[x,p,g]=Wd(e.x,e.y,e.z,l,h),b=o/2+d,E=a/2+d,y=c/2+d,v=-1/0,S=1/0,R=0,_=1;if(Math.abs(x)<1e-7){if(u<-b||u>b)return null}else{let ie=(-b-u)/x,me=(b-u)/x,Se=-1;if(ie>me&&([ie,me]=[me,ie],Se=1),ie>v&&(v=ie,R=0,_=Se),S=Math.min(S,me),v>S)return null}if(Math.abs(p)<1e-7){if(f<-E||f>E)return null}else{let ie=(-E-f)/p,me=(E-f)/p,Se=-1;if(ie>me&&([ie,me]=[me,ie],Se=1),ie>v&&(v=ie,R=1,_=Se),S=Math.min(S,me),v>S)return null}if(Math.abs(g)<1e-7){if(m<-y||m>y)return null}else{let ie=(-y-m)/g,me=(y-m)/g,Se=-1;if(ie>me&&([ie,me]=[me,ie],Se=1),ie>v&&(v=ie,R=2,_=Se),S=Math.min(S,me),v>S)return null}if(S<0||v>t)return null;if(v<0){let ie=h0(u,f,m,o/2,a/2,c/2),[me,Se,Y]=vo(ie.px,ie.py,ie.pz,l,h),[K,ce,Ae]=vo(ie.nx,ie.ny,ie.nz,l,h);return{dist:0,point:new C(i+me,n+Se,r+Y),normal:new C(K,ce,Ae).normalize()}}let w=Math.max(-o/2,Math.min(o/2,u+x*v)),A=Math.max(-a/2,Math.min(a/2,f+p*v)),I=Math.max(-c/2,Math.min(c/2,m+g*v)),D=R===0?_*(o/2):w,N=R===1?_*(a/2):A,P=R===2?_*(c/2):I,H=R===0?_:0,X=R===1?_:0,q=R===2?_:0,[$,k,O]=vo(D,N,P,l,h),[J,_e,pe]=vo(H,X,q,l,h);return{dist:v,point:new C(i+$,n+k,r+O),normal:new C(J,_e,pe).normalize()}}function Mh(s,e,t,i,n,r,o,a,c,l,h=0){let d=l+h,u=d*d,f=o-i,m=a-n,x=c-r,p=f*f+m*m+x*x,g=s.x-i,b=s.y-n,E=s.z-r;if(p<1e-8){let ce=yo(s,e,i,n,r,d);if(ce===null||ce>t)return null;let Ae=s.clone().addScaledVector(e,ce),xe=new C(Ae.x-i,Ae.y-n,Ae.z-r);return xe.lengthSq()<1e-8?xe.set(0,1,0):xe.normalize(),{dist:ce,point:new C(i+xe.x*l,n+xe.y*l,r+xe.z*l),normal:xe}}let y=Math.max(0,Math.min(1,(g*f+b*m+E*x)/p)),v=i+f*y,S=n+m*y,R=r+x*y,_=s.x-v,w=s.y-S,A=s.z-R,I=_*_+w*w+A*A;if(I<=u){let ce=I>1e-8?new C(_,w,A).normalize():new C(0,1,0);return{dist:0,point:new C(v+ce.x*l,S+ce.y*l,R+ce.z*l),normal:ce}}let D=f*e.x+m*e.y+x*e.z,N=f*g+m*b+x*E,P=e.x*g+e.y*b+e.z*E,H=g*g+b*b+E*E,X=p-D*D,q=p*P-N*D,$=p*H-N*N-u*p,k=q*q-X*$;if(k<0)return null;let O=-1;if(X>1e-8){let ce=(-q-Math.sqrt(k))/X,Ae=N+ce*D;if(Ae>=0&&Ae<=p)O=ce;else{let xe=Ae<0?i:o,qe=Ae<0?n:a,It=Ae<0?r:c,Ge=yo(s,e,xe,qe,It,d);Ge!==null&&(O=Ge)}}else{let ce=yo(s,e,i,n,r,d),Ae=yo(s,e,o,a,c,d);ce!==null&&Ae!==null?O=Math.min(ce,Ae):ce!==null?O=ce:Ae!==null&&(O=Ae)}if(O<0||O>t)return null;let J=s.x+e.x*O,_e=s.y+e.y*O,pe=s.z+e.z*O,ie=Math.max(0,Math.min(1,((J-i)*f+(_e-n)*m+(pe-r)*x)/p)),me=i+f*ie,Se=n+m*ie,Y=r+x*ie,K=new C(J-me,_e-Se,pe-Y);return K.lengthSq()<1e-8?K.set(0,1,0):K.normalize(),{dist:O,point:new C(me+K.x*l,Se+K.y*l,Y+K.z*l),normal:K}}function MM(s,e,t,i,n=0){return i.shape==="capsule"?Mh(s,e,t,i.ax,i.ay,i.az,i.bx,i.by,i.bz,i.radius,n):u0(s,e,t,i.cx,i.cy,i.cz,i.w,i.h,i.d,i.rotY??0,i.rotZ??0,n)}function yo(s,e,t,i,n,r){let o=s.x-t,a=s.y-i,c=s.z-n,l=o*o+a*a+c*c-r*r;if(l<=0)return 0;let h=o*e.x+a*e.y+c*e.z,d=h*h-l;if(d<0)return null;let u=-h-Math.sqrt(d);return u>=0?u:null}function Vd(s,e,t,i,n,r,o,a=0,c=0){let[l,h,d]=Wd(s.x-e,s.y-t,s.z-i,a,c),u=n/2,f=r/2,m=o/2,x=Math.max(0,Math.abs(l)-u),p=Math.max(0,Math.abs(h)-f),g=Math.max(0,Math.abs(d)-m),b=Math.hypot(x,p,g),E=h0(l,h,d,u,f,m),[y,v,S]=vo(E.px,E.py,E.pz,a,c),[R,_,w]=vo(E.nx,E.ny,E.nz,a,c);return{dist:b,point:new C(e+y,t+v,i+S),normal:new C(R,_,w).normalize()}}function SM(s,e,t,i,n,r,o,a){let c=n-e,l=r-t,h=o-i,d=c*c+l*l+h*h,u=d>1e-8?Math.max(0,Math.min(1,((s.x-e)*c+(s.y-t)*l+(s.z-i)*h)/d)):0,f=e+c*u,m=t+l*u,x=i+h*u,p=s.x-f,g=s.y-m,b=s.z-x,E=Math.hypot(p,g,b),y=E>1e-6?new C(p/E,g/E,b/E):new C(0,1,0);return{dist:Math.max(0,E-a),point:new C(f+y.x*a,m+y.y*a,x+y.z*a),normal:y}}async function EM(){let s=document.getElementById("game-canvas");if(!s)throw new Error("Missing #game-canvas");try{await document.fonts.ready}catch{}await new Sh(s).init()}EM().catch(s=>{console.error("Error al iniciar RustFall:",s);let e=document.querySelector("#menu-view-home .industrial-hub");if(!e)return;document.querySelectorAll(".overlay").forEach(r=>r.classList.toggle("visible",r.id==="title-overlay"));let t=document.getElementById("title-overlay");t.inert=!1,t.dataset.view="home",e.setAttribute("role","alert");let i=document.createElement("button");i.className="hub-btn-primary",i.textContent="REINTENTAR",i.onclick=()=>location.reload();let n=document.createElement("p");n.textContent=String(s).toLowerCase().includes("webgl")?"No se pudo iniciar el motor 3D. Comprueba que WebGL 2 y la aceleración gráfica están disponibles.":"La carga de RustFall se interrumpió. Comprueba los archivos del juego y vuelve a intentarlo.",e.replaceChildren(n,i)});

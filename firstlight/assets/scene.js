(()=>{var Gh=0,Kl=1,Wh=2;var hr=1,Xh=2,ys=3,He=0,Ae=1,je=2,dn=0,Ms=1,jl=2,Ql=3,tc=4,rn=5;var Wi=100,qh=101,Yh=102,Zh=103,$h=104,Jh=200,Qe=201,Kh=202,jh=203,ec=204,an=205,Qh=206,tu=207,eu=208,nu=209,iu=210,su=211,ru=212,au=213,ou=214,ca=0,ha=1,ua=2,ps=3,fa=4,da=5,pa=6,ma=7,nc=0,lu=1,cu=2,Ln=0,ic=1,sc=2,rc=3,ac=4,oc=5,lc=6,cc=7;var hc=300,Si=301,Xi=302,Ya=303,Za=304,ur=306,ga=1e3,Gn=1001,va=1002,Fe=1003,hu=1004;var fr=1005;var ke=1006,$a=1007;var Ei=1008;var _n=1009,uc=1010,fc=1011,bs=1012,Ja=1013,Un=1014,Nn=1015,Dn=1016,Ka=1017,ja=1018,ws=1020,dc=35902,pc=35899,mc=1021,gc=1022,wn=1023,Wn=1026,Ti=1027,vc=1028,Qa=1029,Ai=1030,to=1031;var eo=1033,dr=33776,pr=33777,mr=33778,gr=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,ho=37489,vr=37490,uo=37491,fo=37808,po=37809,mo=37810,go=37811,vo=37812,xo=37813,_o=37814,yo=37815,Mo=37816,bo=37817,wo=37818,So=37819,Eo=37820,To=37821,Ao=36492,Ro=36494,Co=36495,Po=36283,Io=36284,xr=36285,Lo=36286;var Xs=2300,xa=2301,aa=2302,Wl=2303,Xl=2400,ql=2401,Yl=2402;var uu=3200;var xc=0,fu=1,li="",vn="srgb",Gi="srgb-linear",qs="linear",xe="srgb";var oa=7680;var du=519,pu=512,mu=513,gu=514,Uo=515,vu=516,xu=517,No=518,_u=519,yu=35044,Ri=35048;var _c="300 es",In=2e3,Ys=2001;function ed(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function nd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Mu(){let s=Zs("canvas");return s.style.display="block",s}var gh={},ms=null;function yc(...s){let t="THREE."+s.shift();ms?ms("log",t,...s):console.log(t,...s)}function bu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Vt(...s){s=bu(s);let t="THREE."+s.shift();if(ms)ms("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function qt(...s){s=bu(s);let t="THREE."+s.shift();if(ms)ms("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Vi(...s){let t=s.join(" ");t in gh||(gh[t]=!0,Vt(...s))}function wu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Su={[ca]:ha,[ua]:pa,[fa]:ma,[ps]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:ps},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,_a=180/Math.PI;function _r(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function id(s,t){return(s%t+t)%t}function xl(s,t,e){return(1-e)*s+e*t}function ks(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function un(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var Tc=class Tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tc.prototype.isVector2=!0;var Ft=Tc,Je=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*v;m<0&&(h=-h,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),w=Math.sin(_);g=Math.sin(g*_)/w,o=Math.sin(o*_)/w,l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o}else{l=l*g+h*o,c=c*g+f*o,u=u*g+p*o,d=d*g+v*o;let _=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=_,c*=_,u*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-o*f,t[e+2]=c*p+u*f+o*h-l*d,t[e+3]=u*p-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+i*c-r*l,this._y=i*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-i*o,this._w=a*u-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ac=class Ac{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=i+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _l.copy(this).projectOnVector(t),this.sub(_l)}reflect(t){return this.sub(_l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ac.prototype.isVector3=!0;var L=Ac,_l=new L,vh=new Je,Rc=class Rc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],v=i[0],m=i[3],g=i[6],_=i[1],w=i[4],M=i[7],S=i[2],y=i[5],A=i[8];return r[0]=a*v+o*_+l*S,r[3]=a*m+o*w+l*y,r[6]=a*g+o*M+l*A,r[1]=c*v+u*_+d*S,r[4]=c*m+u*w+d*y,r[7]=c*g+u*M+d*A,r[2]=h*v+f*_+p*S,r[5]=h*m+f*w+p*y,r[8]=h*g+f*M+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=d*v,t[1]=(i*c-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=h*v,t[4]=(u*e-i*l)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yl.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yl.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rc.prototype.isMatrix3=!0;var $t=Rc,yl=new $t,xh=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sd(){let s={enabled:!0,workingColorSpace:Gi,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xe&&(i.r=si(i.r),i.g=si(i.g),i.b=si(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xe&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?qs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Vi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Vi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Gi]:{primaries:t,whitePoint:n,transfer:qs,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:t,whitePoint:n,transfer:xe,toXYZ:xh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),s}var ce=sd();function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ts,ya=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ts===void 0&&(ts=Zs("canvas")),ts.width=t.width,ts.height=t.height;let i=ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rd=0,gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ml(i[a].image)):r.push(Ml(i[a]))}else r=Ml(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ya.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var ad=0,bl=new L,cn=class s extends Xn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Gn,i=Gn,r=ke,a=Ei,o=wn,l=_n,c=s.DEFAULT_ANISOTROPY,u=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=_r(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ga:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ga:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=hc;cn.DEFAULT_ANISOTROPY=1;var Cc=class Cc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,M=(f+1)/2,S=(g+1)/2,y=(u+h)/4,A=(d+v)/4,x=(p+m)/4;return w>M&&w>S?w<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(w),i=y/n,r=A/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=y/i,r=x/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=x/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(d-v)/_,this.z=(h-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cc.prototype.isVector4=!0;var pe=Cc,Ma=class extends Xn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},r=new cn(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new gs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$s=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends cn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qa=class qa{constructor(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,m)}set(t,e,n,i,r,a,o,l,c,u,d,h,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-v*c,e[9]=-o*l,e[2]=v-h*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h+v*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-p,e[6]=v+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,v=c*d;e[0]=h-v*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*u,e[9]=v-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,p=o*u,v=o*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+v,e[1]=l*d,e[5]=v*c+h,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=v-h*d,e[8]=p*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-v*d}else if(t.order==="XZY"){let h=a*l,f=a*c,p=o*l,v=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+v,e[5]=a*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*u,e[10]=v*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(od,t,ld)}lookAt(t,e,n){let i=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fi.crossVectors(n,mn),fi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fi.crossVectors(n,mn)),fi.normalize(),Nr.crossVectors(mn,fi),i[0]=fi.x,i[4]=Nr.x,i[8]=mn.x,i[1]=fi.y,i[5]=Nr.y,i[9]=mn.y,i[2]=fi.z,i[6]=Nr.z,i[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],w=n[7],M=n[11],S=n[15],y=i[0],A=i[4],x=i[8],T=i[12],C=i[1],P=i[5],U=i[9],G=i[13],N=i[2],k=i[6],I=i[10],O=i[14],J=i[3],X=i[7],j=i[11],nt=i[15];return r[0]=a*y+o*C+l*N+c*J,r[4]=a*A+o*P+l*k+c*X,r[8]=a*x+o*U+l*I+c*j,r[12]=a*T+o*G+l*O+c*nt,r[1]=u*y+d*C+h*N+f*J,r[5]=u*A+d*P+h*k+f*X,r[9]=u*x+d*U+h*I+f*j,r[13]=u*T+d*G+h*O+f*nt,r[2]=p*y+v*C+m*N+g*J,r[6]=p*A+v*P+m*k+g*X,r[10]=p*x+v*U+m*I+g*j,r[14]=p*T+v*G+m*O+g*nt,r[3]=_*y+w*C+M*N+S*J,r[7]=_*A+w*P+M*k+S*X,r[11]=_*x+w*U+M*I+S*j,r[15]=_*T+w*G+M*O+S*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*f-c*h,w=o*f-c*d,M=o*h-l*d,S=a*f-c*u,y=a*h-l*u,A=a*d-o*u;return e*(v*_-m*w+g*M)-n*(p*_-m*S+g*y)+i*(p*w-v*S+g*A)-r*(p*M-v*y+m*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-n*a,w=e*l-i*a,M=e*c-r*a,S=n*l-i*o,y=n*c-r*o,A=i*c-r*l,x=u*v-d*p,T=u*m-h*p,C=u*g-f*p,P=d*m-h*v,U=d*g-f*v,G=h*g-f*m,N=_*G-w*U+M*P+S*C-y*T+A*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return t[0]=(o*G-l*U+c*P)*k,t[1]=(i*U-n*G-r*P)*k,t[2]=(v*A-m*y+g*S)*k,t[3]=(h*y-d*A-f*S)*k,t[4]=(l*C-a*G-c*T)*k,t[5]=(e*G-i*C+r*T)*k,t[6]=(m*M-p*A-g*w)*k,t[7]=(u*A-h*M+f*w)*k,t[8]=(a*U-o*C+c*x)*k,t[9]=(n*C-e*U-r*x)*k,t[10]=(p*y-v*M+g*_)*k,t[11]=(d*M-u*y-f*_)*k,t[12]=(o*T-a*P-l*x)*k,t[13]=(e*P-n*T+i*x)*k,t[14]=(v*w-p*S-m*_)*k,t[15]=(u*S-d*w+h*_)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,u*o+n,u*l-i*a,0,c*l-i*o,u*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,p=r*d,v=a*u,m=a*d,g=o*d,_=l*c,w=l*u,M=l*d,S=n.x,y=n.y,A=n.z;return i[0]=(1-(v+g))*S,i[1]=(f+M)*S,i[2]=(p-w)*S,i[3]=0,i[4]=(f-M)*y,i[5]=(1-(h+g))*y,i[6]=(m+_)*y,i[7]=0,i[8]=(p+w)*A,i[9]=(m-_)*A,i[10]=(1-(h+v))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=es.set(i[0],i[1],i[2]).length(),o=es.set(i[4],i[5],i[6]).length(),l=es.set(i[8],i[9],i[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,u=1/o,d=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=In,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===In)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ys)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=In,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===In)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ys)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qa.prototype.isMatrix4=!0;var Le=qa,es=new L,An=new Le,od=new L(0,0,0),ld=new L(1,1,1),fi=new L,Nr=new L,mn=new L,yh=new Le,Mh=new Je,qn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cd=0,bh=new L,ns=new Je,jn=new Le,Dr=new L,zs=new L,hd=new L,ud=new Je,wh=new L(1,0,0),Sh=new L(0,1,0),Eh=new L(0,0,1),Th={type:"added"},fd={type:"removed"},is={type:"childadded",child:null},wl={type:"childremoved",child:null},fn=class s extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new L,e=new qn,n=new Je,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new $t}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(wh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(Eh,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(Eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Dr.copy(t):Dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(zs,Dr,this.up):jn.lookAt(Dr,zs,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(jn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Th),is.child=t,this.dispatchEvent(is),is.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fd),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Th),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,ud,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new L(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ve=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},dd={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Fr={h:0,s:0,l:0};function Sl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=id(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Sl(a,r,t+1/3),this.g=Sl(a,r,t),this.b=Sl(a,r,t-1/3)}return ce.colorSpaceToWorking(this,i),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return ce.workingToColorSpace(sn.copy(this),t),Math.round(ae(sn.r*255,0,255))*65536+Math.round(ae(sn.g*255,0,255))*256+Math.round(ae(sn.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(sn.copy(this),e);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=vn){ce.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,i=sn.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Fr);let n=xl(di.h,Fr.h,e),i=xl(di.s,Fr.s,e),r=xl(di.l,Fr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ue;ue.NAMES=Eu;var Ue=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Rn=new L,Qn=new L,El=new L,ti=new L,ss=new L,rs=new L,Ah=new L,Tl=new L,Al=new L,Rl=new L,Cl=new pe,Pl=new pe,Il=new pe,ii=class s{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),Qn.subVectors(n,e),El.subVectors(t,e);let a=Rn.dot(Rn),o=Rn.dot(Qn),l=Rn.dot(El),c=Qn.dot(Qn),u=Qn.dot(El),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Qn.subVectors(t,e),Rn.cross(Qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),Rn.cross(Qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ss.subVectors(i,n),rs.subVectors(r,n),Tl.subVectors(t,n);let l=ss.dot(Tl),c=rs.dot(Tl);if(l<=0&&c<=0)return e.copy(n);Al.subVectors(t,i);let u=ss.dot(Al),d=rs.dot(Al);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(n).addScaledVector(ss,a);Rl.subVectors(t,r);let f=ss.dot(Rl),p=rs.dot(Rl);if(p>=0&&f<=p)return e.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(rs,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return Ah.subVectors(r,i),o=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(Ah,o);let g=1/(m+v+h);return a=v*g,o=h*g,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hs),Br.subVectors(this.max,Hs),as.subVectors(t.a,Hs),os.subVectors(t.b,Hs),ls.subVectors(t.c,Hs),pi.subVectors(os,as),mi.subVectors(ls,os),Bi.subVectors(as,ls);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Bi.z,Bi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Bi.z,0,-Bi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Bi.y,Bi.x,0];return!Ll(e,as,os,ls,Br)||(e=[1,0,0,0,1,0,0,0,1],!Ll(e,as,os,ls,Br))?!1:(kr.crossVectors(pi,mi),e=[kr.x,kr.y,kr.z],Ll(e,as,os,ls,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ei=[new L,new L,new L,new L,new L,new L,new L,new L],Cn=new L,Or=new vi,as=new L,os=new L,ls=new L,pi=new L,mi=new L,Bi=new L,Hs=new L,Br=new L,kr=new L,ki=new L;function Ll(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){ki.fromArray(s,r);let o=i.x*Math.abs(ki.x)+i.y*Math.abs(ki.y)+i.z*Math.abs(ki.z),l=t.dot(ki),c=e.dot(ki),u=n.dot(ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Be=new L,zr=new Ft,pd=0,Wt=class extends Xn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zr.fromBufferAttribute(this,e),zr.applyMatrix3(t),this.setXY(e,zr.x,zr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),i=un(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ks=class extends Wt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends Wt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var de=class extends Wt{constructor(t,e,n){super(new Float32Array(t),e,n)}},md=new vi,Vs=new L,Ul=new L,Yn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Ul)),this.expandByPoint(Vs.copy(t.center).sub(Ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},gd=0,Mn=new Le,Nl=new fn,cs=new L,gn=new vi,Gs=new vi,Ze=new L,te=class s extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?js:Ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(gn.min,Gs.min),gn.expandByPoint(Ze),Ze.addVectors(gn.max,Gs.max),gn.expandByPoint(Ze)):(gn.expandByPoint(Gs.min),gn.expandByPoint(Gs.max))}gn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Ze.fromBufferAttribute(o,c),l&&(cs.fromBufferAttribute(t,c),Ze.add(cs)),i=Math.max(i,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new L,l[x]=new L;let c=new L,u=new L,d=new L,h=new Ft,f=new Ft,p=new Ft,v=new L,m=new L;function g(x,T,C){c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,T),p.fromBufferAttribute(r,C),u.sub(c),d.sub(c),f.sub(h),p.sub(h);let P=1/(f.x*p.y-p.x*f.y);isFinite(P)&&(v.copy(u).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-p.x).multiplyScalar(P),o[x].add(v),o[T].add(v),o[C].add(v),l[x].add(m),l[T].add(m),l[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let x=0,T=_.length;x<T;++x){let C=_[x],P=C.start,U=C.count;for(let G=P,N=P+U;G<N;G+=3)g(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new L,M=new L,S=new L,y=new L;function A(x){S.fromBufferAttribute(i,x),y.copy(S);let T=o[x];w.copy(T),w.sub(S.multiplyScalar(S.dot(T))).normalize(),M.crossVectors(y,T);let P=M.dot(l[x])<0?-1:1;a.setXYZW(x,w.x,w.y,w.z,P)}for(let x=0,T=_.length;x<T;++x){let C=_[x],P=C.start,U=C.count;for(let G=P,N=P+U;G<N;G+=3)A(t.getX(G+0)),A(t.getX(G+1)),A(t.getX(G+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Wt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,d=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Wt(h,u,d)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dl=new L,vd=new L,xd=new $t,Pn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dl.subVectors(n,e).cross(vd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Dl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xd.getNormalMatrix(t),i=this.coplanarPoint(Dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_d=0,ri=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=Ms,this.side=He,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=an,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oa,this.stencilZFail=oa,this.stencilZPass=oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ni=new L,Fl=new L,Hr=new L,Vr=new L,xs=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Fl.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),Vr.copy(this.origin).sub(Fl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Hr),o=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*l-o,h=a*o-l,p=r*u,d>=0)if(h>=-p)if(h<=p){let v=1/u;d*=v,h*=v,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Fl).addScaledVector(Hr,h),f}intersectSphere(t,e){if(t.radius<0)return null;ni.subVectors(t.center,this.origin);let n=ni.dot(this.direction),i=ni.dot(ni)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,w=n.z-a.z,M=Math.abs(l),S=Math.abs(c),y=Math.abs(u),A,x,T,C,P,U,G,N,k,I,O,J;if(M>=S&&M>=y?(T=l,U=d,k=p,J=g,l>=0?(A=c,x=u,C=h,P=f,G=v,N=m,I=_,O=w):(A=u,x=c,C=f,P=h,G=m,N=v,I=w,O=_)):S>=y?(T=c,U=h,k=v,J=_,c>=0?(A=u,x=l,C=f,P=d,G=m,N=p,I=w,O=g):(A=l,x=u,C=d,P=f,G=p,N=m,I=g,O=w)):(T=u,U=f,k=m,J=w,u>=0?(A=l,x=c,C=d,P=h,G=p,N=v,I=g,O=_):(A=c,x=l,C=h,P=d,G=v,N=p,I=_,O=g)),T===0)return null;let X=A/T,j=x/T,nt=1/T,Lt=C-X*U,V=P-j*U,H=G-X*k,ht=N-j*k,lt=I-X*J,B=O-j*J,$=lt*ht-B*H,ct=Lt*B-V*lt,dt=H*V-ht*Lt;if(i){if($<0||ct<0||dt<0)return null}else if(($<0||ct<0||dt<0)&&($>0||ct>0||dt>0))return null;let st=$+ct+dt;if(st===0)return null;let xt=nt*($*U+ct*k+dt*J);return(st>0?xt<0:xt>0)?null:this.at(xt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qs=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rh=new Le,zi=new xs,Gr=new Yn,Ch=new L,Wr=new L,Xr=new L,qr=new L,Ol=new L,Yr=new L,Ph=new L,Zr=new L,Ht=class extends fn{constructor(t=new te,e=new Qs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Yr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(Ol.fromBufferAttribute(d,t),a?Yr.addScaledVector(Ol,u):Yr.addScaledVector(Ol.sub(e),u))}e.add(Yr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Gr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Gr,Ch)===null||zi.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Rh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=w;M<S;M+=3){let y=o.getX(M),A=o.getX(M+1),x=o.getX(M+2);i=$r(this,g,t,n,c,u,d,y,A,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),w=o.getX(m+1),M=o.getX(m+2);i=$r(this,a,t,n,c,u,d,_,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,S=w;M<S;M+=3){let y=M,A=M+1,x=M+2;i=$r(this,g,t,n,c,u,d,y,A,x),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let _=m,w=m+1,M=m+2;i=$r(this,a,t,n,c,u,d,_,w,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function yd(s,t,e,n,i,r,a,o){let l;if(t.side===Ae?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===He,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Zr);return c<e.near||c>e.far?null:{distance:c,point:Zr.clone(),object:s}}function $r(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,Wr),s.getVertexPosition(l,Xr),s.getVertexPosition(c,qr);let u=yd(s,t,e,n,Wr,Xr,qr,Ph);if(u){let d=new L;ii.getBarycoord(Ph,Wr,Xr,qr,d),i&&(u.uv=ii.getInterpolatedAttribute(i,o,l,c,d,new Ft)),r&&(u.uv1=ii.getInterpolatedAttribute(r,o,l,c,d,new Ft)),a&&(u.normal=ii.getInterpolatedAttribute(a,o,l,c,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new L,materialIndex:0};ii.getNormal(Wr,Xr,qr,h.normal),u.face=h,u.barycoord=d}return u}var wa=class extends cn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Fe,u=Fe,d,h){super(null,a,o,l,c,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class extends Wt{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Hi=new Yn,Md=new Ft(.5,.5),Jr=new L,tr=class{constructor(t=new Pn,e=new Pn,n=new Pn,i=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=In,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],w=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-a,f-u,g-p,S-_).normalize(),i[1].setComponents(c+a,f+u,g+p,S+_).normalize(),i[2].setComponents(c+o,f+d,g+v,S+w).normalize(),i[3].setComponents(c-o,f-d,g-v,S-w).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,f-h,g-m,S-M).normalize();else if(i[4].setComponents(c-l,f-h,g-m,S-M).normalize(),e===In)i[5].setComponents(c+l,f+h,g+m,S+M).normalize();else if(e===Ys)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);let e=Md.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Jr.x=i.normal.x>0?t.max.x:t.min.x,Jr.y=i.normal.y>0?t.max.y:t.min.y,Jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Sa=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ea=new L,Ta=new L,Ih=new Le,Ws=new xs,Kr=new Yn,Bl=new L,Lh=new L,bn=class extends fn{constructor(t=new te,e=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ea.fromBufferAttribute(e,i-1),Ta.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new de(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(i),Kr.radius+=r,t.ray.intersectsSphere(Kr)===!1)return;Ih.copy(i).invert(),Ws.copy(t.ray).applyMatrix4(Ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=u.getX(v),_=u.getX(v+1),w=jr(this,t,Ws,l,g,_,v);w&&e.push(w)}if(this.isLineLoop){let v=u.getX(p-1),m=u.getX(f),g=jr(this,t,Ws,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=c){let g=jr(this,t,Ws,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=jr(this,t,Ws,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jr(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(Ea.fromBufferAttribute(o,i),Ta.fromBufferAttribute(o,r),e.distanceSqToSegment(Ea,Ta,Bl,Lh)>n)return;Bl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Bl);if(!(c<t.near||c>t.far))return{distance:c,point:Lh.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Uh=new L,Nh=new L,ai=class extends bn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Uh.fromBufferAttribute(e,i),Nh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Uh.distanceTo(Nh);t.setAttribute("lineDistance",new de(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Aa=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Dh=new Le,Zl=new xs,Qr=new Yn,ta=new L,oi=class extends fn{constructor(t=new te,e=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(i),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Dh.copy(i).invert(),Zl.copy(t.ray).applyMatrix4(Dh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=h,v=f;p<v;p++){let m=c.getX(p);ta.fromBufferAttribute(d,m),Fh(ta,m,l,i,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,v=f;p<v;p++)ta.fromBufferAttribute(d,p),Fh(ta,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fh(s,t,e,n,i,r,a){let o=Zl.distanceSqToPoint(s);if(o<e){let l=new L;Zl.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var er=class extends cn{constructor(t=[],e=Si,n,i,r,a,o,l,c,u){super(t,e,n,i,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nr=class extends cn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends cn{constructor(t,e,n=Un,i,r,a,o=Fe,l=Fe,c,u=Wn,d=1){if(u!==Wn&&u!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ra=class extends xi{constructor(t,e=Un,n=Si,i,r,a=Fe,o=Fe,l,c=Wn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class s extends te{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function p(v,m,g,_,w,M,S,y,A,x,T){let C=M/A,P=S/x,U=M/2,G=S/2,N=y/2,k=A+1,I=x+1,O=0,J=0,X=new L;for(let j=0;j<I;j++){let nt=j*P-G;for(let Lt=0;Lt<k;Lt++){let V=Lt*C-U;X[v]=V*_,X[m]=nt*w,X[g]=N,c.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[g]=y>0?1:-1,u.push(X.x,X.y,X.z),d.push(Lt/A),d.push(1-j/x),O+=1}}for(let j=0;j<x;j++)for(let nt=0;nt<A;nt++){let Lt=h+nt+k*j,V=h+nt+k*(j+1),H=h+(nt+1)+k*(j+1),ht=h+(nt+1)+k*j;l.push(Lt,V,ht),l.push(V,H,ht),J+=6}o.addGroup(f,J,T),f+=J,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var sr=class s extends te{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,u=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ge=class s extends te{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,v=[],m=n/2,g=0;_(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function _(){let M=new L,S=new L,y=0,A=(e-t)/n;for(let x=0;x<=r;x++){let T=[],C=x/r,P=C*(e-t)+t;for(let U=0;U<=i;U++){let G=U/i,N=G*l+o,k=Math.sin(N),I=Math.cos(N);S.x=P*k,S.y=-C*n+m,S.z=P*I,d.push(S.x,S.y,S.z),M.set(k,A,I).normalize(),h.push(M.x,M.y,M.z),f.push(G,1-C),T.push(p++)}v.push(T)}for(let x=0;x<i;x++)for(let T=0;T<r;T++){let C=v[T][x],P=v[T+1][x],U=v[T+1][x+1],G=v[T][x+1];(t>0||T!==0)&&(u.push(C,P,G),y+=3),(e>0||T!==r-1)&&(u.push(P,U,G),y+=3)}c.addGroup(g,y,0),g+=y}function w(M){let S=p,y=new Ft,A=new L,x=0,T=M===!0?t:e,C=M===!0?1:-1;for(let U=1;U<=i;U++)d.push(0,m*C,0),h.push(0,C,0),f.push(.5,.5),p++;let P=p;for(let U=0;U<=i;U++){let N=U/i*l+o,k=Math.cos(N),I=Math.sin(N);A.x=T*I,A.y=m*C,A.z=T*k,d.push(A.x,A.y,A.z),h.push(0,C,0),y.x=k*.5+.5,y.y=I*.5*C+.5,f.push(y.x,y.y),p++}for(let U=0;U<i;U++){let G=S+U,N=P+U;M===!0?u.push(N,N+1,G):u.push(N+1,N,G),x+=3}c.addGroup(g,x,M===!0?1:2),g+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ca=class s extends te{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),u(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let w=new L,M=new L,S=new L;for(let y=0;y<e.length;y+=3)f(e[y+0],w),f(e[y+1],M),f(e[y+2],S),l(w,M,S,_)}function l(_,w,M,S){let y=S+1,A=[];for(let x=0;x<=y;x++){A[x]=[];let T=_.clone().lerp(M,x/y),C=w.clone().lerp(M,x/y),P=y-x;for(let U=0;U<=P;U++)U===0&&x===y?A[x][U]=T:A[x][U]=T.clone().lerp(C,U/P)}for(let x=0;x<y;x++)for(let T=0;T<2*(y-x)-1;T++){let C=Math.floor(T/2);T%2===0?(h(A[x][C+1]),h(A[x+1][C]),h(A[x][C])):(h(A[x][C+1]),h(A[x+1][C+1]),h(A[x+1][C]))}}function c(_){let w=new L;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function u(){let _=new L;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];let M=m(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(M,1-S)}p(),d()}function d(){for(let _=0;_<a.length;_+=6){let w=a[_+0],M=a[_+2],S=a[_+4],y=Math.max(w,M,S),A=Math.min(w,M,S);y>.9&&A<.1&&(w<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function h(_){r.push(_.x,_.y,_.z)}function f(_,w){let M=_*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function p(){let _=new L,w=new L,M=new L,S=new L,y=new Ft,A=new Ft,x=new Ft;for(let T=0,C=0;T<r.length;T+=9,C+=6){_.set(r[T+0],r[T+1],r[T+2]),w.set(r[T+3],r[T+4],r[T+5]),M.set(r[T+6],r[T+7],r[T+8]),y.set(a[C+0],a[C+1]),A.set(a[C+2],a[C+3]),x.set(a[C+4],a[C+5]),S.copy(_).add(w).add(M).divideScalar(3);let P=m(S);v(y,C+0,_,P),v(A,C+2,w,P),v(x,C+4,M,P)}}function v(_,w,M,S){S<0&&_.x===1&&(a[w]=_.x-1),M.x===0&&M.z===0&&(a[w]=S/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var ea=new L,na=new L,kl=new L,ia=new ii,rr=class extends te{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),r=Math.cos(la*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),h={},f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=ia;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ia.getNormal(kl),d[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){let w=(_+1)%3,M=d[_],S=d[w],y=ia[u[_]],A=ia[u[w]],x=`${M}_${S}`,T=`${S}_${M}`;T in h&&h[T]?(kl.dot(h[T].normal)<=r&&(f.push(y.x,y.y,y.z),f.push(A.x,A.y,A.z)),h[T]=null):x in h||(h[x]={index0:c[_],index1:c[w],normal:kl.clone()})}}for(let p in h)if(h[p]){let{index0:v,index1:m}=h[p];ea.fromBufferAttribute(o,v),na.fromBufferAttribute(o,m),f.push(ea.x,ea.y,ea.z),f.push(na.x,na.y,na.z)}this.setAttribute("position",new de(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Pa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,f=(a-u)/h;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,i=[],r=[],a=[],o=new L,l=new Le;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Mc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,d){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+d)+(l-o)/d;h*=u,f*=u,i(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Oh=new L,Bh=new L,zl=new Mc,Hl=new Mc,Vl=new Mc,_s=class extends Pa{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=i[(o-1)%r]:(Bh.subVectors(i[0],i[1]).add(i[0]),c=Bh);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Oh.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Oh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),zl.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,v,m),Hl.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,v,m),Vl.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,v,m)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Hl.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Vl.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(zl.calc(l),Hl.calc(l),Vl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var ar=class s extends te{constructor(t=[new Ft(0,-.5),new Ft(.5,0),new Ft(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ae(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],u=1/e,d=new L,h=new Ft,f=new L,p=new L,v=new L,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=e;_++){let w=n+_*u*i,M=Math.sin(w),S=Math.cos(w);for(let y=0;y<=t.length-1;y++){d.x=t[y].x*M,d.y=t[y].y,d.z=t[y].x*S,a.push(d.x,d.y,d.z),h.x=_/e,h.y=y/(t.length-1),o.push(h.x,h.y);let A=l[3*y+0]*M,x=l[3*y+1],T=l[3*y+0]*S;c.push(A,x,T)}}for(let _=0;_<e;_++)for(let w=0;w<t.length-1;w++){let M=w+_*t.length,S=M,y=M+t.length,A=M+t.length+1,x=M+1;r.push(S,y,x),r.push(A,x,y)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},or=class s extends Ca{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ne=class s extends te{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,u=l+1,d=t/o,h=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<u;g++){let _=g*h-a;for(let w=0;w<c;w++){let M=w*d-r;p.push(M,-_,0),v.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let w=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),y=_+1+c*g;f.push(w,M,y),f.push(M,S,y)}this.setIndex(f),this.setAttribute("position",new de(p,3)),this.setAttribute("normal",new de(v,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(kh(i))i.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(kh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function on(s){let t={};for(let e=0;e<s.length;e++){let n=qi(s[e]);for(let i in n)t[i]=n[i]}return t}function kh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function bd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Tu={clone:qi,merge:on},wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bt=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new L().fromArray(i.value);break;case"v4":this.uniforms[n].value=new pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Le().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends Bt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var La=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function hs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Gl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xl,endingEnd:Xl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-n;break;case Yl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*n-e;break;case Yl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,_=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,w=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let S=0;S!==o;++S)r[S]=g*a[u+S]+_*a[c+S]+w*a[l+S]+M*a[d+S];return r}},Da=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Fa=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends yi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let h=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*h+p*2,_=d[g],w=d[g+1],M=t*h+p*2,S=u[M],y=u[M+1],A=Td(n,e,_,S,i);r[p]=Au(A,v,w,y,m)}return r}};function Au(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Ed(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Td(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Au(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Ed(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var xn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=hs(e,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:hs(t.times,Array),values:hs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Gl(t.settings)&&(n.settings={inTangents:hs(t.settings.inTangents,Array),outTangents:hs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xs:e=this.InterpolantFactoryMethodDiscrete;break;case xa:e=this.InterpolantFactoryMethodLinear;break;case aa:e=this.InterpolantFactoryMethodSmooth;break;case Wl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return xa;case this.InterpolantFactoryMethodSmooth:return aa;case this.InterpolantFactoryMethodBezier:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Gl(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&nd(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let v=e[d+p];if(v!==e[h+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Gl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=xa;var Mi=class extends xn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Xs;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="color";var ka=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};ka.prototype.ValueTypeName="number";var za=class extends yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let u=c+o;c!==u;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},lr=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};lr.prototype.ValueTypeName="quaternion";lr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends xn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Xs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends xn{constructor(t,e,n,i){super(t,e,n,i)}};Ha.prototype.ValueTypeName="vector";var Va=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ru=new Va,Ga=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ga.DEFAULT_MATERIAL_NAME="__DEFAULT";var sa=new L,ra=new Je,Vn=new L,Ke=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sa,ra,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Vn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(sa,ra,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,ra,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gi=new L,Hh=new Ft,Vh=new Ft,_e=class extends Ke{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_a*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _a*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Hh,Vh),e.subVectors(Vh,Hh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var cr=class extends Ke{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var wi=class extends te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var us=-90,fs=1,Wa=class extends fn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new _e(us,fs,t,e);i.layers=this.layers,this.add(i);let r=new _e(us,fs,t,e);r.layers=this.layers,this.add(r);let a=new _e(us,fs,t,e);a.layers=this.layers,this.add(a);let o=new _e(us,fs,t,e);o.layers=this.layers,this.add(o);let l=new _e(us,fs,t,e);l.layers=this.layers,this.add(l);let c=new _e(us,fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===In)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Xa=class extends _e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var wc="\\[\\]\\.:\\/",Ad=new RegExp("["+wc+"]","g"),Sc="[^"+wc+"]",Rd="[^"+wc.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Pd=/(WCOD+)?/.source.replace("WCOD",Rd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Ld=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Ud=new RegExp("^"+Cd+Pd+Id+Ld+"$"),Nd=["material","materials","bones","map"],$l=class{constructor(t,e,n){let i=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ad,"")}static parseTrackName(t){let e=Ud.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Nd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=$l;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cx=new Float32Array(1);var Pc=class Pc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Pc.prototype.isMatrix2=!0;var Jl=Pc;function Ec(s,t,e,n){let i=Dd(n);switch(e){case mc:return s*t;case vc:return s*t/i.components*i.byteLength;case Qa:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case to:return s*t*2/i.components*i.byteLength;case gc:return s*t*3/i.components*i.byteLength;case wn:return s*t*4/i.components*i.byteLength;case eo:return s*t*4/i.components*i.byteLength;case dr:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case mr:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case io:case ro:return Math.max(s,16)*Math.max(t,8)/4;case no:case so:return Math.max(s,8)*Math.max(t,8)/2;case ao:case oo:case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case lo:case vr:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case xo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case To:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Po:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*8;case xr:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dd(s){switch(s){case _n:case uc:return{byteLength:1,components:1};case bs:case fc:case Dn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case Un:case Ja:case Nn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ju(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Od(s){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=s.createBuffer();s.bindBuffer(l,h),s.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,u);else{d.sort((f,p)=>f.start-p.start);let h=0;for(let f=1;f<d.length;f++){let p=d[h],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,d[h]=v)}d.length=h+1;for(let f=0,p=d.length;f<p;f++){let v=d[f];s.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Bd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wd=`#ifdef USE_AOMAP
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
#endif`,Xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qd=`#ifdef USE_BATCHING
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
#endif`,Yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kd=`#ifdef USE_IRIDESCENCE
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
#endif`,jd=`#ifdef USE_BUMPMAP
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
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,lp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ep=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Up=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Op=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Em=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Bm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#include <common>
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
}`,Qm=`uniform vec3 diffuse;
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,i0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,r0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,l0=`#define STANDARD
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
}`,c0=`#define STANDARD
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
}`,h0=`#define TOON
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
}`,u0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 color;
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
}`,g0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Bd,alphahash_pars_fragment:kd,alphamap_fragment:zd,alphamap_pars_fragment:Hd,alphatest_fragment:Vd,alphatest_pars_fragment:Gd,aomap_fragment:Wd,aomap_pars_fragment:Xd,batching_pars_vertex:qd,batching_vertex:Yd,begin_vertex:Zd,beginnormal_vertex:$d,bsdfs:Jd,iridescence_fragment:Kd,bumpmap_pars_fragment:jd,clipping_planes_fragment:Qd,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,cube_uv_reflection_fragment:lp,defaultnormal_vertex:cp,displacementmap_pars_vertex:hp,displacementmap_vertex:up,emissivemap_fragment:fp,emissivemap_pars_fragment:dp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:vp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Pp,envmap_vertex:yp,fog_vertex:Mp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Ep,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Rp,lights_pars_begin:Cp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Lp,lights_phong_fragment:Up,lights_phong_pars_fragment:Np,lights_physical_fragment:Dp,lights_physical_pars_fragment:Fp,lights_fragment_begin:Op,lights_fragment_maps:Bp,lights_fragment_end:kp,lightprobes_pars_fragment:zp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:qp,map_particle_fragment:Yp,map_particle_pars_fragment:Zp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Jp,morphinstance_vertex:Kp,morphcolor_vertex:jp,morphnormal_vertex:Qp,morphtarget_pars_vertex:tm,morphtarget_vertex:em,normal_fragment_begin:nm,normal_fragment_maps:im,normal_pars_fragment:sm,normal_pars_vertex:rm,normal_vertex:am,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:lm,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:hm,iridescence_pars_fragment:um,opaque_fragment:fm,packing:dm,premultiplied_alpha_fragment:pm,project_vertex:mm,dithering_fragment:gm,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Mm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Sm,skinning_pars_vertex:Em,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Rm,specularmap_pars_fragment:Cm,tonemapping_fragment:Pm,tonemapping_pars_fragment:Im,transmission_fragment:Lm,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Dm,uv_vertex:Fm,worldpos_vertex:Om,background_vert:Bm,background_frag:km,backgroundCube_vert:zm,backgroundCube_frag:Hm,cube_vert:Vm,cube_frag:Gm,depth_vert:Wm,depth_frag:Xm,distance_vert:qm,distance_frag:Ym,equirect_vert:Zm,equirect_frag:$m,linedashed_vert:Jm,linedashed_frag:Km,meshbasic_vert:jm,meshbasic_frag:Qm,meshlambert_vert:t0,meshlambert_frag:e0,meshmatcap_vert:n0,meshmatcap_frag:i0,meshnormal_vert:s0,meshnormal_frag:r0,meshphong_vert:a0,meshphong_frag:o0,meshphysical_vert:l0,meshphysical_frag:c0,meshtoon_vert:h0,meshtoon_frag:u0,points_vert:f0,points_frag:d0,shadow_vert:p0,shadow_frag:m0,sprite_vert:g0,sprite_frag:v0},Et={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new L},probesMax:{value:new L},probesResolution:{value:new L}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Jn={basic:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:on([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:on([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:on([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ue(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:on([Et.points,Et.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:on([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:on([Et.common,Et.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:on([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:on([Et.sprite,Et.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:on([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:on([Et.lights,Et.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Jn.physical={uniforms:on([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var Do={r:0,b:0,g:0},x0=new Le,Ku=new $t;Ku.set(-1,0,0,0,1,0,0,0,1);function _0(s,t,e,n,i,r){let a=new ue(0),o=i===!0?0:1,l,c,u=null,d=0,h=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){let M=_.backgroundBlurriness>0;w=t.get(w,M)}return w}function p(_){let w=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),w=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,w){let M=f(w);M&&(M.isCubeTexture||M.mapping===ur)?(c===void 0&&(c=new Ht(new _i(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:qi(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,y,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=ce.getTransfer(M.colorSpace)!==xe,(u!==M||d!==M.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,h=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ht(new Ne(2,2),new Bt({name:"BackgroundMaterial",uniforms:qi(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ce.getTransfer(M.colorSpace)!==xe,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,h=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,w){_.getRGB(Do,bc(s)),e.buffers.color.setClear(Do.r,Do.g,Do.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:v,dispose:g}}function y0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(P,U,G,N,k){let I=!1,O=d(P,N,G,U);r!==O&&(r=O,c(r.object)),I=f(P,N,G,k),I&&p(P,N,G,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,M(P,U,G,N),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function u(P){return s.deleteVertexArray(P)}function d(P,U,G,N){let k=N.wireframe===!0,I=n[U.id];I===void 0&&(I={},n[U.id]=I);let O=P.isInstancedMesh===!0?P.id:0,J=I[O];J===void 0&&(J={},I[O]=J);let X=J[G.id];X===void 0&&(X={},J[G.id]=X);let j=X[k];return j===void 0&&(j=h(l()),X[k]=j),j}function h(P){let U=[],G=[],N=[];for(let k=0;k<e;k++)U[k]=0,G[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:N,object:P,attributes:{},index:null}}function f(P,U,G,N){let k=r.attributes,I=U.attributes,O=0,J=G.getAttributes();for(let X in J)if(J[X].location>=0){let nt=k[X],Lt=I[X];if(Lt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Lt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Lt=P.instanceColor)),nt===void 0||nt.attribute!==Lt||Lt&&nt.data!==Lt.data)return!0;O++}return r.attributesNum!==O||r.index!==N}function p(P,U,G,N){let k={},I=U.attributes,O=0,J=G.getAttributes();for(let X in J)if(J[X].location>=0){let nt=I[X];nt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(nt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(nt=P.instanceColor));let Lt={};Lt.attribute=nt,nt&&nt.data&&(Lt.data=nt.data),k[X]=Lt,O++}r.attributes=k,r.attributesNum=O,r.index=N}function v(){let P=r.newAttributes;for(let U=0,G=P.length;U<G;U++)P[U]=0}function m(P){g(P,0)}function g(P,U){let G=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;G[P]=1,N[P]===0&&(s.enableVertexAttribArray(P),N[P]=1),k[P]!==U&&(s.vertexAttribDivisor(P,U),k[P]=U)}function _(){let P=r.newAttributes,U=r.enabledAttributes;for(let G=0,N=U.length;G<N;G++)U[G]!==P[G]&&(s.disableVertexAttribArray(G),U[G]=0)}function w(P,U,G,N,k,I,O){O===!0?s.vertexAttribIPointer(P,U,G,k,I):s.vertexAttribPointer(P,U,G,N,k,I)}function M(P,U,G,N){v();let k=N.attributes,I=G.getAttributes(),O=U.defaultAttributeValues;for(let J in I){let X=I[J];if(X.location>=0){let j=k[J];if(j===void 0&&(J==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),J==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let nt=j.normalized,Lt=j.itemSize,V=t.get(j);if(V===void 0)continue;let H=V.buffer,ht=V.type,lt=V.bytesPerElement,B=ht===s.INT||ht===s.UNSIGNED_INT||j.gpuType===Ja;if(j.isInterleavedBufferAttribute){let $=j.data,ct=$.stride,dt=j.offset;if($.isInstancedInterleavedBuffer){for(let st=0;st<X.locationSize;st++)g(X.location+st,$.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let st=0;st<X.locationSize;st++)m(X.location+st);s.bindBuffer(s.ARRAY_BUFFER,H);for(let st=0;st<X.locationSize;st++)w(X.location+st,Lt/X.locationSize,ht,nt,ct*lt,(dt+Lt/X.locationSize*st)*lt,B)}else{if(j.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)g(X.location+$,j.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);s.bindBuffer(s.ARRAY_BUFFER,H);for(let $=0;$<X.locationSize;$++)w(X.location+$,Lt/X.locationSize,ht,nt,Lt*lt,Lt/X.locationSize*$*lt,B)}}else if(O!==void 0){let nt=O[J];if(nt!==void 0)switch(nt.length){case 2:s.vertexAttrib2fv(X.location,nt);break;case 3:s.vertexAttrib3fv(X.location,nt);break;case 4:s.vertexAttrib4fv(X.location,nt);break;default:s.vertexAttrib1fv(X.location,nt)}}}}_()}function S(){T();for(let P in n){let U=n[P];for(let G in U){let N=U[G];for(let k in N){let I=N[k];for(let O in I)u(I[O].object),delete I[O];delete N[k]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let G in U){let N=U[G];for(let k in N){let I=N[k];for(let O in I)u(I[O].object),delete I[O];delete N[k]}}delete n[P.id]}function A(P){for(let U in n){let G=n[U];for(let N in G){let k=G[N];if(k[P.id]===void 0)continue;let I=k[P.id];for(let O in I)u(I[O].object),delete I[O];delete k[P.id]}}}function x(P){for(let U in n){let G=n[U],N=P.isInstancedMesh===!0?P.id:0,k=G[N];if(k!==void 0){for(let I in k){let O=k[I];for(let J in O)u(O[J].object),delete O[J];delete k[I]}delete G[N],Object.keys(G).length===0&&delete n[U]}}}function T(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function M0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function b0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==wn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==_n&&A!==Nn&&!x&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.logarithmicDepthBuffer===!0,h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&h===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:S,samples:y}}function w0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Pn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let _=r?0:n,w=_*4,M=g.clippingState||null;l.value=M,M=u(p,h,w,f);for(let S=0;S!==w;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,M=f;w!==v;++w,M+=4)a.copy(d[w]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Es=4,S0=6,E0=20,T0=256,yr=new cr,Cu=new ue,Ic=null,Lc=0,Uc=0,Nc=!1,A0=new L,Yi=new L,Oo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=A0}=r;Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Ic,Lc,Uc),this._renderer.xr.enabled=Nc,t.scissorTest=!1,Ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Si||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ic=this._renderer.getRenderTarget(),Lc=this._renderer.getActiveCubeFace(),Uc=this._renderer.getActiveMipmapLevel(),Nc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:Dn,format:wn,colorSpace:Gi,depthBuffer:!1},i=Pu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=R0(r)),this._blurMaterial=P0(r,t,e),this._ggxMaterial=C0(r,t,e)}return i}_compileMaterial(t){let e=new Ht(new te,t);this._renderer.compile(e,yr)}_sceneToCubeUV(t,e,n,i,r){let l=new _e(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Cu),d.toneMapping=Ln,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ht(new _i,new Qs({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1})));let v=this._backgroundBox,m=v.material,g=!1,_=t.background;_?_.isColor&&(m.color.copy(_),t.background=null,g=!0):(m.color.copy(Cu),g=!0);for(let w=0;w<6;w++){let M=w%3;M===0?(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[w],r.y,r.z)):M===1?(l.up.set(0,0,c[w]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[w],r.z)):(l.up.set(0,c[w],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[w]));let S=this._cubeSize;Ss(i,M*S,w>2?S:0,S,S),d.setRenderTarget(i),g&&d.render(v,l),d.render(t,l)}d.toneMapping=f,d.autoClear=h,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Si||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Iu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ss(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,yr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),u=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=c*1.25,f=d*h,{_lodMax:p}=this,v=this._sizeLods[n],m=3*v*(n>p-Es?n-p+Es:0),g=4*(this._cubeSize-v);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=p-e,Ss(r,m,g,3*v,2*v),i.setRenderTarget(r),i.render(o,yr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-n,Ss(t,m,g,3*v,2*v),i.setRenderTarget(t),i.render(o,yr)}_blur(t,e,n,i){let r=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,i,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let u=this._sizeLods[i],d=3*u*(i>this._lodMax-Es?i-this._lodMax+Es:0),h=4*(this._cubeSize-u);Ss(e,d,h,3*u,2*u),a.setRenderTarget(e),a.render(l,yr)}};function R0(s){let t=[],e=[],n=s,i=s-Es+1+S0;for(let r=0;r<i;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,u=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,h=6,f=3,p=new Float32Array(f*h*d),v=new Float32Array(f*h*d);for(let g=0;g<d;g++){let _=g%3*2/3-1,w=g>2?0:-1,M=[_,w,0,_+2/3,w,0,_+2/3,w+1,0,_,w,0,_+2/3,w+1,0,_,w+1,0];p.set(M,f*h*g);for(let S=0;S<h;S++){let y=u[S*2]*2-1,A=u[S*2+1]*2-1;g===0?Yi.set(1,A,y):g===1?Yi.set(-y,1,-A):g===2?Yi.set(-y,A,1):g===3?Yi.set(-1,A,-y):g===4?Yi.set(-y,-1,A):Yi.set(y,A,-1),Yi.toArray(v,(g*h+S)*f)}}let m=new te;m.setAttribute("position",new Wt(p,f)),m.setAttribute("outputDirection",new Wt(v,f)),e.push(new Ht(m,null)),n>Es&&n--}return{lodMeshes:e,sizeLods:t}}function Pu(s,t,e){let n=new ze(s,t,e);return n.texture.mapping=ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function C0(s,t,e){return new Bt({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:T0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:zo(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function P0(s,t,e){return new Bt({name:"SphericalGaussianBlur",defines:{SAMPLES:E0,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:zo(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Iu(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zo(),fragmentShader:`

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
		`,blending:dn,depthTest:!1,depthWrite:!1})}function Lu(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dn,depthTest:!1,depthWrite:!1})}function zo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Bo=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new er(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new _i(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:dn});r.uniforms.tEquirect.value=e;let a=new Ht(i,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=ke),new Wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};function I0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Ya||f===Za)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new Bo(p.height);return v.fromEquirectangularTexture(s,h),t.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,p=f===Ya||f===Za,v=f===Si||f===Xi;if(p||v){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Oo(s)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let _=h.image;return p&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Oo(s)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Ya?h.mapping=Si:f===Za&&(h.mapping=Xi),h}function l(h){let f=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function L0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Vi("WebGLRenderer: "+n+" extension not supported."),i}}}function U0(s,t,e,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete i[h.id];let f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)t.update(h[f],s.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,p=d.attributes.position,v=0;if(p===void 0)return;if(f!==null){let _=f.array;v=f.version;for(let w=0,M=_.length;w<M;w+=3){let S=_[w+0],y=_[w+1],A=_[w+2];h.push(S,y,y,A,A,S)}}else{let _=p.array;v=p.version;for(let w=0,M=_.length/3-1;w<M;w+=3){let S=w+0,y=w+1,A=w+2;h.push(S,y,y,A,A,S)}}let m=new(p.count>=65535?js:Ks)(h,1);m.version=v;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function N0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m];e.update(v,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function D0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F0(s,t,e){let n=new WeakMap,i=new pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let T=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",T)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),v===!0&&(w=3);let M=o.attributes.position.count*w,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let y=new Float32Array(M*S*4*d),A=new $s(y,M,S,d);A.type=Nn,A.needsUpdate=!0;let x=w*4;for(let C=0;C<d;C++){let P=m[C],U=g[C],G=_[C],N=M*S*4*C;for(let k=0;k<P.count;k++){let I=k*x;f===!0&&(i.fromBufferAttribute(P,k),y[N+I+0]=i.x,y[N+I+1]=i.y,y[N+I+2]=i.z,y[N+I+3]=0),p===!0&&(i.fromBufferAttribute(U,k),y[N+I+4]=i.x,y[N+I+5]=i.y,y[N+I+6]=i.z,y[N+I+7]=0),v===!0&&(i.fromBufferAttribute(G,k),y[N+I+8]=i.x,y[N+I+9]=i.y,y[N+I+10]=i.z,y[N+I+11]=G.itemSize===4?i.w:1)}}h={count:d,texture:A,size:new Ft(M,S)},n.set(o,h),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function O0(s,t,e,n,i){let r=new WeakMap;function a(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var B0={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[ac]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[cc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function k0(s,t,e,n,i,r){let a=new ze(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new te;c.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new de([0,2,0,0,2,0],2));let u=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(c,u),h=new cr(-1,1,1,-1,0,1),f=null,p=null,v=!1,m,g=null,_=[],w=!1;this.setSize=function(M,S){a.setSize(M,S),o!==null&&o.setSize(M,S),l!==null&&l.setSize(M,S);for(let y=0;y<_.length;y++){let A=_[y];A.setSize&&A.setSize(M,S)}},this.setEffects=function(M){_=M,w=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&o===null&&(o=new ze(S,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new ze(S,y,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<_.length;A++){let x=_[A];x.setSize&&x.setSize(S,y)}},this.begin=function(M,S){if(v||M.toneMapping===Ln&&_.length===0)return!1;if(g=S,S!==null){let y=S.width,A=S.height;(a.width!==y||a.height!==A)&&this.setSize(y,A)}return w===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ln,!0},this.hasRenderPass=function(){return w},this.end=function(M,S){M.toneMapping=m,v=!0;let y=a,A=o;for(let x=0;x<_.length;x++){let T=_[x];T.enabled!==!1&&(T.render(M,A,y,S),T.needsSwap!==!1&&(y=A,A=A===o?l:o))}if(f!==M.outputColorSpace||p!==M.toneMapping){f=M.outputColorSpace,p=M.toneMapping,u.defines={},ce.getTransfer(f)===xe&&(u.defines.SRGB_TRANSFER="");let x=B0[p];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,M.setRenderTarget(g),M.render(d,h),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var ju=new cn,Oc=new xi(1,1),Qu=new $s,tf=new ba,ef=new er,Uu=[],Nu=[],Du=new Float32Array(16),Fu=new Float32Array(9),Ou=new Float32Array(4);function As(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Uu[i];if(r===void 0&&(r=new Float32Array(i),Uu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function We(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Xe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ho(s,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function H0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2fv(this.addr,t),Xe(e,t)}}function V0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;s.uniform3fv(this.addr,t),Xe(e,t)}}function G0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4fv(this.addr,t),Xe(e,t)}}function W0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ou.set(n),s.uniformMatrix2fv(this.addr,!1,Ou),Xe(e,n)}}function X0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Fu.set(n),s.uniformMatrix3fv(this.addr,!1,Fu),Xe(e,n)}}function q0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Du.set(n),s.uniformMatrix4fv(this.addr,!1,Du),Xe(e,n)}}function Y0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Z0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2iv(this.addr,t),Xe(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3iv(this.addr,t),Xe(e,t)}}function J0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4iv(this.addr,t),Xe(e,t)}}function K0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;s.uniform2uiv(this.addr,t),Xe(e,t)}}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;s.uniform3uiv(this.addr,t),Xe(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;s.uniform4uiv(this.addr,t),Xe(e,t)}}function eg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Oc.compareFunction=e.isReversedDepthBuffer()?No:Uo,r=Oc):r=ju,e.setTexture2D(t||r,i)}function ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||tf,i)}function ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ef,i)}function sg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Qu,i)}function rg(s){switch(s){case 5126:return z0;case 35664:return H0;case 35665:return V0;case 35666:return G0;case 35674:return W0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return Z0;case 35668:case 35672:return $0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return j0;case 36295:return Q0;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function ag(s,t){s.uniform1fv(this.addr,t)}function og(s,t){let e=As(t,this.size,2);s.uniform2fv(this.addr,e)}function lg(s,t){let e=As(t,this.size,3);s.uniform3fv(this.addr,e)}function cg(s,t){let e=As(t,this.size,4);s.uniform4fv(this.addr,e)}function hg(s,t){let e=As(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function ug(s,t){let e=As(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function fg(s,t){let e=As(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dg(s,t){s.uniform1iv(this.addr,t)}function pg(s,t){s.uniform2iv(this.addr,t)}function mg(s,t){s.uniform3iv(this.addr,t)}function gg(s,t){s.uniform4iv(this.addr,t)}function vg(s,t){s.uniform1uiv(this.addr,t)}function xg(s,t){s.uniform2uiv(this.addr,t)}function _g(s,t){s.uniform3uiv(this.addr,t)}function yg(s,t){s.uniform4uiv(this.addr,t)}function Mg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Oc:a=ju;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function bg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||tf,r[a])}function wg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||ef,r[a])}function Sg(s,t,e){let n=this.cache,i=t.length,r=Ho(e,i);We(n,r)||(s.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Qu,r[a])}function Eg(s){switch(s){case 5126:return ag;case 35664:return og;case 35665:return lg;case 35666:return cg;case 35674:return hg;case 35675:return ug;case 35676:return fg;case 5124:case 35670:return dg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return vg;case 36294:return xg;case 36295:return _g;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Sg}}var Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}},kc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function Bu(s,t){s.seq.push(t),s.map[t.id]=t}function Tg(s,t,e){let n=s.name,i=n.length;for(Dc.lastIndex=0;;){let r=Dc.exec(n),a=Dc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Bu(e,c===void 0?new Bc(o,s,t):new kc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new zc(o),Bu(e,d)),e=d}}}var Ts=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tg(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ku(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ag=37297,Rg=0;function Cg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var zu=new $t;function Pg(s){ce._getMatrix(zu,ce.workingColorSpace,s);let t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case qs:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Hu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Cg(s.getShaderSource(t),o)}else return r}function Ig(s,t){let e=Pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Lg={[ic]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[ac]:"ACESFilmic",[lc]:"AgX",[cc]:"Neutral",[oc]:"Custom"};function Ug(s,t){let e=Lg[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new L;function Ng(){ce.getLuminanceCoefficients(Fo);let s=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(br).join(`
`)}function Fg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Og(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function br(s){return s!==""}function Vu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(s){return s.replace(Bg,zg)}var kg=new Map;function zg(s,t){let e=ie[t];if(e===void 0){let n=kg.get(t);if(n!==void 0)e=ie[n],Vt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Hc(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(Hg,Vg)}function Vg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xu(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Gg={[hr]:"SHADOWMAP_TYPE_PCF",[ys]:"SHADOWMAP_TYPE_VSM"};function Wg(s){return Gg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Si]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[ur]:"ENVMAP_TYPE_CUBE_UV"};function qg(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Xg[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Yg={[Xi]:"ENVMAP_MODE_REFRACTION"};function Zg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Yg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var $g={[nc]:"ENVMAP_BLENDING_MULTIPLY",[lu]:"ENVMAP_BLENDING_MIX",[cu]:"ENVMAP_BLENDING_ADD"};function Jg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":$g[s.combine]||"ENVMAP_BLENDING_NONE"}function Kg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Wg(e),c=qg(e),u=Zg(e),d=Jg(e),h=Kg(e),f=Dg(e),p=Fg(r),v=i.createProgram(),m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(br).join(`
`),g.length>0&&(g+=`
`)):(m=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(br).join(`
`),g=[Xu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?ie.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Ng(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(br).join(`
`)),a=Hc(a),a=Vu(a,e),a=Gu(a,e),o=Hc(o),o=Vu(o,e),o=Gu(o,e),a=Wu(a),o=Wu(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let w=_+m+a,M=_+g+o,S=ku(i,i.VERTEX_SHADER,w),y=ku(i,i.FRAGMENT_SHADER,M);i.attachShader(v,S),i.attachShader(v,y),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function A(P){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(v)||"",G=i.getShaderInfoLog(S)||"",N=i.getShaderInfoLog(y)||"",k=U.trim(),I=G.trim(),O=N.trim(),J=!0,X=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,S,y);else{let j=Hu(i,S,"vertex"),nt=Hu(i,y,"fragment");qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+k+`
`+j+`
`+nt)}else k!==""?Vt("WebGLProgram: Program Info Log:",k):(I===""||O==="")&&(X=!1);X&&(P.diagnostics={runnable:J,programLog:k,vertexShader:{log:I,prefix:m},fragmentShader:{log:O,prefix:g}})}i.deleteShader(S),i.deleteShader(y),x=new Ts(i,v),T=Og(i,v)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(v,Ag)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=y,this}var Qg=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gc(t),e.set(t,n)),n}},Gc=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function tv(s){return s===Ai||s===vr||s===xr}function ev(s,t,e,n,i,r){let a=new Js,o=new Vc,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,C,P,U,G){let N=P.fog,k=U.geometry,I=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,J=t.get(x.envMap||I,O),X=J&&J.mapping===ur?J.image.height:null,j=f[x.type];x.precision!==null&&(h=n.getMaxPrecision(x.precision),h!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let nt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Lt=nt!==void 0?nt.length:0,V=0;k.morphAttributes.position!==void 0&&(V=1),k.morphAttributes.normal!==void 0&&(V=2),k.morphAttributes.color!==void 0&&(V=3);let H,ht,lt,B;if(j){let Ee=Jn[j];H=Ee.vertexShader,ht=Ee.fragmentShader}else{H=x.vertexShader,ht=x.fragmentShader;let Ee=o.getVertexShaderStage(x),me=o.getFragmentShaderStage(x);o.update(x,Ee,me),lt=Ee.id,B=me.id}let $=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),dt=U.isInstancedMesh===!0,st=U.isBatchedMesh===!0,xt=!!x.map,yt=!!x.matcap,rt=!!J,mt=!!x.aoMap,pt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,he=!!x.displacementMap,Se=!!x.emissiveMap,Zt=!!x.metalnessMap,bt=!!x.roughnessMap,D=x.anisotropy>0,Ce=x.clearcoat>0,ee=x.dispersion>0,R=x.retroreflectivity>0,b=x.iridescence>0,W=x.sheen>0,q=x.transmission>0,Q=D&&!!x.anisotropyMap,ut=Ce&&!!x.clearcoatMap,gt=Ce&&!!x.clearcoatNormalMap,tt=Ce&&!!x.clearcoatRoughnessMap,et=b&&!!x.iridescenceMap,vt=b&&!!x.iridescenceThicknessMap,Pt=W&&!!x.sheenColorMap,ft=W&&!!x.sheenRoughnessMap,_t=!!x.specularMap,Ct=!!x.specularColorMap,Gt=!!x.specularIntensityMap,Qt=q&&!!x.transmissionMap,z=q&&!!x.thicknessMap,wt=!!x.gradientMap,it=!!x.alphaMap,St=x.alphaTest>0,Rt=!!x.alphaHash,ot=!!x.extensions,zt=Ln;x.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(zt=s.toneMapping);let Ot={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:H,fragmentShader:ht,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:B,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:st,batchingColor:st&&U._colorsTexture!==null,instancing:dt,instancingColor:dt&&U.instanceColor!==null,instancingMorph:dt&&U.morphTexture!==null,outputColorSpace:$===null?s.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:xt,matcap:yt,envMap:rt,envMapMode:rt&&J.mapping,envMapCubeUVHeight:X,aoMap:mt,lightMap:pt,bumpMap:Mt,normalMap:re,displacementMap:he,emissiveMap:Se,normalMapObjectSpace:re&&x.normalMapType===fu,normalMapTangentSpace:re&&x.normalMapType===xc,packedNormalMap:re&&x.normalMapType===xc&&tv(x.normalMap.format),metalnessMap:Zt,roughnessMap:bt,anisotropy:D,anisotropyMap:Q,clearcoat:Ce,clearcoatMap:ut,clearcoatNormalMap:gt,clearcoatRoughnessMap:tt,dispersion:ee,retroreflection:R,iridescence:b,iridescenceMap:et,iridescenceThicknessMap:vt,sheen:W,sheenColorMap:Pt,sheenRoughnessMap:ft,specularMap:_t,specularColorMap:Ct,specularIntensityMap:Gt,transmission:q,transmissionMap:Qt,thicknessMap:z,gradientMap:wt,opaque:x.transparent===!1&&x.blending===Ms&&x.alphaToCoverage===!1,alphaMap:it,alphaTest:St,alphaHash:Rt,combine:x.combine,mapUv:xt&&p(x.map.channel),aoMapUv:mt&&p(x.aoMap.channel),lightMapUv:pt&&p(x.lightMap.channel),bumpMapUv:Mt&&p(x.bumpMap.channel),normalMapUv:re&&p(x.normalMap.channel),displacementMapUv:he&&p(x.displacementMap.channel),emissiveMapUv:Se&&p(x.emissiveMap.channel),metalnessMapUv:Zt&&p(x.metalnessMap.channel),roughnessMapUv:bt&&p(x.roughnessMap.channel),anisotropyMapUv:Q&&p(x.anisotropyMap.channel),clearcoatMapUv:ut&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:gt&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:et&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ft&&p(x.sheenRoughnessMap.channel),specularMapUv:_t&&p(x.specularMap.channel),specularColorMapUv:Ct&&p(x.specularColorMap.channel),specularIntensityMapUv:Gt&&p(x.specularIntensityMap.channel),transmissionMapUv:Qt&&p(x.transmissionMap.channel),thicknessMapUv:z&&p(x.thicknessMap.channel),alphaMapUv:it&&p(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||D),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!k.attributes.uv&&(xt||it),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ct,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Lt,morphTextureStride:V,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:xt&&x.map.isVideoTexture===!0&&ce.getTransfer(x.map.colorSpace)===xe,decodeVideoTextureEmissive:Se&&x.emissiveMap.isVideoTexture===!0&&ce.getTransfer(x.emissiveMap.colorSpace)===xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===je,flipSided:x.side===Ae,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||st)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function m(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(g(T,x),_(T,x),T.push(s.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){let T=f[x.type],C;if(T){let P=Jn[T];C=Tu.clone(P.uniforms)}else C=x.uniforms;return C}function M(x,T){let C=u.get(T);return C!==void 0?++C.usedTimes:(C=new jg(s,T,x,i),c.push(C),u.set(T,C)),C}function S(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function y(x){o.remove(x)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:w,acquireProgram:M,releaseProgram:S,releaseShaderCache:y,programs:c,dispose:A}}function nv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function iv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function qu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Yu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,v,m,g){let _=s[t];return _===void 0?(_={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},s[t]=_):(_.id=h.id,_.object=h,_.geometry=f,_.material=p,_.materialVariant=a(h),_.groupOrder=v,_.renderOrder=h.renderOrder,_.z=m,_.group=g),t++,_}function l(h,f,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let w=o(h,f,p,v,m,g);p.transmission>0?n.push(w):p.transparent===!0?i.push(w):e.push(w)}function c(h,f,p,v,m,g){let _=o(h,f,p,v,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function u(h,f){e.length>1&&e.sort(h||iv),n.length>1&&n.sort(f||qu),i.length>1&&i.sort(f||qu)}function d(){for(let h=t,f=s.length;h<f;h++){let p=s[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function sv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Yu,s.set(n,[a])):i>=r.length?(a=new Yu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function rv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ue};break;case"SpotLight":e={position:new L,direction:new L,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function av(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ov=0;function lv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cv(s){let t=new rv,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Le,a=new Le;function o(c){let u=0,d=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,_=0,w=0,M=0,S=0,y=0,A=0,x=0,T=0,C=0;c.sort(lv);for(let U=0,G=c.length;U<G;U++){let N=c[U],k=N.color,I=N.intensity,O=N.distance,J=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ai?J=N.shadow.map.texture:J=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*I,d+=k.g*I,h+=k.b*I;else if(N.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(N.sh.coefficients[X],I);C++}else if(N.isSunLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=nt,n.sunShadowMap[p]=J;let Lt=j.getViewportCount();for(let V=0;V<Lt;V++)n.sunShadowMatrix[v+V]=j.getMatrix(V),n.sunShadowCascade[v+V]=j._cascadeData[V];v+=Lt,p++}n.sun[f]=X,f++}else if(N.isDirectionalLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.directionalShadow[m]=nt,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=N.shadow.matrix,S++}n.directional[m]=X,m++}else if(N.isSpotLight){let X=t.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(k).multiplyScalar(I),X.distance=O,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[_]=X;let j=N.shadow;if(N.map&&(n.spotLightMap[x]=N.map,x++,j.updateMatrices(N),N.castShadow&&T++),n.spotLightMatrix[_]=j.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,n.spotShadow[_]=nt,n.spotShadowMap[_]=J,A++}_++}else if(N.isRectAreaLight){let X=t.get(N);X.color.copy(k).multiplyScalar(I),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=X,w++}else if(N.isPointLight){let X=t.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let j=N.shadow,nt=e.get(N);nt.shadowIntensity=j.intensity,nt.shadowBias=j.bias,nt.shadowNormalBias=j.normalBias,nt.shadowRadius=j.radius,nt.shadowMapSize=j.mapSize,nt.shadowCameraNear=j.camera.near,nt.shadowCameraFar=j.camera.far,n.pointShadow[g]=nt,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=N.shadow.matrix,y++}n.point[g]=X,g++}else if(N.isHemisphereLight){let X=t.get(N);X.skyColor.copy(N.color).multiplyScalar(I),X.groundColor.copy(N.groundColor).multiplyScalar(I),n.hemi[M]=X,M++}}w>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==w||P.hemiLength!==M||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==y||P.numSpotShadows!==A||P.numSpotMaps!==x||P.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=w,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-T,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=w,P.hemiLength=M,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=y,P.numSpotShadows=A,P.numSpotMaps=x,P.numLightProbes=C,n.version=ov++)}function l(c,u){let d=0,h=0,f=0,p=0,v=0,m=0,g=u.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){let M=c[_];if(M.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),h++}else if(M.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let S=n.hemi[m];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Zu(s){let t=new cv(s),e=[],n=[],i=[];function r(h){d.camera=h,e.length=0,n.length=0,i.length=0}function a(h){e.push(h)}function o(h){n.push(h)}function l(h){i.push(h)}function c(){t.setup(e)}function u(h){t.setupView(e,h)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function hv(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Zu(s),t.set(i,[o])):r>=a.length?(o=new Zu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,dv=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],pv=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],$u=new Le,Mr=new L,Fc=new L;function mv(s,t,e){let n=new tr,i=new Ft,r=new Ft,a=new pe,o=new La,l=new Ua,c={},u=e.maxTextureSize,d={[He]:Ae,[Ae]:He,[je]:je},h=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:uv,fragmentShader:fv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new te;p.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hr;let g=this.type;this.render=function(y,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===Xh&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hr);let T=s.getRenderTarget(),C=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),U=s.state;U.setBlending(dn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let G=g!==this.type;G&&A.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=y.length;N<k;N++){let I=y[N],O=I.shadow;if(O===void 0){Vt("WebGLShadowMap:",I,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let J=O.getFrameExtents();i.multiply(J),r.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/J.x),i.x=r.x*J.x,O.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/J.y),i.y=r.y*J.y,O.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||G===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ys){if(I.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ze(i.x,i.y,{format:Ai,type:Dn,minFilter:ke,magFilter:ke,generateMipmaps:!1}),O.map.texture.name=I.name+".shadowMap",O.map.depthTexture=new xi(i.x,i.y,Nn),O.map.depthTexture.name=I.name+".shadowMapDepth",O.map.depthTexture.format=Wn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fe,O.map.depthTexture.magFilter=Fe}else I.isPointLight?(O.map=new Bo(i.x),O.map.depthTexture=new Ra(i.x,Un)):(O.map=new ze(i.x,i.y),O.map.depthTexture=new xi(i.x,i.y,Un)),O.map.depthTexture.name=I.name+".shadowMap",O.map.depthTexture.format=Wn,this.type===hr?(O.map.depthTexture.compareFunction=X?No:Uo,O.map.depthTexture.minFilter=ke,O.map.depthTexture.magFilter=ke):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fe,O.map.depthTexture.magFilter=Fe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let j=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();I.isPointLight!==!0&&O.updateMatrices(I,x);for(let nt=0;nt<j;nt++){let Lt=O.getCamera(nt);if(I.isPointLight){let V=O.camera,H=O.matrix,ht=I.distance||V.far;ht!==V.far&&(V.far=ht,V.updateProjectionMatrix()),Mr.setFromMatrixPosition(I.matrixWorld),V.position.copy(Mr),Fc.copy(V.position),Fc.add(dv[nt]),V.up.copy(pv[nt]),V.lookAt(Fc),V.updateMatrixWorld(),H.makeTranslation(-Mr.x,-Mr.y,-Mr.z),$u.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),O._frustum.setFromProjectionMatrix($u,V.coordinateSystem,V.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)s.setRenderTarget(O.map,nt),s.clear();else{nt===0&&(s.setRenderTarget(O.map),s.clear());let V=O.getViewport(nt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),U.viewport(a)}n=O.getFrustum(nt),M(A,x,Lt,I,this.type)}O.isPointLightShadow!==!0&&this.type===ys&&_(O,x),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(T,C,P)};function _(y,A){let x=t.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new ze(i.x,i.y,{format:Ai,type:Dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(A,null,x,h,v,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(A,null,x,f,v,null)}function w(y,A,x,T){let C=null,P=x.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)C=P;else if(C=x.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=C.uuid,G=A.uuid,N=c[U];N===void 0&&(N={},c[U]=N);let k=N[G];k===void 0&&(k=C.clone(),N[G]=k,A.addEventListener("dispose",S)),C=k}if(C.visible=A.visible,C.wireframe=A.wireframe,T===ys?C.side=A.shadowSide!==null?A.shadowSide:A.side:C.side=A.shadowSide!==null?A.shadowSide:d[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=s.properties.get(C);U.light=x}return C}function M(y,A,x,T,C){if(y.visible===!1)return;if(y.layers.test(A.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&C===ys)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,y.matrixWorld);let G=t.update(y),N=y.material;if(Array.isArray(N)){let k=G.groups;for(let I=0,O=k.length;I<O;I++){let J=k[I],X=N[J.materialIndex];if(X&&X.visible){let j=w(y,X,T,C);y.onBeforeShadow(s,y,A,x,G,j,J),s.renderBufferDirect(x,null,G,j,y,J),y.onAfterShadow(s,y,A,x,G,j,J)}}}else if(N.visible){let k=w(y,N,T,C);y.onBeforeShadow(s,y,A,x,G,k,null),s.renderBufferDirect(x,null,G,k,y,null),y.onAfterShadow(s,y,A,x,G,k,null)}}let U=y.children;for(let G=0,N=U.length;G<N;G++)M(U[G],A,x,T,C)}function S(y){y.target.removeEventListener("dispose",S);for(let x in c){let T=c[x],C=y.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function gv(s,t){function e(){let z=!1,wt=new pe,it=null,St=new pe(0,0,0,0);return{setMask:function(Rt){it!==Rt&&!z&&(s.colorMask(Rt,Rt,Rt,Rt),it=Rt)},setLocked:function(Rt){z=Rt},setClear:function(Rt,ot,zt,Ot,Ee){Ee===!0&&(Rt*=Ot,ot*=Ot,zt*=Ot),wt.set(Rt,ot,zt,Ot),St.equals(wt)===!1&&(s.clearColor(Rt,ot,zt,Ot),St.copy(wt))},reset:function(){z=!1,it=null,St.set(-1,0,0,0)}}}function n(){let z=!1,wt=!1,it=null,St=null,Rt=null;return{setReversed:function(ot){if(wt!==ot){let zt=t.get("EXT_clip_control");ot?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),wt=ot;let Ot=Rt;Rt=null,this.setClear(Ot)}},getReversed:function(){return wt},setTest:function(ot){ot?$(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(ot){it!==ot&&!z&&(s.depthMask(ot),it=ot)},setFunc:function(ot){if(wt&&(ot=Su[ot]),St!==ot){switch(ot){case ca:s.depthFunc(s.NEVER);break;case ha:s.depthFunc(s.ALWAYS);break;case ua:s.depthFunc(s.LESS);break;case ps:s.depthFunc(s.LEQUAL);break;case fa:s.depthFunc(s.EQUAL);break;case da:s.depthFunc(s.GEQUAL);break;case pa:s.depthFunc(s.GREATER);break;case ma:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=ot}},setLocked:function(ot){z=ot},setClear:function(ot){Rt!==ot&&(Rt=ot,wt&&(ot=1-ot),s.clearDepth(ot))},reset:function(){z=!1,it=null,St=null,Rt=null,wt=!1}}}function i(){let z=!1,wt=null,it=null,St=null,Rt=null,ot=null,zt=null,Ot=null,Ee=null;return{setTest:function(me){z||(me?$(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(me){wt!==me&&!z&&(s.stencilMask(me),wt=me)},setFunc:function(me,Tn,zn){(it!==me||St!==Tn||Rt!==zn)&&(s.stencilFunc(me,Tn,zn),it=me,St=Tn,Rt=zn)},setOp:function(me,Tn,zn){(ot!==me||zt!==Tn||Ot!==zn)&&(s.stencilOp(me,Tn,zn),ot=me,zt=Tn,Ot=zn)},setLocked:function(me){z=me},setClear:function(me){Ee!==me&&(s.clearStencil(me),Ee=me)},reset:function(){z=!1,wt=null,it=null,St=null,Rt=null,ot=null,zt=null,Ot=null,Ee=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,S=null,y=null,A=null,x=new ue(0,0,0),T=0,C=!1,P=null,U=null,G=null,N=null,k=null,I=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=J>=1):X.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=J>=2);let j=null,nt={},Lt=s.getParameter(s.SCISSOR_BOX),V=s.getParameter(s.VIEWPORT),H=new pe().fromArray(Lt),ht=new pe().fromArray(V);function lt(z,wt,it,St){let Rt=new Uint8Array(4),ot=s.createTexture();s.bindTexture(z,ot),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<it;zt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(wt,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Rt):s.texImage2D(wt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Rt);return ot}let B={};B[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),B[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),B[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),B[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(s.DEPTH_TEST),a.setFunc(ps),Mt(!1),re(Kl),$(s.CULL_FACE),mt(dn);function $(z){u[z]!==!0&&(s.enable(z),u[z]=!0)}function ct(z){u[z]!==!1&&(s.disable(z),u[z]=!1)}function dt(z,wt){return h[z]!==wt?(s.bindFramebuffer(z,wt),h[z]=wt,z===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=wt),z===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=wt),!0):!1}function st(z,wt){let it=p,St=!1;if(z){it=f.get(wt),it===void 0&&(it=[],f.set(wt,it));let Rt=z.textures;if(it.length!==Rt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let ot=0,zt=Rt.length;ot<zt;ot++)it[ot]=s.COLOR_ATTACHMENT0+ot;it.length=Rt.length,St=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,St=!0);St&&s.drawBuffers(it)}function xt(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let yt={[Wi]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Yh]:s.FUNC_REVERSE_SUBTRACT};yt[Zh]=s.MIN,yt[$h]=s.MAX;let rt={[Jh]:s.ZERO,[Qe]:s.ONE,[Kh]:s.SRC_COLOR,[ec]:s.SRC_ALPHA,[iu]:s.SRC_ALPHA_SATURATE,[eu]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[jh]:s.ONE_MINUS_SRC_COLOR,[an]:s.ONE_MINUS_SRC_ALPHA,[nu]:s.ONE_MINUS_DST_COLOR,[tu]:s.ONE_MINUS_DST_ALPHA,[su]:s.CONSTANT_COLOR,[ru]:s.ONE_MINUS_CONSTANT_COLOR,[au]:s.CONSTANT_ALPHA,[ou]:s.ONE_MINUS_CONSTANT_ALPHA};function mt(z,wt,it,St,Rt,ot,zt,Ot,Ee,me){if(z===dn){m===!0&&(ct(s.BLEND),m=!1);return}if(m===!1&&($(s.BLEND),m=!0),z!==rn){if(z!==g||me!==C){if((_!==Wi||S!==Wi)&&(s.blendEquation(s.FUNC_ADD),_=Wi,S=Wi),me)switch(z){case Ms:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFunc(s.ONE,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:qt("WebGLState: Invalid blending: ",z);break}else switch(z){case Ms:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case jl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ql:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",z);break}w=null,M=null,y=null,A=null,x.set(0,0,0),T=0,g=z,C=me}return}Rt=Rt||wt,ot=ot||it,zt=zt||St,(wt!==_||Rt!==S)&&(s.blendEquationSeparate(yt[wt],yt[Rt]),_=wt,S=Rt),(it!==w||St!==M||ot!==y||zt!==A)&&(s.blendFuncSeparate(rt[it],rt[St],rt[ot],rt[zt]),w=it,M=St,y=ot,A=zt),(Ot.equals(x)===!1||Ee!==T)&&(s.blendColor(Ot.r,Ot.g,Ot.b,Ee),x.copy(Ot),T=Ee),g=z,C=!1}function pt(z,wt){z.side===je?ct(s.CULL_FACE):$(s.CULL_FACE);let it=z.side===Ae;wt&&(it=!it),Mt(it),z.blending===Ms&&z.transparent===!1?mt(dn):mt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let St=z.stencilWrite;o.setTest(St),St&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Se(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(z){P!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),P=z)}function re(z){z!==Gh?($(s.CULL_FACE),z!==U&&(z===Kl?s.cullFace(s.BACK):z===Wh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),U=z}function he(z){z!==G&&(O&&s.lineWidth(z),G=z)}function Se(z,wt,it){z?($(s.POLYGON_OFFSET_FILL),(N!==wt||k!==it)&&(N=wt,k=it,a.getReversed()&&(wt=-wt),s.polygonOffset(wt,it))):ct(s.POLYGON_OFFSET_FILL)}function Zt(z){z?$(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function bt(z){z===void 0&&(z=s.TEXTURE0+I-1),j!==z&&(s.activeTexture(z),j=z)}function D(z,wt,it){it===void 0&&(j===null?it=s.TEXTURE0+I-1:it=j);let St=nt[it];St===void 0&&(St={type:void 0,texture:void 0},nt[it]=St),(St.type!==z||St.texture!==wt)&&(j!==it&&(s.activeTexture(it),j=it),s.bindTexture(z,wt||B[z]),St.type=z,St.texture=wt)}function Ce(){let z=nt[j];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function R(){try{s.compressedTexImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function b(){try{s.texSubImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function W(){try{s.texSubImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function Q(){try{s.compressedTexSubImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function ut(){try{s.texStorage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function gt(){try{s.texStorage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function tt(){try{s.texImage2D(...arguments)}catch(z){qt("WebGLState:",z)}}function et(){try{s.texImage3D(...arguments)}catch(z){qt("WebGLState:",z)}}function vt(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function Pt(z,wt){d[z]!==wt&&(s.pixelStorei(z,wt),d[z]=wt)}function ft(z){H.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),H.copy(z))}function _t(z){ht.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),ht.copy(z))}function Ct(z,wt){let it=c.get(wt);it===void 0&&(it=new WeakMap,c.set(wt,it));let St=it.get(z);St===void 0&&(St=s.getUniformBlockIndex(wt,z.name),it.set(z,St))}function Gt(z,wt){let St=c.get(wt).get(z);l.get(wt)!==St&&(s.uniformBlockBinding(wt,St,z.__bindingPointIndex),l.set(wt,St))}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,nt={},h={},f=new WeakMap,p=[],v=null,m=!1,g=null,_=null,w=null,M=null,S=null,y=null,A=null,x=new ue(0,0,0),T=0,C=!1,P=null,U=null,G=null,N=null,k=null,H.set(0,0,s.canvas.width,s.canvas.height),ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:ct,bindFramebuffer:dt,drawBuffers:st,useProgram:xt,setBlending:mt,setMaterial:pt,setFlipSided:Mt,setCullFace:re,setLineWidth:he,setPolygonOffset:Se,setScissorTest:Zt,activeTexture:bt,bindTexture:D,unbindTexture:Ce,compressedTexImage2D:ee,compressedTexImage3D:R,texImage2D:tt,texImage3D:et,pixelStorei:Pt,getParameter:vt,updateUBOMapping:Ct,uniformBlockBinding:Gt,texStorage2D:ut,texStorage3D:gt,texSubImage2D:b,texSubImage3D:W,compressedTexSubImage2D:q,compressedTexSubImage3D:Q,scissor:ft,viewport:_t,reset:Qt}}function vv(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,d=new Set,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(R,b){return p?new OffscreenCanvas(R,b):Zs("canvas")}function m(R,b,W){let q=1,Q=ee(R);if((Q.width>W||Q.height>W)&&(q=W/Math.max(Q.width,Q.height)),q<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(q*Q.width),gt=Math.floor(q*Q.height);h===void 0&&(h=v(ut,gt));let tt=b?v(ut,gt):h;return tt.width=ut,tt.height=gt,tt.getContext("2d").drawImage(R,0,0,ut,gt),Vt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ut+"x"+gt+")."),tt}else return"data"in R&&Vt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function g(R){return R.generateMipmaps}function _(R){s.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(R,b,W,q,Q,ut=!1){if(R!==null){if(s[R]!==void 0)return s[R];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;q&&(gt=t.get("EXT_texture_norm16"),gt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=b;if(b===s.RED&&(W===s.FLOAT&&(tt=s.R32F),W===s.HALF_FLOAT&&(tt=s.R16F),W===s.UNSIGNED_BYTE&&(tt=s.R8),W===s.UNSIGNED_SHORT&&gt&&(tt=gt.R16_EXT),W===s.SHORT&&gt&&(tt=gt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.R8UI),W===s.UNSIGNED_SHORT&&(tt=s.R16UI),W===s.UNSIGNED_INT&&(tt=s.R32UI),W===s.BYTE&&(tt=s.R8I),W===s.SHORT&&(tt=s.R16I),W===s.INT&&(tt=s.R32I)),b===s.RG&&(W===s.FLOAT&&(tt=s.RG32F),W===s.HALF_FLOAT&&(tt=s.RG16F),W===s.UNSIGNED_BYTE&&(tt=s.RG8),W===s.UNSIGNED_SHORT&&gt&&(tt=gt.RG16_EXT),W===s.SHORT&&gt&&(tt=gt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RG8UI),W===s.UNSIGNED_SHORT&&(tt=s.RG16UI),W===s.UNSIGNED_INT&&(tt=s.RG32UI),W===s.BYTE&&(tt=s.RG8I),W===s.SHORT&&(tt=s.RG16I),W===s.INT&&(tt=s.RG32I)),b===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),W===s.UNSIGNED_INT&&(tt=s.RGB32UI),W===s.BYTE&&(tt=s.RGB8I),W===s.SHORT&&(tt=s.RGB16I),W===s.INT&&(tt=s.RGB32I)),b===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),W===s.UNSIGNED_INT&&(tt=s.RGBA32UI),W===s.BYTE&&(tt=s.RGBA8I),W===s.SHORT&&(tt=s.RGBA16I),W===s.INT&&(tt=s.RGBA32I)),b===s.RGB&&(W===s.UNSIGNED_SHORT&&gt&&(tt=gt.RGB16_EXT),W===s.SHORT&&gt&&(tt=gt.RGB16_SNORM_EXT),W===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),W===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),b===s.RGBA){let et=ut?qs:ce.getTransfer(Q);W===s.FLOAT&&(tt=s.RGBA32F),W===s.HALF_FLOAT&&(tt=s.RGBA16F),W===s.UNSIGNED_BYTE&&(tt=et===xe?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT&&gt&&(tt=gt.RGBA16_EXT),W===s.SHORT&&gt&&(tt=gt.RGBA16_SNORM_EXT),W===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function S(R,b){let W;return R?b===null||b===Un||b===ws?W=s.DEPTH24_STENCIL8:b===Nn?W=s.DEPTH32F_STENCIL8:b===bs&&(W=s.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Un||b===ws?W=s.DEPTH_COMPONENT24:b===Nn?W=s.DEPTH_COMPONENT32F:b===bs&&(W=s.DEPTH_COMPONENT16),W}function y(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==ke?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),T(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&d.delete(b)}function x(R){let b=R.target;b.removeEventListener("dispose",x),P(b)}function T(R){let b=n.get(R);if(b.__webglInit===void 0)return;let W=R.source,q=f.get(W);if(q){let Q=q[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&C(R),Object.keys(q).length===0&&f.delete(W)}n.remove(R)}function C(R){let b=n.get(R);s.deleteTexture(b.__webglTexture);let W=R.source,q=f.get(W);delete q[b.__cacheKey],a.memory.textures--}function P(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(b.__webglFramebuffer[q]))for(let Q=0;Q<b.__webglFramebuffer[q].length;Q++)s.deleteFramebuffer(b.__webglFramebuffer[q][Q]);else s.deleteFramebuffer(b.__webglFramebuffer[q]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[q])}else{if(Array.isArray(b.__webglFramebuffer))for(let q=0;q<b.__webglFramebuffer.length;q++)s.deleteFramebuffer(b.__webglFramebuffer[q]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let q=0;q<b.__webglColorRenderbuffer.length;q++)b.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[q]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=R.textures;for(let q=0,Q=W.length;q<Q;q++){let ut=n.get(W[q]);ut.__webglTexture&&(s.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(W[q])}n.remove(R)}let U=0;function G(){U=0}function N(){return U}function k(R){U=R}function I(){let R=U;return R>=i.maxTextures&&Vt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+i.maxTextures),U+=1,R}function O(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function J(R,b){let W=n.get(R);if(R.isVideoTexture&&D(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&W.__version!==R.version){let q=R.image;if(q===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{ct(W,R,b);return}}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+b)}function X(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ct(W,R,b);return}else R.isExternalTexture&&(W.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+b)}function j(R,b){let W=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){ct(W,R,b);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+b)}function nt(R,b){let W=n.get(R);if(R.isCubeDepthTexture!==!0&&R.version>0&&W.__version!==R.version){dt(W,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+b)}let Lt={[ga]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[va]:s.MIRRORED_REPEAT},V={[Fe]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[fr]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[Ei]:s.LINEAR_MIPMAP_LINEAR},H={[pu]:s.NEVER,[_u]:s.ALWAYS,[mu]:s.LESS,[Uo]:s.LEQUAL,[gu]:s.EQUAL,[No]:s.GEQUAL,[vu]:s.GREATER,[xu]:s.NOTEQUAL};function ht(R,b){if(b.type===Nn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ke||b.magFilter===$a||b.magFilter===fr||b.magFilter===Ei||b.minFilter===ke||b.minFilter===$a||b.minFilter===fr||b.minFilter===Ei)&&Vt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Lt[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Lt[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Lt[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,V[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,H[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fe||b.minFilter!==fr&&b.minFilter!==Ei||b.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function lt(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let q=b.source,Q=f.get(q);Q===void 0&&(Q={},f.set(q,Q));let ut=O(b);if(ut!==R.__cacheKey){Q[ut]===void 0&&(Q[ut]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Q[ut].usedTimes++;let gt=Q[R.__cacheKey];gt!==void 0&&(Q[R.__cacheKey].usedTimes--,gt.usedTimes===0&&C(b)),R.__cacheKey=ut,R.__webglTexture=Q[ut].texture}return W}function B(R,b,W){return Math.floor(Math.floor(R/W)/b)}function $(R,b,W,q){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,W,q,b.data);else{ut.sort((Pt,ft)=>Pt.start-ft.start);let gt=0;for(let Pt=1;Pt<ut.length;Pt++){let ft=ut[gt],_t=ut[Pt],Ct=ft.start+ft.count,Gt=B(_t.start,b.width,4),Qt=B(ft.start,b.width,4);_t.start<=Ct+1&&Gt===Qt&&B(_t.start+_t.count-1,b.width,4)===Gt?ft.count=Math.max(ft.count,_t.start+_t.count-ft.start):(++gt,ut[gt]=_t)}ut.length=gt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),vt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Pt=0,ft=ut.length;Pt<ft;Pt++){let _t=ut[Pt],Ct=Math.floor(_t.start/4),Gt=Math.ceil(_t.count/4),Qt=Ct%b.width,z=Math.floor(Ct/b.width),wt=Gt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Qt),e.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Qt,z,wt,it,W,q,b.data)}R.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt)}}function ct(R,b,W){let q=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(q=s.TEXTURE_3D);let Q=lt(R,b),ut=b.source;e.bindTexture(q,R.__webglTexture,s.TEXTURE0+W);let gt=n.get(ut);if(ut.version!==gt.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let it=ce.getPrimaries(ce.workingColorSpace),St=b.colorSpace===li?null:ce.getPrimaries(b.colorSpace),Rt=b.colorSpace===li||it===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let et=m(b.image,!1,i.maxTextureSize);et=Ce(b,et);let vt=r.convert(b.format,b.colorSpace),Pt=r.convert(b.type),ft=M(b.internalFormat,vt,Pt,b.normalized,b.colorSpace,b.isVideoTexture);ht(q,b);let _t,Ct=b.mipmaps,Gt=b.isVideoTexture!==!0,Qt=gt.__version===void 0||Q===!0,z=ut.dataReady,wt=y(b,et);if(b.isDepthTexture)ft=S(b.format===Ti,b.type),Qt&&(Gt?e.texStorage2D(s.TEXTURE_2D,1,ft,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,ft,et.width,et.height,0,vt,Pt,null));else if(b.isDataTexture)if(Ct.length>0){Gt&&Qt&&e.texStorage2D(s.TEXTURE_2D,wt,ft,Ct[0].width,Ct[0].height);for(let it=0,St=Ct.length;it<St;it++)_t=Ct[it],Gt?z&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,_t.width,_t.height,vt,Pt,_t.data):e.texImage2D(s.TEXTURE_2D,it,ft,_t.width,_t.height,0,vt,Pt,_t.data);b.generateMipmaps=!1}else Gt?(Qt&&e.texStorage2D(s.TEXTURE_2D,wt,ft,et.width,et.height),z&&$(b,et,vt,Pt)):e.texImage2D(s.TEXTURE_2D,0,ft,et.width,et.height,0,vt,Pt,et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Gt&&Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,ft,Ct[0].width,Ct[0].height,et.depth);for(let it=0,St=Ct.length;it<St;it++)if(_t=Ct[it],b.format!==wn)if(vt!==null)if(Gt){if(z)if(b.layerUpdates.size>0){let Rt=Ec(_t.width,_t.height,b.format,b.type);for(let ot of b.layerUpdates){let zt=_t.data.subarray(ot*Rt/_t.data.BYTES_PER_ELEMENT,(ot+1)*Rt/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,ot,_t.width,_t.height,1,vt,zt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,_t.width,_t.height,et.depth,vt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,ft,_t.width,_t.height,et.depth,0,_t.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Gt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,_t.width,_t.height,et.depth,vt,Pt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,ft,_t.width,_t.height,et.depth,0,vt,Pt,_t.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Gt&&Qt&&e.texStorage2D(s.TEXTURE_2D,wt,ft,Ct[0].width,Ct[0].height);for(let it=0,St=Ct.length;it<St;it++)_t=Ct[it],b.format!==wn?vt!==null?Gt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,_t.width,_t.height,vt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,it,ft,_t.width,_t.height,0,_t.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Gt?z&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,_t.width,_t.height,vt,Pt,_t.data):e.texImage2D(s.TEXTURE_2D,it,ft,_t.width,_t.height,0,vt,Pt,_t.data)}else if(b.isDataArrayTexture)if(Gt){if(Qt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,wt,ft,et.width,et.height,et.depth),z)if(b.layerUpdates.size>0){let it=Ec(et.width,et.height,b.format,b.type);for(let St of b.layerUpdates){let Rt=et.data.subarray(St*it/et.data.BYTES_PER_ELEMENT,(St+1)*it/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,St,et.width,et.height,1,vt,Pt,Rt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,vt,Pt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ft,et.width,et.height,et.depth,0,vt,Pt,et.data);else if(b.isData3DTexture)Gt?(Qt&&e.texStorage3D(s.TEXTURE_3D,wt,ft,et.width,et.height,et.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,vt,Pt,et.data)):e.texImage3D(s.TEXTURE_3D,0,ft,et.width,et.height,et.depth,0,vt,Pt,et.data);else if(b.isFramebufferTexture){if(Qt)if(Gt)e.texStorage2D(s.TEXTURE_2D,wt,ft,et.width,et.height);else{let it=et.width,St=et.height;for(let Rt=0;Rt<wt;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,ft,it,St,0,vt,Pt,null),it>>=1,St>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let it=s.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),et.parentNode!==it){it.appendChild(et),d.add(b),it.onpaint=St=>{let Rt=St.changedElements;for(let ot of d)Rt.includes(ot.image)&&(ot.needsUpdate=!0)},it.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,et);else{let Rt=s.RGBA,ot=s.RGBA,zt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Rt,ot,zt,et)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(Gt&&Qt){let it=ee(Ct[0]);e.texStorage2D(s.TEXTURE_2D,wt,ft,it.width,it.height)}for(let it=0,St=Ct.length;it<St;it++)_t=Ct[it],Gt?z&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,vt,Pt,_t):e.texImage2D(s.TEXTURE_2D,it,ft,vt,Pt,_t);b.generateMipmaps=!1}else if(Gt){if(Qt){let it=ee(et);e.texStorage2D(s.TEXTURE_2D,wt,ft,it.width,it.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Pt,et)}else e.texImage2D(s.TEXTURE_2D,0,ft,vt,Pt,et);g(b)&&_(q),gt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function dt(R,b,W){if(b.image.length!==6)return;let q=lt(R,b),Q=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);let ut=n.get(Q);if(Q.version!==ut.__version||q===!0){e.activeTexture(s.TEXTURE0+W);let gt=ce.getPrimaries(ce.workingColorSpace),tt=b.colorSpace===li?null:ce.getPrimaries(b.colorSpace),et=b.colorSpace===li||gt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let vt=b.isCompressedTexture||b.image[0].isCompressedTexture,Pt=b.image[0]&&b.image[0].isDataTexture,ft=[];for(let ot=0;ot<6;ot++)!vt&&!Pt?ft[ot]=m(b.image[ot],!0,i.maxCubemapSize):ft[ot]=Pt?b.image[ot].image:b.image[ot],ft[ot]=Ce(b,ft[ot]);let _t=ft[0],Ct=r.convert(b.format,b.colorSpace),Gt=r.convert(b.type),Qt=M(b.internalFormat,Ct,Gt,b.normalized,b.colorSpace),z=b.isVideoTexture!==!0,wt=ut.__version===void 0||q===!0,it=Q.dataReady,St=y(b,_t);ht(s.TEXTURE_CUBE_MAP,b);let Rt;if(vt){z&&wt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Qt,_t.width,_t.height);for(let ot=0;ot<6;ot++){Rt=ft[ot].mipmaps;for(let zt=0;zt<Rt.length;zt++){let Ot=Rt[zt];b.format!==wn?Ct!==null?z?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Ot.width,Ot.height,Ct,Ot.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Qt,Ot.width,Ot.height,0,Ot.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Ot.width,Ot.height,Ct,Gt,Ot.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Qt,Ot.width,Ot.height,0,Ct,Gt,Ot.data)}}}else{if(Rt=b.mipmaps,z&&wt){Rt.length>0&&St++;let ot=ee(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,Qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(Pt){z?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ft[ot].width,ft[ot].height,Ct,Gt,ft[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,ft[ot].width,ft[ot].height,0,Ct,Gt,ft[ot].data);for(let zt=0;zt<Rt.length;zt++){let Ee=Rt[zt].image[ot].image;z?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,Ee.width,Ee.height,Ct,Gt,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Qt,Ee.width,Ee.height,0,Ct,Gt,Ee.data)}}else{z?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ct,Gt,ft[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Qt,Ct,Gt,ft[ot]);for(let zt=0;zt<Rt.length;zt++){let Ot=Rt[zt];z?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,Ct,Gt,Ot.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Qt,Ct,Gt,Ot.image[ot])}}}g(b)&&_(s.TEXTURE_CUBE_MAP),ut.__version=Q.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,W,q,Q,ut){let gt=r.convert(W.format,W.colorSpace),tt=r.convert(W.type),et=M(W.internalFormat,gt,tt,W.normalized,W.colorSpace),vt=n.get(b),Pt=n.get(W);if(Pt.__renderTarget=b,!vt.__hasExternalTextures){let ft=Math.max(1,b.width>>ut),_t=Math.max(1,b.height>>ut);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ut,et,ft,_t,b.depth,0,gt,tt,null):e.texImage2D(Q,ut,et,ft,_t,0,gt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Q,Pt.__webglTexture,0,Zt(b)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Q,Pt.__webglTexture,ut),e.bindFramebuffer(s.FRAMEBUFFER,null)}function xt(R,b,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){let q=b.depthTexture,Q=q&&q.isDepthTexture?q.type:null,ut=S(b.stencilBuffer,Q),gt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt(b),ut,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt(b),ut,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ut,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,R)}else{let q=b.textures;for(let Q=0;Q<q.length;Q++){let ut=q[Q],gt=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),et=M(ut.internalFormat,gt,tt,ut.normalized,ut.colorSpace);bt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt(b),et,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt(b),et,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,et,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yt(R,b,W){let q=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(b.depthTexture);if(Q.__renderTarget=b,(!Q.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q){if(Q.__webglInit===void 0&&(Q.__webglInit=!0,b.depthTexture.addEventListener("dispose",A)),Q.__webglTexture===void 0){Q.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),ht(s.TEXTURE_CUBE_MAP,b.depthTexture);let vt=r.convert(b.depthTexture.format),Pt=r.convert(b.depthTexture.type),ft;b.depthTexture.format===Wn?ft=s.DEPTH_COMPONENT24:b.depthTexture.format===Ti&&(ft=s.DEPTH24_STENCIL8);for(let _t=0;_t<6;_t++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ft,b.width,b.height,0,vt,Pt,null)}}else J(b.depthTexture,0);let ut=Q.__webglTexture,gt=Zt(b),tt=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+W:s.TEXTURE_2D,et=b.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===Wn)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,tt,ut,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,et,tt,ut,0);else if(b.depthTexture.format===Ti)bt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,tt,ut,0,gt):s.framebufferTexture2D(s.FRAMEBUFFER,et,tt,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function rt(R){let b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let q=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),q){let Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,q.removeEventListener("dispose",Q)};q.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=q}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let q=0;q<6;q++)yt(b.__webglFramebuffer[q],R,q);else{let q=R.texture.mipmaps;q&&q.length>0?yt(b.__webglFramebuffer[0],R,0):yt(b.__webglFramebuffer,R,0)}else if(W){b.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[q]),b.__webglDepthbuffer[q]===void 0)b.__webglDepthbuffer[q]=s.createRenderbuffer(),xt(b.__webglDepthbuffer[q],R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ut)}}else{let q=R.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),xt(b.__webglDepthbuffer,R,!1);else{let Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ut)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function mt(R,b,W){let q=n.get(R);b!==void 0&&st(q.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&rt(R)}function pt(R){let b=R.texture,W=n.get(R),q=n.get(b);R.addEventListener("dispose",x);let Q=R.textures,ut=R.isWebGLCubeRenderTarget===!0,gt=Q.length>1;if(gt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=b.version,a.memory.textures++),ut){W.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[tt]=[];for(let et=0;et<b.mipmaps.length;et++)W.__webglFramebuffer[tt][et]=s.createFramebuffer()}else W.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let tt=0;tt<b.mipmaps.length;tt++)W.__webglFramebuffer[tt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(gt)for(let tt=0,et=Q.length;tt<et;tt++){let vt=n.get(Q[tt]);vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let tt=0;tt<Q.length;tt++){let et=Q[tt];W.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[tt]);let vt=r.convert(et.format,et.colorSpace),Pt=r.convert(et.type),ft=M(et.internalFormat,vt,Pt,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),_t=Zt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,ft,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,W.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ut){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),ht(s.TEXTURE_CUBE_MAP,b);for(let tt=0;tt<6;tt++)if(b.mipmaps&&b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)st(W.__webglFramebuffer[tt][et],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else st(W.__webglFramebuffer[tt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(b)&&_(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let tt=0,et=Q.length;tt<et;tt++){let vt=Q[tt],Pt=n.get(vt),ft=s.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Pt.__webglTexture),ht(ft,vt),st(W.__webglFramebuffer,R,vt,s.COLOR_ATTACHMENT0+tt,ft,0),g(vt)&&_(ft)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,q.__webglTexture),ht(tt,b),b.mipmaps&&b.mipmaps.length>0)for(let et=0;et<b.mipmaps.length;et++)st(W.__webglFramebuffer[et],R,b,s.COLOR_ATTACHMENT0,tt,et);else st(W.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,tt,0);g(b)&&_(tt),e.unbindTexture()}R.depthBuffer&&rt(R)}function Mt(R){let b=R.textures;for(let W=0,q=b.length;W<q;W++){let Q=b[W];if(g(Q)){let ut=w(R),gt=n.get(Q).__webglTexture;e.bindTexture(ut,gt),_(ut),e.unbindTexture()}}}let re=[],he=[];function Se(R){if(R.samples>0){if(bt(R)===!1){let b=R.textures,W=R.width,q=R.height,Q=s.COLOR_BUFFER_BIT,ut=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=n.get(R),tt=b.length>1;if(tt)for(let vt=0;vt<b.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer);let et=R.texture.mipmaps;et&&et.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let vt=0;vt<b.length;vt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);let Pt=n.get(b[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Pt,0)}s.blitFramebuffer(0,0,W,q,0,0,W,q,Q,s.NEAREST),l===!0&&(re.length=0,he.length=0,re.push(s.COLOR_ATTACHMENT0+vt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&(re.push(ut),he.push(ut),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,he)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let vt=0;vt<b.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);let Pt=n.get(b[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Pt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Zt(R){return Math.min(i.maxSamples,R.samples)}function bt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function D(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ce(R,b){let W=R.colorSpace,q=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==Gi&&W!==li&&(ce.getTransfer(W)===xe?(q!==wn||Q!==_n)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",W)),b}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=G,this.getTextureUnits=N,this.setTextureUnits=k,this.setTexture2D=J,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=nt,this.rebindTextures=mt,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=rt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=bt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function xv(s,t){function e(n,i=li){let r,a=ce.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===Ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return s.BYTE;if(n===fc)return s.SHORT;if(n===bs)return s.UNSIGNED_SHORT;if(n===Ja)return s.INT;if(n===Un)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===mc)return s.ALPHA;if(n===gc)return s.RGB;if(n===wn)return s.RGBA;if(n===Wn)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===vc)return s.RED;if(n===Qa)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===to)return s.RG_INTEGER;if(n===eo)return s.RGBA_INTEGER;if(n===dr||n===pr||n===mr||n===gr)if(a===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===ho||n===vr||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vr)return r.COMPRESSED_RG11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===bo||n===wo||n===So||n===Eo||n===To)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===bo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===So)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Ro||n===Co)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Io||n===xr||n===Lo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bt({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new Ne(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends Xn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Wc,g={},_=e.getContextAttributes(),w=null,M=null,S=[],y=[],A=new Ft,x=null,T=null,C=new _e;C.viewport=new pe;let P=new _e;P.viewport=new pe;let U=[C,P],G=new Xa,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let $=S[B];return $===void 0&&($=new vs,S[B]=$),$.getTargetRaySpace()},this.getControllerGrip=function(B){let $=S[B];return $===void 0&&($=new vs,S[B]=$),$.getGripSpace()},this.getHand=function(B){let $=S[B];return $===void 0&&($=new vs,S[B]=$),$.getHandSpace()};function I(B){let $=y.indexOf(B.inputSource);if($===-1)return;let ct=S[$];ct!==void 0&&(ct.update(B.inputSource,B.frame,c||a),ct.dispatchEvent({type:B.type,data:B.inputSource}))}function O(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",J);for(let B=0;B<S.length;B++){let $=y[B];$!==null&&(y[B]=null,S[B].disconnect($))}N=null,k=null,m.reset();for(let B in g)delete g[B];if(t.setRenderTarget(w),f=null,h=null,d=null,i=null,M=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),T!==null){let B=T.camera;B.fov=T.fov,B.zoom=T.zoom,B.updateProjectionMatrix(),T=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(B){if(i=B,i!==null){if(w=t.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",O),i.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,dt=null,st=null;_.depth&&(st=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Ti:Wn,dt=_.stencil?ws:Un);let xt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(xt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new ze(h.textureWidth,h.textureHeight,{format:wn,type:_n,depthTexture:new xi(h.textureWidth,h.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ze(f.framebufferWidth,f.framebufferHeight,{format:wn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(B){for(let $=0;$<B.removed.length;$++){let ct=B.removed[$],dt=y.indexOf(ct);dt>=0&&(y[dt]=null,S[dt].disconnect(ct))}for(let $=0;$<B.added.length;$++){let ct=B.added[$],dt=y.indexOf(ct);if(dt===-1){for(let xt=0;xt<S.length;xt++)if(xt>=y.length){y.push(ct),dt=xt;break}else if(y[xt]===null){y[xt]=ct,dt=xt;break}if(dt===-1)break}let st=S[dt];st&&st.connect(ct)}}let X=new L,j=new L;function nt(B,$,ct){X.setFromMatrixPosition($.matrixWorld),j.setFromMatrixPosition(ct.matrixWorld);let dt=X.distanceTo(j),st=$.projectionMatrix.elements,xt=ct.projectionMatrix.elements,yt=st[14]/(st[10]-1),rt=st[14]/(st[10]+1),mt=(st[9]+1)/st[5],pt=(st[9]-1)/st[5],Mt=(st[8]-1)/st[0],re=(xt[8]+1)/xt[0],he=yt*Mt,Se=yt*re,Zt=dt/(-Mt+re),bt=Zt*-Mt;if($.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(bt),B.translateZ(Zt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),st[10]===-1)B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let D=yt+Zt,Ce=rt+Zt,ee=he-bt,R=Se+(dt-bt),b=mt*rt/Ce*D,W=pt*rt/Ce*D;B.projectionMatrix.makePerspective(ee,R,b,W,D,Ce),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function Lt(B,$){$===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices($.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(i===null)return;let $=B.near,ct=B.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),G.near=P.near=C.near=$,G.far=P.far=C.far=ct,(N!==G.near||k!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),N=G.near,k=G.far),G.layers.mask=B.layers.mask|6,C.layers.mask=G.layers.mask&-5,P.layers.mask=G.layers.mask&-3;let dt=B.parent,st=G.cameras;Lt(G,dt);for(let xt=0;xt<st.length;xt++)Lt(st[xt],dt);st.length===2?nt(G,C,P):G.projectionMatrix.copy(C.projectionMatrix),T===null&&B.isPerspectiveCamera&&(T={camera:B,fov:B.fov,zoom:B.zoom}),V(B,G,dt)};function V(B,$,ct){ct===null?B.matrix.copy($.matrixWorld):(B.matrix.copy(ct.matrixWorld),B.matrix.invert(),B.matrix.multiply($.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy($.projectionMatrix),B.projectionMatrixInverse.copy($.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=_a*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(B){l=B,h!==null&&(h.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(B){return g[B]};let H=null;function ht(B,$){if(u=$.getViewerPose(c||a),p=$,u!==null){let ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let dt=!1;ct.length!==G.cameras.length&&(G.cameras.length=0,dt=!0);for(let rt=0;rt<ct.length;rt++){let mt=ct[rt],pt=null;if(f!==null)pt=f.getViewport(mt);else{let re=d.getViewSubImage(h,mt);pt=re.viewport,rt===0&&(t.setRenderTargetTextures(M,re.colorTexture,re.depthStencilTexture),t.setRenderTarget(M))}let Mt=U[rt];Mt===void 0&&(Mt=new _e,Mt.layers.enable(rt),Mt.viewport=new pe,U[rt]=Mt),Mt.matrix.fromArray(mt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(mt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(pt.x,pt.y,pt.width,pt.height),rt===0&&(G.matrix.copy(Mt.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),dt===!0&&G.cameras.push(Mt)}let st=i.enabledFeatures;if(st&&st.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let rt=d.getDepthInformation(ct[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,i.renderState)}if(st&&st.includes("camera-access")&&v){t.state.unbindTexture(),d=n.getBinding();for(let rt=0;rt<ct.length;rt++){let mt=ct[rt].camera;if(mt){let pt=g[mt];pt||(pt=new ir,g[mt]=pt);let Mt=d.getCameraImage(mt);pt.sourceTexture=Mt}}}}for(let ct=0;ct<S.length;ct++){let dt=y[ct],st=S[ct];dt!==null&&st!==void 0&&st.update(dt,$,c||a)}H&&H(B,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),p=null}let lt=new Ju;lt.setAnimationLoop(ht),this.setAnimationLoop=function(B){H=B},this.dispose=function(){}}},Mv=new Le,nf=new $t;nf.set(-1,0,0,0,1,0,0,0,1);function bv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,w,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ae&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ae&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),w=_.envMap,M=_.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=w*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ae&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function wv(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function c(M,S){let y=i[M.id];y===void 0&&(m(M),y=u(M),i[M.id]=y,M.addEventListener("dispose",_));let A=S.program;n.updateUBOMapping(M,A);let x=t.render.frame;r[M.id]!==x&&(h(M),r[M.id]=x)}function u(M){let S=d();M.__bindingPointIndex=S;let y=s.createBuffer(),A=M.__size,x=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,y),y}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return qt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let S=i[M.id],y=M.uniforms,A=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let x=0,T=y.length;x<T;x++){let C=y[x];if(Array.isArray(C))for(let P=0,U=C.length;P<U;P++)f(C[P],x,P,A);else f(C,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(M,S,y,A){if(v(M,S,y,A)===!0){let x=M.__offset,T=M.value;if(Array.isArray(T)){let C=0;for(let P=0;P<T.length;P++){let U=T[P],G=g(U);p(U,M.__data,C),typeof U!="number"&&typeof U!="boolean"&&!U.isMatrix3&&!ArrayBuffer.isView(U)&&(C+=G.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(T,M.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,M.__data)}}function p(M,S,y){typeof M=="number"||typeof M=="boolean"?S[0]=M:M.isMatrix3?(S[0]=M.elements[0],S[1]=M.elements[1],S[2]=M.elements[2],S[3]=0,S[4]=M.elements[3],S[5]=M.elements[4],S[6]=M.elements[5],S[7]=0,S[8]=M.elements[6],S[9]=M.elements[7],S[10]=M.elements[8],S[11]=0):ArrayBuffer.isView(M)?S.set(new M.constructor(M.buffer,M.byteOffset,S.length)):M.toArray(S,y)}function v(M,S,y,A){let x=M.value,T=S+"_"+y;if(A[T]===void 0)return typeof x=="number"||typeof x=="boolean"?A[T]=x:ArrayBuffer.isView(x)?A[T]=x.slice():A[T]=x.clone(),!0;{let C=A[T];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return A[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(M){let S=M.uniforms,y=0,A=16;for(let T=0,C=S.length;T<C;T++){let P=Array.isArray(S[T])?S[T]:[S[T]];for(let U=0,G=P.length;U<G;U++){let N=P[U],k=Array.isArray(N.value)?N.value:[N.value];for(let I=0,O=k.length;I<O;I++){let J=k[I],X=g(J),j=y%A,nt=j%X.boundary,Lt=j+nt;y+=nt,Lt!==0&&A-Lt<X.storage&&(y+=A-Lt),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=X.storage}}}let x=y%A;return x>0&&(y+=A-x),M.__size=y,M.__cache={},this}function g(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",M),S}function _(M){let S=M.target;S.removeEventListener("dispose",_);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function w(){for(let M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:w}}var Sv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Ev(){return $n===null&&($n=new wa(Sv,16,16,Ai,Dn),$n.name="DFG_LUT",$n.minFilter=ke,$n.magFilter=ke,$n.wrapS=Gn,$n.wrapT=Gn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var ko=class{constructor(t={}){let{canvas:e=Mu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=_n}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([eo,to,Qa]),g=new Set([_n,Un,bs,ws,Ka,ja]),_=new Uint32Array(4),w=new Int32Array(4),M=new L,S=null,y=null,A=[],x=[],T=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,U=null,G=null,N=null,k=null;this._outputColorSpace=vn;let I=0,O=0,J=null,X=-1,j=null,nt=new pe,Lt=new pe,V=null,H=new ue(0),ht=0,lt=e.width,B=e.height,$=1,ct=null,dt=null,st=new pe(0,0,lt,B),xt=new pe(0,0,lt,B),yt=!1,rt=new tr,mt=!1,pt=!1,Mt=new Le,re=new L,he=new pe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function bt(){return J===null?$:1}let D=n;function Ce(E,F){return e.getContext(E,F)}let ee,R,b,W,q,Q,ut,gt,tt,et,vt,Pt,ft,_t,Ct,Gt,Qt,z,wt,it,St,Rt,ot;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",Ee,!1),e.addEventListener("webglcontextrestored",me,!1),e.addEventListener("webglcontextcreationerror",Tn,!1),D===null){let F="webgl2";if(D=Ce(F,E),D===null)throw Ce(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}zt()}catch(E){throw e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),qt("WebGLRenderer: "+E.message),E}function zt(){ee=new L0(D),ee.init(),St=new xv(D,ee),R=new b0(D,ee,t,St),b=new gv(D,ee),R.reversedDepthBuffer&&h&&b.buffers.depth.setReversed(!0),G=D.createFramebuffer(),N=D.createFramebuffer(),k=D.createFramebuffer(),W=new D0(D),q=new nv,Q=new vv(D,ee,b,q,R,St,W),ut=new I0(C),gt=new Od(D),Rt=new y0(D,gt),tt=new U0(D,gt,W,Rt),et=new O0(D,tt,gt,Rt,W),z=new F0(D,R,Q),Ct=new w0(q),vt=new ev(C,ut,ee,R,Rt,Ct),Pt=new bv(C,q),ft=new sv,_t=new hv(ee),Qt=new _0(C,ut,b,et,p,l),Gt=new mv(C,et,R),ot=new wv(D,W,R,b),wt=new M0(D,ee,W),it=new N0(D,ee,W),W.programs=vt.programs,C.capabilities=R,C.extensions=ee,C.properties=q,C.renderLists=ft,C.shadowMap=Gt,C.state=b,C.info=W}v!==_n&&(T=new k0(v,e.width,e.height,o,i,r));let Ot=new Xc(C,D);this.xr=Ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=ee.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ee.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(lt,B,!1))},this.getSize=function(E){return E.set(lt,B)},this.setSize=function(E,F,K=!0){if(Ot.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=E,B=F,e.width=Math.floor(E*$),e.height=Math.floor(F*$),K===!0&&(e.style.width=E+"px",e.style.height=F+"px"),T!==null&&T.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(lt*$,B*$).floor()},this.setDrawingBufferSize=function(E,F,K){lt=E,B=F,$=K,e.width=Math.floor(E*K),e.height=Math.floor(F*K),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(v===_n){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(nt)},this.getViewport=function(E){return E.copy(st)},this.setViewport=function(E,F,K,Y){E.isVector4?st.set(E.x,E.y,E.z,E.w):st.set(E,F,K,Y),b.viewport(nt.copy(st).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(xt)},this.setScissor=function(E,F,K,Y){E.isVector4?xt.set(E.x,E.y,E.z,E.w):xt.set(E,F,K,Y),b.scissor(Lt.copy(xt).multiplyScalar($).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(E){b.setScissorTest(yt=E)},this.setOpaqueSort=function(E){ct=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,K=!0){let Y=0;if(E){let Z=!1;if(J!==null){let At=J.texture.format;Z=m.has(At)}if(Z){let At=J.texture.type,Ut=g.has(At),Tt=Qt.getClearColor(),Nt=Qt.getClearAlpha(),kt=Tt.r,ne=Tt.g,le=Tt.b;Ut?(_[0]=kt,_[1]=ne,_[2]=le,_[3]=Nt,D.clearBufferuiv(D.COLOR,0,_)):(w[0]=kt,w[1]=ne,w[2]=le,w[3]=Nt,D.clearBufferiv(D.COLOR,0,w))}else Y|=D.COLOR_BUFFER_BIT}F&&(Y|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Ee,!1),e.removeEventListener("webglcontextrestored",me,!1),e.removeEventListener("webglcontextcreationerror",Tn,!1),Qt.dispose(),ft.dispose(),_t.dispose(),q.dispose(),ut.dispose(),et.dispose(),Rt.dispose(),ot.dispose(),vt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",oh),Ot.removeEventListener("sessionend",lh),Oi.stop()};function Ee(E){E.preventDefault(),yc("WebGLRenderer: Context Lost."),P=!0}function me(){yc("WebGLRenderer: Context Restored."),P=!1;let E=W.autoReset,F=Gt.enabled,K=Gt.autoUpdate,Y=Gt.needsUpdate,Z=Gt.type;zt(),W.autoReset=E,Gt.enabled=F,Gt.autoUpdate=K,Gt.needsUpdate=Y,Gt.type=Z}function Tn(E){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function zn(E){let F=E.target;F.removeEventListener("dispose",zn),Zf(F)}function Zf(E){$f(E),q.remove(E)}function $f(E){let F=q.get(E).programs;F!==void 0&&(F.forEach(function(K){vt.releaseProgram(K)}),E.isShaderMaterial&&vt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,K,Y,Z,At){F===null&&(F=Se);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=jf(E,F,K,Y,Z);b.setMaterial(Y,Ut);let Nt=K.index,kt=1;if(Y.wireframe===!0){if(Nt=tt.getWireframeAttribute(K),Nt===void 0)return;kt=2}let ne=K.drawRange,le=K.attributes.position,Dt=ne.start*kt,ge=(ne.start+ne.count)*kt;At!==null&&(Dt=Math.max(Dt,At.start*kt),ge=Math.min(ge,(At.start+At.count)*kt)),Nt!==null?(Dt=Math.max(Dt,0),ge=Math.min(ge,Nt.count)):le!=null&&(Dt=Math.max(Dt,0),ge=Math.min(ge,le.count));let Oe=ge-Dt;if(Oe<0||Oe===1/0)return;Rt.setup(Z,Y,Tt,K,Nt);let Pe,be=wt;if(Nt!==null&&(Pe=gt.get(Nt),be=it,be.setIndex(Pe)),Z.isMesh)Y.wireframe===!0?(b.setLineWidth(Y.wireframeLinewidth*bt()),be.setMode(D.LINES)):be.setMode(D.TRIANGLES);else if(Z.isLine){let en=Y.linewidth;en===void 0&&(en=1),b.setLineWidth(en*bt()),Z.isLineSegments?be.setMode(D.LINES):Z.isLineLoop?be.setMode(D.LINE_LOOP):be.setMode(D.LINE_STRIP)}else Z.isPoints?be.setMode(D.POINTS):Z.isSprite&&be.setMode(D.TRIANGLES);if(Z.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))be.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,It=Z._multiDrawCounts,ln=Z._multiDrawCount,fe=Nt?gt.get(Nt).bytesPerElement:1,yn=q.get(Y).currentProgram.getUniforms();for(let Hn=0;Hn<ln;Hn++)yn.setValue(D,"_gl_DrawID",Hn),be.render(en[Hn]/fe,It[Hn])}else if(Z.isInstancedMesh)be.renderInstances(Dt,Oe,Z.count);else if(K.isInstancedBufferGeometry){let en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,It=Math.min(K.instanceCount,en);be.renderInstances(Dt,Oe,It)}else be.render(Dt,Oe)};function ah(E,F,K,Y){U!==null&&E.isNodeMaterial&&U.setObject(Y,E),mt===!0&&Ct.setState(E,K,!1),E.transparent===!0&&E.side===je&&E.forceSinglePass===!1?(E.side=Ae,E.needsUpdate=!0,Ur(E,F,Y),E.side=He,E.needsUpdate=!0,Ur(E,F,Y),E.side=je):Ur(E,F,Y)}this.compile=function(E,F,K=null){K===null&&(K=E),U!==null&&U.renderStart(E,F,K),y=_t.get(K),y.init(F),x.push(y),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),E!==K&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(F.layers)&&(y.pushLight(Z),Z.castShadow&&y.pushShadow(Z))}),y.setupLights(),U!==null&&U.updateLights(y.state.lightsArray),pt=this.localClippingEnabled,mt=Ct.init(this.clippingPlanes,pt),mt===!0&&Ct.setGlobalState(this.clippingPlanes,F),U!==null&&Gt.render(y.state.shadowsArray,K,F);let Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let At=Z.material;if(At)if(Array.isArray(At))for(let Ut=0;Ut<At.length;Ut++){let Tt=At[Ut];ah(Tt,K,F,Z),Y.add(Tt)}else ah(At,K,F,Z),Y.add(At)}),y=x.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(E,F,K=null){let Y=this.compile(E,F,K);return new Promise(Z=>{function At(){if(Y.forEach(function(Ut){let Nt=q.get(Ut).currentProgram;(Nt===void 0||Nt.isReady())&&Y.delete(Ut)}),Y.size===0){Z(E);return}setTimeout(At,10)}ee.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let gl=null;function Jf(E){gl&&gl(E)}function oh(){Oi.stop()}function lh(){Oi.start()}let Oi=new Ju;Oi.setAnimationLoop(Jf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){gl=E,Ot.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},Ot.addEventListener("sessionstart",oh),Ot.addEventListener("sessionend",lh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(E,F);let K=Ot.enabled===!0&&Ot.isPresenting===!0,Y=T!==null&&(J===null||K)&&T.begin(C,J);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(F),F=Ot.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,F,J),y=_t.get(E,x.length),y.init(F),y.state.textureUnits=Q.getTextureUnits(),x.push(y),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),rt.setFromProjectionMatrix(Mt,In,F.reversedDepth),pt=this.localClippingEnabled,mt=Ct.init(this.clippingPlanes,pt),S=ft.get(E,A.length),S.init(),A.push(S),Ot.enabled===!0&&Ot.isPresenting===!0){let Ut=C.xr.getDepthSensingMesh();Ut!==null&&vl(Ut,F,-1/0,C.sortObjects)}vl(E,F,0,C.sortObjects),S.finish(),U!==null&&U.updateLights(y.state.lightsArray),C.sortObjects===!0&&S.sort(ct,dt),Zt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Zt&&Qt.addToRenderList(S,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),mt===!0&&Ct.beginShadows();let Z=y.state.shadowsArray;if(Gt.render(Z,E,F),mt===!0&&Ct.endShadows(),(Y&&T.hasRenderPass())===!1){let Ut=S.opaque,Tt=S.transmissive;if(y.setupLights(),F.isArrayCamera){let Nt=F.cameras;if(Tt.length>0)for(let kt=0,ne=Nt.length;kt<ne;kt++){let le=Nt[kt];hh(Ut,Tt,E,le)}Zt&&Qt.render(E);for(let kt=0,ne=Nt.length;kt<ne;kt++){let le=Nt[kt];ch(S,E,le,le.viewport)}}else Tt.length>0&&hh(Ut,Tt,E,F),Zt&&Qt.render(E),ch(S,E,F)}J!==null&&O===0&&(Q.updateMultisampleRenderTarget(J),Q.updateRenderTargetMipmap(J)),Y&&T.end(C),E.isScene===!0&&E.onAfterRender(C,E,F),Rt.resetDefaultState(),X=-1,j=null,x.pop(),x.length>0?(y=x[x.length-1],Q.setTextureUnits(y.state.textureUnits),mt===!0&&Ct.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,U!==null&&U.renderEnd()};function vl(E,F,K,Y){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLightProbeGrid)y.pushLightProbeGrid(E);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(rt)){Y&&he.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Mt);let Ut=et.update(E),Tt=E.material;Tt.visible&&S.push(E,Ut,Tt,K,he.z,null,F)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(rt))){let Ut=et.update(E),Tt=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),he.copy(E.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),he.copy(Ut.boundingSphere.center)),he.applyMatrix4(E.matrixWorld).applyMatrix4(Mt)),Array.isArray(Tt)){let Nt=Ut.groups;for(let kt=0,ne=Nt.length;kt<ne;kt++){let le=Nt[kt],Dt=Tt[le.materialIndex];Dt&&Dt.visible&&S.push(E,Ut,Dt,K,he.z,le,F)}}else Tt.visible&&S.push(E,Ut,Tt,K,he.z,null,F)}}let At=E.children;for(let Ut=0,Tt=At.length;Ut<Tt;Ut++)vl(At[Ut],F,K,Y)}function ch(E,F,K,Y){let{opaque:Z,transmissive:At,transparent:Ut}=E;y.setupLightsView(K),mt===!0&&Ct.setGlobalState(C.clippingPlanes,K),Y&&b.viewport(nt.copy(Y)),Z.length>0&&Lr(Z,F,K),At.length>0&&Lr(At,F,K),Ut.length>0&&Lr(Ut,F,K),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function hh(E,F,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[Y.id]===void 0){let Dt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[Y.id]=new ze(1,1,{generateMipmaps:!0,type:Dt?Dn:_n,minFilter:Ei,samples:Math.max(4,R.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let At=y.state.transmissionRenderTarget[Y.id],Ut=Y.viewport||nt;At.setSize(Ut.z*C.transmissionResolutionScale,Ut.w*C.transmissionResolutionScale);let Tt=C.getRenderTarget(),Nt=C.getActiveCubeFace(),kt=C.getActiveMipmapLevel();C.setRenderTarget(At),C.getClearColor(H),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),Zt&&Qt.render(K);let ne=C.toneMapping;C.toneMapping=Ln;let le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),y.setupLightsView(Y),mt===!0&&Ct.setGlobalState(C.clippingPlanes,Y),Lr(E,K,Y),Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ge=0,Oe=F.length;ge<Oe;ge++){let Pe=F[ge],{object:be,geometry:en,material:It,group:ln}=Pe;if(It.side===je&&be.layers.test(Y.layers)){let fe=It.side;It.side=Ae,It.needsUpdate=!0,uh(be,K,Y,en,It,ln),It.side=fe,It.needsUpdate=!0,Dt=!0}}Dt===!0&&(Q.updateMultisampleRenderTarget(At),Q.updateRenderTargetMipmap(At))}C.setRenderTarget(Tt,Nt,kt),C.setClearColor(H,ht),le!==void 0&&(Y.viewport=le),C.toneMapping=ne}function Lr(E,F,K){let Y=F.isScene===!0?F.overrideMaterial:null;for(let Z=0,At=E.length;Z<At;Z++){let Ut=E[Z],{object:Tt,geometry:Nt,group:kt}=Ut,ne=Ut.material;ne.allowOverride===!0&&Y!==null&&(ne=Y),Tt.layers.test(K.layers)&&uh(Tt,F,K,Nt,ne,kt)}}function uh(E,F,K,Y,Z,At){U!==null&&Z.isNodeMaterial&&U.setObject(E,Z),E.onBeforeRender(C,F,K,Y,Z,At),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(C,F,K,Y,E,At),Z.transparent===!0&&Z.side===je&&Z.forceSinglePass===!1?(Z.side=Ae,Z.needsUpdate=!0,C.renderBufferDirect(K,F,Y,Z,E,At),Z.side=He,Z.needsUpdate=!0,C.renderBufferDirect(K,F,Y,Z,E,At),Z.side=je):C.renderBufferDirect(K,F,Y,Z,E,At),E.onAfterRender(C,F,K,Y,Z,At)}function Ur(E,F,K){F.isScene!==!0&&(F=Se);let Y=q.get(E),Z=y.state.lights,At=y.state.shadowsArray,Ut=Z.state.version,Tt=vt.getParameters(E,Z.state,At,F,K,y.state.lightProbeGridArray),Nt=vt.getProgramCacheKey(Tt),kt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;let ne=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=ut.get(E.envMap||Y.environment,ne),Y.envMapRotation=Y.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,kt===void 0&&(E.addEventListener("dispose",zn),kt=new Map,Y.programs=kt);let le=kt.get(Nt);if(le!==void 0){if(Y.currentProgram===le&&Y.lightsStateVersion===Ut)return dh(E,Tt),le}else Tt.uniforms=vt.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,K,Tt),E.onBeforeCompile(Tt,C),le=vt.acquireProgram(Tt,Nt),kt.set(Nt,le),Y.uniforms=Tt.uniforms;let Dt=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Ct.uniform),dh(E,Tt),Y.needsLights=td(E),Y.lightsStateVersion=Ut,Y.needsLights&&(Dt.ambientLightColor.value=Z.state.ambient,Dt.lightProbe.value=Z.state.probe,Dt.sunLights.value=Z.state.sun,Dt.sunLightShadows.value=Z.state.sunShadow,Dt.directionalLights.value=Z.state.directional,Dt.directionalLightShadows.value=Z.state.directionalShadow,Dt.spotLights.value=Z.state.spot,Dt.spotLightShadows.value=Z.state.spotShadow,Dt.rectAreaLights.value=Z.state.rectArea,Dt.ltc_1.value=Z.state.rectAreaLTC1,Dt.ltc_2.value=Z.state.rectAreaLTC2,Dt.pointLights.value=Z.state.point,Dt.pointLightShadows.value=Z.state.pointShadow,Dt.hemisphereLights.value=Z.state.hemi,Dt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Dt.sunShadowCascade.value=Z.state.sunShadowCascade,Dt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Dt.spotLightMatrix.value=Z.state.spotLightMatrix,Dt.spotLightMap.value=Z.state.spotLightMap,Dt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.lightProbeGrid=y.state.lightProbeGridArray.length>0,Y.currentProgram=le,Y.uniformsList=null,le}function fh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Ts.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function dh(E,F){let K=q.get(E);K.outputColorSpace=F.outputColorSpace,K.batching=F.batching,K.batchingColor=F.batchingColor,K.instancing=F.instancing,K.instancingColor=F.instancingColor,K.instancingMorph=F.instancingMorph,K.skinning=F.skinning,K.morphTargets=F.morphTargets,K.morphNormals=F.morphNormals,K.morphColors=F.morphColors,K.morphTargetsCount=F.morphTargetsCount,K.numClippingPlanes=F.numClippingPlanes,K.numIntersection=F.numClipIntersection,K.vertexAlphas=F.vertexAlphas,K.vertexTangents=F.vertexTangents,K.toneMapping=F.toneMapping}function Kf(E,F){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;M.setFromMatrixPosition(F.matrixWorld);for(let K=0,Y=E.length;K<Y;K++){let Z=E[K];if(Z.texture!==null&&Z.boundingBox.containsPoint(M))return Z}return null}function jf(E,F,K,Y,Z){F.isScene!==!0&&(F=Se),Q.resetTextureUnits();let At=F.fog,Ut=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Tt=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ce.workingColorSpace,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,kt=ut.get(Y.envMap||Ut,Nt),ne=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,le=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Dt=!!K.morphAttributes.position,ge=!!K.morphAttributes.normal,Oe=!!K.morphAttributes.color,Pe=Ln;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Pe=C.toneMapping);let be=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=be!==void 0?be.length:0,It=q.get(Y),ln=y.state.lights;if(mt===!0&&(pt===!0||E!==j)){let Te=E===j&&Y.id===X;Ct.setState(Y,E,Te)}let fe=!1;Y.version===It.__version?(It.needsLights&&It.lightsStateVersion!==ln.state.version||It.outputColorSpace!==Tt||Z.isBatchedMesh&&It.batching===!1||!Z.isBatchedMesh&&It.batching===!0||Z.isBatchedMesh&&It.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&It.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&It.instancing===!1||!Z.isInstancedMesh&&It.instancing===!0||Z.isSkinnedMesh&&It.skinning===!1||!Z.isSkinnedMesh&&It.skinning===!0||Z.isInstancedMesh&&It.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&It.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&It.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&It.instancingMorph===!1&&Z.morphTexture!==null||It.envMap!==kt||Y.fog===!0&&It.fog!==At||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Ct.numPlanes||It.numIntersection!==Ct.numIntersection)||It.vertexAlphas!==ne||It.vertexTangents!==le||It.morphTargets!==Dt||It.morphNormals!==ge||It.morphColors!==Oe||It.toneMapping!==Pe||It.morphTargetsCount!==en||!!It.lightProbeGrid!=y.state.lightProbeGridArray.length>0)&&(fe=!0):(fe=!0,It.__version=Y.version);let yn=It.currentProgram;fe===!0&&(yn=Ur(Y,F,Z),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,yn,It));let Hn=!1,ci=!1,ji=!1,Me=yn.getUniforms(),De=It.uniforms;if(b.useProgram(yn.program)&&(Hn=!0,ci=!0,ji=!0),Y.id!==X&&(X=Y.id,ci=!0),It.needsLights){let Te=Kf(y.state.lightProbeGridArray,Z);It.lightProbeGrid!==Te&&(It.lightProbeGrid=Te,ci=!0)}if(Hn||j!==E){b.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",E.projectionMatrix),Me.setValue(D,"viewMatrix",E.matrixWorldInverse);let ui=Me.map.cameraPosition;ui!==void 0&&ui.setValue(D,re.setFromMatrixPosition(E.matrixWorld)),R.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,ci=!0,ji=!0)}if(It.needsLights&&(ln.state.sunShadowMap.length>0&&Me.setValue(D,"sunShadowMap",ln.state.sunShadowMap,Q),ln.state.directionalShadowMap.length>0&&Me.setValue(D,"directionalShadowMap",ln.state.directionalShadowMap,Q),ln.state.spotShadowMap.length>0&&Me.setValue(D,"spotShadowMap",ln.state.spotShadowMap,Q),ln.state.pointShadowMap.length>0&&Me.setValue(D,"pointShadowMap",ln.state.pointShadowMap,Q)),Z.isSkinnedMesh){Me.setOptional(D,Z,"bindMatrix"),Me.setOptional(D,Z,"bindMatrixInverse");let Te=Z.skeleton;Te&&(Te.boneTexture===null&&Te.computeBoneTexture(),Me.setValue(D,"boneTexture",Te.boneTexture,Q))}Z.isBatchedMesh&&(Me.setOptional(D,Z,"batchingTexture"),Me.setValue(D,"batchingTexture",Z._matricesTexture,Q),Me.setOptional(D,Z,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",Z._indirectTexture,Q),Me.setOptional(D,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",Z._colorsTexture,Q));let hi=K.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&z.update(Z,K,yn),(ci||It.receiveShadow!==Z.receiveShadow)&&(It.receiveShadow=Z.receiveShadow,Me.setValue(D,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(De.envMapIntensity.value=F.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Ev()),ci){if(Me.setValue(D,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&Qf(De,ji),At&&Y.fog===!0&&Pt.refreshFogUniforms(De,At),Pt.refreshMaterialUniforms(De,Y,$,B,y.state.transmissionRenderTarget[E.id]),It.needsLights&&It.lightProbeGrid){let Te=It.lightProbeGrid;De.probesSH.value=Te.texture,De.probesMin.value.copy(Te.boundingBox.min),De.probesMax.value.copy(Te.boundingBox.max),De.probesResolution.value.copy(Te.resolution)}Ts.upload(D,fh(It),De,Q)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ts.upload(D,fh(It),De,Q),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(D,"center",Z.center),Me.setValue(D,"modelViewMatrix",Z.modelViewMatrix),Me.setValue(D,"normalMatrix",Z.normalMatrix),Me.setValue(D,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Te=Y.uniformsGroups;for(let ui=0,Qi=Te.length;ui<Qi;ui++){let mh=Te[ui];ot.update(mh,yn),ot.bind(mh,yn)}}return yn}function Qf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function td(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(E,F,K){let Y=q.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),q.get(E.texture).__webglTexture=F,q.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let K=q.get(E);K.__webglFramebuffer=F,K.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,K=0){J=E,I=F,O=K;let Y=null,Z=!1,At=!1;if(E){let Tt=q.get(E);if(Tt.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(D.FRAMEBUFFER,Tt.__webglFramebuffer),nt.copy(E.viewport),Lt.copy(E.scissor),V=E.scissorTest,b.viewport(nt),b.scissor(Lt),b.setScissorTest(V),X=-1;return}else if(Tt.__webglFramebuffer===void 0)Q.setupRenderTarget(E);else if(Tt.__hasExternalTextures)Q.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ne=E.depthTexture;if(Tt.__boundDepthTexture!==ne){if(ne!==null&&q.has(ne)&&(E.width!==ne.image.width||E.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Q.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(At=!0);let kt=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[F])?Y=kt[F][K]:Y=kt[F],Z=!0):E.samples>0&&Q.useMultisampledRTT(E)===!1?Y=q.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?Y=kt[K]:Y=kt,nt.copy(E.viewport),Lt.copy(E.scissor),V=E.scissorTest}else nt.copy(st).multiplyScalar($).floor(),Lt.copy(xt).multiplyScalar($).floor(),V=yt;if(K!==0&&(Y=G),b.bindFramebuffer(D.FRAMEBUFFER,Y)&&b.drawBuffers(E,Y),b.viewport(nt),b.scissor(Lt),b.setScissorTest(V),Z){let Tt=q.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,K)}else if(At){let Tt=F;for(let Nt=0;Nt<E.textures.length;Nt++){let kt=q.get(E.textures[Nt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Nt,kt.__webglTexture,K,Tt)}}else if(E!==null&&K!==0){let Tt=q.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,K)}X=-1};function ph(E){let F=q.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=R.textureFormatReadable(E.format),F.__typeReadable=R.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,K,Y,Z,At,Ut,Tt=0){if(!(E&&E.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){b.bindFramebuffer(D.FRAMEBUFFER,Nt);try{let kt=E.textures[Tt],ne=kt.format,le=kt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Tt);let Dt=ph(kt);if(Dt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-Y&&K>=0&&K<=E.height-Z&&D.readPixels(F,K,Y,Z,St.convert(ne),St.convert(le),At)}finally{let kt=J!==null?q.get(J).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(E,F,K,Y,Z,At,Ut,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt)if(F>=0&&F<=E.width-Y&&K>=0&&K<=E.height-Z){b.bindFramebuffer(D.FRAMEBUFFER,Nt);let kt=E.textures[Tt],ne=kt.format,le=kt.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Tt);let Dt=ph(kt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.bufferData(D.PIXEL_PACK_BUFFER,At.byteLength,D.STREAM_READ),D.readPixels(F,K,Y,Z,St.convert(ne),St.convert(le),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Oe=J!==null?q.get(J).__webglFramebuffer:null;b.bindFramebuffer(D.FRAMEBUFFER,Oe);let Pe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await wu(D,Pe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ge),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,At),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(ge),D.deleteSync(Pe),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,K=0){let Y=Math.pow(2,-K),Z=Math.floor(E.image.width*Y),At=Math.floor(E.image.height*Y),Ut=F!==null?F.x:0,Tt=F!==null?F.y:0;Q.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ut,Tt,Z,At),b.unbindTexture()},this.copyTextureToTexture=function(E,F,K=null,Y=null,Z=0,At=0){let Ut,Tt,Nt,kt,ne,le,Dt,ge,Oe,Pe=E.isCompressedTexture?E.mipmaps[At]:E.image;if(K!==null)Ut=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,kt=K.min.x,ne=K.min.y,le=K.isBox3?K.min.z:0;else{let De=Math.pow(2,-Z);Ut=Math.floor(Pe.width*De),Tt=Math.floor(Pe.height*De),E.isDataArrayTexture?Nt=Pe.depth:E.isData3DTexture?Nt=Math.floor(Pe.depth*De):Nt=1,kt=0,ne=0,le=0}Y!==null?(Dt=Y.x,ge=Y.y,Oe=Y.z):(Dt=0,ge=0,Oe=0);let be=St.convert(F.format),en=St.convert(F.type),It;F.isData3DTexture?(Q.setTexture3D(F,0),It=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Q.setTexture2DArray(F,0),It=D.TEXTURE_2D_ARRAY):(Q.setTexture2D(F,0),It=D.TEXTURE_2D),b.activeTexture(D.TEXTURE0),b.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),b.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),b.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let ln=b.getParameter(D.UNPACK_ROW_LENGTH),fe=b.getParameter(D.UNPACK_IMAGE_HEIGHT),yn=b.getParameter(D.UNPACK_SKIP_PIXELS),Hn=b.getParameter(D.UNPACK_SKIP_ROWS),ci=b.getParameter(D.UNPACK_SKIP_IMAGES);b.pixelStorei(D.UNPACK_ROW_LENGTH,Pe.width),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pe.height),b.pixelStorei(D.UNPACK_SKIP_PIXELS,kt),b.pixelStorei(D.UNPACK_SKIP_ROWS,ne),b.pixelStorei(D.UNPACK_SKIP_IMAGES,le);let ji=E.isDataArrayTexture||E.isData3DTexture,Me=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let De=q.get(E),hi=q.get(F),Te=q.get(De.__renderTarget),ui=q.get(hi.__renderTarget);b.bindFramebuffer(D.READ_FRAMEBUFFER,Te.__webglFramebuffer),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let Qi=0;Qi<Nt;Qi++)ji&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(E).__webglTexture,Z,le+Qi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,q.get(F).__webglTexture,At,Oe+Qi)),D.blitFramebuffer(kt,ne,Ut,Tt,Dt,ge,Ut,Tt,D.DEPTH_BUFFER_BIT,D.NEAREST);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||q.has(E)){let De=q.get(E),hi=q.get(F);b.bindFramebuffer(D.READ_FRAMEBUFFER,N),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,k);for(let Te=0;Te<Nt;Te++)ji?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,De.__webglTexture,Z,le+Te):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,De.__webglTexture,Z),Me?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hi.__webglTexture,At,Oe+Te):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hi.__webglTexture,At),Z!==0?D.blitFramebuffer(kt,ne,Ut,Tt,Dt,ge,Ut,Tt,D.COLOR_BUFFER_BIT,D.NEAREST):Me?D.copyTexSubImage3D(It,At,Dt,ge,Oe+Te,kt,ne,Ut,Tt):D.copyTexSubImage2D(It,At,Dt,ge,kt,ne,Ut,Tt);b.bindFramebuffer(D.READ_FRAMEBUFFER,null),b.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Me?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(It,At,Dt,ge,Oe,Ut,Tt,Nt,be,en,Pe.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(It,At,Dt,ge,Oe,Ut,Tt,Nt,be,Pe.data):D.texSubImage3D(It,At,Dt,ge,Oe,Ut,Tt,Nt,be,en,Pe):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,At,Dt,ge,Ut,Tt,be,en,Pe.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,At,Dt,ge,Pe.width,Pe.height,be,Pe.data):D.texSubImage2D(D.TEXTURE_2D,At,Dt,ge,Ut,Tt,be,en,Pe);b.pixelStorei(D.UNPACK_ROW_LENGTH,ln),b.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe),b.pixelStorei(D.UNPACK_SKIP_PIXELS,yn),b.pixelStorei(D.UNPACK_SKIP_ROWS,Hn),b.pixelStorei(D.UNPACK_SKIP_IMAGES,ci),At===0&&F.generateMipmaps&&D.generateMipmap(It),b.unbindTexture()},this.initRenderTarget=function(E){q.get(E).__webglFramebuffer===void 0&&Q.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Q.setTextureCube(E,0):E.isData3DTexture?Q.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Q.setTexture2DArray(E,0):Q.setTexture2D(E,0),b.unbindTexture()},this.resetState=function(){I=0,O=0,J=null,b.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var at={calm:!1,dawn:.3,power:0,gold:0},jt=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),Jt=(s,t,e)=>s+(t-s)*e,se=s=>(s=jt(s),s*s*(3-2*s)),Go=s=>{let e=jt(s)-1;return 1+(1.4+1)*e*e*e+1.4*e*e},Kt=(s,t,e,n)=>t+(s-t)*Math.exp(-e*n),Vo=class{constructor(){let t=this.canvas=document.createElement("canvas");t.width=t.height=64,this.r=new ko({canvas:t,antialias:!1,depth:!1,alpha:!0,premultipliedAlpha:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=Gi,this.r.setPixelRatio(1),this.r.autoClear=!1,this.r.setClearColor(0,0),this.r.setScissorTest(!0),this.paper=new ze(64,64,{samples:4,minFilter:Fe,magFilter:Fe}),this.paper.scissorTest=!0,this.part={value:new Ft(1,1)},this.eye=new Ke,this.print=En(new Bt({depthTest:!1,depthWrite:!1,blending:dn,uniforms:{map:{value:this.paper.texture},part:this.part},vertexShader:"varying vec2 at; uniform vec2 part; void main() { at = (position.xy * .5 + .5) * part; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"precision highp float; varying vec2 at; uniform sampler2D map; void main() { vec4 c = texture2D(map, at); gl_FragColor = vec4(c.rgb, max(c.a, max(c.r, max(c.g, c.b)))); }"})),this.hold=!1,this.views=new Map,this.W=this.H=64,this.last=0,this.time=0,this.lost=!1,this.frames=0,t.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1;for(let e of this.views.values())e.fresh=!0}),this.seen=new IntersectionObserver(e=>{for(let n of e){let i=this.views.get(n.target);i&&(i.shown=n.isIntersecting,i.fresh=!0)}},{rootMargin:"80px"}),this.sizes=new ResizeObserver(e=>requestAnimationFrame(()=>{for(let n of e)this.size(n.target)})),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}get sharp(){return Math.min(window.devicePixelRatio||1,this.slow?1.25:2)}add(t,e){let n={el:t,view:e,ctx:t.getContext("2d"),shown:!0,fresh:!0,next:0};return this.views.set(t,n),this.size(t),this.seen.observe(t),this.sizes.observe(t),e.start&&e.start(t,()=>{n.fresh=!0,n.next=0}),e}remove(t){let e=this.views.get(t);e&&(this.views.delete(t),this.seen.unobserve(t),this.sizes.unobserve(t),e.view.stop&&e.view.stop())}size(t){let e=this.views.get(t);if(!e)return;let n=e.view.scale?e.view.scale(this.sharp):this.sharp,i=Math.max(2,Math.round(t.clientWidth*n)),r=Math.max(2,Math.round(t.clientHeight*n));(t.width!==i||t.height!==r)&&(t.width=i,t.height=r),e.fresh=!0}loop(t){requestAnimationFrame(this.loop);let e=Math.min(.05,(t-this.last)/1e3||0);if(this.last=t,!this.lost){this.time+=e,this.watch(e);for(let n of this.views.values()){if(!n.shown||!n.el.isConnected||this.hold&&!n.fresh&&!n.view.over)continue;let i=n.view.tick?n.view.tick(e,this.time):!0;!n.fresh&&(!i||t<n.next)||(n.next=t+(n.view.rate||0)-4,n.fresh=!1,this.draw(n))}}}draw(t){let{el:e,view:n,ctx:i}=t,r=e.width,a=e.height,o=this.r;(r>this.W||a>this.H)&&(this.W=Math.max(r,this.W),this.H=Math.max(a,this.H),o.setSize(this.W,this.H,!1),this.paper.setSize(this.W,this.H));let l=this.paper;l.viewport.set(0,0,r,a),l.scissor.set(0,0,r,a),o.setRenderTarget(l),o.clear(),n.draw(o,r,a),o.setRenderTarget(null),o.setViewport(0,0,r,a),o.setScissor(0,0,r,a),this.part.value.set(r/this.W,a/this.H),o.render(this.print,this.eye),i.globalCompositeOperation="copy",i.drawImage(this.canvas,0,this.H-a,r,a,0,0,r,a)}watch(t){if(!(this.slow||document.hidden)&&(this.frames++,!(this.frames<40)&&(this.sum=(this.sum||0)+t,this.count=(this.count||0)+1,this.count===150))){if(this.sum/this.count>.03){this.slow=!0;for(let e of this.views.keys())this.size(e)}this.sum=this.count=0}}},Sn=class{constructor({at:t=0,tilt:e=0,low:n=-.2,high:i=.5,sway:r=0,speed:a=0}={}){Object.assign(this,{a:t,b:e,front:t,home:t,homeB:e,low:n,high:i,sway:r,speed:a,va:0,vb:0,held:!1,idle:9})}start(t,e){let n=o=>{o.button||(this.held=!0,this.x=o.clientX,this.y=o.clientY,this.va=this.vb=0,this.moved=0,t.setPointerCapture(o.pointerId),t.classList.add("held"),e())},i=o=>{if(!this.held)return;let l=o.clientX-this.x,c=o.clientY-this.y;this.x=o.clientX,this.y=o.clientY,this.moved+=Math.abs(l)+Math.abs(c),this.a+=l*.009,this.b=jt(this.b+(o.pointerType==="touch"?0:c*.005),this.low,this.high),this.va=l*.009*60,this.idle=0,e()},r=()=>{this.held=!1,t.classList.remove("held")},a=o=>{let l={ArrowLeft:-1,ArrowRight:1}[o.key];l&&(this.va+=l*1.6,this.idle=0,e(),o.preventDefault())};t.addEventListener("pointerdown",n),t.addEventListener("pointermove",i),t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r),t.addEventListener("keydown",a),t.addEventListener("dblclick",()=>{this.to(this.front),e()})}to(t,e=this.homeB){this.front=t;let n=(t-this.a)%(2*Math.PI);n>Math.PI&&(n-=2*Math.PI),n<-Math.PI&&(n+=2*Math.PI),this.goal=[this.a+n,e]}tick(t,e){if(this.held)return this.goal=null,this.va*=.8,!0;if(this.goal&&at.calm)return[this.a,this.b]=this.goal,this.goal=null,this.home=this.a,!0;if(this.goal)return this.a=Kt(this.a,this.goal[0],t,5),this.b=Kt(this.b,this.goal[1],t,5),Math.abs(this.a-this.goal[0])<.002&&(this.goal=null,this.home=this.a,this.idle=3),!0;if(this.idle+=t,Math.abs(this.va)>.01)return this.a+=this.va*t,this.va*=Math.exp(-t*2.6),Math.abs(this.va)<.01&&(this.home=this.a),!0;if(at.calm)return!1;if(this.speed)return this.a+=this.speed*t*se(this.idle-1),!0;if(this.sway){let n=se((this.idle-2.5)/2);return this.swing=Math.sin(e*.35)*this.sway*n,!0}return!1}get angle(){return this.a+(this.swing||0)}},Ve={transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an,depthWrite:!1},Fn="varying vec2 at; void main() { at = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",qc,En=s=>{let t=new Ue;qc=qc||new te().setAttribute("position",new Wt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let e=new Ht(qc,s);return e.frustumCulled=!1,t.add(e),t},tn=`
  float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * f * (f * (f * 6. - 15.) + 10.); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
  float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }`;var Rs=26,Zi=60,Tv=`
  precision highp float; varying vec2 at; uniform vec2 size, mouse; uniform vec4 box[${Rs}]; uniform vec3 info[${Rs}]; uniform float count, tall, t, near, gold;
  ${tn}
  void main() {
    vec2 p = vec2(at.x, 1. - at.y) * size; float o = 0., s = 0., fl = 0., edge = 1e4;
    for (int i = 0; i < ${Rs}; i++) { if (float(i) >= count) break; vec4 b = box[i]; float r = info[i].x, f = info[i].y; vec2 q = abs(p - b.xy) - b.zw + r; float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
      float a = d > 0. ? exp(-d / 13.) * .62 + exp(-d / 34.) * .16 : 0., e = d <= 0. ? exp(d / 9.) * .62 + exp(d / 30.) * .30 : 0.; o += a; s = max(s, e); fl += f * (d > 0. ? exp(-d / 22.) : exp(d / 46.)); edge = min(edge, abs(d)); }
    float y = clamp((p.y - ${Zi}.) / tall, 0., 1.), n = fbm(p / 210. + vec2(t * .05, -t * .035)); float live = .42 + 1.05 * smoothstep(.28, .72, n);
    vec3 blue = mix(vec3(.03, .20, 1.), vec3(.02, .11, .84), smoothstep(0., .6, y)), warm = mix(vec3(.46, .215, .035), vec3(.80, .245, .030), smoothstep(.66, 1., y)); float k = smoothstep(.56 - .44 * gold, .74 - .30 * gold, y + (n - .5) * .14);
    float g = (min(o, 1.35) * .80 + s * 1.12) * live * mix(1., .55, smoothstep(.40, .62, y) * (1. - smoothstep(.62, .86, y))); vec3 c = (blue * (1. - k) * (1. - k) + warm * k * k) * g;
    float m = near * exp(-dot(p - mouse, p - mouse) / 26000.); c += mix(vec3(.08, .32, 1.), vec3(1., .50, .12), k) * m * exp(-edge / 9.) * .95;
    c += mix(vec3(.06, .30, 1.), vec3(1., .55, .16), max(k, step(1.5, fl) * .0 + smoothstep(.0, 1., fl) * .75)) * min(fl, 1.4) * .85; float a = clamp(max(c.r, max(c.g, c.b)), 0., 1.); gl_FragColor = vec4(c, min(1., a * mix(.80, 1.55, k) + .95 * min(g, 1.) * 4. * k * (1. - k) * .8));
  }`,Wo=class{constructor(t){this.scope=t,this.box=Array.from({length:Rs},()=>new pe),this.info=Array.from({length:Rs},()=>new L),this.keys=[],this.hits=new Map,this.rate=60,this.U={size:{value:new Ft(1,1)},mouse:{value:new Ft(-999,-999)},box:{value:this.box},info:{value:this.info},count:{value:0},tall:{value:1},t:{value:20},near:{value:0},gold:{value:0}},this.want=0,this.scene=En(new Bt({vertexShader:Fn,fragmentShader:Tv,uniforms:this.U,depthTest:!1,depthWrite:!1,transparent:!0,blending:dn})),this.cam=new Ke}start(t,e){this.el=t,this.wake=e}scale(){return this.scope.offsetHeight>2600?.22:.34}layout(){let t=this.scope,e=[...t.querySelectorAll(".card")].slice(0,Rs),n=Math.max(t.offsetHeight,1),i=e.map(r=>{let a=0,o=0;for(let l=r;l&&l!==t;l=l.offsetParent)a+=l.offsetLeft,o+=l.offsetTop;return[r,a,o,r.offsetWidth,r.offsetHeight,parseFloat(getComputedStyle(r).borderTopLeftRadius)||18]});this.keys=[],i.forEach(([r,a,o,l,c,u],d)=>{this.box[d].set(a+l/2+Zi,o+c/2+Zi,l/2,c/2),this.info[d].x=u,this.keys[d]=r.dataset.key}),i.forEach(([r,a,o])=>{r.style.setProperty("--y",`${-Math.round(o)}px`),r.style.setProperty("--tall",`${Math.round(n)}px`)}),this.U.count.value=e.length,this.U.tall.value=n,this.U.size.value.set(t.offsetWidth+Zi*2,n+Zi*2),this.wake&&this.wake()}flare(t,e=1){this.hits.set(t,Math.max(e,this.hits.get(t)||0)),this.wake&&this.wake()}point(t,e){let n=this.scope.getBoundingClientRect();this.U.mouse.value.set(t-n.left+Zi,e-n.top+Zi),this.want=1}tick(t,e){let n=!at.calm;n&&(this.U.t.value+=t);let i=this.U.near,r=i.value;i.value=Kt(r,this.want,t,6),(Math.abs(i.value-r)>.002||this.want)&&(n=!0);{let a=this.U.gold,o=at.gold||0;Math.abs(a.value-o)>.003&&(a.value=at.calm?o:Kt(a.value,o,t,1.1),n=!0)}this.keys.forEach((a,o)=>{let l=this.hits.get(a)||0;this.info[o].y!==l&&(this.info[o].y=l,n=!0)});for(let[a,o]of this.hits){let l=o*Math.exp(-t*2.4);l<.01?this.hits.delete(a):this.hits.set(a,l)}return this.rate=this.hits.size||this.want?0:60,n}draw(t){t.render(this.scene,this.cam)}};var Av=s=>{let t=atob(s),e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n);return e};function Rv(s){let t=10,e=s[3];if(e&4&&(t+=2+(s[t]|s[t+1]<<8)),e&8)for(;s[t++];);if(e&16)for(;s[t++];);e&2&&(t+=2);let n=s[s.length-4]|s[s.length-3]<<8|s[s.length-2]<<16|s[s.length-1]<<24,i=new Uint8Array(n>>>0),r=0,a=0,o=0,l=_=>{for(;o<_;)a|=s[t++]<<o,o+=8;let w=a&(1<<_)-1;return a>>>=_,o-=_,w},c=_=>{let w=new Uint16Array(16),M=new Uint16Array(16),S=new Uint16Array(_.length);for(let y of _)w[y]++;w[0]=0;for(let y=1;y<16;y++)M[y]=M[y-1]+w[y-1];return _.forEach((y,A)=>{y&&(S[M[y]++]=A)}),{count:w,sym:S}},u=_=>{let w=0,M=0,S=0;for(let y=1;y<16;y++){w|=l(1);let A=_.count[y];if(w-A<M)return _.sym[S+w-M];S+=A,M=M+A<<1,w<<=1}throw Error("bad file")},d=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],h=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],f=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],p=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],v=0,m,g;for(;!v;){v=l(1);let _=l(2);if(_===0){a=o=0;let S=s[t]|s[t+1]<<8;t+=4,i.set(s.subarray(t,t+S),r),r+=S,t+=S;continue}let w,M;if(_===1){if(!m){let S=[];for(let y=0;y<288;y++)S.push(y<144?8:y<256?9:y<280?7:8);m=c(S),g=c(Array(30).fill(5))}w=m,M=g}else{let S=l(5)+257,y=l(5)+1,A=l(4)+4,x=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],T=Array(19).fill(0);for(let U=0;U<A;U++)T[x[U]]=l(3);let C=c(T),P=[];for(;P.length<S+y;){let U=u(C);if(U<16)P.push(U);else{let G=U===16?P[P.length-1]:0,N=U===16?3+l(2):U===17?3+l(3):11+l(7);for(let k=0;k<N;k++)P.push(G)}}w=c(P.slice(0,S)),M=c(P.slice(S))}for(;;){let S=u(w);if(S<256)i[r++]=S;else{if(S===256)break;{let y=d[S-257]+l(h[S-257]),A=u(M),x=f[A]+l(p[A]);for(let T=0;T<y;T++,r++)i[r]=i[r-x]}}}}return i}async function Cv(s){let t=Av(s);if(typeof DecompressionStream=="function")try{return new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())}catch{}return Rv(t)}async function sf(s){let t=await Cv(s),e=t[0]|t[1]<<8|t[2]<<16|t[3]<<24,n=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),i={},r=4+e;for(let[f,p]of n.chunks)i[f]=t.subarray(r,r+p),r+=p;let{n:a,nt:o,K:l}=n,c=new Uint32Array(o*3),u=new Int32Array(a).fill(-1),d=new Int32Array(a).fill(-1),h=0;for(let f=0;f<o;f++){let p=m=>i.tl[m*o+f]|i.th[m*o+f]<<8,v=h+=p(0);c[f*3]=v,c[f*3+1]=v-p(1),c[f*3+2]=v-p(2)}for(let f=0;f<c.length;f+=3)for(let p=0;p<3;p++){let v=c[f+p];for(let m=1;m<3;m++){let g=c[f+(p+m)%3];g>=v||g===u[v]||(g>u[v]?(d[v]=u[v],u[v]=g):g>d[v]&&(d[v]=g))}}return{H:n,C:i,T:c,pa:u,pb:d,n:a,nt:o,K:l}}function Yc(s,t,e,n){let{n:i,pa:r,pb:a,C:o,H:l}=s,c=o[t+"l"],u=o[t+"h"],d=l.firsts[n],h=new Int32Array(i*4),f=new Float32Array(i*4),p=0;for(let v=0;v<4;v++)for(let m=0;m<i;m++,p++){let g=r[m],_=a[m],w=g<0?d[v]:_<0?h[g*4+v]:h[g*4+v]+h[_*4+v]>>1,M=c[p]|u[p]<<8;h[m*4+v]=w+(M&1?-(M+1>>1):M>>1)}for(let v=0;v<i*4;v++)f[v]=h[v]*(v%4===3?e*6:e);return f}function Zc(s,t,e){let n=Uint8Array.from(s.C[t]),{n:i,pa:r}=s;for(let a=0;a<e;a++)for(let o=0;o<i;o++)r[o]>=0&&(n[a*i+o]+=n[a*i+r[o]]);return n}var On=(s,t,e)=>s+(t-s)*e,oe=(s,t=0,e=1)=>Math.min(e,Math.max(t,s)),$i=Math.PI/180,rf=-1,Yo=1.75,Pv=.9,Iv=1.1,Lv={neck:1,traps:2,lats:1,rearShoulder:4,sideShoulder:2,frontShoulder:1,chest:4,abs:2,obliques:4,serratus:3,lowerBack:3,biceps:6,triceps:1,forearms:3,glutes:2,hamstrings:4,quads:1,adductors:3,calves:2},Kc=(s,t)=>s[0]*t[0]+s[1]*t[1]+s[2]*t[2],af=s=>{let t=Math.hypot(...s);return s.map(e=>e/t)},cf=(s,t)=>{let e=[t[0]-s[0],t[1]-s[1],t[2]-s[2]],n=af(e),i=[-1,-.1,-.22],r=Kc(i,n),a=af(i.map((l,c)=>l-n[c]*r)),o=[a[1]*n[2]-a[2]*n[1],a[2]*n[0]-a[0]*n[2],a[0]*n[1]-a[1]*n[0]];return{at:s,d:n,n:a,f:o,s:Math.hypot(...e)/.05}},Zo=class s{static async load(t){return new s(await sf(t))}constructor(t){let e=this.H=t.H,n=this.n=t.n;this.D=t,this.tri=t.T,this.K=t.K,this.mean=Yc(t,"m",e.step0,0),this.dirs=e.steps.map((d,h)=>Yc(t,"d"+h,d,h+1)),this.groups=e.groups,this.bones=e.bones;let i=t.C.wi,r=Zc(t,"ww",4),a=new Uint8Array(n*4),o=new Uint8Array(n*4),l=new Float32Array(n*4),c=t.C.fb;for(let d=0;d<n;d++){for(let h=0;h<4;h++)a[d*4+h]=i[h*n+d],o[d*4+h]=r[h*n+d];l[d*4]=c[d]/20-1.5,l[d*4+1]=c[n+d]/255,l[d*4+2]=1}this.even(l,1,4,3),this.near=Zc(t,"g",e.groups.length);{let d=e.groups.indexOf("traps")*n,h=this.mean;for(let f=0;f<n;f++){let p=Math.abs(h[f*4]),v=h[f*4+1];p<.034&&h[f*4+2]<0&&v>1.24&&v<1.6&&(this.near[d+f]=Math.min(this.near[d+f],92+900*Math.max(0,p-.014)))}}let u={abs:0,obliques:0,serratus:0,chest:.1,frontShoulder:.16,sideShoulder:.16,rearShoulder:.2,glutes:.1,lats:.2,traps:.25,lowerBack:.15,quads:.35,hamstrings:.35,adductors:.2,triceps:.3,biceps:.25,forearms:.9,neck:.8};e.groups.forEach((d,h)=>{if(d in u)for(let f=0;f<n;f++)l[f*4+2]*=On(1,u[d],oe((130-this.near[h*n+f])/9))}),rf=e.groups.indexOf("sideShoulder"),this.F_=l,this.ring(),this.carve(l),this.light();{let d=e.groups.indexOf("abs")*n;this.side=[.99,1.07,1.15,1.225].map(h=>{let f=[];for(let p=0;p<n;p++){let v=Math.abs(this.mean[p*4]);Math.abs(this.mean[p*4+1]-h)<.018&&this.mean[p*4+2]>0&&v>.035&&v<.115&&Math.abs(this.near[d+p]-128)<7&&f.push(p)}return f})}{let d=g=>{let _=e.joints.indexOf(g)*3;return[e.jm[_],e.jm[_+1],e.jm[_+2]]},h=this.palm=cf(d("wrist"),d("hand")),f=e.bones.indexOf("hand"),p=e.bones.indexOf("fingers"),v=e.bones.indexOf("foreArm"),m=this.mean;for(let g=0;g<n;g++){let _=0;for(let T=0;T<4;T++)(a[g*4+T]===f||a[g*4+T]===p)&&(_+=o[g*4+T]);if(_<200)continue;let w=[m[g*4]-h.at[0],m[g*4+1]-h.at[1],m[g*4+2]-h.at[2]],M=Kc(w,h.d)/h.s,S=Kc(w,h.f)/h.s;if(M<.055)continue;let y=oe((M-.08)/.024),A=y*y*(3-2*y)*(1-oe((S-(.035+.17*(M-.075)))/.005)),x=Math.round(255*A);a.set([f,p,v,v],g*4),o.set([255-x,x,0,0],g*4)}}this.attr={index:new Wt(n<65536?new Uint16Array(t.T):t.T,1),bone:new Wt(a,4),weight:new Wt(o,4,!0),fibre:new Wt(l,4)},this.seam=new Uint8Array(n);for(let d=0;d<n;d++)this.seam[d]=Math.abs(this.mean[d*4])<1e-4?1:0;t.C=null}light(){let{n:t}=this,e=this.F_;this.belt=[];for(let n=0;n<t;n++)Math.abs(this.mean[n*4+1]-1.075)<.02&&Math.abs(this.mean[n*4])<.2&&this.belt.push(n);this.low=new Uint8Array(t);for(let n=0;n<t;n++)this.low[n]=60*oe((.985-this.mean[n*4+1])/.06);this.bone=new Uint8Array(t);for(let n=0;n<t;n++)this.bone[n]=45+60*oe((this.mean[n*4+1]-1.36)/.03);this.front=new Uint8Array(t);for(let n=0;n<t;n++)this.front[n]=70*oe((this.mean[n*4+2]+.002)/.018)*oe((1.45-this.mean[n*4+1])/.012);this.bust=new Uint8Array(t);for(let n=0;n<t;n++){let i=Math.abs(this.mean[n*4]),r=this.mean[n*4+1],a=1.288-.22*(i-.03),o=oe((r-a)/.128);this.bust[n]=127*o*o*(3-2*o)}this.collar=new Float32Array(t);for(let n=0;n<t;n++){let i=Math.abs(this.mean[n*4]),r=this.mean[n*4+1];this.collar[n]=oe((r-1.37)/.02)*oe((1.446-r)/.014)*oe((this.mean[n*4+2]-.004)/.02)*oe((i-.05)/.03);let a=oe(this.collar[n]*1.5);e[n*4+1]=Math.max(e[n*4+1],a),e[n*4+2]*=1-a}}carve(t){let{n:e,near:n,groups:i,mean:r,tri:a}=this,o=i.length,l=i.indexOf("core"),c=i.indexOf("abs"),u=i.indexOf("chest"),d=i.indexOf("quads"),h=i.indexOf("hamstrings"),f=i.indexOf("calves"),p=["traps","lowerBack","lats"].map(y=>i.indexOf(y)*e),v=new Float32Array(e),m=new Float32Array(e),g=new Float32Array(e*3),_=new Float32Array(e*4),w=i.map(y=>Lv[y]||0);for(let y=0;y<e;y++){let A=999,x=0,T=[999,999,999],C=[999,999,999],P=Math.abs(r[y*4]),U=r[y*4+1];for(let I=0;I<o;I++){let O=n[I*e+y]-(I===rf?7:0);O<A&&(A=O,x=I);for(let J=0;J<3;J++)w[I]>>J&1?T[J]=Math.min(T[J],O):C[J]=Math.min(C[J],O)}for(let I=0;I<3;I++)_[y*4+I]=oe(T[I]-C[I],-60,60);_[y*4+3]=x===u?oe((U-1.392+.3*(P-.02)+1.1*(P-.02)*(P-.02))*1500,-60,60):x===c?oe([[1.062,-1],[1.118,1],[1.176,-1],[9,1]].reduce((I,[O,J],X,j)=>{let nt=X?j[X-1][0]:-9;return U>=nt&&U<O?J*Math.min(U-nt,O-U)*1500:I},0),-60,60):60;let G=r[y*4+2],N=.094+.03*oe((U-.56)/.3),k=Math.atan2(P-N,G);if(x===d){let I=oe((U-.52)/.38),O=.1+.6*Math.sin(Math.PI*oe(.06+I*.84));_[y*4+3]=oe((Math.abs(k-On(-.02,.2,I))-O)*128,-60,60)}else if(x===h&&U<.84||x===f&&U>.27){let I=Math.atan2(P-(x===f?.1:.094),-G);_[y*4+3]=oe(I*110,-60,60)}m[y]=x===l?0:1}for(let y=0;y<3;y++)this.even(_,y,4,1);for(let y=0;y<e;y++)v[y]=Math.min(60,Math.abs(_[y*4]),Math.abs(_[y*4+1]),Math.abs(_[y*4+2]),n[c*e+y]<124||r[y*4+2]<0&&p.some(A=>n[A+y]<124)?Math.abs(r[y*4])*2e3:60,Math.min(n[d*e+y],n[h*e+y],n[f*e+y])<124?5+1.15*Math.abs(_[y*4+3]):60);let M=v.slice();this.even(M,0,1,5);for(let y=0;y<e;y++)v[y]=Math.min(60,v[y]+40*oe((17-M[y])/9));this.even(v,0,1,1),this.even(m,0,1,3);let S=new Int8Array(e*4);for(let y=0;y<e*4;y++)S[y]=Math.round(_[y]*2);this.border=new Wt(S,4);for(let y=0;y<a.length;y+=3){let A=a[y],x=a[y+1],T=a[y+2],C=A*4,P=x*4,U=T*4,G=r[P]-r[C],N=r[P+1]-r[C+1],k=r[P+2]-r[C+2],I=r[U]-r[C],O=r[U+1]-r[C+1],J=r[U+2]-r[C+2],X=N*J-k*O,j=k*I-G*J,nt=G*O-N*I;for(let Lt of[A,x,T])g[Lt*3]+=X,g[Lt*3+1]+=j,g[Lt*3+2]+=nt}this.relief=new Float32Array(e*4);for(let y=0;y<e;y++){let A=y*3,x=1/(Math.hypot(g[A],g[A+1],g[A+2])||1),T=v[y]/17,C=oe((v[y]-8)/46),P=-.0048*Math.exp(-T*T)+.0034*m[y]*C*C*(3-2*C);for(let U=0;U<3;U++)this.relief[y*4+U]=g[A+U]*x*P;Math.abs(r[y*4])<1e-4&&(this.relief[y*4]=0),t[y*4+3]=v[y]}}ring(){let{n:t,tri:e,mean:n,near:i,groups:r}=this,a=new Uint32Array(t+1),o=new Set,l=[];for(let w=0;w<e.length;w+=3)for(let[M,S]of[[e[w],e[w+1]],[e[w+1],e[w+2]],[e[w+2],e[w]]]){let y=Math.min(M,S),A=Math.max(M,S),x=y*t+A;o.has(x)||(o.add(x),l.push(y,A),a[y+1]++,a[A+1]++)}for(let w=0;w<t;w++)a[w+1]+=a[w];let c=a.slice(),u=new Uint32Array(l.length);for(let w=0;w<l.length;w+=2)u[c[l[w]]++]=l[w+1],u[c[l[w+1]]++]=l[w];this.from=a,this.to=u;let d=w=>r.indexOf(w)*t,h=(w,M)=>oe((132-i[w+M])/10),f=d("abs"),p=d("obliques"),v=d("serratus"),m=d("lats"),g=d("traps"),_=d("neck");this.flat=new Float32Array(t),this.sheen=new Float32Array(t);for(let w=0;w<t;w++){let M=n[w*4+1],S=Math.abs(n[w*4]),y=oe((M-1.4)/.05)*(S<.2?1:0);this.flat[w]=.55*y*(M>1.6?.4:1),this.sheen[w]=Math.max(M<.12||M>1&&S>.24?.3:.6,y,S<.2&&M>.93&&M<1.32?Math.max(h(f,w),h(p,w),h(v,w),h(m,w)*.7):0)}this.even(this.sheen,0,1,4),this.even(this.flat,0,1,3),this.middle=new Uint8Array(t);for(let w=0;w<t;w++)this.middle[w]=Math.abs(n[w*4])<1e-4?1:0}calmDown(t,e,n,i){let{n:r,from:a,to:o,middle:l}=this,c=this.tmp3||(this.tmp3=new Float32Array(r*3));for(let u=0;u<i;u++){for(let d=0;d<r;d++){let h=n[d];if(!h)continue;let f=0,p=0,v=0,m=a[d],g=a[d+1],_=1/(g-m||1);for(let M=m;M<g;M++){let S=o[M]*e;f+=t[S],p+=t[S+1],v+=t[S+2]}let w=d*e;c[d*3]=l[d]?0:On(t[w],f*_,h),c[d*3+1]=On(t[w+1],p*_,h),c[d*3+2]=On(t[w+2],v*_,h)}for(let d=0;d<r;d++)if(n[d]){let h=d*e;t[h]=c[d*3],t[h+1]=c[d*3+1],t[h+2]=c[d*3+2]}}}even(t,e,n,i){let{n:r,tri:a}=this,o=new Float32Array(r),l=new Float32Array(r);for(let c=0;c<i;c++){o.fill(0),l.fill(0);for(let u=0;u<a.length;u+=3){let d=a[u],h=a[u+1],f=a[u+2],p=t[d*n+e],v=t[h*n+e],m=t[f*n+e];o[d]+=v+m,o[h]+=p+m,o[f]+=p+v,l[d]+=2,l[h]+=2,l[f]+=2}for(let u=0;u<r;u++)t[u*n+e]=t[u*n+e]*.4+o[u]/(l[u]||1)*.6}}node(t,e,n){return(t*this.H.builds+e)*this.H.fats+n}at(t,e,n,i){let{builds:r,fats:a}=this.H,o=Math.min(r-2,Math.floor(n)),l=Math.min(a-2,Math.floor(i)),c=n-o,u=i-l,d=0;for(let h=0;h<2;h++){let f=h?e:1-e;if(f)for(let p=0;p<2;p++)for(let v=0;v<2;v++)d+=f*(p?c:1-c)*(v?u:1-u)*t[this.node(h,o+p,l+v)]}return d}solve({sex:t,height:e,weight:n,fat:i}){let r=e/Yo,a=Math.pow(r,2.3),o=n*(1-i)/Iv/a,l=o+n*i/Pv/a,c=this.H.litres,{builds:u,fats:d}=this.H,h=(m,g,_)=>{let w=0,M=g;if(_<=m(w))return w;if(_>=m(M))return M;for(let S=0;S<26;S++){let y=(w+M)/2;m(y)<_?w=y:M=y}return(w+M)/2},f=h(m=>this.at(c,t,m,0),u-1,o),p=h(m=>this.at(c,t,f,m),d-1,l),v=oe(Math.sqrt(l/this.at(c,t,f,p)),.93,1.14);return{sex:t,b:f,f:p,wide:v,height:e,k:r}}coef(t){let e=new Float32Array(this.K),{builds:n,fats:i,coef:r}=this.H,a=Math.min(n-2,Math.floor(t.b)),o=Math.min(i-2,Math.floor(t.f)),l=t.b-a,c=t.f-o;for(let u=0;u<2;u++){let d=u?t.sex:1-t.sex;if(d)for(let h=0;h<2;h++)for(let f=0;f<2;f++){let p=d*(h?l:1-l)*(f?c:1-c),v=r[this.node(u,a+h,o+f)];if(p)for(let m=0;m<this.K;m++)e[m]+=p*v[m]}}return e}field(t,e,n,i,r=0){let{n:a,near:o,groups:l}=this,c=l.length,u=l.map(A=>t.includes(A)),d=l.indexOf("core"),h=l.indexOf("abs"),f=l.indexOf("chest"),p=l.indexOf("frontShoulder"),v=this.low,m=this.bust,g=this.bone,_=this.collar,w=this.front,M=l.indexOf("traps"),S=oe((r-.1)/.6);if(!t.length){for(let A=0;A<a;A++)e[A*i+n]=-127;return}let y=this.tmp||(this.tmp=new Float32Array(a));for(let A=0;A<a;A++){let x=255,T=400,C=-1;for(let P=0;P<c;P++){let U=o[P*a+A]+(P===d?g[A]+160*_[A]:P===M?w[A]:P===h?v[A]:0);u[P]?U<x&&(x=U,C=P):U<T&&(T=U)}if(y[A]=oe(Math.min(T-x,160+100*_[A]-x),-60,90),S&&(C===f||C===p)){let P=S*(C===f?1:oe((.186-Math.abs(this.mean[A*4]))/.045));P&&(y[A]=Math.min(y[A],On(90,-10+m[A]*.32,P)))}}this.even(y,0,1,2);for(let A=0;A<a;A++)e[A*i+n]=oe(y[A],-127,127)}},jc=class{constructor(t){this.F=t;let e=t.n;this.P=new Float32Array(e*4),this.N=new Float32Array(e*3),this.J={};let n=this.geometry=new te;n.setIndex(t.attr.index);for(let i of["bone","weight","fibre"])n.setAttribute(i,t.attr[i]);n.setAttribute("border",t.border),n.setAttribute("position",this.aP=new Wt(this.P,4).setUsage(Ri)),n.setAttribute("normal",this.aN=new Wt(this.N,3).setUsage(Ri)),n.boundingSphere=new Yn(new L(0,1,0),3)}set(t){let{F:e,P:n,N:i}=this,{n:r,mean:a,dirs:o,tri:l,seam:c}=e,u=e.coef(t),d=r*4;this.s=t,n.set(a);for(let I=0;I<e.K;I++){let O=u[I],J=o[I];if(Math.abs(O)>1e-7)for(let X=0;X<d;X++)n[X]+=O*J[X]}e.calmDown(n,4,e.flat,3);let h=this.cut=oe(1-(t.f-.4)/3.4)*On(1,.55,t.sex);if(h>.01)for(let I=0;I<d;I++)n[I]+=h*e.relief[I];let f=t.k,p=Math.pow(f,1.07),v=Math.pow(f,.96),m=Math.pow(f,.55),g=Yo*f/(p*.9+v*.6+m*.25),_=Math.pow(f,.65)*t.wide,w=I=>{let O=.5*(I-.9-Math.sqrt((I-.9)**2+.0016)),J=.5*(I-1.5+Math.sqrt((I-1.5)**2+4e-4));return(p*(.9+O)+v*(I-.9-O-J)+m*J)*g},M=w(0),S=Yo*f/(w(Yo)-M),y=On(m*g,_,.25),A=I=>{let O=oe((I-1.44)/.1),J=O*O*(3-2*O);return On(_,y,J)},x=1-t.sex,T=(I,O,J)=>{let X=oe((J-I)/(O-I));return X*X*(3-2*X)},C=I=>1+(.1+.06*x)*T(1.455,1.5,I)+(.12+.03*x)*T(1.5,1.545,I)*(1-.62*T(1.55,1.66,I)),P=this.Q||(this.Q=new Float32Array(d)),U=e.relief,G=1.9*h;for(let I=0;I<d;I+=4){let O=n[I+1],J=A(O),X=O>1.455?C(O):1,j=J*X,nt=J*(1+(X-1)*.22);P[I]=(n[I]+G*U[I])*j,P[I+2]=(n[I+2]+G*U[I+2])*nt,n[I]*=j,n[I+2]*=nt,n[I+1]=(w(O)-M)*S,P[I+1]=n[I+1]+G*U[I+1]}let N=e.H,k=N.nj;for(let I=0;I<k;I++){let O=[N.jm[I*3],N.jm[I*3+1],N.jm[I*3+2]];for(let X=0;X<e.K;X++)for(let j=0;j<3;j++)O[j]+=u[X]*N.jd[X][I*3+j];let J=A(O[1]);this.J[N.joints[I]]=[O[0]*J,(w(O[1])-M)*S,O[2]*J]}{let I=this.palm=cf(this.J.wrist,this.J.hand),O=.092*I.s;I.b=_*On(1,.9,t.sex),this.J.knuckle=I.at.map((J,X)=>J+I.d[X]*O)}this.edge=e.side.map((I,O)=>I.length?I.reduce((J,X)=>J+Math.abs(n[X*4]),0)/I.length:[.058,.07,.074,.07][O]*_),this.rest=e.at(N.rest,t.sex,t.b,t.f),this.lean=1-oe((t.f-2.2)/2.8);{let I=oe((this.lean-.32)/.6);this.pads=I*I*(3-2*I)*On(1,.6,t.sex)}i.fill(0);for(let I=0;I<l.length;I+=3){let O=l[I],J=l[I+1],X=l[I+2],j=O*4,nt=J*4,Lt=X*4,V=P[nt]-P[j],H=P[nt+1]-P[j+1],ht=P[nt+2]-P[j+2],lt=P[Lt]-P[j],B=P[Lt+1]-P[j+1],$=P[Lt+2]-P[j+2],ct=H*$-ht*B,dt=ht*lt-V*$,st=V*B-H*lt,xt=O*3,yt=J*3,rt=X*3;i[xt]+=ct,i[xt+1]+=dt,i[xt+2]+=st,i[yt]+=ct,i[yt+1]+=dt,i[yt+2]+=st,i[rt]+=ct,i[rt+1]+=dt,i[rt+2]+=st}for(let I=0;I<r;I++){let O=I*3;c[I]&&(i[O]=0,n[I*4]=0);let J=1/(Math.sqrt(i[O]*i[O]+i[O+1]*i[O+1]+i[O+2]*i[O+2])||1);i[O]*=J,i[O+1]*=J,i[O+2]*=J}e.calmDown(i,3,e.sheen,5),this.aP.needsUpdate=this.aN.needsUpdate=!0}},Xo={hips:null,spine1:"hips",spine2:"spine1",chest:"spine2",neck:"chest",head:"neck",clavicle:"chest",upperArm:"clavicle",foreArm:"upperArm",hand:"foreArm",fingers:"hand",thigh:"hips",shin:"thigh",foot:"shin",toes:"foot"},$c={hips:"root",spine1:"spine1",spine2:"spine2",chest:"chest",neck:"neck",head:"head",clavicle:"clav",upperArm:"shoulder",foreArm:"elbow",hand:"wrist",fingers:"knuckle",thigh:"hip",shin:"knee",foot:"ankle",toes:"ball"},Uv=new Set(["hips","spine1","spine2","chest","neck","head"]),qo=new Je,Nv=new qn,Jc=new L,$o=class{constructor(t){this.bones=t,this.real=Array.from({length:t.length},()=>new pe),this.dual=Array.from({length:t.length},()=>new pe),this.T={};for(let e of t)this.T[e]={q:new Je,p:new L}}set(t,e,n){let{J:i}=t;for(let r of this.bones){let a=this.T[r],o=Xo[r]&&this.T[Xo[r]],l=e[r+(n<0?"L":"R")]||e[r]||[0,0,0],c=i[$c[r]],u=Xo[r]&&i[$c[Xo[r]]],d=Uv.has(r),[h,f,p]=l;d&&n<0&&(f=-f,p=-p),r==="upperArm"&&(p+=t.rest*Math.cos(h*$i)),r==="fingers"?(this.grip=oe(h/82),qo.setFromAxisAngle(Jc.fromArray(t.palm.f),-h*.62*$i)):qo.setFromEuler(Nv.set(-h*$i,f*$i,p*$i,r==="upperArm"||r==="thigh"?"ZXY":"YXZ")),r==="hand"&&(this.twist=-f*$i),o?(a.q.copy(o.q).multiply(qo),a.p.set(c[0]-u[0],c[1]-u[1],c[2]-u[2]).applyQuaternion(o.q).add(o.p)):(a.q.copy(qo),a.p.set(c[0],c[1],c[2]),e.move&&(a.p.x+=e.move[0]*n,a.p.y+=e.move[1],a.p.z+=e.move[2]))}this.bones.forEach((r,a)=>{let o=this.T[r],l=i[$c[r]],c=o.q;Jc.set(-l[0],-l[1],-l[2]).applyQuaternion(c).add(o.p);let{x:u,y:d,z:h}=Jc,f=1;a&&c.x*this.real[0].x+c.y*this.real[0].y+c.z*this.real[0].z+c.w*this.real[0].w<0&&(f=-1),this.real[a].set(c.x*f,c.y*f,c.z*f,c.w*f),this.dual[a].set(.5*f*(u*c.w+d*c.z-h*c.y),.5*f*(-u*c.z+d*c.w+h*c.x),.5*f*(u*c.y-d*c.x+h*c.w),.5*f*(-u*c.x-d*c.y-h*c.z))})}point(t,e){let n=this.T[t];return[n.p.x*e,n.p.y,n.p.z]}},Dv=`
  attribute vec4 bone, weight; uniform vec4 bR[15], bD[15]; uniform float side;
  void skin(inout vec3 p, inout vec3 n) {
    vec4 r = vec4(0.), d = vec4(0.), r0 = bR[int(bone.x)];
    for (int i = 0; i < 4; i++) { int b = int(bone[i]); float w = weight[i]; vec4 q = bR[b]; if (dot(q, r0) < 0.) w = -w; r += q * w; d += bD[b] * w; }
    float l = 1. / length(r); r *= l; d *= l;
    p = p + 2. * cross(r.xyz, cross(r.xyz, p) + r.w * p) + 2. * (r.w * d.xyz - d.w * r.xyz + cross(r.xyz, d.xyz));
    n = n + 2. * cross(r.xyz, cross(r.xyz, n) + r.w * n);
    p.x *= side; n.x *= side;
  }`,Fv=`
  ${Dv}
  attribute vec4 fibre, glow, border, position4;
  varying vec3 vN, vP, vF; varying vec4 vG, vB; varying float vO, vY, vC, vX, vZ, vA, vQ;
  uniform float tall, breath, flip, lifted, grip, twist; uniform vec3 joints[6], hw, hd, hf, hn; uniform vec2 hs;
  void bend(inout vec3 v, inout vec3 m, vec2 o, float a) { float c = cos(a), s = sin(a); vec2 r = v.xz - o; v.xz = o + vec2(c * r.x - s * r.y, s * r.x + c * r.y); m.xz = vec2(c * m.x - s * m.z, s * m.x + c * m.z); }
  // the forearm turns along with the hand, and the hand closes: three joints in the fingers, three in the thumb
  void arm(inout vec3 p, inout vec3 n, float fo, float ha, float fi) {
    if (fo > .01 && abs(twist) > .01) { vec3 a = joints[0], x = joints[1] - a, v = p - a; float l = length(x); x /= l; float s = dot(v, x), t = twist * fo * smoothstep(.06, 1., s / l), c = cos(t), k = sin(t); p = a + v * c + cross(x, v) * k + x * s * (1. - c); n = n * c + cross(x, n) * k + x * dot(x, n) * (1. - c); }
    if (ha + fi > .5 && grip > .01) {
      mat3 A = mat3(hd, hf, hn); vec3 v = (p - hw) * A, m = n * A; float d = v.x / hs.x, f = v.y / hs.y, z = v.z / hs.y;
      if (fi > .3) { float g = f - .006, e = max(f, -.015), d2 = .139 - 14. * g * g, d3 = d2 + .0262 - 5. * g * g; bend(v, m, vec2(d3 * hs.x, (.018 - .14 * e) * hs.y), grip * .50 * smoothstep(-.006, .006, d - d3)); bend(v, m, vec2(d2 * hs.x, (.0078 - .09 * e) * hs.y), grip * 1.48 * smoothstep(-.008, .008, d - d2)); }
      else { float k = smoothstep(-.004, .004, f - (.0370 + .17 * (d - .075))), s = (d - .058) * .935 + (f - .039) * .317 + (z - .009) * .158; bend(v, m, vec2(.106 * hs.x, .0165 * hs.y), -grip * k * .95 * smoothstep(-.007, .007, s - .051)); bend(v, m, vec2(.084 * hs.x, .0125 * hs.y), -grip * k * .70 * smoothstep(-.008, .008, s - .028)); bend(v, m, vec2(.053 * hs.x, .010 * hs.y), grip * k * 1.25 * smoothstep(-.016, .014, s + .002)); float a = grip * k * .42 * smoothstep(-.010, .020, s), co = cos(a), si = sin(a); vec2 o = vec2(.036, .010) * hs.y, r = v.yz - o; v.yz = o + vec2(co * r.x - si * r.y, si * r.x + co * r.y); m.yz = vec2(co * m.y - si * m.z, si * m.y + co * m.z); }
      p = hw + A * v; n = A * m;
    }
  }
  // where a point lies around a limb: x = the angle (0 is the front), y = how far along
  vec2 around(vec3 p, vec3 a, vec3 b) { vec3 d = b - a, v = p - a; float l = length(d); d /= l; float s = dot(v, d); v -= d * s; vec3 x = normalize(cross(d, vec3(0., 0., 1.))), z = cross(x, d); return vec2(atan(dot(v, x), dot(v, z)), s / l); }
  void main() {
    vec3 p = position4.xyz, n = normal; vY = p.y / tall; vO = position4.w * ${(1/.03).toFixed(4)};
    float ch = 0., ua = 0., fo = 0., ha = 0., fi = 0.; vec4 li = vec4(0.); for (int i = 0; i < 4; i++) { int b = int(bone[i]); if (b == ARM + 1) fo += weight[i]; else if (b == ARM + 2) ha += weight[i]; else if (b == ARM + 3) fi += weight[i]; if (b == 3) ch += weight[i]; else if (b == ARM) ua += weight[i]; else if (b == ARM + 1 || b == ARM + 2) li.x += weight[i]; else if (b == 4) li.y += weight[i]; else if (b == ARM + 4) li.z += weight[i]; else if (b == ARM + 5) li.w += weight[i]; }
    // the long bundles under the skin of the forearm, the neck and the legs
    { vec2 q; float n = 0., k = 0.; if (li.x > .45) { q = around(p, joints[0], joints[1]); n = 3.1; k = li.x * 1.25 * smoothstep(.02, .22, q.y) * smoothstep(1.32, 1.02, q.y); q.x += q.y * .55; } else if (li.y > .3) { q = around(p, joints[5], joints[5] + vec3(0., -.10, .035)); n = 2.9; k = li.y * 1.5; } else if (li.z > .5) { q = around(p, joints[2], joints[3]); n = 2.5; k = li.z * .60 * smoothstep(-.02, .20, q.y) * smoothstep(1., .72, q.y); q.x -= q.y * .30; } else if (li.w > .5) { q = around(p, joints[3], joints[4]); n = 1.9; k = li.w * .45 * smoothstep(.05, .25, q.y) * smoothstep(1., .7, q.y); } vQ = q.x * n; vA = k * smoothstep(3.05, 2.55, abs(q.x)); } vO *= 1. - .9 * lifted * smoothstep(.25, .85, 4. * ch * ua); p += n * breath * .0055 * ch * smoothstep(.10, .0, abs(vY - .735));
    arm(p, n, fo, ha, fi); skin(p, n); vec4 w = modelMatrix * vec4(p, 1.); w.y *= flip; vP = w.xyz; vN = mat3(modelMatrix) * n; vN.y *= flip; vF = fibre.xyz; vC = fibre.w; vG = glow; vB = border; vX = abs(position4.x); vZ = position4.z;
    gl_Position = projectionMatrix * viewMatrix * w;
  }`,Ov=`
  uniform float dawn, time; float pane = 1., quiet = 1.;
  float strip(float x, float c, float w, float s) { return smoothstep(w + s, max(0., w - s * .4), abs(x - c)); }
  // the room around the figure: tall blue lights at both sides, a blue wall behind, a soft strip above, dawn from below
  vec3 room(vec3 r, float s, float low) {
    float a = atan(abs(r.x), r.z) * 57.29578, up = r.y;
    float mid = smoothstep(-.86, -.30, up) * smoothstep(.98, .55, up);
    vec3 c = vec3(.02, .15, 1.) * smoothstep(74. - s * 40., 96., a) * smoothstep(-.98, -.35, up) * smoothstep(.92, .42, up) * .95;
    c += vec3(.38, .62, .95) * max(strip(a, 92., 4., 7. + s * 40.), smoothstep(84., 93., a) * min(1., low * 2.4) * .80) * mid * 1.05;
    // one broad soft lamp in between gives the trunk and the limbs their volume; the head stays clean
    c += vec3(.05, .24, 1.) * strip(a, 60., 5., 22. + s * 30.) * mid * .26 * (1.1 - pane);
    float az = atan(r.x, r.z) * 57.29578, near = 1.1 - pane;
    // two quiet lamps in front and one high up, so the belly and the thighs show what is under the skin
    c += (vec3(.03, .20, 1.) * strip(az, -33., 5., 17.) * .95 + vec3(.03, .18, 1.) * strip(az, 27., 3., 15.) * .60) * mid * near * quiet;
    c += vec3(.05, .24, 1.) * smoothstep(.16, .58, up) * smoothstep(.96, .70, up) * smoothstep(75., 20., a) * .34 * near;
    c += vec3(.50, .70, 1.) * strip(az, -30., 15., 9. + s * 30.) * strip(up, .72, .12, .07 + s * .6) * mix(.35, 1., smoothstep(-52., -14., az)) * pane;
    c += vec3(.10, .30, 1.) * strip(up, .90, .02, .07 + s) * smoothstep(130., 60., a) * .42;
    c += vec3(1., .38, .07) * smoothstep(-.50 + s * .4, -.95, up) * dawn * low * .8;
    return c * mix(.72, 1.14, smoothstep(-.35, .35, r.x));
  }`,Bv=`
  precision highp float;
  ${Ov}
  varying vec3 vN, vP, vF; varying vec4 vG, vB; varying float vO, vY, vC, vX, vZ, vA, vQ;
  uniform vec4 edge; uniform float pads, rows, turn, cut, lean, lines, xray, fade, strong, second, flash, wave, ground, done; uniform vec3 warm, warm2, waveTint;
  // slope of a value along the skin (exact inside every triangle, so no speckles)
  vec3 slope(vec3 n, float u) {
    vec3 px = dFdx(vP), py = dFdy(vP), a = cross(py, n), b = cross(n, px); float det = dot(px, a);
    return abs(det) < 1e-12 ? vec3(0.) : (dFdx(u) * a + dFdy(u) * b) / det;
  }
  float thin(float v, float half_) { float d = abs(v) / max(fwidth(v), 1e-4); return 1. - smoothstep(half_ - .55, half_ + .75, d); }
  void main() {
    vec3 V = normalize(cameraPosition - vP), n0 = normalize(vN); if (dot(n0, V) < 0.) n0 = normalize(n0 - V * dot(n0, V) * 1.02);
    // where two muscles meet runs a thin bright line
    float mm = 700. * (length(dFdx(vP)) + length(dFdy(vP))), half_ = max(.34, .95 / mm), sure = smoothstep(.0, .5, cut);
    float edgeLine = max(thin(vB.x, half_), max(thin(vB.y, half_), thin(vB.z, half_))), inner = thin(vB.w, half_) * smoothstep(.55, .95, cut);
    float middle = (1. - smoothstep(half_ * mm * .001, (half_ + 1.2) * mm * .001, vX)) * smoothstep(.505, .53, vY) * smoothstep(.80, .70, vY);
    float broken = smoothstep(-.55, .25, sin(vY * 131. + 2.4 * sin(vY * 47. + vX * 70.)) + .55 * sin(vX * 190. + vY * 60.));
    // fine lines along the muscles
    float x = vF.x * 5.0, fw = fwidth(x), see = lines * vF.y * vF.z * lean, s1 = see * smoothstep(.50, .16, fw), s2 = see * smoothstep(.50, .16, fw * 2.37);
    float w1 = 6.2832 * x, w2 = 6.2832 * (x * 2.37 + .3), ridge = .5 + .5 * cos(w1) * s1;
    float q = vQ + .16 * sin(vY * 27. + vQ * 1.3) + .07 * sin(vY * 71. + vQ * 2.9), wq = fwidth(q), bundle = vA * mix(.34, 1., lean) * smoothstep(.75, .25, wq), calmSide = 1. - smoothstep(.445, .495, vY) * smoothstep(.775, .755, vY) * smoothstep(.215, .185, vX);
    vec3 n = normalize(n0 + slope(n0, x) * (sin(w1) * s1 * .00145 + sin(w2) * s2 * .00075) * max(0., 1. - .7 * vA) * calmSide + slope(n0, q) * sin(6.2832 * q) * bundle * .0052);
    // the belly: soft cushions beside the middle line, deeper on a lean body, gone on a heavy one
    float dent = 0., pad = pads * smoothstep(.004, .035, vZ) * smoothstep(.520, .560, vY) * smoothstep(.724, .700, vY) * step(vX, .20);
    if (pad > .01) {
      float wide = mix(mix(mix(edge.x, edge.y, smoothstep(.566, .611, vY)), edge.z, smoothstep(.611, .657, vY)), edge.w, smoothstep(.657, .700, vY)) * mix(.42, 1., smoothstep(.515, .575, vY)), y = vY + .0050 * sin(vX * 46. + 1.) - .0020, a0 = step(.6068, y), a1 = step(.6389, y), a2 = step(.6720, y);
      float lo = mix(mix(mix(.500, .6068, a0), .6389, a1), .6720, a2), hi = mix(mix(mix(.6068, .6389, a0), .6720, a1), .7220, a2), u = vX / wide, v = (y - lo) / (hi - lo), cu = 2. * u - 1., cv = 2. * v - 1., in_ = smoothstep(1.10, .94, u);
      float P = max(0., 1. - pow(abs(cu), 2.6)), Pd = -5.2 * sign(cu) * pow(abs(cu), 1.6) * in_, R = max(0., 1. - pow(abs(cv), 4.)), Rd = -9.5 * sign(cv) * pow(abs(cv), 3.) * smoothstep(0., .16, min(v, 1. - v)) / (hi - lo);
      vec3 gu = slope(n0, vX) / wide, gv = slope(n0, vY); n = normalize(n - pad * .0068 * (gu * Pd * (.58 + .42 * R) + gv * smoothstep(0., .5, P) * in_ * .40 * Rd * rows)); dent = pad * in_ * (1. - P * (.45 + .55 * R));
    }
    float nv = clamp(dot(n, V), 0., 1.), rim = pow(1. - clamp(dot(n0, V), 0., 1.), 3.);
    float groove = mix(1., smoothstep(3., 24., vC), cut), open = clamp(vO, 0., 1.) * mix(.35, 1., groove), shade = mix(.06, 1., smoothstep(.10, .80, open)) * mix(.45, 1., smoothstep(.015, .085, vY)) * (1. - .55 * dent);
    float F = .42 + .58 * pow(1. - nv, 2.);
    vec3 c = vec3(.004, .007, .020) + vec3(.0, .012, .07) * pow(1. - nv, 1.5);
    float low = smoothstep(.40, .02, vY); pane = mix(.16, 1., smoothstep(.85, .885, vY));
    c += (room(reflect(-V, n), .06, low) * .72 + room(reflect(-V, n0), .0, low) * .42) * F * shade;
    float side = 1. - clamp(dot(n0, V), 0., 1.), high = smoothstep(fade + .055, fade + .315, vY); c += vec3(.01, .12, 1.) * rim * mix(.66, .30, high) * shade; c *= 1. - mix(.22, .84, high) * smoothstep(.44, .66, side);
    // every cushion of the belly carries one soft light of its own
    if (pad > .01) { float s1_ = max(0., dot(n, normalize(vec3(-.30, .40, 1.)))), s2_ = max(0., dot(n, normalize(vec3(.42, .26, 1.)))); c += (vec3(.03, .20, 1.) * pow(s1_, 40.) * .80 + vec3(.02, .15, .95) * pow(s2_, 46.) * .42) * pad * smoothstep(1.25, .80, vX / edge.z) * shade; }
    float hips = smoothstep(.478, .500, vY) * smoothstep(.590, .565, vY), flank = smoothstep(.040, .052, vX) * smoothstep(.215, .185, vX) * smoothstep(.555, .575, vY) * smoothstep(.742, .728, vY); float ink = max(max(edgeLine, inner * .5) * sure * broken * (1. - .80 * hips) * (1. - .80 * flank), middle * mix(.45, 1., sure) * mix(.62, 1., broken)) * mix(.5, 1., shade) * smoothstep(.02, .12, vY);
    c = mix(c, vec3(.36, .57, 1.) * (.62 + .70 * pow(1. - nv, .8)), ink * .84);
    // bundles that catch the light: many on the forearms and the neck, a few long ones on the legs
    if (bundle > .01) { float id = floor(q + .5), r = fract(sin(id * 12.9898) * 43758.5453), k = smoothstep(max(.10, wq * 1.25) + .10, .0, abs(q - id - .16)), run = smoothstep(-1.0, .15, sin(vY * (17. + 9. * r) + id * 2.7) + .45 * sin(vY * 61. + id * 5.1)); c += mix(vec3(.08, .26, 1.), vec3(.60, .80, 1.), k * .95) * k * run * (.45 + .55 * r) * bundle * mix(.55, 1., shade) * (1.15 + .35 * pow(1. - nv, .7)); }
    // the breastbone: a pale strip between the two halves of the chest
    { float s = smoothstep(.0082, .0040, vX + .0016 * sin(vY * 210.)) * smoothstep(.716, .728, vY) * smoothstep(.812, .796, vY) * smoothstep(.0, .03, vZ); c = mix(c, vec3(.34, .54, 1.) * (.55 + .45 * smoothstep(-.4, .5, sin(vY * 330.))), s * mix(.25, .80, lean) * sure); }
    // muscles that work today
    vec4 g = smoothstep(vec4(-2.), vec4(5.), vG);
    float a = mix(g.x, g.z, turn), b = mix(g.y, g.w, turn) * (1. - a);
    float edge = mix(smoothstep(-3., 24., vG.x), smoothstep(-3., 24., vG.z), turn), edge2 = mix(smoothstep(-3., 24., vG.y), smoothstep(-3., 24., vG.w), turn);
    // lit from the front and a little from below, like everything else that glows here
    vec3 L = normalize(vec3(-.10, -.34, .94)); float wrap = clamp((dot(mix(n0, n, .35), L) + .20) / 1.20, 0., 1.); wrap = mix(wrap, wrap * wrap, .75);
    float behind = smoothstep(.01, -.05, vZ);
    // copper while it is waiting, bright gold once it has been trained
    vec3 body = mix(warm, vec3(1., .56, .17), done), deep = mix(vec3(.13, .050, .026), vec3(.40, .13, .030), done);
    vec3 hot = mix(body * mix(vec3(.26, .17, .13), vec3(.62, .44, .30), done), body, smoothstep(.02, mix(mix(1.08, .72, smoothstep(.45, .72, vY)), 1.12, behind), wrap)); hot = mix(hot, mix(vec3(.90, .56, .28), vec3(1., .88, .62), done), smoothstep(.50, 1., wrap) * mix(.70, .92, done) * mix(.20, 1., smoothstep(.40, .74, vY)) * (1. - .72 * behind));
    // metal under glass, lit from the height of the chest
    // the strands of the muscle, darker towards the collarbone
    { float st = pow(max(0., .5 - .5 * cos(w1)), 2.5) * s1 * .62 + pow(max(0., .5 - .5 * cos(w2)), 2.) * s2 * .30; hot *= 1. - (1. - .55 * done) * st * mix(.55, 1., smoothstep(.735, .80, vY)); hot *= mix(1., mix(.52, .86, done), smoothstep(.765, .825, vY) * (1. - behind)); }
    hot *= mix(mix(.58, .80, done), 1., smoothstep(.06, .66, vY)) * (1. - .10 * behind); quiet = .28; float gloss = dot(room(reflect(-V, n0), .10, low), vec3(.30, .45, .25)); hot += vec3(1., .74, .46) * gloss * mix(.46, .30, done) + mix(vec3(.05, .16, .9) * .42, vec3(1., .46, .10) * .70, done) * rim;
    hot *= mix(.30, 1., shade) * mix(vec3(1.), mix(deep * 1.9, vec3(1.), smoothstep(2., 22., vC)) * mix(.74, 1.06, smoothstep(14., 58., vC)), .35 + .65 * cut) * mix(deep, vec3(1.), max(edge, edge2)); hot = mix(hot, deep * .55, max(max(max(thin(vB.x, half_ * 1.5), thin(vB.y, half_ * 1.5)), thin(vB.z, half_ * 1.5)), thin(vB.w, half_ * 1.1) * .55) * .86 * sure); hot += body * flash * .8;
    // a slow glow runs through what you trained
    hot *= 1. + done * (.10 + .16 * exp(-pow((fract(vY * 1.6 - time * .11) - .5) / .16, 2.)));
    float nape = smoothstep(.858, .826, vY); a *= nape; b *= nape; vec3 calmer = c * .45 + hot * mix(vec3(.44, .36, .32), vec3(.50, .42, .36), done);
    c = mix(c, hot, a * strong);
    c = mix(c, calmer, b * second * mix(.55, 1., edge2));
    // the light that runs up the body: gold takes the place of the blue. Added together they'd turn lilac
    if (wave > -.5) { float q = (vY - wave) / .055, w = exp(-q * q) * (.22 + .9 * pow(1. - clamp(dot(n0, V), 0., 1.), 1.5)) + smoothstep(wave, wave - .25, vY) * smoothstep(wave - .55, wave - .1, vY) * rim * .5; c *= mix(vec3(1.), mix(vec3(.75, .55, .06), vec3(1.), step(waveTint.r, waveTint.b)), min(1., w * 1.7)); c += waveTint * w; }
    float alpha = 1.;
    #ifdef XRAY
      float f = pow(1. - clamp(dot(n0, V), 0., 1.), 1.8); vec3 xr = vec3(.02, .16, 1.) * (f * 1.05 + .015) + vec3(.45, .70, 1.) * pow(f, 4.) * .8; alpha = mix(1., clamp(f * .9 + .24, 0., 1.), xray); c = mix(c, xr / max(alpha, .2), xray);
    #endif
    alpha *= smoothstep(fade, fade + .10, vY);
    if (ground > 0.) alpha *= ground * smoothstep(-.42, .0, vP.y);
    c = min(c, 1.); gl_FragColor = vec4(c * alpha, alpha);
  }`,kv=`
  precision highp float; varying vec3 vN, vP, vF; varying vec4 vG; varying float vO, vY; uniform vec3 tint; uniform float power, time, lean, inner;
  void main() {
    vec3 V = normalize(cameraPosition - vP), n = normalize(vN); float q = 1. - clamp(abs(dot(n, V)), 0., 1.), f = pow(q, 2.2);
    float sweep = .72 + .28 * sin(vP.y * 7. - time * 1.4); vec3 c = tint * (pow(q, 3.4) * 1.15 + smoothstep(.62, .86, q) * .55) * sweep + vec3(1., .95, .85) * pow(q, 8.) * .4;
    if (inner > .5) { float x = vF.x * 4., w = fwidth(x), fib = smoothstep(.5, .1, abs(fract(x) - .5)) * vF.y * smoothstep(.7, .25, w), lit = smoothstep(-2., 5., vG.z); c = tint * (f * .9 + fib * .34 * (1. - f) + .035) + vec3(1., .42, .10) * lit * (.16 + fib * .8 + f * .6); }
    c *= power * smoothstep(-.1, .06, vP.y + .02); c = min(c, 1.); gl_FragColor = vec4(c, inner > .5 ? 0. : clamp(max(c.r, max(c.g, c.b)) * 1.05, 0., 1.));
  }`,of="precision mediump float; void main() { gl_FragColor = vec4(IT); }",lf={blending:rn,blendSrc:Qe,blendDst:Qe},Ci=class{constructor(t,{ghost:e=!1,inner:n=!1,flat:i=!1}={}){this.F=t,this.shape=new jc(t),this.group=new ve,this.rig=[new $o(t.bones),new $o(t.bones)],this.pose={},this.glow=new Int8Array(t.n*4).fill(-127),this.shape.geometry.setAttribute("glow",this.aG=new Wt(this.glow,4)),this.shape.geometry.setAttribute("position4",this.shape.aP);let r=this.U={cut:{value:1},done:{value:0},dawn:{value:.6},time:{value:0},tall:{value:1.75},turn:{value:1},lean:{value:1},edge:{value:new pe(.058,.07,.074,.07)},pads:{value:0},rows:{value:1},lines:{value:1},xray:{value:0},fade:{value:-1},strong:{value:1},second:{value:.75},flash:{value:0},wave:{value:-1},waveTint:{value:new L(1,.58,.2)},breath:{value:0},joints:{value:Array.from({length:6},()=>new L)},hw:{value:new L},hd:{value:new L},hf:{value:new L},hn:{value:new L},hs:{value:new Ft(1,1)},warm:{value:new L(.76,.385,.15)},warm2:{value:new L(.44,.21,.085)},tint:{value:new L(1,.76,.42)},power:{value:1},inner:{value:n?1:0}};this.meshes=[1,-1].map((a,o)=>{let l=new Bt({vertexShader:Fv.replace(/ARM/g,t.bones.indexOf("upperArm")),fragmentShader:i?of.replace("IT","1., 0., 0., 1."):e?kv:Bv,uniforms:{...r,flip:{value:1},ground:{value:0},lifted:{value:0},grip:{value:0},twist:{value:0},side:{value:a},bR:{value:this.rig[o].real},bD:{value:this.rig[o].dual}},side:a>0?He:Ae,transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an,depthWrite:!e,depthTest:!e,...i?lf:{},defines:e?{}:{XRAY:1}}),c=new Ht(this.shape.geometry,l);return c.frustumCulled=!1,this.group.add(c),c})}become(t){this.shape.set(t.b===void 0?this.F.solve(t):t),this.U.tall.value=this.shape.s.height,this.U.lean.value=this.shape.lean,this.U.cut.value=this.shape.cut,this.U.edge.value.fromArray(this.shape.edge),this.U.pads.value=this.shape.pads,this.U.rows.value=1-.65*this.shape.s.sex,["elbow","wrist","hip","knee","ankle","neck"].forEach((i,r)=>this.U.joints.value[r].fromArray(this.shape.J[i]));let e=this.shape.palm,n=this.U;n.hw.value.fromArray(e.at),n.hd.value.fromArray(e.d),n.hf.value.fromArray(e.f),n.hn.value.fromArray(e.n),n.hs.value.set(e.s,e.b)}muscles(t,e=[],n=0){let{glow:i,U:r}=this,a=this.F.n;if(r.turn.value>=.5)for(let o=0;o<a;o++)i[o*4]=i[o*4+2],i[o*4+1]=i[o*4+3];this.F.field(t,i,2,4,n),this.F.field(e,i,3,4,n),this.aG.needsUpdate=!0,r.turn.value=0}stand(t,{free:e=0,lift:n=0,back:i=0,on:r,much:a=1}={}){this.pose=t;let o=this.shape.J,[l,c]=this.rig;if(l.set(this.shape,t,1),c.set(this.shape,t,-1),r&&a>.01){let p=this.shape.s.height/1.78;for(let v=0;v<2;v++){let m=Math.min(...[l,c].map(M=>Math.min(M.T.foot.p.y-o.ankle[1],M.T.toes.p.y-o.ball[1]))),g=Math.min(l.T[r].p.y,c.T[r].p.y)-m,_=Math.abs(l.T[r].p.z-l.T.toes.p.z)||1,w=oe(a*((r==="hand"?.043:.05)*p-g)/_,-.35,.35)/$i;t={...t,hips:[t.hips[0]+w,t.hips[1],t.hips[2]],toes:[t.toes[0]-w,0,0]},l.set(this.shape,t,1),c.set(this.shape,t,-1)}}let u=[l,c].map(p=>({up:Math.min(p.T.foot.p.y-o.ankle[1],p.T.toes.p.y-o.ball[1]),x:p.T.foot.p.x,z:p.T.toes.p.z-o.ball[2]})),d=Math.min(u[0].up,u[1].up);[l,c].forEach((p,v)=>{let m=o.elbow[1]-o.shoulder[1],g=oe((p.T.foreArm.p.y-p.T.upperArm.p.y-m)/-m/1.1-.25),_=this.meshes[v].material.uniforms;_.lifted.value=g,_.grip.value=p.grip||0,_.twist.value=p.twist||0});let h=u.map(p=>Math.max(0,1-(p.up-d)/.05)),f=h[0]+h[1];this.group.children.forEach(p=>p.position.set((-(u[0].x*h[0]-u[1].x*h[1])/f+(h[0]-h[1])/f*o.ankle[0])*(1-e),n-d,-(u[0].z*h[0]+u[1].z*h[1])/f*(1-e)-i*o.headTop[1]/1.75)),this.mirrored&&this.mirrored.children.forEach((p,v)=>p.position.copy(this.group.children[v].position)),this.steps=[l,c].map((p,v)=>{let m=this.group.children[v].position;return[(v?-1:1)*(p.T.foot.p.x+p.T.toes.p.x)/2+m.x,(p.T.foot.p.z+p.T.toes.p.z)/2+m.z+.012,u[v].up-d+n]})}shadowOn(t){let e=new ve;return this.meshes.forEach(n=>{let i=new Bt({vertexShader:n.material.vertexShader,fragmentShader:of.replace("IT","0., 1., 0., 1."),uniforms:n.material.uniforms,side:n.material.side,depthTest:!1,depthWrite:!1,transparent:!0,...lf}),r=new Ht(n.geometry,i);r.frustumCulled=!1,e.add(r)}),t.add(e),this.flat=e,e}waist(){let{P:t,J:e}=this.shape,{belt:n}=this.F,i=0,r=0;for(let a of n)i=Math.max(i,t[a*4]),r+=t[a*4+1];return[i,r/n.length]}reflect(t){let e=this.mirrored=new ve;return this.meshes.forEach(n=>{let i=n.material.clone();i.uniforms={...n.material.uniforms,flip:{value:-1},ground:{value:.3}},i.side=n.material.side===He?Ae:He;let r=new Ht(n.geometry,i);r.frustumCulled=!1,r.renderOrder=-1,e.add(r)}),t.add(e),e}};var ff={chest:"Chest",back:"Back",shoulders:"Shoulders",quads:"Front thighs",hamstrings:"Back thighs",glutes:"Glutes",calves:"Calves",biceps:"Biceps",triceps:"Triceps",core:"Belly and core"},zv={chest:["chest"],back:["lats","traps","lowerBack"],shoulders:["frontShoulder","sideShoulder","rearShoulder"],quads:["quads"],hamstrings:["hamstrings"],glutes:["glutes"],calves:["calves"],biceps:["biceps","forearms"],triceps:["triceps"],core:["abs","obliques","serratus"]},ye=(s,t,e,n,i,r,a,o)=>({name:s,first:t,also:e,move:n,kg:i,sets:r,reps:a,unit:o}),df={bench:ye("Bench press",["chest"],["triceps","shoulders"],"bench",40,3,8),pushup:ye("Push-up",["chest"],["triceps","shoulders","core"],"pushup",0,3,10),incline:ye("Incline dumbbell press",["chest","shoulders"],["triceps"],"incline",14,3,10),press:ye("Overhead press",["shoulders"],["triceps"],"press",25,3,8),lateral:ye("Side raise",["shoulders"],[],"lateral",6,3,14),pushdown:ye("Triceps pushdown",["triceps"],[],"pushdown",18,3,12),row:ye("Bent-over row",["back"],["biceps"],"row",35,3,10),pulldown:ye("Lat pulldown",["back"],["biceps"],"pulldown",40,3,10),pullup:ye("Pull-up",["back","biceps"],["core"],"pulldown",0,3,5),curl:ye("Biceps curl",["biceps"],[],"curl",10,3,12),face:ye("Rear shoulder pull",["shoulders","back"],[],"face",12,3,14),squat:ye("Squat",["quads","glutes"],["hamstrings","core"],"squat",40,3,8),deadlift:ye("Deadlift",["hamstrings","glutes","back"],["core"],"hinge",50,3,6),rdl:ye("Hip hinge with weight",["hamstrings","glutes"],["back"],"hinge",35,3,10),lunge:ye("Lunge",["quads","glutes"],["hamstrings"],"lunge",10,3,10),calf:ye("Calf raise",["calves"],[],"calf",20,3,15),bridge:ye("Step-up",["glutes","quads"],["calves"],"stepup",0,3,12),plank:ye("Plank",["core"],["shoulders","glutes"],"plank",0,3,40,"sec"),knee:ye("Standing knee raise",["core"],["quads"],"knee",0,3,14),crunch:ye("Standing crunch",["core"],[],"crunch",0,3,15),twist:ye("Slow twist",["core"],["back"],"twist",0,3,16),run:ye("Easy run",["quads","calves"],["hamstrings","glutes","core"],"run",0,1,30,"min"),intervals:ye("Fast and slow",["quads","hamstrings","calves"],["glutes","core"],"run",0,6,2,"min"),walk:ye("Brisk walk",["calves","glutes"],["quads"],"walk",0,1,45,"min"),bike:ye("Bike ride",["quads","glutes"],["calves","hamstrings"],"bike",0,1,45,"min"),swim:ye("Swim",["back","shoulders"],["chest","core"],"swim",0,1,30,"min"),stretch:ye("Forward fold",["hamstrings","back"],["calves"],"fold",0,2,45,"sec"),side:ye("Side stretch",["core","back"],["shoulders"],"side",0,2,30,"sec"),warrior:ye("Long lunge hold",["quads","glutes"],["shoulders","core"],"warrior",0,2,40,"sec")};var Cs=s=>[...new Set(s.flatMap(t=>zv[t]||[]))];var cM=Cs(["chest","shoulders"]);var Ps={hips:[0,-3,3.4],spine1:[2,1,-2.6],spine2:[0,1,-1.6],chest:[-2,2,-1.2],neck:[1,2,.8],head:[-1,7,.8],upperArm:[3,0,-3],upperArmL:[1,0,-4],upperArmR:[5,0,-2],foreArm:[14,0,0],foreArmL:[19,0,0],hand:[4,-34,0],fingers:[8,0,0],thighR:[0,5,3.2],thighL:[11,11,4.5],shinL:[-19,0,0],footL:[8,0,0],thigh:[0,4,1],shin:[0,0,0],foot:[0,0,-2]},Re=(s,t,e,n={})=>({time:s,a:t,b:e,...n}),Xt={hips:[0,0,0],thigh:[2,4,3],shin:[-4,0,0],foot:[2,0,-3],spine1:[1,0,0],chest:[-1,0,0],neck:[0,0,0],head:[0,0,0],hand:[0,0,0],fingers:[30,0,0]},pn={hand:[0,-72,0],fingers:[82,0,0]},Pi={hand:[0,0,0],fingers:[82,0,0]},hf={...Xt,hips:[89,0,0],thigh:[-8,9,11],shin:[-79,0,0],foot:[-2,0,-4],neck:[-5,0,0],head:[-6,0,0],...pn},uf={...Xt,hips:[42,0,0],thigh:[44,9,11],shin:[-84,0,0],foot:[-2,0,-4],neck:[-10,0,0],head:[-10,0,0],...pn},Jo={bench:Re(2.8,{...hf,upperArm:[-6,0,40],foreArm:[96,0,0],clavicle:[0,-4,4],chest:[6,0,0]},{...hf,upperArm:[84,0,4],foreArm:[6,0,0],clavicle:[0,4,3],chest:[4,0,0]},{floor:!0,back:-.62,hold:"bar",bench:!0,reach:1.7,eye:.8,turn:-.92}),incline:Re(2.8,{...uf,upperArm:[16,0,38],foreArm:[122,0,0],clavicle:[0,0,5],chest:[5,0,0]},{...uf,upperArm:[128,0,-2],foreArm:[10,0,0],clavicle:[0,0,10],chest:[3,0,0]},{floor:!0,back:-.4,hold:"bells",bench:!0,reach:1.5,eye:.9,turn:-.8}),press:Re(2.6,{...Xt,...pn,upperArm:[34,0,22],foreArm:[138,0,0],clavicle:[0,0,4]},{...Xt,...pn,upperArm:[154,0,-15],foreArm:[14,0,0],clavicle:[0,0,20],spine1:[3,0,0]},{hold:"bar",top:.62,turn:-.72}),lateral:Re(2.8,{...Xt,...Pi,upperArm:[4,0,-5],foreArm:[12,0,0]},{...Xt,...Pi,upperArm:[14,0,54],foreArm:[18,0,0],clavicle:[0,0,16]},{hold:"bells",reach:1.72,turn:-.72}),pushdown:Re(2.2,{...Xt,...pn,hips:[-7,0,0],thigh:[10,4,3],upperArm:[14,0,-5],foreArm:[112,0,0]},{...Xt,...pn,hips:[-7,0,0],thigh:[10,4,3],upperArm:[8,0,-5],foreArm:[16,0,0]},{hold:"short",rope:[1.6,1,.1],turn:-.85}),row:Re(2.4,{...Xt,...pn,hips:[-46,0,0],thigh:[64,4,3],shin:[-26,0,0],foot:[8,0,-3],neck:[16,0,0],head:[10,0,0],upperArm:[48,0,-4],foreArm:[10,0,0],clavicle:[0,5,0]},{...Xt,...pn,hips:[-46,0,0],thigh:[64,4,3],shin:[-26,0,0],foot:[8,0,-3],neck:[16,0,0],head:[10,0,0],upperArm:[-22,0,6],foreArm:[86,0,0],clavicle:[0,-8,2],chest:[4,0,0]},{hold:"bar",turn:-.72,reach:1.36,side:-.13}),pulldown:Re(2.6,{...Xt,...pn,upperArm:[150,0,-24],foreArm:[12,0,0],clavicle:[0,0,20]},{...Xt,...pn,upperArm:[34,0,24],foreArm:[132,0,0],clavicle:[0,0,-2],chest:[6,0,0]},{hold:"long",rope:[1.4,1,.04],top:.5}),curl:Re(2.2,{...Xt,...Pi,upperArm:[0,0,-4],foreArm:[10,0,0]},{...Xt,...Pi,hand:[6,62,0],upperArm:[14,0,-4],foreArm:[130,0,0]},{hold:"bells"}),face:Re(2.4,{...Xt,...pn,upperArm:[82,0,2],foreArm:[10,0,0],clavicle:[0,5,3]},{...Xt,...pn,upperArm:[16,0,54],foreArm:[116,0,0],clavicle:[0,-10,14],chest:[4,0,0]},{hold:"short",rope:[1.5,.16,1],turn:-.95}),squat:Re(3,{...Xt,fingers:[14,0,0],upperArm:[40,0,-4],foreArm:[80,0,0],thigh:[3,14,6]},{...Xt,fingers:[14,0,0],hips:[-36,0,0],thigh:[118,16,14],shin:[-104,0,0],foot:[22,0,-8],spine1:[4,0,0],neck:[12,0,0],head:[8,0,0],upperArm:[100,0,-3],foreArm:[30,0,0]}),hinge:Re(3,{...Xt,...pn,upperArm:[12,0,-4],foreArm:[6,0,0]},{...Xt,...pn,hips:[-68,0,0],thigh:[88,4,3],shin:[-34,0,0],foot:[14,0,-3],neck:[18,0,0],head:[10,0,0],upperArm:[66,0,-4],foreArm:[5,0,0],clavicle:[0,5,0]},{hold:"bar",turn:-.72,reach:1.42,side:-.15}),lunge:Re(3,{...Xt,...Pi,upperArm:[4,0,-4],foreArm:[12,0,0],thighR:[24,2,1],shinR:[-16,0,0],footR:[-6,0,0],thighL:[-20,2,1],shinL:[-14,0,0],footL:[-4,0,0],toesL:[36,0,0]},{...Xt,...Pi,upperArm:[6,0,-4],foreArm:[14,0,0],hips:[-4,0,0],thighR:[97,2,1],shinR:[-95,0,0],footR:[2,0,0],thighL:[-14,2,1],shinL:[-60,0,0],footL:[4,0,0],toesL:[66,0,0]},{hold:"bells",turn:-.85}),calf:Re(1.9,{...Xt,...Pi,upperArm:[4,0,-4],foreArm:[10,0,0]},{...Xt,...Pi,upperArm:[4,0,-4],foreArm:[10,0,0],thigh:[0,4,3],shin:[0,0,0],foot:[-34,0,-3],toes:[34,0,0]},{hold:"bells"}),stepup:Re(2.6,{...Xt,upperArm:[4,0,-4],foreArm:[40,0,0],thighR:[0,2,1],shinR:[-2,0,0]},{...Xt,upperArmR:[-20,0,-2],upperArmL:[34,0,-4],foreArm:[74,0,0],thighR:[88,2,1],shinR:[-92,0,0],footR:[4,0,0],thighL:[-2,2,1],shinL:[0,0,0],footL:[-16,0,0],toesL:[18,0,0]},{swap:!0}),knee:Re(2.2,{...Xt,upperArm:[146,0,-12],foreArm:[26,0,0],clavicle:[0,0,18],thighR:[0,2,1]},{...Xt,upperArm:[58,0,0],foreArm:[70,0,0],spine1:[-12,0,0],spine2:[-12,0,0],thighR:[104,2,1],shinR:[-100,0,0],footR:[-6,0,0],thighL:[0,2,1],shinL:[-4,0,0]},{swap:!0}),crunch:Re(2.4,{...Xt,upperArm:[60.4,-2.2,49.6],foreArm:[143.7,0,0],hand:[15.4,-37.7,8.4],fingers:[18,0,0],clavicle:[0,0,14],spine1:[5,0,0],chest:[4,0,0]},{...Xt,upperArm:[40,14.6,70],foreArm:[136.9,0,0],hand:[25.8,-42.5,26.1],fingers:[18,0,0],clavicle:[0,0,12],hips:[-6,0,0],thigh:[14,4,3],shin:[-14,0,0],foot:[6,0,-3],spine1:[-24,0,0],spine2:[-22,0,0],chest:[-14,0,0],neck:[-8,0,0]}),twist:Re(3,{...Xt,fingers:[14,0,0],upperArm:[58,0,-4],foreArm:[62,0,0],hips:[0,-8,0],spine1:[0,-14,0],spine2:[0,-14,0],chest:[0,-10,0],head:[0,14,0],thigh:[2,4,4]},{...Xt,fingers:[14,0,0],upperArm:[58,0,-4],foreArm:[62,0,0],hips:[0,8,0],spine1:[0,14,0],spine2:[0,14,0],chest:[0,10,0],head:[0,-14,0],thigh:[2,4,4]}),pushup:Re(2.6,{...Xt,hips:[-87,0,0],thigh:[0,2,1],shin:[0,0,0],foot:[7.3,0,0],toes:[78,0,0],neck:[12,0,0],head:[12,0,0],upperArm:[-22,-18.6,7.2],foreArm:[117.3,0,0],hand:[-7.8,-78.8,68.5],fingers:[0,0,0],spine1:[0,0,0],chest:[0,0,0]},{...Xt,hips:[-70.8,0,0],thigh:[0,2,1],shin:[0,0,0],foot:[-3.9,0,0],toes:[74.7,0,0],neck:[10,0,0],head:[10,0,0],upperArm:[60.9,-35.8,-20],foreArm:[5,0,0],hand:[1,-64.9,76.8],fingers:[0,0,0],spine1:[0,0,0],chest:[0,0,0]},{floor:!0,back:.86,on:"hand"}),plank:Re(5,{...Xt,hips:[-81.6,0,0],thigh:[0,2,1],shin:[0,0,0],foot:[3.3,0,0],toes:[78,0,0],neck:[8,0,0],head:[8,0,0],upperArm:[73.7,-45,0],foreArm:[84.8,0,0],hand:[-20,-78.5,1.7],fingers:[6,0,0],spine1:[0,0,0],chest:[0,0,0]},{...Xt,hips:[-81.4,0,0],thigh:[0,2,1],shin:[0,0,0],foot:[3.5,0,0],toes:[78,0,0],neck:[8,0,0],head:[8,0,0],upperArm:[73.7,-45,0],foreArm:[86.3,0,0],hand:[-20,-80.2,-1.1],fingers:[6,0,0],spine1:[-1.5,0,0],chest:[1,0,0]},{floor:!0,back:.86,on:"foreArm"}),run:Re(.66,{...Xt,hips:[-7,5,0],spine2:[0,-6,0],thighR:[58,0,0],shinR:[-84,0,0],footR:[0,0,0],thighL:[-14,0,0],shinL:[-22,0,0],footL:[-24,0,0],toesL:[26,0,0],upperArmR:[-46,0,2],foreArmR:[92,0,0],upperArmL:[38,0,-4],foreArmL:[98,0,0]},{...Xt,hips:[-7,-5,0],spine2:[0,6,0],thighL:[58,0,0],shinL:[-84,0,0],footL:[0,0,0],thighR:[-14,0,0],shinR:[-22,0,0],footR:[-24,0,0],toesR:[26,0,0],upperArmL:[-46,0,2],foreArmL:[92,0,0],upperArmR:[38,0,-4],foreArmR:[98,0,0]},{free:!0}),walk:Re(1.1,{...Xt,hips:[-2,4,0],spine2:[0,-5,0],thighR:[24,0,0],shinR:[-8,0,0],footR:[2,0,0],thighL:[-16,0,0],shinL:[-12,0,0],footL:[-10,0,0],toesL:[20,0,0],upperArmR:[-20,0,-4],foreArmR:[18,0,0],upperArmL:[22,0,-4],foreArmL:[30,0,0]},{...Xt,hips:[-2,-4,0],spine2:[0,5,0],thighL:[24,0,0],shinL:[-8,0,0],footL:[2,0,0],thighR:[-16,0,0],shinR:[-12,0,0],footR:[-10,0,0],toesR:[20,0,0],upperArmL:[-20,0,-4],foreArmL:[18,0,0],upperArmR:[22,0,-4],foreArmR:[30,0,0]},{free:!0}),bike:Re(1,{...Xt,hips:[-40,0,0],neck:[18,0,0],head:[12,0,0],upperArm:[80,0,0],foreArm:[16,0,0],thighR:[116,0,1],shinR:[-104,0,0],thighL:[62,0,1],shinL:[-40,0,0],foot:[-4,0,0]},{...Xt,hips:[-40,0,0],neck:[18,0,0],head:[12,0,0],upperArm:[80,0,0],foreArm:[16,0,0],thighL:[116,0,1],shinL:[-104,0,0],thighR:[62,0,1],shinR:[-40,0,0],foot:[-4,0,0]},{free:!0,lift:.17}),swim:Re(1.7,{...Xt,fingers:[6,0,0],hips:[-82,0,12],thighR:[-6,0,0],thighL:[10,0,0],shin:[-8,0,0],foot:[-44,0,0],upperArmR:[160,0,-4],foreArmR:[10,0,0],upperArmL:[-16,0,6],foreArmL:[40,0,0],neck:[10,0,0],head:[6,0,0],clavicleR:[0,0,18]},{...Xt,fingers:[6,0,0],hips:[-82,0,-12],thighL:[-6,0,0],thighR:[10,0,0],shin:[-8,0,0],foot:[-44,0,0],upperArmL:[160,0,-4],foreArmL:[10,0,0],upperArmR:[-16,0,6],foreArmR:[40,0,0],neck:[10,0,0],head:[6,0,0],clavicleL:[0,0,18]},{floor:!0,free:!0,lift:.62,back:.12}),fold:Re(6,{...Xt,fingers:[6,0,0],upperArm:[146,0,-12],foreArm:[8,0,0],clavicle:[0,0,20]},{...Xt,fingers:[6,0,0],hips:[-84,0,0],thigh:[88,4,2],shin:[-8,0,0],foot:[4,0,-2],spine1:[-14,0,0],spine2:[-14,0,0],chest:[-8,0,0],neck:[-6,0,0],upperArm:[104,0,-6],foreArm:[6,0,0],clavicle:[0,4,4]}),side:Re(5,{...Xt,fingers:[6,0,0],hips:[0,0,4],spine1:[0,0,9],spine2:[0,0,10],chest:[0,0,8],neck:[0,0,5],upperArmR:[152,0,2],foreArmR:[10,0,0],clavicleR:[0,0,22],upperArmL:[0,0,-2],foreArmL:[8,0,0]},{...Xt,fingers:[6,0,0],hips:[0,0,-4],spine1:[0,0,-9],spine2:[0,0,-10],chest:[0,0,-8],neck:[0,0,-5],upperArmL:[152,0,2],foreArmL:[10,0,0],clavicleL:[0,0,22],upperArmR:[0,0,-2],foreArmR:[8,0,0]}),warrior:Re(6,{...Xt,fingers:[6,0,0],upperArm:[6,0,54],foreArm:[4,0,0],clavicle:[0,0,15],thighR:[66,6,3],shinR:[-62,0,0],footR:[0,0,0],thighL:[-30,4,3],shinL:[-8,0,0],footL:[-4,0,0],toesL:[36,0,0]},{...Xt,fingers:[6,0,0],upperArm:[6,0,58],foreArm:[4,0,0],clavicle:[0,0,17],thighR:[74,6,3],shinR:[-72,0,0],footR:[2,0,0],thighL:[-33,4,3],shinL:[-9,0,0],footL:[-4,0,0],toesL:[38,0,0]})};var pf="varying vec3 n, v; void main() { n = normalMatrix * normal; vec4 p = modelViewMatrix * vec4(position, 1.); v = -p.xyz; gl_Position = projectionMatrix * p; }",Hv=`precision highp float; varying vec3 n, v; uniform float power; void main() { vec3 N = normalize(n), W = normalize(v); if (dot(N, W) < 0.) N = -N; float f = 1. - dot(N, W), key = pow(max(dot(N, normalize(vec3(-.45, .75, .55))), 0.), 14.), side = pow(max(dot(N, normalize(vec3(.92, .10, .34))), 0.), 10.);
  vec3 c = vec3(.008, .022, .12) + vec3(.05, .22, 1.) * (pow(f, 1.5) * .80 + side * .45) + vec3(.62, .82, 1.) * (pow(f, 4.) * 1.05 + key * .75); float a = .80 + .20 * f; gl_FragColor = vec4(min(c, 1.), a) * power; }`,Vv="precision mediump float; uniform float power; void main() { gl_FragColor = vec4(vec3(.50, .74, 1.) * .85, .5) * power; }",Gv="precision mediump float; varying float k; uniform float power; void main() { gl_FragColor = vec4(vec3(.42, .68, 1.) * k * k * .7, 0.) * power; }",Qc={transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an},th=new L(0,1,0),Is=new L,eh=new L,mf=new L,gf=new Je,Ko=class{constructor(){this.U={power:{value:0}},this.group=new ve,this.glass=new Bt({vertexShader:pf,fragmentShader:Hv,uniforms:this.U,...Qc}),this.edge=new Bt({vertexShader:pf,fragmentShader:Vv,uniforms:this.U,...Qc}),this.beam=new Bt({vertexShader:"attribute float up; varying float k; void main() { k = 1. - up; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Gv,uniforms:this.U,...Qc,depthWrite:!1});let t=(a,o)=>{let l=new Ht(a,this.glass);return l.frustumCulled=!1,l.renderOrder=5,o.add(l),l},e=(a,o,l,c)=>{let u=t(new Ge(a,a,o,48),c);return u.position.y=l,u},n=()=>{let a=new ve;return this.group.add(a),a};this.bar=n(),t(new Ge(.0125,.0125,1.34,16),this.bar);for(let a of[-1,1])e(.158,.03,a*.545,this.bar),e(.112,.026,a*.58,this.bar),e(.024,.03,a*.508,this.bar);this.long=n(),t(new Ge(.0125,.0125,1.16,16),this.long),this.short=n(),t(new Ge(.0125,.0125,.52,16),this.short),this.bells=[n(),n()];for(let a of this.bells){t(new Ge(.0125,.0125,.2,12),a);for(let o of[-1,1])e(.05,.046,o*.098,a),e(.04,.03,o*.136,a)}let i=new te;i.setAttribute("position",new Wt(new Float32Array([0,0,0,0,1,0]),3)),i.setAttribute("up",new Wt(new Float32Array([0,1]),1)),this.rope=new bn(i,this.beam),this.rope.frustumCulled=!1,this.rope.renderOrder=5,this.group.add(this.rope);let r=(a,o,l)=>{let c=n(),u=new _i(a,o,l),d=new ai(new rr(u),this.edge);return t(u,c),d.frustumCulled=!1,d.renderOrder=6,c.add(d),c};this.back=r(.27,.055,1.14),this.seat=r(.27,.055,.4),this.legs=[r(.2,1,.035),r(.2,1,.035)]}stop(){this.group.traverse(t=>t.geometry?.dispose()),this.glass.dispose(),this.edge.dispose(),this.beam.dispose()}set(t){this.m=t;for(let e of[this.bar,this.long,this.short,...this.bells,this.rope,this.back,this.seat,...this.legs])e.visible=!1}place(t){let e=this.m,[n,i]=t.rig,r=t.group.children.map(u=>u.position),a=t.shape.J;if(!e)return;let o=(u,d)=>{let h=u.T.hand,f=d?-1:1,p=t.shape.palm,v=mf.fromArray(p.d).multiplyScalar(.08*p.s).addScaledVector(eh.fromArray(p.n),.0245*p.b).applyQuaternion(h.q).add(h.p);return new L(v.x*f+r[d].x,v.y+r[d].y,v.z+r[d].z)},l=[o(n,0),o(i,1)],c=this[e.hold];if(c&&e.hold!=="bells"&&(Is.copy(l[0]).sub(l[1]).normalize(),c.visible=!0,c.position.copy(l[0]).add(l[1]).multiplyScalar(.5),c.quaternion.setFromUnitVectors(th,Is),e.rope&&(this.rope.visible=!0,this.rope.position.copy(c.position),this.rope.quaternion.setFromUnitVectors(th,eh.set(0,e.rope[1],e.rope[2]).normalize()),this.rope.scale.setScalar(e.rope[0]))),e.hold==="bells"&&this.bells.forEach((u,d)=>{u.visible=!0,u.position.copy(l[d]),Is.set(0,0,1).applyQuaternion([n,i][d].T.hand.q),d&&(Is.x*=-1),u.quaternion.setFromUnitVectors(th,Is)}),e.bench){if(this.deep===void 0||this.of!==t.shape.s){this.of=t.shape.s;let w=0,M=t.shape.P;for(let S=0;S<M.length;S+=4)M[S+1]>a.root[1]-.02&&M[S+1]<a.chest[1]+.08&&M[S]<a.shoulder[0]*.8&&(w=Math.max(w,-M[S+2]));this.deep=w-.012}let u=Is.copy(n.T.hips.p),d=eh.copy(n.T.chest.p);u.x=d.x=0,u.y+=r[0].y,u.z+=r[0].z,d.y+=r[0].y,d.z+=r[0].z;let h=d.sub(u).normalize(),f=mf.set(0,h.z,-h.y),p=Math.atan2(h.y,-h.z),v=p>.15;gf.setFromAxisAngle(new L(1,0,0),p);let m=v?.88:1.14,g=v?.4:.33;this.back.visible=!0,this.back.scale.z=m/1.14,this.back.quaternion.copy(gf),this.back.position.copy(u).addScaledVector(h,g).addScaledVector(f,this.deep+.0275);let _=u.y-this.deep;v&&(this.seat.visible=!0,this.seat.position.set(0,_-.0275,u.z+.1),this.seat.quaternion.identity()),[[g+m*.3,0],[v?-.02:g-m*.4,1]].forEach(([w,M])=>{let S=this.legs[M],y=new L().copy(u).addScaledVector(h,w).addScaledVector(f,this.deep+.055),A=v&&M?_-.055:y.y;S.visible=!0,S.scale.set(1,Math.max(.05,A),1),S.position.set(0,A/2,v&&M?u.z+.16:y.z)})}}};var jo=(s,t,e)=>{let n={};for(let i of new Set([...Object.keys(s),...Object.keys(t)])){let r=s[i]||vf(s,i),a=t[i]||vf(t,i);n[i]=[Jt(r[0],a[0],e),Jt(r[1],a[1],e),Jt(r[2],a[2],e)]}return n},vf=(s,t)=>/[LR]$/.test(t)&&s[t.slice(0,-1)]||[0,0,0],Qo=s=>{let t={};for(let e in s){let n=e.slice(-1);t[n==="L"?e.slice(0,-1)+"R":n==="R"?e.slice(0,-1)+"L":e]=s[e]}return t},Wv={...Ps,upperArm:[3,0,-7],upperArmL:[1,0,-8.5],upperArmR:[5,0,-6]},Xv=new Ne(1,1).rotateX(-Math.PI/2),qv=()=>new Bt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an,uniforms:{t:{value:0},dawn:{value:0},pulse:{value:-1},wide:{value:1},feet:{value:new pe(-.1,0,.1,0)},up:{value:new Ft}},vertexShader:"varying vec2 p; void main() { p = position.xz * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`
  precision highp float; varying vec2 p; uniform float t, dawn, pulse, wide; uniform vec4 feet; uniform vec2 up;
  float under(vec2 q, float h) { float soft = 1. + h * 9.; return exp(-dot(q * q, vec2(1. / (.0034 * soft), 1. / (.0150 * soft)))) / soft; }
  void main() { float r = length(p), a = 0., w = fwidth(r) * 1.1, sun = smoothstep(1., 0., r); vec3 blue = vec3(.05, .24, 1.), gold = vec3(1., .60, .22), c = mix(vec3(.01, .10, .9), vec3(.62, .22, .03), dawn) * sun * sun * .55; vec3 k2 = mix(blue, gold, dawn);
    c += k2 * smoothstep(w, 0., abs(r - .52)) * .62 + k2 * smoothstep(w, 0., abs(r - .80)) * .22; float k = atan(p.x, p.y) * 9.5493, turn = fract((atan(p.x, p.y) + t * .12) / 6.2832); c += k2 * step(abs(fract(k) - .5), .06) * smoothstep(w, 0., abs(r - .56) - .018) * .42; c += k2 * smoothstep(w * 2.2, 0., abs(r - .52)) * smoothstep(.72, 1., turn) * .9;
    float pk = pulse < 0. ? 0. : smoothstep(.10, 0., abs(r - pulse)) * smoothstep(1., .4, r) * .85; float s = max(under(p * .95 - feet.xy, up.x), under(p * .95 - feet.zw, up.y)), around = smoothstep(.40 * wide, .0, length(p * vec2(.80, 1.35) - vec2(0., .02))); s = max(s, around * .42); c *= 1. - s * .92; a = s * .86; c = mix(c, vec3(1., .60, .20), pk); a = max(a, pk); gl_FragColor = vec4(c, a); }`}),Yv=`
  precision highp float; varying vec2 at; uniform sampler2D mask; uniform vec2 px; uniform float power, t; uniform vec3 tint;
  void main() {
    float hi = 0., lo = 1., s = 0., w = 0., gap = 0.; for (int i = 0; i < 16; i++) { float a = float(i) * .392699; vec2 d = vec2(cos(a), sin(a)); float m = texture2D(mask, at + d * px * .85).r; hi = max(hi, m); lo = min(lo, m); vec2 m1 = texture2D(mask, at + d * px * 3.2).rg, m2 = texture2D(mask, at + d * px * 7.).rg, m3 = texture2D(mask, at + d * px * 13.).rg; s += m1.r + m2.r * .7 + m3.r * .45; w += 2.15; gap += abs(m1.r - m1.g) + abs(m2.r - m2.g) * .8 + abs(m3.r - m3.g) * .5; }
    s /= w; vec2 q = texture2D(mask, at).rg; float line = hi - lo, halo = pow(max(0., 4. * s * (1. - s)), 1.6), sweep = .78 + .22 * sin(at.y * 13. - t * 1.7), near = clamp(halo * 1.6, 0., 1.), gain = q.r * (1. - q.g), lose = q.g * (1. - q.r), much = smoothstep(.008, .11, gap / 36.8);
    vec3 c = mix(tint, vec3(1., .96, .86), .50 * much + .1) * line * mix(.62, 1.15, much) * sweep + tint * halo * mix(.06, .17, much) * sweep + mix(vec3(1., .42, .08), vec3(1., .72, .32), near) * (gain * mix(.10, .52, near) + lose * mix(.03, .26, near * near)); float a = clamp(line * mix(.84, .98, much) + halo * mix(.12, .24, much) + gain * .46 + lose * .10, 0., 1.); gl_FragColor = vec4(min(c, 1.), a) * power;
  }`,wr=class{constructor(t,{crop:e=0,floor:n=!0,shine:i=!0,sway:r=.16,at:a=-.16,fill:o=.92}={}){this.F=t,this.fill=o,this.cut=.345,this.crop=+e,this.cropTo=+e,this.home=this.front=a,this.P=new Ci(t),this.scene=new Ue,this.scene.add(this.P.group),this.cam=new _e(17,1,.5,40),this.turn=new Sn({at:a,sway:r,low:-.12,high:.32,tilt:e?.02:.05}),this.now=null,this.to=null,this.want=null,this.wave=-1,this.pose=this.rest=n?Ps:Wv,this.off={free:0,lift:0,back:0},this.blend=1,this.rate=0,this.look={y:.95,d:7,lift:0},this.mirror=i&&n,n&&(this.floor=new Ht(Xv,qv()),this.floor.scale.setScalar(1.9),this.floor.renderOrder=-2,this.scene.add(this.floor)),this.mirror&&(this.shine=this.P.reflect(this.scene)),this.P.U.fade.value=e?this.cut:-1,this.P.U.dawn.value=e?.25:1}start(t,e){this.el=t,this.wake=e,this.turn.start(t,e)}stop(){this.P.shape.geometry.dispose(),this.G&&(this.G.shape.geometry.dispose(),this.mask.dispose()),this.L&&this.L.shape.geometry.dispose(),this.gear&&this.gear.stop()}moving(){return!!this.now&&!!this.to&&Math.abs(this.now.weight-this.to.weight)>.12}become(t,e=!1){this.to={...t},(!this.now||e)&&(this.now={...t},this.apply()),this.wake&&this.wake()}goal(t){!!t!=!!this.want&&(!this.now||!this.turned?(this.turn.a=this.home+(t?-.42:0),this.turned=!0):this.turn.to(this.home+(t?-.42:0))),this.want=t&&{...t},t&&!this.G&&(this.G=new Ci(this.F,{ghost:!0,flat:!0}),this.G.U.power.value=0,this.goalScene=new Ue,this.goalScene.add(this.G.group),this.P.shadowOn(this.goalScene),this.mask=new ze(4,4,{depthBuffer:!1,samples:4}),this.O={mask:{value:this.mask.texture},px:{value:new Ft},power:this.G.U.power,t:{value:0},tint:{value:new L(1,.7,.3)}},this.outline=En(new Bt({vertexShader:Fn,fragmentShader:Yv,uniforms:this.O,depthTest:!1,depthWrite:!1,transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an})),this.flatCam=new Ke),t&&(this.G.become(t),this.own=0,this.belt=this.G.waist(),this.G.stand(this.pose,this.off)),this.wake&&this.wake()}muscles(t,e,n=null){let i=this.to?this.to.sex:0,r=t+"|"+e+"|"+i;r!==this.lit&&(this.lit=r,this.areas=n,this.area=0,this.stay=0,n&&!at.calm?this.P.muscles(n[0],[],i):this.P.muscles(t,e,i),this.wake&&this.wake())}trained(t){this.dn=t?1:0,(!this.now||!this.seen)&&(this.P.U.done.value=this.dn,this.seen=!0),this.wake&&this.wake()}light(t="gold"){this.wave=0,this.P.U.waveTint.value.set(...t==="blue"?[.25,.6,1]:[1,.58,.2]),this.wake&&this.wake()}xray(t){this.xr=t?1:0,t&&!this.L&&(this.L=new Ci(this.F,{ghost:!0,inner:!0}),this.L.U.tint.value.set(.3,.62,1),this.L.U.power.value=0,this.scene.add(this.L.group),this.lean()),this.wake&&this.wake()}lean(){if(!this.L||!this.P.shape.s)return;let t=this.P.shape.s;this.L.become({...t,f:0,wide:1})}move(t){let e=Jo[t];if(e&&e.on==="hand"&&this.P.shape.s){let n=this.P.shape.P,i=0;for(let r=0;r<n.length;r+=4)n[r+1]>this.P.shape.J.root[1]-.1&&n[r+1]<this.P.shape.J.chest[1]&&Math.abs(n[r])<.16&&(i=Math.max(i,n[r+2]));e={...e,a:jo(e.a,e.b,Math.min(.7,Math.max(0,i-.135)/.36))}}this.from=this.pose,this.blend=0,this.m=e||null,this.clock=0,this.reps=0,this.space=this.room(e),e?this.turn.to(e.turn??(e.floor?-1.05:Math.abs(this.home)>1?this.home-.1:-.62)):this.turn.to(this.home),this.tool=e&&(e.hold||e.bench)?e:null,this.tool&&!this.gear&&(this.gear=new Ko,this.scene.add(this.gear.group)),this.wake&&this.wake()}room(t){if(!t||!this.P.shape.s)return null;let e=this.P,n=e.shape.J,i=[],r=new L,a=jo(t.a,t.b,.5),o=[t.a,a,t.b,...t.swap?[Qo(t.a),Qo(a),Qo(t.b)]:[]],l=new L((n.hand[0]-n.wrist[0])*2.3,(n.hand[1]-n.wrist[1])*2.3,(n.hand[2]-n.wrist[2])*2.3),c=[["hand",l,.03],["foreArm",[0,0,0],.06],["head",[0,.2,0],.06],["toes",[0,0,.06],.03],["foot",[0,-.05,-.06],.02],["shin",[0,0,0],.08],["hips",[.15,0,0],.06]],u={free:+(t.free||0),lift:+(t.lift||0),back:+(t.back||0),on:t.on};for(let d of o){e.stand(d,u);let h=[];if(e.rig.forEach((f,p)=>{let v=p?-1:1,m=e.group.children[p].position;for(let[g,_,w]of c){let M=f.T[g];if(!M)continue;_.isVector3?r.copy(_):r.set(..._),r.applyQuaternion(M.q).add(M.p);let S=[r.x*v+m.x,r.y+m.y,r.z+m.z,w];i.push(S),g==="hand"&&h.push(S)}}),t.hold==="bells")for(let f of h)f[3]=.13;else if(t.hold){let f=r.set(h[0][0]-h[1][0],h[0][1]-h[1][1],h[0][2]-h[1][2]).normalize(),p={bar:.56,long:.57,short:.25}[t.hold],v=t.hold==="bar"?.16:.02;for(let m of[-1,1])i.push([(h[0][0]+h[1][0])/2+f.x*p*m,(h[0][1]+h[1][1])/2+f.y*p*m,(h[0][2]+h[1][2])/2+f.z*p*m,v])}}return e.stand(this.pose,this.off),i}face(t){let e=t?Math.PI-.42:this.front;Math.abs(e-this.home)<.01||(this.home=e,!this.now||!this.turned?(this.turn.a=this.turn.home=e,this.turned=!0):this.turn.to(e),this.wake&&this.wake())}broad(){let t=this.room({a:this.rest,b:this.rest});return t?Math.max(...t.map(e=>Math.abs(e[0])+e[3]))*2:0}apply(){this.P.become(this.now),!this.floor&&!this.m&&(this.wide=this.broad()),this.L&&(this.xr||this.L.U.power.value>.01)&&this.lean()}tick(t,e){let n=this.turn.tick(t,e),i=this.P.U,{now:r,to:a}=this;if(!r)return!1;let o=0;for(let p of["sex","height","weight","fat"]){let v=a[p]-r[p],m={sex:.01,height:.0015,weight:.12,fat:.0012}[p];Math.abs(v)>m*.12?(r[p]=at.calm?a[p]:Kt(r[p],a[p],t,7),o=1):v&&(r[p]=a[p],o=1)}if(o&&(this.apply(),n=!0),this.G&&this.want){let p=this.m?1:0,v=this.own||0;if(v!==p||o&&v){this.own=at.calm||Math.abs(v-p)<.006?p:Kt(v,p,t,5);let m={};for(let g of["sex","height","weight","fat"])m[g]=Jt(this.want[g],r[g],this.own);this.G.become(m),n=!0}}this.areas&&!at.calm&&!this.m&&(this.stay+=t)>3.4&&(this.stay=0,this.area=(this.area+1)%this.areas.length,this.P.muscles(this.areas[this.area],[],this.to.sex),n=!0),i.turn.value<1&&(i.turn.value=Math.min(1,i.turn.value+t/(at.calm?.2:.8)),n=!0),this.wave>=0&&(this.wave+=t/1.5,this.wave>1.25&&(this.wave=-1),n=!0),i.wave.value=this.wave<0?-1:Jt(-.05,1.08,this.wave),i.flash.value=this.wave<0?0:Math.sin(jt(this.wave)*Math.PI)*.5,this.floor&&(this.floor.material.uniforms.pulse.value=this.wave<0?-1:this.wave);{let p=this.dn||0,v=i.done;Math.abs(v.value-p)>.003?(v.value=Kt(v.value,p,t,2.4),n=!0):v.value=p}let l=this.xr||0;if(Math.abs(i.xray.value-l)>.003&&(i.xray.value=Kt(i.xray.value,l,t,6),n=!0),this.L&&(this.L.U.power.value=i.xray.value),this.G){let p=this.want?1:0,v=this.G.U.power;Math.abs(v.value-p)>.003&&(v.value=Kt(v.value,p,t,5),n=!0),this.G.group.visible=v.value>.01,this.O.t.value=e}Math.abs(this.crop-this.cropTo)>.002&&(this.crop=Kt(this.crop,this.cropTo,t,5),i.dawn.value=Jt(1,.25,this.crop),n=!0),this.blend=Math.min(1,this.blend+t/.7);let c=this.rest;if(this.m){this.clock+=at.calm?t*.5:t;let p=this.clock/this.m.time,v=Math.floor(p),m=se(v%2?1-(p-v):p-v),g=this.m.swap&&Math.floor(v/2)%2;c=jo(this.m.a,this.m.b,m),g&&(c=Qo(c)),this.reps=Math.floor(p/2),n=!0}this.blend<1&&(c=jo(this.from||this.rest,c,se(this.blend)),n=!0),this.pose=c,i.breath.value=at.calm?0:.5+.5*Math.sin(e*1.5),at.calm||(n=!0);let u=this.off,d=this.m||{},h=!0;for(let p of["free","lift","back"]){let v=+(d[p]||0);Math.abs(u[p]-v)>.002&&(u[p]=Kt(u[p],v,t,6),h=!1)}if(h||(n=!0),u.on=d.on,u.much=this.m?se(this.blend):0,this.P.stand(c,u),this.gear){let p=this.gear,v=p.U.power,m=this.tool&&this.tool===p.m&&this.blend>.55?1:0;this.tool!==p.m&&v.value<.02&&p.set(this.tool),Math.abs(v.value-m)>.004?(v.value=Kt(v.value,m,t,m?5:11),n=!0):v.value=m,p.group.visible=v.value>.01,p.group.visible&&(p.place(this.P),p.group.rotation.y=this.turn.angle)}this.G&&this.G.group.visible&&this.G.stand(c,u),this.L&&l+i.xray.value>.01&&this.L.stand(c,u);let f=this.turn.angle;for(let p of[this.P,this.G,this.L])p&&(p.group.rotation.y=f);if(this.P.flat&&this.G.group.visible&&(this.P.flat.rotation.y=f,this.P.flat.children.forEach((p,v)=>p.position.copy(this.P.group.children[v].position))),this.shine&&(this.shine.rotation.y=f),this.floor){this.floor.rotation.y=f;let p=this.floor.material.uniforms,[v,m]=this.P.steps;p.feet.value.set(v[0],v[1],m[0],m[1]),p.up.value.set(v[2],m[2]),p.dawn.value=1,this.floor.material.uniforms.t.value=at.calm?0:e,this.floor.material.uniforms.wide.value=jt(.8+(this.P.shape.s.f-3)*.12,.75,1.3)}return this.rate=o||this.m||this.turn.held||this.wave>=0||Math.abs(this.turn.va)>.05?0:30,n}draw(t,e,n){let i=this.cam,r=e/n,a=this.now.height,o=this.look,l=Math.tan(i.fov*Math.PI/360);i.aspect=r;let c=se(this.crop),u=!this.floor,d=u?a*Jt(-.035,.362,c):-.16,h=this.m||{},f=[0,0,0,0];if(this.m&&this.space){let A=this.turn.angle,x=Math.cos(A),T=Math.sin(A),C=o.d||7;f[0]=f[2]=9,f[1]=f[3]=-9;for(let[P,U,G,N]of this.space){let k=C/Math.max(1,C+P*T-G*x),I=(P*x+G*T)*k;f[0]=Math.min(f[0],I-N),f[1]=Math.max(f[1],I+N),f[2]=Math.min(f[2],U-N),f[3]=Math.max(f[3],U+N)}}let p=f[1]-f[0]+.14,v=u?a*1.035:Math.max(2.06,a+.25,f[3]+.11*(f[3]-d)),m=u?Jt(.8,.93,c)*a/1.78:this.m?Math.max(1.12,p):1.12,g=Math.max(v-d,m/r),_=h.floor?Math.max(1.15,p/r,f[3]-d+.25):u?Math.max(g,(this.wide||0)/this.fill/r):g,w=u?v-_/2:h.floor?Jt(d+_/2,(Math.max(0,f[2])+f[3])/2+.1,.8):d+_/2,M=(f[0]+f[1])/2,S=this.m?h.floor?M:Math.sign(M)*Math.max(0,Math.abs(M)-Math.max(0,_*r-p)/2):0;u&&(this.P.U.fade.value=Jt(-1,(v-(v-this.cut*a)*_/g)/a,c)),o.y=o.set?Jt(o.y,w,.12):w,o.d=o.set?Jt(o.d,_/2/l,.12):_/2/l,o.x=Jt(o.x||0,S,o.set?.12:1),o.set=!0;let y=this.turn.b;if(i.position.set(o.x,o.y+Math.sin(y)*o.d,Math.cos(y)*o.d),i.lookAt(o.x,o.y,0),i.updateProjectionMatrix(),t.render(this.scene,i),this.G&&this.G.group.visible){let A=this.mask,x=t.getRenderTarget();(A.width!==e||A.height!==n)&&A.setSize(e,n),t.setRenderTarget(A),t.clear(),t.render(this.goalScene,i),t.setRenderTarget(x),this.O.px.value.set(1/e,1/n).multiplyScalar(this.el?Math.max(1,e/Math.max(1,this.el.clientWidth)):devicePixelRatio),t.render(this.outline,this.flatCam)}if(this.mark)if(this.G&&this.want&&!this.m&&this.G.U.power.value>.4){let x=this.turn.angle,[T,C]=this.belt,P=this.G.group.children[0].position,U=1,G=new L((T+P.x)*Math.cos(x),C+P.y,-(T+P.x)*Math.sin(x)).project(i);this.mark((1+G.x)/2,(1-G.y)/2,!0)}else this.mark(0,0,!1);if(this.tag){let A=new L(0,a,0).project(i);this.tag((1-A.y)/2,a)}}};var Ls=3.15,xf=1.92,tl=.5,Ii=Math.PI*2,Sr=new Ne(2,2),Er="varying vec2 p; uniform float size; void main() { p = position.xy; vec4 c = modelViewMatrix * vec4(0., 0., 0., 1.); c.xy += position.xy * size; gl_Position = projectionMatrix * c; }",Zv=`
  precision highp float; varying vec2 p; uniform float t, hit, size, rad; ${tn}
  void main() { float r = length(p) * size / rad, w = fwidth(r); vec3 c = vec3(0.); float a = 0.;
    float q = max(r - 1., 0.), ray = .62 + .85 * fbm(normalize(p + 1e-4) * 2.3 + vec2(t * .050, -t * .038)), halo = exp(-q * 1.55) * .46 * ray + exp(-q * 5.5) * .52; halo *= smoothstep(size / rad, size / rad * .40, r); c = mix(vec3(.60, .20, .02), vec3(1., .62, .25), exp(-q * 3.6)) * halo * (.86 + .60 * hit + .05 * sin(t * .8)); a = halo * .55;
    float s = smoothstep(1. + w, 1. - w, r); if (s > 0.) { float z = sqrt(max(0., 1. - r * r)); vec3 n = vec3(p * size / rad, z); vec2 u = n.xy / (.55 + z); float f = fbm(u * 1.5 + vec2(t * .035, -t * .022)) - .47, g = fbm(u * 4.2 + f * 2.2 + vec2(-t * .030, t * .044)) - .47, d = dot(n, normalize(vec3(-.30, .42, .85))); vec3 b = mix(vec3(.56, .20, .030), vec3(.97, .60, .245), smoothstep(-.05, .86, d + f * .30 + g * .16)); b = mix(b, vec3(1., .87, .64), smoothstep(.58, 1.06, d + f * .26 + g * .22) * .92); b *= mix(.58, 1., smoothstep(0., .70, z)); b += vec3(1., .50, .13) * pow(1. - z, 2.4) * .42 + vec3(1., .85, .6) * hit * .22; c = mix(c, b, s); a = mix(a, 1., s); }
    gl_FragColor = vec4(min(c, 1.), a); }`,Mf=`
  precision highp float; varying vec2 p; uniform float t, lit, gold, pick, size, body, hit, seed, fade, tone; uniform vec3 sun; ${tn}
  float n3(vec3 q) { float i = floor(q.z), f = q.z - i; f = f * f * (3. - 2. * f); vec2 o = vec2(37.2, 17.9); return mix(n2(q.xy + i * o), n2(q.xy + (i + 1.) * o), f); }
  float f3(vec3 q) { float a = .5, s = 0.; for (int i = 0; i < 4; i++) { s += a * n3(q); q = vec3(mat2(1.6, 1.2, -1.2, 1.6) * q.xy, q.z * 2.03 + 3.1); a *= .5; } return s; }
  float cut(float a, float b, float x) { return clamp((x - a) / (b - a), 0., 1.); }
  vec3 ramp(vec3 a, vec3 b, vec3 c, float x) { return x < .5 ? mix(a, b, x * 2.) : mix(b, c, min(1., x * 2. - 1.)); }
  void main() {
    float r = length(p) * size / body, w = fwidth(r), a = 0.; vec3 D, M, H;
    if (tone < .5) { D = vec3(.006, .040, .34); M = vec3(.030, .20, .96); H = vec3(.66, .84, 1.); } else if (tone < 1.5) { D = vec3(.30, .105, .016); M = vec3(.84, .47, .12); H = vec3(1., .87, .60); } else if (tone < 2.5) { D = vec3(.060, .20, .56); M = vec3(.36, .64, .96); H = vec3(.92, .98, 1.); }
    else if (tone < 3.5) { D = vec3(.15, .036, .010); M = vec3(.66, .27, .080); H = vec3(1., .66, .36); } else if (tone < 4.5) { D = vec3(.004, .10, .36); M = vec3(.050, .44, .90); H = vec3(.62, .92, 1.); } else { D = vec3(.022, .030, .17); M = vec3(.15, .21, .60); H = vec3(.66, .73, 1.); }
    vec3 air = mix(mix(M, H, .45), vec3(1., .74, .36), gold);
    // the light around it
    float q = max(r - 1., 0.), out1 = smoothstep(size / body, size / body * .45, r), halo = (exp(-q * 2.1) * (.30 + .22 * lit + .30 * pick) + exp(-q * 1.1) * .62 * gold) * out1; vec3 c = mix(mix(M, H, .16), vec3(1., .56, .18), gold) * halo; a = halo * .55; c += vec3(1., .80, .46) * hit * hit * smoothstep(.10, 0., abs(r - 1.32 - (1. - hit) * 2.2));
    // the ring fills with the goal, from the top, like a clock
    float g = atan(p.x, p.y) / 6.2831853; g = g < 0. ? g + 1. : g; float line = smoothstep(.040 + w, .040, abs(r - 1.32)), full = max(gold, 1. - smoothstep(lit * 1.02 - .006, lit * 1.02 + .006, g)); a = max(a, smoothstep(1.32 + w, 1.32, r) * .50); c *= mix(1., .50, smoothstep(1.32 + w, 1.28, r)); c = mix(c, mix(vec3(.080, .15, .42), mix(H, vec3(1., .84, .54), gold), full), line * mix(.75, 1., full)); a = max(a, line * mix(.75, 1., full));
    float s = smoothstep(1. + w, 1. - w, r); if (s > 0.) {
      float z = sqrt(max(0., 1. - r * r)), k = .42 * sin(seed * 2.1 + 1.), o = t * .055 + seed * 1.7; vec3 n = vec3(p * size / body, z), e = vec3(mat2(cos(k), sin(k), -sin(k), cos(k)) * n.xy, z), P = vec3(e.x * cos(o) + e.z * sin(o), e.y, e.z * cos(o) - e.x * sin(o)); vec3 b, S = P + seed; float gloss = .25, f = f3(S * 1.7);
      if (tone < .5) { float land = cut(.50, .56, f3(S * 2.3 + f * .9)), cloud = cut(.46, .70, f3(vec3(S.x * 2.1, S.y * 4.6, S.z * 2.1) + f * 2.6 + t * .012)); b = mix(D, M, cut(.26, .66, f)); b = mix(b, mix(vec3(.012, .060, .26), vec3(.10, .27, .56), cut(.5, .7, f3(S * 5.))), land); b = mix(b, H, cloud * .80); gloss = (1. - land) * (1. - cloud); }
      else if (tone < 1.5) { float y = P.y * 4.4 + (f - .47) * 2.3, m = f3(vec3(P.x * 1.4, P.y * 11. + f * 4., P.z * 1.4) + seed); b = ramp(D, M, H, clamp(.46 + .30 * sin(y * 2.7 + 1.) + (m - .47) * 1.5, 0., 1.)); }
      else if (tone < 2.5) { float m = f3(S * 2.2 + f * 1.4), rift = pow(1. - abs(2. * cut(.24, .72, f3(S * 2.9 + 7.)) - 1.), 7.); b = ramp(D, M, H, cut(.18, .66, m)); b = mix(b, vec3(.035, .16, .52), rift * .85); gloss = .7; }
      else if (tone < 3.5) { float m = f3(S * 2.4 + f * 2.0), d = f3(vec3(S.x * 3., S.y * 7., S.z * 3.) + m * 2.); b = ramp(D, M, H, cut(.24, .70, m * .72 + d * .28)); b = mix(b, vec3(.98, .84, .70), cut(.80, .93, abs(P.y) + (f - .47) * .4) * .8); }
      else if (tone < 4.5) { float y = P.y * 3.0 + (f - .47) * 1.5, m = f3(vec3(P.x * 1.2, P.y * 8. + f * 3., P.z * 1.2) + seed); b = ramp(D, M, H, clamp(.42 + .22 * sin(y * 2.4) + (m - .47) * 1.25, 0., 1.)); gloss = .5; }
      else { float m = f3(S * 2.7 + f), pit = cut(.55, .62, f3(S * 4.6)); b = ramp(D, M, H, cut(.22, .74, m) * .82); b *= 1. - .45 * pit; }
      // blue light from the room, warm light from the sun, and the air at its edge
      float key = dot(n, normalize(vec3(-.46, .56, .69))), day = cut(-.25, .80, dot(n, sun)), dark = 1. - cut(-.20, .42, dot(n, sun)), edge = pow(1. - z, 2.7); vec3 k3 = b * (.045 + vec3(.80, .90, 1.12) * pow(clamp(key * .5 + .5, 0., 1.), 2.6) * .98 + vec3(1.25, .98, .66) * day * day * 1.10);
      k3 += mix(H, vec3(1.), .4) * pow(clamp(key, 0., 1.), 22.) * .42 * gloss + b * .25 * pick; k3 = mix(k3, mix(M, H, .55), edge * (.26 + .52 * cut(-.2, .9, key))); k3 = mix(k3, vec3(1., .72, .36), edge * day * .92);
      // the lights of the people who live there
      if (lit > .002) { float town = cut(.24, .68, f3(S * 2.2 + 3.)), on = cut(1. - lit, 1.14 - lit, town) * dark * cut(.0, .35, z), core = cut(.44, .78, f3(S * 5.6 + 11.)), l1 = cut(.70 - .22 * core, .96, n3(S * 23.)), l2 = cut(.60 - .20 * core, .92, n3(S * 51.)) * cut(.013, .007, w); k3 *= 1. - .50 * on; k3 += vec3(1., .56, .17) * on * (.05 + .42 * core * core + 1.5 * max(l1 * l1, l2 * .9) * (.35 + core)) + vec3(1., .90, .66) * on * l1 * l1 * core * 1.1; }
      if (gold > .001) { vec2 u = n.xy / (.55 + z); float f1 = fbm(u * 1.6 + vec2(t * .035, -t * .022) + seed) - .47, f2 = fbm(u * 4.2 + f1 * 2.2 + vec2(-t * .03, t * .044)) - .47, d = dot(n, normalize(vec3(-.30, .42, .85))); vec3 y = mix(vec3(.60, .22, .030), vec3(1., .64, .25), smoothstep(-.05, .86, d + f1 * .34 + f2 * .18)); y = mix(y, vec3(1., .90, .68), smoothstep(.52, 1.02, d + f1 * .28 + f2 * .24) * .95); y += vec3(1., .55, .16) * pow(1. - z, 2.4) * .50; y = mix(y, vec3(1., .93, .74), edge * day * .8) * (.90 + .16 * day); k3 = mix(k3, y, gold); }
      c = mix(c, min(k3, 1.), s); a = mix(a, 1., s); }
    gl_FragColor = vec4(min(c, 1.), a) * fade; }`,bf="precision highp float; varying vec2 p; uniform float on, show; void main() { float r = length(p) * 3., w = fwidth(r); vec3 k = mix(vec3(.30, .52, .95), vec3(.62, .84, 1.), on); float disc = smoothstep(1. + w, 1. - w, r), ring = smoothstep(1. + w * 1.2, 1., r) * smoothstep(.62, .62 + w * 1.2, r); vec3 c = k * mix(ring * .85, disc, on) + k * exp(-max(r - 1., 0.) * 2.4) * on * .5 * smoothstep(3., 1.4, r); gl_FragColor = vec4(c * show, mix(ring, disc, on) * show); }",Li={v:"attribute float k; varying float vK; void main() { vK = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",f:"precision highp float; varying float vK; uniform float at, lit, pick, gold, show, still; void main() { float d = mod(at - vK, 6.2831853), tail = exp(-d * 1.55) * smoothstep(0., .02, d); vec3 c = mix(vec3(.34, .54, 1.), vec3(1., .74, .42), gold); gl_FragColor = vec4(c * (still + .16 * pick + tail * (.50 + .30 * lit)) * show, 0.); }"},_f={v:"attribute float k; varying float vK; void main() { vK = k; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",f:"precision highp float; varying float vK; uniform float t, lit, pick, hit, fade; void main() { vec3 c = mix(vec3(.42, .60, 1.), vec3(1., .78, .46), smoothstep(.7, .0, vK)); float run = smoothstep(.10, 0., abs(vK - hit)) * step(.001, hit) * step(hit, .999); gl_FragColor = vec4(c * (.14 + .20 * lit + .38 * pick) + vec3(1., .82, .5) * run, 0.) * fade; }"},yf={v:"attribute float k; varying float vK; uniform float t, px; void main() { vK = .30 + .70 * fract(k * 7.3); vK *= .72 + .28 * sin(t * (.4 + fract(k * 3.1)) + k * 40.); vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = px * (1. + 1.4 * fract(k * 13.7)); }",f:"precision mediump float; varying float vK; void main() { float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.52, .70, 1.) * smoothstep(1., .1, r) * vK * .62, 0.); }"},wf=(()=>{let t=[],e=[];for(let i=0;i<=220;i++){let r=i/220*Ii;t.push(Math.cos(r),0,-Math.sin(r)),e.push(r)}let n=new te;return n.setAttribute("position",new Wt(new Float32Array(t),3)),n.setAttribute("k",new Wt(new Float32Array(e),1)),n}),Bn=(s,t,e)=>new Bt({vertexShader:s,fragmentShader:t,uniforms:e,...Ve,depthTest:!1}),Us=class{constructor(){this.scene=new Ue,this.cam=new _e(24,1,.5,60),this.turn=new Sn({at:0,speed:.028,tilt:.4,low:.14,high:1.1}),this.T={value:0},this.world=new ve,this.scene.add(this.world),this.circle=wf(),this.all=new Map,this.pick=null,this.zoom=0,this.look=new L,this.rate=16,this.sun=new Ht(Sr,Bn(Er,Zv,{t:this.T,hit:{value:0},size:{value:tl*4.6},rad:{value:tl}})),this.sun.frustumCulled=!1,this.scene.add(this.sun);let t=260,e=[],n=[],i=5,r=()=>(i=i*16807%2147483647,i/2147483647);for(let o=0;o<t;o++){let l=r()*Ii,c=3.6+r()*8;e.push(Math.cos(l)*c,(r()-.5)*7,Math.sin(l)*c),n.push(r())}let a=new te;a.setAttribute("position",new Wt(new Float32Array(e),3)),a.setAttribute("k",new Wt(new Float32Array(n),1)),this.rings=[[Ls,0,.3],[xf,1,.46]].map(([o,l,c])=>{let u=new bn(this.circle,Bn(Li.v,Li.f,{at:{value:0},lit:{value:0},pick:{value:0},gold:{value:l},still:{value:c},show:{value:1}}));return u.scale.setScalar(o),u.frustumCulled=!1,u.renderOrder=-1,u.material.fragmentShader=u.material.fragmentShader.replace("tail * (.50 + .30 * lit)","0."),this.world.add(u),u}),this.stars=new oi(a,Bn(yf.v,yf.f,{t:this.T,px:{value:3}})),this.stars.renderOrder=-5,this.stars.frustumCulled=!1,this.world.add(this.stars)}start(t,e){this.el=t,this.wake=e,this.turn.start(t,e)}stop(){this.circle.dispose();for(let t of this.rings)t.material.dispose();this.stars.geometry.dispose();for(let t of this.all.values())this.drop(t)}drop(t){for(let e of[t.ring,t.link,t.ball,...t.moons.map(n=>n.mesh)])e.parent?.remove(e),e===t.link&&e.geometry.dispose(),e.material.dispose();t.belt&&(this.world.remove(t.belt),t.belt.material.dispose())}set(t,e){let n=t.length,i=new Set(t.map(r=>r.id));for(let[r,a]of this.all)i.has(r)||(this.drop(a),this.all.delete(r));if(t.forEach((r,a)=>{let o=this.all.get(r.id),l=n?Ii*a/n+.5+a%2*.16:0;if(o)r.p>o.want+1e-4||r.done&&!o.done?(o.hit=1,o.run=1):r.p<o.want&&(o.hit=0);else{let u={t:this.T,lit:{value:0},gold:{value:0},pick:{value:0},size:{value:1},body:{value:.2},hit:{value:0},seed:{value:(r.tone??a)*3.7+Math.floor((r.tone??a)/6)*1.9},tone:{value:(r.tone??a)%6},still:{value:0},sun:{value:new L(0,0,1)},at:{value:0},show:{value:0},fade:{value:1}},d=new te;d.setAttribute("position",new Wt(new Float32Array(99),3)),d.setAttribute("k",new Wt(new Float32Array(33).map((h,f)=>f/32),1)),o={id:r.id,U:u,p:this.made?0:r.p,want:r.p,q:this.made?0:r.near??r.p,pk:0,ov:0,hold:0,a:l,to:l,born:this.made?0:.01,gold:r.done?1:0,ring:new bn(this.circle,Bn(Li.v,Li.f,u)),link:new bn(d,Bn(_f.v,_f.f,{t:this.T,lit:u.lit,pick:u.pick,hit:{value:0},fade:u.fade})),ball:new Ht(Sr,Bn(Er,Mf,u)),moons:[],pos:new L};for(let h of[o.ring,o.link,o.ball])h.frustumCulled=!1,this.world.add(h);this.all.set(r.id,o)}let c=(l-o.to)%Ii;c>Math.PI&&(c-=Ii),c<-Math.PI&&(c+=Ii),o.to+=c,o.want=r.p,o.far=r.near??r.p,r.wait&&!o.waited&&(o.hold=r.wait),o.waited=!!r.wait,o.done=r.done,o.steps=r.steps,o.i=a,(r.id===e||r.id===this.over)&&this.moons(o,r.steps)}),e!==this.pick){this.pick=e;let r=e&&this.all.get(e);this.turn.homeB=.4,r&&this.turn.to(1.02-Math.PI/2-r.to,.36)}this.made=!0,this.wake&&this.wake()}hover(t){if(t===this.over)return;this.over=t;let e=t&&this.all.get(t);e&&this.moons(e,e.steps),this.wake&&this.wake()}moons(t,e){for(;t.moons.length>e.length;){let n=t.moons.pop();this.world.remove(n.mesh),n.mesh.material.dispose()}for(;t.moons.length<e.length;){let n={mesh:new Ht(Sr,Bn(Er,bf,{size:{value:.105},on:{value:0},show:{value:0}})),pos:new L};n.mesh.frustumCulled=!1,this.world.add(n.mesh),t.moons.push(n)}e.forEach((n,i)=>{t.moons[i].id=n.id,t.moons[i].on=n.done?1:0}),t.belt||(t.belt=new bn(this.circle,Bn(Li.v,Li.f,{at:{value:0},lit:{value:1},pick:{value:0},still:{value:.55},gold:t.U.gold,show:{value:0}})),t.belt.frustumCulled=!1,this.world.add(t.belt))}tick(t,e){this.T.value=at.calm?20:e;let n=!at.calm,i=at.calm;this.pick&&(this.turn.idle=Math.min(this.turn.idle,1)),this.turn.tick(t,e)&&(n=!0),this.world.rotation.y=this.turn.angle;let r=this.sun.material.uniforms.hit;r.value=Kt(r.value,0,t,1.6);let a=this.pick&&this.all.has(this.pick)?1:0;Math.abs(this.zoom-a)>.002&&(this.zoom=i?a:Kt(this.zoom,a,t,3.2),n=!0);for(let o of this.all.values()){let l=o.U,c=o.id===this.pick?1:0;Math.abs(o.p-o.want)>5e-4&&(o.p=i?o.want:Kt(o.p,o.want,t,1.7),n=!0),o.hold>0?(o.hold-=i?9:t,o.hold<=0&&(o.hit=i?0:1),n=!0):Math.abs(o.q-o.far)>5e-4&&(o.q=i?o.far:Kt(o.q,o.far,t,1.7),n=!0);let u=o.id===this.over&&!this.pick?1:0;Math.abs(o.ov-u)>.003&&(o.ov=i?u:Kt(o.ov,u,t,7),n=!0),o.born<1&&(o.born=Math.min(1,o.born+t/(i?.1:1.3)),n=!0),Math.abs(o.a-o.to)>.001&&(o.a=Kt(o.a,o.to,t,2.5),n=!0);let d=se(o.born),h=o.p,f=o.q,p=o.done?1:0;Math.abs(l.gold.value-p)>.003&&(l.gold.value=Kt(l.gold.value,p,t,1.6),n=!0),Math.abs(o.pk-c)>.003&&(o.pk=Kt(o.pk,c,t,5),n=!0),l.pick.value=Math.max(o.pk,o.ov*.8);let v=Jt(Ls,xf,se(f)*.35+f*.65)+(1-d)*1.6,m=(.19+.15*f)*(this.big||1)*(1+.2*o.pk+.22*o.ov)*(.3+.7*d);l.lit.value=h,l.body.value=m,l.size.value=m*4.8,l.fade.value=1-.82*se(this.zoom)*(1-o.pk),l.show.value=d*l.fade.value,l.at.value=o.a,o.pos.set(Math.cos(o.a)*v,0,-Math.sin(o.a)*v),o.ball.position.copy(o.pos),o.ring.scale.setScalar(v),o.r=v,o.hit>0&&(o.hit=Math.max(0,o.hit-t/1.5),l.hit.value=o.hit,n=!0),o.run>0&&(o.run=Math.max(0,o.run-t/1.1),o.link.material.uniforms.hit.value=o.run,o.run===0&&(r.value=1),n=!0);let g=o.link.geometry.attributes.position;for(let y=0;y<=32;y++){let A=Jt((this.rad||tl)*.9,v-m,y/32);g.setXYZ(y,Math.cos(o.a)*A,0,-Math.sin(o.a)*A)}g.needsUpdate=!0;let _=Math.max(o.pk*se((this.zoom-.25)/.6),o.ov*.95*(1-se(this.zoom))),w=Jt(.47,.27,o.ov*(1-this.zoom)),M=o.moons.length,S=M===1?Math.PI/2:Math.PI/(M%2?2*M:M);o.moons.forEach((y,A)=>{let x=-Math.PI*.5+S+Ii*A/M+(i?0:Math.sin(e*.25)*.1)+this.world.rotation.y,T=m+w;y.pos.set(o.pos.x+Math.cos(x)*T,0,o.pos.z+Math.sin(x)*T),y.mesh.position.copy(y.pos);let C=y.mesh.material.uniforms;C.show.value=_,Math.abs(C.on.value-y.on)>.003&&(C.on.value=Kt(C.on.value,y.on,t,6),n=!0),y.mesh.visible=_>.01}),o.belt&&(o.belt.position.copy(o.pos),o.belt.scale.setScalar(m+w),o.belt.material.uniforms.show.value=_*1.5,o.belt.visible=_>.01)}return n}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=jt((1.7-r)/1.1),l=jt(this.turn.b+o*.72*(1-this.zoom*.6),.12,1.25),c=Ls+.42+o*.1,u=Math.max(c/(a*r)*$v(1.02,.94,o),(Ls*Math.sin(l)+.66)/a+Ls*Math.cos(l)*.55);i.aspect=r,this.big=1+o*.62,this.rad=tl*(1+o*.3);{let x=this.sun.material.uniforms;x.rad.value=this.rad,x.size.value=this.rad*4.6}let d=this.pick&&this.all.get(this.pick),h=se(this.zoom),f=this.look,p=d?d.pos.clone().applyAxisAngle(new L(0,1,0),this.world.rotation.y):f;(d||!this.zoom)&&f.copy(d?p:f);let v=f.x*h*.92,m=Jt(.16-o*.2,f.z*.92,h),g=Jt(u,Math.max(1.42/(a*r*(1-(this.aside||0))),1.12/a),h),_=new L(v,Jt(0,-.1,h),m);i.position.set(_.x,_.y+Math.sin(l)*g,_.z+Math.cos(l)*g),i.lookAt(_);let w=(this.aside||0)*h*e/2;w?i.setViewOffset(e,n,w,0,e,n):i.view&&i.clearViewOffset(),i.updateProjectionMatrix(),i.updateMatrixWorld(),this.world.updateMatrixWorld(),this.stars.material.uniforms.px.value=Math.max(1.6,n/330);let M=new L,S=new L().applyMatrix4(i.matrixWorldInverse),y=x=>n/2/a/Math.max(.1,-x.z),A=[];for(let x of this.all.values())if(M.copy(x.pos).applyMatrix4(this.world.matrixWorld).applyMatrix4(i.matrixWorldInverse),x.U.sun.value.copy(S).sub(M).normalize(),x.ball.renderOrder=M.z>S.z?3:1,x.depth=M.z,this.place){let T=y(M),C=M.clone().applyMatrix4(i.projectionMatrix);A.push({id:x.id,born:x.born,x:(C.x+1)/2,y:(1-C.y)/2,r:x.U.body.value*1.36*T/n,near:jt((M.z-S.z)/Ls*.5+.5),moons:x.moons.map(P=>{let U=P.pos.clone().applyMatrix4(this.world.matrixWorld).project(i);return{id:P.id,x:(U.x+1)/2,y:(1-U.y)/2,r:.035*T/n,show:P.mesh.material.uniforms.show.value}})})}if([...this.all.values()].sort((x,T)=>x.depth-T.depth).forEach((x,T)=>{x.ball.renderOrder+=T*.01,x.moons.forEach(C=>{C.mesh.renderOrder=4})}),this.sun.renderOrder=2,this.part){for(let x of this.rings)x.visible=this.lines;for(let x of this.all.values())x.link.visible=!1,x.ring.visible=this.lines,x.ball.visible=!this.lines&&x.depth>S.z==this.part>0}if(t.render(this.scene,i),this.place){let x=new L().project(i);this.place(A,{x:(x.x+1)/2,y:(1-x.y)/2,r:this.rad*y(S)/n})}}},$v=(s,t,e)=>s+(t-s)*e,el=class{constructor(t=0,e=0){this.scene=new Ue,this.cam=new _e(24,1,.5,40),this.age=0,this.n=Math.min(e,14),this.circle=wf();let n=this.U={t:{value:20},lit:{value:0},gold:{value:0},pick:{value:.4},size:{value:1.03},body:{value:.36},hit:{value:0},seed:{value:t*3.7},tone:{value:t%6},sun:{value:new L(0,-.72,-.55).normalize()},fade:{value:1}};if(this.ball=new Ht(Sr,Bn(Er,Mf,n)),this.ball.frustumCulled=!1,this.ball.renderOrder=2,this.scene.add(this.ball),this.moons=[],this.n){this.belt=new bn(this.circle,Bn(Li.v,Li.f,{at:{value:0},lit:{value:1},pick:{value:0},still:{value:.6},gold:n.gold,show:{value:1}})),this.belt.frustumCulled=!1,this.belt.scale.setScalar(.98),this.scene.add(this.belt);for(let i=0;i<this.n;i++){let r=new Ht(Sr,Bn(Er,bf,{size:{value:.15},on:{value:0},show:{value:1}}));r.frustumCulled=!1,this.scene.add(r),this.moons.push(r)}}}stop(){this.circle.dispose()}tick(t,e){this.age+=t;let n=this.U,i=at.calm?9:this.age;return n.t.value=at.calm?20:e,n.lit.value=se((i-.35)/1.6),n.gold.value=se((i-1.85)/.9),n.hit.value=at.calm||i<1.9?0:Math.max(0,1-(i-1.9)/1.6),this.moons.forEach((r,a)=>{let o=-Math.PI/2+Math.PI/(this.n%2?2*this.n:this.n)+Ii*a/this.n+(at.calm?0:e*.1);r.position.set(Math.cos(o)*.98,0,Math.sin(o)*.98),r.renderOrder=Math.sin(o)>0?3:1,r.material.uniforms.on.value=se((i-.35-1.35*a/this.n)/.3)}),!0}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=Math.max(1.05/a,1.22/a/r),l=.3;i.aspect=r,i.position.set(0,Math.sin(l)*o,Math.cos(l)*o),i.lookAt(0,0,0),i.updateProjectionMatrix(),t.render(this.scene,i)}};var nl=.5,Ji=1.42,il=.465,Ns=.075,Tr="varying vec3 vP, vN, vL; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = mat3(modelMatrix) * normal; gl_Position = projectionMatrix * viewMatrix * w; }",Sf="uniform float t, level, tiltX, tiltZ, stir, hit; float top(vec2 p) { float r = length(p); return level + p.x * tiltX + p.y * tiltZ + (sin(p.x * 9. + t * 2.1) + sin(p.y * 8. - t * 1.7 + p.x * 4.)) * .0045 * (1. + stir * 4.) + sin(r * 26. - hit * 15.) * exp(-hit * 1.9) * exp(-r * 2.2) * .05 * step(.001, hit); }",Jv=`
  precision highp float; varying vec3 vP, vN, vL; ${Sf} uniform float full; ${tn}
  void main() {
    if (vL.y > top(vL.xz)) discard; vec3 V = normalize(cameraPosition - vP); float s = 0., k = 0.; vec3 p = vL;
    for (int i = 0; i < 4; i++) { vec2 q = vec2(p.x * 2.3 + p.z * 1.1, p.y * 2.1 - p.z * .9 - t * .06) + float(i) * 3.7; q += vec2(fbm(q * 1.3 + t * .05), fbm(q * 1.2 - t * .06)) * .9; s += fbm(q * 1.35); p -= V * .13; }
    s /= 4.; float d = (top(vL.xz) - vL.y) / max(level, .05), e = pow(1. - abs(dot(normalize(vN), V)), 2.);
    vec3 c = mix(vec3(.03, .22, .95), vec3(.42, .72, 1.), smoothstep(.34, .66, s)); c = mix(c, vec3(.72, .90, 1.), smoothstep(.56, .78, s) * .8); c *= mix(1.10, .72, d); c = mix(c, vec3(.20, .50, 1.), e * .6); c += vec3(.35, .55, .8) * smoothstep(.05, .0, top(vL.xz) - vL.y) * .5; c += vec3(1., .72, .34) * full * smoothstep(.2, 1., d) * .35;
    gl_FragColor = vec4(c * .93, .93);
  }`,Kv=`varying vec3 vP; varying vec2 vQ; varying float vH; ${Sf} void main() { vec3 p = position; vQ = p.xz; p.y = top(p.xz); vH = p.y - level; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,jv=`precision highp float; varying vec3 vP; varying vec2 vQ; varying float vH; uniform float full; void main() { vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); if (n.y < 0.) n = -n; vec3 V = normalize(cameraPosition - vP), r = reflect(-V, n); float r2 = length(vQ) / ${il}; vec3 c = mix(vec3(.20, .50, 1.), vec3(.62, .84, 1.), clamp(.45 + n.x * 5. + n.z * 3.5, 0., 1.)); c += vec3(.8, .9, 1.) * smoothstep(.93, 1., r2) * .5 + vec3(1.) * pow(clamp(dot(r, normalize(vec3(.4, .5, -.75))), 0., 1.), 30.) * .7; c = mix(c, vec3(1., .82, .5), full * .25); gl_FragColor = vec4(c * .80, .80); }`,nh=`precision highp float; varying vec3 vP, vN, vL; uniform float back, level; void main() { float air = smoothstep(-.02, .03, vL.y - level), dry = 1. - smoothstep(0., .10, level - ${Ns.toFixed(3)}); vec3 V = normalize(cameraPosition - vP), n = normalize(vN); float f = pow(1. - abs(dot(n, V)), 2.6), a = atan(vN.x, vN.z) * 57.3; if (back > 1.5 && dry > 0.) { float r = length(vL.xz); vec3 e = vec3(.004, .03, .17) + vec3(.10, .34, 1.) * smoothstep(.41, .478, r) * .85; gl_FragColor = vec4(mix(vec3(.02, .16, .9) * .5, e, dry), .55); return; } vec3 c = vec3(.16, .42, 1.) * f * 1.05 + vec3(.75, .88, 1.) * pow(f, 3.) * .5; c += vec3(.45, .68, 1.) * (smoothstep(7., 0., abs(a + 52.)) * .34 + smoothstep(3., 0., abs(a - 58.)) * .22) * (1. - min(back, 1.)); c += vec3(.45, .72, 1.) * smoothstep(.022, .0, abs(vL.y - ${Ji.toFixed(2)} + .012)) * .9 + vec3(.12, .36, 1.) * smoothstep(.08, .0, vL.y) * .9 * mix(1., smoothstep(.40, .475, length(vL.xz)), dry); c += vec3(.0, .05, .22) * (1. - .9 * air); gl_FragColor = vec4(min(c, 1.), .10 + f * .22 + .34 * air * (1. - f)); }`,sl=class{constructor(){this.scene=new Ue,this.cam=new _e(19,1,.5,20);let t=this.U={t:{value:0},level:{value:Ns},tiltX:{value:0},tiltZ:{value:0},stir:{value:0},hit:{value:0},full:{value:0}},e={transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an,depthWrite:!1},n=(f,p,v,m={})=>new Bt({vertexShader:f,fragmentShader:p,uniforms:{...t,...m},side:v,...e}),i=(f,p,v)=>{let m=new Ht(f,p);return m.renderOrder=v,this.scene.add(m),m},r=new Ge(nl,nl*.955,Ji,72,1,!0).translate(0,Ji/2,0),a=new Ge(nl*.955,nl*.955,.012,72).translate(0,.006,0),o=new Ge(il,il*.955,Ji-Ns,72,1,!0).translate(0,(Ji+Ns)/2,0),l=[],c=[],u=72,d=18;for(let f=0;f<=d;f++)for(let p=0;p<u;p++){let v=il*f/d,m=p/u*Math.PI*2;l.push(Math.cos(m)*v,0,Math.sin(m)*v)}for(let f=0;f<d;f++)for(let p=0;p<u;p++){let v=(p+1)%u,m=f*u+p,g=f*u+v;c.push(m,g,m+u,g,g+u,m+u)}let h=new te;h.setAttribute("position",new Wt(new Float32Array(l),3)),h.setIndex(c),i(r,n(Tr,nh,Ae,{back:{value:1}}),1),i(a,n(Tr,nh,He,{back:{value:2}}),1),this.top=i(h,n(Kv,jv,je),2),this.top.frustumCulled=!1,this.inside=i(o,n(Tr,Jv,He),3),i(r,n(Tr,nh,He,{back:{value:0}}),5),this.jet=i(new Ge(.045,.03,1,20,1,!0).translate(0,.5,0),new Bt({vertexShader:Tr,fragmentShader:"precision highp float; varying vec3 vP, vN, vL; uniform float t, on; void main() { vec3 V = normalize(cameraPosition - vP); float f = 1. - abs(dot(normalize(vN), V)); vec3 c = mix(vec3(.45, .74, 1.), vec3(.9, .97, 1.), f) * (.8 + .2 * sin(vL.y * 40. + t * 30.)); gl_FragColor = vec4(c * on * .9, on * .8); }",uniforms:{t:t.t,on:{value:0}},...e}),4),this.floor=i(new Ne(1.75,1.75).rotateX(-Math.PI/2).translate(0,-.004,0),new Bt({vertexShader:"varying vec2 p; void main() { p = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; varying vec2 p; uniform float level; void main() { float r = length(p); vec3 c = vec3(.03, .22, 1.) * smoothstep(1., .1, r) * (.22 + .4 * level); gl_FragColor = vec4(c, 0.); }",uniforms:t,...e}),0),this.v=0,this.want=0,this.pour=0,this.sx=this.sz=0,this.rate=30,this.clock=9}start(t,e){this.wake=e}stop(){this.scene.traverse(t=>{t.geometry&&(t.geometry.dispose(),t.material.dispose())})}set(t,e=!1){t=jt(t,0,1),e||this.made===void 0?(this.made=!0,(at.calm||e)&&(this.v=t)):t>this.want+1e-4?(this.pour=.75,this.clock=0):t<this.want-1e-4&&(this.sx+=.5),this.want=t,this.wake&&this.wake()}tick(t,e){let n=this.U;n.t.value=at.calm?0:e,this.pour=Math.max(0,this.pour-t),(this.pour<.5||!this.pour)&&(this.v=Kt(this.v,this.want,t,3.2));let i=this.jet.material.uniforms.on;i.value=Kt(i.value,this.pour>.12?1:0,t,14),this.clock+=t,this.pour>0&&!at.calm&&(this.sx+=Math.sin(e*13)*t*1.6,this.sz+=Math.cos(e*11)*t*1.3),this.wx=(this.wx||0)+this.sx*t,this.wz=(this.wz||0)+this.sz*t,this.sx+=(-this.wx*60-this.sx*2.6)*t,this.sz+=(-this.wz*55-this.sz*2.6)*t,n.tiltX.value=jt(this.wx,-.25,.25),n.tiltZ.value=jt(this.wz,-.25,.25);let r=Math.abs(this.v-this.want)+Math.abs(this.wx)+Math.abs(this.wz);return n.stir.value=Kt(n.stir.value,this.pour>0?1:0,t,2),n.hit.value=this.clock>.3&&this.clock<4?this.clock-.29:0,n.level.value=Ns+this.v*(Ji-Ns-.11),n.full.value=Kt(n.full.value,this.want>=1?1:0,t,1.5),this.inside.visible=this.top.visible=this.v>.004,this.jet.position.y=n.level.value,this.jet.scale.set(1,Ji+1.1-n.level.value,1),this.jet.visible=i.value>.01,this.rate=r>.003||this.pour>0||i.value>.01?0:33,!at.calm||r>.001||i.value>.01}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=Math.max(.86/a,.62/a/r),l=.7;i.aspect=r,i.position.set(0,l+o*.2,o*.98),i.lookAt(0,l-.02,0),i.updateProjectionMatrix(),t.render(this.scene,i)}};var Ui=900,rl=6,Ds=40,Tf=s=>.185+.815*(1-Math.exp(-s/62));function Qv(){let s=20279,t=()=>(s=s*16807%2147483647,s/2147483647),e=(_,w,M)=>new L(_,w,M),n=[],i=new Map,r=(_,w,M,S=.55)=>{let y=_[_.length-1],A=e(Math.cos(w)*.8,S,Math.sin(w)*.8).normalize();return _.concat({p:y.p.clone().addScaledVector(A,M),l:y.l+M,r:.003,d:A})},a=(_,w,M,S,y)=>{let A=y===0?9:2,x=_[_.length-1],T=x.p.clone(),C=w.clone(),P=x.l,U=_.slice();for(let k=0;k<A;k++){let I=y===0?.1:.3;if(C.add(e((t()-.5)*I,.07,(t()-.5)*I)).normalize(),T=T.clone().addScaledVector(C,M/A),P+=M/A,U=U.concat({p:T,l:P,r:Jt(S,S*.66,(k+1)/A),d:C.clone()}),y===0&&k>0&&k<A-1)for(let O of[0,2.8]){let J=r(U,k*2.4+.6+O,.1+t()*.06,.5);J.low=!0,n.push(J)}y>0&&t()>(y<3?.12:.45)&&n.push(r(U,t()*6.28,.07+t()*.07))}if(y>=5){n.push(U);return}let G=y===0?5:y<3?3:2,N=t()*6.28;for(let k=0;k<G;k++){let I=N+k/G*6.28+(t()-.5)*.5,O=(y===0?.56:.68)+t()*.2,J=C.clone().multiplyScalar(1-O*.42).addScaledVector(e(Math.cos(I),0,Math.sin(I)),O).normalize();a(U,J,M*(y===0?.6:.76+t()*.14),S*.62,y+1)}};a([{p:e(0,0,0),l:0,r:.1,d:e(0,1,0)}],e(.02,1,.01),1,.066,0);let o=Math.max(...n.map(_=>_[_.length-1].l));n.forEach(_=>_.forEach(w=>i.set(w,(i.get(w)||0)+(_.length>11?2:1))));let l=[],c=[],u=[],d=[],h=_=>Math.min(1,(i.get(_)/Math.max(1,_.r*190))**-.86),f=Array.from({length:Ds+1},()=>[0,0]),p=(_,w)=>{let M=t()*6.28,S=Math.sqrt(t()),y=_.map((k,I)=>{let O=e(1,0,0).cross(k.d).normalize(),J=k.d.clone().cross(O),X=M+k.l*(1.1+w*.2),j=k.r*S*(I===_.length-1?.2:1);return k.p.clone().addScaledVector(O,Math.cos(X)*j).addScaledVector(J,Math.sin(X)*j)}),A=new _s(y,!1,"centripetal"),x=new _s(_.map(k=>k.p),!1,"centripetal"),T=(_.length-1)*rl,C=_[_.length-1].l,P=A.getPoint(0),U=x.getPoint(0),G=0,N=h(_[0]);for(let k=1;k<=T;k++){let I=A.getPoint(k/T),O=x.getPoint(k/T),J=k/T*C,X=Math.min(_.length-1,Math.floor(k/rl)),j=Jt(h(_[X]),h(_[Math.min(_.length-1,X+1)]),k%rl/rl);l.push(P.x,P.y,P.z,I.x,I.y,I.z),c.push(U.x,U.y,U.z,O.x,O.y,O.z),U=O,u.push(G/o,C/o,M,N,J/o,C/o,M,j);let nt=f[Math.min(Ds,Math.ceil(J/o*Ds))];nt[0]=Math.max(nt[0],I.y),nt[1]=Math.max(nt[1],Math.hypot(I.x,I.z)),P=I,G=J,N=j}return P};n.forEach((_,w)=>{let M=p(_,w%3);_.length>11&&p(_,(w+1)%3),d.push({p:M,born:_[_.length-1].l/o,low:!!_.low})});for(let _=1;_<=Ds;_++)for(let w of[0,1])f[_][w]=Math.max(f[_][w],f[_-1][w]);let v=[],m=0,g=d.slice().sort((_,w)=>_.born-w.born);for(;v.length<Ui;){let _=Tf(v.length+1)-.008,w=0;for(;w<g.length&&g[w].born<=_;)w++;w||(m++,g=d.slice().sort((y,A)=>y.born-A.born),w=g.findIndex(y=>y.born>_),w<0&&(w=g.length));let M=Math.max(0,Math.floor(w-1-t()**1.7*Math.min(w,40))),S=g.splice(M,1)[0];v.push({p:S.p.clone().add(e(t()-.5,t()-.35,t()-.5).multiplyScalar(m?.05+Math.min(m,4)*.035:.012)),born:S.born,low:S.low,a:t()*6.28,s:.78+t()*.5})}{let _=d.filter(w=>!w.low&&w.born<.6);v.forEach(w=>{if(!w.low)return;let M=_[Math.floor(t()*_.length)];w.up=M.p.clone().add(e(t()-.5,t()-.4,t()-.5).multiplyScalar(.16))})}return{P:new Float32Array(l),M:new Float32Array(c),K:new Float32Array(u),leaves:v,box:f}}var kn,Af=s=>{kn=s};var Ef="uniform float t, sway; vec3 bend(vec3 p) { float k = p.y * p.y * .012 * sway; p.x += sin(t * .7 + p.y * 1.3) * k + sin(t * 1.9 + p.x * 4. + p.z * 3.) * k * .28; p.z += cos(t * .55 + p.y) * k; return p; }",al=class{constructor(){kn=kn||Qv(),this.scene=new Ue,this.cam=new _e(20,1,.5,40),this.turn=new Sn({at:.4,speed:.07,tilt:.06,low:-.02,high:.7}),this.group=new ve,this.scene.add(this.group),this.U={t:{value:0},sway:{value:1},grown:{value:.1},flash:{value:0},fine:{value:1},root:{value:1}};let t=this.g=new te;t.setAttribute("position",new Wt(kn.P,3)),t.setAttribute("mid",new Wt(kn.M,3)),t.setAttribute("k",new Wt(kn.K,4));let e=(o,l)=>{let c=new ai(t,new Bt({vertexShader:`attribute vec4 k; varying vec4 vK; varying float vY; uniform float flip; ${Ef} attribute vec3 mid; uniform float grown; void main() { float thick = mix(.11, 1., smoothstep(.17, .80, grown)) * smoothstep(-.012, .15 + .10 * grown, grown - k.x); vK = vec4(k.xyz, k.w * mix(.30, 1., thick)); vec3 a = bend(mid + (position - mid) * thick); a.y *= flip; vY = a.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(a, 1.); }`,fragmentShader:"precision highp float; varying vec4 vK; varying float vY; uniform float grown, dim, flash, t, fine, root; void main() { if (vK.x > grown) discard; float tip = smoothstep(.05, .0, grown - vK.x), up = vK.x / max(vK.y, .01), run = pow(.5 + .5 * sin(vK.x * 9. - t * 1.1 + vK.z), 14.); vec3 c = mix(vec3(.05, .26, 1.), vec3(1., .50, .14) * (1. - smoothstep(.0, .13, vK.x)) + vec3(.05, .26, 1.) * smoothstep(.01, .13, vK.x), root); float hot = root * (1. - smoothstep(.0, .12, vK.x)); c = mix(c, vec3(.42, .74, 1.), smoothstep(.30, 1., up) * .8); float a = vK.w * mix(.62, 1., smoothstep(.1, .5, grown)) * .80 * fine * (1. - step(vK.y, .37) * smoothstep(.50, .66, grown)); c = c * a * (1. + run * 1.7) + vec3(.6, .82, 1.) * tip * a * .7 + vec3(1., .72, .36) * flash * a * .8; c *= mix(2.1, 1., smoothstep(.16, .42, grown)); gl_FragColor = vec4(c, min(1., a * mix(.55, 1.1, hot))) * dim * (dim < .9 ? smoothstep(-1.1, 0., vY) : 1.); }",uniforms:{...this.U,flip:{value:o},dim:{value:l}},...Ve}));c.frustumCulled=!1,c.renderOrder=o>0?1:0,this.group.add(c)};e(-1,.2),e(1,1);let n=new wi;n.instanceCount=Ui,n.setAttribute("position",new Wt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),n.setIndex([0,1,2,2,1,3]);let i=new Float32Array(Ui*4),r=this.state=new Float32Array(Ui*4);kn.leaves.forEach((o,l)=>{i.set([o.p.x,o.p.y,o.p.z,o.a],l*4),r[l*4+2]=o.s}),n.setAttribute("spot",this.aP=new Zn(i,4)),this.up=new Uint8Array(Ui),n.setAttribute("state",this.aS=new Zn(r,4).setUsage(Ri)),this.L=n;let a=new Ht(n,new Bt({vertexShader:`attribute vec4 spot, state; varying vec2 p; varying vec4 vS; ${Ef} uniform float size; void main() { p = position.xy; float fly = clamp(state.w - 1., 0., 1.), glow = min(state.w, 1.); vS = vec4(state.xyz, glow + fly * .5); vec3 a = bend(spot.xyz); a.y += (1. - min(state.x, 1.)) * .22 * (1. - step(.001, fly)); vec4 c = modelViewMatrix * vec4(a, 1.); c.xyz += fly * fly * vec3(sin(spot.w * 3. + fly * 5.) * .62, 1.05 - fly * .25, 1.2); float w = spot.w + sin(t * 1.3 + spot.w * 5.) * .22 * sway + fly * 5., s = size * state.x * state.z * (1. + glow * 1.6 + fly * 5.); mat2 R = mat2(cos(w), sin(w), -sin(w), cos(w)); c.xy += R * position.xy * s; gl_Position = projectionMatrix * c; if (state.x <= .001) gl_Position = vec4(2., 2., 2., 1.); }`,fragmentShader:"precision highp float; varying vec2 p; varying vec4 vS; void main() { vec2 q = p * 1.5; float w = .37 * pow(max(0., 1. - q.y * q.y), .9) * (1. - .34 * q.y), d = abs(q.x) - w, e = fwidth(d) + .02, a = smoothstep(e, -e, d) * step(abs(q.y), 1.), g = exp(-dot(p, p) * 4.2); vec3 k = mix(vec3(.16, .44, 1.), vec3(1., .60, .20), vS.y), hi = mix(vec3(.66, .86, 1.), vec3(1., .90, .66), vS.y); float half_ = smoothstep(-.02, .02, q.x); vec3 c = mix(k, hi, .16 + .50 * half_ + .30 * smoothstep(-1., 1., q.y)) * a * .92 + k * g * (.24 + vS.w * 1.6) * smoothstep(1., .3, length(p)); gl_FragColor = vec4(min(c, 1.), a * .86); }",uniforms:{...this.U,size:this.size={value:.08}},side:je,...Ve}));a.frustumCulled=!1,a.renderOrder=2,this.group.add(a),this.floor=new Ht(new Ne(2,2).rotateX(-Math.PI/2),new Bt({vertexShader:"varying vec2 p; void main() { p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; varying vec2 p; uniform float flash; void main() { float r = length(p), o = smoothstep(1., .1, r); vec3 c = vec3(1., .46, .12) * exp(-r * 8.) * .70 + vec3(.01, .06, .42) * o * .5 + vec3(1., .7, .35) * flash * smoothstep(.05, 0., abs(r - (1. - flash) * .9)) * smoothstep(1., .5, r) * .8; gl_FragColor = vec4(c, o * .55); }",uniforms:this.U,...Ve})),this.floor.renderOrder=-1,this.scene.add(this.floor),this.rate=30,this.grown=.1,this.count=0,this.v=new Float32Array(Ui)}start(t,e){this.wake=e,this.turn.start(t,e)}stop(){this.g.dispose(),this.L.dispose()}set(t,e=!1){let n=Math.min(Ui,t.length),i=this.count,r=!this.made;this.want=Tf(n),this.count=n,r||e?(this.made=!0,(e||at.calm)&&(this.grown=this.want)):n>i&&(this.U.flash.value=1);for(let a=0;a<n;a++)this.state[a*4+1]=t[a];for(let a=n;a<2;a++)this.state[a*4+1]=a?0:1;for(let a=0;a<2;a++)this.state[a*4+2]=kn.leaves[a].s*(a<n?1:.62);if(!r&&n>i)for(let a=i;a<n;a++)this.state[a*4+3]=at.calm?1:2;this.wake&&this.wake()}tick(t,e){let n=this.U;n.t.value=at.calm?0:e,n.sway.value=at.calm?0:1;let i=this.turn.tick(t,e)||!at.calm;this.group.rotation.y=this.turn.angle,n.flash.value>.003?(n.flash.value*=Math.exp(-t*1.5),i=!0):n.flash.value=0,Math.abs(this.grown-this.want)>8e-4&&(this.grown=at.calm?this.want:Kt(this.grown,this.want,t,1.5),i=!0),n.grown.value=this.grown;let r=this.state,a=!1;for(let o=0;o<Ui;o++){let l=o*4,c=kn.leaves[o],u=c.up&&this.grown>.6?1:0,d=o<Math.max(2,this.count)&&c.born<this.grown+.01&&u===this.up[o]?1:0,h=this.v[o];if(u!==this.up[o]&&h<=0){this.up[o]=u;let f=u?c.up:c.p;this.aP.setXYZ(o,f.x,f.y,f.z),this.aP.needsUpdate=!0,a=!0}h!==d&&(h=d?Math.min(1,h+t/(at.calm?.1:.8)):Math.max(0,h-t/.5),this.v[o]=h,r[l]=d?Go(h):se(h),a=!0),r[l+3]>1?(r[l+3]=Math.max(1,r[l+3]-t/2.6),a=!0):r[l+3]>.004&&(r[l+3]*=Math.exp(-t*1.1),a=!0)}return a&&(this.aS.needsUpdate=!0,i=!0),this.rate=a||this.turn.held?0:30,i}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=jt(this.grown)*Ds,l=Math.min(Ds-1,Math.floor(o)),c=_=>Jt(kn.box[l][_],kn.box[l+1][_],o-l),u=this.size.value=Jt(.052,.104,se(this.grown))+.034*(1-se(jt((this.grown-.185)/.22))),d=c(0)+u,h=c(1)+u,f=.1+d*.07,p=Math.max(d+f,.94),v=Math.max(p/2/a,h/a/r)*1.04+h*.5,m=this.turn.b+.05,g=p/2-f;this.U.fine.value=jt(e/900+.5,.7,1.2),this.floor.scale.setScalar(Math.max(h*.78,.3)),i.aspect=r,i.position.set(0,g+Math.sin(m)*v,Math.cos(m)*v),i.lookAt(0,g,0),i.updateProjectionMatrix(),t.render(this.scene,i)}};var Fs=.345,Ni=1.62,Rf=.86,tx="varying vec3 vP, vN, vL; uniform float flip; void main() { vL = position; vec4 w = modelMatrix * vec4(position, 1.); w.y *= flip; vP = w.xyz; vN = mat3(modelMatrix) * normal; vN.y *= flip; gl_Position = projectionMatrix * viewMatrix * w; }",Cf=`precision highp float; varying vec3 vP, vN, vL; uniform float t, level, hit, dim, seed; uniform vec3 tint; ${tn} void main() { if (vL.y > level) discard; vec3 V = normalize(cameraPosition - vP); float f = abs(dot(normalize(vN), V)), a = atan(vN.x, vN.z), n = fbm(vec2(a * .8 + seed, vL.y * 1.1 - t * .10)), up = smoothstep(0., level, vL.y); vec3 deep = tint * tint * vec3(.8, .8, 1.) + tint * .25, c = mix(deep, tint * 1.12, smoothstep(.05, .95, up * .75 + .35 * n)) * mix(.62, 1.12, f); c += tint * pow(1. - f, 3.) * .55; c += mix(tint, vec3(1.), .55) * smoothstep(.045, .0, level - vL.y) * .75 + mix(tint, vec3(1.), .4) * pow(f, 7.) * .12 + tint * hit * .5; gl_FragColor = vec4(min(c, 1.) * .97, .97) * dim * (dim < .9 ? smoothstep(-.9, 0., vP.y) : 1.); }`,ex=`precision highp float; varying vec3 vP, vN, vL; uniform float hit, dim; uniform vec3 tint; void main() { float r = length(vL.xz) / ${(Fs*.87).toFixed(4)}; vec3 c = mix(tint, vec3(1.), .30 + .34 * smoothstep(1., .2, r)) + hit * .3; gl_FragColor = vec4(min(c, 1.), 1.) * .92; }`,ih=`precision highp float; varying vec3 vP, vN, vL; uniform float dim, back, level; void main() { float air = smoothstep(-.02, .03, vL.y - level); vec3 V = normalize(cameraPosition - vP), n = normalize(vN); float f = pow(1. - abs(dot(n, V)), 2.4), a = atan(vN.x, vN.z) * 57.3; vec3 c = vec3(.20, .46, 1.) * f * .85 + vec3(.75, .88, 1.) * pow(f, 3.) * .4; c += vec3(.45, .68, 1.) * smoothstep(6., 0., abs(a + 50.)) * .26 * (1. - back) + vec3(.45, .70, 1.) * smoothstep(.020, .0, abs(vL.y - ${Ni.toFixed(2)} + .010)) * .8; gl_FragColor = vec4(min(c, 1.), f * .10 + .30 * air * (1. - f)) * dim * (dim < .9 ? smoothstep(-.9, 0., vP.y) : 1.); }`,ol=class{constructor(){this.scene=new Ue,this.cam=new _e(7,1,.5,160),this.turn=new Sn({at:-.13,sway:.06,tilt:.17,low:.04,high:.8}),this.group=new ve,this.scene.add(this.group),this.T={value:0},this.cols=[],this.wall=new Ge(Fs,Fs,Ni,56,1,!0).translate(0,Ni/2,0),this.core=new Ge(Fs*.87,Fs*.87,Ni,56,1,!0).translate(0,Ni/2,0),this.lid=new sr(Fs*.87,48).rotateX(-Math.PI/2),this.floor=new Ht(new Ne(2,2).rotateX(-Math.PI/2),new Bt({vertexShader:"varying vec2 p; void main() { p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; varying vec2 p; void main() { float r = length(p); float o = smoothstep(1., .1, r); gl_FragColor = vec4(vec3(.01, .07, .50) * o * .55, o * .60); }",...Ve})),this.floor.renderOrder=-3,this.scene.add(this.floor),this.rate=30}start(t,e){this.wake=e,this.turn.start(t,e)}stop(){for(let t of[this.wall,this.core,this.lid])t.dispose()}set(t,e){for(;this.cols.length>t.length;){let n=this.cols.pop();this.group.remove(n.g)}for(;this.cols.length<t.length;){let n=this.cols.length,i=new ve,r={t:this.T,level:{value:0},hit:{value:0},tint:{value:new L},seed:{value:n*2.3}},a=(c,u,d,h,f=He)=>{let p=new Ht(c,new Bt({vertexShader:tx,fragmentShader:u,uniforms:{...r,flip:{value:1},dim:{value:1},back:{value:0},...h},side:f,...Ve}));return p.renderOrder=d,p.frustumCulled=!1,i.add(p),p};a(this.core,Cf,-1,{flip:{value:-1},dim:{value:.2}},Ae),a(this.wall,ih,-1,{flip:{value:-1},dim:{value:.3}},Ae),a(this.wall,ih,1,{back:{value:1}},Ae);let o=a(this.lid,ex,3,{}),l=a(this.core,Cf,2,{});a(this.wall,ih,4,{}),this.group.add(i),this.cols.push({g:i,U:r,lid:o,core:l,v:0,to:0})}t.forEach((n,i)=>{let r=this.cols[i],a=jt(n.h/e)*(Ni-.05);this.made&&r.id===n.id&&a>r.to+1e-4&&(r.U.hit.value=1),r.id=n.id,r.to=a,r.U.tint.value.set(...n.tint),r.x=(i-(t.length-1)/2)*Rf}),this.made=!0,this.wake&&this.wake()}tick(t,e){this.T.value=at.calm?0:e;let n=this.turn.tick(t,e)||!at.calm,i=!1;this.group.rotation.y=this.turn.angle;for(let r of this.cols)Math.abs(r.v-r.to)>.001&&(r.v=at.calm?r.to:Kt(r.v,r.to,t,3),i=!0),r.gx===void 0&&(r.gx=r.x),Math.abs(r.gx-r.x)>.001&&(r.gx=Kt(r.gx,r.x,t,5),i=!0),r.g.position.x=r.gx,r.U.hit.value>.004&&(r.U.hit.value*=Math.exp(-t*2.2),i=!0),r.U.level.value=r.v,r.lid.position.y=r.v,r.lid.visible=r.core.visible=r.v>.01;return this.rate=i||this.turn.held?0:30,n||i}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=Math.max(3,this.cols.length),l=o*Rf+.12,c=l/2/a/r+.55,u=jt((c*2*a-1.02)/Ni,1,1.9),d=Ni*u,h=Math.max((d+.95)/2/a,c),f=this.turn.b,p=d/2-.02;if(this.group.scale.y=u,this.floor.scale.set(Math.min(l/2+.35,h*a*r*.96),1,.85),i.aspect=r,i.position.set(0,p+Math.sin(f)*h,Math.cos(f)*h),i.lookAt(0,p,0),i.updateProjectionMatrix(),t.render(this.scene,i),this.tags){let v=new L;this.tags(this.cols.map(m=>{v.set(m.gx,-.1,0).applyAxisAngle(new L(0,1,0),this.group.rotation.y).project(i);let g=(v.x+1)/2,_=(1-v.y)/2;return v.set(m.gx,d+.05,0).applyAxisAngle(new L(0,1,0),this.group.rotation.y).project(i),{id:m.id,x:g,y:_,top:(1-v.y)/2,topX:(v.x+1)/2}}))}}};var nx=`
  precision highp float; varying vec2 at; uniform vec2 size; uniform float t, up, low; ${tn}
  vec3 heat(float x) { vec3 c = mix(vec3(0.), vec3(.225, .070, .017), smoothstep(.07, .30, x)); c = mix(c, vec3(1., .35, .035), smoothstep(.22, .60, x)); c = mix(c, vec3(1., .60, .17), smoothstep(.54, .84, x)); c = mix(c, vec3(1., .86, .53), smoothstep(.80, 1.10, x)); return mix(c, vec3(1., .98, .90), smoothstep(1.06, 1.42, x)); }
  void main() {
    float wide = size.x / size.y; vec2 p = (at - .5) * vec2(wide, 1.); float R = 1.9; vec2 C = vec2(0., -low - R), q = p - C; float d = length(q) - R, a = atan(q.x, q.y), out1 = smoothstep(-.0014, .0014, d), o = max(d, 0.);
    // the sky: deep blue with slow smoke in it
    float n = fbm(vec2(a * 3.2 + t * .02, o * 3. - t * .03)), n2_ = fbm(vec2(a * 5. - t * .025 + 7., o * 5.5 - t * .05)); vec3 c = vec3(.002, .005, .026) + mix(vec3(.003, .018, .17), vec3(.008, .070, .74), smoothstep(.80, .0, o) * (.25 + 1.0 * n)) * (.55 + .45 * up); c += vec3(.03, .20, 1.) * exp(-o * 7.) * (.25 + .5 * n) * (.4 + .6 * up);
    // the sun comes up from behind the edge of the world, and stays low
    vec2 s = p - vec2(0., -low + mix(-.24, -.030, up)); float B = min(.15, wide * .25), r = length(s) * .15 / B, b = atan(s.x, s.y), ray = fbm(vec2(b * 2.6 + 4., t * .045)) * fbm(vec2(b * 6.4 - 9., t * .03));
    // how warm it is here. The blue makes way first, then it glows brown, then it burns, and at the sun it's white
    float far = mix(4.3, 3.1, smoothstep(.6, 1.7, wide)), g = up * (.80 * exp(-max(r - .11, 0.) * far) + .30 * exp(-a * a * 16.) * exp(-o * 13.)) * (.70 + .60 * n2_); g += up * ray * exp(-r * far * .72) * smoothstep(.12, .34, r) * 1.05;
    g += up * (.34 * exp(-max(r - .13, 0.) * 13.) + .52 * smoothstep(.178, .112, r)); c *= 1. - .985 * smoothstep(.02, .22, g); c += heat(g); c *= out1;
    // the edge of the world: white gold under the sun, blue where it is still night, and dark in between
    float mid = exp(-p.x * p.x / (.10 + .10 * wide) * 2.2) * up, warm = smoothstep(.12, .75, mid), cold = smoothstep(.10, .0, mid), line = exp(-abs(d) * 150.), soft = exp(-abs(d) * 34.);
    c = mix(c, vec3(1., .84, .54), line * warm * .9); c += vec3(.14, .42, 1.) * cold * line * (.40 + .50 * up) + vec3(1., .42, .08) * soft * warm * .42 + vec3(.02, .16, 1.) * soft * cold * .45;
    // its dark side, with a path of light on it, as on water
    c += (vec3(1., .44, .10) * exp(d * 13.) * exp(-abs(p.x) * 9.) * (.20 + .22 * fbm(vec2(p.x * 9., d * 60. - t * .3))) * up + vec3(.004, .012, .06)) * (1. - out1);
    float m = max(c.r, max(c.g, c.b)); if (m > 1.) c = mix(c / m, vec3(1., .955, .84), smoothstep(1., 2.1, m) * .92); c += (h21(gl_FragCoord.xy + fract(t) * 47.) - .5) / 130.; gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,ix="precision highp float; varying vec2 at; uniform sampler2D map; uniform float t; float h(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); } void main() { gl_FragColor = vec4(texture2D(map, at).rgb + (h(gl_FragCoord.xy + fract(t) * 31.) - .5) / 150., 1.); }",sx=(s,t=11)=>{let e=t,n=()=>(e=e*16807%2147483647,e/2147483647),i=new Float32Array(s*3),r=new Float32Array(s*2);for(let a=0;a<s;a++)i.set([n()*2-1,n(),n()],a*3),r.set([n(),n()],a*2);return[i,r]},Pf=(s,t,e,n,i)=>{let r=new te;r.setAttribute("position",new Wt(s,3)),r.setAttribute("k",new Wt(t,2));let a=new oi(r,new Bt({vertexShader:n,fragmentShader:i,uniforms:e,depthTest:!1,...Ve}));return a.frustumCulled=!1,a},ll=class{constructor(t=null,e=0){this.thing=t;let n=this.U={size:{value:new Ft(2,1)},t:{value:0},up:{value:0},px:{value:4},low:{value:.08},wide:{value:1.6},go:{value:0},map:{value:null}};if(this.sky=En(new Bt({vertexShader:Fn,fragmentShader:nx,uniforms:n,depthTest:!1,depthWrite:!1})),this.copy=En(new Bt({vertexShader:Fn,fragmentShader:ix,uniforms:n,depthTest:!1,depthWrite:!1})),this.cam=new Ke,this.low=new ze(4,4,{depthBuffer:!1,minFilter:ke,magFilter:ke}),n.map.value=this.low.texture,this.sparks=new Ue,this.sparks.add(Pf(...sx(260),n,"attribute vec2 k; uniform float t, px, up, low; varying float vA, vB; void main() { float life = fract(t * (.06 + k.x * .09) + position.y), x = position.x * (.10 + 1.05 * life) + sin(t * (.6 + k.y) + k.x * 20.) * .03; gl_Position = vec4(x, -low * 2. - .05 + life * 1.35, 0., 1.); vA = smoothstep(0., .15, life) * smoothstep(1., .5, life) * up * (.45 + .55 * sin(t * (2. + k.y * 4.) + k.x * 30.)); vB = k.y; gl_PointSize = px * (1. + 3.0 * k.x * k.x); }","precision mediump float; varying float vA, vB; void main() { float r = length(gl_PointCoord - .5) * 2.; vec3 c = mix(vec3(1., .74, .36), vec3(.62, .82, 1.), step(.72, vB)); gl_FragColor = vec4(c * smoothstep(1., .0, r) * max(vA, 0.), 0.); }")),e){let i=Math.min(e,366),r=new Float32Array(i*3),a=new Float32Array(i*2);for(let o=0;o<i;o++)a.set([i>1?o/(i-1):.5,jt(1.25-i/90,.22,1.1)],o*2);this.sparks.add(Pf(r,a,n,"attribute vec2 k; uniform float t, px, low, wide, go; varying float vA, vN; void main() { float a = mix(-1.36, 1.36, k.x), r = min(.33, wide * .42), on = smoothstep(0., .05, go - k.x * .92); vec2 p = vec2(sin(a) * r, cos(a) * r * 1.04 - low + .015); gl_Position = vec4(p.x * 2. / wide, p.y * 2., 0., 1.); vN = on * smoothstep(.16, 0., go - k.x * .92); vA = mix(.16, 1., on); gl_PointSize = px * k.y * (8.6 + 6. * vN + .6 * sin(t * 1.7 + k.x * 30.)); }","precision mediump float; varying float vA, vN; void main() { float r = length(gl_PointCoord - .5) * 2.; vec3 c = mix(vec3(.30, .52, 1.), vec3(1., .86, .60), vA); gl_FragColor = vec4(c * (smoothstep(.42, .34, r) * .9 + exp(-r * 4.2) * .55 * smoothstep(1., .6, r)) * vA * (1. + vN), smoothstep(.42, .34, r) * vA * .9); }"))}this.age=0,this.rate=0,this.over=!0}start(t,e){this.thing?.view.start?.(t,e)}stop(){this.thing?.view.stop?.(),this.low.dispose()}scale(t){return Math.min(t,2,1800/Math.max(innerWidth,innerHeight))}tick(t,e){this.age+=t;let n=this.U;return n.t.value=at.calm?3:this.age,n.up.value=at.calm?1:1-(1-se((this.age-.25)/3.1))**1.5,n.go.value=at.calm?2:Math.max(0,(this.age-.7)/1.7),this.thing?.view.tick(t,e),!0}draw(t,e,n){let i=this.U,r=this.thing,a=e/n<.85,o=a&&this.clear?this.clear():0,l=o?Math.max(.46,Math.min(.6,o-.115)):0,c=l?l-.5:a?-.01:.08,u=a?l&&r?Math.max(.7,Math.min(r.most||1.06,(l-.075)/(r.size*(r.tall||.8)))):.86:1,d=Math.min(1,1150/Math.max(e,n)),h=Math.max(2,Math.round(e*d)),f=Math.max(2,Math.round(n*d)),p=t.getRenderTarget();i.size.value.set(e,n),i.px.value=Math.max(2.5,n/210),i.low.value=c,i.wide.value=e/n,(this.low.width!==h||this.low.height!==f)&&this.low.setSize(h,f),t.setRenderTarget(this.low),t.render(this.sky,this.cam),t.setRenderTarget(p),t.render(this.copy,this.cam);let v=n*(.5-c),m=r?n*r.size*u*(r.tall||.8):n*.5;if(this.before&&this.before(t,p,e,n,v,m),r){let g=Math.round(n*r.size*u),_=Math.min(e,Math.round(g*1.6)),w=Math.round((e-_)/2),M=Math.round(n*(.5-c+(r.up||0))-g*r.foot);for(let S of[p.viewport,p.scissor])S.set(w,M,_,g);t.setRenderTarget(p),r.view.draw(t,_,g);for(let S of[p.viewport,p.scissor])S.set(0,0,e,n);t.setRenderTarget(p)}this.after&&this.after(t,p,e,n,v,m),t.render(this.sparks,this.cam)}};var rx=`
  precision highp float; varying vec2 at; uniform vec2 size; uniform float t, up, low; ${tn}
  vec3 heat(float x) { vec3 c = mix(vec3(0.), vec3(.225, .070, .017), smoothstep(.07, .30, x)); c = mix(c, vec3(1., .35, .035), smoothstep(.22, .60, x)); c = mix(c, vec3(1., .60, .17), smoothstep(.54, .84, x)); c = mix(c, vec3(1., .86, .53), smoothstep(.80, 1.10, x)); return mix(c, vec3(1., .98, .90), smoothstep(1.06, 1.42, x)); }
  void main() {
    float wide = size.x / size.y; vec2 p = (at - .5) * vec2(wide, 1.); float R = 1.9; vec2 C = vec2(0., -low - R), q = p - C; float d = length(q) - R, a = atan(q.x, q.y), out1 = smoothstep(-.0014, .0014, d), o = max(d, 0.);
    // the sky: deep blue with slow smoke in it
    float n = fbm(vec2(a * 3.2 + t * .02, o * 3. - t * .03)), n2_ = fbm(vec2(a * 5. - t * .025 + 7., o * 5.5 - t * .05)); vec3 c = vec3(.002, .005, .026) + mix(vec3(.003, .018, .17), vec3(.008, .070, .74), smoothstep(.80, .0, o) * (.25 + 1.0 * n)) * (.55 + .45 * up); c += vec3(.03, .20, 1.) * exp(-o * 7.) * (.25 + .5 * n) * (.4 + .6 * up);
    // the sun comes up from behind the edge of the world, and stays low
    vec2 s = p - vec2(0., -low + mix(-.24, -.030, up)); float B = min(.15, wide * .25), r = length(s) * .15 / B, b = atan(s.x, s.y), ray = fbm(vec2(b * 2.6 + 4., t * .045)) * fbm(vec2(b * 6.4 - 9., t * .03));
    // how warm it is here. The blue makes way first, then it glows brown, then it burns, and at the sun it's white
    float far = mix(4.3, 3.1, smoothstep(.6, 1.7, wide)), g = up * (.80 * exp(-max(r - .11, 0.) * far) + .30 * exp(-a * a * 16.) * exp(-o * 13.)) * (.70 + .60 * n2_); g += up * ray * exp(-r * far * .72) * smoothstep(.12, .34, r) * 1.05;
    g += up * (.34 * exp(-max(r - .13, 0.) * 13.) + .52 * smoothstep(.178, .112, r)); c *= 1. - .985 * smoothstep(.02, .22, g); c += heat(g); c *= out1;
    // the edge of the world: white gold under the sun, blue where it is still night, and dark in between
    float mid = exp(-p.x * p.x / (.10 + .10 * wide) * 2.2) * up, warm = smoothstep(.12, .75, mid), cold = smoothstep(.10, .0, mid), line = exp(-abs(d) * 150.), soft = exp(-abs(d) * 34.);
    c = mix(c, vec3(1., .84, .54), line * warm * .9); c += vec3(.14, .42, 1.) * cold * line * (.40 + .50 * up) + vec3(1., .42, .08) * soft * warm * .42 + vec3(.02, .16, 1.) * soft * cold * .45;
    // its dark side, with a path of light on it, as on water
    c += (vec3(1., .44, .10) * exp(d * 13.) * exp(-abs(p.x) * 9.) * (.20 + .22 * fbm(vec2(p.x * 9., d * 60. - t * .3))) * up + vec3(.004, .012, .06)) * (1. - out1);
    float m = max(c.r, max(c.g, c.b)); if (m > 1.) c = mix(c / m, vec3(1., .955, .84), smoothstep(1., 2.1, m) * .92); c += (h21(gl_FragCoord.xy + fract(t) * 47.) - .5) / 130.; gl_FragColor = vec4(clamp(c, 0., 1.), 1.); }`,Ar=class extends ll{constructor(t,e,n=!1){super({view:new el(t,e)}),this.card=n,this.sky.children[0].material.fragmentShader=rx}draw(t,e,n){let i=this.U,r=this.thing,a=e/n<.85,o=!a&&innerHeight<480,[l,c,u]=this.card?[.1,.56,.3]:a?[-jt((760-innerHeight)/1500,.012,.075),.43,.272]:o?[-.12,.4,.255]:[.08,.5,.285],d=Math.min(1,1150/Math.max(e,n)),h=Math.max(2,Math.round(e*d)),f=Math.max(2,Math.round(n*d)),p=t.getRenderTarget();i.size.value.set(e,n),i.px.value=Math.max(2.5,n/210),i.low.value=l,i.wide.value=e/n,(this.low.width!==h||this.low.height!==f)&&this.low.setSize(h,f),t.setRenderTarget(this.low),t.render(this.sky,this.cam),t.setRenderTarget(p),t.render(this.copy,this.cam);let v=Math.round(n*c),m=Math.min(e,Math.round(v*1.6)),g=Math.round((e-m)/2),_=Math.round(n*(.5-l+u)-v*.5);for(let w of[p.viewport,p.scissor])w.set(g,_,m,v);t.setRenderTarget(p),r.view.draw(t,m,v);for(let w of[p.viewport,p.scissor])w.set(0,0,e,n);t.setRenderTarget(p),t.render(this.sparks,this.cam)}};var If=["#2450ff","#f0b25a","#9ad0ff","#c0662a","#2f9ae8","#34489e"];var ax=`
  precision highp float; varying vec2 at; uniform vec2 size, spot; uniform float t, dawn, power, calm, glow, way, deep;
  ${tn}
  float silk(vec2 p) { float a = .56, s = 0.; for (int i = 0; i < 3; i++) { s += a * n2(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .46; } return s; }
  void main() {
    float T = t * .034, y = at.y, wide = size.x / size.y; vec2 w = at * vec2(wide, 1.) * mix(1.5, 1., smoothstep(.5, 1.5, wide)), p = mat2(.86, -.62, .50, .70) * w * vec2(.92, 1.10) + 3. - way * vec2(.18, .42);   // wide folds that lean over, and slide along while you scroll
    vec2 q = vec2(silk(p + vec2(T, -T * .6)), silk(p + vec2(5.2 - T * .7, 1.3 + T))), r = p * .82 + q * 1.95 + vec2(-T * .5, T * .4);
    float f = silk(r), g = silk(p * 1.15 - q * 1.5 + vec2(T * .8, 7.)), k = power * .16;
    // one big lamp behind the glass, where the picture of this part of the page stands
    vec2 l = (at - spot) * vec2(min(wide, 1.9) * .78, 1.); float lamp = exp(-dot(l, l) * 2.4), P = step(glow, .9), near = mix(1., .17 + .98 * exp(-dot(l, l) * mix(6., 3.0, smoothstep(.45, 1.4, wide))), deep); f += lamp * (.07 + .07 * power) - .030 * (1. - power);   // deep: how black it gets away from the lamp
    float body = smoothstep(.29 - k, .64 - k, f), high = smoothstep(.50 - k * .7, .82, f), much = mix(.54, 1., power);
    vec3 c = mix(vec3(.002, .006, .036), vec3(.002, .058, .90), body * (.30 + .70 * body) * much * near);
    c += vec3(0., .20, .32) * high * high * (.12 + power * 1.25) * near;
    // soft bright folds, like light through water
    float s = smoothstep(.34, .62, g), fold = 4. * s * (1. - s); c += vec3(.01, .15, .42) * fold * fold * body * (.10 + .12 * power) * near; c *= 1. - .34 * smoothstep(.58, .80, g) * (1. - high);
    // the warm light below: soft hills of dark smoke, warmest just under their edge, and fire that shines through a few folds
    float hill = .15 * sin(w.x * 1.45 + T * 1.7 + way * 1.1 + q.y * 1.5) + .085 * sin(w.x * 3.1 - T * 2.3 + q.x * 4. + 1.7) + (q.y - .42) * .30, edge = dawn + hill * smoothstep(0., .20, dawn), d = y - edge, under = max(-d, 0.), in_ = smoothstep(.085, -.095, d);
    c *= 1. - .985 * smoothstep(.130, -.050, d);
    float smoke = silk(vec2(w.x * 1.3 + T * .6, y * 1.4 - T * .9) + q * 1.7 + 11.), red = smoothstep(.05, 1., .40 * smoke + .68 * (.5 + .5 * sin(w.x * 2.3 + T * 1.9 + q.x * 4.))), fire = .5 + .5 * sin(w.x * 5.6 - T * 2.6 + q.y * 5.5 + q.x * 2. + y * 3.), hot = smoothstep(.34, 1.10, fire * .74 + smoke * .42) * exp(-under / .15) * in_;
    vec3 warm = mix(vec3(.040, .016, .008), vec3(.300, .088, .018), red) * (.40 + .60 * exp(-under / .20)) * in_;
    warm += vec3(.30, .15, .070) * exp(-pow((d + .014) / .055, 2.)) * (.05 + .45 * red * red);
    warm += (vec3(1., .36, .040) * hot * (.20 + .70 * hot) + vec3(1., .62, .24) * pow(hot, 5.) * .40) * glow;
    c += warm * smoothstep(-.04, .06, dawn); c *= 1. - calm * .5;
    if (glow < .9) { float m = dot(c, vec3(.36, .60, .04)), top = .235, room = .095; if (m > top) c *= (top + room * (1. - exp((top - m) / room))) / m; }   // behind words the light never gets brighter than the words can stand
    c += (h21(gl_FragCoord.xy + fract(t) * 61.) - .5) / 170.; gl_FragColor = vec4(max(c, 0.), 1.);
  }`,Rr=class{constructor({dawn:t=.1,power:e=.3,calm:n=0,spot:i=[.62,.72],own:r=!1,glow:a=.8,deep:o=1}={}){this.to={dawn:t,power:e,calm:n,x:i[0],y:i[1]},this.own=r,this.U={size:{value:new Ft(2,1)},spot:{value:new Ft(...i)},t:{value:40},dawn:{value:t},power:{value:e},calm:{value:n},glow:{value:a},way:{value:0},deep:{value:o}},this.scene=En(new Bt({vertexShader:Fn,fragmentShader:ax,uniforms:this.U,depthTest:!1,depthWrite:!1})),this.cam=new Ke,this.rate=32}start(t,e){this.el=t,this.wake=e}scale(t){return Math.min(.5,480/Math.max(this.el?.clientWidth||innerWidth,this.el?.clientHeight||innerHeight))}tick(t){let e=this.U,n=this.to;if(!this.own){n.dawn=at.dawn,n.power=at.power+(at.lift||0),at.lift&&(at.lift=at.lift<.004?0:at.lift*Math.exp(-t*1.1));let r=e.spot.value;e.way.value=at.calm?0:at.way||0,r.x=at.calm?n.x:Kt(r.x,n.x,t,1.2),r.y=at.calm?n.y:Kt(r.y,n.y,t,1.2)}let i=0;for(let r of["dawn","power","calm"]){let a=e[r].value;e[r].value=at.calm?n[r]:Kt(a,n[r],t,1.6),i+=Math.abs(e[r].value-a)}return at.calm||(e.t.value+=t),!at.calm||i>1e-4}draw(t,e,n){this.U.size.value.set(e,n),t.render(this.scene,this.cam)}};var ox=`
  precision highp float; varying vec2 at; uniform vec2 size; uniform float t, up; ${tn}
  void main() {
    float wide = size.x / size.y; vec2 p = (at - .5) * vec2(wide, 1.); float R = 1.9; vec2 C = vec2(0., -.20 - R), q = p - C; float d = length(q) - R, a = atan(q.x, q.y), out1 = smoothstep(-.0015, .0015, d), o = max(d, 0.), show = smoothstep(0., .22, up);
    float n = fbm(vec2(a * 3.2 + t * .02, o * 3. - t * .03)), side = exp(-a * a * 7.) , low = exp(-a * a * 70.); vec3 c = vec3(.003, .006, .030);
    // the air above the horizon: blue, and warm where the light comes up
    vec3 air = vec3(.02, .15, 1.) * exp(-o * 5.2) * .85 + vec3(.20, .50, 1.) * exp(-o * 24.) * .8 + vec3(.55, .80, 1.) * exp(-o * 110.) * .7; vec3 sun = mix(vec3(1., .22, .015), vec3(1., .345, .035), side) * exp(-o * 7.5) * .98 + mix(vec3(1., .33, .04), vec3(1., .62, .22), side) * exp(-o * 26.) * .9; float k = up * side * exp(-o * 2.2), l = 1. - k; c += (air * (.35 + .65 * side) * (.72 + .5 * n) * l * l * l * mix(1., .55, up) + sun * (.85 + .35 * n) * k) * out1;   // gold takes the place of the blue: halfway between the two is grey
    // the first light itself
    vec2 s = p - vec2(0., -.20 + .010 * up); float r = length(s * vec2(1., 1.25)); float core = up * (.0075 / (r * r + .0042)) * mix(.30, 1., out1); c += mix(vec3(1., .38, .06), vec3(1., .95, .86), clamp(core * .8, 0., 1.)) * min(core, 1.3); c += vec3(1., .66, .30) * exp(-abs(s.y) * 95.) * exp(-abs(s.x) * 2.1) * up * .75;
    // the dark side of the world, with a little light on its edge
    c += (vec3(.02, .12, .8) * exp(d * 26.) * .45 * (1. - .8 * side * up) + mix(vec3(1., .32, .04), vec3(1., .50, .12), side) * exp(d * 34.) * side * up * .85) * (1. - out1); float ring = up * 1.6; c += vec3(.45, .70, 1.) * smoothstep(.05, .0, abs(length(s) - ring)) * (1. - up) * out1 * .8;
    c += (h21(gl_FragCoord.xy + fract(t) * 47.) - .5) / 160.; 
    // very bright light keeps its colour, instead of turning lemon yellow and white
    float m = max(c.r, max(c.g, c.b)) + 1e-4; c.b *= mix(1., .50, smoothstep(.45, .95, c.r / m)); c *= (1. - exp(-m * 1.1)) / m; c = mix(c, vec3(1., .90, .74), smoothstep(1.5, 4., m) * .8); gl_FragColor = vec4(c, 1.) * show; }`,Lf=["attribute vec2 k; uniform float t, px, up; varying float vA, vB; void main() { float life = fract(t * (.07 + k.x * .10) + position.y), x = position.x * (.10 + 1.05 * life) + sin(t * (.6 + k.y) + k.x * 20.) * .03; gl_Position = vec4(x, -.42 + life * 1.5, 0., 1.); vA = smoothstep(0., .15, life) * smoothstep(1., .5, life) * up * (.45 + .55 * sin(t * (2. + k.y * 4.) + k.x * 30.)); vB = k.y; gl_PointSize = px * (1. + 3.2 * k.x * k.x); }","precision mediump float; varying float vA, vB; void main() { float r = length(gl_PointCoord - .5) * 2.; vec3 c = mix(vec3(1., .74, .36), vec3(.62, .82, 1.), step(.72, vB)); gl_FragColor = vec4(c * smoothstep(1., .0, r) * max(vA, 0.), 0.); }"],cl=class{constructor(t=.7){this.sharp=t,this.rate=32,this.age=0,this.cam=new Ke,this.U={size:{value:new Ft(2,1)},t:{value:0},up:{value:0},px:{value:4}},this.scene=En(new Bt({vertexShader:Fn,fragmentShader:ox,uniforms:this.U,depthTest:!1,...Ve}));let e=240,n=new Float32Array(e*3),i=new Float32Array(e*2),r=11,a=()=>(r=r*16807%2147483647,r/2147483647);for(let c=0;c<e;c++)n.set([a()*2-1,a(),a()],c*3),i.set([a(),a()],c*2);let o=new te;o.setAttribute("position",new Wt(n,3)),o.setAttribute("k",new Wt(i,2));let l=new oi(o,new Bt({vertexShader:Lf[0],fragmentShader:Lf[1],uniforms:this.U,depthTest:!1,...Ve}));l.frustumCulled=!1,this.scene.add(l)}scale(){return this.sharp}tick(t){this.age+=t;let e=this.U;return e.t.value=at.calm?3:this.age,e.up.value=at.calm?1:1-(1-se(this.age/2.4))**1.6,!0}draw(t,e,n){this.U.size.value.set(e,n),this.U.px.value=Math.max(2.5,n/190),t.render(this.scene,this.cam)}};var lx=new L(0,1,0),qe=(s,t,e)=>new L(s,t,e),cx="attribute float edge; varying vec3 vN, vV; varying float vE; void main() { vE = edge; vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }",hx={glass:"vec3 R = reflect(-V, N); float f = pow(1. - abs(dot(N, V)), 2.4), b = pow(.5 + .5 * sin(R.y * 5.2 + R.x * 1.4 + .5), 9.) * .85 + pow(.5 + .5 * sin(R.x * 6.4 - R.y * 2.2 - 1.1), 16.) * .7, s = pow(max(dot(R, normalize(vec3(-.42, .72, .55))), 0.), 40.); vec3 blue = vec3(.002, .006, .036) + vec3(.02, .17, 1.) * (f * .85 + b * .42) + vec3(.55, .75, 1.) * s * .35, gold = vec3(.030, .011, .002) + vec3(1., .50, .08) * (f * .80 + b * .62) + vec3(1., .88, .60) * s * .85; c = mix(blue, gold, on);",soft:"vec3 R = reflect(-V, N); float f = pow(1. - abs(dot(N, V)), 1.8), b = pow(.5 + .5 * sin(R.y * 5.2 + R.x * 1.4 + .5), 7.), s = pow(max(dot(R, normalize(vec3(-.42, .72, .55))), 0.), 30.); vec3 blue = vec3(.010, .060, .46) * (.45 + .55 * clamp(N.y * .5 + .5, 0., 1.)) + vec3(.03, .22, 1.) * (f * .75 + b * .45) + vec3(.55, .75, 1.) * s * .5, gold = vec3(.16, .055, .008) + vec3(1., .50, .08) * (f * .70 + b * .62) + vec3(1., .88, .60) * s * .85; c = mix(blue, gold, on);",light:"c = mix(vec3(.10, .34, 1.) * .74, vec3(1., .80, .46) * 1.06, on);",pane:"float g = exp(-vE * 9.) * .85 + exp(-vE * 2.6) * .34; a = .93; c = mix(vec3(.002, .010, .070) + vec3(.02, .17, .98) * g * .62, vec3(.036, .013, .003) + vec3(1., .47, .08) * g * .95, on);"},Os=(s,t)=>new Bt({vertexShader:cx,fragmentShader:`precision highp float; varying vec3 vN, vV; varying float vE; uniform float on; void main() { vec3 N = normalize(vN), V = normalize(vV), c; float a = 1.; if (!gl_FrontFacing) N = -N; ${hx[s]} gl_FragColor = vec4(c, a); }`,uniforms:{on:t},side:je,...Ve,depthWrite:!0}),Uf=(s,t,e=.0055)=>{let n=t.clone().sub(s),i=new Ge(e,e,n.length(),8,1);return i.applyQuaternion(new Je().setFromUnitVectors(lx,n.clone().normalize())),i.translate((s.x+t.x)/2,(s.y+t.y)/2,(s.z+t.z)/2),i},Nf=(s,t)=>{let e=new te,n=[],i=[];for(let r of t){let a=qe(0,0,0);for(let o of r)a.add(s[o]);a.multiplyScalar(1/r.length),r.forEach((o,l)=>{n.push(...a.toArray(),...s[o].toArray(),...s[r[(l+1)%r.length]].toArray()),i.push(1,0,0)})}return e.setAttribute("position",new de(n,3)),e.setAttribute("edge",new de(i,1)),e.computeVertexNormals(),e},Cr={house(s){let t=new ve,e=.155,n=.135,i=.13,r=.285,a=.034,o=Os("light",s),l=(r-n)/e,c=[qe(-e,0,i),qe(e,0,i),qe(e,n,i),qe(0,r-.012,i),qe(-e,n,i),qe(-e,0,-i),qe(e,0,-i),qe(e,n,-i),qe(0,r-.012,-i),qe(-e,n,-i)],u=n-a*l+.004,d=[qe(-e-a,u,i+a),qe(0,r,i+a),qe(e+a,u,i+a),qe(-e-a,u,-i-a),qe(0,r,-i-a),qe(e+a,u,-i-a)];t.add(new Ht(Nf(c,[[0,1,2,3,4],[6,5,9,8,7],[1,6,7,2],[5,0,4,9]]),Os("pane",s)),new Ht(Nf(d,[[0,1,4,3],[1,2,5,4]]),Os("pane",s)));for(let[f,p]of[[0,1],[1,6],[5,0],[1,2],[0,4],[6,7]])t.add(new Ht(Uf(c[f],c[p],.0026),o));for(let[f,p]of[[0,1],[1,2],[1,4],[0,3],[2,5],[3,4],[4,5]])t.add(new Ht(Uf(d[f],d[p],.0036),o));let h=(f,p,v,m,g)=>{let _=new Ht(new Ne(v,m),o);g?(_.rotation.y=Math.PI/2,_.position.set(e+.003,p,f)):_.position.set(f,p,i+.003),t.add(_)};h(-.056,.046,.052,.092);for(let f of[.046,.08])for(let p of[.06,.092])h(f,p,.028,.026);for(let f of[-.017,.017])for(let p of[.06,.092])h(f,p,.028,.026,!0);return t.position.y=-.13,t},weight(s){let t=new ve,e=Os("glass",s),n=(i,r,a,o=.01)=>{let l=new ar([[0,-r/2],[i-o,-r/2],[i,-r/2+o],[i,r/2-o],[i-o,r/2],[0,r/2]].map(([c,u])=>new Ft(c,u)),40);l.rotateZ(Math.PI/2),l.translate(a,0,0),t.add(new Ht(l,e))};n(.014,.26,0,.003);for(let i of[-1,1])n(.072,.036,i*.082),n(.056,.03,i*.117);return t},moon(s){let e=[],n=[],o=Math.PI*2-.62;for(let h=0;h<=72;h++){let f=h/72,p=.62+(o-.62)*f,v=.056*Math.pow(Math.sin(Math.PI*f),.72)+6e-4,m=.118-v*.55;for(let g=0;g<=18;g++){let _=g/18*Math.PI*2;if(e.push(Math.cos(p)*(m+Math.cos(_)*v),Math.sin(p)*(m+Math.cos(_)*v),Math.sin(_)*v*.72),h<72&&g<18){let w=h*19+g;n.push(w,w+18+1,w+1,w+1,w+18+1,w+18+2)}}}let l=new te;l.setAttribute("position",new de(e,3)),l.setIndex(n),l.computeVertexNormals();let c=new ve,u=new Ht(l,Os("soft",s));u.rotation.z=-.42,c.add(u);let d=Os("light",s);for(let[h,f,p]of[[.135,.085,.017],[.185,-.005,.011],[.112,-.052,.009]]){let v=new Ht(new or(p,0),d);v.scale.y=1.5,v.position.set(h,f,.02),c.add(v)}return c}},Df=(s,t)=>e=>{let n=document.createElement("canvas"),i=n.width=512,r=n.height=288,a=n.getContext("2d"),o=30,l=26,c=i-30,u=t?206:226,d=78;a.beginPath(),a.moveTo(o+d,l),a.arcTo(c,l,c,u,d),a.arcTo(c,u,o,u,d),t&&(a.lineTo(c-92,u),a.lineTo(c-60,u+58),a.lineTo(c-150,u)),a.arcTo(o,u,o,l,d),a.arcTo(o,l,c,l,d),a.closePath(),a.fillStyle="rgb(0, 90, 0)",a.fill(),a.lineJoin="round",a.lineWidth=9,a.strokeStyle="rgb(255, 90, 0)",a.stroke(),a.fillStyle="rgb(255, 90, 255)",a.textAlign="center",a.textBaseline="middle",a.font=`${t?136:142}px ${t?'"Instrument Serif", Georgia, serif':'"Geist", Arial, sans-serif'}`,a.fillText(s,i/2,(l+u)/2+6);let h=new nr(n);h.anisotropy=4;let f=new Ht(new Ne(.4,.225),new Bt({vertexShader:"varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"precision highp float; varying vec2 u; uniform sampler2D map; uniform float on; void main() { vec4 p = texture2D(map, u); vec3 line = mix(vec3(.10, .34, 1.) * .85, vec3(1., .76, .40) * 1.06, on), say = mix(vec3(.30, .52, 1.) * .85, vec3(1., .90, .70) * 1.05, on), pane = mix(vec3(.01, .06, .42), vec3(.34, .13, .02), on); vec3 c = pane * p.g * 1.9; c = mix(c, line, p.r); c = mix(c, say, p.b); gl_FragColor = vec4(c * step(.01, p.a), max(p.r, p.g * 1.7) * p.a); }",uniforms:{on:e,map:{value:h}},...Ve,side:je}));return new ve().add(f)};Cr.hola=Df("¡Hola!",!0);Cr.far=Df("10K",!1);var ux=s=>{let t=new Ht(new Ne(1,1),new Bt({vertexShader:"varying vec2 u; void main() { u = uv * 2. - 1.; vec4 p = modelViewMatrix * vec4(0., 0., 0., 1.); p.xy += position.xy * .60; gl_Position = projectionMatrix * p; }",fragmentShader:"precision highp float; varying vec2 u; uniform float on; void main() { float g = pow(max(0., 1. - length(u)), 2.2); vec3 c = mix(vec3(.02, .13, .9) * .30, vec3(1., .46, .10) * .62, on) * g; gl_FragColor = vec4(c, 0.); }",uniforms:{on:s},...Ve,depthTest:!1}));return t.renderOrder=-1,t},fx={house:[0,.21,-.42,.16],moon:[.29,.1,-.1,.16],hola:[-.37,-.02,0,.05],far:[.03,.2,0,.06]},hl=class{constructor(t,e){this.kind=t,this.P=e,this.on={value:0},this.group=new ve,this.list=t==="weights"?[Cr.weight(this.on),Cr.weight(this.on)]:[new ve().add(ux(this.on),Cr[t](this.on))];for(let n of this.list)this.group.add(n);this.up=0,this.a=qe(0,0,0),this.b=qe(0,0,0)}place(t,e){let{P:n,group:i,list:r}=this,a=n.group.children[0].position;if(this.on.value=t,i.position.copy(n.group.position),i.rotation.y=n.group.rotation.y,this.kind==="weights")r.forEach((o,l)=>{let c=n.rig[l].T,u=l?-1:1,d=this.a.copy(c.foreArm.p),h=this.b.copy(c.hand.p),f=h.clone().sub(d).normalize();h.addScaledVector(f,.085),o.position.set(h.x*u+a.x,h.y+a.y,h.z+a.z),o.rotation.y=u*.22});else{let o=r[0],[l,c,u,d]=fx[this.kind],h=n.shape.J.headTop[1]+a.y;o.position.set(l,h+c+.02*t+(at.calm?0:Math.sin(e*1.3)*.01),0),o.children[1].rotation.y=u+(at.calm?0:Math.sin(e*.8)*d)-i.rotation.y,o.children[1].scale.setScalar(.92+.12*t)}}};var Ff=(s,t)=>/[LR]$/.test(t)&&s[t.slice(0,-1)]||[0,0,0],Of=(s,t,e)=>{let n={};for(let i of new Set([...Object.keys(s),...Object.keys(t)])){let r=s[i]||Ff(s,i),a=t[i]||Ff(t,i);n[i]=[Jt(r[0],a[0],e),Jt(r[1],a[1],e),Jt(r[2],a[2],e)]}return n},Di={hips:[0,0,0],thigh:[2,4,3],shin:[-4,0,0],foot:[2,0,-3],spine1:[1,0,0],chest:[-1,0,0],neck:[0,0,0],head:[0,0,0],hand:[0,0,0],fingers:[20,0,0]},Bf={run:{...Jo.run,time:.54},side:{time:2.3,a:{...Di,upperArmL:[146,0,-6],foreArmL:[22,0,0],clavicleL:[0,0,18],upperArmR:[2,0,-3],foreArmR:[14,0,0]},b:{...Di,hips:[0,0,-2],spine1:[0,0,-6],spine2:[0,0,-7],chest:[-2,0,-6],neck:[0,0,-4],head:[0,0,-3],upperArmL:[168,0,-14],foreArmL:[26,0,0],clavicleL:[0,0,24],upperArmR:[2,0,-5],foreArmR:[14,0,0]}},cheer:{time:.72,a:{...Di,upperArm:[132,0,-38],foreArm:[30,0,0],clavicle:[0,0,18],thigh:[10,4,4],shin:[-18,0,0],foot:[8,0,-3]},b:{...Di,upperArm:[158,0,-28],foreArm:[10,0,0],clavicle:[0,0,24],chest:[4,0,0],head:[8,0,0]}},strong:{time:1.35,a:{...Di,upperArm:[2,0,-2],foreArm:[18,0,0],fingers:[92,0,0]},b:{...Di,upperArm:[20,0,-2],foreArm:[132,0,0],fingers:[98,0,0],chest:[3,0,0],head:[3,0,0]}},hello:{time:.42,a:{...Di,upperArmL:[4,0,-4],foreArmL:[16,0,0],upperArmR:[16,74,30],foreArmR:[112,0,0],handR:[0,0,0],clavicleR:[0,0,3],fingers:[8,0,0],head:[0,0,5],spine1:[1,0,-2]},b:{...Di,upperArmL:[4,0,-4],foreArmL:[16,0,0],upperArmR:[16,74,34],foreArmR:[146,0,0],handR:[0,0,0],clavicleR:[0,0,3],fingers:[8,0,0],head:[0,0,5],spine1:[1,0,-2]}}},kf=Object.fromEntries(Object.entries(Ps).map(([s,t])=>{let e=s.slice(-1);return[e==="L"?s.slice(0,-1)+"R":e==="R"?s.slice(0,-1)+"L":s,/[LR]$/.test(s)||!/hips|spine|chest|neck|head/.test(s)?t:[t[0],-t[1],-t[2]]]})),zf=[{shape:{sex:1,height:1.72,weight:60,fat:.22},at:.34,face:1.18,move:"run",thing:"far"},{shape:{sex:0,height:1.76,weight:104,fat:.33},at:.14,rest:kf,move:"cheer",thing:"house"},{shape:{sex:1,height:1.61,weight:80,fat:.35},at:-.12,face:-.52,move:"strong",thing:"weights"},{shape:{sex:0,height:1.95,weight:84,fat:.13},at:.26,move:"hello",thing:"hola"},{shape:{sex:.6,height:1.66,weight:62,fat:.23},at:-.24,face:-.06,rest:kf,move:"side",thing:"moon"}],dx=s=>{let t={value:-.2};for(let{material:e}of s.meshes)e.fragmentShader=e.fragmentShader.replace("uniform float pads,","uniform float gold, pads,").replace("float alpha = 1.;","float up = smoothstep(gold, gold - .16, vY); c = mix(c, vec3(c.b * 1.12 + c.g * .25, c.b * .50 + c.g * .42, c.b * .10 + c.r * .3), up) + vec3(1., .74, .36) * exp(-pow((vY - gold + .06) / .05, 2.)) * (.10 + rim * .9) * step(vY, 1.2); float alpha = 1.;"),e.uniforms.gold=t,e.needsUpdate=!0;return t},Hf=.97,Vf=-.2,px=2.31,Gf=4.4,mx="precision highp float; varying vec2 p; uniform float on; void main() { float r = length(p), w = fwidth(r); vec3 c = mix(vec3(.02, .16, 1.), vec3(1., .50, .14), on) * (smoothstep(1., .1, r) * .34 + smoothstep(w * 1.6, 0., abs(r - .78)) * (.34 + .5 * on)); float s = smoothstep(.62, .05, length(p * vec2(.9, 1.1))); c *= 1. - s * .75; gl_FragColor = vec4(c, max(s * .55, max(c.b, c.r) * .4)); }",ul=class s{constructor(t){this.scene=new Ue,this.cam=new _e(13,2,.5,60),this.aim=this.look=0,this.turn=0,this.clock=Gf,this.rate=30,this.disc=new Ne(2,2).rotateX(-Math.PI/2),this.all=[],this.F=t}static async make(t){let e=new s(t);for(let n of zf.keys())e.add(n),await new Promise(i=>requestAnimationFrame(()=>setTimeout(i,0)));return e}add(t){let e=zf[t];{let n=new Ci(this.F),i=(t-2)*Hf;n.U.fade.value=-1,n.U.dawn.value=1,n.U.strong.value=n.U.second.value=0,n.become(e.shape),n.U.turn.value=1;let r=dx(n);n.group.position.x=i,this.scene.add(n.group);let a=new Ht(this.disc,new Bt({vertexShader:"varying vec2 p; void main() { p = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:mx,uniforms:{on:{value:0}},...Ve}));a.scale.set(.47,1,.47),a.position.x=i,a.renderOrder=-2,this.scene.add(a);let o=e.rest||Ps,l={...e,P:n,f:a,gold:r,rest:o,pose:o,from:o,blend:1,m:null,clock:0,on:0,seed:t*1.7};n.stand(o,{}),e.thing&&(l.things=new hl(e.thing,n),this.scene.add(l.things.group)),this.all.push(l)}}start(t,e){this.el=t,this.wake=e}go(t,e=!1){if(t===this.turn&&!e)return;let n=this.all[this.turn];n&&t!==this.turn&&this.act(n,null),this.turn=t,this.clock=e?-3:0;let i=this.all[t];this.act(i,Bf[i.move]),this.says&&this.says(t),this.wake&&this.wake()}first(t,e){let n=this.all[t];this.turn=t,this.clock=this.time=0,this.hold=e,this.act(n,Bf[n.move]),n.blend=n.on=1,n.gold.value=1.25,this.says&&this.says(t),this.wake&&this.wake()}act(t,e){t.from=t.pose,t.blend=0,t.m=e,t.clock=0}tick(t){this.hold>0&&(this.hold-=t,t=0);let e=this.time=(this.time||0)+t;!at.calm&&!this.stay&&(this.clock+=t)>Gf&&this.go((this.turn+1)%this.all.length),this.look=Kt(this.look,this.aim,t,3);for(let n of this.all){let i=this.all[this.turn]===n?1:0,r=n.P.U;n.on=at.calm?i:Kt(n.on,i,t,3.4),n.f.material.uniforms.on.value=n.on,r.breath.value=at.calm?0:.5+.5*Math.sin(e*1.5+n.seed);let a=n.gold,o=i?1.25:-.2;a.value=at.calm?o:i?Math.min(o,a.value+t*1.25):Math.max(o,a.value-t*1.7);let l=n.rest;if(n.m){n.clock+=t;let c=n.clock/n.m.time,u=Math.floor(c),d=at.calm?.6:se(u%2?1-(c-u):c-u);l=Of(n.m.a,n.m.b,d)}n.blend=Math.min(1,n.blend+t/(at.calm?.1:.7)),n.blend<1&&(l=Of(n.from,l,se(n.blend))),n.pose=l,n.P.stand(l,{free:n.m&&n.m.free?1:0}),n.P.group.rotation.y=Jt(n.at,n.face??n.at,se(n.on))+this.look*.34+(at.calm?0:Math.sin(e*.4+n.seed)*.05),n.things&&n.things.place(jt(n.on*1.6-.5),e+n.seed)}return this.rate=this.all[this.turn]?.m||Math.abs(this.look-this.aim)>.01?0:30,!at.calm||this.all.some(n=>n.blend<1)}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=Math.max(px-Vf,Hf*5/r),l=o/2/a,c=Vf+o/2,u=o*r*.1757;Math.abs(u-(this.apart||0))>.002&&(this.apart=u,this.all.forEach((d,h)=>{d.P.group.position.x=d.f.position.x=(h-2)*u})),i.aspect=r,i.position.set(this.look*.5,c+l*.055,l),i.lookAt(0,c,0),i.updateProjectionMatrix(),t.render(this.scene,i)}};var Pr=25,Fi=4,$e=Pr*Fi,fl=1.56,dl=fl/Fi,Bs=.142,gx=5.2*Math.PI/180,Xf=.012,vx=.016,Wf=.8;function xx(s,t,e){let n=(c,u,d)=>[[-c,d,-u],[c,d,-u],[c,d,u],[-c,d,u]],r=[n(s/2-.007,t/2,0),n(s/2,t/2,.007),n(s/2,t/2,e-vx),n(s/2-Xf,t/2-.002,e)],a=[],o=(c,u,d,h)=>a.push(...c,...u,...d,...c,...d,...h);for(let c=0;c<3;c++)for(let u=0;u<4;u++){let d=(u+1)%4;o(r[c][u],r[c+1][u],r[c+1][d],r[c][d])}o(r[3][0],r[3][3],r[3][2],r[3][1]),o(r[0][0],r[0][1],r[0][2],r[0][3]);let l=new te;return l.setAttribute("position",new Wt(new Float32Array(a),3)),l.computeVertexNormals(),l}function _x(s,t,e){let n=[[-s/2,0,-t/2],[s/2,0,-t/2],[s/2,0,t/2],[-s/2,0,t/2]],i=s/2-Xf,r=t/2-.002,a=[[-i,e,-r],[i,e,-r],[i,e,r],[-i,e,r]],o=[];for(let c=0;c<4;c++){let u=(c+1)%4;o.push(...n[c],...n[u],...a[c],...a[u],...n[c],...a[c])}let l=new te;return l.setAttribute("position",new Wt(new Float32Array(o),3)),l}var qf="attribute vec4 spot; attribute vec4 state; mat3 turnY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }",Yf=`${qf} varying vec3 vN, vP, vL; varying vec4 vS; varying float vI, vK, vB, vA; uniform float flip;
  void main() { vK = floor(spot.y / ${Bs} + .5); mat3 R = turnY(spot.w + state.z); vec3 p = R * position + spot.xyz; p.y += state.y; vec4 w = modelMatrix * vec4(p, 1.); w.y *= flip; vP = w.xyz; vN = mat3(modelMatrix) * (R * normal); vN.y *= flip; vL = position + vec3(0., 0., dot(spot.xz, vec2(sin(spot.w), cos(spot.w)))); vB = position.z; vA = position.x; vS = state; vI = spot.y * 37. + spot.x * 11. + spot.z * 5.; gl_Position = projectionMatrix * viewMatrix * w; }`,yx=Yf.replace("p.y += state.y;","").replace("spot.w + state.z","spot.w").replace("R * position + spot.xyz",`R * (position * vec3(1., ${Wf}, 1.) + vec3(0., ${(Bs*(1-Wf)/2).toFixed(4)}, 0.)) + spot.xyz`),Mx=`
  precision highp float; varying vec3 vN, vP, vL; varying vec4 vS; varying float vI, vK, vB, vA; uniform float ground, t, tall, full;
  float h(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
  float strip(float x, float c, float w, float s) { return smoothstep(w + s, max(0., w - s * .4), abs(x - c)); }
  void main() {
    if (vS.x < .004) discard; vec3 V = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, V) < 0.) n = -n;
    float q = h(vK * 1.7 + 4.), q2 = h(vK * 3.1 + 9.); vec3 base = q < .30 ? vec3(.97, .89, .60) : q < .56 ? vec3(.94, .77, .42) : q < .77 ? vec3(.87, .62, .27) : q < .89 ? vec3(.72, .33, .12) : vec3(.93, .95, .84); base *= mix(.94, 1.06, q2);
    vec3 r = reflect(-V, n); r.xz += (vec2(h(vK), h(vK + 3.)) - .5) * .10 + vL.xz * vec2(.22, .16); r = normalize(r); float a = atan(r.x, r.z) * 57.29578, up = r.y + vL.y * 1.4, rise = smoothstep(-.75, .30, up);
    // the room around the gold: a cream lamp, a dark warm wall, a gold wall and blue light from the sides. Every layer is turned a little, so every layer catches something else.
    vec3 env = vec3(1.05, .96, .76) * strip(a, -38., 13., 26.) * rise * 1.12 + vec3(1., .56, .22) * strip(a, 14., 9., 24.) * .56 + vec3(1., .74, .34) * strip(a, 58., 12., 24.) * rise * 1.05 + vec3(1.05, 1., .86) * strip(a, 176., 14., 26.) * .9 + vec3(1., .80, .42) * strip(a, -96., 8., 22.) * .55 + vec3(1., .42, .08) * smoothstep(.10, -.80, up) * .30 + vec3(1., .97, .90) * strip(up, .70, .06, .20) * .55;
    float blue = (strip(a, 112., 15., 26.) + strip(a, -142., 12., 24.)) * rise;
    float d = clamp(dot(n, normalize(vec3(-.35, .75, .8))) * .6 + .4, 0., 1.), f = pow(1. - clamp(dot(n, V), 0., 1.), 4.);
    float warmth = pow(clamp(dot(n, normalize(vec3(-.52, .30, .80))), 0., 1.), 1.3), cool = pow(clamp(dot(n, normalize(vec3(.93, .10, .35))), 0., 1.), 1.5), along = mix(.58, 1.18, smoothstep(-.80, .80, vA * (h(vK + 7.) > .5 ? 1. : -1.)));
    float pale = dot(base, vec3(.33));
    vec3 c = base * (vec3(1.04, .97, .80) * warmth * .94 + vec3(1., .95, .82) * max(n.y, 0.) * .40 + vec3(.120, .100, .070)) * along + base * env * mix(.72, .50, pale) + env * f * .30; float ice = clamp(cool * (.62 + .50 * along) * mix(.12, 1.25, smoothstep(.48, .86, pale)) + blue * .20, 0., 1.); ice = smoothstep(.24, .74, ice); c += base * cool * (1. - ice) * .46 * along; c = mix(c, vec3(.36, .60, 1.04) * (.44 + .56 * along), ice * .94); c *= 1. - .15 * smoothstep(.007, .002, ${(dl/2).toFixed(4)} - abs(vB));
    // darker where the bars touch, and a thin bright edge on top
    float touch = smoothstep(-.002, .026, vL.y); c *= mix(.16, 1., touch); c += mix(vec3(1., .92, .76), vec3(.72, .86, 1.), cool) * smoothstep(.012, .003, abs(vL.y - .127)) * (.10 + .20 * warmth + .16 * cool); c *= mix(.60, 1., smoothstep(0., .30, vP.y / tall * 1.6 + .10)); c = mix(c, 1. - exp(-c * 1.65), .70);
    c += c * vS.w * .95 + vec3(1., .66, .28) * vS.w * .26; c += c * full * .85 * exp(-pow((fract(vP.y / tall * .42 - t * .055) - .5) / .055, 2.)); c.b += max(0., min(c.g, 1.) - .74) * .95; /* bright spots run softly to cream instead of lemon */ float al = clamp(vS.x, 0., 1.); if (ground > 0.) al *= ground * smoothstep(-1.1, 0., vP.y); gl_FragColor = vec4(min(c, 1.) * al, al);
  }`,bx=`${qf} attribute float nr; uniform float tall, count, part, t, show; varying vec4 vC; void main() { vec3 p = turnY(spot.w) * position + spot.xyz; vec4 w = modelMatrix * vec4(p, 1.); float to = 1. - clamp(state.x, 0., 1.), y = spot.y / tall, next = step(abs(nr - count), .5); float up = .50 + .24 * sin(nr * .9 - t * 1.6); vC = vec4(vec3(1., .66, .22) * (.75 + .25 * sin(t * 3.)) * next * to * show, 0.); gl_Position = projectionMatrix * viewMatrix * w; gl_Position.z -= .0006 * gl_Position.w; }`,wx=`
  precision highp float; varying vec3 vN, vP, vL; varying vec4 vS; varying float vI, vK; uniform float ground, t, tall, show, count;
  float strip(float x, float c, float w, float s) { return smoothstep(w + s, max(0., w - s * .4), abs(x - c)); }
  void main() {
    float here = (1. - clamp(vS.x, 0., 1.)) * show; if (here < .02) discard; vec3 V = normalize(cameraPosition - vP), n = normalize(vN); if (dot(n, V) < 0.) n = -n;
    vec3 r = reflect(-V, n); r.xz += vL.xz * vec2(.30, .55); r = normalize(r); float a = atan(r.x, r.z) * 57.29578, up = r.y + vL.y * 1.4, y = vP.y / tall, f = pow(1. - clamp(dot(n, V), 0., 1.), 3.);
    vec3 c = vec3(.003, .010, .055) + vec3(.03, .20, 1.) * (strip(a, -38., 10., 30.) + strip(a, 112., 12., 34.) * .8) * .26 + vec3(.30, .58, 1.) * (strip(a, 58., 7., 14.) + strip(a, -80., 6., 14.) + strip(a, 160., 7., 16.)) * .95 + vec3(.05, .24, 1.) * f * .5;
    float w = fwidth(vL.y), top = step(.5, n.y); c = c * mix(.7, .16, top) + vec3(.50, .79, 1.) * (smoothstep(w * 1.7 + .007, w * .5, abs(vL.y - .126)) * 1.75 * (1. - top) + .03 * top) * (.80 + .20 * sin(vP.y * 5. - t * 1.5)); c *= mix(1.1, .84, y);
    float al = here * mix(.90, .70, y) * mix(1., .62, top); gl_FragColor = vec4(min(c, 1.) * al, al);
  }`,Sx="precision highp float; varying vec2 p; uniform float hit, warm; void main() { float r = length(p); vec3 c = mix(vec3(.05, .27, 1.), vec3(.34, .40, .95), warm * smoothstep(.55, .0, r) * .4) * (smoothstep(1., .86, r) * .30 + pow(smoothstep(1.02, .24, r), 1.15) * 1.05 + smoothstep(.030, .0, abs(r - .955)) * .10); c = mix(c, vec3(1., .58, .19) * (smoothstep(1., .90, r) * .16 + pow(smoothstep(1.02, .24, r), 1.7) * .95 + smoothstep(.030, .0, abs(r - .955)) * .30), smoothstep(.985, 1., warm)); c += vec3(1., .62, .22) * hit * smoothstep(.75, .1, r) * .5; float s = smoothstep(.52, .18, r); c *= 1. - s * .58; gl_FragColor = vec4(c, clamp(max(c.b, c.r) * .85 + s * .4, 0., 1.)); }",pl=class s{constructor({close:t=!1}={}){this.close=t,this.scene=new Ue,this.cam=new _e(20,1,.5,60),this.group=new ve,this.scene.add(this.group),this.turn=new Sn({at:.5,speed:.1,tilt:.2,low:.02,high:.75}),this.tall=Pr*Bs;let e=new Float32Array($e*4),n=new Float32Array($e);this.st=new Float32Array($e*4),this.at=new Float32Array($e),this.when=new Float32Array($e),this.v=new Float32Array($e);for(let p=0;p<$e;p++){let v=Math.floor(p/Fi),m=p%Fi,g=v*gx+(v%2?Math.PI/2:0),_=(m-(Fi-1)/2)*dl;e.set([Math.sin(g)*_,v*Bs,Math.cos(g)*_,g],p*4),n[p]=p}this.bar=xx(fl*.995,dl,Bs*.985);let i=(p,v)=>{let m=new v;return m.instanceCount=$e,m.setAttribute("position",p.getAttribute("position")),p.getAttribute("normal")&&m.setAttribute("normal",p.getAttribute("normal")),m.setAttribute("spot",this.aSpot||(this.aSpot=new Zn(e,4))),m.setAttribute("state",this.aState||(this.aState=new Zn(this.st,4).setUsage(Ri))),m.setAttribute("nr",new Zn(n,1)),m},r=this.G=i(this.bar,wi),a=i(_x(fl*.995,dl,Bs*.985),wi);this.W=a;let o=this.U={t:{value:0},tall:{value:this.tall},count:{value:0},part:{value:0},show:{value:1},full:{value:0}},l={transparent:!0,premultipliedAlpha:!0,blending:rn,blendSrc:Qe,blendDst:an},c=(p,v)=>{let m=new Ht(r,new Bt({vertexShader:Yf,fragmentShader:Mx,uniforms:{...o,flip:{value:p},ground:{value:v}},side:p>0?He:Ae,...l}));return m.frustumCulled=!1,m},u=c(-1,.26);u.renderOrder=1,this.group.add(u);let d=c(1,0);d.renderOrder=2,this.group.add(d);let h=new Ht(r,new Bt({vertexShader:yx,fragmentShader:wx,uniforms:{...o,flip:{value:1},ground:{value:0}},...l}));h.frustumCulled=!1,h.renderOrder=3,this.group.add(h);let f=new ai(a,new Bt({vertexShader:bx,fragmentShader:"precision mediump float; varying vec4 vC; void main() { gl_FragColor = vC; }",uniforms:o,...l,depthWrite:!1}));f.frustumCulled=!1,f.renderOrder=4,this.group.add(f),this.floor=new Ht(new Ne(1,1).rotateX(-Math.PI/2),new Bt({vertexShader:"varying vec2 p; void main() { p = position.xz * 2.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Sx,uniforms:{hit:{value:0},warm:{value:0}},...l,depthWrite:!1})),this.floor.scale.setScalar(t?3.12:4.4),this.floor.renderOrder=0,this.scene.add(this.floor),this.want=0,this.now=0,this.clock=0,this.rate=0}start(t,e){this.wake=e,this.turn.start(t,e)}moving(){for(let t=0;t<$e;t++)if(this.v[t]!==(t<this.want?1:0))return!0;return!1}stop(){this.G.dispose(),this.W.dispose()}cheer(){this.wave=0,this.wake&&this.wake()}set(t,e=!1){t=jt(t,0,100);let n=Math.floor(t+1e-6),i=this.want;if(this.want=n,this.U.count.value=n,this.U.part.value=t-n,this.U.show.value=n>=$e?0:1,e||!this.made){this.made=!0;let r=e||at.calm,a=!s.seen;n&&(s.seen=1);for(let o=0;o<$e;o++)this.v[o]=o<n&&r?1:0,this.when[o]=o<n?this.clock+(a?.25+o*.018:.1+o*.005):0}else{let r=Math.min(.12,1.6/Math.max(1,Math.abs(n-i)));for(let a=0;a<$e;a++)n>i&&a>=i&&a<n&&(this.when[a]=this.clock+(a-i)*r),n<i&&a>=n&&a<i&&(this.when[a]=this.clock+(i-1-a)*r)}this.wake&&this.wake()}tick(t,e){this.clock+=t,this.U.t.value=e;let n=this.turn.tick(t,e),i=this.floor.material.uniforms.hit;if(i.value*=Math.exp(-t*4),this.wave!==void 0){let r=this.wave,a=this.wave=r+t*Pr/1.5;for(let o=Math.ceil(r);o<a&&o<Pr;o++)for(let l=0;l<Fi;l++)this.v[o*Fi+l]===1&&(this.st[(o*Fi+l)*4+3]=1.15);r===0&&(i.value=1),a>Pr+8&&(this.wave=void 0),n=!0}for(let r=0;r<$e;r++){let a=r<this.want?1:0,o=this.v[r],l=r*4;if(o!==a&&this.clock>=this.when[r]){let d=o;o=a?Math.min(1,o+t/(at.calm?.2:.62)):Math.max(0,o-t/.5),this.v[r]=o,d<1&&o===1&&(this.st[l+3]=1,i.value=Math.min(1,i.value+.35)),n=!0}let c=a?Go(o):se(o),u=this.st[l+3];this.st[l]=o>0?jt(o*3):0,this.st[l+1]=(1-c)*(a?1.5:1.1),this.st[l+2]=(1-se(o))*(a?1.6:-1.1),this.st[l+3]=u*Math.exp(-t*(this.wave===void 0?1.05:3.2)),u>.01&&(n=!0)}this.aState.needsUpdate=!0;{let r=this.floor.material.uniforms.warm,a=this.want>=$e&&this.v[$e-1]===1,o=this.U.full;r.value=this.want>=$e&&!a?.98:this.want/$e,Math.abs(o.value-(a?1:0))>.003&&(o.value+=((a?1:0)-o.value)*(1-Math.exp(-t*2)),n=!0),a&&!at.calm&&(n=!0)}return this.group.rotation.y=this.turn.angle,!at.calm&&this.want<$e&&(n=!0),this.rate=(this.turn.held,0),n}draw(t,e,n){let i=this.cam,r=e/n,a=Math.tan(i.fov*Math.PI/360),o=this.tall,l=o+(this.close?.8:.92),c=this.close?3.2:2.3,u=this.turn.b,d=o/2-(this.close?.18:.33),h=Math.max(l/2/a,c/2/a/r)*1.02,f=0;if(this.room){this.known!==e&&(this.known=e,this.side=this.room());let p=fl*.7072,v=p/Math.sqrt(h*h-p*p)/a/r/2,m=(1-this.side-.1)/2;v>m&&(h*=v/m),f=Math.max(0,Math.min(v,m)+this.side-.5)}if(f>.002?i.setViewOffset(e,n,f*e,0,e,n):i.clearViewOffset(),i.aspect=r,i.position.set(0,d+Math.sin(u)*h,Math.cos(u)*h),i.lookAt(0,d,0),i.updateProjectionMatrix(),t.render(this.scene,i),this.tags){let p=new L;this.tags(v=>(p.set(0,v*o,0).project(i),(1-p.y)/2))}}};var Ir=class extends pl{constructor(...t){super(...t),this.gleam={value:-1},this.group.traverse(({material:n})=>{n&&n.fragmentShader&&n.fragmentShader.includes("c = mix(c, 1. - exp(-c * 1.65), .70);")&&(n.fragmentShader=n.fragmentShader.replace("c = mix(c, 1. - exp(-c * 1.65), .70);","c = mix(c, 1. - exp(-c * 1.65), .70); { float w = smoothstep(-.02, .22, c.r - c.b), hi = smoothstep(.35, 1., c.g); c = mix(c, c * mix(vec3(1., .965, .86), vec3(1., .91, .72), hi), w); float up_ = (vP.y / tall - gleam) / .055; c += (c * 1.3 + vec3(.30, .17, .04)) * exp(-up_ * up_); }").replace("uniform float ground, t, tall, full;","uniform float ground, t, tall, full, gleam;"),n.uniforms.gleam=this.gleam,n.needsUpdate=!0)});let e=this.floor.material;e.fragmentShader=e.fragmentShader.replace("(smoothstep(1., .86, r) * .30 + pow(smoothstep(1.02, .24, r), 1.15) * 1.05 + smoothstep(.030, .0, abs(r - .955)) * .10)","(smoothstep(.94, .60, r) * .34 + pow(smoothstep(.96, .24, r), 1.15) * 1.10)").replace("(smoothstep(1., .90, r) * .16 + pow(smoothstep(1.02, .24, r), 1.7) * .95 + smoothstep(.030, .0, abs(r - .955)) * .30)","(smoothstep(.94, .55, r) * .55 + pow(smoothstep(.96, .24, r), 1.3) * 1.15)"),e.needsUpdate=!0}};var ml=document.documentElement,Ye=(s,t=document)=>t.querySelector(s),Ki=(s,t=document)=>[...t.querySelectorAll(s)],{Me:Yt,Play:we}=window,Ex=s=>[1,3,5].map(t=>parseInt(s.slice(t,t+2),16)/255),Kn=(s,t)=>we.listen.push(e=>{e===s&&t()}),Tx=1.02,sh=class extends wr{constructor(t){super(t,{crop:1,floor:!1,sway:0,at:.12}),this.V=new L,this.P.U.fade.value=.3,this.aim=0,this.P.U.warm.value.set(.8,.375,.115)}goal(t){let e=!this.G;if(super.goal(t),!e||!this.G)return;for(let{material:i}of[...this.G.meshes,...this.P.flat.children]){i.vertexShader=i.vertexShader.replace("vX = abs(position4.x);","vX = abs(position4.x) + 5. * (ua + li.x);");let r=i.fragmentShader.includes("vec4(0.");i.fragmentShader=i.fragmentShader.replace(/vec4\((..), (..), 0\., 1\.\)/,"vec4($1, $2, smoothstep(.45, .53, vY) * smoothstep(.735, .66, vY), 0.)").replace("void main() {",`varying float vX, vY; varying vec3 vP; void main() { if (vX > .75) { ${r?"if (vP.z < .03) discard; gl_FragColor = vec4(0., 0., 0., 1.); return;":"discard;"} }`),i.needsUpdate=!0}let n=this.O.shader=this.outline.children?this.outline.children[0].material:this.outline.material;n.fragmentShader=n.fragmentShader.replace("float hi = 0.,","float seen = 0., hi = 0.,").replace("vec2 m1 = texture2D(mask, at + d * px * 3.2).rg,","vec3 m0 = texture2D(mask, at + d * px * 3.2).rgb; seen = max(seen, m0.b); vec2 m1 = m0.rg,").replace("lose * mix(.03, .26, near * near)","lose * mix(.40, .62, near)").replace("lose * .10","lose * .84").replace("* power;","* power * min(1., seen) * (1. - min(1., texture2D(mask, at).a));"),n.needsUpdate=!0,this.side(this.way??0,!0)}side(t,e){this.way=t;let n=this.home+Jt(Tx,0,se(t));this.turn.to(n),e&&(this.turn.a=n)}tick(t,e){let n=super.tick(t,e),i=this.turn,r=i.held?0:this.aim+(at.calm?0:Math.sin(e*.4)*.05),a=i.swing||0;return i.swing=Kt(a,r,t,3.2),n||Math.abs(i.swing-a)>4e-4}draw(t,e,n){let i=innerWidth<=560,r=this.cam,a=Math.tan(r.fov*Math.PI/360),o=1.925+(this.now.height-1.82)*.66,l=Math.max(i?1.107:1.181,(i?.86:1.024)*n/e),c=o-l/2,u=l/2/a,d=this.turn.b;if(r.aspect=e/n,r.position.set(0,c+Math.sin(d)*u,Math.cos(d)*u),r.lookAt(0,c,0),r.updateProjectionMatrix(),t.render(this.scene,r),this.G&&this.G.group.visible){let h=this.mask,f=t.getRenderTarget();(h.width!==e||h.height!==n)&&h.setSize(e,n),t.setRenderTarget(h),t.clear(),t.render(this.goalScene,r),t.setRenderTarget(f),this.O.px.value.set(1/e,1/n).multiplyScalar(Math.max(1,e/Math.max(1,this.el.clientWidth))),t.render(this.outline,this.flatCam)}if(this.mark)if(this.G&&this.want&&this.belt&&this.G.U.power.value>.4){let h=this.turn.angle,f=this.G.group.children[0].position,{P:p}=this.G.shape,v=-9,m=0;for(let _ of this.G.F.belt)for(let w of[1,-1]){let M=w*p[_*4],S=M*Math.cos(h)+p[_*4+2]*Math.sin(h);S>v&&(v=S,m=p[_*4+2]*Math.cos(h)-M*Math.sin(h))}let g=this.V.set(v+f.x*Math.cos(h)+f.z*Math.sin(h),this.belt[1]+f.y,m+f.z*Math.cos(h)-f.x*Math.sin(h)).project(r);this.mark((1+g.x)/2,(1-g.y)/2,!0)}else this.mark(0,0,!1)}},Ax=(s,t,e,n,i,r,a=19)=>{let o=t>i?t-i:Math.max(0,i-t-a),l=1-o/r;if(l<=0)return s;let c=Math.sqrt(r*r-o*o)+e,u=Math.abs(s-n);return u>=c?s:s+(s<n?-1:1)*(c-u)*Math.min(1,l*2.4)},rh=class extends wr{constructor(t){super(t,{floor:!0,shine:!1,at:-.3}),this.nr=-1,this.time=0,this.hold=at.calm?0:1,this.list=["squat","row","twist","curl","pushup","lateral"],this.trained(!0),this.become({sex:.1,height:1.78,weight:77,fat:.15}),this.first(this.hold)}first(t){this.hold=t,this.time=0,this.nr=-1,this.next(!0),this.turn.a=this.turn.goal[0]}next(t){let e=df[this.list[this.nr=(this.nr+1)%this.list.length]],n=Ye("[data-ex]"),i=()=>{n&&(n.firstChild.textContent=e.name,n.lastChild.innerHTML=e.first.map(a=>`<i>${ff[a]}</i>`).join(""),n.classList.remove("away"))};this.move(e.move),e.first[0]==="back"&&this.turn.to(2.5),clearTimeout(this.late);let r=()=>{this.muscles(Cs(e.first),Cs(e.also)),i(),this.wake&&this.wake()};t||at.calm?(this.blend=1,r()):(n&&n.classList.add("away"),this.late=setTimeout(r,300)),this.wake&&this.wake()}tick(t,e){return this.hold>0&&(this.hold-=t,t=0),this.time+=t,at.calm&&this.m?this.clock=this.m.time*.97:this.m&&this.reps>=2&&this.next(),super.tick(t,this.time)||this.hold>0}draw(t,e,n){let i=this.cam,r=Math.tan(i.fov*Math.PI/360),a=this.m&&this.m.floor,o=a?-.52:-.17,l=Math.max(2.05,1.06/(e/n)),c=this.look,u=(h,f)=>c.set&&!at.calm?Jt(h,f,.07):f,d=this.turn.b;i.aspect=e/n,c.y=u(c.y,o+l/2),c.d=u(c.d,l/2/r),c.x=u(c.x||0,a?0:-.07),c.set=!0,i.position.set(c.x,c.y+Math.sin(d)*c.d,Math.cos(d)*c.d),i.lookAt(c.x,c.y,0),i.updateProjectionMatrix(),t.render(this.scene,i)}};async function Rx(){at.calm=ml.classList.contains("calm"),at.dawn=.1,at.power=.22,at.lift=0;let s;try{s=new Vo}catch{ml.classList.add("flat");return}let t=s.add(Ye("#sky"),new Rr({dawn:.1,power:.22})),e=[];ml.classList.add("lit");let n=new Map,i=(V,H=1)=>{at.lift=Math.max(at.lift,.3*H);for(let ht of Ki(`[data-key="${V}"]`)){let lt=n.get(ht);lt||(lt=document.createElement("i"),lt.className="spark",lt.setAttribute("aria-hidden","true"),ht.append(lt),n.set(ht,lt));let B={duration:1100+700*H,easing:"cubic-bezier(.25, .5, .4, 1)"},$=Math.min(1,H),ct=Ye("canvas.glow",ht.closest("[data-glow]"));for(let[dt,st,xt]of[[lt,0,$],[ct,1,1-.85*$]])dt&&(dt.getAnimations().forEach(yt=>yt.cancel()),dt.animate([{opacity:st},{opacity:xt,offset:.07},{opacity:st}],B))}},r=(V,H)=>(s.add(V,H),requestAnimationFrame(()=>requestAnimationFrame(()=>V.closest(".pic, .space, .line-up-in, .dawn")?.classList.add("live"))),H),a=[],o=()=>{a=Ki("[data-dawn]").filter(V=>V.offsetParent!==null||V.offsetHeight).map(V=>{let H=V.getBoundingClientRect(),[ht,lt]=(V.dataset.spot||".62 .72").split(" ").map(Number);return{y:H.top+scrollY+H.height/2,dawn:+V.dataset.dawn,power:+(V.dataset.power||.22),x:ht,z:lt}}),l()},l=()=>{if(!a.length)return;at.way=scrollY/innerHeight*.16;let V=scrollY+innerHeight*.5,H=a.findIndex($=>$.y>V);H<0&&(H=a.length);let ht=a[Math.max(0,H-1)],lt=a[Math.min(a.length-1,H)],B=ht===lt?0:se((V-ht.y)/(lt.y-ht.y));at.dawn=Jt(ht.dawn,lt.dawn,B),at.power=Jt(ht.power,lt.power,B),t.to.x=Jt(ht.x,lt.x,B),t.to.y=Jt(ht.z,lt.z,B),d&&h()};addEventListener("scroll",l,{passive:!0}),new ResizeObserver(o).observe(document.body);for(let V of Ki("canvas.glow")){let H=V.parentElement,ht=new Wo(H);H.matches(".hero-show")&&(ht.scale=()=>.7);let lt=s.add(V,ht);e.push(lt),lt.layout(),new ResizeObserver(()=>lt.layout()).observe(H),document.fonts?.ready.then(()=>lt.layout()),matchMedia("(hover: hover)").matches&&(H.addEventListener("pointermove",B=>lt.point(B.clientX,B.clientY),{passive:!0}),H.addEventListener("pointerleave",()=>{lt.want=0}))}let c=Ye(".fog");if(c){let V=s.add(c,new Rr({own:!0,dawn:.27,power:1,spot:[.58,.66],glow:1}));Yt.listen.push(()=>{let H=Yt.page==="goals";V.to.power=H?.16:1,V.to.dawn=H?.15:Yt.page==="money"?.24:.27})}Ye(".stand").dataset.key="me";for(let V of e)V.layout();let u,d,h=()=>{},f=(async()=>{for(;!window.__figure;)await new Promise(V=>setTimeout(V,30));return u=await Zo.load(window.__figure),window.__figure=null,u})(),p={async hero(V){await f;let H="",ht="",lt=!0,B=new sh(u),$=Ye("[data-aimed]"),ct=()=>{if(Yt.page!=="body"){lt=!0;return}let xt=[Yt.sex,Yt.cm,Yt.kg,Yt.goal,Yt.day,lt].join();if(xt===H)return;H=xt,B.become(Yt.now(),lt),lt=!1,B.muscles(Cs(["chest","shoulders"]),Cs(["triceps"]));let yt=Yt.left()>.4?[Yt.sex,Yt.cm,Yt.kg,Yt.goal].join():"";yt!==ht&&(ht=yt,B.goal(yt?Yt.aim():null)),B.side(Yt.day/Yt.END)};ct(),B.P.U.turn.value=1,B.mark=(xt,yt,rt)=>{$.style.opacity=rt?1:0,rt&&($.style.left=`${(xt*100).toFixed(2)}%`,$.style.top=`${(yt*100).toFixed(2)}%`)},r(V,B),Yt.listen.push(ct);let dt=0,st=()=>{B.aim=dt*.5+jt(scrollY/innerHeight)*.5};return addEventListener("pointermove",xt=>{xt.pointerType==="mouse"&&(dt=jt((xt.clientX-V.getBoundingClientRect().left-V.clientWidth/2)/innerWidth,-1,1),st())},{passive:!0}),addEventListener("scroll",st,{passive:!0}),B},tower(V){let H=new Ir({close:!0}),ht=H.G.getAttribute("spot"),lt={value:1},B={value:1},$=yt=>Math.atan2(Math.sin(yt),Math.cos(yt)),ct=-1,dt=0,st=9;H.group.traverse(({material:yt})=>{yt&&yt.vertexShader.includes("p.y += state.y;")&&yt.vertexShader.includes("uniform float flip;")&&(yt.vertexShader=yt.vertexShader.replace("uniform float flip;","uniform float flip, face, spin;").replace("spot.w + state.z","spot.w + state.z * spin").replace("p.y += state.y;","p += R * vec3(state.y * face * .95, 0., 0.); p.y += state.y * .10;"),yt.uniforms.face=lt,yt.uniforms.spin=B,yt.needsUpdate=!0)});let xt=H.tick.bind(H);return H.tick=(yt,rt)=>{let mt=xt(yt,rt);if(st<1){st=Math.min(1,st+yt/1.15);let Mt=we.bars/100+.08;H.gleam.value=st<0||st===1?-1:Jt(-.08,Mt,1-(1-st)**1.8),mt=!0}if(ct<0)return mt;let pt=H.v[ct];return pt===1?dt=Math.max(0,dt-yt/1.6):pt>0&&!at.calm&&(H.v[ct]=Math.max(.001,pt-yt*.55)),H.st[ct*4+3]=Math.max(H.st[ct*4+3],se(dt)*1.1),dt||(ct=-1),!0},H.set(we.bars),Kn("save",()=>{H.set(we.bars),ct=we.bars-1,dt=1,at.calm||(st=-.62),at.calm||(H.when[ct]+=.26);let yt=ht.getW(ct),rt=ct%4,mt;for(let pt of[1,-1])for(let Mt of rt===0?[Math.PI]:rt===3?[0]:[0,Math.PI]){let re=yt+pt*Math.PI/2,he=-(re+$(yt+Mt-re)*.36),Se=Math.abs($(he-H.turn.angle));(!mt||Se<mt.turn)&&(mt={turn:Se,at:he,end:pt})}B.value=0,lt.value=mt.end,H.turn.to(mt.at),i("tower")}),r(V,H)},planet(V){let H=new Us;H.cam.zoom=innerWidth<=960?1.12:1.14;let ht=()=>{let lt=we.steps;H.set([{id:"run",p:Jt(.12,1,lt/5),done:lt>=5,steps:[0,1,2,3,4].map(B=>({id:"run"+B,done:B<lt}))}],"run")};return ht(),Kn("step",()=>{ht(),i("planet")}),r(V,H)},water(V){let H=new sl;return H.set(we.glasses/8),Kn("drink",()=>{H.set(we.glasses/8),i("water")}),r(V,H)},gold(V){let H=new Ir({close:!0}),ht=!0,lt=()=>{if(Yt.page!=="money"){ht=!0;return}H.set(Yt.pile(),ht),ht=!1};return H.set(Yt.pile(),!0),lt(),Yt.listen.push(lt),r(V,H)},stars(V){let H=new Us,ht=Ye("[data-tags]");H.turn.first=H.turn.a=innerWidth<=560?-2.95:-2.5;let lt=innerWidth>560?[1.06,1.1]:innerHeight>700?[1.04,1.12]:[.98,1],B=document.createElement("p");B.className="you",B.textContent="You",ht.append(B);let $=new Map(Yt.sky().map(yt=>{let rt=document.createElement("span");return rt.textContent=yt.name,ht.append(rt),[yt.id,rt]})),ct=!0,dt=()=>{if(Yt.page!=="goals"&&H.made){ct=!0;return}let yt=Yt.sky(),rt=yt.find(pt=>!pt.done),mt=new Map([...H.all.values()].map(pt=>[pt.id,[pt.hit,pt.run,pt.done]]));H.set(yt.map(pt=>({...pt,steps:[]})),null);for(let pt of H.all.values()){let Mt=mt.get(pt.id),re=yt.find(he=>he.id===pt.id);Mt&&!(pt.done&&!Mt[2])&&([pt.hit,pt.run]=Mt),ct?(pt.born=1,pt.p=pt.want,pt.U.gold.value=pt.gold=re.done?1:0,pt.hit=pt.run=0):pt.p+=(pt.want-pt.p)*.5}for(let pt of yt)$.get(pt.id).className=pt.done?"got":pt===rt?"me":"";H.cam.zoom=Jt(lt[0],lt[1],se(Yt.day/Yt.END)),ct=!1},st=()=>{let yt=V.getBoundingClientRect(),rt=Ye(".stand").getBoundingClientRect(),mt=document.createRange(),pt=Ye(".year .lead").getBoundingClientRect();return H.room=[rt.left-yt.left+10,rt.right-yt.left-10,pt.width?pt.bottom-yt.top+3:yt.height],Ki(".kilos > i, .kilos > b, .kilos > [data-of], .kilos > small, .year .lead > *",Ye(".stand")).map(Mt=>(mt.selectNodeContents(Mt),mt.getBoundingClientRect())).filter(Mt=>Mt.width).map(Mt=>[Mt.left-yt.left-5,Mt.right-yt.left+5,Mt.top-yt.top-2,Mt.bottom-yt.top+(Mt.height>30?-7:2)])},xt=17;return H.place=(yt,rt)=>{let mt=V.clientWidth,pt=V.clientHeight,Mt=performance.now();B.style.transform=`translate(${(rt.x*mt).toFixed(1)}px, ${(rt.y*pt).toFixed(1)}px) translate(-50%, -50%)`,B.style.fontSize=`${jt(rt.r*pt*.52,13,40).toFixed(1)}px`,(!H.walls||Mt-H.looked>300)&&(H.looked=Mt,H.walls=st());let re=[...H.walls],he=1.31,Se=[...yt.map(Zt=>({x:Zt.x*mt,y:Zt.y*pt,r:Zt.r*pt*he,id:Zt.id})),{x:rt.x*mt,y:rt.y*pt,r:rt.r*pt,id:""}];for(let Zt of[...yt].sort((bt,D)=>($.get(D.id)?.className==="me")-($.get(bt.id)?.className==="me")||D.near-bt.near)){let bt=$.get(Zt.id);if(!bt||!bt.className){bt&&(bt.spot="");continue}bt.key!==bt.className+mt&&(bt.key=bt.className+mt,bt.half=bt.offsetWidth/2);let D=bt.half,Ce=Zt.x*mt,ee=Zt.y*pt,R=Zt.r*pt*he,b=Zt.x>rt.x-.04,W=b&&rt.y-Zt.y>.08,q=jt(Ce+jt((Zt.x-rt.x)*60,-14,14),H.room[0]+D,Math.max(H.room[0]+D,H.room[1]-D)),Q={low:[q,ee+R+3],high:[q,ee-R-4-xt],right:[Ce+R+6+D,ee-xt/2],left:[Ce-R-6-D,ee-xt/2]},ut=(vt,Pt)=>{let[ft,_t]=Q[vt];return ft-D>=H.room[0]-1&&ft+D<=H.room[1]+1&&_t+xt<=H.room[2]&&!Se.some(Ct=>Ct.id!==Zt.id&&Math.hypot(Math.max(0,Math.abs(ft-Ct.x)-D),Math.max(0,_t-Ct.y,Ct.y-_t-xt))<Ct.r+Pt)&&!re.some(Ct=>ft+D+Pt>Ct[0]&&ft-D-Pt<Ct[1]&&_t+xt+Pt>Ct[2]&&_t-Pt<Ct[3])},gt=bt.spot&&ut(bt.spot,-2)?bt.spot:(W?["high","low","right","left"]:b?["low","right","high","left"]:["low","left","high","right"]).find(vt=>ut(vt,1))||"";gt&&gt!==bt.spot&&(!bt.spot||at.calm||bt.dataset.off!==void 0&&Mt-bt.left>260)?(bt.spot=gt,delete bt.dataset.off):gt!==bt.spot||!gt?bt.dataset.off===void 0&&(bt.dataset.off="",bt.left=Mt):delete bt.dataset.off;let[tt,et]=Q[bt.spot||"low"];bt.style.transform=`translate(${tt.toFixed(1)}px, ${et.toFixed(1)}px) translate(-50%, 0)`,bt.dataset.off===void 0&&re.push([tt-D,tt+D,et,et+xt])}},dt(),Yt.listen.push(dt),r(V,H)},space(V){let H=new Us,ht=Ye("[data-names]");H.turn.first=H.turn.a=1.3;let lt=()=>{let rt=innerWidth>960;H.aside=rt?.34:0,H.set(we.goals.map(mt=>{let pt=mt.steps.filter(Mt=>Mt.done).length;return{id:mt.id,p:pt===3?1:[.1,.4,.72][pt]+(mt.off||0),done:pt===3,steps:mt.steps}}),we.pick),ct()},B=ht.querySelector(".you")||document.createElement("p");B.className="you",B.textContent="You";let $=new Map([...ht.querySelectorAll("[data-planet]")].map(rt=>[rt.dataset.planet,rt])),ct=()=>{for(let[rt,mt]of $)we.goals.some(pt=>pt.id===rt)||(mt.remove(),$.delete(rt));for(let rt of we.goals)if(!$.has(rt.id)){let mt=document.createElement("button");mt.type="button",mt.dataset.planet=rt.id,mt.textContent=rt.name,ht.append(mt),$.set(rt.id,mt)}for(let[rt,mt]of $)mt.classList.toggle("me",rt===we.pick)};ht.append(B),H.place=(rt,mt)=>{let pt=V.clientWidth,Mt=V.clientHeight;B.style.transform=`translate(${(mt.x*pt).toFixed(1)}px, ${(mt.y*Mt).toFixed(1)}px) translate(-50%, -50%)`,B.style.fontSize=`${jt(mt.r*Mt*.52,15,44).toFixed(1)}px`;let re=[],he=performance.now(),Se=at.calm?1:1-Math.exp(-Math.min(.1,(he-(H.placed||0))/1e3)*7);H.placed=he;for(let Zt of[...rt].sort((bt,D)=>D.near-bt.near)){let bt=$.get(Zt.id);if(bt){let D=(bt.half=bt.half||bt.offsetWidth/2)+4,Ce=Zt.x*pt,ee=Zt.y*Mt,R=Zt.r*Mt,b=23,W=(et,vt)=>{let Pt=et<4||et+b>Mt?2:0;for(let ft of rt)ft.id!==Zt.id&&Math.hypot(Math.max(0,Math.abs(Ce-ft.x*pt)-D+6),Math.max(ft.y*Mt-et-b,et-ft.y*Mt,0))<ft.r*Mt+vt&&Pt++;for(let ft of re)Math.abs(ft.x-Ce)<ft.half+D-6&&et<ft.y+b+vt&&ft.y<et+b+vt&&Pt++;return Pt},q=R+6,Q=-R-b-9;if(we.pick)bt.up=!1;else if(!bt.since||he-bt.since>900){let et=bt.up?W(ee+q,14)>0&&W(ee+Q,0)<=W(ee+q,0):W(ee+q,2)>W(ee+Q,2);et!==!!bt.up&&(bt.up=et,bt.since=he)}let ut=bt.up?Q:q;bt.off=bt.off===void 0||bt.up===void 0||Math.abs(bt.off-ut)<.5?ut:bt.off+(ut-bt.off)*(Math.sign(bt.off)===Math.sign(ut)&&Math.abs(bt.off-ut)<8?1:Se);let gt=ee+bt.off,tt=we.pick?Ce:Ax(Ce,gt+4,D-6,mt.x*pt,mt.y*Mt,mt.r*Mt+7);re.push({x:tt,y:gt,half:D}),bt.style.transform=`translate(${jt(tt,D,Math.max(D,pt-D)).toFixed(1)}px, ${gt.toFixed(1)}px) translate(-50%, 0)`,bt.style.opacity=we.pick?"":Jt(.76,1,Zt.near).toFixed(2)}}};let dt=[],st=null,xt=H.place;H.place=(rt,mt)=>{dt=rt,xt(rt,mt)};let yt=rt=>{let mt=V.getBoundingClientRect(),pt=rt.clientX-mt.left,Mt=rt.clientY-mt.top,re=null,he=1e9;for(let Se of dt){let Zt=Math.hypot(Se.x*mt.width-pt,Se.y*mt.height-Mt)-Se.r*mt.height;Zt<he&&(he=Zt,re=Se)}return he<14?re:null};V.addEventListener("pointerdown",rt=>{st=[rt.clientX,rt.clientY]}),V.addEventListener("pointerup",rt=>{if(!st||Math.hypot(rt.clientX-st[0],rt.clientY-st[1])>8||we.pick)return;let mt=yt(rt);mt&&we.choose(mt.id)}),V.addEventListener("pointermove",rt=>{rt.pointerType==="mouse"&&(V.style.cursor=!we.pick&&yt(rt)?"pointer":"")},{passive:!0}),lt();for(let rt of H.all.values())rt.born=1,rt.p=rt.want,rt.U.gold.value=rt.gold;return Kn("space",lt),r(V,H)},async people(V){await f;let H=await ul.make(u),ht=Ki("[data-person]"),lt=we.row,B=()=>lt.scrollWidth<=lt.clientWidth+4,$=st=>{B()||lt.scrollTo({left:we.mid(st),behavior:at.calm?"instant":"smooth"})},ct=!1,dt;return lt.addEventListener("pointerdown",()=>{ct=!0,H.stay=!B()},{passive:!0}),lt.addEventListener("scroll",()=>{clearTimeout(dt),ct&&(dt=setTimeout(()=>{if(B())return;let st=ht.map((yt,rt)=>Math.abs(we.mid(rt)-lt.scrollLeft)),xt=st.indexOf(Math.min(...st));xt!==H.turn&&H.go(xt,!0)},130))},{passive:!0}),H.says=st=>{ht.forEach((xt,yt)=>xt.classList.toggle("on",yt===st)),ct||$(st)},H.first(1,at.calm?0:1),Kn("person",()=>{ct=!0,H.go(we.person,!0),$(we.person)}),V.addEventListener("pointermove",st=>{st.pointerType==="mouse"&&(H.aim=jt((st.clientX-V.getBoundingClientRect().left)/V.clientWidth*2-1,-1,1))},{passive:!0}),V.addEventListener("pointerleave",()=>{H.aim=0}),V.addEventListener("click",st=>{ct=!0;let xt=jt(Math.floor((st.clientX-V.getBoundingClientRect().left)/V.clientWidth*5),0,4);H.go(xt,!0),$(xt)}),r(V,H)},async tree(V){await _();let H=d=new al,ht=Ye(".tree"),lt=Ye("[data-leaves]"),B=-1,$=7,ct=Array.from({length:214},()=>($=$*16807%2147483647,$/2147483647<.66?1:0));return h=()=>{let dt=ht.getBoundingClientRect(),st=innerHeight*.8,xt=Math.min(innerHeight*.42,innerHeight*.92-dt.height),yt=at.calm?1:jt((st-dt.top)/(st-xt)),rt=Math.round(Jt(26,214,se(yt*.5)*2));if(rt===B)return;let mt=B,pt=rt>B;B=rt,H.set(ct.slice(0,B),at.calm),pt&&B<214&&(H.U.flash.value*=.2);for(let Mt=Math.max(0,mt);Mt<B;Mt++)H.state[Mt*4+3]=Math.min(.8,H.state[Mt*4+3]);lt.textContent=B},h(),r(V,H)},async train(V){await f;let H=new rh(u);return H.P.U.turn.value=1,Ye("[data-exercise]").addEventListener("click",()=>{H.next(),i("train",.7)}),r(V,H)},hours(V){let H=new ol,ht=H.tick.bind(H);H.tick=(dt,st)=>(H.turn.a=jt(H.turn.a,-.46,.46),ht(dt,st));let lt=If.slice(0,5).map((dt,st)=>[dt,[5,7,2.5,3.5,6][st]]),B=(dt,st)=>{let xt=document.createElement("span");return xt.className=st,xt.textContent=dt,V.parentElement.append(xt),xt},$=lt.map(([,dt])=>B(`${dt} h`,"hour")),ct=["Run","Paint","Read","Piano","Cook"].map(dt=>B(dt,"hour what"));return H.set(lt.map(([dt,st],xt)=>({id:"h"+xt,h:st,tint:Ex(dt)})),8),H.tags=dt=>dt.forEach((st,xt)=>{let yt=V.clientWidth,rt=V.clientHeight;$[xt].style.transform=`translate(${(st.topX*yt).toFixed(1)}px, ${(st.top*rt-5).toFixed(1)}px) translate(-50%, -100%)`,ct[xt].style.transform=`translate(${(st.x*yt).toFixed(1)}px, ${(rt-22).toFixed(1)}px) translate(-50%, 0)`}),r(V,H)},sun(V){let H=new Ar(1,3,!0);return H.rate=32,H.over=!1,r(V,H)},dawn(V){return r(V,new cl(innerWidth>960?.6:.8))}};Kn("want",()=>i("want",.7)),Kn("tap",()=>i("tap",.8)),Kn("habits",()=>i("habits",.8));let v=Ye("[data-run]");if(v){let V=0;setInterval(()=>{if(at.calm||document.hidden)return;let H=v.getBoundingClientRect();if(H.bottom<0||H.top>innerHeight)return;e.find(lt=>lt.scope===v).flare(["open","want","tap"][V++%3],.55)},1500)}let m=Ye("[data-view=won]");Kn("won",()=>{s.hold=!0;let V=Math.max(0,we.goals.findIndex(H=>H.id===we.pick));s.add(m,new Ar(V,3))}),Kn("closed",()=>{s.remove(m),s.hold=!1});let g,_=()=>g=g||new Promise(V=>{try{let H=URL.createObjectURL(new Blob([`(()=>{var L=class r{constructor(e=0,i=0,h=0){this.x=e,this.y=i,this.z=h}clone(){return new r(this.x,this.y,this.z)}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}cross(e){let{x:i,y:h,z:M}=this;return this.x=h*e.z-M*e.y,this.y=M*e.x-i*e.z,this.z=i*e.y-h*e.x,this}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}normalize(){return this.multiplyScalar(1/(this.length()||1))}},_=(r,e)=>((r.x-e.x)**2+(r.y-e.y)**2+(r.z-e.z)**2)**.25,G=(r,e)=>new L(2*r.x-e.x,2*r.y-e.y,2*r.z-e.z),q=class{constructor(e){this.points=e}getPoint(e){let i=this.points,h=i.length,M=(h-1)*e,d=Math.floor(M),g=M-d;g===0&&d===h-1&&(d=h-2,g=1);let b=d>0?i[d-1]:G(i[0],i[1]),T=i[d%h],A=i[(d+1)%h],C=d+2<h?i[d+2]:G(i[h-1],i[h-2]),z=_(b,T),p=_(T,A),x=_(A,C);p<1e-4&&(p=1),z<1e-4&&(z=p),x<1e-4&&(x=p);let P=y=>{let k=b[y],f=T[y],t=A[y],s=C[y],n=((f-k)/z-(t-k)/(z+p)+(t-f)/p)*p,u=((t-f)/p-(s-f)/(p+x)+(s-t)/x)*p;return f+n*g+(-3*f+3*t-2*n-u)*g*g+(2*f-2*t+n+u)*g*g*g};return new L(P("x"),P("y"),P("z"))}};var D=(r,e,i)=>r+(e-r)*i;var N=900,O=6,W=40,X=r=>.185+.815*(1-Math.exp(-r/62));function Y(){let r=20279,e=()=>(r=r*16807%2147483647,r/2147483647),i=(t,s,n)=>new L(t,s,n),h=[],M=new Map,d=(t,s,n,u=.55)=>{let l=t[t.length-1],m=i(Math.cos(s)*.8,u,Math.sin(s)*.8).normalize();return t.concat({p:l.p.clone().addScaledVector(m,n),l:l.l+n,r:.003,d:m})},g=(t,s,n,u,l)=>{let m=l===0?9:2,F=t[t.length-1],R=F.p.clone(),H=s.clone(),S=F.l,w=t.slice();for(let a=0;a<m;a++){let c=l===0?.1:.3;if(H.add(i((e()-.5)*c,.07,(e()-.5)*c)).normalize(),R=R.clone().addScaledVector(H,n/m),S+=n/m,w=w.concat({p:R,l:S,r:D(u,u*.66,(a+1)/m),d:H.clone()}),l===0&&a>0&&a<m-1)for(let v of[0,2.8]){let E=d(w,a*2.4+.6+v,.1+e()*.06,.5);E.low=!0,h.push(E)}l>0&&e()>(l<3?.12:.45)&&h.push(d(w,e()*6.28,.07+e()*.07))}if(l>=5){h.push(w);return}let B=l===0?5:l<3?3:2,U=e()*6.28;for(let a=0;a<B;a++){let c=U+a/B*6.28+(e()-.5)*.5,v=(l===0?.56:.68)+e()*.2,E=H.clone().multiplyScalar(1-v*.42).addScaledVector(i(Math.cos(c),0,Math.sin(c)),v).normalize();g(w,E,n*(l===0?.6:.76+e()*.14),u*.62,l+1)}};g([{p:i(0,0,0),l:0,r:.1,d:i(0,1,0)}],i(.02,1,.01),1,.066,0);let b=Math.max(...h.map(t=>t[t.length-1].l));h.forEach(t=>t.forEach(s=>M.set(s,(M.get(s)||0)+(t.length>11?2:1))));let T=[],A=[],C=[],z=[],p=t=>Math.min(1,(M.get(t)/Math.max(1,t.r*190))**-.86),x=Array.from({length:W+1},()=>[0,0]),P=(t,s)=>{let n=e()*6.28,u=Math.sqrt(e()),l=t.map((a,c)=>{let v=i(1,0,0).cross(a.d).normalize(),E=a.d.clone().cross(v),I=n+a.l*(1.1+s*.2),K=a.r*u*(c===t.length-1?.2:1);return a.p.clone().addScaledVector(v,Math.cos(I)*K).addScaledVector(E,Math.sin(I)*K)}),m=new q(l,!1,"centripetal"),F=new q(t.map(a=>a.p),!1,"centripetal"),R=(t.length-1)*O,H=t[t.length-1].l,S=m.getPoint(0),w=F.getPoint(0),B=0,U=p(t[0]);for(let a=1;a<=R;a++){let c=m.getPoint(a/R),v=F.getPoint(a/R),E=a/R*H,I=Math.min(t.length-1,Math.floor(a/O)),K=D(p(t[I]),p(t[Math.min(t.length-1,I+1)]),a%O/O);T.push(S.x,S.y,S.z,c.x,c.y,c.z),A.push(w.x,w.y,w.z,v.x,v.y,v.z),w=v,C.push(B/b,H/b,n,U,E/b,H/b,n,K);let V=x[Math.min(W,Math.ceil(E/b*W))];V[0]=Math.max(V[0],c.y),V[1]=Math.max(V[1],Math.hypot(c.x,c.z)),S=c,B=E,U=K}return S};h.forEach((t,s)=>{let n=P(t,s%3);t.length>11&&P(t,(s+1)%3),z.push({p:n,born:t[t.length-1].l/b,low:!!t.low})});for(let t=1;t<=W;t++)for(let s of[0,1])x[t][s]=Math.max(x[t][s],x[t-1][s]);let y=[],k=0,f=z.slice().sort((t,s)=>t.born-s.born);for(;y.length<N;){let t=X(y.length+1)-.008,s=0;for(;s<f.length&&f[s].born<=t;)s++;s||(k++,f=z.slice().sort((l,m)=>l.born-m.born),s=f.findIndex(l=>l.born>t),s<0&&(s=f.length));let n=Math.max(0,Math.floor(s-1-e()**1.7*Math.min(s,40))),u=f.splice(n,1)[0];y.push({p:u.p.clone().add(i(e()-.5,e()-.35,e()-.5).multiplyScalar(k?.05+Math.min(k,4)*.035:.012)),born:u.born,low:u.low,a:e()*6.28,s:.78+e()*.5})}{let t=z.filter(s=>!s.low&&s.born<.6);y.forEach(s=>{if(!s.low)return;let n=t[Math.floor(e()*t.length)];s.up=n.p.clone().add(i(e()-.5,e()-.4,e()-.5).multiplyScalar(.16))})}return{P:new Float32Array(T),M:new Float32Array(A),K:new Float32Array(C),leaves:y,box:x}}onmessage=()=>{let r=Y();r?postMessage(r,[r.P.buffer,r.M.buffer,r.K.buffer]):postMessage(null)};})();
`],{type:"text/javascript"})),ht=new Worker(H),lt=B=>{ht.terminate(),URL.revokeObjectURL(H),B&&Af(B),V()};ht.onmessage=B=>lt(B.data),ht.onerror=()=>lt(null),ht.postMessage(0),setTimeout(V,5e3)}catch{V()}}),w=[],M=new Set,S=!1,y=async()=>{if(!S){for(S=!0;w.length;){let V=w.shift();if(!M.has(V)){M.add(V);try{let H=await p[V.dataset.view](V);window.scene[V.dataset.view]=H}catch(H){console.error(V.dataset.view,H)}await new Promise(H=>setTimeout(H,30))}}S=!1}};window.scene={stage:s,mood:at,sky:t,glows:e,make:p,get F(){return u}};let A=new IntersectionObserver(V=>{for(let H of V)H.isIntersecting&&(A.unobserve(H.target),H.target.dataset.view==="hero"?w.unshift(H.target):w.push(H.target));y()},{rootMargin:"700px 0px"});for(let V of Ki("canvas[data-view]"))p[V.dataset.view]&&A.observe(V);for(window.addEventListener("calm",()=>{at.calm=ml.classList.contains("calm");for(let V of s.views.values())V.fresh=!0;h()}),we.listen.push(()=>{at.lift=Math.max(at.lift,.2)}),await f;!window.scene.hero;)await new Promise(V=>setTimeout(V,40));window.sceneReady=!0,setTimeout(_,1800);let x=Ye("[data-body]");w.push(Ye("[data-view=gold]"),Ye("[data-view=stars]")),y();let T=0,C=!1,P=!1,U=!1,G=0,N=!1,k=()=>P&&!U&&!Yt.touched&&!at.calm&&!s.hold,I={body:"money",money:"goals",goals:"body"},O={body:[900,3300,2e3],money:[600,2700,1900],goals:[500,3300,2500]},J=171;Yt.listen.push(()=>{let V=Yt.day>=Yt.END&&Yt.moved;V&&!N&&(i("me",1.2),Yt.page==="body"&&window.scene.hero.light("gold")),N=V});let X=(V,H,ht=k)=>new Promise(lt=>{let B=performance.now(),$=ct=>{if(!ht())return lt(!1);let dt=jt((ct-B)/V);H&&H(dt),dt<1?requestAnimationFrame($):lt(!0)};requestAnimationFrame($)}),j=(V,H)=>{let ht=Yt.day>=Yt.END?0:Yt.day,lt=1-ht/Yt.END;return X(Math.max(600,V*lt),B=>Yt.to(Jt(ht,Yt.END,lt>.98?se(B):1-(1-B)*(1-B))),H)},nt=async V=>{let[H,ht,lt]=O[Yt.page];return!await X(H)||!await j(ht)||!await X(lt)?!1:(V?Yt.open("money",J):Yt.open(I[Yt.page],0),!0)},Lt=async()=>{if(C||T>1||!k())return;C=!0,x.classList.remove("call");let V=!0;for(let H=0;H<3&&V;H++)V=await nt(H===2);C=!1,V&&T++,Yt.touched||x.classList.add("call"),V&&setTimeout(Lt,9e3)};x.addEventListener("pointerover",V=>{V.pointerType==="mouse"&&(U=!0)}),x.addEventListener("pointerleave",V=>{V.pointerType==="mouse"&&(U=!1,setTimeout(Lt,1600))});for(let V of["pointerdown","keydown"])x.addEventListener(V,()=>{G++},!0);Yt.replay=async()=>{if(at.calm)return;let V=++G,H=()=>G===V;await X(500,null,H)&&j(3e3,H)},new IntersectionObserver(V=>{P=V[0].isIntersecting,Lt()},{threshold:.5}).observe(x),addEventListener("calm",Lt);for(let V of Ki(".world canvas",x)){let H=0;V.addEventListener("pointerdown",ht=>{H=ht.clientX}),V.addEventListener("pointerup",ht=>{Math.abs(ht.clientX-H)>8&&(Yt.touched=!0,x.classList.remove("call"))})}}Rx();})();

(()=>{var Ji=0,To=1,$t=2;var er=1,hi=2;var nr=100;var ir=204,sr=205;var _r=0,yr=1,Mr=2,ti=3,br=4,Sr=5,wr=6,Tr=7,Ao=0;var Ar=300;var ei=1e3,jn=1001,rr=1002,or=1003;var gs=1006;var vs=1008;var Eo=1009;var Er=1015;var xs=1023;var Co=1028;var ni=2300,$i=2301,Zi=2302,ar=2400,cr=2401,lr=2402;var Cr="",Jt="srgb",hr="srgb-linear",ur="linear",Ki="srgb";var tn=7680;var fr=519;var ji=35044,Dn=35048;var en=2e3,Qi=2001;var nn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ef=Math.PI/180,wa=180/Math.PI;function Fe(){let f=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[f&255]+Rt[f>>8&255]+Rt[f>>16&255]+Rt[f>>24&255]+"-"+Rt[t&255]+Rt[t>>8&255]+"-"+Rt[t>>16&15|64]+Rt[t>>24&255]+"-"+Rt[e&63|128]+Rt[e>>8&255]+"-"+Rt[e>>16&255]+Rt[e>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function it(f,t,e){return Math.max(t,Math.min(e,f))}function Ta(f,t){return(f%t+t)%t}function Ds(f,t,e){return(1-e)*f+e*t}function ce(f,t){switch(t.constructor){case Float32Array:return f;case Uint32Array:return f/4294967295;case Uint16Array:return f/65535;case Uint8Array:return f/255;case Int32Array:return Math.max(f/2147483647,-1);case Int16Array:return Math.max(f/32767,-1);case Int8Array:return Math.max(f/127,-1);default:throw new Error("Invalid component type.")}}function ot(f,t){switch(t.constructor){case Float32Array:return f;case Uint32Array:return Math.round(f*4294967295);case Uint16Array:return Math.round(f*65535);case Uint8Array:return Math.round(f*255);case Int32Array:return Math.round(f*2147483647);case Int16Array:return Math.round(f*32767);case Int8Array:return Math.round(f*127);default:throw new Error("Invalid component type.")}}var lt=class f{constructor(t=0,e=0){f.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(it(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},be=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let c=n[i+0],o=n[i+1],l=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],m=s[r+3];if(a===0){t[e+0]=c,t[e+1]=o,t[e+2]=l,t[e+3]=h;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=g,t[e+3]=m;return}if(h!==m||c!==d||o!==u||l!==g){let p=1-a,x=c*d+o*u+l*g+h*m,_=x>=0?1:-1,M=1-x*x;if(M>Number.EPSILON){let y=Math.sqrt(M),b=Math.atan2(y,x*_);p=Math.sin(p*b)/y,a=Math.sin(a*b)/y}let v=a*_;if(c=c*p+d*v,o=o*p+u*v,l=l*p+g*v,h=h*p+m*v,p===1-a){let y=1/Math.sqrt(c*c+o*o+l*l+h*h);c*=y,o*=y,l*=y,h*=y}}t[e]=c,t[e+1]=o,t[e+2]=l,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],c=n[i+1],o=n[i+2],l=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return t[e]=a*g+l*h+c*u-o*d,t[e+1]=c*g+l*d+o*h-a*u,t[e+2]=o*g+l*u+a*d-c*h,t[e+3]=l*g-a*h-c*d-o*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,o=a(n/2),l=a(i/2),h=a(s/2),d=c(n/2),u=c(i/2),g=c(s/2);switch(r){case"XYZ":this._x=d*l*h+o*u*g,this._y=o*u*h-d*l*g,this._z=o*l*g+d*u*h,this._w=o*l*h-d*u*g;break;case"YXZ":this._x=d*l*h+o*u*g,this._y=o*u*h-d*l*g,this._z=o*l*g-d*u*h,this._w=o*l*h+d*u*g;break;case"ZXY":this._x=d*l*h-o*u*g,this._y=o*u*h+d*l*g,this._z=o*l*g+d*u*h,this._w=o*l*h-d*u*g;break;case"ZYX":this._x=d*l*h-o*u*g,this._y=o*u*h+d*l*g,this._z=o*l*g-d*u*h,this._w=o*l*h+d*u*g;break;case"YZX":this._x=d*l*h+o*u*g,this._y=o*u*h+d*l*g,this._z=o*l*g-d*u*h,this._w=o*l*h-d*u*g;break;case"XZY":this._x=d*l*h-o*u*g,this._y=o*u*h-d*l*g,this._z=o*l*g+d*u*h,this._w=o*l*h+d*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],h=e[10],d=n+a+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(s-o)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(l-c)/u,this._x=.25*u,this._y=(i+r)/u,this._z=(s+o)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-o)/u,this._x=(i+r)/u,this._y=.25*u,this._z=(c+l)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+o)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(it(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,a=e._x,c=e._y,o=e._z,l=e._w;return this._x=n*l+r*a+i*o-s*c,this._y=i*l+r*c+s*a-n*o,this._z=s*l+r*o+n*c-i*a,this._w=r*l-n*a-i*c-s*o,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let o=Math.sqrt(c),l=Math.atan2(o,a),h=Math.sin((1-e)*l)/o,d=Math.sin(e*l)/o;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class f{constructor(t=0,e=0,n=0){f.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(so.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(so.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,a=t.z,c=t.w,o=2*(r*i-a*n),l=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+c*o+r*h-a*l,this.y=n+c*l+a*o-s*h,this.z=i+c*h+s*l-r*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this.z=it(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this.z=it(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=i*c-s*a,this.y=s*r-n*c,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ns.copy(this).projectOnVector(t),this.sub(Ns)}reflect(t){return this.sub(Ns.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(it(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ns=new D,so=new be,Q=class f{constructor(t,e,n,i,s,r,a,c,o){f.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,o)}set(t,e,n,i,s,r,a,c,o){let l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=s,l[5]=c,l[6]=n,l[7]=r,l[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],o=n[1],l=n[4],h=n[7],d=n[2],u=n[5],g=n[8],m=i[0],p=i[3],x=i[6],_=i[1],M=i[4],v=i[7],y=i[2],b=i[5],S=i[8];return s[0]=r*m+a*_+c*y,s[3]=r*p+a*M+c*b,s[6]=r*x+a*v+c*S,s[1]=o*m+l*_+h*y,s[4]=o*p+l*M+h*b,s[7]=o*x+l*v+h*S,s[2]=d*m+u*_+g*y,s[5]=d*p+u*M+g*b,s[8]=d*x+u*v+g*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],o=t[7],l=t[8];return e*r*l-e*a*o-n*s*l+n*a*c+i*s*o-i*r*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],o=t[7],l=t[8],h=l*r-a*o,d=a*c-l*s,u=o*s-r*c,g=e*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=h*m,t[1]=(i*o-l*n)*m,t[2]=(a*n-i*r)*m,t[3]=d*m,t[4]=(l*e-i*c)*m,t[5]=(i*s-a*e)*m,t[6]=u*m,t[7]=(n*c-o*e)*m,t[8]=(r*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let c=Math.cos(s),o=Math.sin(s);return this.set(n*c,n*o,-n*(c*r+o*a)+r+t,-i*o,i*c,-i*(-o*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Us.makeScale(t,e)),this}rotate(t){return this.premultiply(Us.makeRotation(-t)),this}translate(t,e){return this.premultiply(Us.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Us=new Q;function Ro(f){for(let t=f.length-1;t>=0;--t)if(f[t]>=65535)return!0;return!1}function dr(f){return document.createElementNS("http://www.w3.org/1999/xhtml",f)}var ro={};function pr(f){f in ro||(ro[f]=!0,console.warn(f))}var oo=new Q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ao=new Q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Aa(){let f={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ki&&(i.r=Me(i.r),i.g=Me(i.g),i.b=Me(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ki&&(i.r=Cn(i.r),i.g=Cn(i.g),i.b=Cn(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cr?ur:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),f.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),f.colorSpaceToWorking(i,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return f.define({[hr]:{primaries:t,whitePoint:n,transfer:ur,toXYZ:oo,fromXYZ:ao,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:t,whitePoint:n,transfer:Ki,toXYZ:oo,fromXYZ:ao,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),f}var Kt=Aa();function Me(f){return f<.04045?f*.0773993808:Math.pow(f*.9478672986+.0521327014,2.4)}function Cn(f){return f<.0031308?f*12.92:1.055*Math.pow(f,.41666)-.055}var vn,ts=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vn===void 0&&(vn=dr("canvas")),vn.width=t.width,vn.height=t.height;let i=vn.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=vn}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=dr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Me(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Me(e[n]/255)*255):e[n]=Me(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ea=0,es=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Fe(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?s.push(zs(i[r].image)):s.push(zs(i[r]))}else s=zs(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function zs(f){return typeof HTMLImageElement<"u"&&f instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&f instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&f instanceof ImageBitmap?ts.getDataURL(f):f.data?{data:Array.from(f.data),width:f.width,height:f.height,type:f.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ca=0,Fs=new D,Oe=class f extends nn{constructor(t=f.DEFAULT_IMAGE,e=f.DEFAULT_MAPPING,n=jn,i=jn,s=gs,r=vs,a=xs,c=Eo,o=f.DEFAULT_ANISOTROPY,l=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ca++}),this.uuid=Fe(),this.name="",this.source=new es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=o,this.format=a,this.internalFormat=null,this.type=c,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Q,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fs).x}get height(){return this.source.getSize(Fs).y}get depth(){return this.source.getSize(Fs).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ar)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ei:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case rr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ei:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case rr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=Ar;Oe.DEFAULT_ANISOTROPY=1;var gt=class f{constructor(t=0,e=0,n=0,i=1){f.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,o=c[0],l=c[4],h=c[8],d=c[1],u=c[5],g=c[9],m=c[2],p=c[6],x=c[10];if(Math.abs(l-d)<.01&&Math.abs(h-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(h+m)<.1&&Math.abs(g+p)<.1&&Math.abs(o+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(o+1)/2,v=(u+1)/2,y=(x+1)/2,b=(l+d)/4,S=(h+m)/4,w=(g+p)/4;return M>v&&M>y?M<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(M),i=b/n,s=S/n):v>y?v<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),n=b/i,s=w/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=S/s,i=w/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-g)*(p-g)+(h-m)*(h-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(h-m)/_,this.z=(d-l)/_,this.w=Math.acos((o+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=it(this.x,t.x,e.x),this.y=it(this.y,t.y,e.y),this.z=it(this.z,t.z,e.z),this.w=it(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=it(this.x,t,e),this.y=it(this.y,t,e),this.z=it(this.z,t,e),this.w=it(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var le=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ee.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ee.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ee.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ee):ee.fromBufferAttribute(s,r),ee.applyMatrix4(t.matrixWorld),this.expandByPoint(ee);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ei.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ei.copy(n.boundingBox)),Ei.applyMatrix4(t.matrixWorld),this.union(Ei)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ee),ee.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xn),Ci.subVectors(this.max,Xn),xn.subVectors(t.a,Xn),_n.subVectors(t.b,Xn),yn.subVectors(t.c,Xn),Pe.subVectors(_n,xn),Le.subVectors(yn,_n),Je.subVectors(xn,yn);let e=[0,-Pe.z,Pe.y,0,-Le.z,Le.y,0,-Je.z,Je.y,Pe.z,0,-Pe.x,Le.z,0,-Le.x,Je.z,0,-Je.x,-Pe.y,Pe.x,0,-Le.y,Le.x,0,-Je.y,Je.x,0];return!Os(e,xn,_n,yn,Ci)||(e=[1,0,0,0,1,0,0,0,1],!Os(e,xn,_n,yn,Ci))?!1:(Ri.crossVectors(Pe,Le),e=[Ri.x,Ri.y,Ri.z],Os(e,xn,_n,yn,Ci))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ee).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ee).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(me[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),me[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),me[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),me[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),me[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),me[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),me[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),me[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(me),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},me=[new D,new D,new D,new D,new D,new D,new D,new D],ee=new D,Ei=new le,xn=new D,_n=new D,yn=new D,Pe=new D,Le=new D,Je=new D,Xn=new D,Ci=new D,Ri=new D,$e=new D;function Os(f,t,e,n,i){for(let s=0,r=f.length-3;s<=r;s+=3){$e.fromArray(f,s);let a=i.x*Math.abs($e.x)+i.y*Math.abs($e.y)+i.z*Math.abs($e.z),c=t.dot($e),o=e.dot($e),l=n.dot($e);if(Math.max(-Math.max(c,o,l),Math.min(c,o,l))>a)return!1}return!0}var Ra=new le,Yn=new D,Bs=new D,he=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ra.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yn.subVectors(t,this.center);let e=Yn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Yn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yn.copy(t.center).add(Bs)),this.expandByPoint(Yn.copy(t.center).sub(Bs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ge=new D,ks=new D,Ii=new D,De=new D,Vs=new D,Pi=new D,Hs=new D,ns=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ge)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ge.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ge.copy(this.origin).addScaledVector(this.direction,e),ge.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ks.copy(t).add(e).multiplyScalar(.5),Ii.copy(e).sub(t).normalize(),De.copy(this.origin).sub(ks);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ii),a=De.dot(this.direction),c=-De.dot(Ii),o=De.lengthSq(),l=Math.abs(1-r*r),h,d,u,g;if(l>0)if(h=r*c-a,d=r*a-c,g=s*l,h>=0)if(d>=-g)if(d<=g){let m=1/l;h*=m,d*=m,u=h*(h+r*d+2*a)+d*(r*h+d+2*c)+o}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*c)+o;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*c)+o;else d<=-g?(h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-c),s),u=-h*h+d*(d+2*c)+o):d<=g?(h=0,d=Math.min(Math.max(-s,-c),s),u=d*(d+2*c)+o):(h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-c),s),u=-h*h+d*(d+2*c)+o);else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ks).addScaledVector(Ii,d),u}intersectSphere(t,e){ge.subVectors(t.center,this.origin);let n=ge.dot(this.direction),i=ge.dot(ge)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,a,c,o=1/this.direction.x,l=1/this.direction.y,h=1/this.direction.z,d=this.origin;return o>=0?(n=(t.min.x-d.x)*o,i=(t.max.x-d.x)*o):(n=(t.max.x-d.x)*o,i=(t.min.x-d.x)*o),l>=0?(s=(t.min.y-d.y)*l,r=(t.max.y-d.y)*l):(s=(t.max.y-d.y)*l,r=(t.min.y-d.y)*l),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(a=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ge)!==null}intersectTriangle(t,e,n,i,s){Vs.subVectors(e,t),Pi.subVectors(n,t),Hs.crossVectors(Vs,Pi);let r=this.direction.dot(Hs),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;De.subVectors(this.origin,t);let c=a*this.direction.dot(Pi.crossVectors(De,Pi));if(c<0)return null;let o=a*this.direction.dot(Vs.cross(De));if(o<0||c+o>r)return null;let l=-a*De.dot(Hs);return l<0?null:this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class f{constructor(t,e,n,i,s,r,a,c,o,l,h,d,u,g,m,p){f.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,a,c,o,l,h,d,u,g,m,p)}set(t,e,n,i,s,r,a,c,o,l,h,d,u,g,m,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=r,x[9]=a,x[13]=c,x[2]=o,x[6]=l,x[10]=h,x[14]=d,x[3]=u,x[7]=g,x[11]=m,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new f().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Mn.setFromMatrixColumn(t,0).length(),s=1/Mn.setFromMatrixColumn(t,1).length(),r=1/Mn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let d=r*l,u=r*h,g=a*l,m=a*h;e[0]=c*l,e[4]=-c*h,e[8]=o,e[1]=u+g*o,e[5]=d-m*o,e[9]=-a*c,e[2]=m-d*o,e[6]=g+u*o,e[10]=r*c}else if(t.order==="YXZ"){let d=c*l,u=c*h,g=o*l,m=o*h;e[0]=d+m*a,e[4]=g*a-u,e[8]=r*o,e[1]=r*h,e[5]=r*l,e[9]=-a,e[2]=u*a-g,e[6]=m+d*a,e[10]=r*c}else if(t.order==="ZXY"){let d=c*l,u=c*h,g=o*l,m=o*h;e[0]=d-m*a,e[4]=-r*h,e[8]=g+u*a,e[1]=u+g*a,e[5]=r*l,e[9]=m-d*a,e[2]=-r*o,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){let d=r*l,u=r*h,g=a*l,m=a*h;e[0]=c*l,e[4]=g*o-u,e[8]=d*o+m,e[1]=c*h,e[5]=m*o+d,e[9]=u*o-g,e[2]=-o,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){let d=r*c,u=r*o,g=a*c,m=a*o;e[0]=c*l,e[4]=m-d*h,e[8]=g*h+u,e[1]=h,e[5]=r*l,e[9]=-a*l,e[2]=-o*l,e[6]=u*h+g,e[10]=d-m*h}else if(t.order==="XZY"){let d=r*c,u=r*o,g=a*c,m=a*o;e[0]=c*l,e[4]=-h,e[8]=o*l,e[1]=d*h+m,e[5]=r*l,e[9]=u*h-g,e[2]=g*h-u,e[6]=a*l,e[10]=m*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ia,t,Pa)}lookAt(t,e,n){let i=this.elements;return Vt.subVectors(t,e),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Ne.crossVectors(n,Vt),Ne.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Ne.crossVectors(n,Vt)),Ne.normalize(),Li.crossVectors(Vt,Ne),i[0]=Ne.x,i[4]=Li.x,i[8]=Vt.x,i[1]=Ne.y,i[5]=Li.y,i[9]=Vt.y,i[2]=Ne.z,i[6]=Li.z,i[10]=Vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],o=n[12],l=n[1],h=n[5],d=n[9],u=n[13],g=n[2],m=n[6],p=n[10],x=n[14],_=n[3],M=n[7],v=n[11],y=n[15],b=i[0],S=i[4],w=i[8],T=i[12],E=i[1],C=i[5],A=i[9],I=i[13],N=i[2],O=i[6],R=i[10],P=i[14],F=i[3],z=i[7],U=i[11],B=i[15];return s[0]=r*b+a*E+c*N+o*F,s[4]=r*S+a*C+c*O+o*z,s[8]=r*w+a*A+c*R+o*U,s[12]=r*T+a*I+c*P+o*B,s[1]=l*b+h*E+d*N+u*F,s[5]=l*S+h*C+d*O+u*z,s[9]=l*w+h*A+d*R+u*U,s[13]=l*T+h*I+d*P+u*B,s[2]=g*b+m*E+p*N+x*F,s[6]=g*S+m*C+p*O+x*z,s[10]=g*w+m*A+p*R+x*U,s[14]=g*T+m*I+p*P+x*B,s[3]=_*b+M*E+v*N+y*F,s[7]=_*S+M*C+v*O+y*z,s[11]=_*w+M*A+v*R+y*U,s[15]=_*T+M*I+v*P+y*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],c=t[9],o=t[13],l=t[2],h=t[6],d=t[10],u=t[14],g=t[3],m=t[7],p=t[11],x=t[15];return g*(+s*c*h-i*o*h-s*a*d+n*o*d+i*a*u-n*c*u)+m*(+e*c*u-e*o*d+s*r*d-i*r*u+i*o*l-s*c*l)+p*(+e*o*h-e*a*u-s*r*h+n*r*u+s*a*l-n*o*l)+x*(-i*a*l-e*c*h+e*a*d+i*r*h-n*r*d+n*c*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],c=t[6],o=t[7],l=t[8],h=t[9],d=t[10],u=t[11],g=t[12],m=t[13],p=t[14],x=t[15],_=h*p*o-m*d*o+m*c*u-a*p*u-h*c*x+a*d*x,M=g*d*o-l*p*o-g*c*u+r*p*u+l*c*x-r*d*x,v=l*m*o-g*h*o+g*a*u-r*m*u-l*a*x+r*h*x,y=g*h*c-l*m*c-g*a*d+r*m*d+l*a*p-r*h*p,b=e*_+n*M+i*v+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=_*S,t[1]=(m*d*s-h*p*s-m*i*u+n*p*u+h*i*x-n*d*x)*S,t[2]=(a*p*s-m*c*s+m*i*o-n*p*o-a*i*x+n*c*x)*S,t[3]=(h*c*s-a*d*s-h*i*o+n*d*o+a*i*u-n*c*u)*S,t[4]=M*S,t[5]=(l*p*s-g*d*s+g*i*u-e*p*u-l*i*x+e*d*x)*S,t[6]=(g*c*s-r*p*s-g*i*o+e*p*o+r*i*x-e*c*x)*S,t[7]=(r*d*s-l*c*s+l*i*o-e*d*o-r*i*u+e*c*u)*S,t[8]=v*S,t[9]=(g*h*s-l*m*s-g*n*u+e*m*u+l*n*x-e*h*x)*S,t[10]=(r*m*s-g*a*s+g*n*o-e*m*o-r*n*x+e*a*x)*S,t[11]=(l*a*s-r*h*s-l*n*o+e*h*o+r*n*u-e*a*u)*S,t[12]=y*S,t[13]=(l*m*i-g*h*i+g*n*d-e*m*d-l*n*p+e*h*p)*S,t[14]=(g*a*i-r*m*i-g*n*c+e*m*c+r*n*p-e*a*p)*S,t[15]=(r*h*i-l*a*i+l*n*c-e*h*c-r*n*d+e*a*d)*S,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,o=s*r,l=s*a;return this.set(o*r+n,o*a-i*c,o*c+i*a,0,o*a+i*c,l*a+n,l*c-i*r,0,o*c-i*a,l*c+i*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,o=s+s,l=r+r,h=a+a,d=s*o,u=s*l,g=s*h,m=r*l,p=r*h,x=a*h,_=c*o,M=c*l,v=c*h,y=n.x,b=n.y,S=n.z;return i[0]=(1-(m+x))*y,i[1]=(u+v)*y,i[2]=(g-M)*y,i[3]=0,i[4]=(u-v)*b,i[5]=(1-(d+x))*b,i[6]=(p+_)*b,i[7]=0,i[8]=(g+M)*S,i[9]=(p-_)*S,i[10]=(1-(d+m))*S,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Mn.set(i[0],i[1],i[2]).length(),r=Mn.set(i[4],i[5],i[6]).length(),a=Mn.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ne.copy(this);let o=1/s,l=1/r,h=1/a;return ne.elements[0]*=o,ne.elements[1]*=o,ne.elements[2]*=o,ne.elements[4]*=l,ne.elements[5]*=l,ne.elements[6]*=l,ne.elements[8]*=h,ne.elements[9]*=h,ne.elements[10]*=h,e.setFromRotationMatrix(ne),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=en,c=!1){let o=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),g,m;if(c)g=s/(r-s),m=r*s/(r-s);else if(a===en)g=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===Qi)g=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=d,o[12]=0,o[1]=0,o[5]=h,o[9]=u,o[13]=0,o[2]=0,o[6]=0,o[10]=g,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=en,c=!1){let o=this.elements,l=2/(e-t),h=2/(n-i),d=-(e+t)/(e-t),u=-(n+i)/(n-i),g,m;if(c)g=1/(r-s),m=r/(r-s);else if(a===en)g=-2/(r-s),m=-(r+s)/(r-s);else if(a===Qi)g=-1/(r-s),m=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return o[0]=l,o[4]=0,o[8]=0,o[12]=d,o[1]=0,o[5]=h,o[9]=0,o[13]=u,o[2]=0,o[6]=0,o[10]=g,o[14]=m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Mn=new D,ne=new dt,Ia=new D(0,0,0),Pa=new D(1,1,1),Ne=new D,Li=new D,Vt=new D,co=new dt,lo=new be,Rn=class f{constructor(t=0,e=0,n=0,i=f.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],c=i[1],o=i[5],l=i[9],h=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,o),this._z=0);break;case"YXZ":this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,o)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,o));break;case"YZX":this._z=Math.asin(it(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,o),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-it(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,o),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return co.makeRotationFromQuaternion(t),this.setFromRotationMatrix(co,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lo.setFromEuler(this),this.setFromQuaternion(lo,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},La=0,ho=new D,bn=new be,ve=new dt,Di=new D,Zn=new D,Da=new D,Na=new be,uo=new D(1,0,0),fo=new D(0,1,0),po=new D(0,0,1),mo={type:"added"},Ua={type:"removed"},Sn={type:"childadded",child:null},Ws={type:"childremoved",child:null},Se=class f extends nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:La++}),this.uuid=Fe(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=f.DEFAULT_UP.clone();let t=new D,e=new Rn,n=new be,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new dt},normalMatrix:{value:new Q}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=f.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=f.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.multiply(bn),this}rotateOnWorldAxis(t,e){return bn.setFromAxisAngle(t,e),this.quaternion.premultiply(bn),this}rotateX(t){return this.rotateOnAxis(uo,t)}rotateY(t){return this.rotateOnAxis(fo,t)}rotateZ(t){return this.rotateOnAxis(po,t)}translateOnAxis(t,e){return ho.copy(t).applyQuaternion(this.quaternion),this.position.add(ho.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uo,t)}translateY(t){return this.translateOnAxis(fo,t)}translateZ(t){return this.translateOnAxis(po,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ve.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Di.copy(t):Di.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Zn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ve.lookAt(Zn,Di,this.up):ve.lookAt(Di,Zn,this.up),this.quaternion.setFromRotationMatrix(ve),i&&(ve.extractRotation(i.matrixWorld),bn.setFromRotationMatrix(ve),this.quaternion.premultiply(bn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mo),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ua),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ve.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ve.multiply(t.parent.matrixWorld)),t.applyMatrix4(ve),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mo),Sn.child=t,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,t,Da),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zn,Na,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let o=0,l=c.length;o<l;o++){let h=c[o];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,o=this.material.length;c<o;c++)a.push(s(t.materials,this.material[c]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];i.animations.push(s(t.animations,c))}}if(e){let a=r(t.geometries),c=r(t.materials),o=r(t.textures),l=r(t.images),h=r(t.shapes),d=r(t.skeletons),u=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),l.length>0&&(n.images=l),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){let c=[];for(let o in a){let l=a[o];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Se.DEFAULT_UP=new D(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ie=new D,xe=new D,Gs=new D,_e=new D,wn=new D,Tn=new D,go=new D,qs=new D,Xs=new D,Ys=new D,Zs=new gt,Ks=new gt,Js=new gt,ze=class f{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ie.subVectors(t,e),i.cross(ie);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){ie.subVectors(i,e),xe.subVectors(n,e),Gs.subVectors(t,e);let r=ie.dot(ie),a=ie.dot(xe),c=ie.dot(Gs),o=xe.dot(xe),l=xe.dot(Gs),h=r*o-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(o*c-a*l)*d,g=(r*l-a*c)*d;return s.set(1-u-g,g,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,_e)===null?!1:_e.x>=0&&_e.y>=0&&_e.x+_e.y<=1}static getInterpolation(t,e,n,i,s,r,a,c){return this.getBarycoord(t,e,n,i,_e)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,_e.x),c.addScaledVector(r,_e.y),c.addScaledVector(a,_e.z),c)}static getInterpolatedAttribute(t,e,n,i,s,r){return Zs.setScalar(0),Ks.setScalar(0),Js.setScalar(0),Zs.fromBufferAttribute(t,e),Ks.fromBufferAttribute(t,n),Js.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Zs,s.x),r.addScaledVector(Ks,s.y),r.addScaledVector(Js,s.z),r}static isFrontFacing(t,e,n,i){return ie.subVectors(n,e),xe.subVectors(t,e),ie.cross(xe).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ie.subVectors(this.c,this.b),xe.subVectors(this.a,this.b),ie.cross(xe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return f.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return f.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return f.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return f.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return f.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;wn.subVectors(i,n),Tn.subVectors(s,n),qs.subVectors(t,n);let c=wn.dot(qs),o=Tn.dot(qs);if(c<=0&&o<=0)return e.copy(n);Xs.subVectors(t,i);let l=wn.dot(Xs),h=Tn.dot(Xs);if(l>=0&&h<=l)return e.copy(i);let d=c*h-l*o;if(d<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(n).addScaledVector(wn,r);Ys.subVectors(t,s);let u=wn.dot(Ys),g=Tn.dot(Ys);if(g>=0&&u<=g)return e.copy(s);let m=u*o-c*g;if(m<=0&&o>=0&&g<=0)return a=o/(o-g),e.copy(n).addScaledVector(Tn,a);let p=l*g-u*h;if(p<=0&&h-l>=0&&u-g>=0)return go.subVectors(s,i),a=(h-l)/(h-l+(u-g)),e.copy(i).addScaledVector(go,a);let x=1/(p+m+d);return r=m*x,a=d*x,e.copy(n).addScaledVector(wn,r).addScaledVector(Tn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Io={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ue={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function $s(f,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?f+(t-f)*6*e:e<1/2?t:e<2/3?f+(t-f)*6*(2/3-e):f}var xt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Kt.workingColorSpace){if(t=Ta(t,1),e=it(e,0,1),n=it(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=$s(r,s,t+1/3),this.g=$s(r,s,t),this.b=$s(r,s,t-1/3)}return Kt.colorSpaceToWorking(this,i),this}setStyle(t,e=Jt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Jt){let n=Io[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Me(t.r),this.g=Me(t.g),this.b=Me(t.b),this}copyLinearToSRGB(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Jt){return Kt.workingToColorSpace(It.copy(this),t),Math.round(it(It.r*255,0,255))*65536+Math.round(it(It.g*255,0,255))*256+Math.round(it(It.b*255,0,255))}getHexString(t=Jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(It.copy(this),e);let n=It.r,i=It.g,s=It.b,r=Math.max(n,i,s),a=Math.min(n,i,s),c,o,l=(a+r)/2;if(a===r)c=0,o=0;else{let h=r-a;switch(o=l<=.5?h/(r+a):h/(2-r-a),r){case n:c=(i-s)/h+(i<s?6:0);break;case i:c=(s-n)/h+2;break;case s:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=o,t.l=l,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(It.copy(this),e),t.r=It.r,t.g=It.g,t.b=It.b,t}getStyle(t=Jt){Kt.workingToColorSpace(It.copy(this),t);let e=It.r,n=It.g,i=It.b;return t!==Jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ue),this.setHSL(Ue.h+t,Ue.s+e,Ue.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ue),t.getHSL(Ni);let n=Ds(Ue.h,Ni.h,e),i=Ds(Ue.s,Ni.s,e),s=Ds(Ue.l,Ni.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new xt;xt.NAMES=Io;var za=0,ii=class extends nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:za++}),this.uuid=Fe(),this.name="",this.type="Material",this.blending=er,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ir,this.blendDst=sr,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tn,this.stencilZFail=tn,this.stencilZPass=tn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==Ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ir&&(n.blendSrc=this.blendSrc),this.blendDst!==sr&&(n.blendDst=this.blendDst),this.blendEquation!==nr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==tn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==tn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==tn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let a in s){let c=s[a];delete c.metadata,r.push(c)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ss=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var yt=new D,Ui=new lt,Fa=0,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fa++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ji,this.updateRanges=[],this.gpuType=Er,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ui.fromBufferAttribute(this,e),Ui.applyMatrix3(t),this.setXY(e,Ui.x,Ui.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix3(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix4(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyNormalMatrix(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.transformDirection(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ce(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ot(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ce(e,this.array)),e}setX(t,e){return this.normalized&&(e=ot(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ce(e,this.array)),e}setY(t,e){return this.normalized&&(e=ot(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ce(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ot(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ce(e,this.array)),e}setW(t,e){return this.normalized&&(e=ot(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ji&&(t.usage=this.usage),t}};var rs=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var os=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ft=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},Oa=0,Zt=new dt,js=new Se,An=new D,Ht=new le,Kn=new le,Tt=new D,At=class f extends nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oa++}),this.uuid=Fe(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ro(t)?os:rs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Q().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zt.makeRotationFromQuaternion(t),this.applyMatrix4(Zt),this}rotateX(t){return Zt.makeRotationX(t),this.applyMatrix4(Zt),this}rotateY(t){return Zt.makeRotationY(t),this.applyMatrix4(Zt),this}rotateZ(t){return Zt.makeRotationZ(t),this.applyMatrix4(Zt),this}translate(t,e,n){return Zt.makeTranslation(t,e,n),this.applyMatrix4(Zt),this}scale(t,e,n){return Zt.makeScale(t,e,n),this.applyMatrix4(Zt),this}lookAt(t){return js.lookAt(t),js.updateMatrix(),this.applyMatrix4(js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(An).negate(),this.translate(An.x,An.y,An.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ft(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new le);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ht.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Ht.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Ht.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Ht.min),this.boundingBox.expandByPoint(Ht.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new he);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ht.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];Kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Tt.addVectors(Ht.min,Kn.min),Ht.expandByPoint(Tt),Tt.addVectors(Ht.max,Kn.max),Ht.expandByPoint(Tt)):(Ht.expandByPoint(Kn.min),Ht.expandByPoint(Kn.max))}Ht.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Tt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Tt));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],c=this.morphTargetsRelative;for(let o=0,l=a.count;o<l;o++)Tt.fromBufferAttribute(a,o),c&&(An.fromBufferAttribute(t,o),Tt.add(An)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new D,c[w]=new D;let o=new D,l=new D,h=new D,d=new lt,u=new lt,g=new lt,m=new D,p=new D;function x(w,T,E){o.fromBufferAttribute(n,w),l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,E),d.fromBufferAttribute(s,w),u.fromBufferAttribute(s,T),g.fromBufferAttribute(s,E),l.sub(o),h.sub(o),u.sub(d),g.sub(d);let C=1/(u.x*g.y-g.x*u.y);isFinite(C)&&(m.copy(l).multiplyScalar(g.y).addScaledVector(h,-u.y).multiplyScalar(C),p.copy(h).multiplyScalar(u.x).addScaledVector(l,-g.x).multiplyScalar(C),a[w].add(m),a[T].add(m),a[E].add(m),c[w].add(p),c[T].add(p),c[E].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,T=_.length;w<T;++w){let E=_[w],C=E.start,A=E.count;for(let I=C,N=C+A;I<N;I+=3)x(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let M=new D,v=new D,y=new D,b=new D;function S(w){y.fromBufferAttribute(i,w),b.copy(y);let T=a[w];M.copy(T),M.sub(y.multiplyScalar(y.dot(T))).normalize(),v.crossVectors(b,T);let C=v.dot(c[w])<0?-1:1;r.setXYZW(w,M.x,M.y,M.z,C)}for(let w=0,T=_.length;w<T;++w){let E=_[w],C=E.start,A=E.count;for(let I=C,N=C+A;I<N;I+=3)S(t.getX(I+0)),S(t.getX(I+1)),S(t.getX(I+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,c=new D,o=new D,l=new D,h=new D;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),m=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),o.fromBufferAttribute(n,p),a.add(l),c.add(l),o.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),l.subVectors(r,s),h.subVectors(i,s),l.cross(h),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tt.fromBufferAttribute(t,e),Tt.normalize(),t.setXYZ(e,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function t(a,c){let o=a.array,l=a.itemSize,h=a.normalized,d=new o.constructor(c.length*l),u=0,g=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*l;for(let x=0;x<l;x++)d[g++]=o[u++]}return new Ft(d,l,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new f,n=this.index.array,i=this.attributes;for(let a in i){let c=i[a],o=t(c,n);e.setAttribute(a,o)}let s=this.morphAttributes;for(let a in s){let c=[],o=s[a];for(let l=0,h=o.length;l<h;l++){let d=o[l],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let o=r[a];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(t[o]=c[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let o=n[c];t.data.attributes[c]=o.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],l=[];for(let h=0,d=o.length;h<d;h++){let u=o[h];l.push(u.toJSON(t.data))}l.length>0&&(i[c]=l,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let o in i){let l=i[o];this.setAttribute(o,l.clone(e))}let s=t.morphAttributes;for(let o in s){let l=[],h=s[o];for(let d=0,u=h.length;d<u;d++)l.push(h[d].clone(e));this.morphAttributes[o]=l}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let o=0,l=r.length;o<l;o++){let h=r[o];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vo=new dt,je=new ns,zi=new he,xo=new D,Fi=new D,Oi=new D,Bi=new D,Qs=new D,ki=new D,_o=new D,Vi=new D,Pt=class extends Se{constructor(t=new At,e=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){ki.set(0,0,0);for(let c=0,o=s.length;c<o;c++){let l=a[c],h=s[c];l!==0&&(Qs.fromBufferAttribute(h,t),r?ki.addScaledVector(Qs,l):ki.addScaledVector(Qs.sub(e),l))}e.add(ki)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere),zi.applyMatrix4(s),je.copy(t.ray).recast(t.near),!(zi.containsPoint(je.origin)===!1&&(je.intersectSphere(zi,xo)===null||je.origin.distanceToSquared(xo)>(t.far-t.near)**2))&&(vo.copy(s).invert(),je.copy(t.ray).applyMatrix4(vo),!(n.boundingBox!==null&&je.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,je)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,o=s.attributes.uv,l=s.attributes.uv1,h=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,m=d.length;g<m;g++){let p=d[g],x=r[p.materialIndex],_=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=_,y=M;v<y;v+=3){let b=a.getX(v),S=a.getX(v+1),w=a.getX(v+2);i=Hi(this,x,t,n,o,l,h,b,S,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=g,x=m;p<x;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);i=Hi(this,r,t,n,o,l,h,_,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,m=d.length;g<m;g++){let p=d[g],x=r[p.materialIndex],_=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let v=_,y=M;v<y;v+=3){let b=v,S=v+1,w=v+2;i=Hi(this,x,t,n,o,l,h,b,S,w),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let p=g,x=m;p<x;p+=3){let _=p,M=p+1,v=p+2;i=Hi(this,r,t,n,o,l,h,_,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Ba(f,t,e,n,i,s,r,a){let c;if(t.side===To?c=n.intersectTriangle(r,s,i,!0,a):c=n.intersectTriangle(i,s,r,t.side===Ji,a),c===null)return null;Vi.copy(a),Vi.applyMatrix4(f.matrixWorld);let o=e.ray.origin.distanceTo(Vi);return o<e.near||o>e.far?null:{distance:o,point:Vi.clone(),object:f}}function Hi(f,t,e,n,i,s,r,a,c,o){f.getVertexPosition(a,Fi),f.getVertexPosition(c,Oi),f.getVertexPosition(o,Bi);let l=Ba(f,t,e,n,Fi,Oi,Bi,_o);if(l){let h=new D;ze.getBarycoord(_o,Fi,Oi,Bi,h),i&&(l.uv=ze.getInterpolatedAttribute(i,a,c,o,h,new lt)),s&&(l.uv1=ze.getInterpolatedAttribute(s,a,c,o,h,new lt)),r&&(l.normal=ze.getInterpolatedAttribute(r,a,c,o,h,new D),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let d={a,b:c,c:o,normal:new D,materialIndex:0};ze.getNormal(Fi,Oi,Bi,d.normal),l.face=d,l.barycoord=h}return l}function Rr(f){let t={};for(let e in f){t[e]={};for(let n in f[e]){let i=f[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Nt(f){let t={};for(let e=0;e<f.length;e++){let n=Rr(f[e]);for(let i in n)t[i]=n[i]}return t}function ka(f){let t=[];for(let e=0;e<f.length;e++)t.push(f[e].clone());return t}var Va=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ha=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Va,this.fragmentShader=Ha,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rr(t.uniforms),this.uniformsGroups=ka(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}};var Be=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}};var sn=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ji,this.updateRanges=[],this.version=0,this.uuid=Fe()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fe()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dt=new D,rn=class f{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dt.fromBufferAttribute(this,e),Dt.applyMatrix4(t),this.setXYZ(e,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dt.fromBufferAttribute(this,e),Dt.applyNormalMatrix(t),this.setXYZ(e,Dt.x,Dt.y,Dt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dt.fromBufferAttribute(this,e),Dt.transformDirection(t),this.setXYZ(e,Dt.x,Dt.y,Dt.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ce(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ot(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ot(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ot(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ot(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ot(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ce(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ce(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ce(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ce(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array),i=ot(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ot(e,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Ft(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new f(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var In=class extends Oe{constructor(t=null,e=1,n=1,i,s,r,a,c,o=or,l=or,h,d){super(null,r,a,c,o,l,i,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ue=class extends Ft{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},En=new dt,yo=new dt,Wi=[],Mo=new le,Wa=new dt,Jn=new Pt,$n=new he,ke=class extends Pt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ue(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wa)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new le),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,En),Mo.copy(t.boundingBox).applyMatrix4(En),this.boundingBox.union(Mo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new he),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,En),$n.copy(t.boundingSphere).applyMatrix4(En),this.boundingSphere.union($n)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Jn.geometry=this.geometry,Jn.material=this.material,Jn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$n.copy(this.boundingSphere),$n.applyMatrix4(n),t.ray.intersectsSphere($n)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,En),yo.multiplyMatrices(n,En),Jn.matrixWorld=yo,Jn.raycast(t,Wi);for(let r=0,a=Wi.length;r<a;r++){let c=Wi[r];c.instanceId=s,c.object=this,e.push(c)}Wi.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ue(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new In(new Float32Array(i*this.count),i,this.count,Co,Er));let s=this.morphTexture.source.data.data,r=0;for(let o=0;o<n.length;o++)r+=n[o];let a=this.geometry.morphTargetsRelative?1:1-r,c=i*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},tr=new D,Ga=new D,qa=new Q,ye=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=tr.subVectors(n,e).cross(Ga.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(tr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qa.getNormalMatrix(t),i=this.coplanarPoint(tr).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qe=new he,Xa=new lt(.5,.5),Gi=new D,Pn=class{constructor(t=new ye,e=new ye,n=new ye,i=new ye,s=new ye,r=new ye){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=en,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],c=s[2],o=s[3],l=s[4],h=s[5],d=s[6],u=s[7],g=s[8],m=s[9],p=s[10],x=s[11],_=s[12],M=s[13],v=s[14],y=s[15];if(i[0].setComponents(o-r,u-l,x-g,y-_).normalize(),i[1].setComponents(o+r,u+l,x+g,y+_).normalize(),i[2].setComponents(o+a,u+h,x+m,y+M).normalize(),i[3].setComponents(o-a,u-h,x-m,y-M).normalize(),n)i[4].setComponents(c,d,p,v).normalize(),i[5].setComponents(o-c,u-d,x-p,y-v).normalize();else if(i[4].setComponents(o-c,u-d,x-p,y-v).normalize(),e===en)i[5].setComponents(o+c,u+d,x+p,y+v).normalize();else if(e===Qi)i[5].setComponents(c,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qe.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qe.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qe)}intersectsSprite(t){Qe.center.set(0,0,0);let e=Xa.distanceTo(t.center);return Qe.radius=.7071067811865476+e,Qe.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qe)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Gi.x=i.normal.x>0?t.max.x:t.min.x,Gi.y=i.normal.y>0?t.max.y:t.min.y,Gi.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Gi)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ri=class extends Oe{constructor(t,e,n,i,s,r,a,c,o){super(t,e,n,i,s,r,a,c,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};function Ya(f,t,e=2){let n=t&&t.length,i=n?t[0]*e:f.length,s=Po(f,0,i,e,!0),r=[];if(!s||s.next===s.prev)return r;let a,c,o;if(n&&(s=ja(f,t,s,e)),f.length>80*e){a=1/0,c=1/0;let l=-1/0,h=-1/0;for(let d=e;d<i;d+=e){let u=f[d],g=f[d+1];u<a&&(a=u),g<c&&(c=g),u>l&&(l=u),g>h&&(h=g)}o=Math.max(l-a,h-c),o=o!==0?32767/o:0}return oi(s,r,e,a,c,o,0),r}function Po(f,t,e,n,i){let s;if(i===lc(f,t,e,n)>0)for(let r=t;r<e;r+=n)s=bo(r/n|0,f[r],f[r+1],s);else for(let r=e-n;r>=t;r-=n)s=bo(r/n|0,f[r],f[r+1],s);return s&&Ln(s,s.next)&&(ci(s),s=s.next),s}function on(f,t){if(!f)return f;t||(t=f);let e=f,n;do if(n=!1,!e.steiner&&(Ln(e,e.next)||mt(e.prev,e,e.next)===0)){if(ci(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function oi(f,t,e,n,i,s,r){if(!f)return;!r&&s&&ic(f,n,i,s);let a=f;for(;f.prev!==f.next;){let c=f.prev,o=f.next;if(s?Ka(f,n,i,s):Za(f)){t.push(c.i,f.i,o.i),ci(f),f=o.next,a=o.next;continue}if(f=o,f===a){r?r===1?(f=Ja(on(f),t),oi(f,t,e,n,i,s,2)):r===2&&$a(f,t,e,n,i,s):oi(on(f),t,e,n,i,s,1);break}}}function Za(f){let t=f.prev,e=f,n=f.next;if(mt(t,e,n)>=0)return!1;let i=t.x,s=e.x,r=n.x,a=t.y,c=e.y,o=n.y,l=Math.min(i,s,r),h=Math.min(a,c,o),d=Math.max(i,s,r),u=Math.max(a,c,o),g=n.next;for(;g!==t;){if(g.x>=l&&g.x<=d&&g.y>=h&&g.y<=u&&Qn(i,a,s,c,r,o,g.x,g.y)&&mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ka(f,t,e,n){let i=f.prev,s=f,r=f.next;if(mt(i,s,r)>=0)return!1;let a=i.x,c=s.x,o=r.x,l=i.y,h=s.y,d=r.y,u=Math.min(a,c,o),g=Math.min(l,h,d),m=Math.max(a,c,o),p=Math.max(l,h,d),x=mr(u,g,t,e,n),_=mr(m,p,t,e,n),M=f.prevZ,v=f.nextZ;for(;M&&M.z>=x&&v&&v.z<=_;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Qn(a,l,c,h,o,d,M.x,M.y)&&mt(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=m&&v.y>=g&&v.y<=p&&v!==i&&v!==r&&Qn(a,l,c,h,o,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=x;){if(M.x>=u&&M.x<=m&&M.y>=g&&M.y<=p&&M!==i&&M!==r&&Qn(a,l,c,h,o,d,M.x,M.y)&&mt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=m&&v.y>=g&&v.y<=p&&v!==i&&v!==r&&Qn(a,l,c,h,o,d,v.x,v.y)&&mt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ja(f,t){let e=f;do{let n=e.prev,i=e.next.next;!Ln(n,i)&&Do(n,e,e.next,i)&&ai(n,i)&&ai(i,n)&&(t.push(n.i,e.i,i.i),ci(e),ci(e.next),e=f=i),e=e.next}while(e!==f);return on(e)}function $a(f,t,e,n,i,s){let r=f;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&oc(r,a)){let c=No(r,a);r=on(r,r.next),c=on(c,c.next),oi(r,t,e,n,i,s,0),oi(c,t,e,n,i,s,0);return}a=a.next}r=r.next}while(r!==f)}function ja(f,t,e,n){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s]*n,c=s<r-1?t[s+1]*n:f.length,o=Po(f,a,c,n,!1);o===o.next&&(o.steiner=!0),i.push(rc(o))}i.sort(Qa);for(let s=0;s<i.length;s++)e=tc(i[s],e);return e}function Qa(f,t){let e=f.x-t.x;if(e===0&&(e=f.y-t.y,e===0)){let n=(f.next.y-f.y)/(f.next.x-f.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function tc(f,t){let e=ec(f,t);if(!e)return t;let n=No(e,f);return on(n,n.next),on(e,e.next)}function ec(f,t){let e=t,n=f.x,i=f.y,s=-1/0,r;if(Ln(f,e))return e;do{if(Ln(f,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let h=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;let a=r,c=r.x,o=r.y,l=1/0;e=r;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Lo(i<o?n:s,i,c,o,i<o?s:n,i,e.x,e.y)){let h=Math.abs(i-e.y)/(n-e.x);ai(e,f)&&(h<l||h===l&&(e.x>r.x||e.x===r.x&&nc(r,e)))&&(r=e,l=h)}e=e.next}while(e!==a);return r}function nc(f,t){return mt(f.prev,f,t.prev)<0&&mt(t.next,f,f.next)<0}function ic(f,t,e,n){let i=f;do i.z===0&&(i.z=mr(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==f);i.prevZ.nextZ=null,i.prevZ=null,sc(i)}function sc(f){let t,e=1;do{let n=f,i;f=null;let s=null;for(t=0;n;){t++;let r=n,a=0;for(let o=0;o<e&&(a++,r=r.nextZ,!!r);o++);let c=e;for(;a>0||c>0&&r;)a!==0&&(c===0||!r||n.z<=r.z)?(i=n,n=n.nextZ,a--):(i=r,r=r.nextZ,c--),s?s.nextZ=i:f=i,i.prevZ=s,s=i;n=r}s.nextZ=null,e*=2}while(t>1);return f}function mr(f,t,e,n,i){return f=(f-e)*i|0,t=(t-n)*i|0,f=(f|f<<8)&16711935,f=(f|f<<4)&252645135,f=(f|f<<2)&858993459,f=(f|f<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,f|t<<1}function rc(f){let t=f,e=f;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==f);return e}function Lo(f,t,e,n,i,s,r,a){return(i-r)*(t-a)>=(f-r)*(s-a)&&(f-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(s-a)>=(i-r)*(n-a)}function Qn(f,t,e,n,i,s,r,a){return!(f===r&&t===a)&&Lo(f,t,e,n,i,s,r,a)}function oc(f,t){return f.next.i!==t.i&&f.prev.i!==t.i&&!ac(f,t)&&(ai(f,t)&&ai(t,f)&&cc(f,t)&&(mt(f.prev,f,t.prev)||mt(f,t.prev,t))||Ln(f,t)&&mt(f.prev,f,f.next)>0&&mt(t.prev,t,t.next)>0)}function mt(f,t,e){return(t.y-f.y)*(e.x-t.x)-(t.x-f.x)*(e.y-t.y)}function Ln(f,t){return f.x===t.x&&f.y===t.y}function Do(f,t,e,n){let i=Xi(mt(f,t,e)),s=Xi(mt(f,t,n)),r=Xi(mt(e,n,f)),a=Xi(mt(e,n,t));return!!(i!==s&&r!==a||i===0&&qi(f,e,t)||s===0&&qi(f,n,t)||r===0&&qi(e,f,n)||a===0&&qi(e,t,n))}function qi(f,t,e){return t.x<=Math.max(f.x,e.x)&&t.x>=Math.min(f.x,e.x)&&t.y<=Math.max(f.y,e.y)&&t.y>=Math.min(f.y,e.y)}function Xi(f){return f>0?1:f<0?-1:0}function ac(f,t){let e=f;do{if(e.i!==f.i&&e.next.i!==f.i&&e.i!==t.i&&e.next.i!==t.i&&Do(e,e.next,f,t))return!0;e=e.next}while(e!==f);return!1}function ai(f,t){return mt(f.prev,f,f.next)<0?mt(f,t,f.next)>=0&&mt(f,f.prev,t)>=0:mt(f,t,f.prev)<0||mt(f,f.next,t)<0}function cc(f,t){let e=f,n=!1,i=(f.x+t.x)/2,s=(f.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&i<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==f);return n}function No(f,t){let e=gr(f.i,f.x,f.y),n=gr(t.i,t.x,t.y),i=f.next,s=t.prev;return f.next=t,t.prev=f,e.next=i,i.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function bo(f,t,e,n){let i=gr(f,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ci(f){f.next.prev=f.prev,f.prev.next=f.next,f.prevZ&&(f.prevZ.nextZ=f.nextZ),f.nextZ&&(f.nextZ.prevZ=f.prevZ)}function gr(f,t,e){return{i:f,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lc(f,t,e,n){let i=0;for(let s=t,r=e-n;s<e;s+=n)i+=(f[r]-f[s])*(f[s+1]+f[r+1]),r=s;return i}var vr=class{static triangulate(t,e,n=2){return Ya(t,e,n)}},we=class f{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return f.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];So(t),wo(n,t);let r=t.length;e.forEach(So);for(let c=0;c<e.length;c++)i.push(r),r+=e[c].length,wo(n,e[c]);let a=vr.triangulate(n,i);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function So(f){let t=f.length;t>2&&f[t-1].equals(f[0])&&f.pop()}function wo(f,t){for(let e=0;e<t.length;e++)f.push(t[e].x),f.push(t[e].y)}function Yi(f,t){return!f||f.constructor===t?f:typeof t.BYTES_PER_ELEMENT=="number"?new t(f):Array.prototype.slice.call(f)}function hc(f){return ArrayBuffer.isView(f)&&!(f instanceof DataView)}var an=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},as=class extends an{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ar,endingEnd:ar}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],c=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case cr:s=t,a=2*e-n;break;case lr:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cr:r=t,c=2*n-e;break;case lr:r=1,c=n+i[1]-i[0];break;default:r=t-1,c=e}let o=(n-e)*.5,l=this.valueSize;this._weightPrev=o/(e-a),this._weightNext=o/(c-n),this._offsetPrev=s*l,this._offsetNext=r*l}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,o=c-a,l=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(i-e),m=g*g,p=m*g,x=-d*p+2*d*m-d*g,_=(1+d)*p+(-1.5-2*d)*m+(-.5+d)*g+1,M=(-1-u)*p+(1.5+u)*m+.5*g,v=u*p-u*m;for(let y=0;y!==a;++y)s[y]=x*r[l+y]+_*r[o+y]+M*r[c+y]+v*r[h+y];return s}},cs=class extends an{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,o=c-a,l=(n-e)/(i-e),h=1-l;for(let d=0;d!==a;++d)s[d]=r[o+d]*h+r[c+d]*l;return s}},ls=class extends an{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Yi(e,this.TimeBufferType),this.values=Yi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Yi(t.times,Array),values:Yi(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ls(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cs(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new as(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ni:e=this.InterpolantFactoryMethodDiscrete;break;case $i:e=this.InterpolantFactoryMethodLinear;break;case Zi:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ni;case this.InterpolantFactoryMethodLinear:return $i;case this.InterpolantFactoryMethodSmooth:return Zi}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(i!==void 0&&hc(i))for(let a=0,c=i.length;a!==c;++a){let o=i[a];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Zi,s=t.length-1,r=1;for(let a=1;a<s;++a){let c=!1,o=t[a],l=t[a+1];if(o!==l&&(a!==1||o!==t[0]))if(i)c=!0;else{let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let m=e[h+g];if(m!==e[d+g]||m!==e[u+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)e[d+u]=e[h+u]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,c=r*n,o=0;o!==n;++o)e[c+o]=e[a+o];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Wt.prototype.ValueTypeName="";Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=$i;var Ve=class extends Wt{constructor(t,e,n){super(t,e,n)}};Ve.prototype.ValueTypeName="bool";Ve.prototype.ValueBufferType=Array;Ve.prototype.DefaultInterpolation=ni;Ve.prototype.InterpolantFactoryMethodLinear=void 0;Ve.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}};hs.prototype.ValueTypeName="color";var us=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}};us.prototype.ValueTypeName="number";var fs=class extends an{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(i-e),o=t*a;for(let l=o+a;o!==l;o+=4)be.slerpFlat(s,0,r,o-a,r,o,c);return s}},li=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new fs(this.times,this.values,this.getValueSize(),t)}};li.prototype.ValueTypeName="quaternion";li.prototype.InterpolantFactoryMethodSmooth=void 0;var He=class extends Wt{constructor(t,e,n){super(t,e,n)}};He.prototype.ValueTypeName="string";He.prototype.ValueBufferType=Array;He.prototype.DefaultInterpolation=ni;He.prototype.InterpolantFactoryMethodLinear=void 0;He.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Wt{constructor(t,e,n,i){super(t,e,n,i)}};ds.prototype.ValueTypeName="vector";var ps=class{constructor(t,e,n){let i=this,s=!1,r=0,a=0,c,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(l){a++,s===!1&&i.onStart!==void 0&&i.onStart(l,r,a),s=!0},this.itemEnd=function(l){r++,i.onProgress!==void 0&&i.onProgress(l,r,a),r===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,h){return o.push(l,h),this},this.removeHandler=function(l){let h=o.indexOf(l);return h!==-1&&o.splice(h,2),this},this.getHandler=function(l){for(let h=0,d=o.length;h<d;h+=2){let u=o[h],g=o[h+1];if(u.global&&(u.lastIndex=0),u.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Uo=new ps,ms=class{constructor(t){this.manager=t!==void 0?t:Uo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ms.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ir="\\[\\]\\.:\\/",uc=new RegExp("["+Ir+"]","g"),Pr="[^"+Ir+"]",fc="[^"+Ir.replace("\\.","")+"]",dc=/((?:WC+[\/:])*)/.source.replace("WC",Pr),pc=/(WCOD+)?/.source.replace("WCOD",fc),mc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pr),gc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pr),vc=new RegExp("^"+dc+pc+mc+gc+"$"),xc=["material","materials","bones","map"],xr=class{constructor(t,e,n){let i=n||ut.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ut=class f{constructor(t,e,n){this.path=e,this.parsedPath=n||f.parseTrackName(e),this.node=f.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new f.Composite(t,e,n):new f(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uc,"")}static parseTrackName(t){let e=vc.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);xc.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=f.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===o){o=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let r=t[i];if(r===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=xr;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nf=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var _c=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yc=`#ifdef USE_ALPHAHASH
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
#endif`,Mc=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bc=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sc=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wc=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tc=`#ifdef USE_AOMAP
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
#endif`,Ac=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ec=`#ifdef USE_BATCHING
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
#endif`,Cc=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rc=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ic=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pc=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lc=`#ifdef USE_IRIDESCENCE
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
#endif`,Dc=`#ifdef USE_BUMPMAP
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
#endif`,Nc=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Uc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zc=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fc=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Oc=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kc=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vc=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hc=`#define PI 3.141592653589793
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
} // validated`,Wc=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Gc=`vec3 transformedNormal = objectNormal;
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
#endif`,qc=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xc=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yc=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zc=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kc="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jc=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$c=`#ifdef USE_ENVMAP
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
#endif`,jc=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qc=`#ifdef USE_ENVMAP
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
#endif`,tl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,el=`#ifdef USE_ENVMAP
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
#endif`,nl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,il=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ol=`#ifdef USE_GRADIENTMAP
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
}`,al=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cl=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ll=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hl=`uniform bool receiveShadow;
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
#endif`,ul=`#ifdef USE_ENVMAP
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
#endif`,fl=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pl=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ml=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gl=`PhysicalMaterial material;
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
#endif`,vl=`struct PhysicalMaterial {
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
}`,xl=`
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
#endif`,_l=`#if defined( RE_IndirectDiffuse )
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
#endif`,yl=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ml=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bl=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wl=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tl=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Al=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,El=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cl=`#if defined( USE_POINTS_UV )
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
#endif`,Rl=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Il=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pl=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ll=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dl=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nl=`#ifdef USE_MORPHTARGETS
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
#endif`,Ul=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zl=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fl=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ol=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bl=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kl=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vl=`#ifdef USE_NORMALMAP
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
#endif`,Hl=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wl=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gl=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ql=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xl=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yl=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zl=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kl=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jl=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$l=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jl=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ql=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,th=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eh=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ih=`float getShadowMask() {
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
}`,sh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rh=`#ifdef USE_SKINNING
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
#endif`,oh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ah=`#ifdef USE_SKINNING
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
#endif`,ch=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lh=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uh=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fh=`#ifdef USE_TRANSMISSION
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
#endif`,dh=`#ifdef USE_TRANSMISSION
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
#endif`,ph=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_h=`uniform sampler2D t2D;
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
}`,yh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mh=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wh=`#include <common>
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
}`,Th=`#if DEPTH_PACKING == 3200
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
}`,Ah=`#define DISTANCE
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
}`,Eh=`#define DISTANCE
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
}`,Ch=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ih=`uniform float scale;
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
}`,Ph=`uniform vec3 diffuse;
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
}`,Lh=`#include <common>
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
}`,Dh=`uniform vec3 diffuse;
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
}`,Nh=`#define LAMBERT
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
}`,Uh=`#define LAMBERT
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
}`,zh=`#define MATCAP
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
}`,Fh=`#define MATCAP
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
}`,Oh=`#define NORMAL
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
}`,Bh=`#define NORMAL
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
}`,kh=`#define PHONG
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
}`,Vh=`#define PHONG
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
}`,Hh=`#define STANDARD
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
}`,Wh=`#define STANDARD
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
}`,Gh=`#define TOON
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
}`,qh=`#define TOON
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
}`,Xh=`uniform float size;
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
}`,Yh=`uniform vec3 diffuse;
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
}`,Zh=`#include <common>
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
}`,Kh=`uniform vec3 color;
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
}`,Jh=`uniform float rotation;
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
}`,$h=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:_c,alphahash_pars_fragment:yc,alphamap_fragment:Mc,alphamap_pars_fragment:bc,alphatest_fragment:Sc,alphatest_pars_fragment:wc,aomap_fragment:Tc,aomap_pars_fragment:Ac,batching_pars_vertex:Ec,batching_vertex:Cc,begin_vertex:Rc,beginnormal_vertex:Ic,bsdfs:Pc,iridescence_fragment:Lc,bumpmap_pars_fragment:Dc,clipping_planes_fragment:Nc,clipping_planes_pars_fragment:Uc,clipping_planes_pars_vertex:zc,clipping_planes_vertex:Fc,color_fragment:Oc,color_pars_fragment:Bc,color_pars_vertex:kc,color_vertex:Vc,common:Hc,cube_uv_reflection_fragment:Wc,defaultnormal_vertex:Gc,displacementmap_pars_vertex:qc,displacementmap_vertex:Xc,emissivemap_fragment:Yc,emissivemap_pars_fragment:Zc,colorspace_fragment:Kc,colorspace_pars_fragment:Jc,envmap_fragment:$c,envmap_common_pars_fragment:jc,envmap_pars_fragment:Qc,envmap_pars_vertex:tl,envmap_physical_pars_fragment:ul,envmap_vertex:el,fog_vertex:nl,fog_pars_vertex:il,fog_fragment:sl,fog_pars_fragment:rl,gradientmap_pars_fragment:ol,lightmap_pars_fragment:al,lights_lambert_fragment:cl,lights_lambert_pars_fragment:ll,lights_pars_begin:hl,lights_toon_fragment:fl,lights_toon_pars_fragment:dl,lights_phong_fragment:pl,lights_phong_pars_fragment:ml,lights_physical_fragment:gl,lights_physical_pars_fragment:vl,lights_fragment_begin:xl,lights_fragment_maps:_l,lights_fragment_end:yl,logdepthbuf_fragment:Ml,logdepthbuf_pars_fragment:bl,logdepthbuf_pars_vertex:Sl,logdepthbuf_vertex:wl,map_fragment:Tl,map_pars_fragment:Al,map_particle_fragment:El,map_particle_pars_fragment:Cl,metalnessmap_fragment:Rl,metalnessmap_pars_fragment:Il,morphinstance_vertex:Pl,morphcolor_vertex:Ll,morphnormal_vertex:Dl,morphtarget_pars_vertex:Nl,morphtarget_vertex:Ul,normal_fragment_begin:zl,normal_fragment_maps:Fl,normal_pars_fragment:Ol,normal_pars_vertex:Bl,normal_vertex:kl,normalmap_pars_fragment:Vl,clearcoat_normal_fragment_begin:Hl,clearcoat_normal_fragment_maps:Wl,clearcoat_pars_fragment:Gl,iridescence_pars_fragment:ql,opaque_fragment:Xl,packing:Yl,premultiplied_alpha_fragment:Zl,project_vertex:Kl,dithering_fragment:Jl,dithering_pars_fragment:$l,roughnessmap_fragment:jl,roughnessmap_pars_fragment:Ql,shadowmap_pars_fragment:th,shadowmap_pars_vertex:eh,shadowmap_vertex:nh,shadowmask_pars_fragment:ih,skinbase_vertex:sh,skinning_pars_vertex:rh,skinning_vertex:oh,skinnormal_vertex:ah,specularmap_fragment:ch,specularmap_pars_fragment:lh,tonemapping_fragment:hh,tonemapping_pars_fragment:uh,transmission_fragment:fh,transmission_pars_fragment:dh,uv_pars_fragment:ph,uv_pars_vertex:mh,uv_vertex:gh,worldpos_vertex:vh,background_vert:xh,background_frag:_h,backgroundCube_vert:yh,backgroundCube_frag:Mh,cube_vert:bh,cube_frag:Sh,depth_vert:wh,depth_frag:Th,distanceRGBA_vert:Ah,distanceRGBA_frag:Eh,equirect_vert:Ch,equirect_frag:Rh,linedashed_vert:Ih,linedashed_frag:Ph,meshbasic_vert:Lh,meshbasic_frag:Dh,meshlambert_vert:Nh,meshlambert_frag:Uh,meshmatcap_vert:zh,meshmatcap_frag:Fh,meshnormal_vert:Oh,meshnormal_frag:Bh,meshphong_vert:kh,meshphong_frag:Vh,meshphysical_vert:Hh,meshphysical_frag:Wh,meshtoon_vert:Gh,meshtoon_frag:qh,points_vert:Xh,points_frag:Yh,shadow_vert:Zh,shadow_frag:Kh,sprite_vert:Jh,sprite_frag:$h},H={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Q}},envmap:{envMap:{value:null},envMapRotation:{value:new Q},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Q},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0},uvTransform:{value:new Q}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Q},alphaMap:{value:null},alphaMapTransform:{value:new Q},alphaTest:{value:0}}},zo={basic:{uniforms:Nt([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Nt([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new xt(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Nt([H.common,H.specularmap,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.fog,H.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Nt([H.common,H.envmap,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.roughnessmap,H.metalnessmap,H.fog,H.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Nt([H.common,H.aomap,H.lightmap,H.emissivemap,H.bumpmap,H.normalmap,H.displacementmap,H.gradientmap,H.fog,H.lights,{emissive:{value:new xt(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Nt([H.common,H.bumpmap,H.normalmap,H.displacementmap,H.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Nt([H.points,H.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Nt([H.common,H.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Nt([H.common,H.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Nt([H.common,H.bumpmap,H.normalmap,H.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Nt([H.sprite,H.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Q}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Nt([H.common,H.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Nt([H.lights,H.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};zo.physical={uniforms:Nt([zo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Q},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Q},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Q},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Q},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Q},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Q},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Q}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var cn=(1+Math.sqrt(5))/2,Nn=1/cn,i1=[new D(-cn,Nn,0),new D(cn,Nn,0),new D(-Nn,0,cn),new D(Nn,0,cn),new D(0,cn,-Nn),new D(0,cn,Nn),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];var s1=new Float32Array(16),r1=new Float32Array(9),o1=new Float32Array(4);var a1={[_r]:yr,[Mr]:wr,[br]:Tr,[ti]:Sr,[yr]:_r,[wr]:Mr,[Tr]:br,[Sr]:ti};var L=.2,jh=120,Gt=240,ui=jh*L,Z=Gt*L,Lr=2.7;var Un=120,h1=Un*Z,zn=-120,u1=(zn+1)*Z,ln=1.15,Te=Lr*ln,Fn=-190,f1=Fn*Z;var Dr=200,d1=Dr*Z;function vt(f,t,e,n){let i=(f|0)^2654435769;return i=Math.imul(i^i>>>16,2246822507),i^=Math.imul((t|0)+668265263,3266489909),i=Math.imul(i^i>>>13,2654435761),i^=Math.imul((e|0)+374761393,2246822519),i=Math.imul(i^i>>>15,3266489917),i^=Math.imul((n|0)+625341585,668265263),i=Math.imul(i^i>>>13,374761393),(i^i>>>16)>>>0}function Ot(f,t,e,n){let i=vt(f,t,e,n),s=function(){i=i+1831565813|0;let r=Math.imul(i^i>>>15,1|i);return r=r+Math.imul(r^r>>>7,61|r)^r,((r^r>>>14)>>>0)/4294967296};return s.int=(r,a)=>r+Math.floor(s()*(a-r+1)),s.pick=r=>r[Math.floor(s()*r.length)],s.chance=r=>s()<r,s}var ct=24,se=10,Ur=13,_s=6.6;var zr=[[54,67],[174,187]],di=[{z0:1,z1:53,door:53,n:0,c:0},{z0:68,z1:120,door:67,n:2,c:0},{z0:121,z1:173,door:173,n:0,c:1},{z0:188,z1:240,door:187,n:2,c:1}],ko=f=>f<=zn&&f>=Fn,Vo=(f,...t)=>vt(f,...t)/4294967296,On=new Map,tu=(f,t)=>[Ho(f,Math.floor((t+4)/Fr))].some(e=>e.lx===t||e.lx2===t)?2:1+vt(f,t,5051)%8,Fr=16;var eu=8,Nr=6,M1=Nr*Gt*L,fi=new Map;function Ho(f,t){let e=f+":"+t,n=fi.get(e);if(!n){let i=Ot(f,t,5049);n={i:t,x0:t*Fr,w:i.int(4,6),d:i.int(2,4)},n.lx=n.x0+Math.floor(n.w/2),n.lz=Math.floor(n.d/2),n.lx2=n.x0,n.lz2=(n.lz+Math.floor(n.d/2))%n.d,n.dim=[0,0,0,0,0,0,0,0].map((s,r)=>r===0||r===7?0:i()<.22?1:0),n.gold=i.int(1,5),fi.set(e,n),fi.size>60&&fi.delete(fi.keys().next().value)}return n}function Wo(f,t,e){let n=Math.floor((zn-1-e)/Nr);if(n<0||n>=eu)return null;let i=Ho(f,Math.floor((t+4)/Fr)),s=zn-1-n*Nr,r=s-i.d+1;return t>=i.x0&&t<i.x0+i.w&&e>=r&&e<=s?{...i,f:n,z0:r,z1:s,li:t===i.lx2&&e===r+i.lz2?1:0,lift:t===i.lx&&e===r+i.lz||t===i.lx2&&e===r+i.lz2}:null}function Go(f,t,e,n,i,s,r,a){let c=null,o=1e9;for(let[g,m]of[[f.lx,f.z0+f.lz],[f.lx2,f.z0+f.lz2]]){let p=Math.abs(g*Gt+60-t*Gt-i)+Math.abs(m*Gt+120-e*Gt-s);p<o&&(o=p,c=[g,m])}let l=n*ct+12,h=c[0]-t,d=(c[1]-e)*Gt+120-s,u=(g,m)=>{let p=g*r+m*a;return p>0?0:p<0?1:g*a-m*r>0?2:3};if(r){if(h)return u(Math.sign(h),0);let g=l-i;return Math.abs(g)<36&&g*r>0?u(0,Math.sign(d)):u(Math.sign(g),0)}return h?a<0&&s<54&&e===f.z0||a>0&&s>187&&e===f.z1?1:u(Math.sign(h),0):Math.abs(d)<30?u(-1,0):u(0,Math.sign(d))}function nu(f,t,e){let n=Vo(f,t,e,5052),i=Wo(f,t,e);return i?i.lift?i.f===0?"lobby":"rooms":n<.22?"ball":n<.46?"lounge":"rooms":"none"}function Bn(f,t,e){let n=f+":"+t+":"+e,i=On.get(n);if(i)return i;let s=Ot(f,t,e,5053),r=nu(f,t,e),a=tu(f,t),c=Wo(f,t,e);if(i={bx:t,bz:e,kind:r,c:a,S:c,rooms:[],keys:[],hall:null,exits:[],lifts:[],nums:c?(c.f+1)*1e3+(t-c.x0+(e-c.z0)*c.w)*40:0,lift:c&&c.lift,dim:c?c.dim[c.f]:0},!c)return i.none=1,On.set(n,i),i;i.west=t===c.x0,i.east=t===c.x0+c.w-1,i.north=e===c.z0,i.south=e===c.z1;let o=-1,l=-1;r==="lobby"?(o=2,l=10):r!=="rooms"&&(a>=5?(o=a-5,l=a):(o=a+1,l=a+6),o=Math.max(0,o),l=Math.min(se,l)),o>=0&&(i.hall={s:o,e:l,x0:o*ct+1,x1:l*ct,z0:68,z1:173,kind:r}),i.hall&&r!=="lobby"&&(i.hall.lock=r==="ball"||s()<.5?1:0,i.hall.gate=o+1+Math.floor(s()*(l-o-2)),i.hall.side=s()<.5?0:1,i.hall.num=r==="ball"?"ballroom":"lounge");let h=0,d=Math.floor(s()*4),u=s()<.55||r==="lobby"?s()<.5?0:3:-1,g=a>=5?Math.floor(s()*(a-1)):a+1+Math.floor(s()*(8-a));di.forEach((m,p)=>{let x=0;for(let _=0;_<se;_++){if(h++,_===a||i.lift&&_===1&&(p===1||p===2)||i.hall&&(p===1||p===2)&&_>=o&&_<l)continue;let M=i.nums+p*10+_+1;if(x>0){x--;continue}if(p===u&&_===g){i.exits.push({row:p,i:_});continue}let v=s(),y=_+1<se&&_+1!==a&&!(i.lift&&_+1===1&&(p===1||p===2))&&!(i.hall&&(p===1||p===2)&&_+1>=o&&_+1<l)&&!(p===u&&_+1===g),b=y&&p===d&&!i.rooms.some(w=>w.wide),S={row:p,i:_,num:M,x0:_*ct+1,x1:(_+1)*ct,z0:m.z0,z1:m.z1,n:m.n,seed:vt(f,t,e,h,5054)};b?(S.wide=1,S.x1=(_+2)*ct,S.lock=1,x=1):v>.5?S.shut=1:v<.07&&(S.lock=1),S.tone=Math.floor(s()*4);{let w=s();S.was=w<(i.dim?.18:.62),S.lit=w<(i.dim?.35:.78),S.bed=!S.lit&&Vo(S.seed,3)<.75}S.flip=s()<.5?1:0,S.dx=_*ct+12.5,i.rooms.push(S),S.lock&&i.keys.push(M)}}),i.hall&&i.hall.lock&&i.keys.push(i.nums+11+i.hall.s),i.hall&&(i.hall.code=i.nums+11+i.hall.s);for(let m of i.rooms){let p=iu(m),x=m.n===0?-1:1,_=m.n===0?m.z1:m.z0,M=(w,T)=>x>0?[_+w,_+T]:[_-T,_-w],[v,y]=M(0,p.B),[b,S]=M(6,11);m.bath={x0:m.x0+p.bx0,x1:m.x0+p.bx1,z0:v,z1:y,wx:m.flip?m.x0+p.bx0-1:m.x0+p.bx1,dz:(b+S)/2}}for(let m of i.exits){let p=di[m.row];m.nz=p.n===0?-1:1,m.zd=(p.n===0?p.z1:p.z0)*L,m.x=(m.i*ct+12.5)*L,m.z=m.zd+m.nz*1.4}return i.hall&&i.hall.gate!=null&&(i.hall.gx=(i.hall.gate*ct+12)*L,i.hall.gz=((i.hall.side?173:67)+.5)*L),On.set(n,i),On.size>60&&On.delete(On.keys().next().value),i}function iu(f){let t=f.x1-f.x0;return{w:t,d:52,B:14,bx0:f.flip?t-8:0,bx1:f.flip?t:8}}function qo(f){let t=[];if(f.kind!=="lobby")return t;for(let e=f.s+1;e<f.e;e++)for(let n of[84,153])t.push([e*ct-1,n,4]);return t}var su=7,Bt={uLM:{value:null},uSM:{value:null},uSpan:{value:su*ui},uAir9:{value:new gt(.2,.17,.1,.3)},uShine9:{value:1},uTime:{value:0},uFlick:{value:1},uOut:{value:new gt(0,0,1,1)},uPow:{value:1},uLine:{value:1},uBase:{value:new lt},uGrade:{value:new gt(1,1,1,0)},uFog:{value:new lt(.021,1)},uFar:{value:new lt(48,1)},uLn:{value:0},uLp:{value:[0,1,2,3].map(()=>new gt)},uLd:{value:[0,1,2,3].map(()=>new gt)},uLc:{value:[0,1,2,3].map(()=>new gt)},uLb:{value:[0,1,2,3].map(()=>new gt)},uLs:{value:null},uLa:{value:[0,1,2,3].map(()=>new D(0,1,.05))},uMind:{value:0},uHall:{value:[new gt,new gt]},uLamp:{value:new D(1,.955,.74)},uHaze:{value:new D(.15,.132,.052)},uEdge:{value:new D(.075,.066,.026)},uCast:{value:new D(1.02,1,.93)},uCeil:{value:Lr},uSoft:{value:0},uNeon:{value:0}};Object.assign(Bt,{uDay:{value:new gt(1,1,0,1)},uSun:{value:new D(.3,.8,.5).normalize()},uSunC:{value:new D(1,.96,.86)},uSkyA:{value:new D(.16,.36,.72)},uSkyB:{value:new D(.62,.78,.92)}});Bt.uGate={value:new gt(1,0,0,0)};Bt.uOb={value:new gt};Bt.uWarp={value:new Q};Bt.uMid={value:new gt(0,0,0,0)};Bt.uFilm={value:new gt(0,1,1,0)};var ru=new D,Xo=Pn.prototype.intersectsSphere;Pn.prototype.intersectsSphere=function(f){if(!Bt.uWarp.bent)return Xo.call(this,f);let t=f.radius;f.radius=t+.42*f.center.distanceTo(ru.copy(Bt.uMid.value));let e=Xo.call(this,f);return f.radius=t,e};Bt.uHole={value:[new gt,new gt]};var ou=["uLM","uSM","uSpan","uAir9","uOut","uFog","uLn","uLamp","uHaze","uEdge","uCast","uCeil","uSoft","uNeon","uFlick","uHall","uGate","uOb","uHole","uDay"],Zo=()=>{let f={...Bt};for(let t of ou){let e=Bt[t].value;f[t]={value:Array.isArray(e)?e.map(n=>n.clone()):e&&e.clone?e.clone():e}}return f},E1=Zo(),C1=Zo();var Ko=`uniform vec4 uGate; vec3 eyeAt() { vec3 c = cameraPosition; return vec3(uGate.x * c.x + uGate.y * c.z + uGate.z, c.y, uGate.x * c.z - uGate.y * c.x + uGate.w); }
#define cameraPosition eyeAt()
`,au=Ko+`
uniform sampler2D uLM, uSM; uniform float uTime, uFlick, uMind; uniform vec4 uOut, uGrade; uniform vec2 uFog, uBase, uFar; uniform vec4 uAir9; uniform float uShine9; uniform int uLn; uniform vec4 uLp[4], uLd[4], uLc[4], uLb[4]; uniform vec3 uLa[4]; uniform sampler2D uLs; uniform vec3 uLamp, uHaze, uEdge, uCast; uniform float uCeil, uSoft, uNeon, uPow; uniform vec4 uFilm;
vec3 gTint = vec3(1.); uniform vec4 uDay; uniform vec3 uSun, uSunC, uSkyA, uSkyB;
vec3 skyOf(vec3 d) { float y = max(d.y, 0.), s = max(0., dot(d, uSun)); vec3 c = mix(uSkyB, uSkyA, pow(y, mix(.42, .55, smoothstep(.1, .5, uSun.y)))); c += uSunC * uDay.x * (pow(s, 5.) * .13 + pow(s, 40.) * .22) * mix(1., .5, y); return c; }
#define LAMP (uLamp * gTint)
#define CEIL uCeil
uniform float uSpan;          // how many metres the map of the light is wide: a built place has a larger one
#define SPAN uSpan
float gOut;
vec4 lightAt(vec2 p) { vec4 l = texture2D(uLM, (p + uBase) / SPAN); gOut = uPow * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(p, uOut.xy))); // uPow: 0 from midnight to six, when nothing in here has power
  if (uDay.z > .5) { gOut = 1.; float s = l.r * l.r * 2. * uDay.x, f = l.a * l.a * 2. * uDay.y; vec3 k = (mix(uSkyB, uSkyA, .5) * .55 + uSunC * .62) * s + vec3(1.05, .66, .33) * f + vec3(.0016, .0020, .0032); float m = max(k.r, max(k.g, k.b)); gTint = k / m; return vec4(m, 0., 0., 1.); }
  if (uNeon > .5) { // coloured light: the map holds red, green and blue
    vec3 k = l.rgb * l.rgb * 2. * gOut + vec3(.0062, .0048, .0100) * mix(.10, 1., uPow); float m = max(k.r, max(k.g, k.b)); gTint = k / m;
    #ifdef ARCM
    return vec4(m, 0., 0., 1.);
    #else
    vec3 a1 = texture2D(uLM, (p + vec2(.5, 0.) + uBase) / SPAN).rgb, a2 = texture2D(uLM, (p + vec2(0., .5) + uBase) / SPAN).rgb; vec3 l0 = l.rgb * l.rgb; vec2 d = vec2(dot(a1 * a1 - l0, vec3(2.)), dot(a2 * a2 - l0, vec3(2.))) / (m + .02); return vec4(m, clamp(d * 2.2, -.8, .8), 1.);
    #endif
  } float a = l.r * l.r * 2., f = l.a * l.a * 2. * uFlick; vec4 o = vec4(max(0., a + f - .012) * gOut + .012 * mix(.10, 1., uPow), (l.gb - .498) * 2., 1.);
  #ifndef POOLS
  // in the pools everything that is not tile (hands, things, people) gets the same soft light as the room: daylight from all sides, from the windows, and from the roof
  if (uSoft > .5) { float d = l.a * 10., up = texture2D(uSM, (p + vec2(4.45, 3.17) + uBase) / SPAN).g; o.x = gOut * (.46 + 1.05 * o.x / (1. + .35 * o.x) + step(.25, d) * exp(-d * .055) * .34 + smoothstep(.12, .95, up) * .42); o.yz *= .62; }
  #endif
  return o; }
vec2 lampAt(vec2 p) { return texture2D(uSM, (p + uBase) / SPAN).rg; }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 mirror(vec3 p, vec3 v, vec3 n, float rough) { vec3 r = reflect(v, n); if (r.y < .06) return vec3(0.); vec2 h = p.xz + r.xz * (CEIL - p.y) / r.y; if (uNeon > .5) { vec3 t = texture2D(uSM, (h + uBase) / SPAN).rgb; return t * t * 1.6 * gOut * smoothstep(9., 2., distance(h, p.xz)) * (1.2 - rough); } vec2 s = lampAt(h); float k = rough < .5 ? mix(s.r, s.g, rough * 2.) : s.g; return LAMP * k * gOut * smoothstep(9., 2., distance(h, p.xz)); }
// torches and glow sticks. A torch: a bright middle, the even disc of its mirror round that, and a wide faint ring of light that misses the mirror; or light to all sides. Walls throw shadows
vec3 torch(vec3 p, vec3 n) {
  vec3 o = vec3(0.); if (uLn < 1) return o;
  for (int i = 0; i < 4; i++) {
    if (i >= uLn) break; vec3 d = uLp[i].xyz - p; float l2 = dot(d, d), s = 1., k = uLd[i].w; bool beam = k > .5 && k < 1.5;
    if (uLb[i].w > .001) { vec3 b = uLb[i].xyz - p; float r2 = dot(b, b); if (r2 < 14.) o += uLc[i].rgb * vec3(1., .90, .66) * uLb[i].w * max(0., dot(n, b) * inversesqrt(r2 + .01) * .72 + .28) / (.55 + r2) * smoothstep(14., 3., r2); } // what the beam falls on sends some of it back into the room
    if (beam && l2 < 1.2) { float q = 1. - l2 / 1.2; o += uLc[i].rgb * uLp[i].w * q * q * (.12 + .07 * n.y); } // and some onto the hand that holds it
    if (l2 > 256.) continue; float l = sqrt(l2); d /= max(l, .001);
    if (beam) { float x = 1. - dot(-d, uLd[i].xyz); if (x > .29) continue; s = .52 * exp(-x * 150.) + .30 * smoothstep(.072, .014, x) + .050 * smoothstep(.29, .10, x); }
    else if (k > 1.5) { s = smoothstep(.15, .95, dot(-d, uLd[i].xyz)); s *= s; if (s < .0005) continue; }
    float h = length(p.xz - uLp[i].xz), a = clamp((fract(atan(-d.z, -d.x) * .1591549 - uLa[i].x + .5) - .5) * uLa[i].y + .5, .002, .998) * 256. - .5, f = fract(a), q = floor(a), sa = abs(dot(n.xz, d.xz)) / max(.001, length(d.xz)), e = h - .06 - h * .008 - min(.9, step(.3, dot(n.xz, n.xz)) * h * uLa[i].z * sqrt(max(0., 1. - sa * sa)) / max(.04, sa)); /* light that only skims a wall: more play, or the wall throws stripes on itself */
    float t0 = texture2D(uLs, vec2((q + .5) / 256., uLc[i].w)).r, t1 = texture2D(uLs, vec2((q + 1.5) / 256., uLc[i].w)).r, sh = mix(smoothstep(-.08, .02, t0 - e), smoothstep(-.08, .02, t1 - e), f);
    float w = max(0., dot(n, d)); o += uLc[i].rgb * (uLp[i].w * s * sh * (k > .5 ? (w * .94 + .06) * 13.5 / (1. + l2 * .55) * smoothstep(256., 120., l2) : (w * .75 + .25) * 1.6 / (.16 + l2 * 1.15) * smoothstep(9., 4., l)));
  } return o / (1. + .26 * max(o.r, max(o.g, o.b))); }                                            // an eye (and a tape) that is not blinded by it
// the filters in the settings. All of them are done here, while painting: a headset has no time for a second pass
vec3 film(vec3 c, vec3 p) {
  vec3 d = normalize(p - cameraPosition); d = vec3(uGate.x * d.x - uGate.y * d.z, d.y, uGate.x * d.z + uGate.y * d.x); float mid = dot(d, -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2])), y = dot(c, vec3(.3, .59, .11)), T0 = uTime, m = uFilm.x; vec3 o = c;
  if (m < 1.5) { /* an old home video, seen again after years: warm light, tired colours, blacks that have gone soft and brown, everything bright glows a little, and the sun gets into the lens */
    o = mix(vec3(y), o, .80); o = mix(o * vec3(.92, 1.02, 1.10), o * vec3(1.17, 1.01, .78), smoothstep(.02, .55, y)); o = o * .84 + vec3(.052, .036, .027); float g = smoothstep(.30, 1.0, y); o += vec3(.34, .21, .10) * g * g; o += vec3(.030, .020, .010) * smoothstep(1., 18., length(p - cameraPosition));
    float a = T0 * .11; vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vec2 q = vec2(dot(d, r), dot(d, u)); float leak = exp(-2.6 * length(q - vec2(-.95 + .10 * sin(a), .55 + .16 * sin(a * 1.7)))) * (.70 + .30 * sin(a * 2.3)); o += vec3(.46, .17, .045) * leak; o *= mix(vec3(.60, .47, .38), vec3(1.05), smoothstep(.52, .93, mid));
  } else if (m < 2.5) { /* a camcorder: cold, hard, the colour not quite where it belongs, a torn line that wanders up the picture */
    o = mix(vec3(y), o, 1.30); o = (o - .10) * 1.18 + .10; o *= vec3(.92, 1.0, 1.10); float e = asin(clamp(d.y, -1., 1.)), b = fract(T0 * .09) * 2.6 - 1.3, k = smoothstep(.055, .0, abs(e - b)); o += k * (hash12(vec2(floor(e * 260.), floor(T0 * 30.) + floor(d.x * 34.))) - .35) * .22; o += (hash12(vec2(floor(e * 300.), floor(T0 * 24.))) - .5) * .030; o = max(o, 0.) + vec3(.006, .008, .014); o *= mix(.70, 1., smoothstep(.55, .85, mid));
  } else if (m < 3.5) { /* a reel from an attic: brown, scratched, the lamp of the projector is not steady */
    float g = pow(max(y, 0.) * 1.18, .92); o = g * vec3(1.10, .90, .64) + vec3(.026, .018, .010); vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); float x = dot(d, r), n = floor(T0 * 11.), s = hash12(vec2(n, 3.)) * 1.4 - .7; o += step(hash12(vec2(n, 9.)), .22) * smoothstep(.0022, .0, abs(x - s - .004 * sin(d.y * 9.))) * .22; o *= mix(vec3(.22, .17, .12), vec3(1.), smoothstep(.55, .90, mid));
  } else if (m < 4.5) { float g = clamp((y - .13) * 1.45 + .115, 0., 2.); o = vec3(g) * mix(.55, 1.04, smoothstep(.50, .90, mid)); }
  else { /* a dream: pink and violet, no edges */ o = mix(vec3(y), o, .72); o = mix(o * vec3(.86, .82, 1.30) + vec3(.030, .016, .050), o * vec3(1.22, .92, 1.06), smoothstep(.03, .60, y)); float g = smoothstep(.22, .95, y); o += vec3(.30, .15, .26) * g * g; o = mix(o, vec3(.42, .27, .44), .30 * smoothstep(2., 24., length(p - cameraPosition))); o *= mix(vec3(.62, .50, .74), vec3(1.05), smoothstep(.52, .92, mid)); }
  return max(o, 0.) * uFilm.z; }
vec3 finish(vec3 c, float dist, vec3 p, float L) {
  if (dist < 55.) dist = length(p - cameraPosition);                                       // exact: between the corners of a big floor the given one is too large
  #ifndef POOLS
  if (uSoft > .5 && p.y < -.13) { float dp = -.13 - p.y, way = cameraPosition.y < -.13 ? dp * .6 + dist * .7 : dp * (1. + 1. / max(.30, abs(normalize(p - cameraPosition).y))); c = mix(c * exp(-way * vec3(.80, .125, .20)), vec3(.012, .150, .128) * L, 1. - exp(-way * .25)); }          // what is under water
  #endif
  if (uDay.z > .5) { float f = 1. - exp(-pow(dist * uFog.x * (1. + uMind * .9) * (1. + uFog.y * exp(-max(0., p.y) * .17)), 1.35)); vec3 d = normalize(p - cameraPosition); c = mix(c, skyOf(normalize(vec3(d.x, max(.012, d.y * .6), d.z))), f); c += c * smoothstep(.55, 1.8, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }
  else { float f = 1. - exp(-pow(dist * uFog.x * uFar.y * (1. + uMind * .9), 1.7)); f = clamp(f * uFog.y, 0., 1.); float dk = mix(.006, 1., uPow); vec3 haze = uHaze * mix(.55, 1., gOut) * dk; c = mix(c, haze * (.35 + .65 * min(1., L * 1.4)), f); c = mix(c, uEdge * mix(.55, 1., gOut) * dk, smoothstep(uFar.x * .80, uFar.x * .985, dist));
  float g = min(L * L, 2.2) * gOut; c += uAir9.rgb * gTint * uShine9 * g * dist / (dist + 9.) * (1. - .8 * smoothstep(uFar.x * .5, uFar.x, dist)); c += c * smoothstep(.45, 1.7, dot(c, vec3(.3, .59, .11))) * uAir9.w * uShine9; }          // what is bright shines into the air before it, and into the lens
  c *= uGrade.x * 1.22; c = c * (1. + c * .09) / (1. + c * .55);                               // shoulder of old tape
  float y = dot(c, vec3(.3, .59, .11)); c = mix(vec3(y), c, 1.12 * uGrade.z * (1. - .55 * uMind)); c = mix(vec3(.18), c, uGrade.y); c = max(c, 0.); c.rgb = c * uCast + vec3(.0030, .0032, .0016) * mix(.25, 1., uDay.z > .5 ? 1. : uPow); if (uFilm.x > .5) c = film(c, p);
  return c; }
vec3 grain(vec3 c, vec2 fc) { return c + (hash12(fc + fract(uTime) * 61.) - .5) * uGrade.w * (1. - .62 * uNeon) * mix(.30, 1., uPow) * (.30 + .70 * smoothstep(0., .14, max(c.r, c.g))); }
`,cu=`
varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; varying float vK;
void main() { vL = position; vK = kind; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,lu="precision highp float; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK;"+au,hu=[];var Yo=/gl_Position = projectionMatrix \* (\w+);/,uu=f=>(f.includes("cameraPosition")?Ko:"")+(Yo.test(f)?`uniform vec4 uOb, uMid; uniform mat3 uWarp;
`+f.replace(Yo,(t,e)=>t+" if (uMid.w > .5) { mat3 V9 = mat3(viewMatrix); vec3 e9 = (viewMatrix * vec4(uMid.xyz, 1.)).xyz; gl_Position = projectionMatrix * vec4(e9 + V9 * (uWarp * (("+e+".xyz - e9) * V9)), 1.); } if (abs(uOb.x) + abs(uOb.y) > .5) { vec3 gn = mat3(viewMatrix) * vec3(uOb.x, 0., uOb.y); gl_Position.z = .9 * (dot(gn, "+e+".xyz) - dot(gn, (viewMatrix * vec4(uOb.z, 1.2, uOb.w, 1.)).xyz)) - gl_Position.w; }"):f);function re(f){let t=new si({vertexShader:uu(f.vs||cu),fragmentShader:lu+f.fs,uniforms:{...Bt,...f.u},defines:{NORMALS:1,...f.fs.includes("const vec3 SUN = ")?{POOLS:1}:{},...f.d},...f.m});return hu.push(t),t}function Jo(){return re({vs:`attribute vec4 at; varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; varying float vK; varying vec3 vH; uniform float uPow, uShine9; uniform vec4 uOut;
void main() { vec4 c = modelViewMatrix * vec4(at.xyz, 1.); float d = length(c.xyz); vL = position; vN = vec3(0.); vK = 0.; vD = d; vP = (modelMatrix * vec4(at.xyz, 1.)).xyz; vec4 q = c; q.xyz *= 1. - min(.30, d * .1) / max(d, .01); q.xy += position.xz * at.w * (1. + d * .03); gl_Position = projectionMatrix * q; float k9 = uPow * uShine9 * mix(uOut.w, 1., smoothstep(uOut.z * .75, uOut.z, distance(vP.xz, uOut.xy))) * smoothstep(.5, 1.6, d) * (1. - smoothstep(24., 46., d)) * .42; vH = vec3(1., .70, .36) * k9; if (k9 < .004) gl_Position = vec4(0., 0., -9., 1.); }`,fs:`varying vec3 vH;
void main() { float a = max(0., 1. - length(vL.xz) * 2.); gl_FragColor = vec4(vH * a * a * (.55 + .45 * a), 1.); }`,m:{transparent:!0,depthWrite:!1,blending:hi,side:$t}})}var D1=(2.1*ln).toFixed(3),N1=Te.toFixed(3),fu=`uniform sampler2D tM, tD, tR;
const vec3 CREAM = vec3(.72, .60, .40), GILT = vec3(.62, .40, .13), SILK = vec3(.235, .013, .014), WOOD = vec3(.115, .048, .022);
float line(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// a moulding along the edge of a rectangle: d is how far inside; gives colour of the frame and a tilt
vec2 frame(vec2 p, vec2 h, out vec2 dir) { vec2 q = h - abs(p); float d = min(q.x, q.y); dir = q.x < q.y ? vec2(-sign(p.x), 0.) : vec2(0., -sign(p.y)); float t = d / .055; float on = step(0., d) * step(d, .055); float tilt = on * (t < .25 ? 1. : t < .5 ? -.35 : t < .75 ? .55 : -1.); return vec2(on, tilt); }
vec3 wood(vec2 u, float s) { vec3 a = texture2D(tM, u * vec2(.35, 3.1) + s).rgb, b = texture2D(tM, u * vec2(1.3, 11.) + s * 2.).rgb; return WOOD * (.55 + .9 * a.g) * (.8 + .45 * b.r) * (1. + .5 * sin(u.y * 60. + a.r * 14. + u.x * 2.) * .28); }
vec3 roomTone(float t) { return t < .5 ? vec3(.30, .085, .060) : (t < 1.5 ? vec3(.115, .165, .105) : (t < 2.5 ? vec3(.36, .27, .125) : vec3(.090, .125, .175))); }
vec3 roomGold(float t) { return t < .5 ? vec3(.44, .22, .11) : (t < 1.5 ? vec3(.27, .27, .13) : (t < 2.5 ? vec3(.50, .40, .22) : vec3(.24, .26, .25))); }
`,du=`
  float dirl = dot(N.xz, l.yz); float hi = smoothstep(3.0, 3.4, vP.y); L = mix(L, max(L, .50 * gOut), hi);
  float sh = L * (.62 + .55 * dirl + .30 * N.y + hi * .10); sh = max(sh, L * .20) * ao; vec3 V = normalize(vP - cameraPosition);
  vec3 c = col * LAMP * mix(vec3(1.), vec3(1.10, .88, .70), max(0., -n.y) + .35 * (1. - abs(n.y))) * sh * 1.50; float fr = pow(1. - abs(dot(V, N)), 4.);
  c = mix(c, c * .35 + col * LAMP * L * (.35 + 1.5 * pow(max(0., .5 + .5 * dot(reflect(V, N), normalize(vec3(l.y, .55, l.z)))), 6.)), metal); c += mirror(vP, V, N, rough) * (gloss * (.06 + .7 * fr)) * L; c += LAMP * L * fr * .05 * gloss; c += glow * uPow;
  c += (col + gloss * .04) * torch(vP, N); gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`;function ys(f){return re({vs:"varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",u:{tM:{value:f.macro},tD:{value:f.ho_dam},tR:{value:f.ho_orn_c},tH:{value:f.ho_hall_c},tB:{value:f.ho_lob_c},tA:{value:f.ho_mar_c},tF:{value:f.ho_room},tC:{value:f.carpet_c},tN:{value:f.ho_num}},fs:"varying vec2 vUv;"+fu+`uniform sampler2D tH, tB, tA, tF, tC, tN;
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; vec4 l = lightAt(vP.xz + n.xz * .12); float L = l.x, rough = .7, gloss = .1, metal = 0., ao = 1.; vec3 col, glow = vec3(0.); float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1); vec2 u = vUv; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb;
  if (k < .5) { col = CREAM * (.88 + .16 * m2.g); gloss = .22; }
  else if (k < 1.5) { col = GILT * (.75 + .5 * m2.g); metal = 1.; gloss = .7; rough = .3; }
  else if (k < 3.5) { // carpets: worn along the middle, where people walked
    vec3 V0 = normalize(vP - cameraPosition); if (k < 2.5) { col = texture2D(tH, u / .94).rgb; float w = smoothstep(.55, .9, m.g + .25 * m.b); col = mix(col, vec3(dot(col, vec3(.33))) * vec3(1.1, .85, .6), w * .35); } else { vec3 q = texture2D(tF, u / .9).rgb; vec3 A = tn < .5 ? vec3(.17, .030, .026) : (tn < 1.5 ? vec3(.045, .085, .055) : (tn < 2.5 ? vec3(.20, .11, .045) : vec3(.045, .06, .11))); col = A * (.45 + .95 * q.r); col = mix(col, roomGold(tn) * .85, q.g * .75); col = mix(col, vec3(.36, .27, .14), q.b * .6); }
    col *= .82 + .3 * m.g; col *= mix(vec3(1.), vec3(.55, .45, .34), smoothstep(.62, .9, m.b * .8 + m2.b * .35) * .7); rough = 1.; gloss = 0.; col *= 1. + .35 * pow(1. - abs(V0.y), 3.); }
  else if (k < 4.5) { vec2 g = u / .10; vec2 e = abs(fract(g) - .5); float dg = max(e.x + e.y, 0.); bool sq = mod(floor(g.x + .5) + floor(g.y + .5), 2.) > .5; vec2 q = abs(fract(g + .5) - .5); float blk = step(q.x + q.y, .20); float gr = smoothstep(.485, .5, max(e.x, e.y)) ; col = mix(vec3(.70, .68, .60), vec3(.03, .03, .03), blk); col = mix(col, vec3(.38, .34, .27), gr * (1. - blk)); col *= .85 + .25 * m2.g; gloss = .9; rough = .15; }
  else if (k < 5.5) { col = texture2D(tB, u / 1.5).rgb * (.84 + .28 * m.g); gloss = 0.; }
  else if (k < 6.5) { vec2 g = u / .075; float a = floor(g.x + g.y), b = floor(g.x - g.y); vec2 p = u * 1.; float cx = floor(p.x / .45), s = mod(cx, 2.) < .5 ? 1. : -1.; float v = p.y / .09 + s * (fract(p.x / .45)) * 5.; float id = floor(v); float h = hash12(vec2(id, cx)); vec2 wv = vec2(fract(p.x / .45) + h, fract(v)); col = mix(vec3(.30, .145, .055), vec3(.42, .23, .095), h) * (.72 + .5 * texture2D(tM, vec2(p.x * 2.2 + h, v * .23)).g); float e = min(min(fract(v), 1. - fract(v)) * .09, min(fract(p.x / .45), 1. - fract(p.x / .45)) * .45); col *= .55 + .45 * smoothstep(.0, .004, e); gloss = .9; rough = .22 + .3 * m.b; }
  else if (k < 7.5) { // the corridor ceiling: a star of shadows round each lamp
    vec2 c = vec2(mod(u.x, 4.8) - 2.5, u.y); float r = length(c), a = atan(c.y, c.x); float st = sin(a * 14.) * .5 + sin(a * 23. + 1.) * .3 + sin(a * 9. + 2.) * .4; vec2 d; vec2 f = frame(vec2(mod(u.x, 4.8) - 2.5, u.y), vec2(1.95, 1.02), d); col = CREAM * (.86 + .16 * m.g); N = normalize(n + vec3(d.x, 0., d.y) * f.y * .7); glow = LAMP * col * (.95 / (1. + r * r * 2.6)) * (.70 + .22 * st * smoothstep(.15, .6, r) * smoothstep(2.6, .8, r)) * gOut * smoothstep(.02, .3, l.x); col = mix(col, col * vec3(.72, .55, .34), smoothstep(.62, .85, m.b) * .6); }
  else if (k < 8.5) { col = wood(u, tn * .17 + .1) * (1. + tn * .25); gloss = .5; rough = .3; }
  else if (k < 9.5) { col = texture2D(tA, u * .42).rgb; gloss = 1.; rough = .12; }
  else if (k < 10.5) { col = texture2D(tR, vec2(u.x / 2.4, 1. - u.y * .25)).rgb; gloss = .1; }
  else if (k < 11.5) { float on = gOut * smoothstep(.02, .10, l.x); vec3 V = normalize(vP - cameraPosition); float f = abs(dot(V, n)); col = vec3(.80, .66, .42); glow = vec3(1.5, 1.12, .58) * (.55 + .75 * f) * mix(.03, 1., on); }
  else if (k < 12.5) { col = vec3(.52, .33, .12) * (.7 + .5 * m2.g); metal = 1.; gloss = 1.; rough = .2; }
  else if (k < 13.5) { col = texture2D(tC, u).rgb; gloss = 0.; }
  else if (k < 14.5) { vec2 g = u / .6; vec2 e = (.5 - abs(fract(g) - .5)) * .6; float h = mod(floor(g.x) + floor(g.y), 2.); col = mix(vec3(.60, .50, .34), texture2D(tA, u * .5).rgb * .8, h) * (.82 + .3 * m2.g); col *= 1. - .5 * smoothstep(.004, .001, min(e.x, e.y)); gloss = 1.1; rough = .10; }
  else if (k < 15.5) { vec3 q = texture2D(tF, vec2(u.x, u.y) / .5).rgb; col = mix(vec3(.24, .030, .022) * (.6 + .7 * q.r), vec3(.55, .40, .18), max(q.g * .8, q.b * .7)); float e = min(u.y, .5 - u.y); col = mix(col, vec3(.05, .055, .025), smoothstep(.035, .028, e)); }
  else if (k < 16.5) { float d = texture2D(tN, vec2(u.x, .5 + u.y * .5)).r; col = mix(vec3(.48, .31, .11), vec3(.03, .02, .01), smoothstep(.35, .65, d)); metal = 1. - smoothstep(.35, .65, d); gloss = .8; rough = .3; }
  else if (k < 17.5) { vec3 dm = texture2D(tD, vP.xz / 2.4).rgb; col = vec3(.52, .30, .075) * (.75 + .5 * m.g) * (.85 + .3 * dm.b); col = mix(col, vec3(.30, .16, .05), dm.g * .35); }
  else if (k < 18.5) { float r = length(u); col = CREAM * (.88 + .16 * m.g); float ro = smoothstep(.42, .40, r) * (.5 + .5 * sin(atan(u.y, u.x) * 12.)); N = normalize(n + vec3(u.x, 0., u.y) * (sin(r * 60.) * .8 * smoothstep(.46, .40, r))); col = mix(col, col * vec3(.7, .56, .36), smoothstep(.6, .85, m.b) * .7); }
  else if (k < 19.5) { col = texture2D(tR, vec2(u.x / 4.8, 1. - (.4375 + u.y * .25))).rgb * .92; }
  else if (k < 20.5) { float d = smoothstep(.35, .6, texture2D(tN, vec2(u.x, .5 + u.y * .5)).r); col = vec3(.10, .008, .006); glow = mix(vec3(.10, .002, .0), vec3(2.2, .14, .05), d) * gOut; }
  else if (k < 21.5) { col = vec3(.030, .026, .022) * (.7 + .7 * m2.g); gloss = .5; rough = .4; }
  else if (k < 22.5) { col = vec3(.74, .66, .48); }
  else if (k < 23.5) { col = texture2D(tR, vec2(u.x / 1.2, 1. - (.25 + u.y * .125))).rgb; gloss = .25; }
  else if (k < 24.5) { col = texture2D(tR, vec2(u.x / .8, 1. - (.375 + u.y * .0625))).rgb; metal = .5; gloss = .5; }
  else if (k > 25.5) { float d = smoothstep(.30, .62, texture2D(tN, vec2(u.x, u.y * .5)).r); col = vec3(.02, .018, .014); glow = mix(vec3(.012, .008, .002), vec3(1.9, 1.32, .52), d) * max(gOut, .30); gloss = .3; }
  else { col = vec3(.24, .018, .016) * (.6 + .6 * texture2D(tD, u / 1.15).b); gloss = .3; float w = sin(u.x * 42. + sin(u.y * 1.4) * .8); N = normalize(n + vec3(n.z, 0., -n.x) * w * .7); ao *= .55 + .45 * (w * .5 + .5); }  // velvet, hanging in folds
`+du,m:{side:$t}})}var pi=null,Or=!1,$o=0,mi=new Map;function pu(f,t,e,n,i){if(Or)return!1;if(!pi)try{pi=new Worker("halls.js"),pi.onmessage=s=>{let r=s.data,a=mi.get(r.id);mi.delete(r.id),r.err&&console.warn("halls",r.err),a&&a(r.err?null:r)},pi.onerror=()=>{Or=!0;for(let s of mi.values())s(null);mi.clear()}}catch{return Or=!0,!1}return mi.set(++$o,i),pi.postMessage({id:$o,kind:f,seed:t,x:e,z:n}),!0}var We=class{constructor(t){this.kind=t,this.pend=new Map,this.got=[]}get left(){return this.pend.size+this.got.length}has(t){return this.pend.has(t)||this.got.some(e=>e[0]===t)}keep(t){for(let e of[...this.pend.keys()])t.has(e)||this.pend.delete(e);this.got=this.got.filter(e=>t.has(e[0]))}send(t,e){for(let[n,i]of e){if(!pu(this.kind,t,i[0],i[1],s=>{this.pend.get(n)===i&&(this.pend.delete(n),this.got.push([n,i,s]))}))return!1;this.pend.set(n,i)}return!0}take(){let t=[...this.pend];return this.pend.clear(),t}};function kn(f,t){let e=new At;for(let i of f.at)e.setAttribute(i.k,i.by?new rn(new sn(i.a,i.by),i.s,i.o,i.n):new Ft(i.a,i.s,i.n));f.ix&&e.setIndex(new Ft(f.ix,1)),e.boundingSphere=new he(new D(f.b[0],f.b[1],f.b[2]),f.b[3]);let n=new Pt(e,t[f.m]);return n.position.set(...f.p),n.renderOrder=f.r,n}function gi(f,t,e,n){let i=f[t];if(!i){i=f[t]=new Map;for(let s of e){let[r,a,c,o]=n(s);for(let l=Math.floor((r-c)/2);l<=Math.floor((r+c)/2);l++)for(let h=Math.floor((a-o)/2);h<=Math.floor((a+o)/2);h++){let d=l*1048576+h,u=i.get(d);u||i.set(d,u=[]),u.push(s)}}}return i}var mu=[],vi=(f,t,e)=>f.get(Math.floor(t/2)*1048576+Math.floor(e/2))||mu;var W=Te,Lt=2.1*ln,jo=ct*L,hn=class{constructor(){this.glow=[],this.p=[],this.n=[],this.k=[],this.u=[],this.i=[]}v(t,e,n,i,s,r,a,c,o){return this.p.push(t,e,n),this.n.push(i,s,r),this.u.push(a,c),this.k.push(o),this.p.length/3-1}tri(t,e,n,i){this.i.push(t,e,n),i!=null&&this.i.push(t,n,i)}quad(t,e,n,i,s,r,a,c,o){let l=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],h=[i[0]-t[0],i[1]-t[1],i[2]-t[2]],d=[l[1]*h[2]-l[2]*h[1],l[2]*h[0]-l[0]*h[2],l[0]*h[1]-l[1]*h[0]],u=Math.hypot(...d)||1,g=d.map(p=>p/u),m=(p,x)=>this.v(...p,...g,...x||(Math.abs(g[1])>.6?[p[0],p[2]]:Math.abs(g[0])>Math.abs(g[2])?[p[2],p[1]]:[p[0],p[1]]),s);this.tri(m(t,r),m(e,a),m(n,c),m(i,o))}floor(t,e,n,i,s,r,a=c=>[c[0],c[2]]){let c=[[t,s,i],[n,s,i],[n,s,e],[t,s,e]];this.quad(...c,r,...c.map(a))}ceil(t,e,n,i,s,r,a=c=>[c[0],c[2]]){let c=[[t,s,e],[n,s,e],[n,s,i],[t,s,i]];this.quad(...c,r,...c.map(a))}box(t,e,n,i,s,r,a,c=""){let o=(l,...h)=>{c.includes(l)||this.quad(...h,a)};o("t",[t,s,r],[i,s,r],[i,s,n],[t,s,n]),o("b",[t,e,n],[i,e,n],[i,e,r],[t,e,r]),o("s",[t,e,r],[i,e,r],[i,s,r],[t,s,r]),o("n",[i,e,n],[t,e,n],[t,s,n],[i,s,n]),o("e",[i,e,r],[i,e,n],[i,s,n],[i,s,r]),o("w",[t,e,n],[t,e,r],[t,s,r],[t,s,n])}run(t,e,n,i,s,r,a=0,c=0){let o=t%2,l=t===0||t===1?1:-1,h=(u,g,m,p)=>{let x=u+p*g;return o?[e+l*g,m,x]:[x,m,e+l*g]},d=0;for(let u=0;u+1<s.length;u++){let[g,m]=s[u],[p,x]=s[u+1],_=Math.hypot(p-g,x-m);if(_<1e-5)continue;let M=h(n,g,m,-a),v=h(i,g,m,c),y=h(i,p,x,c),b=h(n,p,x,-a),S=(x-m)/_,w=-(p-g)/_,T=o?[l*S,w,0]:[0,w,l*S],E=Array.isArray(r)?r[u]:r,C=[M,v,y,b].map((I,N)=>this.v(...I,...T,N===0||N===3?n:i,N<2?d:d+_,E));d+=_,o===0==l>0?this.tri(C[0],C[1],C[2],C[3]):this.tri(C[1],C[0],C[3],C[2])}}turn(t,e,n,i,s,r=12,a){let c=this.p.length/3;for(let o=0;o<i.length;o++){let l=i[Math.max(0,o-1)],h=i[Math.min(i.length-1,o+1)],d=Math.hypot(h[0]-l[0],h[1]-l[1])||1,u=(h[1]-l[1])/d,g=-(h[0]-l[0])/d;for(let m=0;m<=r;m++){let p=m/r*6.28319,x=Math.cos(p),_=Math.sin(p);this.v(t+x*i[o][0],e+i[o][1],n+_*i[o][0],x*u,g,_*u,a?m/r*a:m/r,i[o][1],Array.isArray(s)?s[o]:s)}}for(let o=0;o+1<i.length;o++)for(let l=0;l<r;l++){let h=c+o*(r+1)+l,d=h+1,u=d+r+1,g=h+r+1;this.tri(h,g,u,d)}}rod(t,e,n,i=6){let s=this.p.length/3,r=null;t.forEach((a,c)=>{let o=t[Math.max(0,c-1)],l=t[Math.min(t.length-1,c+1)],h=[l[0]-o[0],l[1]-o[1],l[2]-o[2]],d=Math.hypot(...h)||1,u=h.map(M=>M/d);r||(r=Math.abs(u[1])<.9?[0,1,0]:[1,0,0]);let g=r[0]*u[0]+r[1]*u[1]+r[2]*u[2],m=[r[0]-u[0]*g,r[1]-u[1]*g,r[2]-u[2]*g],p=Math.hypot(...m)||1;m=m.map(M=>M/p),r=m;let x=[u[1]*m[2]-u[2]*m[1],u[2]*m[0]-u[0]*m[2],u[0]*m[1]-u[1]*m[0]],_=Array.isArray(e)?e[c]:e;for(let M=0;M<=i;M++){let v=M/i*6.28319,y=Math.cos(v),b=Math.sin(v),S=[0,1,2].map(w=>m[w]*y+x[w]*b);this.v(a[0]+S[0]*_,a[1]+S[1]*_,a[2]+S[2]*_,...S,c,M/i,n)}});for(let a=0;a+1<t.length;a++)for(let c=0;c<i;c++){let o=s+a*(i+1)+c,l=o+1,h=l+i+1,d=o+i+1;this.tri(o,l,h,d)}}done(){let t=new At;t.setAttribute("position",new ft(this.p,3));let e=new Int8Array(this.p.length/3*4);for(let n=0;n<this.p.length/3;n++)for(let i=0;i<3;i++)e[n*4+i]=Math.round(this.n[n*3+i]*127);return t.setAttribute("normal",new rn(new sn(e,4),3,0,!0)),t.setAttribute("uv",new ft(this.u,2)),t.setAttribute("kind",new ft(this.k,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},Vn=(f,t,e,n,i,s)=>[...Array(s+1)].map((r,a)=>{let c=(n+(i-n)*a/s)*Math.PI/180;return[f+Math.cos(c)*e,t+Math.sin(c)*e]}),Ms=[[.004,W-.2],[.012,W-.2],[.02,W-.186],[.012,W-.172],[.016,W-.165],...Vn(.095,W-.165,.078,180,98,4),[.095,W-.08],[.104,W-.07],...Vn(.104,W-.04,.03,-90,0,3),[.14,W-.03],[.14,W-.002]],gu=[[.003,W-.11],[.01,W-.11],...Vn(.06,W-.1,.05,180,100,3),[.066,W-.04],[.074,W-.034],[.074,W-.002]],Qo=[[.026,0],[.026,.135],[.02,.15],[.012,.156],[.01,.172],[.002,.178]],bs=class{constructor(t,e,n){this.w=t,this.scene=e,this.tex=n,this.on=new Map,this.at="",this.near=[],this.seen=new Set,this.extra=null,this.crew=new We("hotel")}get ok(){return!!this.tex.ho_hall_c}update(){let t=this.w.center,e=t&&this.w.hotel&&this.ok,n=e?this.w.seed+":"+Math.floor(t[0]/2)+","+Math.floor(t[1]/2):"";if(n===this.at){this.next();return}this.at=n;let i=new Map;if(e){let r=Math.floor(t[0]/2),a=Math.floor(t[1]/2);for(let c=a-1;c<=a+1;c++)for(let o=r-1;o<=r+1;o++)ko(c)&&i.set(this.w.seed+":"+o+":"+c,[o,c,Math.abs(o-r)+Math.abs(c-a)])}for(let[r,a]of this.on)if(!i.has(r)){for(let c of[a,...a.sub])c.mesh.geometry.dispose(),c.veil&&c.veil.geometry.dispose(),c.mesh.removeFromParent();this.on.delete(r)}let s=this.crew;s.keep(i),this.todo=[...i].filter(([r])=>!this.on.has(r)&&!s.has(r)).sort((r,a)=>r[1][2]-a[1][2]),!this.w.fast&&s.send(this.w.seed,this.todo)&&(this.todo=[]),this.next()}look(t,e){let n=this.seen;n.clear();for(let i of this.on.values())for(let s of i.sub){let r=t.x>s.x0-.3&&t.x<s.x1+.3&&t.z>s.z0-.3&&t.z<s.z1+.3,a=s.id||(s.id=i.P.bx+","+i.P.bz+":"+(s.q?s.q.num:s.H.kind)),c=r;c||(s.H&&s.H.kind==="lobby"?c=Math.abs(t.x-(s.x0+s.x1)/2)<75&&Math.abs(t.z-(s.z0+s.z1)/2)<45:c=Math.hypot(s.x-t.x,s.z-t.z)<26&&e(a)),s.mesh.visible=c,c&&n.add(a)}}next(){let t=this.crew;t.got.length?this.hang(t.got.shift()):this.todo&&this.todo.length&&this.make(this.todo.shift())}get left(){return(this.todo||[]).length+this.crew.left}all(){let t=this.crew;for(;t.got.length;)this.hang(t.got.shift());for(let e of t.take())this.make(e);for(;this.todo&&this.todo.length;)this.make(this.todo.shift())}paint(){!this.m&&this.ok&&(this.m=ys(this.tex))}hang([t,[e,n],i]){if(this.on.has(t))return;if(!i||i.none){this.make([t,[e,n]]);return}this.m||(this.m=ys(this.tex));let s=Bn(this.w.seed,e,n),r=(c,o)=>{let l=kn(c,this);return l.updateMatrixWorld(),l.visible=o,this.scene.add(l),l},a=r(i.mesh,!0);for(let c of i.sub)c.mesh=r(c.mesh,!1),c.H&&(c.H=s.hall),c.q!=null&&(c.q=s.rooms[c.q]);this.on.set(t,{P:s,mesh:a,boxes:i.boxes,sub:i.sub,glow:i.glow}),this.veils(this.on.get(t))}make([t,[e,n]]){this.m||(this.m=ys(this.tex));let i=this.build(Bn(this.w.seed,e,n));this.on.set(t,i),this.veils(i)}veils(t){for(let e of[t,...t.sub])if(e.glow&&e.glow.length){this.gm||(this.gm=Jo());let n=e.glow,i=n.length/4,s=[],r=[],a=[];for(let o=0;o<i;o++){for(let[l,h]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])s.push(l,0,h),r.push(...n.slice(o*4,o*4+4));a.push(o*4,o*4+1,o*4+2,o*4,o*4+2,o*4+3)}let c=new At;c.setAttribute("position",new ft(s,3)),c.setAttribute("at",new ft(r,4)),c.setIndex(a),c.boundingSphere=e.mesh.geometry.boundingSphere||(e.mesh.geometry.computeBoundingSphere(),e.mesh.geometry.boundingSphere),e.veil=new Pt(c,this.gm),e.veil.renderOrder=60,e.mesh.add(e.veil),e.mesh.updateMatrixWorld(!0)}}plan(t,e){return Bn(this.w.seed,Math.floor(t/Z),Math.floor(e/Z))}hall(t,e){let n=this.plan(t,e),i=n.hall;if(!i)return null;let s=t-n.bx*Z,r=e-n.bz*Z;return s>i.x0*L&&s<i.x1*L&&r>i.z0*L&&r<i.z1*L?i:null}ceilAt(t,e){let n=this.hall(t,e);return n&&n.kind!=="lounge"?_s:W}boxes(t,e){let n=this.extra?[...this.extra]:[];for(let i of this.on.values())for(let s of vi(gi(i,"gB",i.boxes,r=>[r.x,r.z,r.w+1.4,r.d+1.4]),t,e))Math.abs(s.x-t)<s.w+1.4&&Math.abs(s.z-e)<s.d+1.4&&n.push(s);return n}build(t){if(t.none){let m=new Pt(new At,this.m);return m.visible=!1,this.scene.add(m),{P:t,mesh:m,boxes:[],sub:[]}}let e=new hn,n=[],i=[],s=t.bx*Z,r=t.bz*Z,a=m=>m*L,c=(m,p,x,_,M,v,y=0)=>n.push({x:s+(m+x)/2,z:r+(p+_)/2,w:Math.abs(x-m)/2,d:Math.abs(_-p)/2,c:1,s:0,y:M,h:v,low:y}),o=a(t.c*ct+6),l=o+a(Ur),h=t.hall,d=(m,p)=>h&&(p===1||p===2)&&m>=h.s&&m<h.e;for(let[m,p]of zr){let x=a(m),_=a(p),M=(x+_)/2;e.floor(0,x-L,Z,_+L,0,2,v=>[v[0],v[2]-M]),e.ceil(0,x,Z,_,W,7,v=>[v[0],v[2]-M]);for(let v of[0,2]){let y=v===0?x:_;for(let[b,S,w,T]of[[0,o,0,1],[l,Z,1,0]])e.run(v,y,b,S,Ms,0,w,T);for(let[b,S]of this.solidRuns(t,m,v))e.run(v,y,b,S,Qo,0)}for(let v=0;v<=se;v++){let y=a(v*ct)+(v===se?0:.1);v!==se&&(y>o-.25&&y<l+.25||this.beam(e,y,x,_,0))}for(let v=0;v<se;v++)this.lamp(e,a(v*ct+12.5),M)}e.floor(o,0,l,a(54),.001,2,m=>[m[2],m[0]-(o+l)/2]),e.floor(o,a(187),l,Z,.001,2,m=>[m[2],m[0]-(o+l)/2]);let u=!(h&&h.kind==="lobby");u&&e.floor(o,a(67),l,a(174),.001,2,m=>[m[2],m[0]-(o+l)/2]);for(let[m,p,x,_]of[[0,a(54),0,1],...u?[[a(67),a(174),1,1]]:[],[a(187),Z,1,0]]){e.ceil(o,m,l,p,W,7,M=>[M[2]+2.5,M[0]-(o+l)/2]);for(let M of[1,3])for(let[v,y,b,S]of M===1&&t.lift&&!h&&m>5&&p<40?[[m,a(92),x,1],[a(148),p,1,_]]:[[m,p,x,_]])e.run(M,M===1?o:l,v,y,Ms,0,b,S),e.run(M,M===1?o:l,v,y,Qo,0,b,S);t.lift&&!h&&m>5&&p<40&&e.run(1,a(49),a(92),a(148),Ms,0,-1,-1);for(let M=0;M<=se;M++){let v=M*jo+2.4;v>m+.3&&v<p-.3&&!(t.lift&&!h&&v>a(92)-.3&&v<a(148)+.3)&&this.beam(e,v,o,l,1)}for(let M=0;M<se;M++){let v=M*jo;(v>m+.2&&v<p-.2||v===0&&m===0)&&this.lamp(e,(o+l)/2,v+(v===0?.01:0))}}for(let m of t.rooms){let p=di[m.row],x=a(p.door+(m.n===0?1:0)),_=m.n===0?0:2;this.frame(e,a(m.dx),x,_,Lt,1),this.plate(e,a(m.dx)+(_===0?.74:-.74),x,_,m.num);{let v=a(m.dx),y=a(p.door),b=y+L;for(let S of[-1,1])e.box(v+Math.min(S*.456,S*.5),0,y,v+Math.max(S*.456,S*.5),Lt,b,0,"tb");e.box(v-.456,2.362,y,v+.456,Lt,b,0,"t")}if(m.shut)continue;let M=new hn;this.room(M,m,a),i.push({q:m,g:M,x:a(m.dx),z:x,x0:a(m.x0),x1:a(m.x1),z0:a(m.z0),z1:a(m.z1)})}for(let m of t.exits){let p=di[m.row],x=a(p.door+(p.n===0?1:0)),_=p.n===0?0:2,M=m.x,v=_===0?1:-1;this.frame(e,M,x,_,Lt,1),e.box(M-.24,Lt+.2,x+(v>0?.012:-.1),M+.24,Lt+.44,x+(v>0?.1:-.012),21);for(let T of[v]){let E=x+T*.1015,C=M-.21*T,A=M+.21*T;e.quad([C,Lt+.22,E],[A,Lt+.22,E],[A,Lt+.42,E],[C,Lt+.42,E],20,[.08,.06],[.42,.06],[.42,.44],[.08,.44])}let y=Math.min(m.zd,m.zd+m.nz*3.2),b=Math.max(m.zd,m.zd+m.nz*3.2),S=a(m.i*ct+8),w=a(m.i*ct+19);e.floor(S,y,w,b,0,13),e.ceil(S,y,w,b,W-.001,0)}{let m=t.c,p=(x,_,M)=>{let v=(y,b)=>Go(t.S,t.bx,t.bz,m,x,_,y,b);this.sign(e,a(x),a(_),M,M?v(-1,0):v(0,-1),M?v(1,0):v(0,1))};for(let[x,_]of zr)for(let M of[m-7,m-4,m-1,m+1,m+4,m+7])M>=0&&M<se&&p(M*ct+(M<m?18:6),(x+_)/2,1);for(let x of[18,78,126,162,222])(x<60||x>200||u&&!(x===126&&!t.lift))&&p(m*ct+12.5,x,0)}if(t.lift){for(let m of[105,132])this.lift(e,a(49),a(m),t.S.f);{let m=h?1.45:1.15,p=h?.24:.19,x=a(49),_=a(118.5),M=h?2.52:2.38;e.box(x-.01,M-p-.03,_-m-.03,x+.07,M+p+.03,_+m+.03,1,"w"),e.box(x,M-p,_-m,x+.078,M+p,_+m,21,"w"),this.word(e,(v,y)=>[x+.08,M+y,_-v],m*.7,p*.82,1);for(let v of[-1,1])this.arrow(e,(y,b)=>[x+.08,M+b,_-y],v*m*.85,p*.62,v<0?2:3)}h||(e.floor(a(49),a(92),o,a(148),0,2,m=>[m[2],m[0]-(o+l)/2]),e.ceil(a(49),a(92),o,a(148),W-.001,0))}if(h){let m=new hn;(h.kind==="lobby"?this.lobby:h.kind==="ball"?this.ball:this.lounge).call(this,m,t,h,a,c,e),i.push({H:h,g:m,x:h.gx||0,z:h.gz||0,x0:a(h.x0),x1:a(h.x1),z0:a(h.z0),z1:a(h.z1)})}let g=new Pt(e.done(),this.m);g.position.set(s,0,r),g.renderOrder=1,g.updateMatrixWorld(),this.scene.add(g);for(let m of i)m.mesh=new Pt(m.g.done(),this.m),m.glow=m.g.glow,m.g=null,m.mesh.position.copy(g.position),m.mesh.renderOrder=1,m.mesh.updateMatrixWorld(),m.mesh.visible=!1,this.scene.add(m.mesh),m.x+=s,m.x0+=s,m.x1+=s,m.z+=r,m.z0+=r,m.z1+=r;return{P:t,mesh:g,glow:e.glow,boxes:n,sub:i}}solidRuns(t,e,n){let i=e===54?n===0?0:1:n===0?2:3,s=[[t.c*ct+6,t.c*ct+6+Ur]];for(let o of t.rooms)o.row===i&&s.push([o.dx-2.5-.6,o.dx+2.5+.6]);for(let o of t.exits)o.row===i&&s.push([o.i*ct+12.5-3.1,o.i*ct+12.5+3.1]);let r=t.hall;if(r&&(i===1||i===2))if(r.kind==="lobby")for(let o=r.s;o<r.e;o++)(o===t.c||(o-r.s)%3===2)&&s.push([o*ct+4,o*ct+21]);else r.side===(i===2?1:0)&&s.push([r.gate*ct+7-.6,r.gate*ct+17+.6]);s.sort((o,l)=>o[0]-l[0]);let a=[],c=0;for(let[o,l]of s)o>c&&a.push([c*L,o*L]),c=Math.max(c,l);return c<Gt&&a.push([c*L,Z]),a}beam(t,e,n,i,s){let a=W-.235,c=(h,d,u)=>s?[u,d,h]:[h,d,u],o=(h,d,u,g,m=0)=>s?t.quad(d,h,g,u,m):t.quad(h,d,u,g,m);o(c(e-.17,a,n),c(e+.17,a,n),c(e+.17,a,i),c(e-.17,a,i));for(let h of[-1,1]){let d=[c(e+h*.17,a,n),c(e+h*.17,a,i),c(e+h*.17,W,i),c(e+h*.17,W,n)];h>0?o(d[1],d[0],d[3],d[2]):o(...d);let u=e+h*(.17+.03),g=[c(u,W-.075,n),c(u,W-.075,i),c(u,W,i),c(u,W,n)];h>0?o(g[1],g[0],g[3],g[2]):o(...g);let m=[c(e+h*.17,W-.075,n),c(e+h*.17,W-.075,i),c(u,W-.075,i),c(u,W-.075,n)];h>0?o(m[0],m[1],m[2],m[3]):o(m[1],m[0],m[3],m[2])}let l=[[0,0],[.265,0],[.272,-.035],[.255,-.06],[.262,-.085],...Vn(.185,-.15,.085,35,-80,5),...Vn(.155,-.3,.075,80,172,3).slice(1),...Vn(.055,-.335,.05,20,-110,4),[0,-.4]].map(([h,d])=>[h,a+d]);for(let h of[-1,1]){let d=h<0?n:i,u=-h,g=.115,m=(x,_,M)=>c(M,_,d+u*x);for(let x=1;x+1<l.length;x++){let[_,M]=l[x],[v,y]=l[x+1],b=[m(_,M,e-g),m(_,M,e+g),m(v,y,e+g),m(v,y,e-g)];u>0!=!!s?t.quad(b[3],b[2],b[1],b[0],0):t.quad(...b,0)}for(let x of[-1,1])for(let _=1;_+1<l.length;_++){let M=[m(0,a-.16,e+x*g),m(l[_][0],l[_][1],e+x*g),m(l[_+1][0],l[_+1][1],e+x*g)],v=this.p3(t,M,s?[0,0,x]:[x,0,0])}let p=(x,_,M,v)=>{let y=[m(v,x,e-M),m(v,x,e+M),m(v,_,e+M),m(v,_,e-M)];u>0!=!!s?t.quad(...y,0):t.quad(y[1],y[0],y[3],y[2],0);for(let b of[-1,1]){let S=[m(0,x,e+b*M),m(v,x,e+b*M),m(v,_,e+b*M),m(0,_,e+b*M)];t.quad(...b>0==(u>0!=!!s)?[S[1],S[0],S[3],S[2]]:S,0)}};p(0,.3,.185,.055),p(.3,a-.4,.15,.035),p(a-.47,a-.4,.175,.055)}}p3(t,e,n){let i=e.map(s=>t.v(...s,...n,s[0]+s[2],s[1],0));t.tri(...i)}lamp(t,e,n){t.glow.push(e,W-.16,n,1.25),t.turn(e,W,n,[[.16,0],[.165,-.012],[.15,-.03],[.1,-.036]],12,18),t.turn(e,W,n,[[.205,-.03],[.215,-.045],[.205,-.075],[.17,-.115],[.115,-.145],[.05,-.16],[.004,-.163]],11,18),t.turn(e,W,n,[[.222,-.026],[.226,-.036],[.216,-.048]],12,18),t.turn(e,W,n,[[.018,-.158],[.02,-.172],[.01,-.19],[.001,-.196]],12,7)}frame(t,e,n,i,s,r){let a=i===0?1:-1,c=r/2,o=(l,h)=>a>0?[n+l,n+h]:[n-h,n-l];for(let[l,h,d]of[[.02,.135,.03],[.075,.15,.046]]){let[u,g]=o(-.001,d);for(let m of[-1,1]){let p=e+m*(c-.02+l),x=e+m*(c-.02+h);t.box(Math.min(p,x),0,u,Math.max(p,x),s-.02+h,g,0,a>0?"nb":"sb")}t.box(e-c+.02-l,s-.02+l,u,e+c-.02+l,s-.02+h,g,0,a>0?"n":"s")}for(let[l,h,d,u]of[[.13,.15,.05,.17],[.15,.175,.075,.2],[.175,.195,.095,.225]]){let[g,m]=o(0,d);t.box(e-c-u,s+l,g,e+c+u,s+h,m,0,a>0?"n":"s")}}plate(t,e,n,i,s){let r=i===0?1:-1,a=String(s),c=1.56,o=n+r*.01;t.box(e-.085,c-.045,Math.min(n,n+r*.009),e+.085,c+.045,Math.max(n,n+r*.009),12,r>0?"n":"s");for(let l=0;l<a.length;l++){let h=+a[l],d=e+r*((l-(a.length-1)/2)*.036),u=d-r*.018,g=d+r*.018,m=(h*102.4+51-34)/1024,p=(h*102.4+51+34)/1024;t.quad([u,c-.032,o],[g,c-.032,o],[g,c+.032,o],[u,c+.032,o],16,[m,.462],[p,.462],[p,.978],[m,.978])}}room(t,e,n){let i=n(e.x0),s=n(e.x1),r=n(e.z0),a=n(e.z1),c=e.tone*.1,o=e.bath,l=e.n===0?-1:1,h=e.n===0?a:r,d=(i+s)/2;t.floor(i,r,s,a,0,3+c),t.floor(n(o.x0)-.1,n(o.z0),n(o.x1)+.1,n(o.z1),.004,4);let u=h+l*6.8;t.ceil(i,r,s,a,W-.001,18,w=>[w[0]-d,w[2]-u]),this.frame(t,n(e.dx),h,e.n===0?2:0,Lt,1);let g=l*n(15),m=h+g,p=n(o.wx),x=e.flip?1:0,_=l>0?a:r,M=(w,T,E,C,A,I)=>{t.run(w,T,Math.min(E,C),Math.max(E,C),gu,0,A,I)};M(l>0?2:0,_,i,s,-1,-1),M(1,i,e.flip?h:m,_,-1,-1),M(3,s,e.flip?m:h,_,-1,-1),M(l>0?0:2,m,e.flip?p:i,e.flip?s:p+L,e.flip?1:-1,e.flip?-1:1),M(e.flip?3:1,e.flip?p:p+L,h,m,l>0?-1:1,l>0?1:-1);let v=e.x1-e.x0>30;this.turnLamp(t,d,u,e.lit,v);let y=_-l*.012,b=v?3.4:2,S=(w,T,E)=>{let C=Math.max(2,Math.round((T-w)/.09));for(let A=0;A<C;A++){let I=w+(T-w)*A/C,N=w+(T-w)*(A+1)/C,O=.07+.035*Math.sin(I*21+E),R=.07+.035*Math.sin(N*21+E),P=[[I,.02,_-l*O],[N,.02,_-l*R],[N,2.72,_-l*(.07+(R-.07)*.4)],[I,2.72,_-l*(.07+(O-.07)*.4)]];l>0?t.quad(P[1],P[0],P[3],P[2],25,[N,0],[I,0],[I,2.7],[N,2.7]):t.quad(...P,25,[I,0],[N,0],[N,2.7],[I,2.7])}};S(d-b/2,d-.045,0),S(d+.045,d+b/2,2);{let w=[[d-.06,.1,y],[d+.06,.1,y],[d+.06,2.6,y],[d-.06,2.6,y]];l>0?t.quad(w[1],w[0],w[3],w[2],11):t.quad(...w,11)}t.box(d-b/2-.12,2.66,Math.min(_,_-l*.17),d+b/2+.12,2.9,Math.max(_,_-l*.17),25),t.box(d-b/2-.14,2.89,Math.min(_,_-l*.19),d+b/2+.14,2.93,Math.max(_,_-l*.19),1)}turnLamp(t,e,n,i,s){let r=i?11:22,a=W;i&&t.glow.push(e,a-.24,n,s?1.9:1.5),t.turn(e,a,n,[[.07,0],[.075,-.015],[.03,-.035],[.012,-.05],[.012,-.17]],12,12);for(let c=0;c<(s?5:3);c++){let o=c/(s?5:3)*6.283+.4,l=Math.cos(o),h=Math.sin(o);t.rod([[e,a-.17,n],[e+l*.1,a-.215,n+h*.1],[e+l*.21,a-.19,n+h*.21],[e+l*.24,a-.15,n+h*.24]],.009,12,5),t.turn(e+l*.24,a-.155,n+h*.24,[[.022,0],[.055,.018],[.075,.055],[.082,.1],[.074,.098],[.05,.03]],r,10)}t.turn(e,a-.16,n,[[.012,0],[.034,-.03],[.03,-.055],[.01,-.075],[.001,-.085]],12,9)}word(t,e,n,i){t.quad(e(-n,-i),e(n,-i),e(n,i),e(-n,i),26,[.01,.52],[.65,.52],[.65,.98],[.01,.98])}arrow(t,e,n,i,s){let r=s*.125;t.quad(e(n-i,-i),e(n+i,-i),e(n+i,i),e(n-i,i),26,[r+.003,.01],[r+.122,.01],[r+.122,.49],[r+.003,.49])}sign(t,e,n,i,s,r){let h=(d,u,g,m,p,x)=>i?t.box(e-p,u,n+d,e+p,m,n+g,x):t.box(e+d,u,n-p,e+g,m,n+p,x);h(-.66,2.56-.115,.66,2.56+.115,.022,21);for(let d of[-1,1]){h(-.66-.012,2.56+d*(.115+.006)-.008,.66+.012,2.56+d*(.115+.006)+.008,.022+.008,1),h(d*(.66+.006)-.008,2.56-.115,d*(.66+.006)+.008,2.56+.115,.022+.008,1);let u=d*.46,g=i?[e,n+u]:[e+u,n];t.rod([[g[0],2.56+.115,g[1]],[g[0],W,g[1]]],.007,12,6),t.turn(g[0],W-.02,g[1],[[.012,0],[.032,.006],[.034,.02]],12,10)}for(let d of[1,-1]){let u=(m,p)=>i?[e+d*.024,2.56+p,n-d*m]:[e+d*m,2.56+p,n+d*.024];this.word(t,u,.43,.078);let g=d>0?s:r;for(let m of g===2?[-1]:g===3?[1]:[-1,1])this.arrow(t,u,m*.54,.078,g)}}lift(t,e,n,i){let s=Lt,r=.6,a="w";t.box(e-.01,0,n-r-.18,e+.04,s+.18,n-r,9,a),t.box(e-.01,0,n+r,e+.04,s+.18,n+r+.18,9,a),t.box(e-.01,s,n-r,e+.04,s+.18,n+r,9,a),t.box(e-.01,s+.18,n-r-.22,e+.07,s+.215,n+r+.22,1,a);for(let o of[-1,1])t.box(e+.035,.3,n+o*(r+.09)-.035,e+.048,s-.1,n+o*(r+.09)+.035,1,a);let c=(o,l,h)=>[e+h,s+.235+Math.sin(o)*l,n-Math.cos(o)*l];{let o=Math.PI-(i+.5)/8*Math.PI,l=(h,d)=>[e+.032,s+.235+Math.sin(o)*h+Math.cos(o)*d,n-Math.cos(o)*h+Math.sin(o)*d];t.quad(l(0,-.008),l(.142,-.002),l(.142,.002),l(0,.008),1),t.quad(l(0,.008),l(.142,.002),l(.142,-.002),l(0,-.008),1)}for(let o=0;o<12;o++){let l=o/12*Math.PI,h=(o+1)/12*Math.PI;t.quad(c(h,0,.02),c(l,0,.02),c(l,.25,.02),c(h,.25,.02),12),t.quad(c(h,.215,.024),c(l,.215,.024),c(l,.235,.024),c(h,.235,.024),21)}for(let o=0;o<8;o++){let l=Math.PI-(o+.5)/8*Math.PI,h=c(l,.175,.025),d=.03,u=.02,g=((o+1)*102.4+51)/1024;t.quad([h[0],h[1]-d,h[2]+u],[h[0],h[1]-d,h[2]-u],[h[0],h[1]+d,h[2]-u],[h[0],h[1]+d,h[2]+u],16,[g-.033,.462],[g+.033,.462],[g+.033,.978],[g-.033,.978])}}lobby(t,e,n,i,s){let r=i(n.x0),a=i(n.x1),c=i(n.z0),o=i(n.z1),l=_s,h=qo(n),d=[i(86),i(155)],u=[...new Set(h.map(v=>v[0]))].map(v=>i(v+2)),g=d[0]+.75,m=d[1]-.75,p=r+2.6,x=a-2.6;t.floor(r,c,a,o,0,14),t.floor(p+.5,g+.5,x-.5,m-.5,.012,5);for(let[v,y,b,S,w]of[[p,g,x,g+.5,T=>[T[0],T[2]-g]],[p,m-.5,x,m,T=>[T[0],m-T[2]]],[p,g+.5,p+.5,m-.5,T=>[T[2],T[0]-p]],[x-.5,g+.5,x,m-.5,T=>[T[2],x-T[0]]]])t.floor(v,y,b,S,.012,15,w);let _=(v,y,b,S)=>{let w=v===0||v===1?1:-1,T=v%2,E=(I,N,O)=>T?[y+w*O,N,I]:[I,N,y+w*O],C=(I,N,O,R,P,F,z,U,B,k)=>{let V=[E(I,O,P),E(N,O,P),E(N,R,P),E(I,R,P)],Y=[[z,B],[U,B],[U,k],[z,k]];T===0==w>0?t.quad(...V,F,...Y):t.quad(V[1],V[0],V[3],V[2],F,Y[1],Y[0],Y[3],Y[2])};C(b,S,W,W+.3,0,23,b,S,1,0),C(b,S,W+.3,4.65,0,19,b,S,1,0),C(b,S,4.65,5.3,0,0,b,S,0,1),C(b,S,5.3,5.95,0,10,b,S,1,0),C(b,S,5.95,l,0,0,b,S,0,1),t.run(v,y,b,S,[[0,W-.1],[.05,W-.08],[.06,W-.02],[.16,W+.02],[.19,W+.03],[.19,W+.07],[0,W+.08]],0,-1,-1),t.run(v,y,b,S,[[0,W+.3],[.1,W+.32],[.22,W+.36],[.24,W+.42],[0,W+.43]],[0,0,1,0],-1,-1),t.run(v,y,b,S,[[0,4.62],[.07,4.66],[.1,4.78],[.24,4.86],[.24,4.93],[0,4.94]],[0,24,0,1,0],-1,-1),t.run(v,y,b,S,[[0,5.26],[.05,5.28],[.05,5.33],[0,5.34]],1,-1,-1),t.run(v,y,b,S,[[0,5.92],[.1,5.95],[.16,6.05],[.16,6.1],[0,6.11]],[0,1,0,0],-1,-1);let A=Math.round((S-b)/1.2);for(let I=1;I<A;I++){let N=b+(S-b)*I/A,[O,,R]=E(N,0,.13);t.turn(O,W+.43,R,[[.075,0],[.075,.05],[.05,.075],[.056,.3],[.05,.8],[.044,1],[.066,1.03],[.075,1.08],[.075,1.12]],[0,0,1,9,9,1,1,0,0],8)}};_(0,c,r,a),_(2,o,r,a),_(1,r,c,o),_(3,a,c,o);let M=(v,y)=>{let S=(w,T,E,C)=>t.box(v-.43-E,w,y-.43-E,v+.43+E,T,y+.43+E,C,"b");S(0,.34,.09,14),S(.34,.42,.06,1),S(.42,4.42,0,9),S(1.18,1.24,.02,1),S(4.42,4.5,.03,1),S(4.5,4.86,.015,10),S(4.86,4.94,.05,1),S(4.94,5.1,.11,0),S(5.1,5.18,.17,1),s(v-.43-.06,y-.43-.06,v+.43+.06,y+.43+.06,0,5.2)};for(let[v,y]of h)M(i(v+2),i(y+2));this.beams(t,r,a,c,o,u,d,l,17);for(let v=0;v+1<u.length;v++)v%2===0&&this.chandelier(t,(u[v]+u[v+1])/2,(d[0]+d[1])/2,l,1);for(let[v,y]of h)for(let b of[-1,1])this.sconce(t,i(v+2)+b*.45,2.35,i(y+2),b)}beams(t,e,n,i,s,r,a,c,o){let d=(g,m,p,x,_)=>{let M=(w,T,E)=>_?[E,T,w]:[w,T,E],v=(w,T,E,C,A)=>{let I=[M(g,C,w),M(m,C,w),M(m,A,w),M(g,A,w)],N=[[g,1],[m,1],[m,0],[g,0]];T?t.quad(I[1],I[0],I[3],I[2],E,N[1],N[0],N[3],N[2]):t.quad(...I,E,...N)},y=!!_;v(x,y,10,5.239999999999999,5.920000000000001),v(p,!y,10,5.239999999999999,5.920000000000001);for(let[w,T,E]of[[5.18,5.239999999999999,1],[5.920000000000001,5.98,1]])v(x+.012,y,E,w,T),v(p-.012,!y,E,w,T);let b=[M(g,5.18,p-.012),M(m,5.18,p-.012),M(m,5.18,x+.012),M(g,5.18,x+.012)],S=[[g,0],[m,0],[m,1],[g,1]];y?t.quad(b[1],b[0],b[3],b[2],10,S[1],S[0],S[3],S[2]):t.quad(...b,10,...S)};for(let g of a)d(e,n,g-.3,g+.3,0);for(let g of r)d(i,s,g-.27,g+.27,1);let u=[e,...r,n];for(let g=0;g+1<u.length;g++)for(let m=1;m<4;m++){let p=u[g]+(u[g+1]-u[g])*m/4;t.box(p-.085,5.98-.02,i,p+.085,c,s,8.2,"t"),t.box(p-.1,5.98-.035,i,p+.1,5.98-.015,s,1,"t")}t.ceil(e,i,n,s,c,o);for(let g of a)t.box(e,5.98,g-.3,n,c,g+.3,8.1,"tb");for(let g of r)t.box(g-.27,5.98,i,g+.27,c,s,8.1,"tb")}sconce(t,e,n,i,s){t.glow.push(e+s*.14,n+.1,i,.95),t.box(Math.min(e,e+s*.02),n-.16,i-.05,Math.max(e,e+s*.02),n+.16,i+.05,21),t.rod([[e+s*.01,n-.05,i],[e+s*.1,n-.09,i],[e+s*.13,n-.02,i]],.01,21,5),t.turn(e+s*.13,n-.02,i,[[.045,0],[.05,.02],[.07,.06],[.078,.2],[.06,.26],[.05,.26]],[21,21,11,11,11,21],8),t.turn(e+s*.13,n+.24,i,[[.075,0],[.05,.06],[.01,.11],[.001,.13]],21,8)}chandelier(t,e,n,i,s){let r=s===1?3.95:4.35,a=s===1?.78:.85,c=s===1?21:1;t.glow.push(e,r+.25,n,3.4),t.rod([[e,i,n],[e,r+1,n]],.014,c,5);for(let h=0;h<9;h++)t.turn(e,r+1.05+h*(i-r-1.2)/9,n,[[0,0],[.034,.02],[.034,.05],[0,.07]],c,6);t.turn(e,i,n,[[.14,0],[.13,-.05],[.03,-.1]],c,10),t.turn(e,r,n,[[0,-.22],[.05,-.19],[.075,-.1],[.04,0],[.055,.08],[.03,.2],[.045,.45],[.02,.6],[.05,.78],[.02,1]],c,10);let o=(h,d,u)=>{let g=[];for(let m=0;m<=32;m++){let p=m/32*6.28319;g.push([e+Math.cos(p)*h,d,n+Math.sin(p)*h])}t.rod(g,u,c,6)};o(a,r,.022),o(a,r+.1,.014),o(a*.52,r+.42,.016);let l=s===1?12:14;for(let h=0;h<l;h++){let d=h/l*6.28319,u=Math.cos(d),g=Math.sin(d),m=e+u*(a+.05),p=n+g*(a+.05);if(t.rod([[e+u*a,r,n+g*a],[m,r+.02,p],[m,r+.1,p]],.01,c,4),t.turn(m,r+.1,p,[[.012,-.01],[.045,0],[.048,.012],[.018,.016]],c,8),t.turn(m,r+.11,p,[[.015,0],[.015,.13],[0,.135]],22,6),t.turn(m,r+.245,p,[[0,0],[.02,.022],[.024,.045],[.012,.08],[0,.105]],11,7),h%3===0&&t.rod([[e+u*a,r+.1,n+g*a],[e+u*a*.75,r+.3,n+g*a*.75],[e+u*.05,r+.72,n+g*.05]],.011,c,4),h%2===0){let x=e+u*a*.52,_=n+g*a*.52;t.turn(x,r+.43,_,[[.035,0],[.014,.01],[.014,.1],[0,.105]],[c,22,22,22],6),t.turn(x,r+.54,_,[[0,0],[.018,.02],[.021,.04],[0,.09]],11,6)}if(s===2)for(let x=0;x<3;x++)t.turn(e+u*a*(1-x*.22),r-.04-x*.055,n+g*a*(1-x*.22),[[0,-.05],[.012,-.03],[0,0]],11,4)}}ball(t,e,n,i,s,r){let a=i(n.x0),c=i(n.x1),o=i(n.z0),l=i(n.z1),h=_s;t.floor(a,o,c,l,0,6);let d=(b,S,w,T)=>{let E=b===0||b===1?1:-1,C=b%2,A=(O,R,P)=>C?[S+E*P,R,O]:[O,R,S+E*P],I=(O,R,P,F,z)=>{let U=[A(O,P,0),A(R,P,0),A(R,F,0),A(O,F,0)],B=[[O,1],[R,1],[R,0],[O,0]];C===0==E>0?t.quad(...U,z,...B):t.quad(U[1],U[0],U[3],U[2],z,B[1],B[0],B[3],B[2])};I(w,T,W,W+.3,23),I(w,T,W+.3,5.6,0),I(w,T,5.6,6,23),I(w,T,6,h,0),t.run(b,S,w,T,[[0,W-.05],[.06,W-.03],[.1,W+.02],[0,W+.03]],1,-1,-1),t.run(b,S,w,T,[[0,W+.3],[.1,W+.33],[.12,W+.39],[0,W+.4]],[0,1,0],-1,-1),t.run(b,S,w,T,[[0,6],[.06,6.03],[.1,6.2],[.3,6.42],[.36,6.44],[.36,6.52],[0,6.53]],[0,0,0,1,0,0],-1,-1);let N=Math.round((T-w)/2.4);for(let O=0;O<=N;O++){let R=Math.max(w+.16,Math.min(T-.16,w+(T-w)*O/N)),P=(F,z,U,B,k)=>{let V=[A(R-U,F,0),A(R+U,z,B)];t.box(Math.min(V[0][0],V[1][0]),F,Math.min(V[0][2],V[1][2]),Math.max(V[0][0],V[1][0]),z,Math.max(V[0][2],V[1][2]),k)};e&&n.side===(b===2?1:0)&&b%2===0&&Math.abs(R-n.gx)<1.3||(P(0,.22,.15,.07,0),P(.22,2.86,.12,.05,0),P(2.86,2.96,.15,.08,1),P(3.55,5.5,.12,.05,0),P(5.5,5.6,.15,.08,1))}};d(0,o,a,c),d(2,l,a,c),d(1,a,o,l),d(3,c,o,l),t.ceil(a,o,c,l,h,0);let u=Math.round((c-a)/4.4),g=Math.round((l-o)/4.4);for(let b=0;b<=u;b++){let S=a+(c-a)*b/u;t.box(S-.13,h-.24,o,S+.13,h,l,0,"t"),t.box(S-.05,h-.255,o,S+.05,h-.24,l,1,"t")}for(let b=0;b<=g;b++){let S=o+(l-o)*b/g;t.box(a,h-.235,S-.13,c,h,S+.13,0,"t"),t.box(a,h-.25,S-.05,c,h-.235,S+.05,1,"t")}for(let b=0;b<u;b++)for(let S=0;S<g;S++)(b+S)%2===0&&this.chandelier(t,a+(c-a)*(b+.5)/u,o+(l-o)*(S+.5)/g,h,2);let m=n.gate-n.s<(n.e-n.s)/2?1:0,p=m?c-4.2:a,x=m?c:a+4.2,_=o+4,M=l-4;t.box(p,0,_,x,.54,M,8.3,"b"),t.floor(p,_,x,M,.541,6),s(p,_,x,M,0,.54,1);for(let b=0;b<2;b++){let S=m?p-.3*(b+1):x+.3*b,w=.54-.18*(b+1);t.box(S,0,(_+M)/2-1,S+.3,w,(_+M)/2+1,8.2,"b"),s(S,(_+M)/2-1,S+.3,(_+M)/2+1,0,w,1)}let v=m?c-.22:a+.22,y=Math.round((M-_)/.11);for(let b=0;b<y;b++){let S=_+(M-_)*b/y,w=_+(M-_)*(b+1)/y,T=A=>v+Math.sin(A*17)*.07+Math.sin(A*5.3)*.05,E=[[T(S),.54,S],[T(w),.54,w],[T(w),5.3,w],[T(S),5.3,S]],C=[[S,0],[w,0],[w,5],[S,5]];m?t.quad(...E,25,...C):t.quad(E[1],E[0],E[3],E[2],25,C[1],C[0],C[3],C[2])}t.box(v-.28,5,_-.3,v+.28,5.55,M+.3,25),t.box(v-.3,5.52,_-.32,v+.3,5.6,M+.32,1),this.gates(r,e,n)}gates(t,e,n){let i=n.side?173:67,s=i*L;for(let r of[-1,1])t.box(n.gx+Math.min(r*.908,r*1),0,s,n.gx+Math.max(r*.908,r*1),Lt,s+L,0,"tb");t.box(n.gx-.908,2.36,s,n.gx+.908,Lt,s+L,0,"t"),this.frame(t,n.gx,s+(n.side?L:0),n.side?0:2,Lt,2),this.frame(t,n.gx,s+(n.side?0:L),n.side?2:0,Lt,2),this.plate(t,n.gx+(n.side?1.26:-1.26),s+(n.side?L:0),n.side?0:2,n.code)}lounge(t,e,n,i,s,r){let a=i(n.x0),c=i(n.x1),o=i(n.z0),l=i(n.z1),h=W;t.floor(a,o,c,l,0,6),t.floor(a+2.2,o+2.2,c-2.2,l-2.2,.01,3.1),t.ceil(a,o,c,l,h-.001,17);for(let d=a+1.2;d<c;d+=2.4)t.box(d-.11,h-.2,o,d+.11,h,l,8.2,"t");for(let d=o+2.6;d<l;d+=5.2)t.box(a,h-.26,d-.15,c,h,d+.15,8.1,"t");for(let[d,u,g,m]of[[0,o,a,c],[2,l,a,c],[1,a,o,l],[3,c,o,l]])t.run(d,u,g,m,Ms,8.2,-1,-1);this.gates(r,e,n)}};var Hr=f=>f<Fn;var fn={none:3.1,space:3.1,rings:3.1,food:3.72,walk:4.8,entry:7,cine:5.4,back:3.1,exit:3.1},Wr=[[1,.13,.52],[.08,.76,1],[.46,.14,1],[1,.74,.12],[1,.36,.09],[1,.07,.06],[.16,1,.34],[1,.86,.74],[.13,.24,1],[.92,.16,1]],Ae=0,Ut=1,kt=2,pe=3,yi=4,ws=5,Ts=6,Gr=7,Hn=8,kr=9,ta=12,xu=[Ut,pe,Ae,Ts,yi,Hn,ws,Ut,kr,pe,Ts,Gr],ea=f=>f==="walk"||f==="food"||f==="entry"||f==="cine",Vr=(f,...t)=>vt(f,...t)/4294967296,xi=new Map,un=new Map,sa=20;function _u(f,t){let e=f+":"+t,n=xi.get(e);if(n)return n;let i=Ot(f,t,6101);return n={i:t,x0:t*sa,w:i.int(9,12),d:i.int(6,8)},n.z1=Fn-1,n.z0=n.z1-n.d+1,n.s=n.z0+Math.floor(n.d/2),n.e=n.x0+Math.floor(n.w/2),xi.set(e,n),xi.size>40&&xi.delete(xi.keys().next().value),n}function ra(f,t,e){if(!Hr(e))return null;let n=_u(f,Math.floor((t+4)/sa));return t>=n.x0&&t<n.x0+n.w&&e>=n.z0&&e<=n.z1?n:null}function Ge(f,t,e){let n=ra(f,t,e);if(!n)return"none";let i=t-n.e,s=e-n.s,r=Math.abs(i),a=Vr(f,Math.floor(t/2),Math.floor(e/2),6102)<.55?"space":"rings";if(!s)return r===0?"entry":r%4===2?"food":r%4===0?"cine":"walk";if(!i&&Math.abs(s)===1)return"rings";let c=Vr(f,t,e,6104);return c<.1?"food":c<.17?"cine":c<.25?"walk":a}function Ss(f,t,e,n){let i=Ge(f,t,e),s=n?Ge(f,t,e-1):Ge(f,t-1,e);if(i==="none"||s==="none")return[];let r=Ot(f,t,e,n,6103),a=ea(i),c=ea(s);if(a&&c){let d=i==="entry"||s==="entry"?34:40;return[[120-d,120+d]]}if(a!==c)return[[96,144]];if(r()<.34)return[[70,170]];let o=r.int(48,58),l=r.int(160,170),h=r.int(20,28);return r()<.22?[[108,108+h]]:[[o,o+h],[l,l+h]]}function oa(f,t,e,n){let i=f+":"+t+":"+e;un.has(i)||un.set(i,n)}function Wn(f,t,e){let n=f+":"+t+":"+e,i=un.get(n);if(i)return i;let s=ra(f,t,e),r=Ge(f,t,e),a=Ot(f,t,e,6105);if(i={bx:t,bz:e,kind:r,mall:s,game:r==="space"||r==="rings",none:!s,exits:[],backs:[],cols:[],mach:[],neon:[],lamps:[],signs:[],keep:[],gaps:[],v:Math.floor(a()*4),top:fn[r]},un.set(n,i),un.size>90&&un.delete(un.keys().next().value),!s)return i;let c=i.gaps=[Ss(f,t,e+1,1),Ss(f,t+1,e,0),Ss(f,t,e,1),Ss(f,t,e,0)],o=i.next=[Ge(f,t,e+1),Ge(f,t+1,e),Ge(f,t,e-1),Ge(f,t-1,e)];if(i.dead=i.game&&a()<.16&&!(t===s.e&&Math.abs(e-s.s)===1)?1:0,c.forEach((l,h)=>{for(let[d,u]of l)i.keep.push(h===0?[d-3,222,u+3,240]:h===2?[d-3,0,u+3,18]:h===1?[222,d-3,240,u+3]:[0,d-3,18,u+3])}),r!=="entry")for(let l=0;l<4;l++){let h=l&1,d=l>>1,u=a();if(u<.13){let p=h?229:1,x=d?220:1;i.exits.push({x0:p,z0:x,x1:p+11,z1:x+20,sx:h,sz:d,nz:d?1:-1,door:d?x-1:x+20,dx:p+5.5})}else if(u<.13+(i.game||r==="food"?.3:.14)){let p=h?206:1,x=d?214:1;i.backs.push({x0:p,z0:x,x1:p+34,z1:x+26,sx:h,sz:d,door:d?x-1:x+26,dx:p+17,seed:vt(f,t,e,l,6106)})}}for(let l of i.backs)l.lit=Vr(l.seed,1)<.75?1:0;for(let l of i.exits)l.x=l.dx*L,l.zd=(l.sz?l.z0:l.z1)*L,i.keep.push([l.x0-3,l.z0-(l.sz?12:1),l.x1+3,l.z1+(l.sz?0:12)]);for(let l of i.backs)i.keep.push([l.x0-1,l.z0-(l.sz,1),l.x1+1,l.z1+1],[l.dx-6,l.door-9,l.dx+6,l.door+10]);i.game?Su(i,a):{food:Tu,walk:Au,entry:Eu,cine:Cu}[r](i,a),Iu(i,o,c);{let l=[...i.exits,...i.backs],h=(u,g,m=3,p=0)=>m<3.13&&l.some(x=>u>(x.x0-1.4)*L-p&&u<(x.x1+1.4)*L+p&&g>(x.z0-1.4)*L-p&&g<(x.z1+1.4)*L+p),d=(i.halos||[]).filter(u=>h(u[0],u[1],2.6,u[2]));i.neon=i.neon.filter(u=>{if(d.some(g=>Math.abs(Math.hypot(u.a[0]-g[0],u.a[2]-g[1])-g[2])<.02&&Math.abs(Math.hypot(u.b[0]-g[0],u.b[2]-g[1])-g[2])<.02))return!1;for(let g of[0,.25,.5,.75,1])if(h(u.a[0]+(u.b[0]-u.a[0])*g,u.a[2]+(u.b[2]-u.a[2])*g,(u.a[1]+u.b[1])/2))return!1;return!0}),i.halos&&(i.halos=i.halos.filter(u=>!d.includes(u))),i.stars&&(i.stars=i.stars.filter(u=>!h(u[0],u[1],2.5,.25))),i.spots&&(i.spots=i.spots.filter(u=>!h(u[0],u[1],2.9,.1)))}return i}var yu=(f,t)=>Math.hypot(t[0]-f[0],t[1]-f[1],t[2]-f[2]);function jt(f,t,e,n,i={}){if(f.neon.push({a:t,b:e,c:n,cap:1,r:i.r||.013,f:i.f||0,on:i.on==null?1:i.on,g:i.g==null?1:i.g}),i.w===0||i.on===0)return;let s=yu(t,e),r=Math.max(1,Math.round(s/(i.step||2.6)));for(let a=0;a<r;a++){let c=(a+.5)/r;oe(f,(t[0]+(e[0]-t[0])*c)/L,(t[2]+(e[2]-t[2])*c)/L,n,(i.w||.3)*Math.min(1,s/r/2.2),i.R||34)}}function _i(f,t,e,n,i,s,r={}){let a=r.n||20,c=r.a0||0,o=r.a1==null?Math.PI*2:r.a1,l=null;for(let h=0;h<=a;h++){let d=c+(o-c)*h/a,u=[t+Math.cos(d)*i,e,n+Math.sin(d)*i];l&&f.neon.push({a:l,b:u,c:s,ta:[-Math.sin(d-(o-c)/a),0,Math.cos(d-(o-c)/a)],tb:[-Math.sin(d),0,Math.cos(d)],r:r.r||.013,f:r.f||0,on:r.on==null?1:r.on,g:r.g==null?1:r.g}),l=u}r.w&&r.on!==0&&oe(f,t/L,n/L,s,r.w,r.R||38)}function oe(f,t,e,n,i,s=34){f.lamps.push({x:t,z:e,c:typeof n=="number"?Wr[n]:n,w:i,R:s})}var Mu=(f,t,e,n,i)=>f.some(s=>n>s[0]&&t<s[2]&&i>s[1]&&e<s[3]),qt=[{w:.68,d:.84,h:1.8},{w:.74,d:.92,h:1.9},{w:.74,d:1.62,h:1.86},{w:.62,d:1.36,h:1.72}],na=(f,t,e,n,i)=>{let s=Math.sin(i),r=Math.cos(i);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,c])=>[f+r*a*e/2+s*c*n/2,t-s*a*e/2+r*c*n/2])};function bu(f,t,e=.012){for(let n of[f,t])for(let i=0;i<4;i++){let s=n[i],r=n[(i+1)%4],a=r[1]-s[1],c=s[0]-r[0],o=Math.hypot(a,c),l=1e9,h=-1e9,d=1e9,u=-1e9;for(let g of f){let m=(g[0]*a+g[1]*c)/o;l=Math.min(l,m),h=Math.max(h,m)}for(let g of t){let m=(g[0]*a+g[1]*c)/o;d=Math.min(d,m),u=Math.max(u,m)}if(h<d+e||u<l+e)return!1}return!0}function ia(f,t,e,n,i,s,r){let a=qt[s],c=Math.sin(i),o=Math.cos(i),l=a.d/L/2+.3,h=e+c*l,d=n+o*l,u=Math.max(a.w,a.d)/L/2*(Math.abs(c*o)>.2?.92:1),g=Math.abs(o)>.9?a.w/L/2:Math.abs(c)>.9?a.d/L/2:u,m=Math.abs(o)>.9?a.d/L/2:Math.abs(c)>.9?a.w/L/2:u;if(h-g<1.2||d-m<1.2||h+g>239.8||d+m>239.8||Mu(f.keep,h-g,d-m,h+g,d+m)||f.cols.some(_=>Math.abs(_.x-h)<g+_.s+1.2&&Math.abs(_.z-d)<m+_.s+1.2))return null;let p=na(h*L,d*L,a.w,a.d,i);for(let _ of f.mach)if(Math.abs(_.x-h*L)<2.4&&Math.abs(_.z-d*L)<2.4&&bu(p,_.me||(_.me=na(_.x,_.z,qt[_.t].w,qt[_.t].d,_.a))))return null;let x={x:h*L,z:d*L,a:i,t:s,n:r,on:t()<(f.dead?.16:.8)?t()<.07?2:1:0,id:f.mach.length,s:Math.floor(t()*1e3)};return f.mach.push(x),x.on&&oe(f,h+c*(a.d/L/2+1.6),d+o*(a.d/L/2+1.6),xu[r],s===3?.13:.2,15),x}var Br=f=>{let t=f();return t<.36?0:t<.72?1:t<.85?3:2};function Su(f,t){let{kind:e}=f,n=e==="space";for(let o of[60,120,180])for(let l of[60,120,180])o===120&&l===120||f.cols.push({x:o,z:l,s:2,k:"sq"});let i=new Set,s=()=>{let o=Math.floor(t()*ta);for(i.size>8&&i.clear();i.has(o);)o=(o+1)%ta;return i.add(o),o},r=(o,l,h,d,u,g,m)=>{let p=0,x=0;for(;p<g;){let _=m==null?0:m<2&&x%3===2?1-m:m,M=qt[_].w/L+.35;if(p+M>g)break;t()>.06&&ia(f,t,o+h*(p+M/2),l+d*(p+M/2),u,_,s()),p+=M,x++}};for(let[o,l,h,d,u,g]of[[2,0,1,1,0,0],[0,0,239.9,1,0,Math.PI],[3,1,0,0,1,Math.PI/2],[1,239.9,0,0,1,-Math.PI/2]]){let m=5+t()*4;for(;m<232;){let p=16+t()*26;t()<.78&&r(l+d*m,h+u*m,d,u,g,Math.min(p,235-m),Br(t)),m+=p+5+t()*12}}let a=f.lay=Math.floor(t()*4),c=(o,l,h,d,u)=>{d?(r(o,l+.2,1,0,0,h,u),r(o,l-.2,1,0,Math.PI,h,u)):(r(o+.2,l,0,1,Math.PI/2,h,u),r(o-.2,l,0,1,-Math.PI/2,h,u))};if(a===0)for(let o of[42,80,100,140,160,198])for(let l of[30,74,134,178])t()<.4&&c(l,o,22+t()*16,1,Br(t));else if(a===1)for(let o of[42,80,100,140,160,198])for(let l of[30,74,134,178])t()<.4&&c(o,l,22+t()*16,0,Br(t));else if(a===2)for(let[o,l]of[[90,90],[150,90],[90,150],[150,150],[120,120],[36,90],[204,150],[90,204],[150,36]]){if(t()<.12)continue;let h=t()<.7?0:1,d=8,u=8.6;for(let g=0;g<d;g++)t()>.1&&ia(f,t,o+Math.sin(g/d*6.28319)*(u-qt[h].d/L-.4),l+Math.cos(g/d*6.28319)*(u-qt[h].d/L-.4),g/d*6.28319,h,s())}else{let o=Math.SQRT1_2,l=t()<.5?1:-1;for(let[h,d]of[[34,90],[90,34],[90,90],[150,90],[90,150],[150,150],[206,150],[150,206],[34,150],[206,90]]){if(t()<.34)continue;let u=25+t()*15,g=t()<.5?0:1,m=l>0?-Math.PI/4:Math.PI/4;r(h-o*u/2+Math.sin(m)*.6,d-l*o*u/2+Math.cos(m)*.6,o,l*o,m,u,g),r(h-o*u/2-Math.sin(m)*.6,d-l*o*u/2-Math.cos(m)*.6,o,l*o,m+Math.PI,u,g)}}if(n){for(let o=18;o<236;o+=34)for(let l=18;l<236;l+=34){let h=f.dead?t()<.2:t()<.74,d=t()<.16?Hn:kt,u=(Math.round(o/34)+Math.round(l/34))%2,g=t()<.06?1+Math.floor(t()*90):0,m=3.02;jt(f,[o*L-(u?.6:0),m,l*L-(u?0:.6)],[o*L+(u?.6:0),m,l*L+(u?0:.6)],d,{on:h?1:0,f:g,w:.95,r:.019,R:45,fix:1}),f.neon[f.neon.length-1].fix=u?1:2}f.stars=[];for(let o=0;o<26;o++){let l=12+t()*216,h=12+t()*216;f.cols.some(d=>Math.hypot(d.x-l,d.z-h)<7)||(f.stars.push([l*L,h*L,t()<.8?1:0]),t()<.5&&oe(f,l,h,Hn,.16,16))}}else{for(let[o,l]of[[90,90],[150,90],[90,150],[150,150],[30,120],[210,120],[120,30],[120,210],[30,30],[210,210],[30,210],[210,30]]){if(t()<(f.dead?.72:.26))continue;let h=1+t()*.7,d=t()<.62?Ut:t()<.5?kr:kt;_i(f,o*L,2.62,l*L,h,d,{n:26,r:.024,w:1.05,R:45,f:t()<.08?1+Math.floor(t()*90):0}),(f.halos=f.halos||[]).push([o*L,l*L,h])}f.spots=[];for(let o=0;o<14;o++){let l=14+t()*212,h=14+t()*212,d=t()<.7?kr:yi;f.cols.some(u=>Math.hypot(u.x-l,u.z-h)<7)||(f.spots.push([l*L,h*L,d]),oe(f,l,h,d,.4,26))}}}var wu=[[56,98],[120,98],[184,98],[56,142],[120,142],[184,142]];function Tu(f,t){for(let[s,r]of wu){f.cols.push({x:s,z:r,s:2.9,k:"rd",r:.56});for(let a of[2.36,2.52])_i(f,s*L,a,r*L,.66,pe,{n:22,r:.012,w:a>2.4?.34:0,R:26})}f.vend=[t()<.5,0,t()<.5,0].map(s=>s?1:0);for(let s of[0,2])if(!f.vend[s])for(let[r,a]of[[14,44],[196,226]])f.keep.push(s?[r-2,0,a+2,12]:[r-2,228,a+2,240]);f.steps=[],f.slabs=[];let e=f.v&1?-1:1,n=27*L/2,i=3.33;for(let s of[0,1]){let r=s?-1:1,a=[];for(let c=0;c<7;c++){let o=26+c*27,l=e>0?c:6-c,h=s?220-l*11:20+l*11,d=o*L,u=h*L,g=t()<.94?1:0,m={x:d,z:u,w:3.7,d:2.2,n:r,on:g,e:u-r*1.52,x0:c?d-n:.2,x1:c<6?d+n:48};f.steps.push(m),a.push(m),g&&oe(f,o,h,Ut,.66,36);let p=t()<.05?40:0;m.pk=t()<.95?1:0,jt(f,[m.x0+.06,i,m.e+r*.07],[m.x1-.06,i,m.e+r*.07],Ae,{on:m.pk,w:.48,r:.017,R:45,step:3,f:p})}for(let c=0;c<6;c++){let o=a[c],l=a[c+1],h=o.x1,d=Math.min(o.e,l.e),u=Math.max(o.e,l.e),g=(r>0?o.e>l.e:o.e<l.e)?1:-1;jt(f,[h+g*.07,i,d+.1],[h+g*.07,i,u-.1],Ae,{on:o.pk,w:0,r:.017})}f.slabs.push({n:r,L:a})}for(let[s,r]of[[120,120],[40,120],[200,120]])oe(f,s,r,[.78,.6,.92],.46,45)}var de={x0:109,z0:98,x1:131,z1:142};function Au(f,t){for(let i of[66,174])for(let s of[66,174])f.cols.push({x:i,z:s,s:3,k:"rd",r:.6});f.hole=de,f.keep.push([de.x0-3,de.z0-7,de.x1+3,de.z1+3]);let e=24,n=24;for(let i=0;i<5;i++)_i(f,e,3.62+i*.2,n,5.2,Ut,{n:40,r:.016,w:0});for(let i=0;i<12;i++){let s=i/12*6.28319;oe(f,120+Math.cos(s)*28,120+Math.sin(s)*28,Ut,.4,36)}f.waves=[];for(let i of[0,1,2,3])for(let[s,r]of[[44,78],[162,196]]){if(f.gaps[i].some(l=>l[1]>s-2&&l[0]<r+2)||f.keep.some(l=>l.length===4&&i===0&&l[3]>236&&l[0]<r&&l[2]>s&&l[1]<218))continue;f.waves.push({s:i,a:s,b:r});let a=(l,h,d)=>{let u=l*L;return i===0?[u,h,48-d]:i===2?[u,h,.2+d]:i===1?[48-d,h,u]:[.2+d,h,u]},c=null,o=14;for(let l=0;l<=o;l++){let h=s+(r-s)*l/o,d=a(h,1.62+Math.sin(l/o*6.28319*(f.v&1?1:-1))*.42+l/o*.5,.16);c&&jt(f,c,d,Ae,{w:l%3===1?.46:0,r:.015,R:34}),c=d}for(let l=0;l<4;l++){let h=s+4+l*(r-s-8)/3.4;jt(f,a(h-2.5,2.92,.3),a(h+3.5,2.92,.3),l%2?Gr:Ut,{w:.22,r:.012,R:26})}}for(let[i,s]of[[[2.52,2.52],[45.68,2.52]],[[45.68,2.52],[45.68,45.68]],[[45.68,45.68],[2.52,45.68]],[[2.52,45.68],[2.52,2.52]]])jt(f,[i[0],4.36,i[1]],[s[0],4.36,s[1]],Ae,{w:.42,r:.017,R:40,step:5.4});f.lean=[];for(let i of[0,1,2,3])for(let[s,r]of[[40,1],[200,-1]]){if(f.gaps[i].some(l=>l[0]<s+7&&l[1]>s-7)||t()<.3)continue;let a=St(i,s*L-r*.55,3.95,.16),c=St(i,s*L+r*.35,.62,.16);if([...f.exits,...f.backs].some(l=>c[0]/L>l.x0-3&&c[0]/L<l.x1+3&&c[2]/L>l.z0-3&&c[2]/L<l.z1+3))continue;let o=t()<.6?Ae:Ut;jt(f,a,c,o,{w:.34,r:.018,R:30}),f.lean.push([i,s*L+r*.35,o])}{let i=0;for(let[s,r,a]of[[24,11.4,0],[24,36.8,0],[12.4,24,1],[35.6,24,1]]){if(i++,t()<.3)continue;let c=[Ae,pe,Ut,Ts][(f.v+i)%4];aa(f,s,r,a?1.6:2.8,a?2.8:1.6,1,[4,7,3,7][(f.v+i)%4],c)}}for(let[i,s]of[[40,120],[200,120],[120,40],[120,200],[40,40],[200,200],[40,200],[200,40]])oe(f,i,s,t()<.5?[1,.56,.74]:[.86,.62,.92],.4,45)}function Eu(f,t){for(let e of[44,84,156,196])for(let n of[62,178])f.cols.push({x:e,z:n,s:3,k:"rd",r:.62});f.big=1;for(let e of[1,-1]){let n=e>0?.34:47.86;for(let i=0;i<9;i++){let s=3.62+i*.266,r=8.4,a=i<1||i>7?0:4.7;if(!a)jt(f,[24-r,s,n],[24+r,s,n],ws,{w:i?0:.5,r:.013,R:45,step:3.5});else for(let c of[-1,1])jt(f,[24+c*a,s,n],[24+c*r,s,n],i%2?ws:yi,{w:i===4?.3:0,r:.012,R:45,step:4})}for(let i of[-5.4,-1.8,1.8,5.4])jt(f,[24+i,.1,n+e*.04],[24+i,3,n+e*.04],Gr,{w:.3,r:.02,R:26});for(let i of[96,120,144])oe(f,i,e>0?9:231,ws,.7,45)}for(let[e,n]of[[60,120],[120,120],[180,120],[60,60],[180,60],[60,180],[180,180],[24,24],[216,24],[24,216],[216,216],[120,70],[120,170]])oe(f,e,n,[1,.27,.1],.42,45)}var qr=[[-3.3,-2.2,1.5,Ut],[-1.2,-1,1.9,Ut],[1.6,-2.4,1.1,kt],[2.9,.6,1.7,Ut],[.3,2,1.2,kt],[-2.8,2.1,1.35,pe],[4.3,2.8,.9,kt],[-4.6,.1,.8,kt]];function Cu(f,t){for(let n of[70,170])for(let i of[70,170]){f.cols.push({x:n,z:i,s:2.4,k:"rd",r:.46});for(let s of[4.6,4.86])_i(f,n*L,s,i*L,.6,kt,{n:20,r:.016,w:s>4.7?.5:0,R:34})}aa(f,24,24,6.4,2.6,0,1,pe);for(let[n,i]of[[24,24],[24,8.6],[24,39.4],[8.6,24],[39.4,24]])for(let[s,[r,a,c,o]]of qr.entries())_i(f,n+r,5.22-s*.034,i+a,c,o,{n:22,r:.012,w:c>1.4?.34:.16,R:36});let e=[[3.36,kt],[3.86,pe],[4.24,kt],[2.66,Ut],[2.58,yi]];for(let n of[0,1,2,3]){let i=f.gaps[n];for(let[s,r]of e){let a=s<3.1?[[1,...i[0]?[i[0][0]-2]:[239]],...i[0]?[[i[0][1]+2,239]]:[]]:[[1,239]];for(let[c,o]of a){let l=s<3?.1:.34,h=d=>n===0?[d*L,s,48-l]:n===2?[d*L,s,.2+l]:n===1?[48-l,s,d*L]:[.2+l,s,d*L];jt(f,h(c),h(o),r,{w:s===3.86?.26:s===4.24?.32:0,r:.013,R:40,step:4.4})}}}}function aa(f,t,e,n,i,s,r,a){let c=t/L,o=e/L,l=n/L/2,h=i/L/2;if(f.keep.some(m=>c+l+3>m[0]&&c-l-3<m[2]&&o+h+3>m[1]&&o-h-3<m[3])||f.cols.some(m=>Math.abs(m.x-c)<l+7&&Math.abs(m.z-o)<h+7))return;(f.isles=f.isles||[]).push({x:t,z:e,w:n,d:i,t:s,n:r,c:a}),f.keep.push([c-l-6,o-h-(s?6:15),c+l+6,o+h+(s?6:15)]);let d=s?2.3:2.4,u=n/2+.2,g=i/2+.2;for(let[m,p]of[[[-u,-g],[u,-g]],[[u,-g],[u,g]],[[u,g],[-u,g]],[[-u,g],[-u,-g]]])for(let[x,_,M]of[[d-.02,a,.5],[d+.66,s?a:kt,0]])jt(f,[t+m[0],x,e+m[1]],[t+p[0],x,e+p[1]],_,{w:M,r:.014,R:26,step:3})}var Ru=6;function Iu(f,t,e){if(!(f.game||f.kind==="entry")){for(let n=0;n<4;n++)if(e[n].length&&t[n]!=="none"&&t[n]!=="entry"&&t[n]!==f.kind&&!(t[n]==="walk"&&f.kind!=="cine"&&f.kind!=="food")){if(t[n]==="walk")continue;let i={food:8,cine:9}[t[n]],s=.06,r=3.48,a=[[24,48-s],[48-s,24],[24,.2+s],[.2+s,24]][n];f.signs.push({s:n,x:a[0],z:a[1],y:r,n:i||vt(f.bx,f.bz,n,6107)%Ru,c:i===8?Ae:i===9?Ut:[Ae,Ut,pe,Ts,kt,yi][vt(f.bx,f.bz,n,6108)%6]})}}}var St=(f,t,e,n)=>f===0?[t,e,48-n]:f===2?[t,e,.2+n]:f===1?[48-n,e,t]:[.2+n,e,t];var Pu=f=>`vec3(${f.map(t=>t.toFixed(3)).join(", ")})`,Lu=`const vec3 HU[10] = vec3[10](${Wr.map(Pu).join(", ")});`,Xr=`uniform sampler2D tM; ${Lu}
vec3 hue(float i) { return HU[int(clamp(i + .5, 0., 9.))]; }
float rn(float n) { return fract(sin(n * 91.345) * 47453.545); }
// a tube that is dying: long steady, then a stutter
float flick(float f) { if (f < .5) return 1.; float t = uTime * (.7 + rn(f) * .5) + f * 13.7, a = floor(t * 14.), s = floor(t * .31); return rn(s + f) > .45 ? 1. : mix(.12, 1., step(.42, rn(a + f))); }
vec3 up(vec2 p, float soft) { vec3 t = texture2D(uSM, (p + uBase) / SPAN).rgb; return t * t * 2.2 * gOut; }          // the tubes over a place, from below
`,ca=`
  vec3 c = col * LAMP * L * ao * shade * 1.55; c += (col + gloss * .04) * torch(vP, N); c += spec * gOut; c += glow * uPow; float LL = L + dot(glow, vec3(.3));
  gl_FragColor = vec4(grain(finish(c, vD, vP, min(1.5, LL)), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`,Du=`
vec3 skin(float k, float al, float y, vec3 n, vec3 m, vec3 m2, inout vec3 N, inout float gloss, inout vec3 glow, sampler2D tW) {
  vec3 col = vec3(.02); vec3 tg = vec3(n.z, 0., -n.x);
  if (k < 40.5) { // space: midnight blue, a band of stars in black light paint
    col = vec3(.030, .032, .085) * (.7 + .6 * m.g); if (y < .95) { col = vec3(.016, .015, .030) * (.8 + .5 * m2.g); gloss = .35; float g = abs(fract(al / .6) - .5); if (g > .490) col *= .3; } if (abs(y - .97) < .022) { col = vec3(.25); gloss = .7; }
    vec2 u = vec2(al, y) / .42, id = floor(u); vec2 q = fract(u) - .5 + (vec2(hash12(id), hash12(id + 7.)) - .5) * .55; float h = hash12(id + 3.), r = length(q); float s = h > .62 && y > 1.05 ? smoothstep(.055, .030, r * (1. + .9 * abs(sin(atan(q.y, q.x) * 2.5)))) : 0.; glow += hue(floor(hash12(id + 9.) * 9.9)) * s * .26 * gOut; }
  else if (k < 41.5) { // rings: black paint over brick, one line that shines
    vec2 u = vec2(al + step(.5, fract(y / .30)) * .15, y) / vec2(.30, .15); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.30, .15); float mo = smoothstep(.010, .004, min(e.x, e.y)); col = mix(vec3(.030, .026, .034) * (.7 + .6 * hash12(floor(u))), vec3(.012), mo) * (.7 + .6 * m2.g); gloss = .16 * (1. - mo); N = normalize(n + (tg * (hash12(floor(u) + 2.) - .5) + vec3(0., hash12(floor(u) + 5.) - .5, 0.)) * .06);
    float w = y - 1.34 - .10 * sin(al * 1.7) - .05 * sin(al * 4.1 + 1.); glow += vec3(.10, .85, .60) * (exp(-w * w * 5200.) * .34 + exp(-w * w * 160.) * .02) * gOut; float w2 = w - .11; glow += vec3(.95, .12, .62) * (exp(-w2 * w2 * 5200.) * .26) * gOut; }
  else if (k < 42.5) { // food court: pale paint above a dark dado
    col = vec3(.46, .42, .46) * (.86 + .24 * m.g); if (y < .92) { col = vec3(.030, .028, .034) * (.8 + .4 * m2.g); gloss = .5; float g = abs(fract(al / 1.2) - .5); if (g > .4955) col *= .25; } if (abs(y - .94) < .030) { col = vec3(.34, .33, .35); gloss = .8; } if (y > 2.52 && y < 2.60) { col = vec3(.05); } }
  else if (k < 43.5) { // concourse: laminated panels, lilac and rose
    vec2 u = vec2(al, y) / vec2(1.2, 1.035); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, 1.035); float h = hash12(floor(u) + 4.); col = mix(vec3(.50, .42, .50), vec3(.60, .46, .48), step(.62, h)) * (.90 + .16 * m.g); col *= 1. - .6 * smoothstep(.006, .003, min(e.x, e.y)); gloss = .45; if (y < .15) col = vec3(.05); }
  else if (k < 44.5) { // entrance: brown stone, ribs of shadow
    vec2 u = vec2(al + step(.5, fract(y / 1.24)) * .6, y) / vec2(1.2, .62); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(1.2, .62); col = vec3(.34, .245, .19) * (.72 + .4 * m2.g) * (.90 + .16 * hash12(floor(u))); col *= 1. - .5 * smoothstep(.008, .003, min(e.x, e.y)); gloss = .35; }
  else if (k < 45.5) { // cinema: blue grey, a carpet halfway up
    col = vec3(.25, .245, .33) * (.86 + .24 * m.g); if (y < .82) { col = vec3(.045, .030, .080) * (.7 + .6 * m2.r); } if (abs(y - .84) < .022) { col = vec3(.40, .39, .42); gloss = .8; } if (y > 3.3) col *= .72; }
  else { // staff: painted block, a green stripe
    vec2 u = vec2(al + step(.5, fract(y / .40)) * .2, y) / vec2(.40, .20); vec2 e = (.5 - abs(fract(u) - .5)) * vec2(.40, .20); col = (y < 1.3 ? vec3(.17, .25, .21) : vec3(.50, .51, .45)) * (.80 + .3 * m.g); col *= 1. - .30 * smoothstep(.012, .004, min(e.x, e.y)); gloss = .25; if (abs(y - 1.3) < .02) col = vec3(.05, .08, .06); }
  return col; }`;function la(f){let t=qr.map(([e,n,i,s])=>`vec4(${[e,n,i,s].map(r=>r.toFixed(2)).join(", ")})`).join(", ");return re({d:{ARCM:1},vs:"varying vec3 vP, vL, vN; varying float vD, vK; attribute float kind; varying vec2 vUv; void main() { vL = position; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vec4 mv = modelViewMatrix * vec4(position, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",u:{tM:{value:f.macro},tA:{value:f.arc_art_c},tS:{value:f.arc_sign},tC0:{value:f.arc_car0_c},tC1:{value:f.arc_car1_c},tU:{value:f.arc_mur_c},tC:{value:f.carpet_c},tW:{value:f.wall_c}},fs:"varying vec2 vUv;"+Xr+"uniform sampler2D tA, tS, tC0, tC1, tU, tC, tW;"+Du+`
const vec4 CI[8] = vec4[8](${t});
float seg(vec2 p, vec2 a, vec2 b) { vec2 d = b - a, q = p - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0., 1.)); }
float ln(float d, float w) { return smoothstep(w, w * .35, abs(d)); }
// the red sign over the way in, as the floor sees it. p: a point on its wall: along it, height
vec3 sign0(vec2 p, float s) { vec3 o = vec3(0.); vec2 u = vec2(p.x / 7.7 + .5, (p.y - 3.46) / 1.925); if (u.x > 0. && u.x < 1. && u.y > 0. && u.y < 1.) { vec3 t = texture2D(tS, vec2(u.x, .75 + u.y * .25), s).rgb; o += vec3(1.7, .30, .20) * t.r + vec3(1., .10, .06) * t.g * .9; }
  if (abs(p.x) < 8.4 && p.y > 3.5 && p.y < 5.9) { float r = abs(fract((p.y - 3.62) / .266 + .5) - .5) * .266; float side = abs(p.x) > 4.7 || p.y < 3.75 || p.y > 5.6 ? 1. : 0.; o += vec3(1., .16, .08) * exp(-r * r * 900. / (1. + s)) * side * .8; } for (float i = -1.5; i < 2.; i += 1.) { float d = abs(p.x - i * 3.6); if (p.y < 3. && d < .4) o += vec3(1., .84, .70) * exp(-d * d * 260. / (1. + s * .5)) * .8; } return o; }
void main() {
  vec3 n = normalize(vN), N; if (!gl_FrontFacing) n = -n; N = n; float k = floor(vK + .001), tn = floor(fract(vK + .001) * 10. + .1), gloss = .1, ao = 1., shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .14); float L = l.x; vec2 u = vUv; vec3 col = vec3(.02), glow = vec3(0.), spec = vec3(0.), V = normalize(vP - cameraPosition), R; vec3 m = texture2D(tM, vP.xz * .083 + vP.y * .1).rgb, m2 = texture2D(tM, (abs(n.y) > .5 ? vP.xz : vec2(vP.x + vP.z, vP.y)) * .6).rgb; vec2 h; float t0 = max(.02, vP.y);
  if (k < .5) { col = vec3(.022, .020, .026) * (.8 + .5 * m2.g); gloss = .45; }                                                                             // black paint
  else if (k < 1.5) { col = vec3(.40, .40, .43) * (.7 + .4 * m2.g); gloss = 1.4; }                                                                             // steel
  else if (k < 3.5) { // the two carpets: what is drawn on them shines in black light
    bool sp = k < 2.5; vec3 q = sp ? texture2D(tC0, vP.xz / 3.1).rgb : texture2D(tC1, vP.xz / 4.6).rgb; float w = smoothstep(.50, .95, m.g + .3 * m.b); q = mix(q, vec3(dot(q, vec3(.33))) * .8, w * .45); col = q * 1.1 + (sp ? vec3(.016, .016, .085) : vec3(.016, .013, .017)); float uv = L * (gTint.b * 1.0 + gTint.r * .28); glow += q * q * (sp ? 1.35 : 1.7) * uv * 3.0 + q * .014 * gOut; col *= .85 + .3 * m2.g; col *= mix(1., .55, smoothstep(.66, .9, m.b * .8 + m2.b * .3)); gloss = 0.; }
  else if (k < 4.5) { // food court: small pinwheels of white and grey, polished by many shoes
    vec2 g = vP.xz / .30, f = fract(g); float d = step(f.x, .34) * step(f.y, .34), e = step(.34, f.x) * step(f.y, .34) * step(f.x, .67), a = step(f.x, .34) * step(.34, f.y) * step(f.y, .67); col = mix(vec3(.60, .57, .60), vec3(.16, .155, .18), max(d, max(e * .8, a * .8))); vec2 j = abs(fract(g * 3.) - .5); col *= 1. - .35 * smoothstep(.47, .495, max(j.x, j.y)); col *= .74 + .36 * m.g; gloss = .85; }
  else if (k < 5.5) { // concourse: tiles laid across, bands of rose, grey and blue
    mat2 rt = mat2(.7071, -.7071, .7071, .7071); vec2 q = rt * vP.xz, g = q / .30, id = floor(g); float b = mod(floor(id.x / 4.) + floor(id.y / 6.), 4.); float hh = hash12(id); col = b < .5 ? vec3(.62, .54, .56) : (b < 1.5 ? vec3(.50, .36, .38) : (b < 2.5 ? vec3(.24, .22, .27) : vec3(.44, .44, .54))); col = mix(col, vec3(.63, .57, .56), step(.60, hh) * .8) * (.88 + .16 * hash12(id + 5.)); vec2 e = abs(fract(g) - .5); col *= 1. - .45 * smoothstep(.478, .492, max(e.x, e.y)); col *= .78 + .32 * m.g; gloss = 1.1; N = normalize(n + (vec3(hash12(id + 2.), 0., hash12(id + 3.)) - .5) * .012); }
  else if (k < 6.5) { // entrance: a mosaic of small stones under old wax
    vec2 g = vP.xz / .10, id = floor(g); vec2 q = abs(fract(vP.xz / .8) - .5); float d = step(q.x + q.y, .30) + step(abs(q.x - q.y), .04); col = mix(vec3(.34, .22, .16), vec3(.17, .085, .060), clamp(d, 0., 1.)) * (.75 + .5 * hash12(id)); vec2 e = abs(fract(g) - .5); col *= 1. - .4 * smoothstep(.42, .48, max(e.x, e.y)); col *= .8 + .3 * m.g; gloss = 1.7; N = normalize(n + (vec3(m2.r, 0., m2.b) - .5) * .020 + (vec3(hash12(id), 0., hash12(id + 3.)) - .5) * .010); }
  else if (k < 7.5) { // cinema: pale terrazzo, dark red squares scattered in it
    vec2 g = vP.xz / .60, id = floor(g); float s = hash12(id + 11.); vec2 q = abs(fract(g) - .5); col = vec3(.50, .47, .48) * (.84 + .30 * hash12(floor(vP.xz / .018))) ; if (s > .82 && max(q.x, q.y) < .25) col = vec3(.22, .055, .060); col *= 1. - .30 * smoothstep(.488, .496, max(q.x, q.y)); col *= .8 + .3 * m.g; gloss = 1.05; }
  else if (k < 8.5) { // ceiling of the space halls: dark blue boards that shine a little
    vec2 g = vP.xz / .62, e = abs(fract(g) - .5); col = vec3(.022, .024, .060) * (.7 + .6 * hash12(floor(g))); float r = smoothstep(.478, .490, max(e.x, e.y)); col = mix(col, vec3(.06, .06, .09), r); vec3 q = up(vP.xz, 1.); spec += q * .10; R = reflect(V, n); vec4 fl = lightAt(vP.xz + R.xz / max(.08, -R.y) * 2.4); spec += fl.x * gTint * .035; }
  else if (k < 9.5) { col = vec3(.012, .012, .014) * (.6 + .8 * m2.g); spec += up(vP.xz, 1.) * .05; }                                                          // black, somewhere up there
  else if (k < 10.5) { // plaster: takes on every colour
    col = vec3(.50, .47, .50) * (.86 + .18 * m.g); vec2 g = vP.xz / 1.2, e = abs(fract(g) - .5); if (tn > .5) col *= 1. - .22 * smoothstep(.492, .497, max(e.x, e.y)); spec += up(vP.xz, 1.) * .55 * col; shade = .85; }
  else if (k < 11.5) { float f = flick(floor(u.x + .5)), c0 = .55 + .45 * abs(dot(V, n)); glow = (hue(tn) * 2.6 + vec3(.85) * c0) * f * u.y * gOut + vec3(.05) * (1. - u.y); col = vec3(.30); }                // a tube
  else if (k < 12.5) { // a face lit by a tube that runs along it; u.y: how far from the tube, u.x: does it burn
    col = vec3(.50, .46, .50) * (.88 + .16 * m.g); float d = u.y; vec3 hh = hue(tn); hh = mix(hh, hh * hh, .5); glow = hh * (.95 / (1. + d * d * 26.) + .22 / (1. + d * 1.6)) * u.x * gOut * (.88 + .16 * m.g); shade = .16; }
  else if (k < 13.5) { // a poster with light behind it (tn 0), or only paper (tn 1)
    vec3 q = texture2D(tA, u).rgb; if (tn < .5) { col = vec3(0.); glow = q * 1.10 * gOut + q * .02; gloss = .5; } else { col = q * .9; gloss = .12; } }
  else if (k < 14.5) { vec3 q = texture2D(tS, u).rgb; col = vec3(.022, .020, .026) * (.8 + .5 * m2.g) + q.b * .05; vec3 H = hue(tn); glow = (H * q.g * .85 + (H * 1.7 + vec3(.75)) * q.r) * gOut; glow *= smoothstep(.0, .06, max(q.g, q.r)); }          // letters of light
  else if (k < 15.5) { col = texture2D(tU, u).rgb * (.80 + .3 * m.g); gloss = .06; glow = col * .035 * gOut; }                                                    // a mural
  else if (k < 16.5) { // the mirrored ceiling of the cinema: the rings again, further up, and the floor upside down
    vec2 g = vP.xz / .60, id = floor(g), e = abs(fract(g) - .5); vec3 nn = normalize(n + (vec3(hash12(id), 0., hash12(id + 4.)) - .5) * .05); R = reflect(V, nn); vec2 q = vL.xz + R.xz / max(.10, -R.y) * .22 - V.xz * 0.; vec3 a = vec3(0.); vec2 cm = q - 24., ac = abs(cm); if (max(ac.x, ac.y) > 7.7) cm -= ac.x > ac.y ? vec2(sign(cm.x) * 15.4, 0.) : vec2(0., sign(cm.y) * 15.4); for (int i = 0; i < 8; i++) { float d = abs(length(cm - CI[i].xy) - CI[i].z); a += hue(CI[i].w) * (exp(-d * d * 2600.) * 1.8 + exp(-d * 9.) * .16); }
    float down = 5.2 / max(.12, -R.y); vec4 fl = lightAt(vP.xz + R.xz * min(down, 14.)); col = vec3(0.); glow = a * .62 * gOut + fl.x * gTint * vec3(.50, .47, .50) * .34; glow *= 1. - .75 * smoothstep(.484, .494, max(e.x, e.y)); }
  else if (k < 17.5) { col = (tn < .5 ? vec3(.36, .35, .41) : (tn < 1.5 ? vec3(.60, .56, .58) : (tn < 2.5 ? vec3(.40, .29, .22) : vec3(.05, .05, .06)))) * (.86 + .22 * m2.g); gloss = tn < .5 ? 1.0 : .4; ao = 1. - .4 * exp(-vP.y / .12); spec += up(vP.xz + n.xz * 1.2, 1.) * .35 * (.1 + col); }          // columns
  else if (k < 18.5) { col = vec3(.075, .078, .085) * (.7 + .6 * m2.g); gloss = .5; float w = sin(u.x * 46.); N = normalize(n + vec3(0., 0., 0.) + w * .2 * vec3(n.z, 0., -n.x)); }                                    // ducts
  else if (k < 19.5) { vec3 q = texture2D(tS, vec2(u.x * .5, .125 + u.y * .125)).rgb; col = vec3(.09, .008, .006); glow = mix(vec3(.12, .003, .0), vec3(2.0, .30, .16), q.r) * max(gOut, .5); }                 // EXIT
  else if (k < 20.5) { col = skin(40. + tn, abs(n.x) > .5 ? vL.z : vL.x, vP.y, n, m, m2, N, gloss, glow, tW); }                                            // the walls above three metres
  else if (k < 21.5) { col = vec3(.03); gloss = 1.; R = reflect(V, normalize(n + (m2 - .5) * .05)); vec4 fl = lightAt(vP.xz + R.xz * 2.2); spec = fl.x * gTint * .55 * (.8 + .4 * m.g) + up(vP.xz + R.xz * 1.5, 1.) * .4; glow += hue(1.) * exp(-u.y * 3.) * .10 * u.x; }       // slanted mirrors
  else if (k < 22.5) { col = texture2D(tC, u).rgb; gloss = 0.; } else if (k < 23.5) { col = vec3(.55, .54, .47) * (.8 + .3 * m.g); vec2 g = vP.xz / .6, e = abs(fract(g) - .5); col *= 1. - .5 * smoothstep(.478, .49, max(e.x, e.y)); }          // the way out; the staff's ceiling
  else if (k > 25.5) { // a shop that has its shutter down
    float y = u.y / .085, f = fract(y); col = vec3(.20, .20, .215) * (.70 + .45 * m2.g) * (.62 + .55 * f); N = normalize(n + vec3(0., (f - .5) * 1.1, 0.)); gloss = .55; col *= mix(1., .55, smoothstep(.70, .92, m.b * .7 + m2.r * .4)); if (abs(fract(u.x / 1.6) - .5) > .485) col *= .5; }
  else if (k < 24.5) { glow = hue(tn) * 1.5 * u.y * gOut; col = vec3(.4); }                                                                                      // a lamp glass
  else { col = vec3(.30, .30, .31) * (.7 + .4 * m2.g); vec2 g = vP.xz / .30, e = abs(fract(g) - .5); col *= 1. - .3 * smoothstep(.47, .49, max(e.x, e.y)); gloss = .4; }   // staff floor
  if (n.y > .7 && gloss > .7 && k > 3.5 && k < 7.5) { // polished floors: what hangs above, and what stands at their edges
    R = reflect(V, N); float fr = .035 + .75 * pow(1. - max(0., -dot(V, N)), 4.); float H = k < 4.5 ? 3.4 : (k < 5.5 ? 3.9 : (k < 6.5 ? 6.8 : 5.1)); float t = H / max(.05, R.y); vec2 q = vP.xz + R.xz * min(t, 26.); spec += up(q, 1.) * fr * gloss * 2.0 * smoothstep(30., 8., t); vec4 fl = lightAt(vP.xz + R.xz * 1.4); spec += fl.x * gTint * fr * gloss * .42; lightAt(vP.xz);
    if (k > 5.5 && k < 6.5) { float tz = R.z < 0. ? (vL.z - .34) / max(1e-3, -R.z) : (47.86 - vL.z) / max(1e-3, R.z); vec2 p = vec2(vL.x + R.x * tz - 24., R.y * tz); p.x *= R.z < 0. ? 1. : -1.; p += (m2.rg - .5) * vec2(.02, .09) * min(tz, 20.) * .10; float so = clamp(tz * .055, 0., 2.2); spec += sign0(p, so) * (.10 + 1.1 * fr) * .95; } }
  else if (gloss > .3 && n.y < .7) { R = reflect(V, N); float fr = pow(1. - abs(dot(V, N)), 4.); spec += L * gTint * gloss * (.025 + .35 * fr); }
  gTint = vec3(1.); L = lightAt(vP.xz + n.xz * .14).x;
`+ca,m:{side:$t}})}function ha(){return re({d:{ARCM:1},vs:"attribute vec3 to; attribute vec3 at; varying vec3 vP, vL, vN, vC; varying float vD, vK, vF, vS; varying vec2 vUv; void main() { vC = at; vUv = uv; vK = 0.; vN = vec3(0., 1., 0.); vL = position; vec4 w = modelMatrix * vec4(position, 1.); vec3 e = cameraPosition - w.xyz; vec3 s = cross(normalize(to), normalize(e)); vS = smoothstep(.34, .86, length(s)); s = s / max(.001, length(s)); float r = .20 + .016 * min(20., length(e)); vec3 off = s * uv.x * r + normalize(to) * uv.y * r * .55; w.xyz += off; vP = w.xyz; vF = at.z; vec4 mv = modelViewMatrix * vec4(position, 1.); mv.xyz += mat3(modelViewMatrix) * off; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",fs:"varying vec2 vUv; varying vec3 vC; varying float vF, vS;"+Xr+`void main() { lightAt(vP.xz); float d = length(vUv); float a = exp(-d * d * 4.5) * .40 + exp(-d * d * 90.) * .5; a *= smoothstep(1., .7, d) * vS; float f = 1. - exp(-pow(vD * uFog.x, 1.7)); gl_FragColor = vec4(hue(floor(vC.x + .5)) * a * flick(floor(vC.y + .5)) * gOut * (1. - .8 * f) * smoothstep(46., 34., vD), 1.);
  #include <colorspace_fragment>
}`,m:{transparent:!0,depthWrite:!1,blending:hi,side:$t}})}function ua(f){return re({d:{ARCM:1},vs:"attribute float art; attribute vec4 im; varying vec3 vP, vL, vN; varying float vD, vK; varying vec4 vI; varying vec2 vUv; void main() { vL = position; vUv = uv; vK = art; vI = im; vec4 p = instanceMatrix * vec4(position, 1.); vec4 w = modelMatrix * p; vP = w.xyz; vN = mat3(instanceMatrix) * normal; vec4 mv = modelViewMatrix * p; vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }",u:{tM:{value:f.macro},tA:{value:f.arc_art_c},tG:{value:f.arc_scr_c},tPlay:{value:null},uPlay:{value:-1}},fs:"varying vec2 vUv; varying vec4 vI;"+Xr+`uniform sampler2D tA, tG, tPlay; uniform float uPlay;
void main() {
  vec3 n = normalize(vN), N = n, V = normalize(vP - cameraPosition); if (!gl_FrontFacing) n = -n; float g = floor(vI.x + .5), on = floor(vI.y + .5), k = floor(vK + .5), sd = floor(vI.z + .5), gloss = .3, ao = mix(.45, 1., smoothstep(0., .5, vP.y)), shade = 1.; vec4 l = lightAt(vP.xz + n.xz * .16); float L = l.x; vec3 col = vec3(.022, .021, .025), glow = vec3(0.), spec = vec3(0.); vec2 u = vUv, a; float live = on > 1.5 ? mix(.10, 1., step(.30, rn(floor(uTime * 11.) + sd))) * step(.25, rn(floor(uTime * .4) + sd)) : on; vec3 m = texture2D(tM, vL.zy * .7 + sd * .13).rgb;
  float gx = mod(g, 8.), gy = floor(g / 8.);
  if (k < .5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); col = texture2D(tA, a).rgb * (.80 + .25 * m.g); col = mix(col, vec3(.10), smoothstep(.80, .95, m.b)); glow = col * L * gTint.b * .16; gloss = .25; }
  else if (k < 1.5) { vec2 o = g < 7.5 ? vec2(.5 + mod(g, 2.) * .25, .25 + floor(g / 2.) * .0625) : vec2((g - 8.) * .25, .5); a = vec2(o.x + u.x * .25, 1. - (o.y + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; float tb = .72 + .5 * exp(-pow((u.y - .5) * 2.4, 2.)); col = q * .25; glow = q * tb * 1.35 * live; gloss = .5; }
  else if (k < 2.5) { // the picture: rows of dots on bent glass, a bar that wanders, now and then a jump
    vec2 c = u - .5; c *= 1. + dot(c, c) * .16; float ed = max(abs(c.x), abs(c.y)); vec2 q = c + .5; vec3 p; if (uPlay > -.5 && abs(uPlay - sd) < .5) { vec2 e = (q - .5) * 1.13 + .5; p = texture2D(tPlay, clamp(e, 0., 1.)).rgb * step(abs(e.x - .5), .5) * step(abs(e.y - .5), .5); } else { float f = floor(uTime * (1.3 + rn(sd) * .7) + sd * 3.); float fr = mod(f, 7.); fr = fr > 4.5 ? 3. : mod(fr, 3.); q.y = fract(q.y + step(.985, rn(floor(uTime * 3.) + sd)) * .37); float i = g * 4. + fr; vec2 o = vec2(mod(i, 8.), floor(i / 8.)); p = texture2D(tG, vec2((o.x + clamp(q.x, .01, .99)) / 8., 1. - (o.y + 1. - clamp(q.y, .01, .99)) * .15625)).rgb; }
    float near = smoothstep(7., 1.5, vD); p *= mix(1., .72 + .40 * abs(sin(q.y * 160. * 3.1416 * .5)), near); p *= 1. + .16 * smoothstep(.08, .0, abs(fract(q.y - uTime * .07) - .5)); p += vec3(.002, .0025, .005); p *= smoothstep(.505, .485, ed); col = vec3(.006); glow = p * 1.55 * (uPlay > -.5 && abs(uPlay - sd) < .5 ? 1. : live) + vec3(.004); gloss = 1.3; }
  else if (k < 3.5) { vec2 o = vec2(mod(g, 8.) / 8., .5625 + floor(g / 8.) * .0625); a = vec2(o.x + u.x * .125, 1. - (o.y + (1. - u.y) * .0625)); col = texture2D(tA, a).rgb * (.7 + .3 * m.g); gloss = .5; ao = 1.; }
  else if (k < 4.5) { a = vec2(.5 + u.x * .125, 1. - (.625 + (1. - u.y) * .0625)); vec3 q = texture2D(tA, a).rgb; col = q; glow = q * smoothstep(.35, .7, q.r - q.g) * .9 * live; }
  else if (k < 5.5) { col *= .7 + .6 * m.g; } else if (k < 6.5) { col = vec3(.36, .36, .37); gloss = .8; }
  else if (k < 7.5) { a = vec2((gx + u.x) / 8., 1. - (gy + 1. - u.y) * .25); vec3 q = texture2D(tA, a).rgb; col = q * .6; vec2 c = u * vec2(5., 9.), id = floor(c); vec2 f = fract(c) - .5; float r = length(f), b = step(.62, hash12(id + sd)); float bl = step(.5, rn(floor(uTime * 2.5 + hash12(id) * 9.) + hash12(id) * 31.)); vec3 lc = hue(floor(hash12(id + 5.) * 6.9)); glow = (q * .30 + lc * b * bl * (smoothstep(.16, .10, r) * 1.6 + exp(-r * 7.) * .35)) * live; gloss = 1.; }
  else if (k > 8.5) { vec4 b = g < 7.5 ? vec4(g * .125 + .001, .1255, .123, .186) : (g < 8.5 ? vec4(.752, .002, .246, .121) : vec4(.502, .021, .246, .052)); vec3 q = texture2D(tA, b.xy + u * b.zw).rgb; col = q * .12; glow = q * 1.05 * live; gloss = .5; }
  else { a = vec2(mod(g, 4.) * .125 + u.x * .125, 1. - (.875 + (1. - u.y) * .125)); vec3 q = texture2D(tA, a).rgb; col = q * .2; glow = q * 1.15 * live; gloss = .6; }
  vec3 R = reflect(V, n); float fr = pow(1. - abs(dot(V, n)), 4.); spec += L * gTint * gloss * (.03 + .4 * fr) + up(vP.xz + R.xz * 1.5, 1.) * gloss * step(.05, R.y) * (.03 + .25 * fr); L = lightAt(vP.xz + n.xz * .16).x;
`+ca})}var Nu=[[[0,.03],[0,1.74],[.05,1.8],[.64,1.8],[.68,1.76],[.64,1.55],[.5,1.42],[.54,1.06],[.8,.98],[.84,.93],[.8,.86],[.7,.8],[.72,.1],[.7,.03]],[[0,.03],[0,1.82],[.06,1.9],[.7,1.9],[.76,1.84],[.76,1.62],[.66,1.58],[.56,1.46],[.62,1.08],[.88,1],[.92,.94],[.88,.84],[.74,.74],[.78,.12],[.74,.03]],[[0,.03],[0,1.8],[.06,1.86],[.44,1.86],[.5,1.8],[.44,1.56],[.34,1.46],[.4,1.06],[.62,.96],[.7,.86],[.66,.7],[.56,.6],[.56,.2],[.56,.03]]],Mi=new dt,fa=new dt,da=5.6,Uu=46,Yr=900,bi=class{constructor(){this.p=[],this.n=[],this.u=[],this.a=[],this.i=[]}quad(t,e,n){let i=this.p.length/3,s=t[1].map((o,l)=>o-t[0][l]),r=t[3].map((o,l)=>o-t[0][l]),a=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=Math.hypot(...a)||1;t.forEach((o,l)=>{this.p.push(...o),this.n.push(...a.map(h=>h/c)),this.u.push(...e[l]),this.a.push(n)}),this.i.push(i,i+1,i+2,i,i+2,i+3)}poly(t,e,n,i){let s=this.p.length/3,r=t.map(o=>new lt(o[0],o[1])),a=we.triangulateShape(r,[]),c=e>0?1:-1;t.forEach(o=>{this.p.push(e,o[1],o[2]),this.n.push(c,0,0),this.u.push(...i(o)),this.a.push(n)});for(let o of a){let[l,h,d]=o,u=t[l],g=t[h],m=t[d];((g[2]-u[2])*(m[1]-u[1])-(g[1]-u[1])*(m[2]-u[2]))*c<0?this.i.push(s+l,s+h,s+d):this.i.push(s+l,s+d,s+h)}}box(t,e,n,i,s,r,a){let c=[[0,0],[1,0],[1,1],[0,1]],o=(...l)=>this.quad(l,c,a);o([t,e,r],[i,e,r],[i,s,r],[t,s,r]),o([i,e,n],[t,e,n],[t,s,n],[i,s,n]),o([i,e,r],[i,e,n],[i,s,n],[i,s,r]),o([t,e,n],[t,e,r],[t,s,r],[t,s,n]),o([t,s,r],[i,s,r],[i,s,n],[t,s,n])}done(){let t=new At;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["art",this.a,1]])t.setAttribute(e,new ft(n,i));return t.setIndex(this.i),t}},qe=[[0,0],[1,0],[1,1],[0,1]],zu=[],Fu=[];function Ou(f){let t=new bi,e=new bi;if(f===3){let x=M=>M-.68,_=M=>.905-(M-.16)*.085;for(let M of[-1,1]){let v=M*.311,y=[[v,.645,x(.07)],[v,.645,x(1.335)],[v,.838,x(1.335)],[v,.945,x(.07)]];M>0?t.quad([y[1],y[0],y[3],y[2]],qe,3):t.quad(y,qe,3)}t.quad([[-.62/2+.03,_(1.3)-.049,x(1.3)],[.62/2-.03,_(1.3)-.049,x(1.3)],[.62/2-.03,_(.22)-.049,x(.22)],[-.62/2+.03,_(.22)-.049,x(.22)]],qe,7),t.quad([[-.62/2+.018,1.058,x(.2435)],[.62/2-.018,1.058,x(.2435)],[.62/2-.018,1.672,x(.2435)],[-.62/2+.018,1.672,x(.2435)]],qe,8),e.box(-.62/2,.61,x(.06),.62/2,.8,x(1.35),5);for(let M of[-1,1])e.box(M*.62/2-.014,.8,x(.06),M*.62/2+.014,.87,x(1.35),6);e.box(-.62/2-.01,1.02,x(.01),.62/2+.01,1.71,x(.235),5),e.box(-.22,.9,x(.04),.22,1.03,x(.2),5);for(let M of[-1,1])for(let v of[.14,1.29])e.box(M*.305-.02,0,x(v)-.02,M*.305+.02,.7,x(v)+.02,6);return[t.done(),e.done()]}let n=Nu[f],{w:i,d:s}=qt[f],r=s,a=m=>m-r/2,c=f===1?{m:4,s:7,c:8,l:12}:{m:4,s:6,c:7,l:11},o=qt[f].h,l=f===2?.72:r,h=n.reduce((m,p)=>m+p[0],0)/n.length,d=n.map(([m,p],x)=>{let _=n[(x-1+n.length)%n.length],M=n[(x+1)%n.length],v=[-(p-_[1]),m-_[0]],y=[-(M[1]-p),M[0]-m],b=Math.hypot(...v),S=Math.hypot(...y),w=[-(v[0]/b+y[0]/S),-(v[1]/b+y[1]/S)],T=Math.hypot(...w)||1,E=Math.max(.5,T/2);return[m+w[0]/T*.006/E,p+w[1]/T*.006/E]});for(let m of[-1,1])t.poly(d.map(([p,x])=>[p,x,a(p)]),m*(i/2+.0016),0,p=>[m>0?1-p[0]/l:p[0]/l,p[1]/o]);let u=(m,p,x,_,M,v=i/2-.021,y=0,b=1)=>{let S=Math.hypot(x[0]-p[0],x[1]-p[1]),w=[(x[1]-p[1])/S*_,-(x[0]-p[0])/S*_],T=A=>[p[0]+(x[0]-p[0])*A+w[0],p[1]+(x[1]-p[1])*A+w[1]],E=T(b),C=T(y);m.quad([[-v,E[1],a(E[0])],[v,E[1],a(E[0])],[v,C[1],a(C[0])],[-v,C[1],a(C[0])]],qe,M)};u(t,n[c.m],n[c.m+1],.0145,1,i/2-.021,.03,.97),u(t,n[c.c],n[c.c+1],.0034,3,i/2-.0205,.01,.99),u(t,n[c.l],n[c.l+1],.003,3,i/2-.0205,.02,f===2?.01+.24:.235);{let m=n[c.s],p=n[c.s+1],x=f===2?.038:.0605,_=w=>[m[0]+(p[0]-m[0])*w-x,m[1]+(p[1]-m[1])*w],M=i/2-.087,v=_(.94),y=_(.06);t.quad([[-M,v[1],a(v[0])],[M,v[1],a(v[0])],[M,y[1],a(y[0])],[-M,y[1],a(y[0])]],qe,2),zu[f]={x:M,y0:v[1],z0:a(v[0]),y1:y[1],z1:a(y[0])};let b=n[c.c],S=n[c.c+1];Fu[f]={z0:a(b[0]),y0:b[1],z1:a(S[0]),y1:S[1]}}for(let m=0;m+1<n.length;m++)u(e,n[m],n[m+1],m===c.s?.085:.018,5,i/2-.004);for(let m of[-1,1])e.poly(n.map(([p,x])=>[p,x,a(p)]),m*i/2,5,()=>[0,0]);let g=n[c.l][0]+.012;return f<2?e.quad([[-.14,.31,a(g-.008)],[.14,.31,a(g-.008)],[.14,.61,a(g-.008)],[-.14,.61,a(g-.008)]],qe,4):(e.box(-i/2,.03,a(.56),i/2,.2,a(1.62),5),e.box(-.21,.2,a(1.06),.21,.46,a(1.54),5),e.box(-.22,.46,a(1.44),.22,1,a(1.58),5)),[t.done(),e.done()]}var As=class{constructor(t){this.scene=t,this.root=null,this.n=0}make(t){this.m=ua(t),this.root=new Be,this.scene.add(this.root),this.kit=[0,1,2,3].map(s=>Ou(s).map(r=>{let a=new ue(new Float32Array(Yr*4),4).setUsage(Dn);r.setAttribute("im",a);let c=new ke(r,this.m,Yr);return c.instanceMatrix.setUsage(Dn),c.frustumCulled=!1,c.count=0,c.im=a,this.root.add(c),c}));let e=new bi;e.quad([[-.5,-.5,0],[.5,-.5,0],[.5,.5,0],[-.5,.5,0]],qe,9);let n=e.done(),i=new ue(new Float32Array(640),4).setUsage(Dn);n.setAttribute("im",i),this.pics=new ke(n,this.m,160),this.pics.im=i,this.pics.count=0,this.pics.frustumCulled=!1,this.pics.instanceMatrix.setUsage(Dn),this.root.add(this.pics)}show(t,e){if(!this.pics)return;let n=this.pics,i=this.root.position,s=0;for(let r of t)for(let[a,c,o,l,h,d,u]of r.f.pic){if(s>=160)break;Mi.makeScale(c,o,1),u&&Mi.premultiply(fa.makeRotationY(Math.PI)),Mi.premultiply(fa.makeTranslation(l,h,d)).premultiply(r.m);let g=Mi.elements;g[12]-=i.x,g[14]-=i.z,n.setMatrixAt(s,Mi),n.im.setXYZW(s,a<0?r.ad||0:a,r.lit===0?0:1,s,0),s++}n.count=s,n.visible=s>0,n.instanceMatrix.needsUpdate=!0,n.im.needsUpdate=!0}draw(t,e,n,i=Uu){if(!this.root)return;let s=e.matrixWorld.elements,r=s[12],a=s[14],c=Math.round(r/24)*24,o=Math.round(a/24)*24,l=-s[8],h=-s[10],d=Math.hypot(l,h)||1,u=d>.45;l/=d,h/=d,this.root.position.set(c,0,o);let g=[[0,0],[0,0],[0,0],[0,0]];this.n=0;for(let[m,p,x]of t)for(let _ of x){let M=m+_.x,v=p+_.z,y=M-r,b=v-a,S=y*y+b*b;if(S>i*i||u&&S>9&&y*l+b*h<Math.sqrt(S)*.12-.8)continue;let w=_.t,T=S<da*da&&n&&n.info["a_cab"+w],E=Math.sin(_.a),C=Math.cos(_.a);this.n++,T&&(_.m||(_.m=new dt().makeRotationY(_.a).setPosition(M,0,v)),n.add("a_cab"+w,_.m,0,12));for(let A=0;A<(T?1:2);A++){let I=g[w][A];if(I>=Yr)continue;g[w][A]++;let N=this.kit[w][A],O=N.instanceMatrix.array,R=I*16;O[R]=C,O[R+1]=0,O[R+2]=-E,O[R+3]=0,O[R+4]=0,O[R+5]=1,O[R+6]=0,O[R+7]=0,O[R+8]=E,O[R+9]=0,O[R+10]=C,O[R+11]=0,O[R+12]=M-c,O[R+13]=0,O[R+14]=v-o,O[R+15]=1;let P=N.im.array,F=I*4;P[F]=_.n,P[F+1]=_.on,P[F+2]=_.play?2e3:_.s,P[F+3]=0}}this.kit.forEach((m,p)=>m.forEach((x,_)=>{let M=g[p][_];x.count=M,x.visible=M>0,M&&(x.instanceMatrix.clearUpdateRanges(),x.instanceMatrix.addUpdateRange(0,M*16),x.instanceMatrix.needsUpdate=!0,x.im.clearUpdateRanges(),x.im.addUpdateRange(0,M*4),x.im.needsUpdate=!0)})),this.root.visible=!0}hide(){this.root&&(this.root.visible=!1)}};var st=Te-.005,at=f=>f*L,pa={space:2,rings:3,food:4,walk:5,entry:6,cine:7},Bu={space:8,rings:9,food:10,walk:10.1,entry:10,cine:16},ku={space:0,rings:.1,food:.2,walk:.3,entry:.4,cine:.5},Ee=2.1*ln,Zr=class{constructor(){this.p=[],this.t=[],this.u=[],this.a=[],this.i=[]}add(t,e,n,i,s,r,a){let c=Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2])||1,o=[0,1,2].map(u=>(e[u]-t[u])/c),l=(u,g)=>{let m=u===t&&r||u===e&&a||o;for(let p of[-1,1])this.p.push(...u),this.t.push(...m),this.u.push(p,g),this.a.push(n,i,0);return this.p.length/3-2},h=s?[[t,-1],[t,0],[e,0],[e,1]]:[[t,0],[e,0]],d=h.map(([u,g])=>l(u,g));for(let u=0;u+1<d.length;u++)this.i.push(d[u],d[u]+1,d[u+1]+1,d[u],d[u+1]+1,d[u+1])}done(){let t=new At;return t.setAttribute("position",new ft(this.p,3)),t.setAttribute("to",new ft(this.t,3)),t.setAttribute("uv",new ft(this.u,2)),t.setAttribute("at",new ft(this.a,3)),t.setIndex(this.i),t.computeBoundingSphere(),t.boundingSphere.radius+=1,t}},Es=class{constructor(t,e,n){this.w=t,this.scene=e,this.tex=n,this.on=new Map,this.at="",this.mach=new As(e),this.todo=[],this.crew=new We("arcade")}get ok(){return!!this.tex.arc_art_c}plan(t,e){return Wn(this.w.seed,Math.floor(t/Z),Math.floor(e/Z))}update(){let t=this.w.center,e=t&&this.w.arcade&&this.ok,n=e?this.w.seed+":"+Math.floor(t[0]/2)+","+Math.floor(t[1]/2):"";if(n===this.at){this.next();return}this.at=n;let i=new Map;if(e){let r=Math.floor(t[0]/2),a=Math.floor(t[1]/2);for(let c=a-1;c<=a+1;c++)for(let o=r-1;o<=r+1;o++)Hr(c)&&i.set(this.w.seed+":"+o+":"+c,[o,c,Math.abs(o-r)+Math.abs(c-a)])}for(let[r,a]of this.on)if(!i.has(r)){for(let c of a.mesh)c.geometry.dispose(),c.removeFromParent();this.on.delete(r)}let s=this.crew;s.keep(i),this.todo=[...i].filter(([r])=>!this.on.has(r)&&!s.has(r)).sort((r,a)=>r[1][2]-a[1][2]),!this.w.fast&&s.send(this.w.seed,this.todo)&&(this.todo=[]),this.next(),e||this.mach.hide()}next(){let t=this.crew;t.got.length?this.hang(t.got.shift()):this.todo.length&&this.make(this.todo.shift())}get left(){return this.todo.length+this.crew.left}all(){let t=this.crew;for(;t.got.length;)this.hang(t.got.shift());for(let e of t.take())this.make(e);for(;this.todo.length;)this.make(this.todo.shift())}paint(){this.m||(this.m=la(this.tex),this.h=ha(),this.mach.make(this.tex))}hang([t,[e,n],i]){if(!this.on.has(t)){if(!i||i.none){this.make([t,[e,n]]);return}this.paint(),i.P&&oa(this.w.seed,e,n,i.P),this.on.set(t,{P:Wn(this.w.seed,e,n),boxes:i.boxes,mesh:i.mesh.map(s=>{let r=kn(s,this);return r.matrixAutoUpdate=!1,r.updateMatrix(),r.updateMatrixWorld(!0),this.scene.add(r),r})})}}make([t,[e,n]]){this.paint(),this.on.set(t,this.build(Wn(this.w.seed,e,n)))}draw(t,e,n){if(!this.w.arcade||!this.on.size)return;let i=[];for(let s of this.on.values())s.P.mach.length&&i.push([s.P.bx*Z,s.P.bz*Z,s.P.mach]);this.mach.draw(i,t,e),this.mach.show(n||[],t)}ceilAt(t,e){let n=this.plan(t,e);if(n.none)return Te;let i=t-n.bx*Z,s=e-n.bz*Z,r=i/L,a=s/L;for(let c of[...n.exits,...n.backs])if(r>c.x0-1&&r<c.x1+1&&a>c.z0-1&&a<c.z1+1)return st;if(r<1||a<1)return st;if(n.kind==="food"){for(let c of n.slabs)for(let o of c.L)if(i>=o.x0&&i<o.x1&&(c.n>0?s<o.e:s>o.e))return st}if(n.kind==="entry")return i<8||i>40?3.3:i>12&&i<36&&s>10&&s<38?fn.entry:5.9;if(n.kind==="walk"){let c=Math.hypot(i-24,s-24);return c>4.75&&c<5.25?3.45:i<2.6||s<2.6||i>45.6||s>45.6?4.2:fn.walk}return Math.max(st,fn[n.kind])}boxes(t,e){let n=[],i=Math.floor(t/Z),s=Math.floor(e/Z);for(let r of this.on.values())if(!(Math.abs(r.P.bx-i)>1||Math.abs(r.P.bz-s)>1))for(let a of vi(gi(r,"gB",r.boxes,c=>[c.x,c.z,c.r+1.4,c.r+1.4]),t,e))Math.abs(a.x-t)<a.r+1.4&&Math.abs(a.z-e)<a.r+1.4&&n.push(a);return n}close(t,e,n){let i=[];for(let s of this.on.values()){let r=s.P.bx*Z,a=s.P.bz*Z;if(!(t<r-2||e<a-2||t>r+Z+2||e>a+Z+2))for(let c of s.P.mach)Math.abs(r+c.x-t)<n&&Math.abs(a+c.z-e)<n&&(c.m||(c.m=new dt().makeRotationY(c.a).setPosition(r+c.x,0,a+c.z)),i.push(c))}return i}machine(t,e,n=1.6){let i=null,s=n;for(let r of this.on.values())for(let a of n>3?r.P.mach:vi(gi(r,"gM",r.P.mach,c=>{let o=qt[c.t].d/2+.3;return[r.P.bx*Z+c.x+Math.sin(c.a)*o,r.P.bz*Z+c.z+Math.cos(c.a)*o,3,3]}),t,e)){let c=r.P.bx*Z+a.x,o=r.P.bz*Z+a.z,l=qt[a.t].d/2+.3,h=Math.hypot(c+Math.sin(a.a)*l-t,o+Math.cos(a.a)*l-e);h<s&&(s=h,i={q:a,x:c,z:o,id:r.P.bx+","+r.P.bz+","+a.id})}return i}build(t){if(t.none)return{P:t,mesh:[],boxes:[]};let e=new hn,n=new Zr,i=[],s=t.bx*Z,r=t.bz*Z,a=t.kind,c=Z,o=.2,l=(p,x,_,M,v,y,b=0)=>i.push({x:s+p,z:r+x,w:_/2,d:M/2,c:Math.cos(b),s:Math.sin(b),y:v,h:y,low:0,r:Math.hypot(_,M)/2}),h=(p,x,_,M,v,y,b,S)=>{let w=[St(p,x,M,y),St(p,_,M,y),St(p,_,v,y),St(p,x,v,y)],T=S||[[0,0],[1,0],[1,1],[0,1]],E=p===0||p===3?1:0,C=([2,3].includes(p),null),A=[0,-1,0,1][p],I=[-1,0,1,0][p],N=[-I,A];(p%2?N[1]:N[0])*-1>0?e.quad(w[0],w[1],w[2],w[3],b,T[0],T[1],T[2],T[3]):e.quad(w[1],w[0],w[3],w[2],b,T[0],T[1],T[2],T[3])};if(t.hole){let p={x0:at(de.x0),x1:at(de.x1),z0:at(de.z0),z1:at(de.z1)},x=pa[a];e.floor(0,0,c,p.z0,0,x),e.floor(0,p.z1,c,c,0,x),e.floor(0,p.z0,p.x0,p.z1,0,x),e.floor(p.x1,p.z0,c,p.z1,0,x),this.pit(e,p,l)}else e.floor(0,0,c,c,0,pa[a]);let d=fn[a];if(t.game?e.ceil(0,0,c,c,st,Bu[a]):{food:this.food,walk:this.walk,entry:this.entry,cine:this.cine}[a].call(this,e,t,l,h,d),d>Te+.02)for(let p=0;p<4;p++){let x=20+ku[a];h(p,o,c,st-.006,a==="walk"?4.2:a==="entry"?5.9:d,0,x)}for(let[p,x]of t.gaps[3])e.ceil(0,at(p),o,at(x),st-.003,0);for(let[p,x]of t.gaps[2])e.ceil(at(p),0,at(x),o,st-.003,0);for(let p of[...t.exits,...t.backs]){let x=at(p.x0),_=at(p.x1),M=at(p.z0),v=at(p.z1),y=p.nz!=null;e.floor(x,M,_,v,.004,y?22:25,y?E=>[E[0]/1.2,E[2]/1.2]:void 0),e.ceil(x,M,_,v,st-.012,23),d>Te+.02&&e.floor(x-(p.sx?o:0),M-(p.sz?o:0),_+(p.sx?0:o),v+(p.sz?0:o),st-.002,0);{let E=(x+_)/2,C=(M+v)/2;e.box(E-.62,st-.07,C-.1,E+.62,st-.012,C+.1,1),e.ceil(E-.56,C-.07,E+.56,C+.07,st-.074,24.7,()=>[0,y||p.lit!==0?1:0])}let b=at(p.dx),S=at(p.door+(p.sz?0:1)),w=p.sz?-1:1,T=.5;for(let E of[-1,1])e.box(b+Math.min(E*T,E*(T+.07)),0,Math.min(S,S+w*.03),b+Math.max(E*T,E*(T+.07)),Ee+.07,Math.max(S,S+w*.03),1,"b");if(e.box(b-T,Ee,Math.min(S,S+w*.03),b+T,Ee+.07,Math.max(S,S+w*.03),1),y){e.box(b-.26,Ee+.16,Math.min(S,S+w*.09),b+.26,Ee+.42,Math.max(S,S+w*.09),0);let E=S+w*.092,C=b-.24*w,A=b+.24*w;e.quad([C,Ee+.18,E],[A,Ee+.18,E],[A,Ee+.4,E],[C,Ee+.4,E],19,[.18,.02],[.82,.02],[.82,.98],[.18,.98])}}for(let p of t.cols){let x=at(p.x),_=at(p.z);if(p.k==="sq"){for(let b of[-1,1])for(let S of[-1,1])e.box(x+b*.4-.012,0,_+S*.4-.012,x+b*.4+.012,st,_+S*.4+.012,1,"tb");continue}let M=p.r,v=a==="entry"?5.9:a==="food"?Math.max(st,this.under(t,x,_)):d,y=a==="food"?17.1:a==="walk"?17:a==="entry"?17.2:17;if(e.turn(x,0,_,[[M,0],[M,v]],y,24),l(x,_,M*1.86,M*1.86,0,v),a==="food"){e.turn(x,0,_,[[.8,0],[.8,.06],[.78,.07],[.78,.92],[.82,.93],[.82,.99],[.8,1],[M,1]],[0,0,0,0,1,1,0,0],8),l(x,_,1.44,1.44,0,1);for(let b of[.4,2.75]){let S=Math.cos(b),w=Math.sin(b),T=x+S*.775,E=_+w*.775,C=.055;e.quad([T+w*C,.66,E-S*C],[T-w*C,.66,E+S*C],[T-w*C,.82,E+S*C],[T+w*C,.82,E-S*C],13.1,[.627,.3],[.64,.3],[.64,.31],[.627,.31])}}a==="walk"&&e.turn(x,0,_,[[M+.03,0],[M+.03,.16],[M,.18]],0,24),a==="cine"&&(e.turn(x,4.4,_,[[M,0],[M+.1,.06],[M+.1,.16],[M+.02,.2],[M+.02,.4],[M+.1,.44],[M+.1,.54],[M,.6]],[17.1,17.1,17.1,12.2,12.2,17.1,17.1,17.1],22,1),e.turn(x,0,_,[[M+.04,0],[M+.04,.12],[M,.14]],0,22)),a==="entry"&&(e.turn(x,0,_,[[M+.08,0],[M+.08,.1],[M+.02,.16],[M,.18]],17.2,24),e.turn(x,5.5,_,[[M,0],[M+.06,.06],[M+.06,.2],[M+.18,.4]],17.2,24))}for(let p of t.neon)if(this.tube(e,p.a,p.b,p.r,p.c,p.f,p.on,p.r>.015?6:4),p.on&&p.g&&n.add(p.a,p.b,p.c,p.f,p.cap,p.ta,p.tb),p.fix){let[x,_]=[p.a,p.b],M=p.fix===1;e.box(Math.min(x[0],_[0])-(M?.06:.045),x[1]+.022,Math.min(x[2],_[2])-(M?.045:.06),Math.max(x[0],_[0])+(M?.06:.045),st,Math.max(x[2],_[2])+(M?.045:.06),0,"t");for(let v of[x,_])e.box(v[0]-.02,v[1]-.02,v[2]-.02,v[0]+.02,v[1]+.03,v[2]+.02,1)}if(t.stars)for(let[p,x,_]of t.stars){e.rod([[p,st,x],[p,2.62,x]],.006,0,4),e.turn(p,2.46,x,[[.002,0],[.05,.02],[.075,.08],[.05,.14],[.002,.16]],24.8,8,1);for(let M=0;M<6;M++){let v=M/6*6.283;for(let y of[-.5,.5]){let b=[Math.cos(v)*.19,y*.15,Math.sin(v)*.19];this.tube(e,[p,2.54,x],[p+b[0],2.54+b[1],x+b[2]],.009,Hn,0,_,3)}}_&&n.add([p,2.5,x],[p,2.58,x],Hn,0,1)}if(t.halos)for(let[p,x,_]of t.halos)for(let M=0;M<3;M++){let v=M*2.094+.5;e.rod([[p+Math.cos(v)*_,2.64,x+Math.sin(v)*_],[p+Math.cos(v)*_*.4,st,x+Math.sin(v)*_*.4]],.004,1,4)}if(t.spots)for(let[p,x,_]of t.spots)e.turn(p,st-.2,x,[[.075,0],[.085,.02],[.07,.14],[.02,.2]],0,10),e.ceil(p-.05,x-.05,p+.05,x+.05,st-.196,24+_/10,()=>[0,1]),n.add([p,st-.22,x],[p,st-.24,x],_,0,1);if(a==="rings"){for(let p of[7.1,16.9,30.7,41]){e.rod([[p,st-.22,.2],[p,st-.22,c]],.16,18,12);for(let x=3;x<c;x+=6)e.rod([[p-.17,st-.22,x],[p-.17,st,x]],.006,1,4)}for(let p of[9.3,22.1,37.4])e.rod([[.2,st-.07,p],[c,st-.07,p]],.035,1,6),e.rod([[.2,st-.09,p+.22],[c,st-.09,p+.22]],.022,0,6)}for(let p of t.isles||[])this.isle(e,p,l);for(let p of t.signs){let x=a==="food"?1.55:2.35,_=x/4*.98,M=Math.floor(p.n/2),v=p.n%2*.5,y=1-(384+M*128)/1024,b=y-.125,S=p.n===1?[[0,.75],[1,.75],[1,1],[0,1]]:[[v,b],[v+.5,b],[v+.5,y],[v,y]],w=a==="cine"?.36:0,T=24,E=a==="food"?2.72:p.y;if(a==="food")h(p.s,T-x,T+x,3.12,3.12+_*1.1,.055,0),h(p.s,T-x,T+x,3.12+_*.05,3.12+_*1.05,.07,14+p.c/10,S);else{{let C=St(p.s,T-x-.15,E-_-.1,.001),A=St(p.s,T+x+.15,E+_+.1,.05+w);e.box(Math.min(C[0],A[0]),C[1],Math.min(C[2],A[2]),Math.max(C[0],A[0]),A[1],Math.max(C[2],A[2]),0)}h(p.s,T-x,T+x,E-_,E+_,.07+w,14+p.c/10,S);for(let C of[E-_-.05,E+_+.05]){let A=St(p.s,T-x-.1,C,.08+w),I=St(p.s,T+x+.1,C,.08+w);this.tube(e,A,I,.012,p.c,0,1,4),n.add(A,I,p.c,0,1)}}}this.walls(e,t,h,l);let u=(p,x,_)=>{let M=new Pt(p,x);return M.position.set(s,0,r),M.renderOrder=_,M.matrixAutoUpdate=!1,M.updateMatrix(),M.updateMatrixWorld(!0),this.scene.add(M),M},g=[u(e.done(),this.m,1)];n.i.length&&g.push(u(n.done(),this.h,58));let m=i.length;for(let p of t.mach){let x=qt[p.t];if(p.t===2){let _=Math.sin(p.a),M=Math.cos(p.a),v=(y,b,S)=>l(p.x+_*y,p.z+M*y,x.w,b,0,S,p.a);v(-x.d/2+.34,.68,x.h),v(x.d/2-.3,.52,1),v(x.d/2-.5,1,.21)}else if(p.t===3){let _=Math.sin(p.a),M=Math.cos(p.a);l(p.x,p.z,x.w,x.d,0,.92,p.a),l(p.x-_*(x.d/2-.13),p.z-M*(x.d/2-.13),x.w+.02,.26,0,x.h,p.a)}else l(p.x,p.z,x.w,x.d,0,x.h,p.a)}for(let p=m;p<i.length;p++)i[p].soft=1;return{P:t,mesh:g,boxes:i}}under(t,e,n){for(let i of t.slabs||[])for(let s of i.L)if(e>=s.x0&&e<s.x1&&(i.n>0?n<s.e:n>s.e))return st;return fn[t.kind]}tube(t,e,n,i,s,r,a,c=5){let o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]],l=Math.hypot(...o)||1,h=o.map(v=>v/l),d=Math.abs(h[1])>.9?[1,0,0]:[0,1,0],u=d[0]*h[0]+d[1]*h[1],g=[d[0]-h[0]*u,d[1]-h[1]*u,-h[2]*u],m=Math.hypot(...g),p=g.map(v=>v/m),x=[h[1]*p[2]-h[2]*p[1],h[2]*p[0]-h[0]*p[2],h[0]*p[1]-h[1]*p[0]],_=t.p.length/3,M=11+s/10;for(let v of[e,n])for(let y=0;y<c;y++){let b=y/c*6.28319,S=Math.cos(b),w=Math.sin(b),T=[0,1,2].map(E=>p[E]*S+x[E]*w);t.v(v[0]+T[0]*i,v[1]+T[1]*i,v[2]+T[2]*i,...T,r,a,M)}for(let v=0;v<c;v++){let y=(v+1)%c;t.tri(_+v,_+c+v,_+c+y,_+y)}}pit(t,e,n){t.quad([e.x0,-1.88,e.z0],[e.x1,-1.88,e.z0],[e.x1,0,e.z0],[e.x0,0,e.z0],0),t.quad([e.x1,-1.88,e.z1],[e.x0,-1.88,e.z1],[e.x0,0,e.z1],[e.x1,0,e.z1],0),t.quad([e.x0,-1.88,e.z1],[e.x0,-1.88,e.z0],[e.x0,0,e.z0],[e.x0,0,e.z1],0),t.quad([e.x1,-1.88,e.z0],[e.x1,-1.88,e.z1],[e.x1,0,e.z1],[e.x1,0,e.z0],0),t.floor(e.x0,e.z0,e.x1,e.z1,-1.88,9);{let c=(e.x0+e.x1)/2,o=e.z1-.02;t.quad([c+1.1,-1.88,o],[c-1.1,-1.88,o],[c-1.1,-.42,o],[c+1.1,-.42,o],9);for(let h of[-1,1])t.box(c+h*1.1-.04,-1.88,o-.05,c+h*1.1+.04,-.38,o+.01,1);t.box(c-1.14,-.42,o-.05,c+1.14,-.36,o+.01,1),t.box(c-.27,-.33,o-.08,c+.27,-.06,o,0);let l=o-.083;t.quad([c+.25,-.31,l],[c-.25,-.31,l],[c-.25,-.08,l],[c+.25,-.08,l],19,[.18,.02],[.82,.02],[.82,.98],[.18,.98])}let r=[[e.x0,e.z0+1],[e.x0,e.z1],[e.x1,e.z1],[e.x1,e.z0+1]];for(let c=0;c<3;c++){let o=r[c],l=r[c+1],h=Math.hypot(l[0]-o[0],l[1]-o[1]),d=Math.round(h/1.5);for(let u of[.1,1.02])t.rod([[o[0],u,o[1]],[l[0],u,l[1]]],u>1?.028:.012,1,7);for(let u=0;u<=d;u++){let g=o[0]+(l[0]-o[0])*u/d,m=o[1]+(l[1]-o[1])*u/d;t.rod([[g,0,m],[g,1.02,m]],.016,1,6)}for(let u=1;u<d*6;u++){let g=o[0]+(l[0]-o[0])*u/d/6,m=o[1]+(l[1]-o[1])*u/d/6;t.rod([[g,.1,m],[g,1,m]],.005,1,3)}n((o[0]+l[0])/2,(o[1]+l[1])/2,Math.abs(l[0]-o[0])+.08,Math.abs(l[1]-o[1])+.08,0,1.06)}let a=e.z0-.55;for(let c of[e.x0+.2,(e.x0+e.x1)/2,e.x1-.2])t.turn(c,0,a,[[.17,0],[.17,.02],[.03,.05],[.026,.92],[.045,.94],[.045,.98],[0,1]],1,12);for(let c=0;c<2;c++){let o=e.x0+.2+c*(e.x1-e.x0-.4)/2,l=o+(e.x1-e.x0-.4)/2,h=[];for(let d=0;d<=10;d++){let u=d/10;h.push([o+(l-o)*u,.9-.22*(1-(2*u-1)**2),a])}t.rod(h,.013,11.5,6)}n((e.x0+e.x1)/2,e.z0-.3,e.x1-e.x0,.55,0,1)}isle(t,e,n){let{x:i,z:s,w:r,d:a,t:c}=e,o=r/2,l=a/2,h=c?2.3:2.4,d=a>r,u=(m,p,x,_,M,v,y)=>t.box(i+m,p,s+x,i+_,M,s+v,y);u(-o+.06,0,-l+.06,o-.06,.12,l-.06,0),u(-o,.12,-l,o,.98,l,17.3),u(-o-.05,.98,-l-.05,o+.05,1.03,l+.05,1);for(let m of[.3,.8])u(-o-.006,m,-l-.006,o+.006,m+.025,l+.006,1);for(let m of[-1,1])for(let p of[-1,1])t.rod([[i+m*(o-.08),1.03,s+p*(l-.08)],[i+m*(o-.08),h,s+p*(l-.08)]],.028,1,8);u(-o-.18,h,-l-.18,o+.18,h+.64,l+.18,0),t.ceil(i-o+.1,s-l+.1,i+o-.1,s+l-.1,h-.004,24.7,()=>[0,.15]);{let m=Math.min(d?a:r,4.4)*.94,p=Math.min(.56,m/4),x=Math.floor(e.n/2),_=e.n%2*.5,M=1-(384+x*128)/1024,v=M-.125,y=[[_,v],[_+.5,v],[_+.5,M],[_,M]],b=h+.32-p/2,S=b+p,w=p*2,T=14+e.c/10;for(let E of[-1,1]){let C=(d?o:l)+.195,A=(I,N)=>d?[i+E*C,N,s-E*I]:[i+E*I,N,s+E*C];t.quad(A(-w,b),A(w,b),A(w,S),A(-w,S),T,...y)}}let g=(m,p,x,_,M,v)=>{for(let y of[m,x])for(let b of[p,_])u(y-.012,M,b-.012,y+.012,v,b+.012,1);for(let y of[M,v-.02])u(m-.012,y,p-.012,x+.012,y+.02,p+.012,1),u(m-.012,y,_-.012,x+.012,y+.02,_+.012,1),u(m-.012,y,p,m+.012,y+.02,_,1),u(x-.012,y,p,x+.012,y+.02,_,1)};if(c){d?g(-.42,-l+.25,.42,l-.25,1.03,1.42):g(-o+.25,-.42,o-.25,.42,1.03,1.42);let m=7,p=(d?a:r)-.7;for(let x=0;x<m;x++){let _=-p/2+(x+.5)*p/m;(x*7+e.n*3+Math.round(i))%5<2||(d?u(-.16,1.03,_-.08,.16,1.1+x%3*.05,_+.08,x%2?17.3:17.1):u(_-.08,1.03,-.16,_+.08,1.1+x%3*.05,.16,x%2?17.3:17.1))}}else{for(let m of[-1,1]){let p=m*1.9;g(p-.36,-.3,p+.36,.3,1.03,1.78),u(p-.4,1.78,-.34,p+.4,1.96,.34,0);for(let x of[-1,1])for(let _ of[1.8,1.92])u(p-.405,_,x*.345-.006,p+.405,_+.02,x*.345+.006,1);t.ceil(i+p-.3,s-.25,i+p+.3,s+.25,1.755,24.4,()=>[0,.8]),t.turn(i+p,1.05,s,[[.28,0],[.28,.1],[.22,.21],[.11,.28],[.001,.3]],25,14);for(let x=0;x<34;x++){let _=x*2.4,M=.29*Math.sqrt((x+.5)/34),v=1.05+.29*Math.sqrt(Math.max(.1,1-(M/.31)**2));t.turn(i+p+Math.cos(_)*M,v-.04,s+Math.sin(_)*M*.94,[[.001,0],[.034,.015],[.04,.04],[.022,.068],[.001,.07]],x%3?25:10,6)}t.turn(i+p+.05,1.42,s,[[.001,0],[.11,.01],[.13,.1],[.13,.16],[.02,.17]],1,12),t.rod([[i+p+.05,1.58,s],[i+p+.05,1.76,s]],.012,1,6)}for(let m=0;m<5;m++){let p=m===2,x=[0,5,0,3,6][m],_=p?1-.625:1-.6875,M=_-(p?.0625:.1875),v=p?.8755:x/8+.001,y=p?.9995:x/8+.124,b=[[v,M+5e-4],[y,M+5e-4],[y,_-5e-4],[v,_-5e-4]],S=[-.98,-.64,0,.64,.98][m],w=p?.42:.145;for(let T of[-1,1]){let E=(C,A,I)=>[i+T*C,A,s+T*I];t.quad(E(S-w,1.885,.012),E(S+w,1.885,.012),E(S+w,2.315,.012),E(S-w,2.315,.012),13,...b)}}u(-1.2,1.86,-.01,1.2,2.34,.01,0);for(let m of[-1.1,1.1])t.rod([[i+m,2.33,s],[i+m,h,s]],.008,1,5);for(let m of[-.62,.62]){u(m-.2,1.03,-.21,m+.2,1.13,.21,17.3),u(m-.2,1.13,-.21,m+.2,1.27,.02,0),u(m-.1,1.27,-.16,m+.1,1.4,-.08,0);let p=[0,.9];t.quad([i+m+.08,1.3,s-.162],[i+m-.08,1.3,s-.162],[i+m-.08,1.37,s-.162],[i+m+.08,1.37,s-.162],24.6,p,p,p,p);for(let x=0;x<12;x++)u(m-.15+x%4*.07,1.13,.05+Math.floor(x/4)*.05,m-.1+x%4*.07,1.145,.085+Math.floor(x/4)*.05,17.1)}for(let m=0;m<9;m++)t.turn(i-.22+m%5*.11,1.03,s+(m<5?-.06:.08),[[.03,0],[.044,.13],[.001,.125]],m%2?17.1:12.5,8);for(let m of[-1,1]){let p=s+m*(l+1.45),x=[-2.4,-.8,.8,2.4];for(let _ of x)t.turn(i+_,0,p,[[.16,0],[.16,.02],[.03,.05],[.024,.92],[.045,.94],[.045,.98],[0,1]],1,12);for(let _ of[0,2]){let M=i+x[_],v=i+x[_+1],y=[];for(let b=0;b<=10;b++){let S=b/10;y.push([M+(v-M)*S,.9-.2*(1-(2*S-1)**2),p])}t.rod(y,.018,19.5,6),n((M+v)/2,p,v-M+.3,.1,0,.98)}}}n(i,s,r+.1,a+.1,0,1.05),n(i,s,r+.4,a+.4,h,h+.66)}food(t,e,n,i,s){let r=Z,a=[],c=[];for(let l of e.slabs)for(let h of l.L){let d=l.n>0?0:h.e,u=l.n>0?h.e:r;t.ceil(h.x0,d,h.x1,u,st,10.1);let g=l.n,m=st,p=(b,S,w,T=12)=>{let E=[[b[0],m,b[1]],[S[0],m,S[1]],[S[0],s,S[1]],[b[0],s,b[1]]],C=[[w,.23],[w,.23],[w,.39],[w,.39]],A=[[b[0],3.33,b[1]],[S[0],3.33,S[1]]];t.quad(E[0],E[1],A[1],A[0],T,[w,.23],[w,.23],[w,0],[w,0]),t.quad(A[0],A[1],E[2],E[3],T,[w,0],[w,0],[w,.39],[w,.39])};g>0?p([h.x0,h.e],[h.x1,h.e],h.pk):p([h.x1,h.e],[h.x0,h.e],h.pk);let x=l.L.indexOf(h);if(x<6){let b=l.L[x+1],S=h.x1;h.e<b.e?p([S,b.e],[S,h.e],h.pk):p([S,h.e],[S,b.e],h.pk),g>0,h.e<b.e}let _={x0:h.x-h.w/2,x1:h.x+h.w/2,z0:h.z-h.d/2,z1:h.z+h.d/2},M=s+.62,v=12.1;c.push([_.x0,_.z0,_.x1,_.z1]);let y=(b,S)=>t.quad([b[0],s,b[1]],[S[0],s,S[1]],[S[0],M,S[1]],[b[0],M,b[1]],v,[h.on,.1],[h.on,.1],[h.on,.5],[h.on,.5]);y([_.x0,_.z0],[_.x1,_.z0]),y([_.x1,_.z1],[_.x0,_.z1]),y([_.x0,_.z1],[_.x0,_.z0]),y([_.x1,_.z0],[_.x1,_.z1]),t.ceil(_.x0,_.z0,_.x1,_.z1,M,v,b=>[h.on,.3+.22*Math.min(1,Math.min(b[0]-_.x0,_.x1-b[0])+.4)]);for(let b of[0])for(let[w,T,E,C]of[[_.x0-.09,_.z0-.09,_.x1+.09,_.z0],[_.x0-.09,_.z1,_.x1+.09,_.z1+.09],[_.x0-.09,_.z0,_.x0,_.z1],[_.x1,_.z0,_.x1+.09,_.z1]])t.box(w,s-.05,T,E,s,C,10,"t")}let o=[...new Set([0,r,...e.slabs.flatMap(l=>l.L.flatMap(h=>[h.x0,h.x1,h.x-h.w/2,h.x+h.w/2]))])].sort((l,h)=>l-h);for(let l=0;l+1<o.length;l++){let h=o[l],d=o[l+1],u=(h+d)/2;if(d-h<.01)continue;let g=0,m=r;for(let x of e.slabs)for(let _ of x.L)u>=_.x0&&u<_.x1&&(x.n>0?g=Math.max(g,_.e):m=Math.min(m,_.e));let p=[[g,m]];for(let[x,_,M,v]of c)u>x&&u<M&&(p=p.flatMap(([y,b])=>_>b||v<y?[[y,b]]:[[y,_],[v,b]]).filter(y=>y[1]-y[0]>.01));for(let[x,_]of p)t.ceil(h,x,d,_,s,10.1)}for(let l=0;l<9;l++){let h=8+l%3*16,d=20+Math.floor(l/3)*4;t.turn(h,s-.012,d,[[.09,0],[.1,.012]],1,14),t.ceil(h-.06,d-.06,h+.06,d+.06,s-.014,24.7,()=>[0,l%4===1?0:.6])}}walk(t,e,n,i,s){{let d=Z,u=2.6,g=45.6,m=4.2;t.ceil(u,u,g,g,s,10.1);for(let x of[[0,0,d,u],[0,g,d,d],[0,u,u,g],[g,u,d,g]])t.ceil(...x,m,10.1);let p=(x,_)=>{t.quad([x[0],m,x[1]],[_[0],m,_[1]],[_[0],4.36,_[1]],[x[0],4.36,x[1]],12,[1,.16],[1,.16],[1,0],[1,0]),t.quad([x[0],4.36,x[1]],[_[0],4.36,_[1]],[_[0],s,_[1]],[x[0],s,x[1]],12,[1,0],[1,0],[1,.44],[1,.44])};p([g,u],[u,u]),p([u,g],[g,g]),p([u,u],[u,g]),p([g,g],[g,u]);for(let[x,_,M]of e.lean){let v=null;for(let y=0;y<=14;y++){let b=y/14*6.28319,S=St(x,_+Math.cos(b)*.17,.45+Math.sin(b)*.17,.16);v&&this.tube(t,v,S,.014,M,0,1,4),v=S}}}let r=48,a=4.75,c=5.17,o=3.45,l=24,h=(d,u)=>[l+Math.cos(d)*u,l+Math.sin(d)*u];for(let d=0;d<r;d++){let u=d/r*6.28319,g=(d+1)/r*6.28319,[m,p]=h(u,c),[x,_]=h(g,c),[M,v]=h(u,a),[y,b]=h(g,a);t.quad([x,o,_],[m,o,p],[m,3.95,p],[x,3.95,_],12.1,[1,.1],[1,.1],[1,.04],[1,.04]),t.quad([x,3.95,_],[m,3.95,p],[m,s,p],[x,s,_],12.1,[1,.04],[1,.04],[1,.4],[1,.4]),t.quad([M,o,v],[y,o,b],[y,s,b],[M,s,v],12.1,[.35,.4],[.35,.4],[.35,.9],[.35,.9]),t.quad([m,o,p],[x,o,_],[y,o,b],[M,o,v],0)}for(let[d,u]of[[8,8],[40,8],[8,40],[40,40],[24,7],[24,41],[7,24],[41,24]])t.turn(d,s-.012,u,[[.13,0],[.14,.012]],1,16),t.ceil(d-.09,u-.09,d+.09,u+.09,s-.014,24.7,()=>[0,(d+u)%3?.9:0])}entry(t,e,n,i,s){let r=Z,a=5.9;for(let[o,l,h,d]of[[8,0,40,10],[8,38,40,r],[8,10,12,38],[36,10,40,38]])t.ceil(o,l,h,d,a,10);let c=(o,l,h,d,u,g)=>{let m=(p,x)=>{t.quad([p[0],u,p[1]],[x[0],u,x[1]],[x[0],g,x[1]],[p[0],g,p[1]],12.4,[.62,.1],[.62,.1],[.62,.32],[.62,.32])};m([o,l],[h,l]),m([h,d],[o,d]),m([o,d],[o,l]),m([h,l],[h,d])};c(12,10,36,38,a,6.4);for(let[o,l,h,d]of[[12,10,36,13],[12,35,36,38],[12,13,15,35],[33,13,36,35]])t.ceil(o,l,h,d,6.4,12.4,u=>[.4,Math.min(u[0]-12,36-u[0],u[2]-10,38-u[2])*.3+.05]);c(15,13,33,35,6.4,s),t.ceil(15,13,33,35,s,10);for(let o of[19,24,29])t.box(12,a-.32,o-.28,36,a+.1,o+.28,17.2);for(let o of[24])t.box(o-.28,a-.3,10,o+.28,a+.1,38,17.2);for(let o of[0,1]){let l=o?40:.2,h=o?r:8,d=o?40:8;t.box(l,3.3,.2,h,3.72,r,17.2,"ns"+(o?"e":"w")),t.ceil(l,0,h,r,a,9);for(let u of[4.72,4.3])t.rod([[d,u,.2],[d,u,r]],u>4.5?.03:.014,1,6);for(let u=1.2;u<r;u+=1.6)t.rod([[d,3.72,u],[d,4.72,u]],.016,1,5)}for(let o of[0,2]){i(o,24-8.75,24+8.75,3.34,5.895,.05,0);let l=[[0,.75],[1,.75],[1,1],[0,1]],h=[[0,.63],[1,.63],[1,.745],[0,.745]];i(o,24-3.85,24+3.85,3.46,5.385,.12,14.5,l),i(o,24-1.86,24+1.86,5.4,5.82,.12,14.4,h),i(o,24-8.75,24+8.75,3.12,3.34,.1,1);for(let d of[-5.4,-1.8,1.8,5.4]){let u=o===2?.2:48,g=St(o,24+d,0,.06);t.box(g[0]-.05,0,g[2]-.05,g[0]+.05,st,g[2]+.05,1,"tb"),n(g[0],g[2],.12,.12,0,st)}}}cine(t,e,n,i,s){t.ceil(0,0,Z,Z,s,16);for(let r=0;r<4;r++){let a=(c,o,l,h,d=1)=>{let u=(x,_,M)=>St(r,x,_,M),m=Z,p=(x,_,M,v,y,...b)=>{let S=[0,-1,0,1][r],w=[-1,0,1,0][r];t.quad(x,_,M,v,y,...b)};p(u(.2,c,l),u(m,c,l),u(m,o,l),u(.2,o,l),10),p(u(.2,c,0),u(m,c,0),u(m,c,l),u(.2,c,l),10),p(u(.2,o,l),u(m,o,l),u(m,o,0),u(.2,o,0),12+h/10,[d,.1],[d,.1],[d,.35],[d,.35]),p(u(.2,o,.004),u(m,o,.004),u(m,o+.75,.004),u(.2,o+.75,.004),12+h/10,[d,.06],[d,.06],[d,.8],[d,.8])};a(3.12,3.32,.3,kt),a(3.62,3.82,.3,pe),a(4.02,4.2,.3,kt)}}walls(t,e,n,i){let s=e.kind,r=(d,u,g,m)=>!e.gaps[d].some(p=>p[1]>u-1&&p[0]<g+1)&&![...e.exits,...e.backs].some(p=>d===0?p.sz&&p.x1+1>u&&p.x0-1<g:d===2?!p.sz&&p.x1+1>u&&p.x0-1<g:d===1?p.sx&&p.z1+1>u&&p.z0-1<g:!p.sx&&p.z1+1>u&&p.z0-1<g),a=(d,u)=>{let g=Math.imul(e.bx*73856093^e.bz*19349663^d*83492791^u*2971215073,1540483477);return g^=g>>>13,g=Math.imul(g,1540483477),((g^g>>>15)>>>0)/4294967296},c=(d,u,g,m,p,x)=>{let _=m*1.5,M=p/8,v=1-.6875,y=v-.1875,b=[[M+.001,y],[M+.124,y],[M+.124,v],[M+.001,v]];x?(n(d,u-m/2-.06,u+m/2+.06,g-.06,g+_+.06,.05,s==="cine"?17.3:1),n(d,u-m/2-.03,u+m/2+.03,g-.03,g+_+.03,.056,s==="cine"?24.5:0,[[0,.55],[0,.55],[0,.55],[0,.55]]),n(d,u-m/2,u+m/2,g,g+_,.062,13,b)):n(d,u-m/2,u+m/2,g,g+_,.008,13.1,b)},o=(d,u,g,m,p,x,_,M)=>{let v=St(d,u,m,x),y=St(d,g,p,_);t.box(Math.min(v[0],y[0]),m,Math.min(v[2],y[2]),Math.max(v[0],y[0]),p,Math.max(v[2],y[2]),M)},l=(d,u,g)=>{let m=at(u),p=at(g);n(d,m,p,0,2.52,.015,26,[[0,0],[p-m,0],[p-m,2.52],[0,2.52]]),o(d,m-.08,m,0,2.6,.001,.07,1),o(d,p,p+.08,0,2.6,.001,.07,1),o(d,m-.08,p+.08,2.52,2.98,.001,.16,0),o(d,m-.08,p+.08,2.98,3.02,.001,.17,1),o(d,m,p,0,.05,.001,.05,1)},h=(d,u,g,m)=>{let p=at(u),x=at(g),_=x-p;n(d,p,x,.9,2.98,.012,0),o(d,p,x,0,1.02,.55,1.15,0),o(d,p-.04,x+.04,1.02,1.06,.5,1.22,1),o(d,p,x,.2,.26,1.15,1.17,1),o(d,p-.1,x+.1,2.6,3.02,.001,.6,0),o(d,p-.1,p,0,3.02,.001,.6,0),o(d,x,x+.1,0,3.02,.001,.6,0);let M=Math.min(1.5,(_-.5)/3),v=1-.625,y=v-.0625;for(let w=0;w<3;w++){let T=(p+x)/2+(w-1)*(M+.08),E=(m+0)%3;n(d,T-M/2,T+M/2,1.78,1.78+M/2,.022,13,[[.6255+E*.125,y+5e-4],[.7495+E*.125,y+5e-4],[.7495+E*.125,v-5e-4],[.6255+E*.125,v-5e-4]])}for(let w=0;w<2;w++)o(d,p+.5+w*(_-1.5),p+1+w*(_-1.5),1.06,1.4,.62,.95,1);let b=St(d,(p+x)/2,0,.6),S=d%2;i(b[0],b[2],S?1.2:_+.2,S?_+.2:1.2,0,1.06)};for(let d=0;d<4;d++){if(s==="walk"||s==="entry")for(let[u,g]of s==="walk"?[[9,35],[205,231]]:d%2?[[14,42],[48,74],[166,192],[198,226]]:[[14,40],[200,226]])r(d,u-2,g+2)&&a(d,u)>.16&&l(d,u,g);if(s==="cine"){let u=0;for(let g=12;g<232;g+=8.4)u++,r(d,g-3.5,g+3.5)&&(a(d,u)<.1||c(d,at(g),.98,.98,Math.floor(a(d,u+50)*8),a(d,u+90)>.08))}else if(s==="food"){let u=[];for(let[g,m]of[[14,44],[196,226]])d%2===0&&r(d,g-3,m+3)&&!e.vend[d]&&(u.push([g,m]),h(d,g,m,Math.floor(a(d,g)*3)));for(let g=2;g+28<240;g+=28)if(r(d,g,g+28)&&!u.some(m=>m[1]+2>g&&m[0]-2<g+28)){let m=Math.floor(a(d,1)*2),p=Math.round((g-2)/28)%2;n(d,Math.max(.3,at(g)-.05),Math.min(47.9,at(g+28)+.05),.97,2.55,.004,0),n(d,at(g),at(g+28)-0,1.02,2.5,.018,15,[[p*.5,m?0:.5],[p*.5+.5,m?0:.5],[p*.5+.5,m?.5:1],[p*.5,m?.5:1]])}}else if(e.game){let u=0;for(let g=6;g<236;g+=4.6){if(u++,!r(d,g-2,g+2))continue;let m=at(g),p=St(d,m,0,.4);e.mach.some(x=>Math.hypot(x.x-p[0],x.z-p[2])<1.15)||a(d,u)<.3||c(d,m,1.12,.62,Math.floor(a(d,u+50)*8),a(d,u+90)>.72)}}else if(s==="walk"){for(let u of e.waves)if(u.s===d){let g=at(u.b-u.a),m=at(u.a);for(let p=0;p<4;p++){let x=m+.35+p*(g-.5)/4,_=x+(g-.5)/4-.3,M=.55,v=(T,E,C)=>St(d,T,E,C),y=v(x,.55,.05),b=v(_,.55,.05),S=v(_+M,2.86,.14),w=v(x+M,2.86,.14);d===2||d===1||!1?t.quad(y,b,S,w,21,[1,0],[1,0],[1,2.3],[1,2.3]):t.quad(b,y,w,S,21,[1,0],[1,0],[1,2.3],[1,2.3])}}}}}};var Qt=80,wt=3,Ze=.05;var Ce=4.05,dn=-.13,Si=.4456,xa=f=>f>=Un&&f<Dr,Cs=25,Vu=(f,t,e)=>{let n=!1;for(let i=0,s=f.length-1;i<f.length;s=i++)f[i][1]>e!=f[s][1]>e&&t<(f[s][0]-f[i][0])*(e-f[i][1])/(f[s][1]-f[i][1])+f[i][0]&&(n=!n);return n};function Xe(f,t,e,n){let i=f.map(d=>d[0]),s=f.map(d=>d[1]),r=[Math.min(...s),Math.max(...i),Math.max(...s),Math.min(...i)][e],a=e===0?(d,u)=>u-r:e===1?(d,u)=>r-d:e===2?(d,u)=>r-u:(d,u)=>d-r,c=Math.round((t-n)/5)-1,o=[],l=[];for(let d=0;d<c;d++)o.push(.62+d*.42),l.push(n+5*(d+1));return l.push(t),{poly:f,deep:t,sd:e,base:n,cut:o,d:l,v:a,at:d=>{let u=0;for(;u<c&&d>=o[u];)u++;return l[u]},e:r,x0:Math.min(...i),x1:Math.max(...i),z0:Math.min(...s),z1:Math.max(...s)}}var Jr=(f,t)=>(f%3+3)%3===1&&(t%3+3)%3===1;function ma(f,t,e){if(Jr(t,e)||e<=Un*3)return!1;let n=vt(f,t,e,3730);for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++)if((s||i)&&!Jr(t+s,e+i)){let r=vt(f,t+s,e+i,3730);if(r<n||r===n&&(i<0||!i&&s<0))return!1}return!0}var Hu=[0,1,0,-1],Wu=[-1,0,1,0];function $r(f,t,e){if(ma(f,t,e))return{kind:"out",S:-1};let n=Math.floor(t/3),i=Math.floor(e/3),s=vt(f,t,e,3704),r=vt(f,t,e,3702)%1e3/1e3,a=[0,1,2,3].filter(o=>ma(f,t+Hu[o],e+Wu[o])),c=a.length?a[0]:-1;return Jr(t,e)&&vt(f,n>>1,i>>1,3703)%4===(n&1)+2*(i&1)?{kind:"exit",S:c}:a.length===1&&s%7<3?{kind:"canal",S:c}:a.length===1&&s%7<5?{kind:"arcade",S:c}:{kind:r<.36?"big":r<.52?"flood":r<.7?"cols":r<.82?"play":r<.88?"steps":"spiral",S:c}}var jr=new Set(["canal","arcade"]),Ye=Qt-wt,Kr=30;function ga(f,t,e,n){let i=$r(f,t,e),s=$r(f,n?t:t-1,n?e-1:e);if(i.kind==="out")return{out:1,open:[],hall:s};if(s.kind==="out")return{out:2,open:[],hall:i};if(n&&e===Un*3)return{out:0,open:[]};let r=d=>jr.has(d.kind)&&d.S%2===0!=!!n?d.S===0||d.S===3?1:2:0,a=r(i),c=r(s);if(a||c)return{out:0,open:a&&c&&a!==c?[[33,44]]:(a||c)===1?[[10,20],[46,66]]:[[Ye-66,Ye-46],[Ye-20,Ye-10]]};let o=vt(f,t,e,3710+n)%1e3/1e3,l=vt(f,t,e,3704),h=[];if(o<.64){let d=1+(l>>>3+n)%3,u=[22,18,14][d-1],g=(Ye-d*u)/(d+1);for(let m=0;m<d;m++){let p=Math.round(g+m*(u+g));h.push([p,p+u])}}else{let d=(Ye-16-12)/4;for(let u=0;u<4;u++)h.push([8+Math.round(u*(d+4)),8+Math.round(u*(d+4)+d)])}return{out:0,open:h}}var va=1.45,Gn=new Map;function wi(f,t,e){let n=f+":"+t+":"+e;if(Gn.has(n))return Gn.get(n);let i={bx:t,bz:e,cells:[],gates:[],cols:[],exit:null,wins:[],spiral:[],doors:[],stairs:[]};for(let c=0;c<3;c++)for(let o=0;o<3;o++){let l=t*3+o,h=e*3+c,d=o*Qt+wt,u=c*Qt+wt,g=(o+1)*Qt,m=(c+1)*Qt,p=vt(f,l,h,3704),{kind:x,S:_}=$r(f,l,h),M=Ot(f,l,h,3705),v={n:c*3+o,gx:l,gz:h,i:o,j:c,x0:d,z0:u,x1:g,z1:m,kind:x,S:_,h:p,base:x==="flood"?5:0,pools:[],sky:[],areas:[]};i.cells.push(v);for(let R of[0,1]){let P=ga(f,l,h,R),F=R?d:u;i.gates.push({s:R,line:R?u-wt:d-wt,a0:F,open:P.open.map(z=>[z[0]+F,z[1]+F]),out:P.out,cell:v}),P.out&&Gu(i,P.hall.kind,vt(f,l,h,3712+R),R,R?u-wt:d-wt,F,P.out===1?0:1)}if(x==="out")continue;let y=d*L,b=u*L,S=g*L,w=m*L,T=(y+S)/2,E=(b+w)/2,C=(p>>>5)%4,A=Ye*L/2;v.sd=C,v.slide=x==="big"&&p%5<2;let I=(R,P,F,z,U,B)=>{let k=[],V=M()*6.28,Y=M()*6.28,G=2.5+M()*1.3,q=64,X=[-Math.PI/2,0,Math.PI/2,Math.PI][(C+1)%4]+(M()-.5)*.5;for(let K=0;K<q;K++){let $=K/q*6.28318,J=Math.cos($),et=Math.sin($),tt=1/Math.pow(Math.pow(Math.abs(J),G)+Math.pow(Math.abs(et),G),1/G);if(tt*=1-U*(.5+.5*Math.sin(2*$+V))-U*.7*(.5+.5*Math.sin(3*$+Y)),B){let j=Math.atan2(Math.sin($-X),Math.cos($-X));tt*=1-B*Math.exp(-j*j/.16)}k.push([R+J*tt*F,P+et*tt*z])}if(B){let K=1-B;v.bay=[R+Math.cos(X)*F*(K+.19),P+Math.sin(X)*z*(K+.19)]}return k},N=(R,P,F,z=64)=>{let U=[];for(let B=0;B<z;B++)U.push([R+Math.cos(B/z*6.28318)*F,P+Math.sin(B/z*6.28318)*F]);return U},O=(R,P,F,z,U)=>{let B=[];for(let[k,V,Y]of[[F-U,P+U,-Math.PI/2],[F-U,z-U,0],[R+U,z-U,Math.PI/2],[R+U,P+U,Math.PI]])for(let G=0;G<=6;G++)B.push([k+Math.cos(Y+G/12*Math.PI)*U,V+Math.sin(Y+G/12*Math.PI)*U]);return B};if((p>>>9)%9&&!jr.has(x)&&x!=="spiral"&&v.sky.push([8.4,8.4]),x==="big"){let R=v.slide?2.35:1.5+M()*.8,P=!v.slide&&M()<.62?.42:0;v.pools.push(Xe(I(T,E,A-R,A-R,.05,P),Cs,C,0)),P&&i.cols.push(v.bay)}else if(x==="cols"){v.pools.push(Xe(I(T,E,A-1.6,A-1.6,.1,0),Cs,C,0));for(let[R,P]of[[2.2,2.2],[14.6,2.2],[2.2,14.6],[14.6,14.6],[8.4,4.5],[4.5,8.4],[12.3,8.4],[8.4,12.3]])M()<.92&&i.cols.push([y-.6+R,b-.6+P])}else if(x==="flood"){if(p%3&&v.pools.push(Xe(I(T,E,A-3.4,A-3.4,.08,0),Cs+5,C,5)),p%2)for(let R of[2.6,14.2])for(let P of[2.6,14.2])i.cols.push([y-.6+R,b-.6+P])}else if(x==="steps"||x==="spiral"){let R=x==="steps"?5:4;for(let P=0;P<R;P++){let F=Xe(N(T,E,(R===5?6:6.2)-P*(R===5?.62:.55)),5*(P+1),0,5*P);F.cut=[],F.d=[5*(P+1)],v.pools.push(F)}v.nest=!0,R===4&&i.spiral.push({x:T,z:E,r:Ct.r0,k:(p>>>7)%4,a0:(p>>>7)%4*Math.PI/2-(Ct.n-1)*Ct.turn-Ct.land*.72,c:v})}else x==="play"&&v.pools.push(Xe(I(T+3.2,E,3.3,5.6,.06,0),15,3,0));if(jr.has(x)){let R=_===0||_===3,P=(q,X)=>_===0?[y+q,b+X]:_===2?[y+q,w-X]:_===3?[y+X,b+q]:[S-X,b+q],F=(q,X,K,$,J)=>{let et=P(q,X),tt=P(K,$);return[Math.min(et[0],tt[0]),Math.min(et[1],tt[1]),Math.max(et[0],tt[0]),Math.max(et[1],tt[1]),J]},z=Kr*L,U=2*A,B=R?(_===0?u:d)+Kr:(_===2?m:g)-Kr-wt,k=_%2?u:d,V=p&16?5:Ye-19;v.tf=P,i.gates.push({s:_%2?0:1,line:B,a0:k,open:[[k+V,k+V+14]],out:0,cell:v,inner:1}),v.areas.push(F(0,0,U,z,1.2),F(0,z+.6,U,U,va));let Y=p&16?_%2?2:1:_%2?0:3;x==="canal"?v.pools.push(Xe(O(...F(.9,1.9,U-.9,4.1,.35)),15,Y,0)):v.pools.push(Xe(O(...F(.8,.95,U-.8,z-.55,.5)),Cs,Y,0));let G=P(A,z+.6+(U-z-.6)/2);v.pools.push(Xe(N(G[0],G[1],2.7),15,(_+2)%4,0)),v.sky.push([G[0]-y+.6,G[1]-b+.6])}else v.areas.push([y,b,S,w,va])}let s=(c,o,l)=>ga(f,c,o,l).open.map(d=>[d[0]*L,d[1]*L]);for(let c of i.cells){if(c.kind==="out")continue;let o=c.x0*L,l=c.z0*L,h=[s(c.gx,c.gz,1),s(c.gx+1,c.gz,0),s(c.gx,c.gz+1,1),s(c.gx,c.gz,0)],d=i.gates.find(u=>u.cell===c&&u.inner);c.areas=c.areas.map(([u,g,m,p,x],_)=>{let M=[g,m,p,u],v=[Math.abs(g-l)<.01,Math.abs(m-c.x1*L)<.01,Math.abs(p-c.z1*L)<.01,Math.abs(u-o)<.01],y=(S,w)=>{let T=v[S]?h[S]:d.open.map(C=>[(C[0]-d.a0)*L,(C[1]-d.a0)*L]),E=w-(S%2?l:o);return T.some(C=>E>C[0]-x&&E<C[1]+x)},b=[[m,g,0,1],[m,p,2,1],[u,p,2,3],[u,g,0,3]].map(([S,w,T,E])=>y(T,S)||y(E,w)?0:x);return{x0:u,z0:g,x1:m,z1:p,cs:b}})}i.solid=(c,o)=>{for(let l of i.cells)for(let h of l.areas){if(c<h.x0||c>h.x1||o<h.z0||o>h.z1)continue;let[d,u,g,m]=h.cs;if(!Math.max(d,u,g,m))continue;let x=c>h.x1-d&&o<h.z0+d&&d?[h.x1-d,h.z0+d,d]:u&&c>h.x1-u&&o>h.z1-u?[h.x1-u,h.z1-u,u]:g&&c<h.x0+g&&o>h.z1-g?[h.x0+g,h.z1-g,g]:m&&c<h.x0+m&&o<h.z0+m?[h.x0+m,h.z0+m,m]:null;if(x&&Math.hypot(c-x[0],o-x[1])>x[2]+.02)return!0}return!1},i.low=(c,o)=>{let l=Math.floor(c/L/Qt),h=Math.floor(o/L/Qt),d=i.cells[h*3+l];if(!d||c<d.x0*L||o<d.z0*L)return 0;let u=d.base;for(let g of d.pools)c>g.x0&&c<g.x1&&o>g.z0&&o<g.z1&&Vu(g.poly,c,o)&&(u=g.at(g.v(c,o)));return u};let r=c=>(c>>>13)%6;for(let c of i.cells){let o=c.x0*L,l=c.z0*L,h=(c.z0+c.z1)/2*L,d=c.h,u=Ot(f,c.gx,c.gz,3760),g=()=>u()<.3?.25+u()*1.1:0,m=(p,x,_,M,v=0,y=0)=>i.doors.push({x:p,z:x,r:_,y:M,tone:(r(d)+v)%6,open:y});if(c.kind==="play")if(d%3===0)i.stairs.push({x:o+2.2,z:l+3,w:1.6,n:7,run:.34,rise:.25,top:2.3}),m(o+3,l+3+7*.34+1,0,1.75,0,g());else if(d%3===1)d%2&&m(o+4.2,h,u.int(0,3),.155,0,g());else{let p=2+u.int(0,2);for(let x=0;x<p;x++)m(o+3+x%2*1.5,h+(x-(p-1)/2)*2.7,u.int(0,3),0,x,g())}else if(c.kind==="flood"&&d%4===0)for(let p=0;p<6;p++){let x=o+1.75+u()*.5,_=l+4+u()*7.4,M=!0;for(let v=0;v<8;v++)i.low(x+Math.cos(v*.785)*1.35,_+Math.sin(v*.785)*1.35)!==5&&(M=!1);if(!(!M||i.cols.some(v=>Math.hypot(v[0]-x,v[1]-_)<1.9))){m(x,_,u.int(0,3),-5*Ze,0,g());break}}else if(c.kind==="spiral"){let p=i.spiral.find(M=>M.c===c),x=[1,0,-1,0][p.k],_=[0,1,0,-1][p.k];p.door=[p.x+x*(Ct.hole-.13),p.z+_*(Ct.hole-.13),[3,2,1,0][p.k]],m(...p.door,Ct.y0+(Ct.n-1)*Ct.rise)}}let a=i.cells[4];return a.kind==="exit"&&(i.exit={x:(a.x0+24)*L,z:(a.z0+40)*L,r:vt(f,t,e,3706)%4}),Gn.set(n,i),Gn.size>120&&Gn.delete(Gn.keys().next().value),i}function Gu(f,t,e,n,i,s,r){if(t==="canal"||t!=="arcade"&&e%2)for(let c=0;c<11;c++)f.wins.push({s:n,line:i,u:s+9+c*6-.5,w:2,side:r,y0:.32,y1:3.42,arch:0});else for(let c=0;c<4;c++)f.wins.push({s:n,line:i,u:s+13.5+c*16.6667,w:11,side:r,y0:.3,y1:3.52,arch:1})}var Ct={r0:1.28,r:3.15,hole:3.55,top:7.6,n:22,rise:.25,turn:.33,y0:-.75,land:1.75,slab:.27};var te=.9,Re=2.03,mn=.02,Rs=class{constructor(){this.p=[],this.n=[],this.k=[],this.c=[],this.u=[],this.i=[]}v(t,e,n,i){let s=Math.hypot(...e)||1;return this.p.push(...t),this.n.push(e[0]/s,e[1]/s,e[2]/s),this.k.push(n),this.c.push(i[0],i[1],i[2],0),this.u.push(0,0),this.k.length-1}face(t,e,n,i){let s=[0,1,2].map(h=>t[1][h]-t[0][h]),r=[0,1,2].map(h=>t[2][h]-t[0][h]),a=[s[1]*r[2]-s[2]*r[1],s[2]*r[0]-s[0]*r[2],s[0]*r[1]-s[1]*r[0]],c=i||a,o=t.map(h=>this.v(h,c,e,n)),l=a[0]*c[0]+a[1]*c[1]+a[2]*c[2]>=0;for(let h=1;h+1<o.length;h++)l?this.i.push(o[0],o[h],o[h+1]):this.i.push(o[0],o[h+1],o[h])}box(t,e,n,i,s,r,a,c,o=.002){let l=[t,i],h=[e,s],d=[n,r],u=(p,x,_,M)=>[l[p]+(M===0?0:p?-o:o),h[x]+(M===1?0:x?-o:o),d[_]+(M===2?0:_?-o:o)],g=(p,x)=>[0,1,2].map(_=>_===p?x?1:-1:0);for(let p of[0,1])this.face([u(p,0,0,0),u(p,1,0,0),u(p,1,1,0),u(p,0,1,0)],a,c,g(0,p)),this.face([u(0,p,0,1),u(1,p,0,1),u(1,p,1,1),u(0,p,1,1)],a,c,g(1,p)),this.face([u(0,0,p,2),u(1,0,p,2),u(1,1,p,2),u(0,1,p,2)],a,c,g(2,p));let m=(p,x)=>p.map((_,M)=>_+x[M]);for(let p of[0,1])for(let x of[0,1])this.face([u(p,x,0,0),u(p,x,1,0),u(p,x,1,1),u(p,x,0,1)],a,c,m(g(0,p),g(1,x))),this.face([u(p,0,x,0),u(p,1,x,0),u(p,1,x,2),u(p,0,x,2)],a,c,m(g(0,p),g(2,x))),this.face([u(0,p,x,1),u(1,p,x,1),u(1,p,x,2),u(0,p,x,2)],a,c,m(g(1,p),g(2,x)))}lathe(t,e,n,i,s,r=20,a=2){let c=this.k.length,o=t.length;for(let h=0;h<=r;h++){let d=h/r*6.283185,u=Math.cos(d),g=Math.sin(d);t.forEach(([m,p],x)=>{let _=t[Math.max(0,x-1)],M=t[Math.min(o-1,x+1)],v=M[0]-_[0],y=M[1]-_[1],b=y,S=-v;this.v(a===2?[e[0]+u*m,e[1]+g*m,e[2]+p*n]:[e[0]+u*m,e[1]+p*n,e[2]+g*m],a===2?[u*b,g*b,S*n]:[u*b,S*n,g*b],i,s)})}let l=n>0==(a===2);for(let h=0;h<r;h++)for(let d=0;d+1<o;d++){let u=c+h*o+d;l?this.i.push(u,u+o,u+o+1,u,u+o+1,u+1):this.i.push(u,u+o+1,u+o,u,u+1,u+o+1)}}done(){let t=new At;for(let[e,n,i]of[["position",this.p,3],["normal",this.n,3],["kind",this.k,1],["col",this.c,4],["uv",this.u,2]])t.setAttribute(e,new ft(n,i));return t.setIndex(this.i),t.computeBoundingSphere(),t}},Xt=7,Ke=5,Ie=[1,1,1],gn=[.8,.56,.24],_a=[.05,.04,.03],pn=[[0,0,1],[.0025,.003,.92],[.0075,.0045,.9],[.0135,.0085,.72],[.017,.0125,.52],[.02,.013,.5],[.043,.0118,.86],[.048,.0112,.92],[.08,.005,1],[.083,.004,1.02]];function qu(){let f=new Rs,t=[[.115,.4],[.5,.785]],e=[[.235,.84],[1.075,1.6],[1.705,1.915]];for(let n of[-1,1]){let i=u=>n*(mn-u),s=(u,g,m,p)=>f.face([[u,g,i(0)],[m,g,i(0)],[m,p,i(0)],[u,p,i(0)]],Xt,Ie,[0,0,n]);s(.0025,.0025,.115,Re-.0025),s(.785,.0025,te-.0025,Re-.0025),s(.4,.0025,.5,Re-.0025);let a=[.0025,.235,.84,1.075,1.6,1.705,1.915,Re-.0025];for(let[u,g]of t)for(let m=0;m<8;m+=2)s(u,a[m],g,a[m+1]);for(let[u,g]of t)for(let[m,p]of e){let x=(v,y)=>{let[b,S]=v;return[[u+b,m+b,i(S)],[g-b,m+b,i(S)],[g-b,p-b,i(S)],[u+b,p-b,i(S)]][y]},_=[[0,1],[-1,0],[0,-1],[1,0]];for(let v=0;v<4;v++){let y=f.k.length,[b,S]=_[v];pn.forEach((w,T)=>{let E=pn[Math.max(0,T-1)],C=pn[Math.min(pn.length-1,T+1)],A=C[0]-E[0],I=C[1]-E[1];for(let N of[v,(v+1)%4])f.v(x(w,N),[b*I,S*I,n*A],Xt,[w[2],w[2],w[2]])});for(let w=0;w+1<pn.length;w++){let T=y+w*2;n>0?f.i.push(T,T+1,T+3,T,T+3,T+2):f.i.push(T,T+3,T+1,T,T+2,T+3)}}let M=pn[pn.length-1];f.face([0,1,2,3].map(v=>x(M,v)),Xt,Ie,[0,0,n])}let c=[[0,0],[te,0],[te,Re],[0,Re]],o=[[.0025,.0025],[te-.0025,.0025],[te-.0025,Re-.0025],[.0025,Re-.0025]],l=[[0,-1],[1,0],[0,1],[-1,0]];for(let u=0;u<4;u++){let g=(u+1)%4;f.face([[...c[u],i(.0025)],[...c[g],i(.0025)],[...o[g],i(0)],[...o[u],i(0)]],Xt,Ie,[l[u][0],l[u][1],n]),n>0&&f.face([[...c[u],i(.0025)],[...c[g],i(.0025)],[...c[g],-i(.0025)],[...c[u],-i(.0025)]],Xt,[.9,.9,.9],[l[u][0],l[u][1],0])}let h=.78,d=n*mn;f.lathe([[.0315,0],[.0315,.0025],[.0295,.005],[.0225,.0065],[.0165,.0085],[.012,.011],[.0105,.016],[.0105,.027],[.0135,.031],[.0215,.035],[.0268,.041],[.0285,.048],[.027,.0555],[.0215,.0615],[.0125,.065],[0,.066]],[h,1,d],n,Ke,gn,28),f.lathe([[.017,0],[.017,.002],[.015,.0036],[0,.004]],[h,.905,d],n,Ke,gn,20),f.lathe([[.0042,.0041],[0,.0042]],[h,.909,d],n,4,_a,10),f.face([[h-.0026,.908,d+n*.00425],[h+.0026,.908,d+n*.00425],[h+.0034,.894,d+n*.00425],[h-.0034,.894,d+n*.00425]],4,_a,[0,0,n])}f.box(te-.0015,.945,-.012,te+.0012,1.055,.012,Ke,gn,4e-4),f.box(te,.985,-.007,te+.008,1.012,.007,Ke,gn,.002);for(let n of[.22,1.02,1.8]){f.lathe([[0,-.056],[.0035,-.054],[.0045,-.05],[.0068,-.047],[.0068,-.016],[.0062,-.0155],[.0062,-.015],[.0068,-.0145],[.0068,.0145],[.0062,.015],[.0062,.0155],[.0068,.016],[.0068,.047],[.0045,.05],[.0035,.054],[0,.056]],[-.002,n,mn+.0045],1,Ke,gn,14,1),f.box(5e-4,n-.046,mn-2e-4,.03,n+.046,mn+.0014,Ke,gn,5e-4);for(let i of[-.032,0,.032])f.lathe([[.0036,.0014],[.003,.0022],[0,.0024]],[.018,n+i,mn],1,Ke,[.62,.44,.19],8)}return f.done()}var Xu=-.044,Ti=[-.002,mn+.0045];function Yu(){let f=new Rs,t=te/2+.004,e=Re+.01,n=.064;f.box(-t-.089,0,-n,-t,e+.089,n,Xt,Ie),f.box(t,0,-n,t+.089,e+.089,n,Xt,Ie),f.box(-t,e,-n,t,e+.089,n,Xt,Ie);let i=[[0,0,.6],[0,.0095,.95],[.004,.0135,1],[.01,.0135,1],[.014,.0095,.74],[.018,.009,.74],[.052,.0115,1],[.057,.0125,.84],[.062,.018,1],[.068,.0205,1.02],[.085,.0205,1.02],[.0885,.017,1],[.0885,0,.9]],s=t+.006,r=e+.006;for(let a of[-1,1]){let c=(o,l,h)=>[[-s-o,.145,a*(n+l)],[-s-o,r+o,a*(n+l)],[s+o,r+o,a*(n+l)],[s+o,.145,a*(n+l)]][h];for(let o=0;o<3;o++){let l=[-1,0,1][o],h=o===1?1:0;for(let d=0;d+1<i.length;d++){let u=i[d],g=i[d+1],m=g[0]-u[0],p=g[1]-u[1],x=f.k.length,_=[-l*p*-1*-1,-h*p,a*m];for(let[S,w]of[[u,o],[u,o+1],[g,o+1],[g,o]])f.v(c(S[0],S[1],w),_,Xt,[S[2],S[2],S[2]]);let M=[0,1,2,3].map(S=>[f.p[(x+S)*3],f.p[(x+S)*3+1],f.p[(x+S)*3+2]]),v=M[1].map((S,w)=>S-M[0][w]),y=M[2].map((S,w)=>S-M[0][w]),b=[v[1]*y[2]-v[2]*y[1],v[2]*y[0]-v[0]*y[2],v[0]*y[1]-v[1]*y[0]];b[0]*_[0]+b[1]*_[1]+b[2]*_[2]>=0?f.i.push(x,x+1,x+2,x,x+2,x+3):f.i.push(x,x+2,x+1,x,x+3,x+2)}}for(let o of[-1,1]){let l=o*(s-.002),h=o*(s+.0915);f.box(Math.min(l,h),0,a>0?n-.001:-n-.0245,Math.max(l,h),.15,a>0?n+.0245:-n+.001,Xt,Ie,.004)}}for(let a of[-1,1])f.box(Math.min(a*t,a*(t-.013)),0,n-.068,Math.max(a*t,a*(t-.013)),e,n-.043,Xt,Ie,.003);f.box(-t,e-.013,n-.068,t,e,n-.043,Xt,Ie,.003),f.box(-t,0,-n-.01,t,.008,n+.01,Xt,[.55,.55,.55],.003),f.box(t-.0012,.945,.031,t+.001,1.055,.057,Ke,gn,4e-4);for(let a=2;a<f.p.length;a+=3)f.p[a]+=Xu;return f.done()}var ya=()=>({leaf:qu(),frame:Yu()});var ae=null;function Ma(){return ae||(ae=new In(new Uint8Array(256*256*4).fill(128),256,256,xs),ae.wrapS=ae.wrapT=ei,ae.magFilter=gs,ae.minFilter=vs,ae.generateMipmaps=!0,ae.anisotropy=4,ae.needsUpdate=!0,ae)}var Zu=new D(.66,.4,.47).normalize(),Qr=`uniform sampler2D tW; uniform vec4 uHole[2]; const float WATER = ${dn.toFixed(3)}; const vec3 SUN = vec3(${Zu.toArray().map(f=>f.toFixed(4)).join(",")}), SUNC0 = vec3(1.55, 1.30, .98);
#define SUNC (SUNC0 * uPow)

float ln(float x, float w) { float f = max(fwidth(x), .002), a = x - f * .5, b = x + f * .5; return clamp((floor(b) * w + min(fract(b), w) - floor(a) * w - min(fract(a), w)) / f, 0., 1.); }
float caus(vec2 p) { float a = texture2D(tW, p * .30 + uTime * vec2(.010, .014)).r, b = texture2D(tW, p.yx * .26 + .37 - uTime * vec2(.013, -.007)).r; return min(a, b) * 4.1; }          // about 1 on average
vec4 hall(vec2 p) { vec2 c = mod(floor((p - .4) / 16.), 61.); return vec4(hash12(c + 7.), hash12(c + 19.3), hash12(c + 41.7), hash12(c + 3.1)); }
vec3 glaze(vec2 p) { float h = hall(p).y; return h < .66 ? vec3(.80, .755, .625) : (h < .78 ? vec3(.80, .80, .76) : (h < .87 ? vec3(.68, .77, .69) : (h < .91 ? vec3(.80, .69, .62) : vec3(.68, .75, .77)))); }
vec4 plan(vec2 p) { vec4 v = texture2D(uSM, (p + uBase) / SPAN); v.g *= uPow; return v; }
float soft(float L) { return .34 * gOut + 1.02 * L / (1. + .35 * L); }
// light that comes in flat through the tall windows: the light map tells how far away the opening is
float slant(vec2 p, float y) { float d = texture2D(uLM, (p + uBase) / SPAN).a * 10.; if (d < .25) return 0.; float h = y + d * .13; return smoothstep(.15, .55, h) * (1. - smoothstep(3.05, 3.5, h)) * smoothstep(.25, .9, d) * exp(-d * .055) * gOut; }
#define WINC (vec3(1.30, 1.32, 1.20) * uPow)
// daylight that falls down through the round hole in a ceiling
float shaft(vec3 p) { float o = 0.; for (int i = 0; i < 2; i++) if (uHole[i].z > .5) o = max(o, smoothstep(uHole[i].z + .9, uHole[i].z - 1.2, distance(p.xz, uHole[i].xy))); return o * gOut * (p.y > CEIL ? .85 : .9 * exp((p.y - CEIL) * .10)); }
// is the sun here? q = the point, n steps on the way up
float sunAt(vec3 q) { if (q.y > CEIL - .02) return 0.; float t = (CEIL - q.y) / SUN.y; float o = smoothstep(.12, .95, plan(q.xz + SUN.xz * t).g) * gOut; if (o < .01) return 0.;
  #if NORMALS == 1
  const int N = 11;
  #else
  const int N = 6;
  #endif
  for (int i = 0; i < N; i++) { float k = (float(i) + .5) / float(N); vec3 r = q + SUN * t * k; float b = plan(r.xz).b; o *= 1. - .85 * smoothstep(.55, 1., b); if (r.y > 3.15) o *= 1. - smoothstep(.55, .68, b); if (o < .01) return 0.; } return o; }
float sunQuick(vec3 q) { return smoothstep(.12, .95, plan(q.xz + SUN.xz * (CEIL - q.y) / SUN.y).g) * gOut; }
// the sun once more, thrown up from the water onto walls and ceilings
vec3 glint(vec3 p, vec3 n) { float up = p.y - WATER; if (up < .02) return vec3(0.); vec2 w = p.xz + SUN.xz * up / SUN.y; vec4 a = plan(w); if (a.a < .02) return vec3(0.); float s = sunQuick(vec3(w.x, WATER, w.y)); if (s < .01) return vec3(0.); vec3 d = vec3(-SUN.x, SUN.y, -SUN.z); float c = caus(w * .62); return SUNC * s * smoothstep(.02, .10, a.a) * max(0., dot(n, -d)) * .42 * (.15 + c * c * .62); }
// how a tile looks from far away, with its light: for what is mirrored
vec3 far(vec3 h, vec3 d) { vec3 c = glaze(h.xz - d.xz * .4); float g = 1. - .13 * step(.93, fract(h.y * 5.)) - .10 * step(.93, fract((h.x + h.z) * 5.)); vec4 l = lightAt(h.xz - d.xz * .35); vec3 q = h - d * .12; float win = plan(h.xz + d.xz * .12).a; if (win > .955 && h.y > .30 && h.y < 3.46) return vec3(2.3, 2.45, 2.38) * gOut; return c * g * (WINC * slant(h.xz - d.xz * .35, h.y) * .8 + LAMP * soft(l.x) * .92 + SUNC * sunQuick(q) * .42 + glint(q, -normalize(vec3(d.x, 0., d.z))) * .8); }
vec3 skyc(vec2 p) { float c = texture2D(tW, p * .021 + uTime * .0011).g, e = texture2D(tW, p * .047 - uTime * .0007 + .4).g, d = smoothstep(.50, .78, c * .7 + e * .36); return mix(vec3(.46, .70, 1.05), vec3(1.18, 1.14, 1.08), d) * mix(.012, 1.35, uPow); }
// follow a mirrored ray through the room: walls, columns, arches, the ceiling and its openings
vec3 room(vec3 p, vec3 r) { r.y = max(r.y, .015); float tc = (CEIL - p.y) / r.y, t = .12, pt = 0., hl = max(length(r.xz), .05); bool hit = false; vec3 h = p;
  #if NORMALS == 1
  const int N = 16;
  #else
  const int N = 9;
  #endif
  for (int i = 0; i < N; i++) { h = p + r * t; if (h.y > CEIL) break; float b = plan(h.xz).b; if (b > .86 || (b > .62 && h.y > 3.15)) { hit = true; break; } pt = t; t += max(.16, (b > .5 ? .2 : mix(1.25, .26, smoothstep(.0, .42, b)))) / hl * (NORMALS == 1 ? 1. : 1.7); }
  if (hit) { float a = pt, b = t; for (int i = 0; i < 3; i++) { float m = (a + b) * .5; vec3 q = p + r * m; float s = plan(q.xz).b; if (s > .86 || (s > .62 && q.y > 3.15)) b = m; else a = m; } h = p + r * b; vec3 c = far(h, r); return mix(c, uHaze * mix(.01, 1., uPow), 1. - exp(-b * .012)); }
  if (tc < t + 6.) { h = p + r * tc; vec4 q = plan(h.xz); vec4 l = lightAt(h.xz); vec3 c = glaze(h.xz) * (LAMP * (soft(l.x) * .55 + q.g * .3) + glint(vec3(h.x, CEIL - .01, h.z), vec3(0., -1., 0.)) * .8); return mix(c, skyc(h.xz + r.xz / r.y * 7.), smoothstep(.45, .75, q.r) * gOut); }
  return uHaze * .8 * mix(.01, 1., uPow); }
vec3 sunk(vec3 c, float y, vec3 V, float L, vec2 p, float s) { if (y > WATER) return c; float d = WATER - y, way = d * (1. + 1. / max(.30, abs(V.y))); if (cameraPosition.y < WATER) way = d * .6 + vD * .7; c *= exp(-way * vec3(.80, .125, .20)); return mix(c, vec3(.012, .150, .128) * (L + s * 1.6), 1. - exp(-way * .25)); }
vec2 rip(vec2 p) { return (texture2D(tW, p * .13 + uTime * vec2(.009, .012)).ba - .5) + (texture2D(tW, p.yx * .31 - uTime * vec2(.017, .011)).ba - .5) * .55; }
`,ba=Bt.uHole;var Ku=[[.24,.5,.52],[.72,.32,.34],[.34,.54,.38],[.45,.42,.6],[.8,.62,.26]],ht=[.8,.785,.72],to=3.15,Ju=["it is okay now","you have been here before","stay as long as you like","do you remember the water","nobody is looking for you","it was always sunday","mom is almost here","you can wake up later"],Ai=class{constructor(){this.p=[],this.n=[],this.k=[],this.c=[],this.i=[],this.t=[]}v(t,e,n,i,s){return this.p.push(...t),this.n.push(...e),this.k.push(n),this.c.push(i[0],i[1],i[2],i[3]||0),this.t.push(...s||[0,0]),this.k.length-1}quad(t,e,n,i,s,r=ht,a){let c=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],o=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],l=[c[1]*o[2]-c[2]*o[1],c[2]*o[0]-c[0]*o[2],c[0]*o[1]-c[1]*o[0]],h=Math.hypot(...l)||1,d=l.map(g=>g/h),u=[t,e,n,i].map((g,m)=>this.v(g,d,s,r,a&&a[m]));this.i.push(u[0],u[1],u[2],u[0],u[2],u[3])}box(t,e,n,i,s,r,a,c,o=a){this.quad([t,s,r],[i,s,r],[i,s,n],[t,s,n],o,c),this.quad([t,e,n],[i,e,n],[i,e,r],[t,e,r],a,c),this.quad([t,e,r],[i,e,r],[i,s,r],[t,s,r],a,c),this.quad([i,e,n],[t,e,n],[t,s,n],[i,s,n],a,c),this.quad([i,e,r],[i,e,n],[i,s,n],[i,s,r],a,c),this.quad([t,e,n],[t,e,r],[t,s,r],[t,s,n],a,c)}grid(t,e,n,i,s){let r=this.k.length;for(let a=0;a<=e;a++)for(let c=0;c<=t;c++){let[o,l,h]=n(c/t,a/e);this.v(o,l,i,h||s)}for(let a=0;a<e;a++)for(let c=0;c<t;c++){let o=r+a*(t+1)+c,l=o+1,h=o+t+1,d=h+1;this.i.push(o,l,d,o,d,h)}}tbox(t,e,n,i,s,r){let a=this.k.length;this.box(t,e,n,i,s,r,0,ht,8);for(let c=a;c<this.k.length;c++){let o=[this.n[c*3],this.n[c*3+1],this.n[c*3+2]],l=[this.p[c*3],this.p[c*3+1],this.p[c*3+2]];this.t[c*2]=Math.abs(o[0])>.5?l[2]:l[0],this.t[c*2+1]=Math.abs(o[1])>.5?l[2]:l[1]}}tube(t,e,n,i,s=8){this.grid(s,t.length-1,(r,a)=>{let c=Math.round(a*(t.length-1)),o=t[Math.max(0,c-1)],l=t[Math.min(t.length-1,c+1)],h=new D(l[0]-o[0],l[1]-o[1],l[2]-o[2]).normalize(),d=Math.abs(h.y)>.9?new D(this.ref||1,0,.01).normalize():new D(0,1,0),u=new D().crossVectors(h,this.side||d).normalize(),g=new D().crossVectors(u,h),m=r*6.2832,p=u.multiplyScalar(Math.cos(m)).addScaledVector(g,Math.sin(m));return[[t[c][0]+p.x*e,t[c][1]+p.y*e,t[c][2]+p.z*e],p.toArray()]},n,i)}ball(t,e,n,i,s,r,a={}){let c=a.sy||1,o=a.stripes;this.grid(a.n||12,a.m||8,(l,h)=>{let d=l*6.2832,u=(h-.5)*3.1416,g=[Math.cos(u)*Math.cos(d),Math.sin(u),-Math.cos(u)*Math.sin(d)];return[[t+g[0]*i,e+g[1]*i*c,n+g[2]*i],g,o?[...o[Math.min(o.length-1,Math.floor(l*o.length*.999))],r[3]||0]:null]},s,r)}ring(t,e,n,i,s,r,a,c){this.grid(40,12,(o,l)=>{let h=o*6.2832,d=l*6.2832,u=[Math.cos(d)*Math.cos(h),Math.sin(d),-Math.cos(d)*Math.sin(h)];return[[t+Math.cos(h)*(i+Math.cos(d)*s),e+Math.sin(d)*s,n-Math.sin(h)*(i+Math.cos(d)*s)],u,Math.floor(o*7.999)%2?a:c]},r,a)}done(t){let e=new At;return e.setAttribute("position",new ft(this.p,3)),e.setAttribute("normal",new ft(this.n,3)),e.setAttribute("kind",new ft(this.k,1)),e.setAttribute("col",new ft(this.c,4)),t&&e.setAttribute("uv",new ft(this.t,2)),e.setIndex(this.i),e.computeBoundingSphere(),e}},Sa=`varying vec3 vP; varying vec3 vL; varying vec3 vN; varying float vD; attribute float kind; attribute vec4 col; varying float vK; varying vec3 vC; varying vec2 vUv; uniform float uTime;
void main() { vec3 p = position; vC = col.rgb; vec3 nn = normal;
#ifdef USE_INSTANCING
 p = (instanceMatrix * vec4(p, 1.)).xyz; nn = mat3(instanceMatrix) * nn; if (kind > 6.5) vC *= instanceColor;
#endif
 if (col.a > 0.) p.y += (sin(uTime * .8 + col.a * 47.) + .5 * sin(uTime * 1.37 + col.a * 91.)) * .022; vL = p; vK = kind; vUv = uv; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vN = nn;
#ifdef USE_INSTANCING
 vL = position;
#endif
 vec4 mv = modelViewMatrix * vec4(p, 1.); vD = length(mv.xyz); gl_Position = projectionMatrix * mv; }`,$u=[[.27,.5,.5],[.66,.3,.29],[.36,.5,.33],[.43,.4,.58],[.74,.56,.22],[.7,.68,.6]],qn=new dt,eo=new dt,no=new xt,ju="varying vec3 vC; varying vec2 vUv;"+Qr+`void main() { vec3 n = normalize(vN); if (!gl_FrontFacing && vK < 5.5) n = -n; vec3 V = normalize(vP - cameraPosition); vec4 l = lightAt(vP.xz + n.xz * .15); float L = soft(l.x); vec3 c; float S = dot(n, SUN) > 0. ? sunAt(vP + n * .05) : 0.;
  if (vK > 1.5 && vK < 2.5) { float cr = texture2D(tW, vL.xy * .7 + vL.zz * .4).g; c = vC * (1.15 + .5 * cr) * (.75 + .35 * abs(dot(V, n))); }
  else if (vK > 2.5 && vK < 3.5) { // a corridor of Level 0, drawn only where one looks into it
    vec2 q = vec2((vUv.x - .5) * .90, vUv.y * 2.03); vec3 sd = vec3(vC.z, 0., -vC.x), fw = vec3(vC.x, 0., vC.z); float a = dot(V, sd), b = V.y, z = abs(dot(V, fw)); if (dot(V, fw) < 0.) { } vec3 o = vec3(q, 0.), d = vec3(a, b, max(z, .02)); float tx = ((d.x > 0. ? 1.3 : -1.3) - o.x) / (d.x > 0. ? max(d.x, 1e-4) : min(d.x, -1e-4)), ty = ((d.y > 0. ? 2.7 : 0.) - o.y) / (d.y > 0. ? max(d.y, 1e-4) : min(d.y, -1e-4)), t = min(min(tx, ty), 13. / d.z); vec3 h = o + d * t; float lamp = .55 + .6 * exp(-abs(fract(h.z / 3.6) - .5) * 3.);
    if (t == ty) c = d.y > 0. ? mix(vec3(.60, .56, .36), vec3(2.4, 2.3, 1.7), step(abs(fract(h.z / 3.6) - .5), .09) * step(abs(h.x), .6)) : vec3(.50, .43, .22) * (.8 + .4 * hash12(floor(h.xz * 40.))); else c = vec3(.72, .62, .28) * (.9 + .1 * step(.5, fract((t == tx ? h.z : h.x) * 5.)));
    c *= lamp * mix(1., .45, smoothstep(2., 13., h.z)); c *= mix(1., .82 + .18 * sin(uTime * 31.), step(.985, hash12(vec2(floor(uTime * 9.), 3.)))); gl_FragColor = vec4(finish(c, vD * .5, vP, 1.), 1.);
    #include <colorspace_fragment>
    return; }
  else if (vK > 5.5 && vK < 6.5) { // a window: only light, and a deep edge of tile that it runs over
    vec3 f = -normalize(vN); vec3 rt = abs(f.x) > .5 ? vec3(0., 0., 1.) : vec3(1., 0., 0.); vec3 d = vec3(dot(V, rt), V.y, max(.04, dot(V, f))); float dp = vC.x < .3 ? .16 : .42; vec2 p = vUv, q = p + d.xy / d.z * dp; float hw = vC.x, ys = vC.y, rs = vC.z; float yy = vP.y + d.y / d.z * dp, in1 = yy > ys ? 1. - length(vec2(q.x / hw, (yy - ys) / rs)) : min(1. - abs(q.x) / hw, q.y * 4.);
    if (hw > 8.) c = vec3(2.3, 2.42, 2.36); else if (in1 < 0.) { vec3 t = glaze(vP.xz - f.xz * .6); float side = smoothstep(0., dp, d.z * min(abs((abs(p.x) - hw) / d.x), .6)); c = t * vec3(1.30, 1.38, 1.32) * mix(.85, 1.8, side); } else c = vec3(2.5, 2.62, 2.56);
    c *= mix(.3, 1., gOut); gl_FragColor = vec4(finish(c, vD * .5, vP, 1.), 1.);
    #include <colorspace_fragment>
    return; }
  else if (vK > 4.5 && vK < 5.5) { vec3 r = reflect(V, n); vec3 e = room(vP + n * .03, r.y < 0. ? vec3(r.x, .02 + abs(r.y) * .3, r.z) : r); if (r.y < 0.) e = mix(e, glaze(vP.xz) * LAMP * L * .8, smoothstep(0., -.5, r.y)); c = vC * e * (.95 + .4 * pow(1. - abs(dot(V, n)), 5.)); c += SUNC * S * pow(max(0., dot(r, SUN)), 90.) * 2.5; c = sunk(c, vP.y, V, L, vP.xz, S * .5); c += vC * torch(vP, n) * .5; }
  else { float up = n.y, sh = L * (.62 + .5 * dot(n.xz, l.yz) + .34 * up); sh = max(sh, L * .25); vec3 col = vC; float rough = .25; if (vK > .5 && vK < 1.5) { float g = hash12(floor(vL.xz * 90.)), g2 = texture2D(tW, vL.xz * .6).g; col *= .55 + .6 * g + .4 * g2; rough = .95; } else if (vK > 6.5) { float br = texture2D(tW, vec2(vL.x * 2.3, vL.y * .11)).g * .5 + texture2D(tW, vec2(vL.x * 6.1 + .3, vL.y * .23)).g * .5, bl = texture2D(tW, vL.xy * .37).g; col *= .93 + .10 * br; col *= .95 + .08 * bl; col *= mix(vec3(.84, .82, .76), vec3(1.), smoothstep(0., .22, vL.y + bl * .08)); rough = .36; } else if (vK > 3.5) { col *= .90 + .2 * texture2D(tW, vec2(vL.x + vL.z, vL.y * .08) * 1.7).g; rough = .6; }
    c = col * (LAMP * sh * 1.35 + SUNC * S * max(0., dot(n, SUN)) + glint(vP, n)); float fr = .04 + .5 * pow(1. - abs(dot(V, n)), 4.); c += (mirror(vP, V, n, rough) * 1.4 + vec3(.62, .60, .52) * L * .55) * fr * (1. - rough) + SUNC * S * pow(max(0., dot(reflect(V, n), SUN)), 60.) * .5 * (1. - rough); c = sunk(c, vP.y, V, L, vP.xz, S * .5); c += col * torch(vP, n); }
  gl_FragColor = vec4(grain(finish(c, vD, vP, L), gl_FragCoord.xy), 1.);
  #include <colorspace_fragment>
}`,Qu="varying vec3 vC; varying vec2 vUv; uniform sampler2D tT;"+Qr+`void main() { vec3 n = normalize(vN), V = normalize(vP - cameraPosition); float L = soft(lightAt(vP.xz).x), f = abs(dot(V, n)), a; vec3 c;
  if (vK < .5) { float w = texture2D(tW, vL.xz * .35 + vL.y * .4 + uTime * .004).g; a = smoothstep(.12, .75, f + (w - .5) * .5) * .85; c = mix(vC, vec3(1.), smoothstep(-.5, .7, n.y) * .8 + .1) * (.55 + .6 * L); }
  else if (vK < 1.5) { a = .34 * smoothstep(0., .25, vUv.y) * smoothstep(1., .75, vUv.y) * (.7 + .3 * texture2D(tW, vP.xy * .1).g) * smoothstep(-.1, .8, vP.y); c = vC * 1.25; }
  else if (vK > 2.5) { // light that hangs in the damp air in front of the windows
    vec2 p = vUv; float dx, dy; if (vC.x > .5) { float k = (p.x - 2.7) / 3.3333; dx = abs(p.x - 2.7 - 3.3333 * clamp(floor(k + .5), 0., 3.)) - 1.1; dy = max(p.y - 3.5 + max(0., 1. - sqrt(max(0., 1. - min(1., pow(max(0., dx + 1.1) / 1.1, 2.))))), .30 - p.y); } else { float k = (p.x - 1.7) / 1.2; dx = abs(p.x - 1.7 - 1.2 * clamp(floor(k + .5), 0., 10.)) - .2; dy = max(p.y - 3.42, .32 - p.y); }
    float g = length(max(vec2(dx, dy), 0.)); a = (exp(-g * 5.0) * .46 + exp(-g * 1.7) * .26) * smoothstep(1.46, 1.9, p.x) * smoothstep(13.94, 13.5, p.x) * smoothstep(3.61, 3.45, p.y) * smoothstep(.03, .20, p.y) * smoothstep(.05, .45, f) * smoothstep(.2, 1.6, vD); c = vec3(1.55, 1.68, 1.60); a *= mix(.2, 1., gOut); }
  else { a = texture2D(tT, vUv).r * .78; c = vC * L * 1.1; }
  if (a < .01) discard; gl_FragColor = vec4(finish(c, vD, vP, L), a);
  #include <colorspace_fragment>
}`,Is=class{constructor(t,e,n){this.w=t,this.scene=e,this.on=new Map,this.at="",this.cell=new Map,this.doors=[],this.slides=[],this.crew=new We("pools"),this.todo=[];let i=document.createElement("canvas");i.width=1024,i.height=512;let s=i.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,1024,512),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.font='italic 62px Georgia, "Times New Roman", serif',Ju.forEach((c,o)=>{s.fillText(c,512,32+o*64)});let r=new ri(i);r.anisotropy=4;let a={uHole:ba,tW:{value:Ma()},tT:{value:r}};this.mt=t.pm.arch,this.md=re({vs:Sa,fs:ju,u:a,m:{side:$t}}),this.ms=re({vs:Sa,fs:Qu,u:a,m:{transparent:!0,depthWrite:!1,side:$t}})}update(){let t=this.w.center,e=t&&this.w.pool?this.w.seed+":"+Math.floor(t[0]/2)+","+Math.floor(t[1]/2):"";if(e===this.at){this.left&&(this.next(),this.sum());return}this.at=e;let n=new Map;if(e){let s=Math.floor(t[0]/2),r=Math.floor(t[1]/2);for(let a=r-1;a<=r+1;a++)for(let c=s-1;c<=s+1;c++)xa(a)&&n.set(this.w.seed+":"+c+":"+a,[c,a])}for(let[s,r]of this.on)n.has(s)||(r.group.traverse(a=>a.geometry&&a.geometry.dispose()),r.group.removeFromParent(),this.on.delete(s));let i=this.crew;i.keep(n),this.todo=[...n].filter(([s])=>!this.on.has(s)&&!i.has(s)),!this.w.fast&&i.send(this.w.seed,this.todo)?this.todo=[]:this.all(),this.sum()}next(){let t=this.crew;t.got.length?this.hang(t.got.shift()):this.todo.length&&this.make(this.todo.shift())}get left(){return this.todo.length+this.crew.left}all(){let t=this.crew;if(this.left){for(;t.got.length;)this.hang(t.got.shift());for(let e of t.take())this.make(e);for(;this.todo.length;)this.make(this.todo.shift());this.sum()}}make([t,[e,n]]){this.on.set(t,this.build(wi(this.w.seed,e,n)))}hang([t,[e,n],i]){if(this.on.has(t))return;if(!i||i.none){this.make([t,[e,n]]);return}let s=new Be;s.position.fromArray(i.at);for(let r of i.mesh)s.add(kn(r,this));this.scene.add(s),this.on.set(t,{P:wi(this.w.seed,e,n),group:s,floats:i.floats,boxes:i.boxes,slides:i.slides,door:i.door})}sum(){let t=this.w.center;if(this.sumN===this.at+this.on.size)return;this.sumN=this.at+this.on.size;let e=[...this.on.values()].flatMap(i=>i.P.spiral.map(s=>[i.P.bx*Z+s.x,i.P.bz*Z+s.z])).sort((i,s)=>Math.hypot(i[0]-t[0]*24,i[1]-t[1]*24)-Math.hypot(s[0]-t[0]*24,s[1]-t[1]*24));this.holes=e;for(let i=0;i<2;i++)this.w.U.uHole.value[i].set(...e[i]?[e[i][0],e[i][1],Ct.hole,0]:[0,0,0,0]);let n=this.in9||(this.in9=new Set);[...n].some(i=>![...this.on.values()].includes(i))&&(n.clear(),this.cell.clear()),this.doors=[],this.slides=[];for(let i of this.on.values())if(i.door&&this.doors.push(i.door),this.slides.push(...i.slides),!n.has(i)){n.add(i);for(let s of i.boxes){let r=Math.hypot(s.w,s.d)+.45;for(let a=Math.floor((s.z-r)/3);a<=Math.floor((s.z+r)/3);a++)for(let c=Math.floor((s.x-r)/3);c<=Math.floor((s.x+r)/3);c++){let o=c+","+a;this.cell.has(o)||this.cell.set(o,[]),this.cell.get(o).push(s)}}}}putDoor(t,e,n,i){if(!this.dm){let l=ya();this.dm=[l.frame,l.leaf].map(h=>{let d=new ke(h,this.md,48);return d.instanceColor=new ue(new Float32Array(144),3),d.frustumCulled=!1,d.count=0,this.scene.add(d),d}),this.dn=0}let s=this.dn;if(s>=48)return;let r=this.w.center,a=r[0]*ui,c=r[1]*ui;this.dm.forEach(l=>l.position.set(a,0,c)),qn.copy(t),qn.elements[12]-=a,qn.elements[14]-=c,this.dm[0].setMatrixAt(s,qn),this.dm[0].setColorAt(s,n===9?no.setRGB(.6,.5,.22):no.setRGB(.76,.745,.68)),qn.multiply(eo.makeTranslation(-te/2+Ti[0],0,Ti[1])).multiply(eo.makeRotationY(e)).multiply(eo.makeTranslation(-Ti[0],0,-Ti[1])),this.dm[1].setMatrixAt(s,qn);let o=n===9?[.7,.55,.14]:$u[n%6];this.dm[1].setColorAt(s,no.setRGB(...o).multiplyScalar(1+.28*(i||0))),this.dn++}endDoors(){if(this.w.pool)for(let t of this.on.values())t.door&&this.putDoor(t.door.m||(t.door.m=new dt().makeRotationY(t.door.r*Math.PI/2).setPosition(t.door.x,0,t.door.z)),-1.75,9,0);if(this.dm){for(let t of this.dm)t.count=this.dn,t.visible=this.dn>0,this.dn&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0);this.dn=0}}hole(t,e){return(this.holes||[]).some(n=>Math.hypot(n[0]-t,n[1]-e)<Ct.hole)}boxes(t,e){return this.cell.size?this.cell.get(Math.floor(t/3)+","+Math.floor(e/3))||[]:[]}build(t){let e=[],n=t.bx*Z,i=t.bz*Z,s=new Ai,r=new Ai,a=new Ai,c=[],o=[],l=Ot(this.w.seed,t.bx,t.bz,3750),h=(v,y,b,S,w,T,E)=>c.push({x:n+(v+b)/2,z:i+(y+S)/2,w:Math.abs(b-v)/2,d:Math.abs(S-y)/2,c:1,s:0,y:w,h:T,low:E}),d=v=>Ku[(v%5+5)%5],u=v=>[...v,.02+l()*.97],g=this.shape||(this.shape=(v,y)=>{let b=T=>T.map(E=>new lt(E[0],E[1])),S=b(v),w=y.map(b);return we.isClockWise(S)&&(S.reverse(),v=[...v].reverse()),y=y.map((T,E)=>we.isClockWise(w[E])?T:(w[E].reverse(),[...T].reverse())),[[...v,...y.flat()],we.triangulateShape(S,w)]}),m=(v,y,b,S)=>{if(v.length<3)return;let[w,T]=g(v,y),E=s.k.length;for(let C of w)s.v([C[0],b,C[1]],[0,1,0],S,ht,[C[0],C[1]]);for(let C of T)s.i.push(E+C[0],E+C[2],E+C[1])},p=(v,y,b,S,w,T)=>{for(let E=0;E+1<v.length;E++){let C=v[E],A=v[E+1],I=y[E],N=y[E+1],O=s.k.length,R=T[E],P=T[E+1];s.v([C[0],b,C[1]],[I[0],0,I[1]],w,ht,[R,b]),s.v([A[0],b,A[1]],[N[0],0,N[1]],w,ht,[P,b]),s.v([A[0],S,A[1]],[N[0],0,N[1]],w,ht,[P,S]),s.v([C[0],S,C[1]],[I[0],0,I[1]],w,ht,[R,S]),s.i.push(O,O+1,O+2,O,O+2,O+3)}},x=(v,y)=>{let b=[];for(let S=0;S<v.length;S++){let w=v[S],T=v[(S+1)%v.length],E=y(w),C=y(T);if(E>=0&&b.push(w),E>=0!=C>=0){let A=E/(E-C);b.push([w[0]+(T[0]-w[0])*A,w[1]+(T[1]-w[1])*A])}}return b},_=v=>{let y=v.poly,b=y.length,S=A=>-A*Ze,w=y.map((A,I)=>{let N=y[(I+b-1)%b],O=y[(I+1)%b],R=O[1]-N[1],P=-(O[0]-N[0]),F=Math.hypot(R,P)||1;return[-R/F,-P/F]}),T=[0];for(let A=0;A<b;A++)T.push(T[A]+Math.hypot(y[(A+1)%b][0]-y[A][0],y[(A+1)%b][1]-y[A][1]));let E=Math.max(1,Math.round(T[b]/.2))*.2/T[b],C=T.map(A=>A*E);for(let A=0;A<v.d.length;A++){let I=A?v.cut[A-1]:-1,N=A<v.cut.length?v.cut[A]:1e6,O=v.next&&A===v.d.length-1?[v.next.poly]:[],R=y;if(A&&(R=x(R,P=>v.v(P[0],P[1])-I)),A<v.cut.length&&(R=x(R,P=>N-v.v(P[0],P[1]))),m(R,O,S(v.d[A]),9),A<v.cut.length){let P=[];for(let U=0;U<b;U++){let B=y[U],k=y[(U+1)%b],V=v.v(B[0],B[1])-N,Y=v.v(k[0],k[1])-N;if(V>=0!=Y>=0){let G=V/(V-Y);P.push([B[0]+(k[0]-B[0])*G,B[1]+(k[1]-B[1])*G])}}let F=v.sd%2?1:0;P.sort((U,B)=>U[F]-B[F]);let z=[[0,1],[-1,0],[0,-1],[1,0]][v.sd];for(let U=0;U+1<P.length;U+=2)p([P[U],P[U+1]],[z,z],S(v.d[A+1]),S(v.d[A]),10,[P[U][F],P[U+1][F]])}}for(let A=0;A<b;A++){let I=y[A],N=y[(A+1)%b],O=v.v(I[0],I[1]),R=v.v(N[0],N[1]),P=[0,1];for(let F of v.cut)(O-F)*(R-F)<0&&P.push((F-O)/(R-O));P.sort((F,z)=>F-z);for(let F=0;F+1<P.length;F++){let z=P[F],U=P[F+1],B=[I[0]+(N[0]-I[0])*z,I[1]+(N[1]-I[1])*z],k=[I[0]+(N[0]-I[0])*U,I[1]+(N[1]-I[1])*U],V=v.at(v.v((B[0]+k[0])/2,(B[1]+k[1])/2));V>v.base&&p([B,k],[w[A],w[(A+1)%b]],S(V),S(v.base),10,[C[A]+(C[A+1]-C[A])*z,C[A]+(C[A+1]-C[A])*U])}}if(!v.base){let A=[[-.012,-.03,-1,.2],[-.014,.004,-.75,.66],[.012,.02,0,1],[.19,.02,0,1],[.2,0,1,.1]],I=s.k.length,N=A.length;for(let O=0;O<=b;O++){let R=y[O%b],P=w[O%b];for(let F=0;F<N;F++){let[z,U,B,k]=A[F];s.v([R[0]-P[0]*z,U,R[1]-P[1]*z],[-P[0]*B,k,-P[1]*B],11,ht,[C[O],F<2?0:F===2?.006:.194])}}for(let O=0;O<b;O++)for(let R=0;R+1<N;R++){let P=I+O*N+R;s.i.push(P,P+1,P+N+1,P,P+N+1,P+N)}}};for(let v of t.wins){let y=v.side,b=v.w*L/2,S=(v.line+(y?wt:0))*L+(y?.004:-.004),w=v.u*L,T=v.s?[0,0,y?1:-1]:[y?1:-1,0,0],E=18,C=v.arch?b:.001,A=v.y1-C,I=(R,P,F=0)=>v.s?[w+R,P,S+T[2]*F]:[S+T[0]*F,P,w+R],N=r.k.length,O=[[-b,v.y0],[b,v.y0]];if(v.arch)for(let R=0;R<=E;R++){let P=R/E*Math.PI;O.push([Math.cos(P)*b,A+Math.sin(P)*C])}else O.push([b,v.y1],[-b,v.y1]);for(let R of O)r.v(I(R[0],R[1]),T,6,[b,A,C,0],[R[0],R[1]-v.y0]);for(let R=1;R+1<O.length;R++)r.i.push(N,N+R,N+R+1)}for(let v of t.gates)if(v.out){let y=t.wins.filter(A=>A.s===v.s&&A.line===v.line&&A.u>v.a0-2&&A.u<v.a0+Qt),b=y[0],S=b.side,w=(v.line+(S?wt:0))*L,T=v.a0*L+1.46,E=(v.a0+Qt-wt)*L-1.46,C=Ce-.44;for(let A of[.035]){let I=w+(S?A:-A),N=v.s?[[T,.03,I],[E,.03,I],[E,C,I],[T,C,I]]:[[I,.03,T],[I,.03,E],[I,C,E],[I,C,T]];a.quad(...N,3,[b.arch,A,0],[[1.46,.03],[E-T+1.46,.03],[E-T+1.46,C],[1.46,C]])}}for(let v of t.cells){if(v.kind==="out")continue;let y=v.x0*L,b=v.z0*L,S=v.x1*L,w=v.z1*L,T=wt*L,E=-v.base*Ze,C=[[y,b],[S,b],[S,w],[y,w]];m([[y-T,b-T],[y,b-T],[y,w],[y-T,w]],[],0,8),m([[y,b-T],[S,b-T],[S,b],[y,b]],[],0,8),v.pools.forEach((A,I)=>{A.next=v.nest?v.pools[I+1]:null}),m(C,v.nest?[v.pools[0].poly]:v.pools.map(A=>A.poly),E,v.base?9:8);for(let A of v.areas){let I=[],N=[];[[A.x1,A.z0,1,-1,-Math.PI/2],[A.x1,A.z1,1,1,0],[A.x0,A.z1,-1,1,Math.PI/2],[A.x0,A.z0,-1,-1,Math.PI]].forEach(([z,U,B,k,V],Y)=>{let G=A.cs[Y];if(!G){let tt=[Math.cos(V),Math.sin(V)],j=[Math.cos(V+Math.PI/2),Math.sin(V+Math.PI/2)];I.push([z,U],[z,U]),N.push([-tt[0],-tt[1]],[-j[0],-j[1]]);return}let q=z-B*G,X=U-k*G,K=10;for(let tt=0;tt<=K;tt++){let j=V+tt/K*Math.PI/2,Et=Math.cos(j),rt=Math.sin(j);I.push([q+Et*G,X+rt*G]),N.push([-Et,-rt])}let $=I.length-K-1,J=I.slice($),et=J.map((tt,j)=>j/K*Math.round(G*Math.PI/2/.2)*.2);p(J,N.slice($),E,Ce,0,et)}),I.push(I[0]),N.push(N[0]);let O=[0];for(let z=1;z<I.length;z++)O.push(O[z-1]+Math.hypot(I[z][0]-I[z-1][0],I[z][1]-I[z-1][1]));v.base&&p(I,N,E,0,10,O);let R=5,P=.42,F=s.k.length;for(let z=0;z<I.length;z++)for(let U=0;U<=R;U++){let B=U/R*Math.PI/2,k=P*(1-Math.cos(B)),V=Ce-P+P*Math.sin(B);s.v([I[z][0]+N[z][0]*(k+.002),V,I[z][1]+N[z][1]*(k+.002)],[N[z][0]*Math.cos(B),-Math.sin(B),N[z][1]*Math.cos(B)],12,ht,[O[z],Ce-P+U/R*.6])}for(let z=0;z+1<I.length;z++)for(let U=0;U<R;U++){let B=F+z*(R+1)+U;s.i.push(B,B+R+1,B+R+2,B,B+R+2,B+1)}}v.pools.forEach(_)}for(let[v,y]of t.cols){let S=s.k.length,w=-Math.max(t.low(v,y),...[0,1,2,3,4,5,6,7].map(C=>t.low(v+Math.cos(C*.785)*Si,y+Math.sin(C*.785)*Si)))*Ze,T=[w,dn,.25,1.5,2.8,Ce];for(let C=0;C<=28;C++){let A=C/28*6.28318,I=Math.cos(A),N=Math.sin(A);for(let O of T)s.v([v+I*Si,O,y+N*Si],[I,0,N],0,ht,[-C/28*2.8,O])}let E=T.length;for(let C=0;C<28;C++)for(let A=0;A+1<E;A++){let I=S+C*E+A;s.i.push(I,I+1,I+E+1,I,I+E+1,I+E)}}for(let v of t.spiral){let y=Ct,b=40,S=(R,P,F,z,U=0)=>{let B=Math.round(R*6.2832/.2)*.2,k=[],V=[],Y=[];for(let G=0;G<=b;G++){let q=G/b*6.28318,X=Math.cos(q),K=Math.sin(q);k.push([v.x+X*R,v.z+K*R]),V.push(z?[-X,-K]:[X,K]),Y.push(G/b*B)}p(k,V,P,F,U,Y)};S(v.r,-1,y.top,!1),S(y.hole,Ce+.24,y.top,!0);let w=(R,P,F)=>[v.x+Math.cos(P)*R,F,v.z+Math.sin(P)*R],T=(R,P)=>[Math.cos(R)*P,0,Math.sin(R)*P];{let P=s.k.length,F=56,z=Math.round(y.hole*6.2832/.2)*.2;for(let U=0;U<=F;U++)for(let B=0;B<=5;B++){let k=U/F*6.28318,V=B/5*Math.PI/2;s.v(w(y.hole+.24*(1-Math.sin(V)),k,Ce+.24*(1-Math.cos(V))),[-Math.cos(k)*Math.sin(V),-Math.cos(V),-Math.sin(k)*Math.sin(V)],13,ht,[U/F*z,B/5*.38])}for(let U=0;U<F;U++)for(let B=0;B<5;B++){let k=P+U*6+B;s.i.push(k,k+1,k+5+2,k,k+5+2,k+5+1)}}let E=v.r-.03,C=y.r,A=R=>y.y0+(R-v.a0)/y.turn*y.rise-y.slab,I=v.a0+(y.n-1)*y.turn,N=R=>R===y.n-1?y.hole+.02:C;for(let R=0;R<y.n;R++){let P=y.y0+R*y.rise,F=R===y.n-1,z=v.a0+R*y.turn,U=z+(F?y.land:y.turn),B=F?18:5,k=N(R),V=.022/2.2;for(let K=0;K<B;K++){let $=z+(U-z)*K/B,J=z+(U-z)*(K+1)/B,et=[w(E,$,P),w(E,J,P),w(k,J,P),w(k,$,P)];s.quad(...et,13,ht,et.map(Mt=>[Mt[0],Mt[2]]));let tt=F?P-y.slab:A($),j=F?P-y.slab:A(J),Et=[w(k,$,tt),w(k,J,j),w(E,J,j),w(E,$,tt)];s.quad(...Et,13,ht,Et.map(Mt=>[Mt[0],Mt[2]]));let rt=s.k.length;for(let[Mt,_t]of[[$,tt],[J,j],[J,P-.012],[$,P-.012]])s.v(w(k,Mt,_t),T(Mt,1),13,ht,[k*Mt,_t]);s.i.push(rt,rt+2,rt+1,rt,rt+3,rt+2);let pt=s.k.length;for(let[Mt,_t,zt,Yt]of[[$,P-.012,k,1],[J,P-.012,k,1],[J,P,k-.012,0],[$,P,k-.012,0]])s.v(w(zt,Mt,_t),Yt?T(Mt,1):[0,1,0],13,ht,[k*Mt,_t]);s.i.push(pt,pt+2,pt+1,pt,pt+3,pt+2)}let Y=R?P-y.rise:A(z),G=[[0,Y,-1,0],[0,P-.06,-1,0],[-V,P-.045,-1,.1],[-V*1.3,P-.022,-1,.4],[-V*.8,P-.005,-.5,1],[0,P,0,1]],q=s.k.length;for(let[K,$,J,et]of G)for(let tt of[E,N(R)]){let j=Math.hypot(J,et)||1;s.v(w(tt,z+K*2.2/tt,$),[-Math.sin(z)*J/j,et/j,Math.cos(z)*J/j],13,ht,[tt,$])}for(let K=0;K+1<G.length;K++)s.i.push(q+K*2,q+K*2+1,q+K*2+3,q+K*2,q+K*2+3,q+K*2+2);let X=F?6:1;for(let K=0;K<X;K++){let $=z+(U-z)*(K+.5)/X,J=(E+k)/2,et=(U-z)/X*J*.56;c.push({x:n+v.x+Math.cos($)*J,z:i+v.z+Math.sin($)*J,w:(k-E)/2,d:et,c:Math.cos($),s:-Math.sin($),y:P-y.slab,h:P,low:1})}}{let R=I+y.land,P=y.y0+(y.n-1)*y.rise,F=[w(E,R,P-y.slab),w(N(y.n-1),R,P-y.slab),w(N(y.n-1),R,P),w(E,R,P)];s.quad(...F,13,ht,[[0,0],[2,0],[2,.3],[0,.3]])}for(let R=0;R<24;R++){let P=(R+.5)/24*6.28318;for(let[F,z]of[[y.hole+.16,.15],[v.r-.3,.3]])c.push({x:n+v.x+Math.cos(P)*F,z:i+v.z+Math.sin(P)*F,w:z,d:F*.138,c:Math.cos(P),s:-Math.sin(P),y:Ce-.02,h:12,low:0})}let O=r.k.length;r.v([v.x,y.top,v.z],[0,-1,0],6,[9,9,.5,0],[0,1]);for(let R=0;R<=b;R++){let P=R/b*6.28318;r.v([v.x+Math.cos(P)*y.hole,y.top,v.z+Math.sin(P)*y.hole],[0,-1,0],6,[9,9,.5,0],[0,1])}for(let R=0;R<b;R++)r.i.push(O,O+1+R,O+2+R)}for(let[v,y]of t.gates.entries())if(!((y.cell.h>>>11)%5<1&&!y.inner))for(let[S,w]of y.open){let T=S*L,E=w*L,C=E-T,A=C/2,I=Math.min(A,1.25),N=to-I,O=y.line*L,R=(y.line+wt)*L,P=11,F=(B,k,V)=>y.s?[B,k,V]:[V,k,B],z=B=>N+I*Math.sin(B),U=B=>(T+E)/2-A*Math.cos(B);for(let B of[0,1])for(let k=0;k<P;k++){let V=k/P*Math.PI/2,Y=(k+1)/P*Math.PI/2,G=pt=>B?Math.PI-pt:pt,q=[U(G(V)),z(V)],X=[U(G(Y)),z(Y)],K=B?E:T;for(let[pt,Mt]of[[O,-1],[R,1]]){let _t=[F(q[0],q[1],pt),F(X[0],X[1],pt),F(X[0],to,pt),F(q[0],to,pt)],zt=Mt>0==(B===0)==!!y.s;{let Yt=zt?_t:[_t[1],_t[0],_t[3],_t[2]];s.quad(...Yt,0,ht,Yt.map(Ls=>[y.s?Ls[0]:Ls[2],Ls[1]]))}}let $=F(q[0],q[1],O),J=F(X[0],X[1],O),et=F(X[0],X[1],R),tt=F(q[0],q[1],R),j=A*V,Et=A*Y,rt=[[j,0],[Et,0],[Et,wt*L],[j,wt*L]];B===0==!!y.s?s.quad($,J,et,tt,2,ht,rt):s.quad(tt,et,J,$,2,ht,[rt[3],rt[2],rt[1],rt[0]])}}if(t.exit){let{x:v,z:y,r:b}=t.exit,S=[1,0,-1,0][b],w=[0,1,0,-1][b],T=(R,P)=>[v+R*S+P*w,y-R*w+P*S],E=(R,P)=>{let F=T(R,-.044);return[F[0],P,F[1]]};r.quad(E(-.45,.006),E(.45,.006),E(.45,2.036),E(-.45,2.036),3,[w,0,S],[[0,0],[1,0],[1,1],[0,1]]);for(let R of[-1,1])h(...T(R*.45,-.13),...T(R*.56,.04),0,2.14,0);let C=b*Math.PI/2-1.75,[A,I]=T(-.45,0),N=Math.cos(C),O=Math.sin(C);c.push({x:n+A+.45*N,z:i+I-.45*O,w:.45,d:.025,c:N,s:O,y:0,h:2.03,low:0})}for(let v of t.spiral){let[y,b,S]=v.door,w=[1,0,-1,0][S],T=[0,1,0,-1][S],E=Ct.y0+(Ct.n-1)*Ct.rise,C=(A,I)=>[y+A*w-.09*T,E+I,b-A*T-.09*w];r.quad(C(-.46,0),C(.46,0),C(.46,2.05),C(-.46,2.05),6,[9,9,.5],[[0,1],[0,1],[0,1],[0,1]])}for(let v of t.stairs){let y=v.n*v.rise,b=v.z+v.n*v.run;for(let S=0;S<v.n;S++){let w=(S+1)*v.rise;s.tbox(v.x,0,v.z+S*v.run,v.x+v.w,w,v.z+(S+1)*v.run),h(v.x,v.z+S*v.run,v.x+v.w,v.z+(S+1)*v.run,0,w,1)}s.tbox(v.x,0,b,v.x+v.w,y,b+v.top),h(v.x,b,v.x+v.w,b+v.top,0,y,1)}for(let v of t.cells){let y=v.h,b=v.x0*L,S=v.z0*L,w=v.x1*L,T=v.z1*L,E=(b+w)/2,C=(S+T)/2,A=v.pools[0],I=d(y),N=d(y+2);if(v.kind==="out"||v.kind==="exit")continue;let O=t.spiral.filter(z=>z.c===v).map(z=>[z.x,z.z,Ct.r+.15]);v.slide&&this.slide(t,v,s,r,o,h,I,n,i).forEach(z=>O.push([z[0],z[1],.75]));let R=(z,U)=>!O.some(B=>Math.hypot(B[0]-z,B[1]-U)<B[2]+.55)&&[[0,0],...[0,1,2,3,4,5,6,7].map(B=>[Math.cos(B*.785)*.72,Math.sin(B*.785)*.72])].every(([B,k])=>t.low(z+B,U+k)>=15)&&!t.cols.some(B=>Math.hypot(B[0]-z,B[1]-U)<1.1),P=()=>{for(let z=0;z<14;z++){let U=b+l()*(w-b),B=S+l()*(T-S);if(R(U,B))return[U,B]}return null};if(A&&!v.nest&&y%4){let z=(v.sd+(v.slide?(y>>>7)%2?1:3:2+(y>>>7)%2))%4,U=A.poly,B=U.length,k=[-Math.PI/2,0,Math.PI/2,Math.PI][z],V=0,Y=9;U.forEach((j,Et)=>{let rt=Math.atan2(j[1]-C,j[0]-E),pt=Math.abs(Math.atan2(Math.sin(rt-k),Math.cos(rt-k)));pt<Y&&(Y=pt,V=Et)});let G=U[(V+B-1)%B],q=U[(V+1)%B],X=U[V],K=Math.hypot(q[0]-G[0],q[1]-G[1]),$=[(q[0]-G[0])/K,(q[1]-G[1])/K],J=[-$[1],$[0]];t.low(X[0]+J[0]*.4,X[1]+J[1]*.4)<A.deep&&(J=[-J[0],-J[1]]);let et=-A.base*Ze,tt=-A.deep*Ze;if(t.low(X[0]+J[0]*.5,X[1]+J[1]*.5)===A.deep&&t.low(X[0]-J[0]*.5,X[1]-J[1]*.5)===A.base&&!t.cols.some(j=>Math.hypot(j[0]-X[0],j[1]-X[1])<1.1)){O.push([X[0]+J[0]*.1,X[1]+J[1]*.1,.45]);let j=[.62,.62,.6];for(let Et of[-.25,.25]){let rt=(zt,Yt)=>[X[0]+$[0]*Et+J[0]*zt,Yt,X[1]+$[1]*Et+J[1]*zt],pt=[rt(-.46,et),rt(-.46,et+.5)];for(let zt=0;zt<=12;zt++){let Yt=zt/12*Math.PI*.5;pt.push(rt(-.46+.2*(1-Math.cos(Yt)),et+.5+.2*Math.sin(Yt)))}pt.push(rt(-.12,et+.7));for(let zt=0;zt<=12;zt++){let Yt=zt/12*Math.PI*.46;pt.push(rt(-.12+.26*Math.sin(Yt),et+.7-.26*(1-Math.cos(Yt))))}pt.push(rt(.16,et+.1),rt(.16,Math.max(tt+.25,et-1.05))),r.side=new D($[0],0,$[1]),r.tube(pt,.0215,5,j,10),r.side=null;let Mt=rt(-.46,et+.012);r.ball(Mt[0],Mt[1],Mt[2],.046,5,j,{sy:.5,n:12,m:6});let _t=[rt(-.46,0),rt(.16,0)];h(Math.min(_t[0][0],_t[1][0])-.02,Math.min(_t[0][2],_t[1][2])-.02,Math.max(_t[0][0],_t[1][0])+.02,Math.max(_t[0][2],_t[1][2])+.02,et,et+.7,0)}for(let Et=et-.3;Et>Math.max(tt+.2,et-1.06);Et-=.28)r.side=null,r.tube([-.25,-.1,.1,.25].map(rt=>[X[0]+$[0]*rt+J[0]*.16,Et,X[1]+$[1]*rt+J[1]*.16]),.024,5,j,8)}}let F=A?[0,0,1,1,2,3][l.int(0,5)]:0;for(let z=0;z<F;z++){let U=P();if(!U)continue;O.push([...U,.55]),e.push([n+U[0],i+U[1],.5]);let B=l();if(B<.5){let k=u(d(l.int(0,4)));r.ring(U[0],dn+.05,U[1],.38+l()*.1,.12,0,k,[...ht,k[3]])}else if(B<.8){let k=u(ht),V=.19+l()*.07,Y=l.int(0,4);r.ball(U[0],dn+V*.72,U[1],V,0,k,{stripes:[d(Y),ht,d(Y+1),ht,d(Y+3),ht],n:18,m:12})}else{let k=dn+.015,V=u([.9,.66,.1]),Y=l()*6.28,G=[Math.cos(Y),Math.sin(Y)],q=.42;r.ball(U[0],k+.05*q*2,U[1],.15*q*1.6,0,V,{sy:.72}),r.ball(U[0]+G[0]*.11*q*1.6,k+.24*q*1.5,U[1]+G[1]*.11*q*1.6,.088*q*1.6,0,V),r.ball(U[0]+G[0]*.2*q*1.6,k+.225*q*1.5,U[1]+G[1]*.2*q*1.6,.034*q*1.6,0,[.85,.3,.06,V[3]],{sy:.5,n:8,m:6})}}if(v.kind==="play"&&y%3===1){let z=b+4.2,U=C,B=2.6;r.grid(28,5,(k,V)=>{let Y=k*6.2832,G=1-V,q=B*G*(1+.1*Math.sin(Y*3+1)+.06*Math.sin(Y*5));return[[z+Math.cos(Y)*q,.012+.16*(1-G*G),U-Math.sin(Y)*q],[Math.cos(Y)*.12,1,-Math.sin(Y)*.12]]},1,[.12,.22,.055]);for(let k=0;k<24;k++){let V=l()*6.28,Y=Math.sqrt(y%2?.36+l()*.64:l())*.88,G=z+Math.cos(V)*Y*B,q=U-Math.sin(V)*Y*B,X=.012+.16*(1-Y*Y),K=.12+l()*.1,$=l()<.7?[1,1,.98]:d(1+l.int(0,2));r.box(G-.003,X,q-.003,G+.003,X+K,q+.003,4,[.14,.25,.08]);for(let J=0;J<6;J++){let et=J/6*6.28+V,tt=.034,j=[Math.cos(et),Math.sin(et)];r.quad([G,X+K,q],[G+j[0]*tt-j[1]*.012,X+K+.008,q+j[1]*tt+j[0]*.012],[G+j[0]*tt*1.25,X+K+.01,q+j[1]*tt*1.25],[G+j[0]*tt+j[1]*.012,X+K+.008,q+j[1]*tt-j[0]*.012],4,$)}r.ball(G,X+K+.008,q,.011,0,[1,.8,.2],{n:6,m:4})}}}for(let[v,y]of t.gates.entries()){let b=y.cell;if((b.h>>>15)%7!==v%2||y.out||y.inner||b.kind==="out")continue;let S=[y.a0,...y.open.flat(),y.a0+Qt-wt],w=null;for(let F=0;F<S.length;F+=2)(!w||S[F+1]-S[F]>w[1]-w[0])&&(w=[S[F],S[F+1]]);if(w[0]===y.a0&&(w[0]+=8),w[1]===y.a0+Qt-wt&&(w[1]-=8),w[1]-w[0]<12)continue;let T=(w[0]+w[1])/2*L,E=Math.min(4.6,(w[1]-w[0])*L*.96),C=E/16,A=1.72,I=(y.line+wt)*L+.006,N=(b.h>>>5)%8,O=1-N/8,R=1-(N+1)/8,P=y.s?[[T-E/2,A-C/2,I],[T+E/2,A-C/2,I],[T+E/2,A+C/2,I],[T-E/2,A+C/2,I]]:[[I,A-C/2,T+E/2],[I,A-C/2,T-E/2],[I,A+C/2,T-E/2],[I,A+C/2,T+E/2]];a.quad(...P,2,[.26,.36,.44],[[0,R],[1,R],[1,O],[0,O]])}let M=new Be;M.position.set(n,0,i);for(let[v,y,b,S]of[[s,this.mt,0,1],[r,this.md,0,1],[a,this.ms,8,1]]){if(!v.i.length)continue;let w=new Pt(v.done(S),y);w.renderOrder=b,M.add(w)}return this.scene.add(M),{P:t,group:M,floats:e,boxes:c,slides:o,door:t.exit?{x:n+t.exit.x,z:i+t.exit.z,r:t.exit.r}:null}}slide(t,e,n,i,s,r,a,c,o){let l=e.pools[0],h=(e.sd+2)%4,d=l.x0,u=l.z0,g=l.x1,m=l.z1,p=(C,A)=>h===0?[d+C,u+A]:h===2?[g-C,m-A]:h===1?[g-A,u+C]:[d+A,m-C],x=h%2?m-u:g-d,_=x/2-1.9,M=(C,A,I,N,O,R=0,P=1)=>{let F=p(C,A),z=p(I,N),U=[Math.min(F[0],z[0]),Math.min(F[1],z[1]),Math.max(F[0],z[0]),Math.max(F[1],z[1])];n.tbox(U[0],0,U[1],U[2],O,U[3]),r(...U,0,O,P)};for(let C=0;C<8;C++)M(_+C*.32,-1.15,_+(C+1)*.32,-.05,(C+1)*.25);let v=_+8*.32,y=v+1.15;M(v,-1.15,y,-.05,2);let b=(v+y)/2,S=[[v,-1.15,y,-1.1],[y-.05,-1.15,y,-.05]];for(let C of S){let A=p(C[0],C[1]),I=p(C[2],C[3]),N=[Math.min(A[0],I[0]),Math.min(A[1],I[1]),Math.max(A[0],I[0]),Math.max(A[1],I[1])];{let O=(N[0]+N[2])/2,R=(N[1]+N[3])/2,P=N[2]-N[0]>N[3]-N[1],F=P?[N[0],R]:[O,N[1]],z=P?[N[2],R]:[O,N[3]];for(let U of[2.45,2.9])i.tube([[...F],[...z]].map(B=>[B[0],U,B[1]]),.02,5,[.62,.62,.6],8);for(let U of[F,z])i.tube([[U[0],2,U[1]],[U[0],2.45,U[1]],[U[0],2.9,U[1]]],.02,5,[.62,.62,.6],8)}r(...N,2,2.9,0)}let w=[];for(let C=0;C<=26;C++){let A=C/26,I=-.1+A*5.2,N=2-1.95*(A<.06?0:Math.pow((A-.06)/.94,.92))+.16*Math.sin(A*9.4)*(1-A)*A*4*.5+(A>.85?(A-.85)*(A-.85)*6:0);w.push([b+0,N,I])}let T=.44;i.grid(12,26,(C,A)=>{let I=w[Math.round(A*26)],N=Math.PI*(1+C),O=Math.cos(N),R=Math.sin(N),P=p(I[0]+O*T,I[2]),F=p(I[0]-O,I[2]),z=p(I[0],I[2]);return[[P[0],I[1]+T*.82+R*T*.82,P[1]],[F[0]-z[0],-R,F[1]-z[1]]]},0,a);for(let C of[-1,1])i.grid(6,26,(A,I)=>{let N=w[Math.round(I*26)],O=A*6.283,R=p(N[0]+C*T+Math.cos(O)*.035,N[2]);return[[R[0],N[1]+T*.82+Math.sin(O)*.035,R[1]],[0,1,0]]},0,ht);for(let C of[8,15,21]){let A=w[C],I=p(A[0],A[2]),N=-e.pools[0].deep*Ze;i.tube([[I[0],N,I[1]],[I[0],(N+A[1])/2,I[1]],[I[0],A[1],I[1]]],.04,5,[.62,.62,.6],12),r(I[0]-.05,I[1]-.05,I[0]+.05,I[1]+.05,N,A[1]-.3,0)}let E=w.map(C=>{let A=p(C[0],C[2]);return[c+A[0],C[1],o+A[1]]});return s.push({path:E,r:T}),w.map(C=>p(C[0],C[2]))}};var io=(f,t)=>{let e=Object.create(f.prototype);e.scene={add(){}},e.w={seed:0};for(let n of t)e[n]={tag:n};return e},tf={hotel:[io(bs,["m"]),Bn],arcade:[io(Es,["m","h"]),Wn],pools:[io(Is,["mt","md","ms"]),wi]};function Ps(f,t,e=f.position){let n=f.geometry,i=[];for(let a in n.attributes){let c=n.attributes[a],o=c.isInterleavedBufferAttribute,l=o?c.data.array:c.array;i.push({k:a,a:l,s:c.itemSize,n:c.normalized,by:o?c.data.stride:0,o:o?c.offset:0}),t.add(l.buffer)}n.boundingSphere||n.computeBoundingSphere();let s=n.boundingSphere,r=n.index?n.index.array:null;return r&&t.add(r.buffer),{at:i,ix:r,b:[s.center.x,s.center.y,s.center.z,s.radius],m:f.material.tag,r:f.renderOrder,p:[e.x,e.y,e.z]}}self.onmessage=f=>{let{id:t,kind:e,seed:n,x:i,z:s}=f.data;try{let[r,a]=tf[e];r.w.seed=n;let c=a(n,i,s);if(c.none){self.postMessage({id:t,none:1});return}let o=r.build(c),l=new Set,h={id:t,boxes:o.boxes};e==="hotel"?(h.mesh=Ps(o.mesh,l),h.glow=o.glow,h.sub=o.sub.map(d=>{let u={...d,mesh:Ps(d.mesh,l)};return d.H&&(u.H=1),d.q&&(u.q=c.rooms.indexOf(d.q)),u})):e==="arcade"?(h.mesh=o.mesh.map(d=>Ps(d,l)),h.P=c):(h.mesh=o.group.children.map(d=>Ps(d,l)),h.at=o.group.position.toArray(),h.floats=o.floats,h.slides=o.slides,h.door=o.door),self.postMessage(h,[...l])}catch(r){self.postMessage({id:t,err:String(r&&r.stack||r).slice(0,400)})}};})();

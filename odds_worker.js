(function dartProgram(){function copyProperties(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
b[r]=a[r]}}function mixinPropertiesHard(a,b){var t=Object.keys(a)
for(var s=0;s<t.length;s++){var r=t[s]
if(!b.hasOwnProperty(r)){b[r]=a[r]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var t=function(){}
t.prototype={p:{}}
var s=new t()
if(!(Object.getPrototypeOf(s)&&Object.getPrototypeOf(s).p===t.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var r=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(r))return true}}catch(q){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var t=Object.create(b.prototype)
copyProperties(a.prototype,t)
a.prototype=t}}function inheritMany(a,b){for(var t=0;t<b.length;t++){inherit(b[t],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var t=a
a[b]=t
a[c]=function(){if(a[b]===t){var s=d()
if(a[b]!==t){A.lr(b)}a[b]=s}var r=a[b]
a[c]=function(){return r}
return r}}function makeConstList(a,b){if(b!=null)A.b(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var t=0;t<a.length;++t){convertToFastObject(a[t])}}var y=0
function instanceTearOffGetter(a,b){var t=null
return a?function(c){if(t===null)t=A.hV(b)
return new t(c,this)}:function(){if(t===null)t=A.hV(b)
return new t(this,null)}}function staticTearOffGetter(a){var t=null
return function(){if(t===null)t=A.hV(a).prototype
return t}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var t=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var s=staticTearOffGetter(t)
a[b]=s}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var t=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var s=instanceTearOffGetter(c,t)
a[b]=s}function setOrUpdateInterceptorsByTag(a){var t=v.interceptorsByTag
if(!t){v.interceptorsByTag=a
return}copyProperties(a,t)}function setOrUpdateLeafTags(a){var t=v.leafTags
if(!t){v.leafTags=a
return}copyProperties(a,t)}function updateTypes(a){var t=v.types
var s=t.length
t.push.apply(t,a)
return s}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var t=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},s=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:t(0,0,null,["$0"],0),_instance_1u:t(0,1,null,["$1"],0),_instance_2u:t(0,2,null,["$2"],0),_instance_0i:t(1,0,null,["$0"],0),_instance_1i:t(1,1,null,["$1"],0),_instance_2i:t(1,2,null,["$2"],0),_static_0:s(0,null,["$0"],0),_static_1:s(1,null,["$1"],0),_static_2:s(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
i0(a,b,c,d){return{i:a,p:b,e:c,x:d}},
hX(a){var t,s,r,q,p,o="_$dart_js",n=a[v.dispatchPropertyName]
if(n==null)if($.hZ==null){A.lh()
n=a[v.dispatchPropertyName]}if(n!=null){t=n.p
if(!1===t)return n.i
if(!0===t)return a
s=Object.getPrototypeOf(a)
if(t===s)return n.i
if(n.e===s)throw A.h(A.iC("Return interceptor for "+A.x(t(a,n))))}r=a.constructor
if(r==null)q=null
else{p=$.fV
if(p==null)p=$.fV=A.hh(o)
q=r[p]}if(q!=null)return q
q=A.lm(a)
if(q!=null)return q
if(typeof a=="function")return B.a1
t=Object.getPrototypeOf(a)
if(t==null)return B.N
if(t===Object.prototype)return B.N
if(typeof r=="function"){p=$.fV
if(p==null)p=$.fV=A.hh(o)
Object.defineProperty(r,p,{value:B.z,enumerable:false,writable:true,configurable:true})
return B.z}return B.z},
ie(a,b){if(a<0||a>4294967295)throw A.h(A.ao(a,0,4294967295,"length",null))
return J.jL(new Array(a),b)},
dv(a,b){if(a<0)throw A.h(A.dj("Length must be a non-negative integer: "+a))
return A.b(new Array(a),b.h("n<0>"))},
hA(a,b){if(a<0)throw A.h(A.dj("Length must be a non-negative integer: "+a))
return A.b(new Array(a),b.h("n<0>"))},
jL(a,b){var t=A.b(a,b.h("n<0>"))
t.$flags=1
return t},
jM(a,b){var t=u.e8
return J.jq(t.a(a),t.a(b))},
bl(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bR.prototype
return J.cK.prototype}if(typeof a=="string")return J.b_.prototype
if(a==null)return J.bS.prototype
if(typeof a=="boolean")return J.cJ.prototype
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aK.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.D)return a
return J.hX(a)},
ar(a){if(typeof a=="string")return J.b_.prototype
if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aK.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.D)return a
return J.hX(a)},
as(a){if(a==null)return a
if(Array.isArray(a))return J.n.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aK.prototype
if(typeof a=="symbol")return J.bV.prototype
if(typeof a=="bigint")return J.bT.prototype
return a}if(a instanceof A.D)return a
return J.hX(a)},
ld(a){if(typeof a=="number")return J.bv.prototype
if(typeof a=="string")return J.b_.prototype
if(a==null)return a
if(!(a instanceof A.D))return J.bB.prototype
return a},
aU(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.bl(a).Y(a,b)},
hu(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.ll(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.ar(a).i(a,b)},
jp(a,b,c){return J.as(a).l(a,b,c)},
bI(a,b){return J.as(a).ar(a,b)},
jq(a,b){return J.ld(a).G(a,b)},
hv(a,b){return J.as(a).a2(a,b)},
di(a,b){return J.as(a).D(a,b)},
jr(a,b,c){return J.as(a).bm(a,b,c)},
js(a,b){return J.as(a).aA(a,b)},
ac(a){return J.bl(a).gF(a)},
i4(a){return J.ar(a).gC(a)},
jt(a){return J.ar(a).gX(a)},
L(a){return J.as(a).gt(a)},
a5(a){return J.ar(a).gm(a)},
ju(a){return J.bl(a).gE(a)},
jv(a,b,c){return J.as(a).aR(a,b,c)},
jw(a,b,c,d,e){return J.as(a).P(a,b,c,d,e)},
hw(a,b){return J.as(a).R(a,b)},
jx(a){return J.as(a).a1(a)},
aI(a){return J.bl(a).p(a)},
cH:function cH(){},
cJ:function cJ(){},
bS:function bS(){},
bU:function bU(){},
aL:function aL(){},
cW:function cW(){},
bB:function bB(){},
aK:function aK(){},
bT:function bT(){},
bV:function bV(){},
n:function n(a){this.$ti=a},
cI:function cI(){},
dw:function dw(a){this.$ti=a},
aV:function aV(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bv:function bv(){},
bR:function bR(){},
cK:function cK(){},
b_:function b_(){}},A={hB:function hB(){},
cx(a,b,c){if(u.O.b(a))return new A.cg(a,b.h("@<0>").B(c).h("cg<1,2>"))
return new A.aW(a,b.h("@<0>").B(c).h("aW<1,2>"))},
jN(a){return new A.bX("Field '"+a+"' has been assigned during initialization.")},
jO(a){return new A.bX("Field '"+a+"' has not been initialized.")},
aP(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hL(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
j3(a,b,c){return a},
i_(a){var t,s
for(t=$.aa.length,s=0;s<t;++s)if(a===$.aa[s])return!0
return!1},
cb(a,b,c,d){A.Z(b,"start")
if(c!=null){A.Z(c,"end")
if(b>c)A.at(A.ao(b,0,c,"start",null))}return new A.bb(a,b,c,d.h("bb<0>"))},
jS(a,b,c,d){if(u.O.b(a))return new A.aZ(a,b,c.h("@<0>").B(d).h("aZ<1,2>"))
return new A.b2(a,b,c.h("@<0>").B(d).h("b2<1,2>"))},
iy(a,b,c){var t="takeCount"
A.ct(b,t,u.S)
A.Z(b,t)
if(u.O.b(a))return new A.bO(a,b,c.h("bO<0>"))
return new A.bc(a,b,c.h("bc<0>"))},
iu(a,b,c){var t="count"
if(u.O.b(a)){A.ct(b,t,u.S)
A.Z(b,t)
return new A.br(a,b,c.h("br<0>"))}A.ct(b,t,u.S)
A.Z(b,t)
return new A.aD(a,b,c.h("aD<0>"))},
aB(){return new A.bA("No element")},
id(){return new A.bA("Too few elements")},
aQ:function aQ(){},
bJ:function bJ(a,b){this.a=a
this.$ti=b},
aW:function aW(a,b){this.a=a
this.$ti=b},
cg:function cg(a,b){this.a=a
this.$ti=b},
cf:function cf(){},
aw:function aw(a,b){this.a=a
this.$ti=b},
aX:function aX(a,b){this.a=a
this.$ti=b},
dk:function dk(a,b){this.a=a
this.b=b},
bX:function bX(a){this.a=a},
ek:function ek(){},
m:function m(){},
J:function J(){},
bb:function bb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
K:function K(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
aZ:function aZ(a,b,c){this.a=a
this.b=b
this.$ti=c},
c0:function c0(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
Q:function Q(a,b,c){this.a=a
this.b=b
this.$ti=c},
A:function A(a,b,c){this.a=a
this.b=b
this.$ti=c},
bd:function bd(a,b,c){this.a=a
this.b=b
this.$ti=c},
ay:function ay(a,b,c){this.a=a
this.b=b
this.$ti=c},
az:function az(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
bc:function bc(a,b,c){this.a=a
this.b=b
this.$ti=c},
bO:function bO(a,b,c){this.a=a
this.b=b
this.$ti=c},
cc:function cc(a,b,c){this.a=a
this.b=b
this.$ti=c},
aD:function aD(a,b,c){this.a=a
this.b=b
this.$ti=c},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
c8:function c8(a,b,c){this.a=a
this.b=b
this.$ti=c},
bP:function bP(a){this.$ti=a},
bQ:function bQ(a){this.$ti=a},
Y:function Y(){},
cr:function cr(){},
jG(){throw A.h(A.hM("Cannot modify unmodifiable Map"))},
ia(){throw A.h(A.hM("Cannot modify constant Set"))},
jc(a){var t=A.jb(a)
if(t!=null)return t
return"minified:"+a},
ll(a,b){var t
if(b!=null){t=b.x
if(t!=null)return t}return u.aU.b(a)},
x(a){var t
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
t=J.aI(a)
return t},
cX(a){var t,s=$.ir
if(s==null)s=$.ir=Symbol("identityHashCode")
t=a[s]
if(t==null){t=Math.random()*0x3fffffff|0
a[s]=t}return t},
jV(a,b){var t,s=/^\s*[+-]?((0x[a-f0-9]+)|(\d+)|([a-z0-9]+))\s*$/i.exec(a)
if(s==null)return null
if(3>=s.length)return A.c(s,3)
t=s[3]
if(t!=null)return parseInt(a,10)
if(s[2]!=null)return parseInt(a,16)
return null},
cY(a){var t,s,r,q
if(a instanceof A.D)return A.a1(A.a3(a),null)
t=J.bl(a)
if(t===B.a_||t===B.a2||u.ak.b(a)){s=B.C(a)
if(s!=="Object"&&s!=="")return s
r=a.constructor
if(typeof r=="function"){q=r.name
if(typeof q=="string"&&q!=="Object"&&q!=="")return q}}return A.a1(A.a3(a),null)},
is(a){var t,s,r
if(a==null||typeof a=="number"||A.hT(a))return J.aI(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.X)return a.p(0)
if(a instanceof A.bj)return a.bi(!0)
t=$.jo()
for(s=0;s<1;++s){r=t[s].cn(a)
if(r!=null)return r}return"Instance of '"+A.cY(a)+"'"},
iq(a){var t,s,r,q,p=a.length
if(p<=500)return String.fromCharCode.apply(null,a)
for(t="",s=0;s<p;s=r){r=s+500
q=r<p?r:p
t+=String.fromCharCode.apply(null,a.slice(s,q))}return t},
jX(a){var t,s,r,q=A.b([],u.t)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s){r=a[s]
if(!A.hd(r))throw A.h(A.dg(r))
if(r<=65535)B.a.j(q,r)
else if(r<=1114111){B.a.j(q,55296+(B.b.aM(r-65536,10)&1023))
B.a.j(q,56320+(r&1023))}else throw A.h(A.dg(r))}return A.iq(q)},
jW(a){var t,s,r
for(t=a.length,s=0;s<t;++s){r=a[s]
if(!A.hd(r))throw A.h(A.dg(r))
if(r<0)throw A.h(A.dg(r))
if(r>65535)return A.jX(a)}return A.iq(a)},
V(a){var t
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){t=a-65536
return String.fromCharCode((B.b.aM(t,10)|55296)>>>0,t&1023|56320)}throw A.h(A.ao(a,0,1114111,null,null))},
j5(a){throw A.h(A.dg(a))},
c(a,b){if(a==null)J.a5(a)
throw A.h(A.hf(a,b))},
hf(a,b){var t,s="index"
if(!A.hd(b))return new A.av(!0,b,s,null)
t=J.a5(a)
if(b<0||b>=t)return A.dr(b,t,a,s)
return new A.by(null,null,!0,b,s,"Value not in range")},
dg(a){return new A.av(!0,a,null,null)},
h(a){return A.R(a,new Error())},
R(a,b){var t
if(a==null)a=new A.cd()
b.dartException=a
t=A.ls
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:t})
b.name=""}else b.toString=t
return b},
ls(){return J.aI(this.dartException)},
at(a,b){throw A.R(a,b==null?new Error():b)},
ab(a,b,c){var t
if(b==null)b=0
if(c==null)c=0
t=Error()
A.at(A.kE(a,b,c),t)},
kE(a,b,c){var t,s,r,q,p,o,n,m,l
if(typeof b=="string")t=b
else{s="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
r=s.length
q=b
if(q>r){c=q/r|0
q%=r}t=s[q]}p=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
o=u.j.b(a)?"list":"ByteData"
n=a.$flags|0
m="a "
if((n&4)!==0)l="constant "
else if((n&2)!==0){l="unmodifiable "
m="an "}else l=(n&1)!==0?"fixed-length ":""
return new A.ce("'"+t+"': Cannot "+p+" "+m+l+o)},
e(a){throw A.h(A.M(a))},
aE(a){var t,s,r,q,p,o
a=A.lq(a.replace(String({}),"$receiver$"))
t=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(t==null)t=A.b([],u.T)
s=t.indexOf("\\$arguments\\$")
r=t.indexOf("\\$argumentsExpr\\$")
q=t.indexOf("\\$expr\\$")
p=t.indexOf("\\$method\\$")
o=t.indexOf("\\$receiver\\$")
return new A.fO(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),s,r,q,p,o)},
fP(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(t){return t.message}}(a)},
iB(a){return function($expr$){try{$expr$.$method$}catch(t){return t.message}}(a)},
hC(a,b){var t=b==null,s=t?null:b.method
return new A.cL(a,s,t?null:b.receiver)},
i2(a){if(a==null)return new A.dD(a)
if(typeof a!=="object")return a
if("dartException" in a)return A.bn(a,a.dartException)
return A.l5(a)},
bn(a,b){if(u.bU.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
l5(a){var t,s,r,q,p,o,n,m,l,k,j,i,h
if(!("message" in a))return a
t=a.message
if("number" in a&&typeof a.number=="number"){s=a.number
r=s&65535
if((B.b.aM(s,16)&8191)===10)switch(r){case 438:return A.bn(a,A.hC(A.x(t)+" (Error "+r+")",null))
case 445:case 5007:A.x(t)
return A.bn(a,new A.c5())}}if(a instanceof TypeError){q=$.je()
p=$.jf()
o=$.jg()
n=$.jh()
m=$.jk()
l=$.jl()
k=$.jj()
$.ji()
j=$.jn()
i=$.jm()
h=q.T(t)
if(h!=null)return A.bn(a,A.hC(A.y(t),h))
else{h=p.T(t)
if(h!=null){h.method="call"
return A.bn(a,A.hC(A.y(t),h))}else if(o.T(t)!=null||n.T(t)!=null||m.T(t)!=null||l.T(t)!=null||k.T(t)!=null||n.T(t)!=null||j.T(t)!=null||i.T(t)!=null){A.y(t)
return A.bn(a,new A.c5())}}return A.bn(a,new A.d8(typeof t=="string"?t:""))}if(a instanceof RangeError){if(typeof t=="string"&&t.indexOf("call stack")!==-1)return new A.ca()
t=function(b){try{return String(b)}catch(g){}return null}(a)
return A.bn(a,new A.av(!1,null,null,typeof t=="string"?t.replace(/^RangeError:\s*/,""):t))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof t=="string"&&t==="too much recursion")return new A.ca()
return a},
j8(a){if(a==null)return J.ac(a)
if(typeof a=="object")return A.cX(a)
return J.ac(a)},
lc(a,b){var t,s,r,q=a.length
for(t=0;t<q;t=r){s=t+1
r=s+1
b.l(0,a[t],a[s])}return b},
kN(a,b,c,d,e,f){u.Z.a(a)
switch(A.u(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.h(new A.fS("Unsupported number of arguments for wrapped closure"))},
l7(a,b){var t=a.$identity
if(!!t)return t
t=A.l8(a,b)
a.$identity=t
return t},
l8(a,b){var t
switch(b){case 0:t=a.$0
break
case 1:t=a.$1
break
case 2:t=a.$2
break
case 3:t=a.$3
break
case 4:t=a.$4
break
default:t=null}if(t!=null)return t.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.kN)},
jF(a1){var t,s,r,q,p,o,n,m,l,k,j=a1.co,i=a1.iS,h=a1.iI,g=a1.nDA,f=a1.aI,e=a1.fs,d=a1.cs,c=e[0],b=d[0],a=j[c],a0=a1.fT
a0.toString
t=i?Object.create(new A.d5().constructor.prototype):Object.create(new A.bp(null,null).constructor.prototype)
t.$initialize=t.constructor
s=i?function static_tear_off(){this.$initialize()}:function tear_off(a2,a3){this.$initialize(a2,a3)}
t.constructor=s
s.prototype=t
t.$_name=c
t.$_target=a
r=!i
if(r)q=A.i9(c,a,h,g)
else{t.$static_name=c
q=a}t.$S=A.jB(a0,i,h)
t[b]=q
for(p=q,o=1;o<e.length;++o){n=e[o]
if(typeof n=="string"){m=j[n]
l=n
n=m}else l=""
k=d[o]
if(k!=null){if(r)n=A.i9(l,n,h,g)
t[k]=n}if(o===f)p=n}t.$C=p
t.$R=a1.rC
t.$D=a1.dV
return s},
jB(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.h("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.jz)}throw A.h("Error in functionType of tearoff")},
jC(a,b,c,d){var t=A.i8
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,t)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,t)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,t)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,t)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,t)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,t)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,t)}},
i9(a,b,c,d){if(c)return A.jE(a,b,d)
return A.jC(b.length,d,a,b)},
jD(a,b,c,d){var t=A.i8,s=A.jA
switch(b?-1:a){case 0:throw A.h(new A.d_("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,s,t)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,s,t)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,s,t)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,s,t)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,s,t)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,s,t)
default:return function(e,f,g){return function(){var r=[g(this)]
Array.prototype.push.apply(r,arguments)
return e.apply(f(this),r)}}(d,s,t)}},
jE(a,b,c){var t,s
if($.i6==null)$.i6=A.i5("interceptor")
if($.i7==null)$.i7=A.i5("receiver")
t=b.length
s=A.jD(t,c,a,b)
return s},
hV(a){return A.jF(a)},
jz(a,b){return A.cq(v.typeUniverse,A.a3(a.a),b)},
i8(a){return a.a},
jA(a){return a.b},
i5(a){var t,s,r,q=new A.bp("receiver","interceptor"),p=Object.getOwnPropertyNames(q)
p.$flags=1
t=p
for(p=t.length,s=0;s<p;++s){r=t[s]
if(q[r]===a)return r}throw A.h(A.dj("Field name "+a+" not found."))},
hh(a){return v.getIsolateTag(a)},
lm(a){var t,s,r,q,p,o=A.y($.j4.$1(a)),n=$.hg[o]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.hl[o]
if(t!=null)return t
s=v.interceptorsByTag[o]
if(s==null){r=A.iW($.j2.$2(a,o))
if(r!=null){n=$.hg[r]
if(n!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}t=$.hl[r]
if(t!=null)return t
s=v.interceptorsByTag[r]
o=r}}if(s==null)return null
t=s.prototype
q=o[0]
if(q==="!"){n=A.ho(t)
$.hg[o]=n
Object.defineProperty(a,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
return n.i}if(q==="~"){$.hl[o]=t
return t}if(q==="-"){p=A.ho(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}if(q==="+")return A.j9(a,t)
if(q==="*")throw A.h(A.iC(o))
if(v.leafTags[o]===true){p=A.ho(t)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:p,enumerable:false,writable:true,configurable:true})
return p.i}else return A.j9(a,t)},
j9(a,b){var t=Object.getPrototypeOf(a)
Object.defineProperty(t,v.dispatchPropertyName,{value:J.i0(b,t,null,null),enumerable:false,writable:true,configurable:true})
return b},
ho(a){return J.i0(a,!1,null,!!a.$ia6)},
lo(a,b,c){var t=b.prototype
if(v.leafTags[a]===true)return A.ho(t)
else return J.i0(t,c,null,null)},
lh(){if(!0===$.hZ)return
$.hZ=!0
A.li()},
li(){var t,s,r,q,p,o,n,m
$.hg=Object.create(null)
$.hl=Object.create(null)
A.lg()
t=v.interceptorsByTag
s=Object.getOwnPropertyNames(t)
if(typeof window!="undefined"){window
r=function(){}
for(q=0;q<s.length;++q){p=s[q]
o=$.ja.$1(p)
if(o!=null){n=A.lo(p,t[p],o)
if(n!=null){Object.defineProperty(o,v.dispatchPropertyName,{value:n,enumerable:false,writable:true,configurable:true})
r.prototype=o}}}}for(q=0;q<s.length;++q){p=s[q]
if(/^[A-Za-z_]/.test(p)){m=t[p]
t["!"+p]=m
t["~"+p]=m
t["-"+p]=m
t["+"+p]=m
t["*"+p]=m}}},
lg(){var t,s,r,q,p,o,n=B.Q()
n=A.bG(B.R,A.bG(B.S,A.bG(B.D,A.bG(B.D,A.bG(B.T,A.bG(B.U,A.bG(B.V(B.C),n)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){t=dartNativeDispatchHooksTransformer
if(typeof t=="function")t=[t]
if(Array.isArray(t))for(s=0;s<t.length;++s){r=t[s]
if(typeof r=="function")n=r(n)||n}}q=n.getTag
p=n.getUnknownTag
o=n.prototypeForTag
$.j4=new A.hi(q)
$.j2=new A.hj(p)
$.ja=new A.hk(o)},
bG(a,b){return a(b)||b},
la(a,b){var t=b.length,s=v.rttc[""+t+";"+a]
if(s==null)return null
if(t===0)return s
if(t===s.length)return s.apply(null,b)
return s(b)},
lq(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
bk:function bk(a,b){this.a=a
this.b=b},
bK:function bK(){},
bM:function bM(a,b,c){this.a=a
this.b=b
this.$ti=c},
be:function be(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bL:function bL(){},
bN:function bN(a,b,c){this.a=a
this.b=b
this.$ti=c},
cG:function cG(){},
bu:function bu(a,b){this.a=a
this.$ti=b},
c7:function c7(){},
fO:function fO(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c5:function c5(){},
cL:function cL(a,b,c){this.a=a
this.b=b
this.c=c},
d8:function d8(a){this.a=a},
dD:function dD(a){this.a=a},
X:function X(){},
cy:function cy(){},
cz:function cz(){},
d6:function d6(){},
d5:function d5(){},
bp:function bp(a,b){this.a=a
this.b=b},
d_:function d_(a){this.a=a},
aC:function aC(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dx:function dx(a){this.a=a},
dB:function dB(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ai:function ai(a,b){this.a=a
this.$ti=b},
bZ:function bZ(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
aj:function aj(a,b){this.a=a
this.$ti=b},
c_:function c_(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
a7:function a7(a,b){this.a=a
this.$ti=b},
bY:function bY(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hi:function hi(a){this.a=a},
hj:function hj(a){this.a=a},
hk:function hk(a){this.a=a},
bj:function bj(){},
bD:function bD(){},
hR(a){var t,s,r
if(u.aP.b(a))return a
t=J.ar(a)
s=A.P(t.gm(a),null,!1,u.A)
for(r=0;r<t.gm(a);++r)B.a.l(s,r,t.i(a,r))
return s},
aG(a,b,c){if(a>>>0!==a||a>=c)throw A.h(A.hf(b,a))},
bx:function bx(){},
c3:function c3(){},
cO:function cO(){},
U:function U(){},
c2:function c2(){},
a8:function a8(){},
cP:function cP(){},
cQ:function cQ(){},
cR:function cR(){},
c1:function c1(){},
cS:function cS(){},
cT:function cT(){},
cU:function cU(){},
c4:function c4(){},
cV:function cV(){},
ch:function ch(){},
ci:function ci(){},
cj:function cj(){},
ck:function ck(){},
hG(a,b){var t=b.c
return t==null?b.c=A.co(a,"ib",[b.x]):t},
it(a){var t=a.w
if(t===6||t===7)return A.it(a.x)
return t===11||t===12},
jZ(a){return a.as},
a2(a){return A.h9(v.typeUniverse,a,!1)},
lk(a,b){var t,s,r,q,p
if(a==null)return null
t=b.y
s=a.Q
if(s==null)s=a.Q=new Map()
r=b.as
q=s.get(r)
if(q!=null)return q
p=A.aT(v.typeUniverse,a.x,t,0)
s.set(r,p)
return p},
aT(a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=a1.w
switch(a){case 5:case 1:case 2:case 3:case 4:return a1
case 6:t=a1.x
s=A.aT(a0,t,a2,a3)
if(s===t)return a1
return A.iM(a0,s,!0)
case 7:t=a1.x
s=A.aT(a0,t,a2,a3)
if(s===t)return a1
return A.iL(a0,s,!0)
case 8:r=a1.y
q=A.bF(a0,r,a2,a3)
if(q===r)return a1
return A.co(a0,a1.x,q)
case 9:p=a1.x
o=A.aT(a0,p,a2,a3)
n=a1.y
m=A.bF(a0,n,a2,a3)
if(o===p&&m===n)return a1
return A.hP(a0,o,m)
case 10:l=a1.x
k=a1.y
j=A.bF(a0,k,a2,a3)
if(j===k)return a1
return A.iN(a0,l,j)
case 11:i=a1.x
h=A.aT(a0,i,a2,a3)
g=a1.y
f=A.l2(a0,g,a2,a3)
if(h===i&&f===g)return a1
return A.iK(a0,h,f)
case 12:e=a1.y
a3+=e.length
d=A.bF(a0,e,a2,a3)
p=a1.x
o=A.aT(a0,p,a2,a3)
if(d===e&&o===p)return a1
return A.hQ(a0,o,d,!0)
case 13:c=a1.x
if(c<a3)return a1
b=a2[c-a3]
if(b==null)return a1
return b
default:throw A.h(A.cv("Attempted to substitute unexpected RTI kind "+a))}},
bF(a,b,c,d){var t,s,r,q,p=b.length,o=A.ha(p)
for(t=!1,s=0;s<p;++s){r=b[s]
q=A.aT(a,r,c,d)
if(q!==r)t=!0
o[s]=q}return t?o:b},
l3(a,b,c,d){var t,s,r,q,p,o,n=b.length,m=A.ha(n)
for(t=!1,s=0;s<n;s+=3){r=b[s]
q=b[s+1]
p=b[s+2]
o=A.aT(a,p,c,d)
if(o!==p)t=!0
m.splice(s,3,r,q,o)}return t?m:b},
l2(a,b,c,d){var t,s=b.a,r=A.bF(a,s,c,d),q=b.b,p=A.bF(a,q,c,d),o=b.c,n=A.l3(a,o,c,d)
if(r===s&&p===q&&n===o)return b
t=new A.dc()
t.a=r
t.b=p
t.c=n
return t},
b(a,b){a[v.arrayRti]=b
return a},
he(a){var t=a.$S
if(t!=null){if(typeof t=="number")return A.lf(t)
return a.$S()}return null},
lj(a,b){var t
if(A.it(b))if(a instanceof A.X){t=A.he(a)
if(t!=null)return t}return A.a3(a)},
a3(a){if(a instanceof A.D)return A.l(a)
if(Array.isArray(a))return A.r(a)
return A.hS(J.bl(a))},
r(a){var t=a[v.arrayRti],s=u.b
if(t==null)return s
if(t.constructor!==s.constructor)return s
return t},
l(a){var t=a.$ti
return t!=null?t:A.hS(a)},
hS(a){var t=a.constructor,s=t.$ccache
if(s!=null)return s
return A.kL(a,t)},
kL(a,b){var t=a instanceof A.X?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,s=A.kv(v.typeUniverse,t.name)
b.$ccache=s
return s},
lf(a){var t,s=v.types,r=s[a]
if(typeof r=="string"){t=A.h9(v.typeUniverse,r,!1)
s[a]=t
return t}return r},
le(a){return A.aH(A.l(a))},
hY(a){var t=A.he(a)
return A.aH(t==null?A.a3(a):t)},
hU(a){var t
if(a instanceof A.bj)return A.lb(a.$r,a.b5())
t=a instanceof A.X?A.he(a):null
if(t!=null)return t
if(u.dm.b(a))return J.ju(a).a
if(Array.isArray(a))return A.r(a)
return A.a3(a)},
aH(a){var t=a.r
return t==null?a.r=new A.h8(a):t},
lb(a,b){var t,s,r=b,q=r.length
if(q===0)return u.bQ
if(0>=q)return A.c(r,0)
t=A.cq(v.typeUniverse,A.hU(r[0]),"@<0>")
for(s=1;s<q;++s){if(!(s<r.length))return A.c(r,s)
t=A.iP(v.typeUniverse,t,A.hU(r[s]))}return A.cq(v.typeUniverse,t,a)},
an(a){return A.aH(A.h9(v.typeUniverse,a,!1))},
kK(a){var t=this
t.b=A.l1(t)
return t.b(a)},
l1(a){var t,s,r,q,p
if(a===u.D)return A.kT
if(A.bm(a))return A.kX
t=a.w
if(t===6)return A.kI
if(t===1)return A.j0
if(t===7)return A.kO
s=A.l0(a)
if(s!=null)return s
if(t===8){r=a.x
if(a.y.every(A.bm)){a.f="$i"+r
if(r==="i")return A.kR
if(a===u.q)return A.kQ
return A.kW}}else if(t===10){q=A.la(a.x,a.y)
p=q==null?A.j0:q
return p==null?A.iV(p):p}return A.kG},
l0(a){if(a.w===8){if(a===u.S)return A.hd
if(a===u.i||a===u.H)return A.kS
if(a===u.N)return A.kV
if(a===u.y)return A.hT}return null},
kJ(a){var t=this,s=A.kF
if(A.bm(t))s=A.kB
else if(t===u.D)s=A.iV
else if(A.bH(t)){s=A.kH
if(t===u.h6)s=A.kz
else if(t===u.dk)s=A.iW
else if(t===u.fQ)s=A.kx
else if(t===u.cg)s=A.iU
else if(t===u.cD)s=A.ky
else if(t===u.an)s=A.kA}else if(t===u.S)s=A.u
else if(t===u.N)s=A.y
else if(t===u.y)s=A.aq
else if(t===u.H)s=A.iT
else if(t===u.i)s=A.iS
else if(t===u.q)s=A.hb
t.a=s
return t.a(a)},
kG(a){var t=this
if(a==null)return A.bH(t)
return A.j6(v.typeUniverse,A.lj(a,t),t)},
kI(a){if(a==null)return!0
return this.x.b(a)},
kW(a){var t,s=this
if(a==null)return A.bH(s)
t=s.f
if(a instanceof A.D)return!!a[t]
return!!J.bl(a)[t]},
kR(a){var t,s=this
if(a==null)return A.bH(s)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
t=s.f
if(a instanceof A.D)return!!a[t]
return!!J.bl(a)[t]},
kQ(a){var t=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.D)return!!a[t.f]
return!0}if(typeof a=="function")return!0
return!1},
j_(a){if(typeof a=="object"){if(a instanceof A.D)return u.q.b(a)
return!0}if(typeof a=="function")return!0
return!1},
kF(a){var t=this
if(a==null){if(A.bH(t))return a}else if(t.b(a))return a
throw A.R(A.iX(a,t),new Error())},
kH(a){var t=this
if(a==null||t.b(a))return a
throw A.R(A.iX(a,t),new Error())},
iX(a,b){return new A.bE("TypeError: "+A.iF(a,A.a1(b,null)))},
l6(a,b,c,d){if(A.j6(v.typeUniverse,a,b))return a
throw A.R(A.kn("The type argument '"+A.a1(a,null)+"' is not a subtype of the type variable bound '"+A.a1(b,null)+"' of type variable '"+c+"' in '"+d+"'."),new Error())},
iF(a,b){return A.cD(a)+": type '"+A.a1(A.hU(a),null)+"' is not a subtype of type '"+b+"'"},
kn(a){return new A.bE("TypeError: "+a)},
ae(a,b){return new A.bE("TypeError: "+A.iF(a,b))},
kO(a){var t=this
return t.x.b(a)||A.hG(v.typeUniverse,t).b(a)},
kT(a){return a!=null},
iV(a){if(a!=null)return a
throw A.R(A.ae(a,"Object"),new Error())},
kX(a){return!0},
kB(a){return a},
j0(a){return!1},
hT(a){return!0===a||!1===a},
aq(a){if(!0===a)return!0
if(!1===a)return!1
throw A.R(A.ae(a,"bool"),new Error())},
kx(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.R(A.ae(a,"bool?"),new Error())},
iS(a){if(typeof a=="number")return a
throw A.R(A.ae(a,"double"),new Error())},
ky(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.ae(a,"double?"),new Error())},
hd(a){return typeof a=="number"&&Math.floor(a)===a},
u(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.R(A.ae(a,"int"),new Error())},
kz(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.R(A.ae(a,"int?"),new Error())},
kS(a){return typeof a=="number"},
iT(a){if(typeof a=="number")return a
throw A.R(A.ae(a,"num"),new Error())},
iU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.R(A.ae(a,"num?"),new Error())},
kV(a){return typeof a=="string"},
y(a){if(typeof a=="string")return a
throw A.R(A.ae(a,"String"),new Error())},
iW(a){if(typeof a=="string")return a
if(a==null)return a
throw A.R(A.ae(a,"String?"),new Error())},
hb(a){if(A.j_(a))return a
throw A.R(A.ae(a,"JSObject"),new Error())},
kA(a){if(a==null)return a
if(A.j_(a))return a
throw A.R(A.ae(a,"JSObject?"),new Error())},
j1(a,b){var t,s,r
for(t="",s="",r=0;r<a.length;++r,s=", ")t+=s+A.a1(a[r],b)
return t},
l_(a,b){var t,s,r,q,p,o,n=a.x,m=a.y
if(""===n)return"("+A.j1(m,b)+")"
t=m.length
s=n.split(",")
r=s.length-t
for(q="(",p="",o=0;o<t;++o,p=", "){q+=p
if(r===0)q+="{"
q+=A.a1(m[o],b)
if(r>=0)q+=" "+s[r];++r}return q+"})"},
iY(a2,a3,a4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=", ",a1=null
if(a4!=null){t=a4.length
if(a3==null)a3=A.b([],u.T)
else a1=a3.length
s=a3.length
for(r=t;r>0;--r)B.a.j(a3,"T"+(s+r))
for(q=u.X,p="<",o="",r=0;r<t;++r,o=a0){n=a3.length
m=n-1-r
if(!(m>=0))return A.c(a3,m)
p=p+o+a3[m]
l=a4[r]
k=l.w
if(!(k===2||k===3||k===4||k===5||l===q))p+=" extends "+A.a1(l,a3)}p+=">"}else p=""
q=a2.x
j=a2.y
i=j.a
h=i.length
g=j.b
f=g.length
e=j.c
d=e.length
c=A.a1(q,a3)
for(b="",a="",r=0;r<h;++r,a=a0)b+=a+A.a1(i[r],a3)
if(f>0){b+=a+"["
for(a="",r=0;r<f;++r,a=a0)b+=a+A.a1(g[r],a3)
b+="]"}if(d>0){b+=a+"{"
for(a="",r=0;r<d;r+=3,a=a0){b+=a
if(e[r+1])b+="required "
b+=A.a1(e[r+2],a3)+" "+e[r]}b+="}"}if(a1!=null){a3.toString
a3.length=a1}return p+"("+b+") => "+c},
a1(a,b){var t,s,r,q,p,o,n,m=a.w
if(m===5)return"erased"
if(m===2)return"dynamic"
if(m===3)return"void"
if(m===1)return"Never"
if(m===4)return"any"
if(m===6){t=a.x
s=A.a1(t,b)
r=t.w
return(r===11||r===12?"("+s+")":s)+"?"}if(m===7)return"FutureOr<"+A.a1(a.x,b)+">"
if(m===8){q=A.l4(a.x)
p=a.y
return p.length>0?q+("<"+A.j1(p,b)+">"):q}if(m===10)return A.l_(a,b)
if(m===11)return A.iY(a,b,null)
if(m===12)return A.iY(a.x,b,a.y)
if(m===13){o=a.x
n=b.length
o=n-1-o
if(!(o>=0&&o<n))return A.c(b,o)
return b[o]}return"?"},
l4(a){var t=A.jb(a)
if(t!=null)return t
return"minified:"+a},
kw(a,b){var t=a.tR[b]
while(typeof t=="string")t=a.tR[t]
return t},
kv(a,b){var t,s,r,q,p,o=a.eT,n=o[b]
if(n==null)return A.h9(a,b,!1)
else if(typeof n=="number"){t=n
s=A.cp(a,5,"#")
r=A.ha(t)
for(q=0;q<t;++q)r[q]=s
p=A.co(a,b,r)
o[b]=p
return p}else return n},
ku(a,b){return A.iQ(a.tR,b)},
kt(a,b){return A.iQ(a.eT,b)},
h9(a,b,c){var t,s=a.eC,r=s.get(b)
if(r!=null)return r
t=A.iO(a,null,b,!1)
s.set(b,t)
return t},
cq(a,b,c){var t,s,r=b.z
if(r==null)r=b.z=new Map()
t=r.get(c)
if(t!=null)return t
s=A.iO(a,b,c,!0)
r.set(c,s)
return s},
iP(a,b,c){var t,s,r,q=b.Q
if(q==null)q=b.Q=new Map()
t=c.as
s=q.get(t)
if(s!=null)return s
r=A.hP(a,b,c.w===9?c.y:[c])
q.set(t,r)
return r},
iO(a,b,c,d){return A.kl(A.kf(a,b,c,d))},
aS(a,b){b.a=A.kJ
b.b=A.kK
return b},
cp(a,b,c){var t,s,r=a.eC.get(c)
if(r!=null)return r
t=new A.ak(null,null)
t.w=b
t.as=c
s=A.aS(a,t)
a.eC.set(c,s)
return s},
iM(a,b,c){var t,s=b.as+"?",r=a.eC.get(s)
if(r!=null)return r
t=A.kr(a,b,s,c)
a.eC.set(s,t)
return t},
kr(a,b,c,d){var t,s,r
if(d){t=b.w
s=!0
if(!A.bm(b))if(!(b===u.P||b===u.u))if(t!==6)s=t===7&&A.bH(b.x)
if(s)return b
else if(t===1)return u.P}r=new A.ak(null,null)
r.w=6
r.x=b
r.as=c
return A.aS(a,r)},
iL(a,b,c){var t,s=b.as+"/",r=a.eC.get(s)
if(r!=null)return r
t=A.kp(a,b,s,c)
a.eC.set(s,t)
return t},
kp(a,b,c,d){var t,s
if(d){t=b.w
if(A.bm(b)||b===u.D)return b
else if(t===1)return A.co(a,"ib",[b])
else if(b===u.P||b===u.u)return u.bG}s=new A.ak(null,null)
s.w=7
s.x=b
s.as=c
return A.aS(a,s)},
ks(a,b){var t,s,r=""+b+"^",q=a.eC.get(r)
if(q!=null)return q
t=new A.ak(null,null)
t.w=13
t.x=b
t.as=r
s=A.aS(a,t)
a.eC.set(r,s)
return s},
cn(a){var t,s,r,q=a.length
for(t="",s="",r=0;r<q;++r,s=",")t+=s+a[r].as
return t},
ko(a){var t,s,r,q,p,o=a.length
for(t="",s="",r=0;r<o;r+=3,s=","){q=a[r]
p=a[r+1]?"!":":"
t+=s+q+p+a[r+2].as}return t},
co(a,b,c){var t,s,r,q=b
if(c.length>0)q+="<"+A.cn(c)+">"
t=a.eC.get(q)
if(t!=null)return t
s=new A.ak(null,null)
s.w=8
s.x=b
s.y=c
if(c.length>0)s.c=c[0]
s.as=q
r=A.aS(a,s)
a.eC.set(q,r)
return r},
hP(a,b,c){var t,s,r,q,p,o
if(b.w===9){t=b.x
s=b.y.concat(c)}else{s=c
t=b}r=t.as+(";<"+A.cn(s)+">")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ak(null,null)
p.w=9
p.x=t
p.y=s
p.as=r
o=A.aS(a,p)
a.eC.set(r,o)
return o},
iN(a,b,c){var t,s,r="+"+(b+"("+A.cn(c)+")"),q=a.eC.get(r)
if(q!=null)return q
t=new A.ak(null,null)
t.w=10
t.x=b
t.y=c
t.as=r
s=A.aS(a,t)
a.eC.set(r,s)
return s},
iK(a,b,c){var t,s,r,q,p,o=b.as,n=c.a,m=n.length,l=c.b,k=l.length,j=c.c,i=j.length,h="("+A.cn(n)
if(k>0){t=m>0?",":""
h+=t+"["+A.cn(l)+"]"}if(i>0){t=m>0?",":""
h+=t+"{"+A.ko(j)+"}"}s=o+(h+")")
r=a.eC.get(s)
if(r!=null)return r
q=new A.ak(null,null)
q.w=11
q.x=b
q.y=c
q.as=s
p=A.aS(a,q)
a.eC.set(s,p)
return p},
hQ(a,b,c,d){var t,s=b.as+("<"+A.cn(c)+">"),r=a.eC.get(s)
if(r!=null)return r
t=A.kq(a,b,c,s,d)
a.eC.set(s,t)
return t},
kq(a,b,c,d,e){var t,s,r,q,p,o,n,m
if(e){t=c.length
s=A.ha(t)
for(r=0,q=0;q<t;++q){p=c[q]
if(p.w===1){s[q]=p;++r}}if(r>0){o=A.aT(a,b,s,0)
n=A.bF(a,c,s,0)
return A.hQ(a,o,n,c!==n)}}m=new A.ak(null,null)
m.w=12
m.x=b
m.y=c
m.as=d
return A.aS(a,m)},
kf(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kl(a){var t,s,r,q,p,o,n,m=a.r,l=a.s
for(t=m.length,s=0;s<t;){r=m.charCodeAt(s)
if(r>=48&&r<=57)s=A.kh(s+1,r,m,l)
else if((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124)s=A.iH(a,s,m,l,!1)
else if(r===46)s=A.iH(a,s,m,l,!0)
else{++s
switch(r){case 44:break
case 58:l.push(!1)
break
case 33:l.push(!0)
break
case 59:l.push(A.bi(a.u,a.e,l.pop()))
break
case 94:l.push(A.ks(a.u,l.pop()))
break
case 35:l.push(A.cp(a.u,5,"#"))
break
case 64:l.push(A.cp(a.u,2,"@"))
break
case 126:l.push(A.cp(a.u,3,"~"))
break
case 60:l.push(a.p)
a.p=l.length
break
case 62:A.kj(a,l)
break
case 38:A.ki(a,l)
break
case 63:q=a.u
l.push(A.iM(q,A.bi(q,a.e,l.pop()),a.n))
break
case 47:q=a.u
l.push(A.iL(q,A.bi(q,a.e,l.pop()),a.n))
break
case 40:l.push(-3)
l.push(a.p)
a.p=l.length
break
case 41:A.kg(a,l)
break
case 91:l.push(a.p)
a.p=l.length
break
case 93:p=l.splice(a.p)
A.iI(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-1)
break
case 123:l.push(a.p)
a.p=l.length
break
case 125:p=l.splice(a.p)
A.km(a.u,a.e,p)
a.p=l.pop()
l.push(p)
l.push(-2)
break
case 43:o=m.indexOf("(",s)
l.push(m.substring(s,o))
l.push(-4)
l.push(a.p)
a.p=l.length
s=o+1
break
default:throw"Bad character "+r}}}n=l.pop()
return A.bi(a.u,a.e,n)},
kh(a,b,c,d){var t,s,r=b-48
for(t=c.length;a<t;++a){s=c.charCodeAt(a)
if(!(s>=48&&s<=57))break
r=r*10+(s-48)}d.push(r)
return a},
iH(a,b,c,d,e){var t,s,r,q,p,o,n=b+1
for(t=c.length;n<t;++n){s=c.charCodeAt(n)
if(s===46){if(e)break
e=!0}else{if(!((((s|32)>>>0)-97&65535)<26||s===95||s===36||s===124))r=s>=48&&s<=57
else r=!0
if(!r)break}}q=c.substring(b,n)
if(e){t=a.u
p=a.e
if(p.w===9)p=p.x
o=A.kw(t,p.x)[q]
if(o==null)A.at('No "'+q+'" in "'+A.jZ(p)+'"')
d.push(A.cq(t,p,o))}else d.push(q)
return n},
kj(a,b){var t,s=a.u,r=A.iG(a,b),q=b.pop()
if(typeof q=="string")b.push(A.co(s,q,r))
else{t=A.bi(s,a.e,q)
switch(t.w){case 11:b.push(A.hQ(s,t,r,a.n))
break
default:b.push(A.hP(s,t,r))
break}}},
kg(a,b){var t,s,r,q=a.u,p=b.pop(),o=null,n=null
if(typeof p=="number")switch(p){case-1:o=b.pop()
break
case-2:n=b.pop()
break
default:b.push(p)
break}else b.push(p)
t=A.iG(a,b)
p=b.pop()
switch(p){case-3:p=b.pop()
if(o==null)o=q.sEA
if(n==null)n=q.sEA
s=A.bi(q,a.e,p)
r=new A.dc()
r.a=t
r.b=o
r.c=n
b.push(A.iK(q,s,r))
return
case-4:b.push(A.iN(q,b.pop(),t))
return
default:throw A.h(A.cv("Unexpected state under `()`: "+A.x(p)))}},
ki(a,b){var t=b.pop()
if(0===t){b.push(A.cp(a.u,1,"0&"))
return}if(1===t){b.push(A.cp(a.u,4,"1&"))
return}throw A.h(A.cv("Unexpected extended operation "+A.x(t)))},
iG(a,b){var t=b.splice(a.p)
A.iI(a.u,a.e,t)
a.p=b.pop()
return t},
bi(a,b,c){if(typeof c=="string")return A.co(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kk(a,b,c)}else return c},
iI(a,b,c){var t,s=c.length
for(t=0;t<s;++t)c[t]=A.bi(a,b,c[t])},
km(a,b,c){var t,s=c.length
for(t=2;t<s;t+=3)c[t]=A.bi(a,b,c[t])},
kk(a,b,c){var t,s,r=b.w
if(r===9){if(c===0)return b.x
t=b.y
s=t.length
if(c<=s)return t[c-1]
c-=s
b=b.x
r=b.w}else if(c===0)return b
if(r!==8)throw A.h(A.cv("Indexed base must be an interface type"))
t=b.y
if(c<=t.length)return t[c-1]
throw A.h(A.cv("Bad index "+c+" for "+b.p(0)))},
j6(a,b,c){var t,s=b.d
if(s==null)s=b.d=new Map()
t=s.get(c)
if(t==null){t=A.O(a,b,null,c,null)
s.set(c,t)}return t},
O(a,b,c,d,e){var t,s,r,q,p,o,n,m,l,k,j
if(b===d)return!0
if(A.bm(d))return!0
t=b.w
if(t===4)return!0
if(A.bm(b))return!1
if(b.w===1)return!0
s=t===13
if(s)if(A.O(a,c[b.x],c,d,e))return!0
r=d.w
q=u.P
if(b===q||b===u.u){if(r===7)return A.O(a,b,c,d.x,e)
return d===q||d===u.u||r===6}if(d===u.D){if(t===7)return A.O(a,b.x,c,d,e)
return t!==6}if(t===7){if(!A.O(a,b.x,c,d,e))return!1
return A.O(a,A.hG(a,b),c,d,e)}if(t===6)return A.O(a,q,c,d,e)&&A.O(a,b.x,c,d,e)
if(r===7){if(A.O(a,b,c,d.x,e))return!0
return A.O(a,b,c,A.hG(a,d),e)}if(r===6)return A.O(a,b,c,q,e)||A.O(a,b,c,d.x,e)
if(s)return!1
q=t!==11
if((!q||t===12)&&d===u.Z)return!0
p=t===10
if(p&&d===u.gT)return!0
if(r===12){if(b===u.V)return!0
if(t!==12)return!1
o=b.y
n=d.y
m=o.length
if(m!==n.length)return!1
c=c==null?o:o.concat(c)
e=e==null?n:n.concat(e)
for(l=0;l<m;++l){k=o[l]
j=n[l]
if(!A.O(a,k,c,j,e)||!A.O(a,j,e,k,c))return!1}return A.iZ(a,b.x,c,d.x,e)}if(r===11){if(b===u.V)return!0
if(q)return!1
return A.iZ(a,b,c,d,e)}if(t===8){if(r!==8)return!1
return A.kP(a,b,c,d,e)}if(p&&r===10)return A.kU(a,b,c,d,e)
return!1},
iZ(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1
if(!A.O(a2,a3.x,a4,a5.x,a6))return!1
t=a3.y
s=a5.y
r=t.a
q=s.a
p=r.length
o=q.length
if(p>o)return!1
n=o-p
m=t.b
l=s.b
k=m.length
j=l.length
if(p+k<o+j)return!1
for(i=0;i<p;++i){h=r[i]
if(!A.O(a2,q[i],a6,h,a4))return!1}for(i=0;i<n;++i){h=m[i]
if(!A.O(a2,q[p+i],a6,h,a4))return!1}for(i=0;i<j;++i){h=m[n+i]
if(!A.O(a2,l[i],a6,h,a4))return!1}g=t.c
f=s.c
e=g.length
d=f.length
for(c=0,b=0;b<d;b+=3){a=f[b]
for(;;){if(c>=e)return!1
a0=g[c]
c+=3
if(a<a0)return!1
a1=g[c-2]
if(a0<a){if(a1)return!1
continue}h=f[b+1]
if(a1&&!h)return!1
h=g[c-1]
if(!A.O(a2,f[b+2],a6,h,a4))return!1
break}}while(c<e){if(g[c+1])return!1
c+=3}return!0},
kP(a,b,c,d,e){var t,s,r,q,p,o=b.x,n=d.x
while(o!==n){t=a.tR[o]
if(t==null)return!1
if(typeof t=="string"){o=t
continue}s=t[n]
if(s==null)return!1
r=s.length
q=r>0?new Array(r):v.typeUniverse.sEA
for(p=0;p<r;++p)q[p]=A.cq(a,b,s[p])
return A.iR(a,q,null,c,d.y,e)}return A.iR(a,b.y,null,c,d.y,e)},
iR(a,b,c,d,e,f){var t,s=b.length
for(t=0;t<s;++t)if(!A.O(a,b[t],d,e[t],f))return!1
return!0},
kU(a,b,c,d,e){var t,s=b.y,r=d.y,q=s.length
if(q!==r.length)return!1
if(b.x!==d.x)return!1
for(t=0;t<q;++t)if(!A.O(a,s[t],c,r[t],e))return!1
return!0},
bH(a){var t=a.w,s=!0
if(!(a===u.P||a===u.u))if(!A.bm(a))if(t!==6)s=t===7&&A.bH(a.x)
return s},
bm(a){var t=a.w
return t===2||t===3||t===4||t===5||a===u.X},
iQ(a,b){var t,s,r=Object.keys(b),q=r.length
for(t=0;t<q;++t){s=r[t]
a[s]=b[s]}},
ha(a){return a>0?new Array(a):v.typeUniverse.sEA},
ak:function ak(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dc:function dc(){this.c=this.b=this.a=null},
h8:function h8(a){this.a=a},
db:function db(){},
bE:function bE(a){this.a=a},
iJ(a,b,c){return 0},
cm:function cm(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
aR:function aR(a,b){this.a=a
this.$ti=b},
cN(a,b){return new A.aC(a.h("@<0>").B(b).h("aC<1,2>"))},
bw(a,b,c){return b.h("@<0>").B(c).h("ih<1,2>").a(A.lc(a,new A.aC(b.h("@<0>").B(c).h("aC<1,2>"))))},
I(a,b){return new A.aC(a.h("@<0>").B(b).h("aC<1,2>"))},
hD(a){return new A.bg(a.h("bg<0>"))},
b1(a){return new A.bg(a.h("bg<0>"))},
hN(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
ke(a,b,c){var t=new A.bh(a,b,c.h("bh<0>"))
t.c=a.e
return t},
b0(a,b,c){var t=A.cN(b,c)
t.A(0,a)
return t},
jP(a,b){var t,s,r=A.hD(b)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s)r.j(0,b.a(a[s]))
return r},
ii(a,b){var t=A.hD(b)
t.A(0,a)
return t},
hE(a){var t,s
if(A.i_(a))return"{...}"
t=new A.ba("")
try{s={}
B.a.j($.aa,a)
t.a+="{"
s.a=!0
a.W(0,new A.dC(s,t))
t.a+="}"}finally{if(0>=$.aa.length)return A.c($.aa,-1)
$.aa.pop()}s=t.a
return s.charCodeAt(0)==0?s:s},
bg:function bg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
df:function df(a){this.a=a
this.b=null},
bh:function bh(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
o:function o(){},
G:function G(){},
dC:function dC(a,b){this.a=a
this.b=b},
aN:function aN(){},
cl:function cl(){},
kZ(a,b){var t,s,r,q=null
try{q=JSON.parse(a)}catch(s){t=A.i2(s)
r=A.hy(String(t))
throw A.h(r)}r=A.hc(q)
return r},
hc(a){var t
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dd(a,Object.create(null))
for(t=0;t<a.length;++t)a[t]=A.hc(a[t])
return a},
ig(a,b,c){return new A.bW(a,b)},
kD(a){return a.cm()},
kc(a,b){return new A.fW(a,[],A.l9())},
kd(a,b,c){var t,s=new A.ba(""),r=A.kc(s,b)
r.aD(a)
t=s.a
return t.charCodeAt(0)==0?t:t},
dd:function dd(a,b){this.a=a
this.b=b
this.c=null},
de:function de(a){this.a=a},
cA:function cA(){},
cC:function cC(){},
bW:function bW(a,b){this.a=a
this.b=b},
cM:function cM(a,b){this.a=a
this.b=b},
dy:function dy(){},
dA:function dA(a){this.b=a},
dz:function dz(a){this.a=a},
fX:function fX(){},
fY:function fY(a,b){this.a=a
this.b=b},
fW:function fW(a,b,c){this.c=a
this.a=b
this.b=c},
P(a,b,c,d){var t,s=c?J.dv(a,d):J.ie(a,d)
if(a!==0&&b!=null)for(t=0;t<s.length;++t)s[t]=b
return s},
jQ(a,b,c){var t,s,r=A.b([],c.h("n<0>"))
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s)B.a.j(r,c.a(a[s]))
r.$flags=1
return r},
jR(a,b,c){var t
if(b)t=A.q(a,c)
else{t=A.q(a,c)
t.$flags=1
t=t}return t},
q(a,b){var t,s
if(Array.isArray(a))return A.b(a.slice(0),b.h("n<0>"))
t=A.b([],b.h("n<0>"))
for(s=J.L(a);s.k();)B.a.j(t,s.gn())
return t},
ix(a){var t,s
A.Z(0,"start")
t=a
s=t.length
return A.jW(s<s?t.slice(0,s):t)},
iw(a,b,c){var t=J.L(b)
if(!t.k())return a
if(c.length===0){do a+=A.x(t.gn())
while(t.k())}else{a+=A.x(t.gn())
while(t.k())a=a+c+A.x(t.gn())}return a},
hx(a,b,c){var t,s
for(t=0;t<3;++t){s=a[t]
if(s.b===b)return s}throw A.h(A.jy(b,"name","No enum value with that name"))},
cD(a){if(typeof a=="number"||A.hT(a)||a==null)return J.aI(a)
if(typeof a=="string")return JSON.stringify(a)
return A.is(a)},
cv(a){return new A.cu(a)},
dj(a){return new A.av(!1,null,null,a)},
jy(a,b,c){return new A.av(!0,a,b,c)},
ct(a,b,c){return a},
jY(a){var t=null
return new A.by(t,t,!1,t,t,a)},
ao(a,b,c,d,e){return new A.by(b,c,!0,a,d,"Invalid value")},
cZ(a,b,c){if(0>a||a>c)throw A.h(A.ao(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.h(A.ao(b,a,c,"end",null))
return b}return c},
Z(a,b){if(a<0)throw A.h(A.ao(a,0,null,b,null))
return a},
dr(a,b,c,d){return new A.cF(b,!0,a,d,"Index out of range")},
hM(a){return new A.ce(a)},
iC(a){return new A.d7(a)},
b9(a){return new A.bA(a)},
M(a){return new A.cB(a)},
hy(a){return new A.dl(a)},
jK(a,b,c){var t,s
if(A.i_(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}t=A.b([],u.T)
B.a.j($.aa,a)
try{A.kY(a,t)}finally{if(0>=$.aa.length)return A.c($.aa,-1)
$.aa.pop()}s=A.iw(b,u.hf.a(t),", ")+c
return s.charCodeAt(0)==0?s:s},
hz(a,b,c){var t,s
if(A.i_(a))return b+"..."+c
t=new A.ba(b)
B.a.j($.aa,a)
try{s=t
s.a=A.iw(s.a,a,", ")}finally{if(0>=$.aa.length)return A.c($.aa,-1)
$.aa.pop()}t.a+=c
s=t.a
return s.charCodeAt(0)==0?s:s},
kY(a,b){var t,s,r,q,p,o,n,m=a.gt(a),l=0,k=0
for(;;){if(!(l<80||k<3))break
if(!m.k())return
t=A.x(m.gn())
B.a.j(b,t)
l+=t.length+2;++k}if(!m.k()){if(k<=5)return
if(0>=b.length)return A.c(b,-1)
s=b.pop()
if(0>=b.length)return A.c(b,-1)
r=b.pop()}else{q=m.gn();++k
if(!m.k()){if(k<=4){B.a.j(b,A.x(q))
return}s=A.x(q)
if(0>=b.length)return A.c(b,-1)
r=b.pop()
l+=s.length+2}else{p=m.gn();++k
for(;m.k();q=p,p=o){o=m.gn();++k
if(k>100){for(;;){if(!(l>75&&k>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2;--k}B.a.j(b,"...")
return}}r=A.x(q)
s=A.x(p)
l+=s.length+r.length+4}}if(k>b.length+2){l+=5
n="..."}else n=null
for(;;){if(!(l>80&&b.length>3))break
if(0>=b.length)return A.c(b,-1)
l-=b.pop().length+2
if(n==null){l+=5
n="..."}}if(n!=null)B.a.j(b,n)
B.a.j(b,r)
B.a.j(b,s)},
ij(a,b,c,d,e){return new A.aX(a,b.h("@<0>").B(c).B(d).B(e).h("aX<1,2,3,4>"))},
hF(a,b,c,d){var t
if(B.l===c){t=J.ac(a)
b=J.ac(b)
return A.hL(A.aP(A.aP($.ht(),t),b))}if(B.l===d){t=J.ac(a)
b=J.ac(b)
c=J.ac(c)
return A.hL(A.aP(A.aP(A.aP($.ht(),t),b),c))}t=J.ac(a)
b=J.ac(b)
c=J.ac(c)
d=J.ac(d)
d=A.hL(A.aP(A.aP(A.aP(A.aP($.ht(),t),b),c),d))
return d},
da:function da(){},
E:function E(){},
cu:function cu(a){this.a=a},
cd:function cd(){},
av:function av(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
by:function by(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
cF:function cF(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ce:function ce(a){this.a=a},
d7:function d7(a){this.a=a},
bA:function bA(a){this.a=a},
cB:function cB(a){this.a=a},
ca:function ca(){},
fS:function fS(a){this.a=a},
dl:function dl(a){this.a=a},
d:function d(){},
T:function T(a,b,c){this.a=a
this.b=b
this.$ti=c},
b3:function b3(){},
D:function D(){},
ba:function ba(a){this.a=a},
j7(a,b,c){A.l6(c,u.H,"T","min")
return Math.min(c.a(a),c.a(b))},
h6:function h6(){this.b=this.a=0},
b6:function b6(a,b){this.a=a
this.b=b},
al:function al(a,b,c){this.a=a
this.b=b
this.c=c},
d9:function d9(a,b,c){this.c=a
this.a=b
this.b=c},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
bt:function bt(a){this.a=a},
dp:function dp(){},
dq:function dq(){},
dn:function dn(){},
io(a){var t
A:{if(a instanceof A.a_){t=a.a.a+":"+A.b4(a.c)
break A}if(a instanceof A.a4){t=a.gcb()+":"+a.r+":"+A.b4(a.e)
break A}t=""
break A}return t},
b4(a){return J.jv(a,new A.dK(),u.N).S(0," ")},
dL(a){var t,s,r,q
A.y(a)
if(a.length===0)t=B.i
else{t=A.b([],u.Q)
for(s=a.split(" "),r=s.length,q=0;q<r;++q)t.push(A.k5(s[q]))}return t},
im(a){return B.a.aA(B.m,new A.dM(a))},
jT(a){var t,s=a.a,r=a.$ti.h("4?"),q=A.hx(B.a7,A.y(r.a(s.i(0,"target"))),u.cC),p=A.dL(r.a(s.i(0,"tiles"))),o=A.im(A.y(r.a(s.i(0,"seat")))),n=A.im(A.y(r.a(s.i(0,"round")))),m=A.aq(r.a(s.i(0,"mixed"))),l=A.aq(r.a(s.i(0,"chows"))),k=A.hx(B.aa,A.y(r.a(s.i(0,"level"))),u.be),j=A.y(r.a(s.i(0,"special"))),i=A.u(r.a(s.i(0,"index"))),h=A.u(r.a(s.i(0,"upgrade"))),g=A.y(r.a(s.i(0,"check"))),f=A.b([],u.g)
for(t=J.L(u.j.a(r.a(s.i(0,"targets"))));t.k();)f.push(A.dL(t.gn()))
return new A.dE(q,p,o,n,new A.ej(m,l,k),j,i,h,g,f,A.aq(r.a(s.i(0,"canClaim"))),A.u(r.a(s.i(0,"turns"))),A.dL(r.a(s.i(0,"seen"))),A.dL(r.a(s.i(0,"gained"))),A.aq(r.a(s.i(0,"claimed"))),A.u(r.a(s.i(0,"runs"))))},
il(a,b){var t=a.x
if(t.length!==0&&A.io(b)!==t)throw A.h(A.b9("Planned differently: "+A.io(b)+", not "+t))},
ik(a,b,c,d){var t,s,r=a.a0(0,b),q=r==null?c.$0():r
a.l(0,b,q)
for(t=A.l(a).h("ai<1>");a.a>4;){s=new A.ai(a,t).gt(0)
if(!s.k())A.at(A.aB())
a.a0(0,s.gn())}return q},
ka(a){var t,s,r,q=A.b([],u.T)
for(t=a.f,s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)q.push(t[r].ga_())
t=a.at
t=t==null?null:t.b
return A.bw(["chance",a.a,"expected",a.b,"fishingChance",a.c,"fishingExpected",a.d,"turnsLeft",a.e,"finishing",q,"finishingUnseen",a.r,"chanceIgnoringOthers",a.w,"byTurn",a.x,"claimedShare",a.y,"tilesToSee",a.z,"unseenTotal",a.Q,"ways",a.as,"claimPlan",t],u.N,u.X)},
aM:function aM(a,b){this.a=a
this.b=b},
dE:function dE(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p},
dK:function dK(){},
dM:function dM(a){this.a=a},
dF:function dF(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a){this.a=a},
dH:function dH(a,b){this.a=a
this.b=b},
dI:function dI(a){this.a=a},
dJ:function dJ(a,b,c){this.a=a
this.b=b
this.c=c},
ip(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=a.i(0,!1)
e.toString
t=u.S
s=u.n
e=A.b0(e,t,s)
r=a.i(0,!0)
r.toString
r=new A.a7(r,A.l(r).h("a7<1,2>")).gt(0)
while(r.k()){q=r.d
p=q.a
o=e.i(0,p)
if(o==null||q.b.e>o.e)e.l(0,p,q.b)
else{n=q.b
m=o.e
if(n.e===m){l=o.a
k=o.b
j=o.c
i=o.d
h=o.f
g=A.hD(t)
g.A(0,h)
g.A(0,n.f)
h=A.q(o.r,s)
h.push(n)
B.a.A(h,n.r)
n=A.r(h)
f=new A.bb(h,0,40,n.h("bb<1>"))
f.bz(h,0,40,n.c)
f=f.a1(0)
e.l(0,p,new A.aF(l,k,j,i,m,g,f))}}}return e},
jU(a){var t,s,r,q,p,o,n,m,l,k,j,i=u.S,h=A.P(34,0,!1,i)
for(t=A.b([a],u.d),B.a.A(t,a.r),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r){q=t[r]
p=A.P(34,0,!1,i)
for(o=q.a,n=o.length,m=0;m<o.length;o.length===n||(0,A.e)(o),++m){l=o[m]
if(!(l<34))return A.c(p,l)
B.a.l(p,l,p[l]+3)}k=q.b
if(k!=null)for(o=k+3,j=k;j<o;++j){if(!(j>=0&&j<34))return A.c(p,j)
B.a.l(p,j,p[j]+1)}o=q.c
if(!(o<34))return A.c(p,o)
B.a.l(p,o,p[o]+2)
for(j=0;j<34;++j)B.a.l(h,j,Math.max(h[j],p[j]))}return h},
iE(a,b,c,d,e,f,g){return new A.aF(a,b,c,d,e,f,g==null?A.b([],u.d):g)},
hO(a,b,c,d){var t,s,r,q,p=A.b([],u.eL)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s){r=a[s]
q=$.H()
if(!(r>=0&&r<q.length))return A.c(q,r)
p.push(new A.al(B.O,q[r],d))}if(b!=null){t=$.H()
if(b>>>0!==b||b>=t.length)return A.c(t,b)
p.push(new A.al(B.r,t[b],d))}t=$.H()
if(!(c>=0&&c<t.length))return A.c(t,c)
p.push(new A.al(B.t,t[c],!0))
return p},
kb(a,b,c,d){var t,s=A.b([],u.h)
for(t=0;t<34;++t)s.push(B.a.a2(a,t))
return new A.fT(a,s,b,d,c)},
fU(a,b,c,d){var t,s,r,q,p=A.b([],u.t)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s){r=a[s]
q=$.af().i(0,r)
q.toString
p.push(q)}return A.kb(p,b,c,d)},
b5:function b5(a,b){this.a=a
this.b=b},
a4:function a4(a,b,c,d,e,f,g,h,i,j,k,l,m){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.z=j
_.Q=k
_.as=l
_.at=m},
dN:function dN(a,b){this.a=a
this.b=b},
dZ:function dZ(){},
e_:function e_(){},
e0:function e0(a){this.a=a},
e1:function e1(){},
dP:function dP(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
dR:function dR(a){this.a=a},
dQ:function dQ(a,b){this.a=a
this.b=b},
dS:function dS(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
dT:function dT(a){this.a=a},
dU:function dU(a,b){this.a=a
this.b=b},
dO:function dO(a,b,c){this.a=a
this.b=b
this.c=c},
dY:function dY(a){this.a=a},
dV:function dV(){},
dW:function dW(){},
dX:function dX(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
aF:function aF(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
h1:function h1(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
h3:function h3(a){this.a=a},
h4:function h4(a,b){this.a=a
this.b=b},
h2:function h2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h5:function h5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fT:function fT(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e},
bC:function bC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=$
_.e=d
_.r=_.f=0
_.w=!1},
h0:function h0(){},
fZ:function fZ(a,b){this.a=a
this.b=b},
h_:function h_(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
iD(a){return B.a.a7(B.a6,new A.fQ(a),new A.fR(a))},
k_(b4){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4="rounding",a5="id",a6="label",a7="eastRetainsDealAfterWin",a8="eastRetainsDealAfterDraw",a9="value",b0=new A.e3(A.b([],u.T)),b1=u.a,b2=b1.a(b4.i(0,"limit")),b3=u.G
b0.$2(a4,b3.a(b4.i(0,a4)))
t=b1.a(b4.i(0,"groundScore"))
s=u.N
r=A.I(s,u.bA)
for(q=u.j,p=J.bI(q.a(t.i(0,"sets")),b1),o=p.$ti,p=new A.K(p,p.gm(0),o.h("K<o.E>")),o=o.h("o.E");p.k();){n=p.d
if(n==null)n=o.a(n)
m=A.y(n.i(0,a5))
A.y(n.i(0,a5))
A.y(n.i(0,a6))
r.l(0,m,new A.d2(A.u(n.i(0,"exposed")),A.u(n.i(0,"concealed"))))}p=u.hh
l=A.I(s,p)
for(o=J.bI(q.a(t.i(0,"extras")),b1),n=o.$ti,o=new A.K(o,o.gm(0),n.h("K<o.E>")),n=n.h("o.E");o.k();){m=o.d
if(m==null)m=n.a(m)
b0.$2(A.y(m.i(0,a5)),m)
k=A.y(m.i(0,a5))
A.y(m.i(0,a5))
l.l(0,k,new A.c6(A.y(m.i(0,a6)),A.iD(A.y(m.i(0,"who"))),A.u(m.i(0,"points")),m))}j=A.I(s,p)
for(p=J.bI(q.a(b1.a(b4.i(0,"doubles")).i(0,"items")),b1),o=p.$ti,p=new A.K(p,p.gm(0),o.h("K<o.E>")),o=o.h("o.E");p.k();){n=p.d
if(n==null)n=o.a(n)
b0.$2(A.y(n.i(0,a5)),n)
m=A.y(n.i(0,a5))
A.y(n.i(0,a5))
j.l(0,m,new A.c6(A.y(n.i(0,a6)),A.iD(A.y(n.i(0,"who"))),A.u(n.i(0,"doubles")),n))}i=A.I(s,u.cX)
for(s=J.bI(q.a(b1.a(b4.i(0,"specialHands")).i(0,"fixed")),b1),q=s.$ti,s=new A.K(s,s.gm(0),q.h("K<o.E>")),p=u.M,o=u.fC,n=u.ey,q=q.h("o.E");s.k();){m=s.d
if(m==null)m=q.a(m)
k=A.y(m.i(0,a5))
h=A.y(m.i(0,a5))
g=A.y(m.i(0,"name"))
A.y(m.i(0,"needs"))
f=A.u(m.i(0,"winning"))
e=A.u(m.i(0,"fishing"))
d=A.hx(B.a9,A.y(m.i(0,"exposedPungs")),o)
c=A.b([],n)
m=p.a(m.i(0,"variants"))
m=J.bI(m==null?B.ac:m,b1)
b=m.$ti
m=new A.K(m,m.gm(0),b.h("K<o.E>"))
b=b.h("o.E")
while(m.k()){a=m.d
if(a==null)a=b.a(a)
c.push(new A.d4(A.y(a.i(0,a5)),A.y(a.i(0,a6)),A.u(a.i(0,"winning")),A.u(a.i(0,"fishing"))))}i.l(0,k,new A.d3(h,g,f,e,d,c))}a0=b1.a(b4.i(0,"settlement"))
a1=b1.a(b4.i(0,"game"))
a2=b1.a(a1.i(0,a7))
a3=b1.a(a1.i(0,a8))
b0.$2(a7,a2)
b0.$2(a8,a3)
b1=A.u(b2.i(0,a9))
b3=A.u(b3.a(t.i(0,"bonusTile")).i(0,"points"))
A.u(a0.i(0,"eastMultiplier"))
A.aq(a0.i(0,"losersSettleDifferences"))
A.aq(a0.i(0,"drawPayments"))
A.aq(a2.i(0,a9))
A.aq(a3.i(0,a9))
return new A.e2(b1,r,b3,l,j,i)},
ap:function ap(a,b,c){this.c=a
this.a=b
this.b=c},
fQ:function fQ(a){this.a=a},
fR:function fR(a){this.a=a},
d2:function d2(a,b){this.c=a
this.d=b},
c6:function c6(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
d4:function d4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
aJ:function aJ(a,b){this.a=a
this.b=b},
d3:function d3(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.d=c
_.e=d
_.f=e
_.r=f},
e2:function e2(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
e3:function e3(a){this.a=a},
hW(a){var t,s,r,q=B.b.p(Math.abs(a)),p=new A.ba("")
for(t=q.length,s=0,r="";s<t;++s){if(s>0&&B.b.bx(t-s,3)===0)r=p.a=r+","
r+=q[s]
p.a=r}t=a<0?"\u2212":""
return t+p.p(0)},
hH(a){var t,s,r=A.b1(u.c)
for(t=J.L(a);t.k();){s=t.gn().a
if(s!=null)r.j(0,s)}return r},
aO:function aO(a,b){this.a=a
this.b=b},
ej:function ej(a,b,c){this.a=a
this.b=b
this.c=c},
a9:function a9(a,b){this.b=a
this.c=b},
d0:function d0(a,b,c){this.a=a
this.c=b
this.r=c},
e4:function e4(a,b){this.a=a
this.b=b},
eh:function eh(){},
ei:function ei(){},
e6:function e6(a,b,c){this.a=a
this.b=b
this.c=c},
e5:function e5(a,b,c){this.a=a
this.b=b
this.c=c},
e7:function e7(){},
e8:function e8(a){this.a=a},
e9:function e9(a){this.a=a},
ea:function ea(){},
eb:function eb(){},
ec:function ec(){},
ed:function ed(){},
ee:function ee(){},
ef:function ef(){},
eg:function eg(){},
hJ(a,b){var t={}
t.a=null
return new A.ev(t,a,b)},
k0(a,b){var t,s=u.W
s.a(a)
s.a(b)
s=$.dh()
t=s.i(0,a)
t.toString
s=s.i(0,b)
s.toString
return B.b.G(t,s)},
er(a){var t,s,r,q,p=A.I(u.W,u.S)
for(t=a.length,s=0;s<a.length;a.length===t||(0,A.e)(a),++s){r=a[s]
q=p.i(0,r)
p.l(0,r,(q==null?0:q)+1)}return p},
k1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=A.I(u.N,u.l)
for(t=a.$ti,s=new A.az(J.L(a.a),a.b,B.n,t.h("az<1,2>")),r=u.t,t=t.y[1];s.k();){q=s.d
if(q==null)q=t.a(q)
p=A.b([],r)
for(o=$.H(),n=o.length,m=q.a,l=0;l<o.length;o.length===n||(0,A.e)(o),++l){k=m.i(0,o[l])
p.push(48+(k==null?0:k))}j=A.ix(p)
i=h.i(0,j)
if(i==null||q.b.length<i.b.length)h.l(0,j,q)}t=h.$ti.h("aj<2>")
t=A.q(new A.aj(h,t),t.h("d.E"))
return t},
k2(a){var t,s,r,q,p,o,n,m,l,k,j,i=A.I(u.N,u.l)
for(t=a.$ti,s=new A.az(J.L(a.a),a.b,B.n,t.h("az<1,2>")),r=u.t,t=t.y[1];s.k();){q=s.d
if(q==null)q=t.a(q)
p=A.b([],r)
for(o=$.H(),n=o.length,m=q.a,l=0;l<o.length;o.length===n||(0,A.e)(o),++l){k=m.i(0,o[l])
p.push(48+(k==null?0:k))}p=A.ix(p)
o=q.b
n=A.r(o)
m=n.h("Q<1,p>")
o=A.q(new A.Q(o,n.h("p(1)").a(new A.fw()),m),m.h("J.E"))
B.a.aa(o)
i.af(p+"|"+B.a.ca(o),new A.fx(q))}t=i.$ti.h("aj<2>")
j=A.q(new A.aj(i,t),t.h("d.E"))
B.a.H(j,new A.fy())
if(j.length===0)return j
t=A.r(j)
s=t.h("A<1>")
s=A.iy(new A.A(j,t.h("k(1)").a(new A.fz(B.a.gV(j).b.length+2)),s),400,s.h("d.E"))
t=A.q(s,A.l(s).h("d.E"))
return t},
hI(a,b){var t,s,r,q,p,o,n=a.length,m=u.p,l=A.b([],m)
for(t=0;t<=n;++t)l.push(new A.ep(t,n,a).$0())
s=new A.eo(l)
r=s.$2(0,b)
if(r>=1048576)return B.ae
q=A.b([],m)
p=A.P(n,0,!1,u.S)
o=0
for(;;){if(!(o<=2&&q.length<60))break
new A.eq(q,60,r+o,p,n,s,a).$3(0,b,0);++o}return q},
v(a){var t=A.b(a.slice(0),A.r(a))
return new A.en(t)},
w(a,b,c){var t,s=A.b([],u.Q)
for(t=b;t<=c;++t)s.push(new A.f(a,t,null,null))
return s},
fp(){var t,s,r,q=A.b([],u.aB)
for(t=0;t<3;t=s)for(s=t+1,r=s;r<3;++r)q.push(new A.bk(B.c[t],B.c[r]))
return q},
bz(a,b,c){return a.ga3().I(0,new A.ew(b,c))},
c9(a){return a.gah().a8(0,0,new A.fo(),u.S)},
hK(a){return A.c9(a)===14&&a.gah().I(0,new A.fn())},
iv(a,b){return A.c9(a)===b&&a.gah().I(0,new A.fq())&&B.a.L(B.c,new A.fr(a))},
a_:function a_(a,b,c,d,e){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.r=e},
fK:function fK(a,b,c,d,e,f,g,h,i,j){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j},
fM:function fM(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
fJ:function fJ(){},
b8:function b8(){},
j:function j(a,b){this.a=a
this.b=b},
b7:function b7(a,b,c){this.a=a
this.b=b
this.c=c},
fD:function fD(){},
fE:function fE(){},
fF:function fF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fG:function fG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fH:function fH(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fI:function fI(){},
es:function es(){},
et:function et(){},
eu:function eu(){},
fA:function fA(){},
fB:function fB(){},
fC:function fC(a){this.a=a},
ft:function ft(){},
fu:function fu(){},
ev:function ev(a,b,c){this.a=a
this.b=b
this.c=c},
fs:function fs(a,b,c){this.a=a
this.b=b
this.c=c},
fm:function fm(a,b){this.a=a
this.b=b},
fw:function fw(){},
fx:function fx(a){this.a=a},
fy:function fy(){},
fz:function fz(a){this.a=a},
ep:function ep(a,b,c){this.a=a
this.b=b
this.c=c},
eo:function eo(a){this.a=a},
eq:function eq(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
en:function en(a){this.a=a},
em:function em(a){this.a=a},
fv:function fv(a,b){this.a=a
this.b=b},
fl:function fl(a){this.a=a},
eG:function eG(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(a,b,c){this.a=a
this.b=b
this.c=c},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
eB:function eB(a,b,c){this.a=a
this.b=b
this.c=c},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
eD:function eD(a,b){this.a=a
this.b=b},
eA:function eA(a,b,c){this.a=a
this.b=b
this.c=c},
ex:function ex(a,b,c){this.a=a
this.b=b
this.c=c},
ey:function ey(a){this.a=a},
ez:function ez(a){this.a=a},
ew:function ew(a,b){this.a=a
this.b=b},
fo:function fo(){},
fn:function fn(){},
fq:function fq(){},
fr:function fr(a){this.a=a},
fk:function fk(){},
fg:function fg(a,b){this.a=a
this.b=b},
fh:function fh(a,b){this.a=a
this.b=b},
fi:function fi(a){this.a=a},
fj:function fj(a){this.a=a},
eT:function eT(a){this.a=a},
eU:function eU(a){this.a=a},
eS:function eS(a){this.a=a},
eV:function eV(a){this.a=a},
f5:function f5(a){this.a=a},
f9:function f9(a,b,c){this.a=a
this.b=b
this.c=c},
fa:function fa(a){this.a=a},
fb:function fb(){},
fc:function fc(){},
eR:function eR(a){this.a=a},
eI:function eI(a){this.a=a},
eJ:function eJ(a,b){this.a=a
this.b=b},
fd:function fd(){},
eP:function eP(){},
eQ:function eQ(a){this.a=a},
fe:function fe(){},
eO:function eO(a){this.a=a},
eW:function eW(){},
eN:function eN(){},
ff:function ff(){},
eX:function eX(){},
eM:function eM(a){this.a=a},
eY:function eY(){},
eZ:function eZ(){},
eL:function eL(){},
f_:function f_(a){this.a=a},
f0:function f0(a){this.a=a},
f1:function f1(){},
f2:function f2(a){this.a=a},
f3:function f3(a){this.a=a},
f4:function f4(a){this.a=a},
f6:function f6(a){this.a=a},
f7:function f7(a){this.a=a},
eK:function eK(){},
eH:function eH(){},
f8:function f8(a){this.a=a},
k4(a,b){return new A.f(a,b,null,null)},
iA(a){return new A.f(null,null,a,null)},
iz(a){return new A.f(null,null,null,a)},
k5(a){var t,s,r,q,p,o,n=null
for(t=0;t<4;++t){s=B.m[t]
if(s.d===a)return new A.f(n,n,s,n)}for(t=0;t<3;++t){r=B.q[t]
if(r.d===a)return new A.f(n,n,n,r)}q=a.length
if(q===2){if(0>=q)return A.c(a,0)
p=A.jV(a[0],n)
o=new A.A(B.c,u.a2.a(new A.fN(a)),u.gU)
if(p!=null&&p>=1&&p<=9&&!o.gC(0))return new A.f(o.gV(0),p,n,n)}throw A.h(A.hy('Unknown tile code "'+a+'"'))},
z:function z(a,b,c,d,e){var _=this
_.c=a
_.d=b
_.e=c
_.a=d
_.b=e},
am:function am(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
aY:function aY(a,b,c,d){var _=this
_.c=a
_.d=b
_.a=c
_.b=d},
f:function f(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
fN:function fN(a){this.a=a},
bo:function bo(a,b){this.a=a
this.b=b},
hs(a){var t,s,r=$.H().length,q=A.P(r,0,!1,u.S)
for(t=J.L(a);t.k();){s=t.gn()
s=$.dh().i(0,s)
s.toString
if(!(s<r))return A.c(q,s)
B.a.l(q,s,q[s]+1)}return q},
i1(b9,c0,c1,c2,c3,c4,c5,c6,c7,c8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=A.hs(b9),b4=A.hs(c5),b5=A.hs(c3),b6=Math.max(1,18-c7),b7=u.t,b8=A.b([],b7)
for(t=b3.length,s=b4.length,r=b5.length,q=0;q<t;++q){p=b3[q]
if(!(q<s))return A.c(b4,q)
o=b4[q]
if(!(q<r))return A.c(b5,q)
b8.push(Math.max(0,4-p-o-b5[q]))}n=new A.hp(c0,b3,c3,c6)
m=n.$0()
if(m>0)return new A.a0(1,m,0,0,b6,B.i,0,1,A.P(b6,1,!1,u.i),0,0,0,c8,null)
b7=A.b([],b7)
for(q=0;q<t;++q){l=0
for(;;){if(!(q<b8.length))return A.c(b8,q)
if(!(l<b8[q]))break
b7.push(q);++l}}k=A.b([],u.Q)
for(j=0,q=0;q<t;++q){if(!(q<b8.length))return A.c(b8,q)
if(b8[q]>0&&c0.aV(q,c6)>0){s=$.H()
if(!(q<s.length))return A.c(s,q)
B.a.j(k,s[q])
if(!(q<b8.length))return A.c(b8,q)
j+=b8[q]}}i=Math.min(4*b6,b7.length)
b8=u.eQ
t=A.b([],b8)
for(q=0;q<b6;++q)t.push(Math.pow(0.94,q))
h=new A.h6()
h.bA(1872)
g=A.P(b6,0,!1,u.i)
for(f=0,e=0,d=0,c=0,b=0,a=0,a0=0;a0<c4;++a0){for(a1=0;a1<i;++a1){a2=a1+h.cd(b7.length-a1)
s=b7.length
if(!(a1<s))return A.c(b7,a1)
a3=b7[a1]
if(!(a2>=0&&a2<s))return A.c(b7,a2)
b7[a1]=b7[a2]
b7[a2]=a3}n.$0()
A:{for(a4=c6,a5=0,a6=0;a6<b6;++a6){a1=4*a6
if(a1>=i)break
if(!(a1<b7.length))return A.c(b7,a1)
a5=c0.ai(b7[a1],a4)
if(a5>0)break
s=a6>=c2
a7=1
for(;;){if(!(a7<=3&&a1+a7<i))break
r=a1+a7
if(!(r<b7.length))return A.c(b7,r)
a3=b7[r]
a5=c0.aV(a3,a4)
if(a5>0){a8=!0
break A}r=!1
if(s)if(!c0.bt(a3)){if(a7===3)r=c0.aT(a3)}else r=!0
if(r){c0.ai(a3,!0)
a4=!0}++a7}a9=c0.bo(a4)
if(a9>0){if(!(a6<t.length))return A.c(t,a6)
s=t[a6]*0.06
b+=s
a+=s*a9}}a8=!1}if(a5>0){if(!(a6<t.length))return A.c(t,a6)
s=t[a6]
f+=s
e+=s*a5
if(!(a6<b6))return A.c(g,a6)
B.a.l(g,a6,g[a6]+s);++d
if(a8)++c}}b0=A.b([],b8)
for(b1=0,b2=0;b2<b6;++b2){b1+=g[b2]
B.a.j(b0,b1/c4)}B.a.H(k,new A.hq())
b8=d===0?0:c/d
return new A.a0(f/c4,(e+a)/c4,b/c4,a/c4,b6,k,j,d/c4,b0,b8,i,b7.length,c8,null)},
ic(a,b,c,d){var t,s,r,q,p,o,n,m,l,k,j,i,h,g=A.b([],u.bE)
for(t=J.L(a);t.k();)g.push(new Int16Array(A.hR(A.hs(t.gn()))))
s=$.H().length
t=u.L
r=J.hA(s,t)
for(q=u.t,p=0;p<s;++p)r[p]=A.b([],q)
s=$.H().length
o=J.hA(s,t)
for(p=0;p<s;++p)o[p]=A.b([],q)
for(n=0;n<g.length;++n){m=0
for(;;){if(!(n<g.length))return A.c(g,n)
t=g[n]
if(!(m<t.length))break
if(t[m]>0){if(!(m<r.length))return A.c(r,m)
B.a.j(r[m],n)
if(!(m<o.length))return A.c(o,m)
t=o[m]
if(!(n<g.length))return A.c(g,n)
q=g[n]
if(!(m<q.length))return A.c(q,m)
B.a.j(t,q[m])}++m}}t=A.b([],u.eu)
for(q=r.length,p=0;p<q;++p)t.push(new Int32Array(A.hR(r[p])))
q=A.b([],u.aV)
for(l=o.length,p=0;p<l;++p)q.push(new Int8Array(A.hR(o[p])))
l=$.H()
k=u.S
j=A.P(l.length,0,!1,k)
k=A.P(l.length,0,!1,k)
l=new Int32Array(16)
i=new Int32Array(16)
h=g.length
return new A.cE(g,t,q,d,c,b,j,k,new Int32Array(h),l,i)},
jJ(a,b){var t,s,r=a.length,q=b.length
if(r!==q)return!1
for(t=0;t<r;++t){s=a[t]
if(!(t<q))return A.c(b,t)
if(s!==b[t])return!1}return!0},
bq:function bq(a,b){this.a=a
this.b=b},
a0:function a0(a,b,c,d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n},
bs:function bs(){},
hp:function hp(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hq:function hq(){},
cE:function cE(a,b,c,d,e,f,g,h,i,j,k){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=0
_.Q=null
_.as=$
_.at=k
_.ay=_.ax=0},
dm:function dm(){},
ln(){var t,s,r={}
r.a=null
t=A.hb(v.G.self)
r=new A.hm(r,new A.hn())
if(typeof r=="function")A.at(A.dj("Attempting to rewrap a JS function."))
s=function(a,b){return function(c){return a(b,c,arguments.length)}}(A.kC,r)
s[$.i3()]=r
t.onmessage=s},
hn:function hn(){},
hm:function hm(a,b){this.a=a
this.b=b},
jb(a){return v.mangledGlobalNames[a]},
lr(a){throw A.R(A.jN(a),new Error())},
au(){throw A.R(A.jO(""),new Error())},
kC(a,b,c){u.Z.a(a)
if(A.u(c)>=1)return a.$1(b)
return a.$0()}},B={}
var w=[A,J,B]
var $={}
A.hB.prototype={}
J.cH.prototype={
Y(a,b){return a===b},
gF(a){return A.cX(a)},
p(a){return"Instance of '"+A.cY(a)+"'"},
gE(a){return A.aH(A.hS(this))}}
J.cJ.prototype={
p(a){return String(a)},
gF(a){return a?519018:218159},
gE(a){return A.aH(u.y)},
$iB:1,
$ik:1}
J.bS.prototype={
Y(a,b){return null==b},
p(a){return"null"},
gF(a){return 0},
$iB:1}
J.bU.prototype={$iF:1}
J.aL.prototype={
gF(a){return 0},
p(a){return String(a)}}
J.cW.prototype={}
J.bB.prototype={}
J.aK.prototype={
p(a){var t=a[$.jd()]
if(t==null)t=a[$.i3()]
if(t==null)return this.by(a)
return"JavaScript function for "+J.aI(t)},
$iaA:1}
J.bT.prototype={
gF(a){return 0},
p(a){return String(a)}}
J.bV.prototype={
gF(a){return 0},
p(a){return String(a)}}
J.n.prototype={
ar(a,b){return new A.aw(a,A.r(a).h("@<1>").B(b).h("aw<1,2>"))},
j(a,b){A.r(a).c.a(b)
a.$flags&1&&A.ab(a,29)
a.push(b)},
ak(a,b,c){var t,s,r
A.r(a).h("d<1>").a(c)
a.$flags&2&&A.ab(a,"setAll")
t=a.length
if(b>t)A.at(A.ao(b,0,t,"index",null))
for(t=J.L(c);t.k();b=r){s=t.gn()
r=b+1
if(!(b<a.length))return A.c(a,b)
a[b]=s}},
bm(a,b,c){var t=A.r(a)
return new A.ay(a,t.B(c).h("d<1>(2)").a(b),t.h("@<1>").B(c).h("ay<1,2>"))},
A(a,b){var t
A.r(a).h("d<1>").a(b)
a.$flags&1&&A.ab(a,"addAll",2)
if(Array.isArray(b)){this.bC(a,b)
return}for(t=J.L(b);t.k();)a.push(t.gn())},
bC(a,b){var t,s
u.b.a(b)
t=b.length
if(t===0)return
if(a===b)throw A.h(A.M(a))
for(s=0;s<t;++s)a.push(b[s])},
c1(a){a.$flags&1&&A.ab(a,"clear","clear")
a.length=0},
aR(a,b,c){var t=A.r(a)
return new A.Q(a,t.B(c).h("1(2)").a(b),t.h("@<1>").B(c).h("Q<1,2>"))},
S(a,b){var t,s=A.P(a.length,"",!1,u.N)
for(t=0;t<a.length;++t)this.l(s,t,A.x(a[t]))
return s.join(b)},
ca(a){return this.S(a,"")},
R(a,b){return A.cb(a,b,null,A.r(a).c)},
ag(a,b){var t,s,r
A.r(a).h("1(1,1)").a(b)
t=a.length
if(t===0)throw A.h(A.aB())
if(0>=t)return A.c(a,0)
s=a[0]
for(r=1;r<t;++r){s=b.$2(s,a[r])
if(t!==a.length)throw A.h(A.M(a))}return s},
a8(a,b,c,d){var t,s,r
d.a(b)
A.r(a).B(d).h("1(1,2)").a(c)
t=a.length
for(s=b,r=0;r<t;++r){s=c.$2(s,a[r])
if(a.length!==t)throw A.h(A.M(a))}return s},
a7(a,b,c){var t,s,r,q=A.r(a)
q.h("k(1)").a(b)
q.h("1()?").a(c)
t=a.length
for(s=0;s<t;++s){r=a[s]
if(b.$1(r))return r
if(a.length!==t)throw A.h(A.M(a))}if(c!=null)return c.$0()
throw A.h(A.aB())},
aA(a,b){return this.a7(a,b,null)},
D(a,b){if(!(b>=0&&b<a.length))return A.c(a,b)
return a[b]},
gV(a){if(a.length>0)return a[0]
throw A.h(A.aB())},
gcc(a){var t=a.length
if(t>0)return a[t-1]
throw A.h(A.aB())},
P(a,b,c,d,e){var t,s,r,q
A.r(a).h("d<1>").a(d)
a.$flags&2&&A.ab(a,5)
A.cZ(b,c,a.length)
t=c-b
if(t===0)return
A.Z(e,"skipCount")
s=A.l(d)
s=A.cx(J.hw(d.a,e),s.c,s.y[1])
s=A.q(s,A.l(s).h("d.E"))
s.$flags=1
r=s
if(t>r.length)throw A.h(A.id())
if(0<b)for(q=t-1;q>=0;--q){if(!(q>=0&&q<r.length))return A.c(r,q)
a[b+q]=r[q]}else for(q=0;q<t;++q){if(!(q>=0&&q<r.length))return A.c(r,q)
a[b+q]=r[q]}},
az(a,b,c,d){var t,s,r=A.r(a)
r.h("1?").a(d)
a.$flags&2&&A.ab(a,"fillRange")
A.cZ(b,c,a.length)
t=d==null?r.c.a(d):d
for(s=b;s<c;++s)a[s]=t},
L(a,b){var t,s
A.r(a).h("k(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(b.$1(a[s]))return!0
if(a.length!==t)throw A.h(A.M(a))}return!1},
I(a,b){var t,s
A.r(a).h("k(1)").a(b)
t=a.length
for(s=0;s<t;++s){if(!b.$1(a[s]))return!1
if(a.length!==t)throw A.h(A.M(a))}return!0},
H(a,b){var t,s,r,q,p,o=A.r(a)
o.h("a(1,1)?").a(b)
a.$flags&2&&A.ab(a,"sort")
t=a.length
if(t<2)return
if(b==null)b=J.kM()
if(t===2){s=a[0]
r=a[1]
o=b.$2(s,r)
if(typeof o!=="number")return o.cs()
if(o>0){a[0]=r
a[1]=s}return}q=0
if(o.c.b(null))for(p=0;p<a.length;++p)if(a[p]===void 0){a[p]=null;++q}a.sort(A.l7(b,2))
if(q>0)this.bN(a,q)},
aa(a){return this.H(a,null)},
bN(a,b){var t,s=a.length
for(;t=s-1,s>0;s=t)if(a[t]===null){a[t]=void 0;--b
if(b===0)break}},
bp(a,b){var t,s=a.length
if(0>=s)return-1
for(t=0;t<s;++t){if(!(t<a.length))return A.c(a,t)
if(J.aU(a[t],b))return t}return-1},
a2(a,b){var t
for(t=0;t<a.length;++t)if(J.aU(a[t],b))return!0
return!1},
gC(a){return a.length===0},
gX(a){return a.length!==0},
p(a){return A.hz(a,"[","]")},
J(a,b){var t=A.b(a.slice(0),A.r(a))
return t},
a1(a){return this.J(a,!0)},
gt(a){return new J.aV(a,a.length,A.r(a).h("aV<1>"))},
gF(a){return A.cX(a)},
gm(a){return a.length},
i(a,b){if(!(b>=0&&b<a.length))throw A.h(A.hf(a,b))
return a[b]},
l(a,b,c){A.r(a).c.a(c)
a.$flags&2&&A.ab(a)
if(!(b>=0&&b<a.length))throw A.h(A.hf(a,b))
a[b]=c},
$iS:1,
$im:1,
$id:1,
$ii:1}
J.cI.prototype={
cn(a){var t,s,r
if(!Array.isArray(a))return null
t=a.$flags|0
if((t&4)!==0)s="const, "
else if((t&2)!==0)s="unmodifiable, "
else s=(t&1)!==0?"fixed, ":""
r="Instance of '"+A.cY(a)+"'"
if(s==="")return r
return r+" ("+s+"length: "+a.length+")"}}
J.dw.prototype={}
J.aV.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=r.length
if(s.b!==q){r=A.e(r)
throw A.h(r)}t=s.c
if(t>=q){s.d=null
return!1}s.d=r[t]
s.c=t+1
return!0},
$iC:1}
J.bv.prototype={
G(a,b){var t
A.iT(b)
if(a<b)return-1
else if(a>b)return 1
else if(a===b){if(a===0){t=this.gaQ(b)
if(this.gaQ(a)===t)return 0
if(this.gaQ(a))return-1
return 1}return 0}else if(isNaN(a)){if(isNaN(b))return 0
return 1}else return-1},
gaQ(a){return a===0?1/a<0:a<0},
p(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gF(a){var t,s,r,q,p=a|0
if(a===p)return p&536870911
t=Math.abs(a)
s=Math.log(t)/0.6931471805599453|0
r=Math.pow(2,s)
q=t<1?t/r:r/t
return((q*9007199254740992|0)+(q*3542243181176521|0))*599197+s*1259&536870911},
bx(a,b){var t=a%b
if(t===0)return 0
if(t>0)return t
return t+b},
N(a,b){return(a|0)===a?a/b|0:this.bW(a,b)},
bW(a,b){var t=a/b
if(t>=-2147483648&&t<=2147483647)return t|0
if(t>0){if(t!==1/0)return Math.floor(t)}else if(t>-1/0)return Math.ceil(t)
throw A.h(A.hM("Result of truncating division is "+A.x(t)+": "+A.x(a)+" ~/ "+b))},
bS(a,b){return b>31?0:a<<b>>>0},
aM(a,b){var t
if(a>0)t=this.bT(a,b)
else{t=b>31?31:b
t=a>>t>>>0}return t},
bT(a,b){return b>31?0:a>>>b},
gE(a){return A.aH(u.H)},
$iax:1,
$it:1,
$iW:1}
J.bR.prototype={
gE(a){return A.aH(u.S)},
$iB:1,
$ia:1}
J.cK.prototype={
gE(a){return A.aH(u.i)},
$iB:1}
J.b_.prototype={
ab(a,b,c){return a.substring(b,A.cZ(b,c,a.length))},
am(a,b){return this.ab(a,b,null)},
G(a,b){var t
A.y(b)
if(a===b)t=0
else t=a<b?-1:1
return t},
p(a){return a},
gF(a){var t,s,r
for(t=a.length,s=0,r=0;r<t;++r){s=s+a.charCodeAt(r)&536870911
s=s+((s&524287)<<10)&536870911
s^=s>>6}s=s+((s&67108863)<<3)&536870911
s^=s>>11
return s+((s&16383)<<15)&536870911},
gE(a){return A.aH(u.N)},
gm(a){return a.length},
$iS:1,
$iB:1,
$iax:1,
$ip:1}
A.aQ.prototype={
gt(a){return new A.bJ(J.L(this.gZ()),A.l(this).h("bJ<1,2>"))},
gm(a){return J.a5(this.gZ())},
gC(a){return J.i4(this.gZ())},
gX(a){return J.jt(this.gZ())},
R(a,b){var t=A.l(this)
return A.cx(J.hw(this.gZ(),b),t.c,t.y[1])},
D(a,b){return A.l(this).y[1].a(J.di(this.gZ(),b))},
p(a){return J.aI(this.gZ())}}
A.bJ.prototype={
k(){return this.a.k()},
gn(){return this.$ti.y[1].a(this.a.gn())},
$iC:1}
A.aW.prototype={
gZ(){return this.a}}
A.cg.prototype={$im:1}
A.cf.prototype={
i(a,b){return this.$ti.y[1].a(J.hu(this.a,b))},
l(a,b,c){var t=this.$ti
J.jp(this.a,b,t.c.a(t.y[1].a(c)))},
P(a,b,c,d,e){var t=this.$ti
J.jw(this.a,b,c,A.cx(t.h("d<2>").a(d),t.y[1],t.c),e)},
al(a,b,c,d){return this.P(0,b,c,d,0)},
$im:1,
$ii:1}
A.aw.prototype={
ar(a,b){return new A.aw(this.a,this.$ti.h("@<1>").B(b).h("aw<1,2>"))},
gZ(){return this.a}}
A.aX.prototype={
au(a,b,c){return new A.aX(this.a,this.$ti.h("@<1,2>").B(b).B(c).h("aX<1,2,3,4>"))},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
a0(a,b){return this.$ti.h("4?").a(this.a.a0(0,b))},
W(a,b){this.a.W(0,new A.dk(this,this.$ti.h("~(3,4)").a(b)))},
gO(){var t=this.$ti
return A.cx(this.a.gO(),t.c,t.y[2])},
gm(a){var t=this.a
return t.gm(t)},
gC(a){var t=this.a
return t.gC(t)}}
A.dk.prototype={
$2(a,b){var t=this.a.$ti
t.c.a(a)
t.y[1].a(b)
this.b.$2(t.y[2].a(a),t.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.bX.prototype={
p(a){return"LateInitializationError: "+this.a}}
A.ek.prototype={}
A.m.prototype={}
A.J.prototype={
gt(a){var t=this
return new A.K(t,t.gm(t),A.l(t).h("K<J.E>"))},
gC(a){return this.gm(this)===0},
S(a,b){var t,s,r,q=this,p=q.gm(q)
if(b.length!==0){if(p===0)return""
t=A.x(q.D(0,0))
if(p!==q.gm(q))throw A.h(A.M(q))
for(s=t,r=1;r<p;++r){s=s+b+A.x(q.D(0,r))
if(p!==q.gm(q))throw A.h(A.M(q))}return s.charCodeAt(0)==0?s:s}else{for(r=0,s="";r<p;++r){s+=A.x(q.D(0,r))
if(p!==q.gm(q))throw A.h(A.M(q))}return s.charCodeAt(0)==0?s:s}},
ag(a,b){var t,s,r,q=this
A.l(q).h("J.E(J.E,J.E)").a(b)
t=q.gm(q)
if(t===0)throw A.h(A.aB())
s=q.D(0,0)
for(r=1;r<t;++r){s=b.$2(s,q.D(0,r))
if(t!==q.gm(q))throw A.h(A.M(q))}return s},
R(a,b){return A.cb(this,b,null,A.l(this).h("J.E"))},
J(a,b){var t=A.q(this,A.l(this).h("J.E"))
return t},
a1(a){return this.J(0,!0)}}
A.bb.prototype={
bz(a,b,c,d){var t,s=this.b
A.Z(s,"start")
t=this.c
if(t!=null){A.Z(t,"end")
if(s>t)throw A.h(A.ao(s,0,t,"start",null))}},
gbG(){var t=J.a5(this.a),s=this.c
if(s==null||s>t)return t
return s},
gbU(){var t=J.a5(this.a),s=this.b
if(s>t)return t
return s},
gm(a){var t,s=J.a5(this.a),r=this.b
if(r>=s)return 0
t=this.c
if(t==null||t>=s)return s-r
return t-r},
D(a,b){var t=this,s=t.gbU()+b
if(b<0||s>=t.gbG())throw A.h(A.dr(b,t.gm(0),t,"index"))
return J.di(t.a,s)},
R(a,b){var t,s,r=this
A.Z(b,"count")
t=r.b+b
s=r.c
if(s!=null&&t>=s)return new A.bP(r.$ti.h("bP<1>"))
return A.cb(r.a,t,s,r.$ti.c)},
J(a,b){var t,s,r,q=this,p=q.b,o=q.a,n=J.ar(o),m=n.gm(o),l=q.c
if(l!=null&&l<m)m=l
t=m-p
if(t<=0){o=q.$ti.c
return b?J.dv(0,o):J.ie(0,o)}s=A.P(t,n.D(o,p),b,q.$ti.c)
for(r=1;r<t;++r){B.a.l(s,r,n.D(o,p+r))
if(n.gm(o)<m)throw A.h(A.M(q))}return s},
a1(a){return this.J(0,!0)}}
A.K.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t,s=this,r=s.a,q=J.ar(r),p=q.gm(r)
if(s.b!==p)throw A.h(A.M(r))
t=s.c
if(t>=p){s.d=null
return!1}s.d=q.D(r,t);++s.c
return!0},
$iC:1}
A.b2.prototype={
gt(a){return new A.c0(J.L(this.a),this.b,A.l(this).h("c0<1,2>"))},
gm(a){return J.a5(this.a)},
gC(a){return J.i4(this.a)},
D(a,b){return this.b.$1(J.di(this.a,b))}}
A.aZ.prototype={$im:1}
A.c0.prototype={
k(){var t=this,s=t.b
if(s.k()){t.a=t.c.$1(s.gn())
return!0}t.a=null
return!1},
gn(){var t=this.a
return t==null?this.$ti.y[1].a(t):t},
$iC:1}
A.Q.prototype={
gm(a){return J.a5(this.a)},
D(a,b){return this.b.$1(J.di(this.a,b))}}
A.A.prototype={
gt(a){return new A.bd(J.L(this.a),this.b,this.$ti.h("bd<1>"))}}
A.bd.prototype={
k(){var t,s
for(t=this.a,s=this.b;t.k();)if(s.$1(t.gn()))return!0
return!1},
gn(){return this.a.gn()},
$iC:1}
A.ay.prototype={
gt(a){return new A.az(J.L(this.a),this.b,B.n,this.$ti.h("az<1,2>"))}}
A.az.prototype={
gn(){var t=this.d
return t==null?this.$ti.y[1].a(t):t},
k(){var t,s,r=this,q=r.c
if(q==null)return!1
for(t=r.a,s=r.b;!q.k();){r.d=null
if(t.k()){r.c=null
q=J.L(s.$1(t.gn()))
r.c=q}else return!1}r.d=r.c.gn()
return!0},
$iC:1}
A.bc.prototype={
gt(a){var t=this.a
return new A.cc(t.gt(t),this.b,A.l(this).h("cc<1>"))}}
A.bO.prototype={
gm(a){var t=this.a,s=t.gm(t)
t=this.b
if(s>t)return t
return s},
$im:1}
A.cc.prototype={
k(){if(--this.b>=0)return this.a.k()
this.b=-1
return!1},
gn(){if(this.b<0){this.$ti.c.a(null)
return null}return this.a.gn()},
$iC:1}
A.aD.prototype={
R(a,b){A.ct(b,"count",u.S)
A.Z(b,"count")
return new A.aD(this.a,this.b+b,A.l(this).h("aD<1>"))},
gt(a){var t=this.a
return new A.c8(t.gt(t),this.b,A.l(this).h("c8<1>"))}}
A.br.prototype={
gm(a){var t=this.a,s=t.gm(t)-this.b
if(s>=0)return s
return 0},
R(a,b){A.ct(b,"count",u.S)
A.Z(b,"count")
return new A.br(this.a,this.b+b,this.$ti)},
$im:1}
A.c8.prototype={
k(){var t,s
for(t=this.a,s=0;s<this.b;++s)t.k()
this.b=0
return t.k()},
gn(){return this.a.gn()},
$iC:1}
A.bP.prototype={
gt(a){return B.n},
gC(a){return!0},
gm(a){return 0},
D(a,b){throw A.h(A.ao(b,0,0,"index",null))},
R(a,b){A.Z(b,"count")
return this},
J(a,b){var t=J.dv(0,this.$ti.c)
return t},
a1(a){return this.J(0,!0)}}
A.bQ.prototype={
k(){return!1},
gn(){throw A.h(A.aB())},
$iC:1}
A.Y.prototype={}
A.cr.prototype={}
A.bk.prototype={$r:"+(1,2)",$s:1}
A.bK.prototype={
au(a,b,c){var t=A.l(this)
return A.ij(this,t.c,t.y[1],b,c)},
gC(a){return this.gm(this)===0},
p(a){return A.hE(this)},
a0(a,b){A.jG()},
ga3(){return new A.aR(this.c5(),A.l(this).h("aR<T<1,2>>"))},
c5(){var t=this
return function(){var s=0,r=1,q=[],p,o,n,m,l
return function $async$ga3(a,b,c){if(b===1){q.push(c)
s=r}for(;;)switch(s){case 0:p=t.gO(),p=p.gt(p),o=A.l(t),n=o.y[1],o=o.h("T<1,2>")
case 2:if(!p.k()){s=3
break}m=p.gn()
l=t.i(0,m)
s=4
return a.b=new A.T(m,l==null?n.a(l):l,o),1
case 4:s=2
break
case 3:return 0
case 1:return a.c=q.at(-1),3}}}},
$iN:1}
A.bM.prototype={
gm(a){return this.b.length},
gb6(){var t=this.$keys
if(t==null){t=Object.keys(this.a)
this.$keys=t}return t},
a6(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.a6(b))return null
return this.b[this.a[b]]},
W(a,b){var t,s,r,q
this.$ti.h("~(1,2)").a(b)
t=this.gb6()
s=this.b
for(r=t.length,q=0;q<r;++q)b.$2(t[q],s[q])},
gO(){return new A.be(this.gb6(),this.$ti.h("be<1>"))},
gah(){return new A.be(this.b,this.$ti.h("be<2>"))}}
A.be.prototype={
gm(a){return this.a.length},
gC(a){return 0===this.a.length},
gX(a){return 0!==this.a.length},
gt(a){var t=this.a
return new A.bf(t,t.length,this.$ti.h("bf<1>"))}}
A.bf.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c
if(s>=t.b){t.d=null
return!1}t.d=t.a[s]
t.c=s+1
return!0},
$iC:1}
A.bL.prototype={
j(a,b){A.l(this).c.a(b)
A.ia()},
A(a,b){A.l(this).h("d<1>").a(b)
A.ia()}}
A.bN.prototype={
gm(a){return this.b},
gC(a){return this.b===0},
gX(a){return this.b!==0},
gt(a){var t,s=this,r=s.$keys
if(r==null){r=Object.keys(s.a)
s.$keys=r}t=r
return new A.bf(t,t.length,s.$ti.h("bf<1>"))}}
A.cG.prototype={
Y(a,b){if(b==null)return!1
return b instanceof A.bu&&this.a.Y(0,b.a)&&A.hY(this)===A.hY(b)},
gF(a){return A.hF(this.a,A.hY(this),B.l,B.l)},
p(a){var t=B.a.S([A.aH(this.$ti.c)],", ")
return this.a.p(0)+" with "+("<"+t+">")}}
A.bu.prototype={
$2(a,b){return this.a.$1$2(a,b,this.$ti.y[0])},
$S(){return A.lk(A.he(this.a),this.$ti)}}
A.c7.prototype={}
A.fO.prototype={
T(a){var t,s,r=this,q=new RegExp(r.a).exec(a)
if(q==null)return null
t=Object.create(null)
s=r.b
if(s!==-1)t.arguments=q[s+1]
s=r.c
if(s!==-1)t.argumentsExpr=q[s+1]
s=r.d
if(s!==-1)t.expr=q[s+1]
s=r.e
if(s!==-1)t.method=q[s+1]
s=r.f
if(s!==-1)t.receiver=q[s+1]
return t}}
A.c5.prototype={
p(a){return"Null check operator used on a null value"}}
A.cL.prototype={
p(a){var t,s=this,r="NoSuchMethodError: method not found: '",q=s.b
if(q==null)return"NoSuchMethodError: "+s.a
t=s.c
if(t==null)return r+q+"' ("+s.a+")"
return r+q+"' on '"+t+"' ("+s.a+")"}}
A.d8.prototype={
p(a){var t=this.a
return t.length===0?"Error":"Error: "+t}}
A.dD.prototype={
p(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.X.prototype={
p(a){var t=this.constructor,s=t==null?null:t.name
return"Closure '"+A.jc(s==null?"unknown":s)+"'"},
$iaA:1,
gcr(){return this},
$C:"$1",
$R:1,
$D:null}
A.cy.prototype={$C:"$0",$R:0}
A.cz.prototype={$C:"$2",$R:2}
A.d6.prototype={}
A.d5.prototype={
p(a){var t=this.$static_name
if(t==null)return"Closure of unknown static method"
return"Closure '"+A.jc(t)+"'"}}
A.bp.prototype={
Y(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bp))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.j8(this.a)^A.cX(this.$_target))>>>0},
p(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.cY(this.a)+"'")}}
A.d_.prototype={
p(a){return"RuntimeError: "+this.a}}
A.aC.prototype={
gm(a){return this.a},
gC(a){return this.a===0},
gO(){return new A.ai(this,A.l(this).h("ai<1>"))},
gah(){return new A.aj(this,A.l(this).h("aj<2>"))},
ga3(){return new A.a7(this,A.l(this).h("a7<1,2>"))},
a6(a){var t,s
if(typeof a=="string"){t=this.b
if(t==null)return!1
return t[a]!=null}else if(typeof a=="number"&&(a&0x3fffffff)===a){s=this.c
if(s==null)return!1
return s[a]!=null}else return this.c6(a)},
c6(a){var t=this.d
if(t==null)return!1
return this.aB(this.b4(t,a),a)>=0},
A(a,b){A.l(this).h("N<1,2>").a(b).W(0,new A.dx(this))},
i(a,b){var t,s,r,q,p=null
if(typeof b=="string"){t=this.b
if(t==null)return p
s=t[b]
r=s==null?p:s.b
return r}else if(typeof b=="number"&&(b&0x3fffffff)===b){q=this.c
if(q==null)return p
s=q[b]
r=s==null?p:s.b
return r}else return this.c7(b)},
c7(a){var t,s,r=this.d
if(r==null)return null
t=this.b4(r,a)
s=this.aB(t,a)
if(s<0)return null
return t[s].b},
l(a,b,c){var t,s,r=this,q=A.l(r)
q.c.a(b)
q.y[1].a(c)
if(typeof b=="string"){t=r.b
r.aZ(t==null?r.b=r.aK():t,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){s=r.c
r.aZ(s==null?r.c=r.aK():s,b,c)}else r.c9(b,c)},
c9(a,b){var t,s,r,q,p=this,o=A.l(p)
o.c.a(a)
o.y[1].a(b)
t=p.d
if(t==null)t=p.d=p.aK()
s=p.aO(a)
r=t[s]
if(r==null)t[s]=[p.aL(a,b)]
else{q=p.aB(r,a)
if(q>=0)r[q].b=b
else r.push(p.aL(a,b))}},
af(a,b){var t,s,r=this,q=A.l(r)
q.c.a(a)
q.h("2()").a(b)
if(r.a6(a)){t=r.i(0,a)
return t==null?q.y[1].a(t):t}s=b.$0()
r.l(0,a,s)
return s},
a0(a,b){var t=this
if(typeof b=="string")return t.bc(t.b,b)
else if(typeof b=="number"&&(b&0x3fffffff)===b)return t.bc(t.c,b)
else return t.c8(b)},
c8(a){var t,s,r,q,p=this,o=p.d
if(o==null)return null
t=p.aO(a)
s=o[t]
r=p.aB(s,a)
if(r<0)return null
q=s.splice(r,1)[0]
p.bj(q)
if(s.length===0)delete o[t]
return q.b},
W(a,b){var t,s,r=this
A.l(r).h("~(1,2)").a(b)
t=r.e
s=r.r
while(t!=null){b.$2(t.a,t.b)
if(s!==r.r)throw A.h(A.M(r))
t=t.c}},
aZ(a,b,c){var t,s=A.l(this)
s.c.a(b)
s.y[1].a(c)
t=a[b]
if(t==null)a[b]=this.aL(b,c)
else t.b=c},
bc(a,b){var t
if(a==null)return null
t=a[b]
if(t==null)return null
this.bj(t)
delete a[b]
return t.b},
b7(){this.r=this.r+1&1073741823},
aL(a,b){var t=this,s=A.l(t),r=new A.dB(s.c.a(a),s.y[1].a(b))
if(t.e==null)t.e=t.f=r
else{s=t.f
s.toString
r.d=s
t.f=s.c=r}++t.a
t.b7()
return r},
bj(a){var t=this,s=a.d,r=a.c
if(s==null)t.e=r
else s.c=r
if(r==null)t.f=s
else r.d=s;--t.a
t.b7()},
aO(a){return J.ac(a)&1073741823},
b4(a,b){return a[this.aO(b)]},
aB(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aU(a[s].a,b))return s
return-1},
p(a){return A.hE(this)},
aK(){var t=Object.create(null)
t["<non-identifier-key>"]=t
delete t["<non-identifier-key>"]
return t},
$iih:1}
A.dx.prototype={
$2(a,b){var t=this.a,s=A.l(t)
t.l(0,s.c.a(a),s.y[1].a(b))},
$S(){return A.l(this.a).h("~(1,2)")}}
A.dB.prototype={}
A.ai.prototype={
gm(a){return this.a.a},
gC(a){return this.a.a===0},
gt(a){var t=this.a
return new A.bZ(t,t.r,t.e,this.$ti.h("bZ<1>"))}}
A.bZ.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.M(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.a
s.c=t.c
return!0}},
$iC:1}
A.aj.prototype={
gm(a){return this.a.a},
gC(a){return this.a.a===0},
gt(a){var t=this.a
return new A.c_(t,t.r,t.e,this.$ti.h("c_<1>"))}}
A.c_.prototype={
gn(){return this.d},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.M(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=t.b
s.c=t.c
return!0}},
$iC:1}
A.a7.prototype={
gm(a){return this.a.a},
gC(a){return this.a.a===0},
gt(a){var t=this.a
return new A.bY(t,t.r,t.e,this.$ti.h("bY<1,2>"))}}
A.bY.prototype={
gn(){var t=this.d
t.toString
return t},
k(){var t,s=this,r=s.a
if(s.b!==r.r)throw A.h(A.M(r))
t=s.c
if(t==null){s.d=null
return!1}else{s.d=new A.T(t.a,t.b,s.$ti.h("T<1,2>"))
s.c=t.c
return!0}},
$iC:1}
A.hi.prototype={
$1(a){return this.a(a)},
$S:21}
A.hj.prototype={
$2(a,b){return this.a(a,b)},
$S:56}
A.hk.prototype={
$1(a){return this.a(A.y(a))},
$S:54}
A.bj.prototype={
p(a){return this.bi(!1)},
bi(a){var t,s,r,q,p,o=this.bH(),n=this.b5(),m=(a?"Record ":"")+"("
for(t=o.length,s="",r=0;r<t;++r,s=", "){m+=s
q=o[r]
if(typeof q=="string")m=m+q+": "
if(!(r<n.length))return A.c(n,r)
p=n[r]
m=a?m+A.is(p):m+A.x(p)}m+=")"
return m.charCodeAt(0)==0?m:m},
bH(){var t,s=this.$s
while($.h7.length<=s)B.a.j($.h7,null)
t=$.h7[s]
if(t==null){t=this.bE()
B.a.l($.h7,s,t)}return t},
bE(){var t,s,r,q=this.$r,p=q.indexOf("("),o=q.substring(1,p),n=q.substring(p),m=n==="()"?0:n.replace(/[^,]/g,"").length+1,l=u.D,k=J.hA(m,l)
for(t=0;t<m;++t)k[t]=t
if(o!==""){s=o.split(",")
t=s.length
for(r=m;t>0;){--r;--t
B.a.l(k,r,s[t])}}k=A.jQ(k,!1,l)
k.$flags=3
return k}}
A.bD.prototype={
b5(){return[this.a,this.b]},
Y(a,b){if(b==null)return!1
return b instanceof A.bD&&this.$s===b.$s&&J.aU(this.a,b.a)&&J.aU(this.b,b.b)},
gF(a){return A.hF(this.$s,this.a,this.b,B.l)}}
A.bx.prototype={
gE(a){return B.as},
$iB:1}
A.c3.prototype={
bJ(a,b,c,d){var t=A.ao(b,0,c,d,null)
throw A.h(t)},
b0(a,b,c,d){if(b>>>0!==b||b>c)this.bJ(a,b,c,d)}}
A.cO.prototype={
gE(a){return B.at},
$iB:1}
A.U.prototype={
gm(a){return a.length},
bQ(a,b,c,d,e){var t,s,r=a.length
this.b0(a,b,r,"start")
this.b0(a,c,r,"end")
if(b>c)throw A.h(A.ao(b,0,c,null,null))
t=c-b
s=d.length
if(s-e<t)throw A.h(A.b9("Not enough elements"))
if(e!==0||s!==t)d=d.subarray(e,e+t)
a.set(d,b)},
$iS:1,
$ia6:1}
A.c2.prototype={
i(a,b){A.aG(b,a,a.length)
return a[b]},
l(a,b,c){A.iS(c)
a.$flags&2&&A.ab(a)
A.aG(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){u.bM.a(d)
a.$flags&2&&A.ab(a,5)
this.aY(a,b,c,d,e)},
al(a,b,c,d){return this.P(a,b,c,d,0)},
$im:1,
$id:1,
$ii:1}
A.a8.prototype={
l(a,b,c){A.u(c)
a.$flags&2&&A.ab(a)
A.aG(b,a,a.length)
a[b]=c},
P(a,b,c,d,e){u.hb.a(d)
a.$flags&2&&A.ab(a,5)
if(u.eB.b(d)){this.bQ(a,b,c,d,e)
return}this.aY(a,b,c,d,e)},
al(a,b,c,d){return this.P(a,b,c,d,0)},
$im:1,
$id:1,
$ii:1}
A.cP.prototype={
gE(a){return B.au},
$iB:1}
A.cQ.prototype={
gE(a){return B.av},
$iB:1}
A.cR.prototype={
gE(a){return B.aw},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1,
$ids:1}
A.c1.prototype={
gE(a){return B.ax},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1,
$idt:1}
A.cS.prototype={
gE(a){return B.ay},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1,
$idu:1}
A.cT.prototype={
gE(a){return B.aA},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1}
A.cU.prototype={
gE(a){return B.aB},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1}
A.c4.prototype={
gE(a){return B.aC},
gm(a){return a.length},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1}
A.cV.prototype={
gE(a){return B.aD},
gm(a){return a.length},
i(a,b){A.aG(b,a,a.length)
return a[b]},
$iB:1}
A.ch.prototype={}
A.ci.prototype={}
A.cj.prototype={}
A.ck.prototype={}
A.ak.prototype={
h(a){return A.cq(v.typeUniverse,this,a)},
B(a){return A.iP(v.typeUniverse,this,a)}}
A.dc.prototype={}
A.h8.prototype={
p(a){return A.a1(this.a,null)}}
A.db.prototype={
p(a){return this.a}}
A.bE.prototype={}
A.cm.prototype={
gn(){var t=this.b
return t==null?this.$ti.c.a(t):t},
bO(a,b){var t,s,r
a=A.u(a)
b=b
t=this.a
for(;;)try{s=t(this,a,b)
return s}catch(r){b=r
a=1}},
k(){var t,s,r,q,p=this,o=null,n=0
for(;;){t=p.d
if(t!=null)try{if(t.k()){p.b=t.gn()
return!0}else p.d=null}catch(s){o=s
n=1
p.d=null}r=p.bO(n,o)
if(1===r)return!0
if(0===r){p.b=null
q=p.e
if(q==null||q.length===0){p.a=A.iJ
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=0
o=null
continue}if(2===r){n=0
o=null
continue}if(3===r){o=p.c
p.c=null
q=p.e
if(q==null||q.length===0){p.b=null
p.a=A.iJ
throw o
return!1}if(0>=q.length)return A.c(q,-1)
p.a=q.pop()
n=1
continue}throw A.h(A.b9("sync*"))}return!1},
ct(a){var t,s,r=this
if(a instanceof A.aR){t=a.a()
s=r.e
if(s==null)s=r.e=[]
B.a.j(s,r.a)
r.a=t
return 2}else{r.d=J.L(a)
return 2}},
$iC:1}
A.aR.prototype={
gt(a){return new A.cm(this.a(),this.$ti.h("cm<1>"))}}
A.bg.prototype={
gt(a){var t=this,s=new A.bh(t,t.r,A.l(t).h("bh<1>"))
s.c=t.e
return s},
gm(a){return this.a},
gC(a){return this.a===0},
gX(a){return this.a!==0},
gV(a){var t=this.e
if(t==null)throw A.h(A.b9("No elements"))
return A.l(this).c.a(t.a)},
j(a,b){var t,s,r=this
A.l(r).c.a(b)
if(typeof b=="string"&&b!=="__proto__"){t=r.b
return r.b2(t==null?r.b=A.hN():t,b)}else if(typeof b=="number"&&(b&1073741823)===b){s=r.c
return r.b2(s==null?r.c=A.hN():s,b)}else return r.bB(b)},
bB(a){var t,s,r,q=this
A.l(q).c.a(a)
t=q.d
if(t==null)t=q.d=A.hN()
s=q.bF(a)
r=t[s]
if(r==null)t[s]=[q.aG(a)]
else{if(q.bI(r,a)>=0)return!1
r.push(q.aG(a))}return!0},
b2(a,b){A.l(this).c.a(b)
if(u.br.a(a[b])!=null)return!1
a[b]=this.aG(b)
return!0},
aG(a){var t=this,s=new A.df(A.l(t).c.a(a))
if(t.e==null)t.e=t.f=s
else t.f=t.f.b=s;++t.a
t.r=t.r+1&1073741823
return s},
bF(a){return J.ac(a)&1073741823},
bI(a,b){var t,s
if(a==null)return-1
t=a.length
for(s=0;s<t;++s)if(J.aU(a[s].a,b))return s
return-1}}
A.df.prototype={}
A.bh.prototype={
gn(){var t=this.d
return t==null?this.$ti.c.a(t):t},
k(){var t=this,s=t.c,r=t.a
if(t.b!==r.r)throw A.h(A.M(r))
else if(s==null){t.d=null
return!1}else{t.d=t.$ti.h("1?").a(s.a)
t.c=s.b
return!0}},
$iC:1}
A.o.prototype={
gt(a){return new A.K(a,this.gm(a),A.a3(a).h("K<o.E>"))},
D(a,b){return this.i(a,b)},
gC(a){return this.gm(a)===0},
gX(a){return!this.gC(a)},
a2(a,b){var t,s=this.gm(a)
for(t=0;t<s;++t){if(J.aU(this.i(a,t),b))return!0
if(s!==this.gm(a))throw A.h(A.M(a))}return!1},
a7(a,b,c){var t,s,r
A.a3(a).h("k(o.E)").a(b)
t=this.gm(a)
for(s=0;s<t;++s){r=this.i(a,s)
if(b.$1(r))return r
if(t!==this.gm(a))throw A.h(A.M(a))}throw A.h(A.aB())},
aA(a,b){return this.a7(a,b,null)},
aR(a,b,c){var t=A.a3(a)
return new A.Q(a,t.B(c).h("1(o.E)").a(b),t.h("@<o.E>").B(c).h("Q<1,2>"))},
R(a,b){return A.cb(a,b,null,A.a3(a).h("o.E"))},
J(a,b){var t,s,r,q,p=this
if(p.gC(a)){t=J.dv(0,A.a3(a).h("o.E"))
return t}s=p.i(a,0)
r=A.P(p.gm(a),s,!0,A.a3(a).h("o.E"))
for(q=1;q<p.gm(a);++q)B.a.l(r,q,p.i(a,q))
return r},
a1(a){return this.J(a,!0)},
ar(a,b){return new A.aw(a,A.a3(a).h("@<o.E>").B(b).h("aw<1,2>"))},
az(a,b,c,d){var t,s,r=A.a3(a)
r.h("o.E?").a(d)
t=d==null?r.h("o.E").a(d):d
A.cZ(b,c,this.gm(a))
for(s=b;s<c;++s)this.l(a,s,t)},
P(a,b,c,d,e){var t,s,r,q,p
A.a3(a).h("d<o.E>").a(d)
A.cZ(b,c,this.gm(a))
t=c-b
if(t===0)return
A.Z(e,"skipCount")
if(u.j.b(d)){s=e
r=d}else{r=J.hw(d,e).J(0,!1)
s=0}if(s+t>r.length)throw A.h(A.id())
if(s<b)for(q=t-1;q>=0;--q){p=s+q
if(!(p<r.length))return A.c(r,p)
this.l(a,b+q,r[p])}else for(q=0;q<t;++q){p=s+q
if(!(p<r.length))return A.c(r,p)
this.l(a,b+q,r[p])}},
al(a,b,c,d){return this.P(a,b,c,d,0)},
ak(a,b,c){var t,s
A.a3(a).h("d<o.E>").a(c)
if(u.j.b(c))this.al(a,b,b+c.length,c)
else for(t=J.L(c);t.k();b=s){s=b+1
this.l(a,b,t.gn())}},
p(a){return A.hz(a,"[","]")}}
A.G.prototype={
au(a,b,c){var t=A.l(this)
return A.ij(this,t.h("G.K"),t.h("G.V"),b,c)},
W(a,b){var t,s,r,q=A.l(this)
q.h("~(G.K,G.V)").a(b)
for(t=this.gO(),t=t.gt(t),q=q.h("G.V");t.k();){s=t.gn()
r=this.i(0,s)
b.$2(s,r==null?q.a(r):r)}},
ck(a,b){var t,s,r,q,p,o=this,n=A.l(o)
n.h("k(G.K,G.V)").a(b)
t=A.b([],n.h("n<G.K>"))
for(s=o.gO(),s=s.gt(s),n=n.h("G.V");s.k();){r=s.gn()
q=o.i(0,r)
if(b.$2(r,q==null?n.a(q):q))B.a.j(t,r)}for(n=t.length,p=0;p<t.length;t.length===n||(0,A.e)(t),++p)o.a0(0,t[p])},
gm(a){var t=this.gO()
return t.gm(t)},
gC(a){var t=this.gO()
return t.gC(t)},
p(a){return A.hE(this)},
$iN:1}
A.dC.prototype={
$2(a,b){var t,s=this.a
if(!s.a)this.b.a+=", "
s.a=!1
s=this.b
t=A.x(a)
s.a=(s.a+=t)+": "
t=A.x(b)
s.a+=t},
$S:15}
A.aN.prototype={
gC(a){return this.gm(this)===0},
gX(a){return this.gm(this)!==0},
A(a,b){var t
for(t=J.L(A.l(this).h("d<1>").a(b));t.k();)this.j(0,t.gn())},
J(a,b){var t=A.q(this,A.l(this).c)
return t},
a1(a){return this.J(0,!0)},
p(a){return A.hz(this,"{","}")},
R(a,b){return A.iu(this,b,A.l(this).c)},
D(a,b){var t,s
A.Z(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.h(A.dr(b,b-s,this,"index"))},
$im:1,
$id:1,
$id1:1}
A.cl.prototype={}
A.dd.prototype={
i(a,b){var t,s=this.b
if(s==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{t=s[b]
return typeof t=="undefined"?this.bM(b):t}},
gm(a){return this.b==null?this.c.a:this.ac().length},
gC(a){return this.gm(0)===0},
gO(){if(this.b==null){var t=this.c
return new A.ai(t,A.l(t).h("ai<1>"))}return new A.de(this)},
a6(a){if(this.b==null)return this.c.a6(a)
if(typeof a!="string")return!1
return Object.prototype.hasOwnProperty.call(this.a,a)},
a0(a,b){if(this.b!=null&&!this.a6(b))return null
return this.bX().a0(0,b)},
W(a,b){var t,s,r,q,p=this
u.cA.a(b)
if(p.b==null)return p.c.W(0,b)
t=p.ac()
for(s=0;s<t.length;++s){r=t[s]
q=p.b[r]
if(typeof q=="undefined"){q=A.hc(p.a[r])
p.b[r]=q}b.$2(r,q)
if(t!==p.c)throw A.h(A.M(p))}},
ac(){var t=u.M.a(this.c)
if(t==null)t=this.c=A.b(Object.keys(this.a),u.T)
return t},
bX(){var t,s,r,q,p,o=this
if(o.b==null)return o.c
t=A.I(u.N,u.A)
s=o.ac()
for(r=0;q=s.length,r<q;++r){p=s[r]
t.l(0,p,o.i(0,p))}if(q===0)B.a.j(s,"")
else B.a.c1(s)
o.a=o.b=null
return o.c=t},
bM(a){var t
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
t=A.hc(this.a[a])
return this.b[a]=t}}
A.de.prototype={
gm(a){return this.a.gm(0)},
D(a,b){var t=this.a
if(t.b==null)t=t.gO().D(0,b)
else{t=t.ac()
if(!(b>=0&&b<t.length))return A.c(t,b)
t=t[b]}return t},
gt(a){var t=this.a
if(t.b==null){t=t.gO()
t=t.gt(t)}else{t=t.ac()
t=new J.aV(t,t.length,A.r(t).h("aV<1>"))}return t}}
A.cA.prototype={}
A.cC.prototype={}
A.bW.prototype={
p(a){var t=A.cD(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+t}}
A.cM.prototype={
p(a){return"Cyclic error in JSON stringify"}}
A.dy.prototype={
bl(a,b){var t=A.kZ(a,this.gc2().a)
return t},
c3(a,b){var t=A.kd(a,this.gc4().b,null)
return t},
gc4(){return B.a4},
gc2(){return B.a3}}
A.dA.prototype={}
A.dz.prototype={}
A.fX.prototype={
bv(a){var t,s,r,q,p,o,n=a.length
for(t=this.c,s=0,r=0;r<n;++r){q=a.charCodeAt(r)
if(q>92){if(q>=55296){p=q&64512
if(p===55296){o=r+1
o=!(o<n&&(a.charCodeAt(o)&64512)===56320)}else o=!1
if(!o)if(p===56320){p=r-1
p=!(p>=0&&(a.charCodeAt(p)&64512)===55296)}else p=!1
else p=!0
if(p){if(r>s)t.a+=B.h.ab(a,s,r)
s=r+1
p=A.V(92)
t.a+=p
p=A.V(117)
t.a+=p
p=A.V(100)
t.a+=p
p=q>>>8&15
p=A.V(p<10?48+p:87+p)
t.a+=p
p=q>>>4&15
p=A.V(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.V(p<10?48+p:87+p)
t.a+=p}}continue}if(q<32){if(r>s)t.a+=B.h.ab(a,s,r)
s=r+1
p=A.V(92)
t.a+=p
switch(q){case 8:p=A.V(98)
t.a+=p
break
case 9:p=A.V(116)
t.a+=p
break
case 10:p=A.V(110)
t.a+=p
break
case 12:p=A.V(102)
t.a+=p
break
case 13:p=A.V(114)
t.a+=p
break
default:p=A.V(117)
t.a+=p
p=A.V(48)
t.a=(t.a+=p)+p
p=q>>>4&15
p=A.V(p<10?48+p:87+p)
t.a+=p
p=q&15
p=A.V(p<10?48+p:87+p)
t.a+=p
break}}else if(q===34||q===92){if(r>s)t.a+=B.h.ab(a,s,r)
s=r+1
p=A.V(92)
t.a+=p
p=A.V(q)
t.a+=p}}if(s===0)t.a+=a
else if(s<n)t.a+=B.h.ab(a,s,n)},
aF(a){var t,s,r,q
for(t=this.a,s=t.length,r=0;r<s;++r){q=t[r]
if(a==null?q==null:a===q)throw A.h(new A.cM(a,null))}B.a.j(t,a)},
aD(a){var t,s,r,q,p=this
if(p.bu(a))return
p.aF(a)
try{t=p.b.$1(a)
if(!p.bu(t)){r=A.ig(a,null,p.gba())
throw A.h(r)}r=p.a
if(0>=r.length)return A.c(r,-1)
r.pop()}catch(q){s=A.i2(q)
r=A.ig(a,s,p.gba())
throw A.h(r)}},
bu(a){var t,s,r=this
if(typeof a=="number"){if(!isFinite(a))return!1
r.c.a+=B.a0.p(a)
return!0}else if(a===!0){r.c.a+="true"
return!0}else if(a===!1){r.c.a+="false"
return!0}else if(a==null){r.c.a+="null"
return!0}else if(typeof a=="string"){t=r.c
t.a+='"'
r.bv(a)
t.a+='"'
return!0}else if(u.j.b(a)){r.aF(a)
r.cp(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return!0}else if(u.G.b(a)){r.aF(a)
s=r.cq(a)
t=r.a
if(0>=t.length)return A.c(t,-1)
t.pop()
return s}else return!1},
cp(a){var t,s,r=this.c
r.a+="["
t=J.ar(a)
if(t.gX(a)){this.aD(t.i(a,0))
for(s=1;s<t.gm(a);++s){r.a+=","
this.aD(t.i(a,s))}}r.a+="]"},
cq(a){var t,s,r,q,p,o,n=this,m={}
if(a.gC(a)){n.c.a+="{}"
return!0}t=a.gm(a)*2
s=A.P(t,null,!1,u.X)
r=m.a=0
m.b=!0
a.W(0,new A.fY(m,s))
if(!m.b)return!1
q=n.c
q.a+="{"
for(p='"';r<t;r+=2,p=',"'){q.a+=p
n.bv(A.y(s[r]))
q.a+='":'
o=r+1
if(!(o<t))return A.c(s,o)
n.aD(s[o])}q.a+="}"
return!0}}
A.fY.prototype={
$2(a,b){var t,s
if(typeof a!="string")this.a.b=!1
t=this.b
s=this.a
B.a.l(t,s.a++,a)
B.a.l(t,s.a++,b)},
$S:15}
A.fW.prototype={
gba(){var t=this.c.a
return t.charCodeAt(0)==0?t:t}}
A.da.prototype={
p(a){return this.K()},
$iad:1}
A.E.prototype={}
A.cu.prototype={
p(a){var t=this.a
if(t!=null)return"Assertion failed: "+A.cD(t)
return"Assertion failed"}}
A.cd.prototype={}
A.av.prototype={
gaJ(){return"Invalid argument"+(!this.a?"(s)":"")},
gaI(){return""},
p(a){var t=this,s=t.c,r=s==null?"":" ("+s+")",q=t.d,p=q==null?"":": "+A.x(q),o=t.gaJ()+r+p
if(!t.a)return o
return o+t.gaI()+": "+A.cD(t.gaP())},
gaP(){return this.b}}
A.by.prototype={
gaP(){return A.iU(this.b)},
gaJ(){return"RangeError"},
gaI(){var t,s=this.e,r=this.f
if(s==null)t=r!=null?": Not less than or equal to "+A.x(r):""
else if(r==null)t=": Not greater than or equal to "+A.x(s)
else if(r>s)t=": Not in inclusive range "+A.x(s)+".."+A.x(r)
else t=r<s?": Valid value range is empty":": Only valid value is "+A.x(s)
return t}}
A.cF.prototype={
gaP(){return A.u(this.b)},
gaJ(){return"RangeError"},
gaI(){if(A.u(this.b)<0)return": index must not be negative"
var t=this.f
if(t===0)return": no indices are valid"
return": index should be less than "+t},
gm(a){return this.f}}
A.ce.prototype={
p(a){return"Unsupported operation: "+this.a}}
A.d7.prototype={
p(a){return"UnimplementedError: "+this.a}}
A.bA.prototype={
p(a){return"Bad state: "+this.a}}
A.cB.prototype={
p(a){var t=this.a
if(t==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cD(t)+"."}}
A.ca.prototype={
p(a){return"Stack Overflow"},
$iE:1}
A.fS.prototype={
p(a){return"Exception: "+this.a}}
A.dl.prototype={
p(a){var t=this.a,s=""!==t?"FormatException: "+t:"FormatException"
return s}}
A.d.prototype={
ar(a,b){return A.cx(this,A.l(this).h("d.E"),b)},
aR(a,b,c){var t=A.l(this)
return A.jS(this,t.B(c).h("1(d.E)").a(b),t.h("d.E"),c)},
bm(a,b,c){var t=A.l(this)
return new A.ay(this,t.B(c).h("d<1>(d.E)").a(b),t.h("@<d.E>").B(c).h("ay<1,2>"))},
ag(a,b){var t,s
A.l(this).h("d.E(d.E,d.E)").a(b)
t=this.gt(this)
if(!t.k())throw A.h(A.aB())
s=t.gn()
while(t.k())s=b.$2(s,t.gn())
return s},
a8(a,b,c,d){var t,s
d.a(b)
A.l(this).B(d).h("1(1,d.E)").a(c)
for(t=this.gt(this),s=b;t.k();)s=c.$2(s,t.gn())
return s},
I(a,b){var t
A.l(this).h("k(d.E)").a(b)
for(t=this.gt(this);t.k();)if(!b.$1(t.gn()))return!1
return!0},
S(a,b){var t,s,r=this.gt(this)
if(!r.k())return""
t=J.aI(r.gn())
if(!r.k())return t
if(b.length===0){s=t
do s+=J.aI(r.gn())
while(r.k())}else{s=t
do s=s+b+J.aI(r.gn())
while(r.k())}return s.charCodeAt(0)==0?s:s},
L(a,b){var t
A.l(this).h("k(d.E)").a(b)
for(t=this.gt(this);t.k();)if(b.$1(t.gn()))return!0
return!1},
J(a,b){var t=A.l(this).h("d.E")
if(b)t=A.q(this,t)
else{t=A.q(this,t)
t.$flags=1
t=t}return t},
a1(a){return this.J(0,!0)},
gm(a){var t,s=this.gt(this)
for(t=0;s.k();)++t
return t},
gC(a){return!this.gt(this).k()},
gX(a){return!this.gC(this)},
R(a,b){return A.iu(this,b,A.l(this).h("d.E"))},
gV(a){var t=this.gt(this)
if(!t.k())throw A.h(A.aB())
return t.gn()},
a7(a,b,c){var t,s=A.l(this)
s.h("k(d.E)").a(b)
s.h("d.E()?").a(c)
for(s=this.gt(this);s.k();){t=s.gn()
if(b.$1(t))return t}s=c.$0()
return s},
aA(a,b){return this.a7(0,b,null)},
D(a,b){var t,s
A.Z(b,"index")
t=this.gt(this)
for(s=b;t.k();){if(s===0)return t.gn();--s}throw A.h(A.dr(b,b-s,this,"index"))},
p(a){return A.jK(this,"(",")")}}
A.T.prototype={
p(a){return"MapEntry("+A.x(this.a)+": "+A.x(this.b)+")"}}
A.b3.prototype={
gF(a){return A.D.prototype.gF.call(this,0)},
p(a){return"null"}}
A.D.prototype={$iD:1,
Y(a,b){return this===b},
gF(a){return A.cX(this)},
p(a){return"Instance of '"+A.cY(this)+"'"},
gE(a){return A.le(this)},
toString(){return this.p(this)}}
A.ba.prototype={
gm(a){return this.a.length},
p(a){var t=this.a
return t.charCodeAt(0)==0?t:t},
$ik3:1}
A.h6.prototype={
bA(a){var t,s,r,q,p,o,n,m=this,l=4294967296
do{t=a>>>0
a=B.b.N(a-t,l)
s=a>>>0
a=B.b.N(a-s,l)
r=(~t>>>0)+(t<<21>>>0)
q=r>>>0
s=(~s>>>0)+((s<<21|t>>>11)>>>0)+B.b.N(r-q,l)>>>0
r=((q^(q>>>24|s<<8))>>>0)*265
t=r>>>0
s=((s^s>>>24)>>>0)*265+B.b.N(r-t,l)>>>0
r=((t^(t>>>14|s<<18))>>>0)*21
t=r>>>0
s=((s^s>>>14)>>>0)*21+B.b.N(r-t,l)>>>0
t=(t^(t>>>28|s<<4))>>>0
s=(s^s>>>28)>>>0
r=(t<<31>>>0)+t
q=r>>>0
p=B.b.N(r-q,l)
r=m.a*1037
o=m.a=r>>>0
n=m.b*1037+B.b.N(r-o,l)>>>0
m.b=n
o=(o^q)>>>0
m.a=o
p=(n^s+((s<<31|t>>>1)>>>0)+p>>>0)>>>0
m.b=p}while(a!==0)
if(p===0&&o===0)m.a=23063
m.a5()
m.a5()
m.a5()
m.a5()},
a5(){var t=this,s=t.a,r=4294901760*s,q=r>>>0,p=55905*s,o=p>>>0,n=o+q+t.b
s=n>>>0
t.a=s
t.b=B.b.N(p-o+(r-q)+(n-s),4294967296)>>>0},
cd(a){var t,s,r,q=this
if(a<=0||a>4294967296)throw A.h(A.jY("max must be in range 0 < max \u2264 2^32, was "+a))
t=a-1
if((a&t)>>>0===0){q.a5()
return(q.a&t)>>>0}do{q.a5()
s=q.a
r=s%a}while(s-r+a>=4294967296)
return r}}
A.b6.prototype={
K(){return"SetKind."+this.b}}
A.al.prototype={
gbs(){var t,s,r,q,p=this
switch(p.a.a){case 0:t=p.b
s=t.a
if(s!=null){r=t.b
r.toString
r=r>7}else r=!0
if(r)return A.b([t],u.Q)
r=A.b([],u.Q)
for(t=t.b,q=0;q<3;++q){t.toString
r.push(new A.f(s,t+q,null,null))}return r
case 1:return A.P(3,p.b,!1,u.W)
case 2:return A.P(4,p.b,!1,u.W)
case 3:return A.P(2,p.b,!1,u.W)}},
aw(){var t,s,r=this,q=r.a
if(q===B.t)return"Pair of "+r.b.ga9()
t=r.c?"Concealed":"Exposed"
if(q===B.r&&r.b.a!=null){q=r.b
s=q.b
s.toString
return t+" chow "+s+"\u2013"+(s+1)+"\u2013"+(s+2)+" "+q.a.d}return t+" "+q.b+" of "+r.b.ga9()},
p(a){return this.aw()}}
A.d9.prototype={
K(){return"WinMethod."+this.b}}
A.el.prototype={}
A.bt.prototype={
gbq(){var t=this.a,s=A.r(t)
return new A.A(t,s.h("k(1)").a(new A.dp()),s.h("A<1>"))},
gcf(){var t=this.a,s=A.r(t)
return new A.A(t,s.h("k(1)").a(new A.dq()),s.h("A<1>"))},
gav(){var t=this.a,s=A.r(t)
return new A.A(t,s.h("k(1)").a(new A.dn()),s.h("A<1>")).gm(0)},
gaq(){var t,s,r,q=A.b([],u.Q)
for(t=this.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)B.a.A(q,t[r].gbs())
B.a.A(q,B.i)
return q}}
A.dp.prototype={
$1(a){return u.o.a(a).a!==B.t},
$S:7}
A.dq.prototype={
$1(a){return u.o.a(a).a===B.t},
$S:7}
A.dn.prototype={
$1(a){return u.o.a(a).a===B.r},
$S:7}
A.aM.prototype={
K(){return"OddsJobKind."+this.b}}
A.dE.prototype={
cm(){var t,s,r,q=this,p=A.b4(q.b),o=q.e,n=A.b([],u.T)
for(t=q.y,s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)n.push(A.b4(t[r]))
return A.bw(["target",q.a.b,"tiles",p,"seat",q.c.d,"round",q.d.d,"mixed",o.a,"chows",o.b,"level",o.c.b,"special",q.f,"index",q.r,"upgrade",q.w,"check",q.x,"targets",n,"canClaim",q.z,"turns",q.Q,"seen",A.b4(q.as),"gained",A.b4(q.at),"claimed",q.ax,"runs",q.ay],u.N,u.X)}}
A.dK.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.dM.prototype={
$1(a){return u.dY.a(a).d===this.a},
$S:53}
A.dF.prototype={
cl(a){var t,s,r,q,p,o,n,m=this
switch(a.a.a){case 2:t=a.z
s=a.y
return A.i1(a.b,A.ic(s,t,null,new A.dG(t)),!0,0,a.at,a.ay,a.as,a.ax,a.Q,s.length)
case 0:s=a.b
r=J.js(A.ik(m.b,A.b4(s)+"|"+a.c.d,new A.dH(m,a),u.z),new A.dI(a))
A.il(a,r)
return r.aS(s,a.ax,a.at,a.ay,a.as,a.Q)
case 1:q=a.e
s=a.b
p=J.hu(A.ik(m.c,A.b4(s)+"|"+a.c.d+"|"+a.d.d+"|"+q.a+"|"+q.b+"|"+q.c.b,new A.dJ(m,q,a),u.Y),a.r)
o=a.w
if(o<0)r=p
else{n=p.z
if(!(o<n.length))return A.c(n,o)
r=n[o]}A.il(a,r)
return r.aS(s,a.ax,a.at,a.ay,a.as,a.Q)}}}
A.dG.prototype={
$1(a){return A.aq(a)&&!this.a?0:1},
$S:12}
A.dH.prototype={
$0(){var t=this.b
return new A.b7(this.a.a,!1,!1).cg(t.b,t.c)},
$S:51}
A.dI.prototype={
$1(a){return u.z.a(a).a.a===this.a.f},
$S:50}
A.dJ.prototype={
$0(){var t=this.c
return new A.dN(this.a.a,this.b).ci(t.b,t.c,t.d)},
$S:20}
A.b5.prototype={
K(){return"OrdinaryKind."+this.b}}
A.a4.prototype={
gcb(){switch(this.a.a){case 0:var t=this.b.d
if(0>=t.length)return A.c(t,0)
t=t[0].toUpperCase()+B.h.am(t,1)+" with honours"
break
case 1:t="Pure "+this.b.d
break
case 2:t="All Honour"
break
case 3:t="Mixed suits"
break
default:t=null}return t},
aS(a,b,c,d,e,f){var t=u._
t.a(a)
t.a(e)
t.a(c)
return A.i1(a,this.Q.$0(),!0,0,c,d,e,b,f,0)}}
A.dN.prototype={
ci(a7,a8,a9){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this,a6=null
u._.a(a7)
t=u.S
s=A.P(34,0,!1,t)
for(r=a7.length,q=0;q<a7.length;a7.length===r||(0,A.e)(a7),++q){p=a7[q]
o=$.af().i(0,p)
o.toString
if(!(o<34))return A.c(s,o)
B.a.l(s,o,s[o]+1)}if(B.a.L(s,new A.dZ()))return B.I
r=a5.b
o=u.ct
n=new A.h1(new A.e4(a5.a,r),new A.el(a8,a9,!0),a8,a9,A.I(t,o),A.I(t,o),A.I(t,t))
t=u.Q
o=A.b([],t)
for(q=0;q<4;++q)o.push(new A.f(a6,a6,B.m[q],a6))
for(q=0;q<3;++q)o.push(new A.f(a6,a6,a6,B.q[q]))
m=A.b([],u.f)
for(l=u.W,k=u.t,q=0;q<3;++q){j=B.c[q]
i=A.b([],t)
for(h=1;h<=9;++h)i.push(new A.f(j,h,a6,a6))
g=A.b([],k)
for(h=1;h<=7;++h){f=$.af().i(0,new A.f(j,h,a6,a6))
f.toString
g.push(f)}f=A.q(i,l)
B.a.A(f,o)
e=a5.bd(s,f,n,g)
f=A.q(i,l)
B.a.A(f,o)
d=A.fU(f,g,n,!1)
c=A.fU(i,g,n,!1)
i=e.i(0,!0)
i.toString
b=a5.ao(i,a7,B.aj,j,n,d)
if(b!=null)B.a.j(m,b)
i=e.i(0,!1)
i.toString
a=a5.ao(i,a7,B.ak,j,n,c)
if(a!=null)B.a.j(m,a)}i=$.H()
g=A.r(i)
f=g.h("A<1>")
a0=A.q(new A.A(i,g.h("k(1)").a(new A.e_()),f),f.h("d.E"))
a1=a5.ao(A.ip(a5.bd(s,a0,n,B.J)),a7,B.al,a6,n,A.fU(a0,B.J,n,!1))
if(a1!=null)B.a.j(m,a1)
if(r.a){r=A.b1(l)
for(l=a7.length,q=0;q<a7.length;a7.length===l||(0,A.e)(a7),++q)r.j(0,a7[q])
r.A(0,o)
a2=A.q(r,r.$ti.c)
r=A.b([],k)
for(q=0;q<3;++q){j=B.c[q]
for(h=1;h<=7;++h){o=A.b([],t)
for(a3=0;a3<3;++a3)o.push(new A.f(j,h+a3,a6,a6))
if(B.a.L(o,new A.e0(s))){o=$.af().i(0,new A.f(j,h,a6,a6))
o.toString
r.push(o)}}}t=A.b([],k)
for(q=0;q<3;++q){j=B.c[q]
for(h=1;h<=7;++h){o=$.af().i(0,new A.f(j,h,a6,a6))
o.toString
t.push(o)}}a4=a5.ao(A.ip(a5.be(s,a2,n,r,!0)),a7,B.am,a6,n,A.fU($.H(),t,n,!0))
if(a4!=null)B.a.j(m,a4)}B.a.H(m,new A.e1())
return m},
be(a2,a3,a4,a5,a6){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=u.L
a1.a(a2)
u._.a(a3)
a1.a(a5)
a1=u.t
t=A.b([],a1)
for(s=a3.length,r=0;r<a3.length;a3.length===s||(0,A.e)(a3),++r){q=a3[r]
p=$.af().i(0,q)
p.toString
t.push(p)}s=A.b([],u.h)
for(p=a3.length,r=0;r<a3.length;a3.length===p||(0,A.e)(a3),++r){q=a3[r]
s.push(q.c!=null||q.d!=null)}p=A.b([],a1)
for(o=a3.length,r=0;r<a3.length;a3.length===o||(0,A.e)(a3),++r)p.push(a4.aW(a3[r]))
n=t.length
o=u.S
m=A.P(34,0,!1,o)
l=u.y
k=A.bw([!0,99,!1,99],l,o)
j=u.n
i=A.bw([!0,A.I(o,j),!1,A.I(o,j)],l,u.e)
h=new A.dU(n,new A.dP(s,m,t,a2,k,a6,p,A.I(o,o),a4,i))
for(g=0;g<n;g=f)for(f=g+1,e=f;e<n;e=d)for(d=e+1,c=d;c<n;c=a){for(t=a5.length,r=0;r<a5.length;a5.length===t||(0,A.e)(a5),++r){b=a5[r]
h.$2(A.b([g,e,c],a1),b)}for(a=c+1,a0=a;a0<n;++a0)h.$2(A.b([g,e,c,a0],a1),null)}return i},
bd(a,b,c,d){return this.be(a,b,c,d,!1)},
ao(a,b,c,d,e,f){var t,s,r,q,p,o,n,m
u.e.a(a)
u._.a(b)
if(a.a===0)return null
t=new A.ai(a,A.l(a).h("ai<1>")).ag(0,B.B)
s=A.b([],u.f)
for(r=t+2,q=t,p=null,o=-1;q<=r;++q){n=a.i(0,q)
if(n==null||n.e<=o)continue
m=this.bh(n,b,c,d,e,q-t,new A.dO(f,q===t,n))
if(m==null)continue
o=n.e
if(p==null)p=m
else B.a.j(s,m)}if(p==null)return null
return new A.a4(p.a,p.b,p.c,p.d,p.e,p.f,p.r,p.w,p.x,s,p.Q,p.as,p.at)},
bh(a,b,c,a0,a1,a2,a3){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
u._.a(b)
u.ai.a(a3)
t=new A.dY(a)
s=a1.a
r=a1.b
q=s.aj(new A.bt(t.$1(!1)),r)
p=s.aj(new A.bt(t.$1(!0)),r)
if(q.a.length!==0||p.a.length!==0)return null
o=A.P(34,0,!1,u.S)
for(s=b.length,n=0;n<b.length;b.length===s||(0,A.e)(b),++n){m=b[n]
r=$.af().i(0,m)
r.toString
if(!(r<34))return A.c(o,r)
B.a.l(o,r,o[r]+1)}s=u.Q
l=A.b([],s)
k=A.b([],s)
for(r=t.$1(!1),j=r.length,n=0;n<r.length;r.length===j||(0,A.e)(r),++n)for(i=r[n].gbs(),h=i.length,g=0;g<i.length;i.length===h||(0,A.e)(i),++g){m=i[g]
f=$.af().i(0,m)
f.toString
if(!(f<34))return A.c(o,f)
e=o[f]
if(e>0){B.a.l(o,f,e-1)
B.a.j(l,m)}else B.a.j(k,m)}d=A.b([],s)
for(s=b.length,n=0;n<b.length;b.length===s||(0,A.e)(b),++n){m=b[n]
r=$.af().i(0,m)
r.toString
if(!(r<34))return A.c(o,r)
j=o[r]
if(j>0){B.a.l(o,r,j-1)
B.a.j(d,m)}}B.a.H(l,new A.dV())
B.a.H(k,new A.dW())
s=t.$1(!1)
r=A.b([],u.T)
for(j=q.c,i=j.length,n=0;n<j.length;j.length===i||(0,A.e)(j),++n)r.push(j[n].b)
j=A.ii(k,u.W)
for(i=a.f,i=i.gt(i);i.k();){h=i.gn()
f=$.H()
if(h>>>0!==h||h>=f.length)return A.c(f,h)
j.j(0,f[h])}return new A.a4(c,a0,s,l,k,d,q.r,p.r,r,B.I,a3,j,new A.dX(this,a,b,c,a0,a1,a2,a3))}}
A.dZ.prototype={
$1(a){return A.u(a)>4},
$S:3}
A.e_.prototype={
$1(a){u.W.a(a)
return a.c!=null||a.d!=null||a.ga4()},
$S:2}
A.e0.prototype={
$1(a){var t,s
u.W.a(a)
t=this.a
s=$.af().i(0,a)
s.toString
if(!(s<34))return A.c(t,s)
return t[s]>0},
$S:2}
A.e1.prototype={
$2(a,b){var t,s=u.Y
s.a(a)
s.a(b)
s=a.e.length
t=b.e.length
return s!==t?B.b.G(s,t):B.b.G(b.r,a.r)},
$S:44}
A.dP.prototype={
$3(a5,a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this
u.L.a(a5)
t=a4.a
if(!B.a.L(a5,new A.dR(t))){if(!(a7<t.length))return A.c(t,a7)
s=t[a7]}else s=!0
t=u.t
r=A.b([],t)
q=a4.b
p=new A.dQ(q,r)
for(o=a5.length,n=a4.c,m=0;m<a5.length;a5.length===o||(0,A.e)(a5),++m){l=a5[m]
if(!(l<n.length))return A.c(n,l)
p.$2(n[l],3)}o=a6==null
if(!o)for(k=0;k<3;++k)p.$2(a6+k,1)
if(!(a7<n.length))return A.c(n,a7)
p.$2(n[a7],2)
j=A.b([],t)
for(i=r.length,h=a4.d,g=!0,f=0,m=0;e=r.length,m<e;r.length===i||(0,A.e)(r),++m){d=r[m]
if(!(d>=0&&d<34))return A.c(q,d)
e=q[d]
if(e>4)g=!1
c=h[d]
b=c<e
f+=b?c:e
if(b)B.a.j(j,d)}for(m=0;m<r.length;r.length===e||(0,A.e)(r),++m)B.a.l(q,r[m],0)
if(!g)return
a=14-f
q=a4.e
i=q.i(0,s)
i.toString
if(a>i+2)return
if(a4.f){i=A.b1(u.x)
for(h=r.length,m=0;m<r.length;r.length===h||(0,A.e)(r),++m){d=r[m]
e=$.H()
if(!(d>=0&&d<e.length))return A.c(e,d)
e=e[d].a
if(e!=null)i.j(0,e)}a0=i.a
if(a0<2)return}else a0=0
i=A.b([],t)
for(h=a5.length,e=a4.r,m=0;m<a5.length;a5.length===h||(0,A.e)(a5),++m){l=a5[m]
if(!(l<e.length))return A.c(e,l)
i.push(e[l])}B.a.aa(i)
for(h=i.length,a1=0,k=0;k<4;++k){if(k<h){if(!(k<h))return A.c(i,k)
c=i[k]}else c=8
a1=a1*9+c}o=o?0:1
if(!(a7<e.length))return A.c(e,a7)
e=e[a7]
t=A.b([],t)
for(i=a5.length,m=0;m<a5.length;a5.length===i||(0,A.e)(a5),++m){l=a5[m]
if(!(l<n.length))return A.c(n,l)
t.push(n[l])}a2=a4.w.af(((a1*2+o)*9+e)*4+a0,new A.dS(a4.x,t,a6,n,a7))
if(a2<0)return
o=q.i(0,s)
o.toString
if(a<o){q.l(0,s,a)
a4.y.i(0,s).ck(0,new A.dT(a))}q=a4.y
a3=q.i(0,s).i(0,a)
if(a3==null||a2>a3.e){q=q.i(0,s)
q.toString
if(!(a7<n.length))return A.c(n,a7)
q.l(0,a,A.iE(t,a6,n[a7],a,a2,A.ii(j,u.S),null))}else if(a2===a3.e){a3.f.A(0,j)
q=a3.r
if(q.length<40){if(!(a7<n.length))return A.c(n,a7)
B.a.j(q,A.iE(t,a6,n[a7],a,a2,B.ao,null))}}},
$S:43}
A.dR.prototype={
$1(a){var t
A.u(a)
t=this.a
if(!(a>=0&&a<t.length))return A.c(t,a)
return t[a]},
$S:3}
A.dQ.prototype={
$2(a,b){var t=this.a
if(!(a>=0&&a<34))return A.c(t,a)
if(t[a]===0)B.a.j(this.b,a)
B.a.l(t,a,t[a]+b)},
$S:36}
A.dS.prototype={
$0(){var t=this,s=t.d,r=t.e
if(!(r<s.length))return A.c(s,r)
r=t.a.br(t.b,t.c,s[r])
s=r==null?null:r.a
return s==null?-1:s},
$S:14}
A.dT.prototype={
$2(a,b){A.u(a)
u.n.a(b)
return a>this.a+2},
$S:33}
A.dU.prototype={
$2(a,b){var t,s,r
u.L.a(a)
for(t=this.a,s=this.b,r=0;r<t;++r)if(!B.a.a2(a,r))s.$3(a,b,r)},
$S:19}
A.dO.prototype={
$0(){var t=this,s=t.b,r=s?1:t.c.e
s=s?null:A.jU(t.c)
return new A.bC(t.a,r,s,A.P(34,0,!1,u.S))},
$S:31}
A.dY.prototype={
$1(a){var t=this.a
return A.hO(t.a,t.b,t.c,a)},
$S:37}
A.dV.prototype={
$2(a,b){var t,s=u.W
s.a(a)
s.a(b)
s=$.af()
t=s.i(0,a)
t.toString
s=s.i(0,b)
s.toString
return B.b.G(t,s)},
$S:9}
A.dW.prototype={
$2(a,b){var t,s=u.W
s.a(a)
s.a(b)
s=$.af()
t=s.i(0,a)
t.toString
s=s.i(0,b)
s.toString
return B.b.G(t,s)},
$S:9}
A.dX.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j,i=this,h=A.b([],u.f)
for(t=i.b.r,s=t.length,r=i.a,q=i.c,p=i.d,o=i.e,n=i.f,m=i.r,l=i.w,k=0;k<t.length;t.length===s||(0,A.e)(t),++k){j=r.bh(t[k],q,p,o,n,m,l)
if(j!=null)h.push(j)}return h},
$S:20}
A.aF.prototype={}
A.h1.prototype={
aW(a){var t,s
if(a.a!=null)return a.ga4()?1:0
if(a.d!=null)return 2
t=a.c
s=t===this.c?1:0
t=t===this.d?2:0
return 3+s+t},
cj(a,b,c){var t,s,r,q,p,o,n,m,l,k
u.L.a(a)
t=new A.h3(this)
s=A.b([],u.t)
for(r=a.length,q=0;q<a.length;a.length===r||(0,A.e)(a),++q)s.push(t.$1(a[q]))
B.a.aa(s)
for(r=s.length,p=0,o=0;o<4;++o){if(o<r){if(!(o<r))return A.c(s,o)
n=s[o]}else n=8
p=p*9+n}s=A.q(a,u.S)
r=b==null
if(!r)s.push(b)
s.push(c)
n=s.length
m=0
q=0
for(;q<n;++q){l=s[q]
k=$.H()
if(!(l>=0&&l<k.length))return A.c(k,l)
k=k[l].a
if(k!=null)m=(m|B.b.bS(1,k.a))>>>0}s=r?0:1
r=t.$1(c)
if(typeof r!=="number")return A.j5(r)
return this.f.af(((p*2+s)*9+r)*8+m,new A.h2(this,a,b,c))},
br(a,b,c){var t,s,r,q,p
u.L.a(a)
t=A.q(a,u.S)
B.a.aa(t)
for(s=t.length,r=0,q=0;q<4;++q){if(q<s){if(!(q<s))return A.c(t,q)
p=t[q]}else p=34
r=r*35+p}t=b==null?34:b
return this.e.af((r*35+t)*35+c,new A.h5(this,a,b,c))}}
A.h3.prototype={
$1(a){var t=this.a
return t.r.af(a,new A.h4(t,a))},
$S:49}
A.h4.prototype={
$0(){var t=$.H(),s=this.b
if(!(s>=0&&s<t.length))return A.c(t,s)
return this.a.aW(t[s])},
$S:14}
A.h2.prototype={
$0(){var t=this
return t.a.br(t.b,t.c,t.d)},
$S:22}
A.h5.prototype={
$0(){var t,s,r=this,q=r.a,p=q.a,o=r.b,n=r.c,m=r.d
q=q.b
t=p.aj(new A.bt(A.hO(o,n,m,!1)),q)
s=p.aj(new A.bt(A.hO(o,n,m,!0)),q)
return t.a.length===0&&s.a.length===0?new A.bk(t.r,s.r):null},
$S:22}
A.fT.prototype={}
A.bC.prototype={
aX(a){var t,s,r=this,q=u.L
q.a(a)
t=u.S
s=A.q(a,t)
r.d=q.a(s)
B.a.az(r.e,0,34,0)
r.f=B.a.a8(a,0,new A.h0(),t)
r.r=0
r.w=!1
while(r.f>13)r.bg()},
bg(){var t,s,r,q,p,o=this,n=o.d
n===$&&A.au()
for(t=o.e,s=-1,r=1073741824,q=0;q<34;++q){if(!(q<n.length))return A.c(n,q)
if(n[q]<=t[q])continue
p=o.bY(q)
if(p<r){r=p
s=q}}if(!(s>=0&&s<n.length))return A.c(n,s)
B.a.l(n,s,n[s]-1);--o.f},
bY(a){var t,s,r=this,q=r.a.b
if(!(a<q.length))return A.c(q,a)
if(!q[a])return 0
q=r.d
q===$&&A.au()
if(!(a<q.length))return A.c(q,a)
t=q[a]
q=r.bR(a,t)
s=r.c
if(s==null)s=null
else{if(!(a<34))return A.c(s,a)
s=s[a]}return q+((s==null?0:s)>=t?200:0)},
bR(a,b){var t,s,r,q,p,o,n,m,l,k,j,i=this
if(b>=3)return 1000
if(b===2){for(t=i.a.a,s=t.length,r=i.d,q=0,p=0;p<s;++p){o=t[p]
r===$&&A.au()
if(!(o<r.length))return A.c(r,o)
if(r[o]>=2)++q}return q>5?60:100}n=10
if(!i.w)for(t=i.a.c,s=t.length,r=i.d,p=0;p<s;++p){m=t[p]
if(a<m||a>=m+3)continue
for(l=m+3,o=m,k=0;o<l;++o){if(o!==a){r===$&&A.au()
if(!(o<r.length))return A.c(r,o)
j=r[o]>0}else j=!1
if(j)++k}if(k===2)l=40
else l=k===1?20:10
n=Math.max(n,l)}return n},
aT(a){var t,s,r,q,p,o,n,m,l,k,j=this,i=!0
if(!j.w)if(j.r<3){t=j.a
s=t.b
if(!(a<s.length))return A.c(s,a)
if(s[a]){i=j.d
i===$&&A.au()
if(!(a<i.length))return A.c(i,a)
i=i[a]!==0||t.c.length===0}}if(i)return!1
i=j.d
i===$&&A.au()
for(t=j.a.c,s=t.length,r=i.length,q=!1,p=0;p<s;++p){o=t[p]
if(!(o<r))return A.c(i,o)
n=!1
if(i[o]>0){m=o+1
if(!(m<r))return A.c(i,m)
if(i[m]>0){n=o+2
if(!(n<r))return A.c(i,n)
n=i[n]>0}}if(n)return!1
if(a>=o&&a<o+3){for(n=o+3,l=o,k=!0;l<n;++l){if(l!==a){if(!(l<r))return A.c(i,l)
m=i[l]===0}else m=!1
if(m)k=!1}if(k)q=!0}}if(q){j.w=!0;++j.r
for(s=t.length,r=i.length,p=0;p<s;++p){o=t[p]
if(a<o||a>=o+3)continue
for(n=o+3,l=o,k=!0;l<n;++l){if(l!==a){if(!(l<r))return A.c(i,l)
m=i[l]===0}else m=!1
if(m)k=!1}if(k){for(i=j.e,l=o;l<n;++l){if(!(l<34))return A.c(i,l)
B.a.l(i,l,i[l]+1)}break}}}return q},
ai(a,b){var t,s=this,r=s.d
r===$&&A.au()
if(!(a<r.length))return A.c(r,a)
B.a.l(r,a,r[a]+1);++s.f
r=s.a.b
if(!(a<r.length))return A.c(r,a)
t=r[a]?s.b_(b,a):0
if(t>0)return t
while(s.f>13)s.bg()
return 0},
aV(a,b){var t,s=this,r=s.a.b
if(!(a<r.length))return A.c(r,a)
if(!r[a]||s.f!==13)return 0
r=s.d
r===$&&A.au()
if(!(a<r.length))return A.c(r,a)
B.a.l(r,a,r[a]+1)
t=s.b_(!0,a)
r=s.d
if(!(a<r.length))return A.c(r,a)
B.a.l(r,a,r[a]-1)
return t},
bt(a){var t,s,r,q,p,o=this,n=o.a,m=n.b
if(!(a<m.length))return A.c(m,a)
if(m[a]){m=o.d
m===$&&A.au()
if(!(a<m.length))return A.c(m,a)
m=m[a]!==2||o.r>=3}else m=!0
if(m)return!1
for(n=n.a,m=n.length,t=o.d,s=0,r=0;r<m;++r){q=n[r]
t===$&&A.au()
if(!(q<t.length))return A.c(t,q)
if(t[q]>=3){++s
p=s>=4}else p=!1
if(p)return!1}B.a.l(o.e,a,3);++o.r
return!0},
b_(a7,a8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4=this,a5={},a6=a4.d
a6===$&&A.au()
if(!(a8<a6.length))return A.c(a6,a8)
if(a6[a8]<2&&!B.a.L(a4.a.c,new A.fZ(a8,a6)))return 0
t=u.t
s=A.b([],t)
r=A.b([],t)
for(q=a4.a,p=q.a,o=p.length,n=0;n<p.length;p.length===o||(0,A.e)(p),++n){m=p[n]
if(!(m<a6.length))return A.c(a6,m)
l=a6[m]
if(l>=2)B.a.j(r,m)
if(l>=3)B.a.j(s,m)}l=s.length
if(l>=3)p=l===3&&q.c.length===0
else p=!0
if(p)return 0
p=A.b([],t)
for(q=q.c,o=q.length,n=0;n<q.length;q.length===o||(0,A.e)(q),++n){k=q[n]
j=a6.length
if(!(k<j))return A.c(a6,k)
i=!1
if(a6[k]>0){h=k+1
if(!(h<j))return A.c(a6,h)
if(a6[h]>0){i=k+2
if(!(i<j))return A.c(a6,i)
i=a6[i]>0
j=i}else j=i}else j=i
if(j)p.push(k)}if(l===3&&p.length===0)return 0
a5.a=0
g=new A.h_(a5,a4,a8,r,a6,a7)
for(f=0;f<l;f=e)for(e=f+1,d=e;d<l;d=c)for(c=d+1,b=c;b<l;b=a){for(a=b+1,a0=a;a0<l;++a0){q=s.length
if(!(f<q))return A.c(s,f)
o=s[f]
if(!(d<q))return A.c(s,d)
j=s[d]
if(!(b<q))return A.c(s,b)
i=s[b]
if(!(a0<q))return A.c(s,a0)
g.$2(A.b([o,j,i,s[a0]],t),null)}for(q=p.length,n=0;n<p.length;p.length===q||(0,A.e)(p),++n){k=p[n]
o=s.length
if(!(f<o))return A.c(s,f)
j=s[f]
if(!(d<o))return A.c(s,d)
i=s[d]
if(!(b<o))return A.c(s,b)
a1=A.b([j,i,s[b]],t)
for(o=k+3,a2=k,a3=!0;a2<o;++a2){if(!(a2>=0&&a2<a6.length))return A.c(a6,a2)
j=a6[a2]
if(j-(B.a.a2(a1,a2)?3:0)<1)a3=!1}if(a3)g.$2(a1,k)}}return a5.a}}
A.h0.prototype={
$2(a,b){return A.u(a)+A.u(b)},
$S:11}
A.fZ.prototype={
$1(a){var t,s,r,q
A.u(a)
t=this.a
s=!1
if(t>=a)if(t<a+3){t=this.b
r=t.length
if(!(a>=0&&a<r))return A.c(t,a)
if(t[a]>0){q=a+1
if(!(q<r))return A.c(t,q)
if(t[q]>0){s=a+2
if(!(s<r))return A.c(t,s)
s=t[s]>0
t=s}else t=s}else t=s}else t=s
else t=s
return t},
$S:3}
A.h_.prototype={
$2(a6,a7){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5=this
u.L.a(a6)
t=a5.c
if(!B.a.a2(a6,t))s=a7!=null&&t>=a7&&t<a7+3
else s=!0
for(r=a5.d,q=r.length,p=a5.a,o=a5.f,n=a5.b,m=n.a,l=m.e,m=m.d,k=a7!=null,j=a5.e,i=!s,h=u.S,g=u.x,n=n.b,f=0;f<r.length;r.length===q||(0,A.e)(r),++f){e=r[f]
if(i&&e!==t)continue
if(!(e>=0&&e<j.length))return A.c(j,e)
d=j[e]
if(B.a.a2(a6,e))d-=3
if((k&&e>=a7&&e<a7+3?d-1:d)<2)continue
if(m){c=A.b1(g)
b=A.q(a6,h)
if(k)b.push(a7)
b.push(e)
a=b.length
a0=0
for(;a0<b.length;b.length===a||(0,A.e)(b),++a0){a1=b[a0]
a2=$.H()
if(!(a1>=0&&a1<a2.length))return A.c(a2,a1)
a2=a2[a1].a
if(a2!=null)c.j(0,a2)}if(c.a<2)continue}a3=l.cj(a6,a7,e)
if(a3==null||a3.a<n)continue
a4=o?a3.a:a3.b
if(a4>p.a)p.a=a4}},
$S:19}
A.ap.prototype={
K(){return"Who."+this.b}}
A.fQ.prototype={
$1(a){return u.by.a(a).c===this.a},
$S:25}
A.fR.prototype={
$0(){return A.at(A.hy('Unknown "who": '+this.a))},
$S:26}
A.d2.prototype={}
A.c6.prototype={
aE(a){var t=u.M.a(this.e.i(0,a))
t=t==null?null:J.bI(t,u.N)
return t==null?B.K:t}}
A.d4.prototype={}
A.aJ.prototype={
K(){return"ExposedPungs."+this.b}}
A.d3.prototype={}
A.e2.prototype={
bn(a){var t=this.d.i(0,a)
return t==null?A.at(A.b9('Rules file has no extra "'+a+'"')):t},
ae(a){var t=this.e.i(0,a)
return t==null?A.at(A.b9('Rules file has no double "'+a+'"')):t}}
A.e3.prototype={
$2(a,b){if(J.aU(b.i(0,"houseRule"),!0))B.a.j(this.a,a)},
$S:27}
A.aO.prototype={
K(){return"SettlementLevel."+this.b}}
A.ej.prototype={}
A.a9.prototype={
p(a){return this.b+": "+this.c}}
A.d0.prototype={}
A.e4.prototype={
aH(a,b){var t=!0
switch(a.a){case 0:break
case 1:break
case 2:break
default:t=null}return t},
co(a,b){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=A.b([],u.T)
for(t=a.a,s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r){q=t[r]
if(q.a===B.r){p=q.b
if(p.a!=null){p=p.b
p.toString
p=p>7}else p=!0}else p=!1
if(p)B.a.j(f,"A chow is chosen by its lowest tile, which must be a suit tile from 1 to 7 (got "+q.b.gaC()+").")}o=A.I(u.W,u.S)
for(t=a.gaq(),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r){n=t[r]
p=o.i(0,n)
o.l(0,n,(p==null?0:p)+1)}for(t=new A.a7(o,o.$ti.h("a7<1,2>")).gt(0);t.k();){m=t.d
s=m.b
if(s>4)B.a.j(f,"There are only four of each tile, but this hand has "+s+" \xd7 "+m.a.gaC()+".")}l=A.b1(u.R)
for(r=0;!1;++r){k=B.w[r]
if(!l.j(0,k))B.a.j(f,A.x(k.gaC())+" is entered twice.")}j=a.gbq().gm(0)
i=a.gcf().gm(0)
if(j>4)B.a.j(f,"A hand can hold at most four sets plus a pair; this one has "+j+" sets.")
if(j!==4||i!==1){t=j===1?"set":"sets"
s=i===1?"pair":"pairs"
B.a.j(f,"A winning hand needs four sets and a pair; this one has "+j+" "+t+" and "+i+" "+s+".")}h=A.hH(a.gaq())
g=B.a.I(a.gaq(),new A.eh())
if(h.a>1&&!g&&!this.b.a){t=A.l(h)
B.a.j(f,"This hand mixes "+new A.aZ(h,t.h("p(1)").a(new A.ei()),t.h("aZ<1,p>")).S(0," and ")+'. An ordinary winning hand must be all one suit (winds and dragons allowed). Turn on "Allow mixed suits" to score it.')}if(a.gav()>1&&!this.b.b)B.a.j(f,"This hand has "+a.gav()+' chows; only one is allowed. Turn on "Allow more than one chow" to score it.')
return f},
aj(a,b){var t=this.co(a,b)
if(t.length!==0)return new A.d0(t,B.ab,0)
return this.bP(a,b)},
bP(d0,d1){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2=this,c3="drawn_from_wall",c4="winMethods",c5="no_chows",c6="concealed_mah_jong",c7=u.r,c8=A.b([],c7),c9=A.b([],c7)
c7=u.T
t=A.b([],c7)
s=new A.e6(c2,d1,c8)
r=new A.e5(c2,d1,c9)
for(q=d0.a,p=q.length,o=c2.a,n=o.b,m=d1.a,l=d1.b,k=0;k<q.length;q.length===p||(0,A.e)(q),++k){j=q[k]
i=j.b
h=j.a
switch(h.a){case 3:h=i.d==null
if(!h)s.$2$text("pair_dragons","Pair of "+i.ga9())
g=i.c
f=g!=null
if(f&&g===m)s.$2$text("pair_own_wind","Pair of "+i.ga9()+" (own wind)")
if(f&&g===l)s.$2$text("pair_round_wind","Pair of "+i.ga9()+" (wind of the round)")
if(h){if(f)h=g===m||g===l
else h=!1
h=!h}else h=!1
if(h)B.a.j(c8,new A.a9(j.aw(),0))
break
case 0:e=n.i(0,"chow")
if(e==null)e=A.at(A.b9('Rules file has no set "chow"'))
h=j.aw()
B.a.j(c8,new A.a9(h,j.c?e.d:e.c))
break
case 1:case 2:if(!(i.c!=null||i.d!=null))if(i.a!=null){g=i.b
g=g===1||g===9}else g=!1
else g=!0
g=g?"major":"simple"
d=h.b+"_"+g
e=n.i(0,d)
if(e==null)e=A.at(A.b9('Rules file has no set "'+d+'"'))
h=j.aw()
B.a.j(c8,new A.a9(h,j.c?e.d:e.c))
break}}for(p=o.c,k=0;!1;++k){c=B.w[k]
c.gce()
B.a.j(c8,new A.a9(A.x(c.gaC()),p))}if(J.hv(o.bn(c3).aE(c4),"discard"))s.$1(c3)
s.$1("mah_jong")
for(p=A.r(q),n=p.h("k(1)").a(new A.e7()),h=B.a.gt(q),p=new A.bd(h,n,p.h("bd<1>"));p.k();){n=h.gn()
i=n.b
if(i.d!=null){g=n.a.b
if(0>=g.length)return A.c(g,0)
r.$2$text("dragon_pung",g[0].toUpperCase()+B.h.am(g,1)+" of "+i.ga9())}g=i.c
f=g!=null
if(f&&g===m){b=n.a.b
if(0>=b.length)return A.c(b,0)
r.$2$text("own_wind_pung",b[0].toUpperCase()+B.h.am(b,1)+" of own wind ("+g.c+")")}if(f&&g===l){n=n.a.b
if(0>=n.length)return A.c(n,0)
r.$2$text("round_wind_pung",n[0].toUpperCase()+B.h.am(n,1)+" of the wind of the round ("+g.c+")")}}for(p=u.bD,n=u.eH,m=n.h("d.E"),k=0;k<2;++k){a=B.a8[k]
a0=A.q(new A.A(B.w,p.a(new A.e8(a)),n),m)
a1=a===B.A?"flowers":"seasons"
if(a0.length===4)r.$1("bouquet_"+a1)
else{if(B.a.L(a0,new A.e9(d1)))r.$1("own_"+a.b)
if(a0.length===3)B.a.j(t,"One "+a.b+" tile away from a bouquet of "+a1+" (2 doubles in total).")}}a2=d0.gaq()
p=a2.length
if(p!==0){a3=A.hH(a2)
a4=B.a.L(a2,new A.ea())
a5=B.a.I(a2,new A.eb())
a6=d0.gav()===0
if(a5){r.$1("honours_only")
p=A.r(a2)
a7=A.hH(new A.A(a2,p.h("k(1)").a(new A.ec()),p.h("A<1>")))
if(a7.a===1)r.$2$text("terminals_one_suit","Honour hand with the terminals all "+a7.gV(0).d)}else{p=a3.a===1
if(p&&!a4){r.$1("purity")
a8=o.ae("purity")
if(a6&&J.hv(a8.aE("alsoGrants"),c5)){e=o.ae(c5)
B.a.j(c9,new A.a9(e.b+" (with all one suit)",e.d))}}else{if(p)r.$1("one_suit_honours")
if(a6)r.$1(c5)}}a9=c2.aH(o.ae(c5).c,d1)
p=!a5
if(p&&d0.gav()===1&&a9)B.a.j(t,"One chow away from the no-chows double: a pung there would also score more points.")
if(a3.a===2&&p){b0=A.I(u.c,u.S)
for(p=q.length,k=0;k<q.length;q.length===p||(0,A.e)(q),++k){n=q[k].b.a
if(n!=null){m=b0.i(0,n)
b0.l(0,n,(m==null?0:m)+1)}}q=b0.$ti.h("a7<1,2>")
p=q.h("A<d.E>")
b1=A.q(new A.A(new A.a7(b0,q),q.h("k(d.E)").a(new A.ed()),p),p.h("d.E"))
q=b1.length
if(q===1)B.a.j(t,"One set away from one suit: the "+B.a.gV(b1).a.d+" set is the odd one out.")}}b2=o.ae(c6)
b3=d0.gbq().I(0,new A.ee())
b4=J.hv(b2.aE(c4),"discard")
if(b3&&b4)r.$1(c6)
else if(b3)B.a.j(t,"A concealed hand won on a discard: drawing the winning tile yourself would have earned Concealed Mah Jong (2 doubles).")
q=u.S
b5=B.a.a8(c8,0,new A.ef(),q)
B.a.a8(c9,0,new A.eg(),q)
b6=A.b(["Basic points: "+A.hW(b5)],c7)
for(c7=c9.length,b7=b5,k=0;k<c9.length;c9.length===c7||(0,A.e)(c9),++k){b8=c9[k]
for(q=b8.c,p="\xd7 2 ("+b8.b+") = ",b9=0;b9<q;++b9){b7*=2
B.a.j(b6,p+A.hW(b7))}}c0=o.a
c1=b7>=c0?c0:b7
if(b7>c0)B.a.j(b6,"Capped at the limit: "+A.hW(c0))
return new A.d0(B.K,c9,c1)}}
A.eh.prototype={
$1(a){u.W.a(a)
return a.c!=null||a.d!=null||a.ga4()},
$S:2}
A.ei.prototype={
$1(a){return u.c.a(a).d},
$S:28}
A.e6.prototype={
$2$text(a,b){var t=this.a,s=t.a.bn(a)
if(!t.aH(s.c,this.b))return
t=b==null?s.b:b
B.a.j(this.c,new A.a9(t,s.d))},
$1(a){return this.$2$text(a,null)},
$S:29}
A.e5.prototype={
$3$count$text(a,b,c){var t=this.a,s=t.a.ae(a)
if(!t.aH(s.c,this.b))return
t=c==null?s.b:c
B.a.j(this.c,new A.a9(t,s.d))},
$1(a){return this.$3$count$text(a,null,null)},
$2$text(a,b){return this.$3$count$text(a,null,b)},
$S:30}
A.e7.prototype={
$1(a){var t=u.o.a(a).a
return t===B.O||t===B.an},
$S:7}
A.e8.prototype={
$1(a){u.R.a(a).gcu()
return!1},
$S:23}
A.e9.prototype={
$1(a){u.R.a(a).gce()
return!1},
$S:23}
A.ea.prototype={
$1(a){u.W.a(a)
return a.c!=null||a.d!=null},
$S:2}
A.eb.prototype={
$1(a){u.W.a(a)
return a.c!=null||a.d!=null||a.ga4()},
$S:2}
A.ec.prototype={
$1(a){return u.W.a(a).ga4()},
$S:2}
A.ed.prototype={
$1(a){return u.fs.a(a).b===1},
$S:32}
A.ee.prototype={
$1(a){return u.o.a(a).c},
$S:7}
A.ef.prototype={
$2(a,b){return A.u(a)+u.I.a(b).c},
$S:18}
A.eg.prototype={
$2(a,b){return A.u(a)+u.I.a(b).c},
$S:18}
A.a_.prototype={
aS(a,b,c,d,e,f){var t,s,r,q,p=this,o=u._
o.a(a)
o.a(e)
o.a(c)
t=p.e.$0()
if(t==null)t=A.b([p.c],u.g)
s=p.r.$0()
if(s==null){o=A.q(p.b,u.W)
B.a.A(o,p.c)
s=A.b([o],u.g)}r=p.a.f===B.H
o=new A.fK(p,t,a,s,r,f,e,c,b,d)
if(!r||b)return o.$0()
q=B.b.N(Math.max(1,18-f),2)
return B.a.ag(A.b([o.$0().aU(B.W),o.$1$claimFromTurn(q).aU(B.X),o.$1$canClaim(!1).aU(B.Y)],u.dT),new A.fJ())}}
A.fK.prototype={
$2$canClaim$claimFromTurn(a,b){var t=this,s=J.a5(t.b),r=t.a,q=t.e,p=a&&r.a.f!==B.o
return A.i1(t.c,A.ic(t.d,p,new A.fL(r,q),new A.fM(r,q)),!0,b,t.w,t.y,t.r,t.x,t.f,s)},
$0(){return this.$2$canClaim$claimFromTurn(!0,0)},
$1$claimFromTurn(a){return this.$2$canClaim$claimFromTurn(!0,a)},
$1$canClaim(a){return this.$2$canClaim$claimFromTurn(a,0)},
$S:34}
A.fM.prototype={
$1(a){var t
if(!A.aq(a))t=this.a.a.d
else{t=this.a.a
if(t.f===B.o)t=0
else{t=t.d
if(this.b)t=B.b.N(t,2)}}return t},
$S:12}
A.fL.prototype={
$1(a){var t
if(!a)t=this.a.a.e
else{t=this.a.a
if(t.f===B.o)t=0
else{t=t.e
if(this.b)t=B.b.N(t,2)}}return t},
$S:12}
A.fJ.prototype={
$2(a,b){var t=u.e3
t.a(a)
t.a(b)
return b.b>a.b+1e-9?b:a},
$S:35}
A.b8.prototype={}
A.j.prototype={}
A.b7.prototype={
cg(a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=u._
a0.a(a1)
t=A.er(a1)
if(new A.aj(t,A.l(t).h("aj<2>")).L(0,new A.fD()))return B.ad
s=a.a
r=A.b([],u.J)
for(q=new A.b7(s,!0,!1).ap(a2),q=new A.a7(q,A.l(q).h("a7<1,2>")).gt(0),p=u.dl,o=u.W,n=u.S,m=u.Q,s=s.f;q.k();){l=q.d
k=s.i(0,l.a)
if(k==null)continue
for(j=J.L(l.b.$1(new A.j(t,B.i))),i=null;j.k();){h=j.gn()
if(i==null||h.b.length<i.b.length)i=h}if(i==null)continue
j=i.a
g=A.cN(o,n)
g.A(0,j)
f=A.b([],m)
e=A.b([],m)
for(j=a1.length,d=0;d<a1.length;a1.length===j||(0,A.e)(a1),++d){c=a1[d]
b=g.i(0,c)
if((b==null?0:b)>0){b=g.i(0,c)
b.toString
g.l(0,c,b-1)
B.a.j(e,c)}else B.a.j(f,c)}j=A.q(i.b,o)
B.a.H(j,new A.fE())
g=A.hJ(new A.fF(a,a1,a2,l),a0)
A.hJ(new A.fG(a,a1,a2,l),p)
B.a.j(r,new A.a_(k,f,j,g,A.hJ(new A.fH(a,a1,a2,l),a0)))}B.a.H(r,new A.fI())
return r},
bK(a0,a1,a2){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a
u._.a(a0)
t=new A.b7(this.a,!0,!0).ap(a1).i(0,a2)
if(t==null)return B.L
s=J.jx(t.$1(new A.j(A.er(a0),B.i)))
if(s.length===0)return B.L
r=A.r(s)
q=new A.Q(s,r.h("a(1)").a(new A.es()),r.h("Q<1,a>")).ag(0,B.B)
p=A.b1(u.N)
o=A.b([],u.F)
for(r=s.length,n=u.bw,m=u.eb,l=u.W,k=u.S,j=u.Q,i=0;i<s.length;s.length===r||(0,A.e)(s),++i){h=s[i]
g=h.b
if(g.length!==q)continue
f=A.cN(l,k)
f.A(0,h.a)
e=A.b([],j)
for(d=a0.length,c=0;c<a0.length;a0.length===d||(0,A.e)(a0),++c){b=a0[c]
a=f.i(0,b)
if((a==null?0:a)>0){a=f.i(0,b)
a.toString
f.l(0,b,a-1)}else B.a.j(e,b)}B.a.H(e,A.hr())
g=A.q(g,l)
B.a.H(g,A.hr())
f=A.r(g)
if(!p.j(0,new A.Q(e,n.a(new A.et()),m).S(0,",")+"|"+new A.Q(g,f.h("p(1)").a(new A.eu()),f.h("Q<1,p>")).S(0,",")))continue
B.a.j(o,new A.b8())
if(o.length>=200)break}return o},
bZ(a,b,c){var t,s,r,q,p,o,n
u._.a(a)
t=new A.b7(this.a,!0,!0).ap(b).i(0,c)
if(t==null)return B.x
s=A.b1(u.N)
r=A.b([],u.g)
for(q=J.L(t.$1(new A.j(A.er(a),B.i))),p=u.W;q.k();){o=A.q(q.gn().b,p)
B.a.H(o,A.hr())
n=A.r(o)
if(s.j(0,new A.Q(o,n.h("p(1)").a(new A.fA()),n.h("Q<1,p>")).S(0,",")))B.a.j(r,o)}if(r.length===0)return r
B.a.H(r,new A.fB())
q=u.gI
q=A.iy(new A.A(r,u.dW.a(new A.fC(J.a5(B.a.gV(r))+2)),q),300,q.h("d.E"))
q=A.q(q,A.l(q).h("d.E"))
return q},
bV(a,b,c){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
u._.a(a)
t=new A.b7(this.a,!0,!0).ap(b).i(0,c)
if(t==null)return B.x
s=A.b1(u.N)
r=A.b([],u.ap)
for(q=J.L(t.$1(new A.j(A.er(a),B.i))),p=u.W,o=u.S;q.k();){n=q.gn()
m=n.a
l=A.cN(p,o)
l.A(0,m)
n=n.b
m=A.q(n,p)
for(k=a.length,j=0;j<a.length;a.length===k||(0,A.e)(a),++j){i=a[j]
h=l.i(0,i)
if((h==null?0:h)>0){h=l.i(0,i)
h.toString
l.l(0,i,h-1)}else B.a.j(m,i)}B.a.H(m,A.hr())
l=A.r(m)
if(s.j(0,new A.Q(m,l.h("p(1)").a(new A.ft()),l.h("Q<1,p>")).S(0,",")))B.a.j(r,new A.bk(n.length,m))}if(r.length===0)return B.x
B.a.H(r,new A.fu())
g=B.a.gV(r).a+1
q=A.b([],u.g)
for(p=A.cb(r,0,A.j3(600,"count",o),u.w),o=p.$ti,p=new A.K(p,p.gm(0),o.h("K<J.E>")),o=o.h("J.E");p.k();){n=p.d
if(n==null)n=o.a(n)
f=n.a
i=n.b
if(f<=g)q.push(i)}return q},
q(a,b){return new A.fs(this,a,u.L.a(b))},
u(a){return new A.fm(this,u.gs.a(a))},
aN(a){return new A.fv(this,u.v.a(a))},
U(a,b){u.v.a(a)
u.B.a(b)
return this.b?b:new A.fl(a)},
ad(a,b){return new A.eG(this,u._.a(a),b)},
b9(a,b){return new A.eE(this,u.a9.a(a),b)},
bL(a,b){return new A.eA(this,u._.a(a),b)},
v(a){var t,s,r
u._.a(a)
t=A.b([],u.m)
for(s=a.length,r=0;r<a.length;a.length===s||(0,A.e)(a),++r)t.push(this.q(a[r],B.p))
return this.u(t)},
an(a){var t,s=A.b([],u.m)
for(t=1;t<=7;++t)s.push(this.v(A.w(a,t,t+2)))
return A.v(s)},
M(a){var t,s,r,q
u._.a(a)
t=A.b([],u.m)
for(s=A.jP(a,A.r(a).c),s=A.ke(s,s.r,A.l(s).c),r=s.$ti.c;s.k();){q=s.d
t.push(this.q(q==null?r.a(q):q,B.p))}return A.v(t)},
bD(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=u.m,f=A.b([],g)
for(t=[1,2,3,4,5,6],s=t.length,r=0;r<s;++r){q=t[r]
p=[1,2,3,4,5,6]
o=q+3
n=0
for(;n<6;++n){m=p[n]
l=[1,2,3,4,5,6]
k=m+3
j=0
for(;j<6;++j){i=l[j]
f.push(h.u(A.b([h.v(A.w(B.k,q,o)),h.v(A.w(B.u,m,k)),h.v(A.w(B.f,i,i+3))],g)))}}}f=A.v(f)
t=A.b([],g)
for(s=$.cs(),p=s.length,r=0;r<s.length;s.length===p||(0,A.e)(s),++r)t.push(h.q(s[r],B.e))
return h.u(A.b([f,A.v(t)],g))},
ap(d8){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=this,c9=null,d0=new A.f(c9,c9,d8,c9),d1=new A.f(c9,c9,c9,B.F),d2=new A.f(c9,c9,c9,B.E),d3=new A.fk(),d4=new A.fg(c8,d3),d5=new A.fi(c8),d6=u.m,d7=A.b([],d6)
for(t=0;t<3;++t)d7.push(c8.ad(A.w(B.c[t],1,9),5))
s=A.v(d7)
d7=d4.$1(new A.eT(c8))
r=d3.$1(new A.eU(c8))
q=d3.$1(new A.eV(c8))
p=d3.$1(new A.f5(c8))
o=A.b([],d6)
for(n=A.fp(),m=n.length,t=0;t<n.length;n.length===m||(0,A.e)(n),++t){l=n[t]
o.push(c8.u(A.b([c8.v(A.w(l.a,1,7)),c8.v(A.w(l.b,1,7))],d6)))}o=A.v(o)
n=d3.$1(new A.f9(c8,d0,d1))
m=d3.$1(new A.fa(c8))
l=A.b([],d6)
for(t=0;t<3;++t){k=B.c[t]
for(j=0;j<3;++j){i=B.c[j]
for(h=k!==i,g=0;g<3;++g){f=B.c[g]
if(h&&i!==f&&k!==f)l.push(c8.u(A.b([c8.v(A.w(k,2,8)),c8.M(A.w(k,2,8)),c8.q(new A.f(i,1,c9,c9),B.d),c8.q(new A.f(f,9,c9,c9),B.d)],d6)))}}}l=A.v(l)
h=A.b([],d6)
for(t=0;t<3;++t)h.push(c8.an(B.c[t]))
e=$.ah()
h.push(c8.v(e))
h.push(c8.M(e))
h=c8.u(h)
e=c8.bD(!1)
d=c8.aN(new A.fb())
c=A.b([],d6)
for(k=1;k<=5;k=a){b=k+2
a=k+1
c.push(c8.u(A.b([c8.v(A.w(B.f,k,b)),c8.v(A.w(B.f,a,a+2)),c8.v(A.w(B.f,b,b+2))],d6)))}c=A.v(c)
b=c8.an(B.f)
a0=A.b([],d6)
for(a1=A.w(B.f,1,9),a2=a1.length,t=0;t<a1.length;a1.length===a2||(0,A.e)(a1),++t)a0.push(c8.q(a1[t],B.e))
d=c8.u(A.b([d,c,b,A.v(a0)],d6))
c=A.b([],d6)
for(b=A.fp(),a0=b.length,a1=u.k,t=0;t<b.length;b.length===a0||(0,A.e)(b),++t){a2=b[t]
c.push(c8.b9(A.b([a2.a,a2.b],a1),7))}c=c8.U(new A.fc(),A.v(c))
b=A.b([],d6)
for(a0=A.fp(),a1=a0.length,t=0;t<a0.length;a0.length===a1||(0,A.e)(a0),++t){a2=a0[t]
k=a2.a
i=a2.b
for(a3=1;a3<=9;++a3)b.push(c8.u(A.b([c8.q(new A.f(k,a3,c9,c9),B.p),c8.q(new A.f(i,a3,c9,c9),B.p),c8.U(new A.fd(),c8.b9(B.c,4))],d6)))}b=A.v(b)
a0=A.b([],d6)
for(a1=u.W,t=0;t<3;++t){a2=A.q(A.w(B.c[t],1,9),a1)
B.a.A(a2,$.cs())
a0.push(c8.ad(a2,7))}a0=c8.U(new A.fe(),A.v(a0))
a1=$.H()
a2=A.r(a1)
a4=a2.h("A<1>")
a1=A.q(new A.A(a1,a2.h("k(1)").a(new A.ff()),a4),a4.h("d.E"))
a1=c8.U(new A.eW(),c8.ad(a1,7))
a2=A.b([],d6)
for(t=0;t<3;++t)a2.push(c8.ad(A.w(B.c[t],1,9),7))
a2=c8.U(new A.eX(),A.v(a2))
a4=c8.u(A.b([c8.v($.ah()),c8.U(new A.eY(),s)],d6))
a5=c8.u(A.b([c8.q(d1,B.e),c8.q(d2,B.e),c8.U(new A.eZ(),c8.ad(A.w(B.k,1,9),5))],d6))
a6=A.b([c8.q(new A.f(B.k,1,c9,c9),B.a5)],d6)
for(a7=[2,3,4,6,8],a8=a7.length,t=0;t<a8;++t)a6.push(c8.q(new A.f(B.k,a7[t],c9,c9),B.e))
a6=c8.u(a6)
a7=$.ah()
a7=A.b([c8.v(a7),c8.M(a7)],d6)
for(t=0;t<3;++t)a7.push(c8.q(new A.f(B.c[t],1,c9,c9),B.d))
a7=c8.u(a7)
a8=$.ah()
a8=A.b([c8.v(a8),c8.M(a8)],d6)
for(t=0;t<3;++t)a8.push(c8.q(new A.f(B.c[t],9,c9,c9),B.d))
a8=c8.u(a8)
a9=A.b([],d6)
for(b0=0;b0<3;++b0){b1=A.b([],d6)
for(b2=$.ah(),b3=b2.length,t=0;t<b2.length;b2.length===b3||(0,A.e)(b2),++t)b1.push(c8.q(b2[t],B.e))
a9.push(A.v(b1))}a9=c8.u(a9)
b1=A.b([],d6)
for(b2=$.ag(),b3=b2.length,t=0;t<b2.length;b2.length===b3||(0,A.e)(b2),++t)b1.push(c8.q(b2[t],B.e))
a9=c8.u(A.b([A.v(A.b([a9,c8.u(b1)],d6)),d3.$1(new A.f_(c8))],d6))
b1=A.b([],d6)
for(b2=$.ah(),b3=b2.length,t=0;t<b2.length;b2.length===b3||(0,A.e)(b2),++t)b1.push(c8.q(b2[t],B.d))
b2=A.b([],d6)
for(b3=$.H(),b4=b3.length,t=0;t<b3.length;b3.length===b4||(0,A.e)(b3),++t)b2.push(c8.q(b3[t],B.e))
b1.push(A.v(b2))
b1=c8.u(b1)
b2=d4.$1(new A.f0(c8))
b3=A.b([c8.v($.ag())],d6)
for(t=0;t<3;++t){b5=B.c[t]
b4=A.b([],d6)
for(b6=A.w(b5,1,9),b7=b6.length,j=0;j<b6.length;b6.length===b7||(0,A.e)(b6),++j)b4.push(c8.q(b6[j],B.d))
b3.push(A.v(b4))}b4=A.b([],d6)
for(t=0;t<3;++t)for(b6=A.w(B.c[t],1,9),b7=b6.length,j=0;j<b6.length;b6.length===b7||(0,A.e)(b6),++j)b4.push(c8.q(b6[j],B.e))
b3.push(A.v(b4))
b3=c8.u(b3)
b4=$.ag()
b6=c8.u(A.b([c8.v(b4),c8.M(b4),c8.U(new A.f1(),s)],d6))
b7=d4.$1(new A.f2(c8))
b8=d5.$2(d2,B.k)
b9=d5.$2(d1,B.u)
c0=d5.$2(new A.f(c9,c9,c9,B.G),B.f)
c1=d4.$1(new A.f3(c8))
c2=A.b([],d6)
for(c3=b4.length,t=0;t<b4.length;b4.length===c3||(0,A.e)(b4),++t)c2.push(c8.q(b4[t],B.d))
c2.push(d3.$1(new A.f4(c8)))
b4=c8.u(c2)
c2=new A.f6(c8).$0()
c3=d4.$1(new A.f7(c8))
c4=d4.$1(new A.f8(c8))
c5=A.b([],d6)
for(c6=$.ag(),c7=c6.length,t=0;t<c6.length;c6.length===c7||(0,A.e)(c6),++t)c5.push(c8.q(c6[t],B.e))
d6=A.b([A.v(c5),c8.q(d0,B.d)],d6)
for(t=0;t<3;++t)d6.push(c8.an(B.c[t]))
return A.bw(["wriggly_snake",d7,"run_pung_pair",r,"gretas_garden",q,"gretas_dragon",p,"gerties_garter",o,"red_lantern",n,"gates_of_heaven",m,"confused_gates",l,"windy_chow",h,"big_robert",e,"moon_bottom_well",d,"knitting",c,"triple_knitting",b,"all_pair",a0,"all_pair_honours",a1,"heavenly_twins",a2,"windfall",a4,"all_pair_ruby_jade",a5,"sparrows_sanctuary",a6,"windy_ones",a7,"windy_nines",a8,"hachi_ban",a9,"four_blessings",b1,"grand_sequence",b2,"dragonfly",b3,"dragons_breath",b6,"wriggly_dragon",b7,"green_jade",b8,"red_coral",b9,"white_opal",c0,"guardian_dragon",c1,"three_great_scholars",b4,"unique_wonder",c2,"five_odd_honours",c3,"dragons_tail",c4,"hovering_angel",c8.u(d6)],u.N,u.B)}}
A.fD.prototype={
$1(a){return A.u(a)>4},
$S:3}
A.fE.prototype={
$2(a,b){var t=u.W
t.a(a)
t.a(b)
t=$.H()
return B.b.G(B.a.bp(t,a),B.a.bp(t,b))},
$S:9}
A.fF.prototype={
$0(){var t=this
return t.a.bZ(t.b,t.c,t.d.a)},
$S:17}
A.fG.prototype={
$0(){var t=this
return t.a.bK(t.b,t.c,t.d.a)},
$S:24}
A.fH.prototype={
$0(){var t=this
return t.a.bV(t.b,t.c,t.d.a)},
$S:17}
A.fI.prototype={
$2(a,b){var t,s,r,q=u.z
q.a(a)
q.a(b)
q=a.c.length
t=b.c.length
if(q!==t)q=B.b.G(q,t)
else{q=a.a
t=q.d
s=b.a
r=s.d
q=t!==r?B.b.G(r,t):B.h.G(q.b,s.b)}return q},
$S:38}
A.es.prototype={
$1(a){return u.l.a(a).b.length},
$S:39}
A.et.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.eu.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.fA.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.fB.prototype={
$2(a,b){var t=u._
t.a(a)
t.a(b)
return B.b.G(J.a5(a),J.a5(b))},
$S:40}
A.fC.prototype={
$1(a){return J.a5(u._.a(a))<=this.a},
$S:52}
A.ft.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.fu.prototype={
$2(a,b){var t=u.w
return B.b.G(t.a(a).a,t.a(b).a)},
$S:42}
A.ev.prototype={
$0(){var t=this.a,s=t.a
return s==null?t.a=this.b.$0():s},
$S(){return this.c.h("i<0>()")}}
A.fs.prototype={
$1(a){return new A.aR(this.bw(u.l.a(a)),u.cB)},
bw(a){var t=this
return function(){var s=a
var r=0,q=2,p=[],o,n,m,l,k,j,i,h,g,f,e,d
return function $async$$1(b,c,a0){if(c===1){p.push(a0)
r=q}for(;;)switch(r){case 0:f=s.a
e=t.b
d=f.i(0,e)
if(d==null)d=0
r=!t.a.b?3:4
break
case 3:o=t.c,n=o.length,m=u.W,l=u.S,k=0
case 5:if(!(k<n)){r=7
break}j=o[k]
r=d>=j?8:9
break
case 8:i=A.cN(m,l)
i.A(0,f)
i.l(0,e,d-j)
r=10
return b.b=new A.j(i,B.i),1
case 10:case 9:case 6:++k
r=5
break
case 7:r=1
break
case 4:j=B.a.gV(t.c)
h=Math.min(d,j)
o=u.W
f=A.b0(f,o,u.S)
f.l(0,e,d-h)
o=A.q(s.b,o)
for(g=h;g<j;++g)o.push(e)
r=11
return b.b=new A.j(f,o),1
case 11:case 1:return 0
case 2:return b.c=p.at(-1),3}}}},
$S:13}
A.fm.prototype={
$1(a){var t,s,r,q,p,o=u.l,n=A.b([o.a(a)],u.C)
for(t=this.b,s=t.length,r=this.a,q=r.b,r=r.c,p=0;p<t.length;t.length===s||(0,A.e)(t),++p){n=J.jr(n,t[p],o)
if(q)n=r?A.k2(n):A.k1(n)}return n},
$S:13}
A.fw.prototype={
$1(a){return u.W.a(a).ga_()},
$S:4}
A.fx.prototype={
$0(){return this.a},
$S:10}
A.fy.prototype={
$2(a,b){var t=u.l
t.a(a)
t.a(b)
return B.b.G(a.b.length,b.b.length)},
$S:45}
A.fz.prototype={
$1(a){return u.l.a(a).b.length<=this.a},
$S:46}
A.ep.prototype={
$0(){var t,s,r,q,p,o,n=u.t,m=A.b([],n)
for(t=this.a,s=this.b,r=this.c;t<s;++t){if(!(t<r.length))return A.c(r,t)
B.a.A(m,r[t])}B.a.aa(m)
q=A.b([0],n)
for(n=m.length,p=0;p<m.length;m.length===n||(0,A.e)(m),++p){o=m[p]
B.a.j(q,B.a.gcc(q)+o)}return q},
$S:47}
A.eo.prototype={
$2(a,b){var t=this.a
if(!(a<t.length))return A.c(t,a)
if(b<J.a5(t[a])){if(!(a<t.length))return A.c(t,a)
t=J.hu(t[a],b)}else t=1048576
return t},
$S:11}
A.eq.prototype={
$3(a,b,c){var t,s,r,q,p,o,n,m=this,l=m.a
if(l.length>=m.b)return
if(b===0){if(c===m.c){t=A.q(m.d,u.S)
B.a.j(l,t)}return}if(a!==m.e){l=m.f.$2(a,b)
if(typeof l!=="number")return A.j5(l)
l=c+l>m.c}else l=!0
if(l)return
l=m.r
t=m.d
s=a+1
r=c
q=0
for(;;){if(!(a<l.length))return A.c(l,a)
p=l[a]
o=p.length
if(!(q<=Math.min(b,o)))break
if(q>0){n=q-1
if(!(n<o))return A.c(p,n)
r+=p[n]}B.a.l(t,a,q)
m.$3(s,b-q,r);++q}B.a.l(t,a,0)},
$S:48}
A.en.prototype={
$1(a){var t=this.a,s=A.r(t)
return new A.ay(t,s.h("d<j>(1)").a(new A.em(u.l.a(a))),s.h("ay<1,j>"))},
$S:13}
A.em.prototype={
$1(a){return u.B.a(a).$1(this.a)},
$S:62}
A.fv.prototype={
$1(a){u.l.a(a)
return this.a.b||this.b.$1(a.a)?A.b([a],u.C):B.y},
$S:8}
A.fl.prototype={
$1(a){return this.a.$1(u.l.a(a).a)?A.b([B.aL],u.C):B.y},
$S:8}
A.eG.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b=this
u.l.a(a)
if(b.a.c){t=A.b([],u.p)
for(s=b.b,r=s.length,q=u.t,p=a.a,o=0;o<s.length;s.length===r||(0,A.e)(s),++o){n=s[o]
m=p.i(0,n)
if(m==null)m=0
m=Math.min(m,2)
l=p.i(0,n)
t.push(A.b([2-m,2-Math.min(Math.max((l==null?0:l)-2,0),2)],q))}r=A.b([],u.C)
for(t=A.hI(t,b.c),q=t.length,o=0;o<t.length;t.length===q||(0,A.e)(t),++o)r.push(new A.eF(a,s,t[o]).$0())
return r}t=u.W
s=u.S
r=A.b0(a.a,t,s)
q=A.q(a.b,t)
k=A.I(t,s)
for(t=b.c,s=u.Q,p=b.b,j=0;j<t;++j){for(m=p.length,i=null,h=-1,o=0;o<p.length;p.length===m||(0,A.e)(p),++o){n=p[o]
g=k.i(0,n)
if(g==null)g=0
if(g>=2)continue
l=r.i(0,n)
if(l==null)l=0
f=Math.min(l,2)*3-g
if(f>h){h=f
i=n}}if(i==null)return B.y
m=k.i(0,i)
k.l(0,i,(m==null?0:m)+1)
e=r.i(0,i)
if(e==null)e=0
d=Math.min(e,2)
r.l(0,i,e-d)
m=A.b([],s)
for(c=d;c<2;++c)m.push(i)
B.a.A(q,m)}return A.b([new A.j(r,q)],u.C)},
$S:8}
A.eF.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k,j=this.a,i=u.W,h=A.b0(j.a,i,u.S)
j=A.q(j.b,i)
for(i=this.b,t=this.c,s=J.ar(t),r=u.Q,q=0;q<i.length;++q)for(p=0;p<s.i(t,q);++p){if(!(q<i.length))return A.c(i,q)
o=i[q]
n=h.i(0,o)
if(n==null)n=0
m=Math.min(n,2)
h.l(0,o,n-m)
l=A.b([],r)
for(k=m;k<2;++k)l.push(o)
B.a.A(j,l)}return new A.j(h,j)},
$S:10}
A.eE.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this
u.l.a(a)
if(c.a.c){t=A.b([],u.p)
for(s=c.b,r=A.r(s),q=r.h("k(1)"),r=r.h("A<1>"),p=u.t,o=1;o<=9;++o){n=A.b([],p)
for(m=0;m<4;++m)n.push(new A.A(s,q.a(new A.eB(a,o,m)),r).gm(0))
t.push(n)}r=A.b([],u.C)
for(t=A.hI(t,c.c),q=t.length,l=0;l<t.length;t.length===q||(0,A.e)(t),++l)r.push(new A.eC(a,t[l],s).$0())
return r}t=u.W
s=u.S
r=A.b0(a.a,t,s)
t=A.q(a.b,t)
k=A.I(s,s)
for(s=c.c,q=c.b,p=A.r(q),n=p.h("k(1)"),p=p.h("A<1>"),j=0;j<s;++j){for(i=null,h=-1,o=1;o<=9;++o){m=k.i(0,o)
if(m==null)m=0
if(m>=4)continue
g=new A.A(q,n.a(new A.eD(r,o)),p).gm(0)*10-m
if(g>h){h=g
i=o}}i.toString
f=k.i(0,i)
k.l(0,i,(f==null?0:f)+1)
for(f=q.length,l=0;l<q.length;q.length===f||(0,A.e)(q),++l){e=new A.f(q[l],i,null,null)
d=r.i(0,e)
if(d==null)d=0
if(d>0)r.l(0,e,d-1)
else B.a.j(t,e)}}return A.b([new A.j(r,t)],u.C)},
$S:8}
A.eB.prototype={
$1(a){var t=this.a.a.i(0,new A.f(u.c.a(a),this.b,null,null))
if(t==null)t=0
return t<=this.c},
$S:5}
A.eC.prototype={
$0(){var t,s,r,q,p,o,n,m,l,k=this.a,j=u.W,i=A.b0(k.a,j,u.S)
k=A.q(k.b,j)
for(j=this.b,t=J.ar(j),s=this.c,r=1;r<=9;++r)for(q=r-1,p=0;p<t.i(j,q);++p)for(o=s.length,n=0;n<s.length;s.length===o||(0,A.e)(s),++n){m=new A.f(s[n],r,null,null)
l=i.i(0,m)
if(l==null)l=0
if(l>0)i.l(0,m,l-1)
else B.a.j(k,m)}return new A.j(i,k)},
$S:10}
A.eD.prototype={
$1(a){var t=this.a.i(0,new A.f(u.c.a(a),this.b,null,null))
return(t==null?0:t)>0},
$S:5}
A.eA.prototype={
$1(a){var t,s,r,q,p,o,n,m,l,k=this
u.l.a(a)
if(k.a.c){t=A.b([],u.p)
for(s=k.b,r=s.length,q=u.t,p=a.a,o=0;o<s.length;s.length===r||(0,A.e)(s),++o){n=p.i(0,s[o])
t.push(A.b([(n==null?0:n)>0?0:1],q))}r=A.b([],u.C)
for(t=A.hI(t,k.c),q=t.length,o=0;o<t.length;t.length===q||(0,A.e)(t),++o)r.push(new A.ex(a,s,t[o]).$0())
return r}t=u.W
s=u.S
r=A.b0(a.a,t,s)
q=A.q(a.b,t)
p=k.b
n=A.r(p)
m=n.h("k(1)")
n=n.h("A<1>")
t=A.q(new A.A(p,m.a(new A.ey(r)),n),t)
B.a.A(t,new A.A(p,m.a(new A.ez(r)),n))
for(t=A.cb(t,0,A.j3(k.c,"count",s),A.r(t).c),s=t.$ti,t=new A.K(t,t.gm(0),s.h("K<J.E>")),s=s.h("J.E");t.k();){p=t.d
if(p==null)p=s.a(p)
l=r.i(0,p)
if(l==null)l=0
if(l>0)r.l(0,p,l-1)
else B.a.j(q,p)}return A.b([new A.j(r,q)],u.C)},
$S:8}
A.ex.prototype={
$0(){var t,s,r,q,p,o=this.a,n=u.W,m=A.b0(o.a,n,u.S)
o=A.q(o.b,n)
for(n=this.b,t=this.c,s=J.ar(t),r=0;r<n.length;++r){if(s.i(t,r)===0)continue
if(!(r<n.length))return A.c(n,r)
q=n[r]
p=m.i(0,q)
if(p==null)p=0
if(p>0)m.l(0,q,p-1)
else B.a.j(o,q)}return new A.j(m,o)},
$S:10}
A.ey.prototype={
$1(a){var t=this.a.i(0,u.W.a(a))
return(t==null?0:t)>0},
$S:2}
A.ez.prototype={
$1(a){var t=this.a.i(0,u.W.a(a))
return(t==null?0:t)===0},
$S:2}
A.ew.prototype={
$1(a){var t
u.K.a(a)
if(a.b!==0){t=a.a.a
t=t!=null?t===this.a:this.b}else t=!0
return t},
$S:6}
A.fo.prototype={
$2(a,b){return A.u(a)+A.u(b)},
$S:11}
A.fn.prototype={
$1(a){return(A.u(a)&1)===0},
$S:3}
A.fq.prototype={
$1(a){return(A.u(a)&1)===0},
$S:3}
A.fr.prototype={
$1(a){return A.bz(this.a,u.c.a(a),!1)},
$S:5}
A.fk.prototype={
$1(a){var t,s
u.U.a(a)
t=A.b([],u.m)
for(s=0;s<3;++s)t.push(a.$1(B.c[s]))
return A.v(t)},
$S:16}
A.fg.prototype={
$1(a){return this.b.$1(new A.fh(this.a,u.U.a(a)))},
$S:16}
A.fh.prototype={
$1(a){var t=this.a
return t.u(A.b([t.v(A.w(a,1,9)),this.b.$1(a)],u.m))},
$S:0}
A.fi.prototype={
$2(a,b){var t,s,r,q,p,o=this.a,n=u.m,m=A.b([o.q(a,B.d),o.aN(new A.fj(b))],n)
for(t=0;t<3;++t){s=A.b([],n)
for(r=A.w(b,1,9),q=r.length,p=0;p<r.length;r.length===q||(0,A.e)(r),++p)s.push(o.q(r[p],B.d))
m.push(A.v(s))}n=A.b([],n)
for(s=A.w(b,1,9),r=s.length,p=0;p<s.length;s.length===r||(0,A.e)(s),++p)n.push(o.q(s[p],B.e))
m.push(A.v(n))
return o.u(m)},
$S:55}
A.fj.prototype={
$1(a){return A.bz(u.s.a(a),this.a,!1)},
$S:1}
A.eT.prototype={
$1(a){var t=this.a,s=$.ah(),r=t.v(s),q=A.q(A.w(a,1,9),u.W)
B.a.A(q,s)
return t.u(A.b([r,t.M(q)],u.m))},
$S:0}
A.eU.prototype={
$1(a){var t,s,r,q,p=this.a,o=p.aN(new A.eS(a)),n=p.v(A.w(a,1,9)),m=u.m,l=A.b([],m)
for(t=A.w(a,1,9),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)l.push(p.q(t[r],B.d))
l=A.v(l)
t=A.b([],m)
for(s=A.w(a,1,9),q=s.length,r=0;r<s.length;s.length===q||(0,A.e)(s),++r)t.push(p.q(s[r],B.e))
return p.u(A.b([o,n,l,A.v(t)],m))},
$S:0}
A.eS.prototype={
$1(a){return A.bz(u.s.a(a),this.a,!1)},
$S:1}
A.eV.prototype={
$1(a){var t=this.a
return t.u(A.b([t.v(A.w(a,1,7)),t.v($.ah()),t.v($.ag())],u.m))},
$S:0}
A.f5.prototype={
$1(a){var t,s,r,q=this.a,p=q.v(A.w(a,1,7)),o=q.v($.ah()),n=u.m,m=A.b([],n)
for(t=$.ag(),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)m.push(q.q(t[r],B.d))
return q.u(A.b([p,o,A.v(m)],n))},
$S:0}
A.f9.prototype={
$1(a){var t=this.a
return t.u(A.b([t.v(A.w(a,1,7)),t.M(A.w(a,1,7)),t.q(this.b,B.d),t.q(this.c,B.d)],u.m))},
$S:0}
A.fa.prototype={
$1(a){var t=null,s=this.a
return s.u(A.b([s.v(A.w(a,2,8)),s.M(A.w(a,2,8)),s.q(new A.f(a,1,t,t),B.d),s.q(new A.f(a,9,t,t),B.d)],u.m))},
$S:0}
A.fb.prototype={
$1(a){return A.bz(u.s.a(a),B.f,!1)},
$S:1}
A.fc.prototype={
$1(a){u.s.a(a)
return A.c9(a)===14&&B.a.L(A.fp(),new A.eR(a))},
$S:1}
A.eR.prototype={
$1(a){var t,s,r
u.fp.a(a)
t=this.a
if(t.ga3().I(0,new A.eI(a))){s=A.b([],u.t)
for(r=1;r<=9;++r)s.push(r)
t=B.a.I(s,new A.eJ(t,a))}else t=!1
return t},
$S:57}
A.eI.prototype={
$1(a){var t,s
u.K.a(a)
if(a.b!==0){t=a.a.a
if(t!=null){s=this.a
t=t===s.a||t===s.b}else t=!1}else t=!0
return t},
$S:6}
A.eJ.prototype={
$1(a){var t,s,r,q=null
A.u(a)
t=this.a
s=this.b
r=t.i(0,new A.f(s.a,a,q,q))
if(r==null)r=0
s=t.i(0,new A.f(s.b,a,q,q))
return r===(s==null?0:s)},
$S:3}
A.fd.prototype={
$1(a){var t,s
u.s.a(a)
t=!1
if(A.c9(a)===12)if(a.ga3().I(0,new A.eP())){t=A.b([],u.t)
for(s=1;s<=9;++s)t.push(s)
t=B.a.I(t,new A.eQ(a))}return t},
$S:1}
A.eP.prototype={
$1(a){u.K.a(a)
return a.b===0||a.a.a!=null},
$S:6}
A.eQ.prototype={
$1(a){var t,s,r,q=null
A.u(a)
t=this.a
s=t.i(0,new A.f(B.k,a,q,q))
if(s==null)s=0
r=t.i(0,new A.f(B.u,a,q,q))
if(s===(r==null?0:r)){s=t.i(0,new A.f(B.k,a,q,q))
if(s==null)s=0
t=t.i(0,new A.f(B.f,a,q,q))
t=s===(t==null?0:t)}else t=!1
return t},
$S:3}
A.fe.prototype={
$1(a){u.s.a(a)
return A.hK(a)&&B.a.L(B.c,new A.eO(a))},
$S:1}
A.eO.prototype={
$1(a){return A.bz(this.a,u.c.a(a),!0)},
$S:5}
A.eW.prototype={
$1(a){u.s.a(a)
return A.hK(a)&&a.ga3().I(0,new A.eN())},
$S:1}
A.eN.prototype={
$1(a){var t
u.K.a(a)
if(a.b!==0){t=a.a
t=t.c!=null||t.d!=null||t.ga4()}else t=!0
return t},
$S:6}
A.ff.prototype={
$1(a){u.W.a(a)
return a.c!=null||a.d!=null||a.ga4()},
$S:2}
A.eX.prototype={
$1(a){u.s.a(a)
return A.hK(a)&&B.a.L(B.c,new A.eM(a))},
$S:1}
A.eM.prototype={
$1(a){return A.bz(this.a,u.c.a(a),!1)},
$S:5}
A.eY.prototype={
$1(a){return A.iv(u.s.a(a),10)},
$S:1}
A.eZ.prototype={
$1(a){u.s.a(a)
return A.c9(a)===10&&a.gah().I(0,new A.eL())&&A.bz(a,B.k,!1)},
$S:1}
A.eL.prototype={
$1(a){return(A.u(a)&1)===0},
$S:3}
A.f_.prototype={
$1(a){var t=this.a
return A.v(A.b([t.v(A.w(a,1,8)),t.v(A.w(a,2,9))],u.m))},
$S:0}
A.f0.prototype={
$1(a){var t,s,r,q=this.a,p=u.m,o=A.b([],p)
for(t=$.cs(),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)o.push(q.q(t[r],B.d))
return q.u(A.b([A.v(o),q.M(A.w(a,1,9)),q.M(A.w(a,1,9))],p))},
$S:0}
A.f1.prototype={
$1(a){return A.iv(u.s.a(a),10)},
$S:1}
A.f2.prototype={
$1(a){var t,s,r=this.a,q=$.ag(),p=r.v(q),o=u.m,n=A.b([],o)
for(t=q.length,s=0;s<q.length;q.length===t||(0,A.e)(q),++s)n.push(r.q(q[s],B.e))
return r.u(A.b([p,A.v(n)],o))},
$S:0}
A.f3.prototype={
$1(a){var t,s,r,q,p=this.a,o=u.m,n=A.b([],o)
for(t=$.ag(),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)n.push(p.q(t[r],B.d))
n=A.v(n)
t=A.b([],o)
for(s=$.ag(),q=s.length,r=0;r<s.length;s.length===q||(0,A.e)(s),++r)t.push(p.q(s[r],B.e))
return p.u(A.b([n,A.v(t)],o))},
$S:0}
A.f4.prototype={
$1(a){var t,s,r,q,p=this.a,o=u.m,n=A.b([],o)
for(t=A.w(a,1,9),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)n.push(p.q(t[r],B.d))
n.push(p.an(a))
n=A.v(n)
t=A.b([],o)
for(s=A.w(a,1,9),q=s.length,r=0;r<s.length;s.length===q||(0,A.e)(s),++r)t.push(p.q(s[r],B.e))
return p.u(A.b([n,A.v(t)],o))},
$S:0}
A.f6.prototype={
$0(){var t,s,r,q=null,p=A.q($.cs(),u.W)
for(t=u.Q,s=0;s<3;++s){r=B.c[s]
B.a.A(p,A.b([new A.f(r,1,q,q),new A.f(r,9,q,q)],t))}t=this.a
return t.u(A.b([t.v(p),t.M(p)],u.m))},
$S:58}
A.f7.prototype={
$1(a){var t=this.a
return t.U(new A.eK(),t.bL($.cs(),5))},
$S:0}
A.eK.prototype={
$1(a){u.s.a(a)
return A.c9(a)===5&&a.ga3().I(0,new A.eH())},
$S:1}
A.eH.prototype={
$1(a){var t
u.K.a(a)
t=a.b
if(t<=1)if(t!==0){t=a.a
t=t.c!=null||t.d!=null}else t=!0
else t=!1
return t},
$S:6}
A.f8.prototype={
$1(a){var t,s,r,q,p,o=this.a,n=u.m,m=A.b([],n)
for(t=$.ag(),s=t.length,r=0;r<t.length;t.length===s||(0,A.e)(t),++r)m.push(o.q(t[r],B.d))
m=A.v(m)
t=A.b([],n)
for(s=$.ah(),q=s.length,r=0;r<s.length;s.length===q||(0,A.e)(s),++r)t.push(o.q(s[r],B.e))
m=o.u(A.b([m,A.v(t)],n))
t=A.b([],n)
for(s=$.ah(),q=s.length,r=0;r<s.length;s.length===q||(0,A.e)(s),++r)t.push(o.q(s[r],B.d))
t=A.v(t)
s=A.b([],n)
for(q=$.ag(),p=q.length,r=0;r<q.length;q.length===p||(0,A.e)(q),++r)s.push(o.q(q[r],B.e))
return A.v(A.b([m,o.u(A.b([t,A.v(s)],n))],n))},
$S:0}
A.z.prototype={
K(){return"Suit."+this.b}}
A.am.prototype={
K(){return"Wind."+this.b}}
A.aY.prototype={
K(){return"Dragon."+this.b}}
A.f.prototype={
ga4(){if(this.a!=null){var t=this.b
t=t===1||t===9}else t=!1
return t},
ga_(){var t=this,s=t.a
if(s!=null)return A.x(t.b)+s.e
s=t.c
if(s!=null)return s.d
return t.d.d},
gaC(){var t=this,s=t.a
if(s!=null)return A.x(t.b)+" "+s.c
s=t.c
if(s!=null)return s.c+" wind"
return t.d.c+" dragon"},
ga9(){var t=this,s=t.a
if(s!=null)return A.x(t.b)+" "+s.d
s=t.c
if(s!=null)return s.c+" winds"
return t.d.c+" dragons"},
Y(a,b){var t=this
if(b==null)return!1
return b instanceof A.f&&b.a==t.a&&b.b==t.b&&b.c==t.c&&b.d==t.d},
gF(a){var t=this
return A.hF(t.a,t.b,t.c,t.d)},
p(a){return this.ga_()}}
A.fN.prototype={
$1(a){var t
u.c.a(a)
t=this.a
if(1>=t.length)return A.c(t,1)
return a.e===t[1]},
$S:5}
A.bo.prototype={
K(){return"BonusKind."+this.b}}
A.bq.prototype={
K(){return"ClaimPlan."+this.b}}
A.a0.prototype={
aU(a){var t=this
return new A.a0(t.a,t.b,t.c,t.d,t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q,t.as,a)}}
A.bs.prototype={
aT(a){return!1},
bo(a){return 0}}
A.hp.prototype={
$0(){var t,s,r,q,p,o,n,m=this,l=m.a
l.aX(m.b)
for(t=m.c,s=t.length,r=m.d,q=0,p=0;p<t.length;t.length===s||(0,A.e)(t),++p){o=t[p]
n=$.dh().i(0,o)
n.toString
q=l.ai(n,r)}return q},
$S:14}
A.hq.prototype={
$2(a,b){var t,s=u.W
s.a(a)
s.a(b)
s=$.dh()
t=s.i(0,a)
t.toString
s=s.i(0,b)
s.toString
return B.b.G(t,s)},
$S:9}
A.cE.prototype={
gbf(){var t,s=this.as
if(s===$){t=this.a.length
s=this.as=new Int32Array(t)}return s},
aX(a){var t,s,r,q,p,o,n,m,l,k,j=this
u.L.a(a)
t=j.Q
if(!(t!=null&&A.jJ(t,a))){t=A.q(a,u.S)
j.Q=t
t=j.at
B.j.az(t,0,16,0)
for(s=j.a,r=a.length,q=0;q<s.length;++q){p=s[q]
for(o=p.length,n=0,m=0;m<o;++m){l=p[m]
if(!(m<r))return A.c(a,m)
k=a[m]
if(l>k)n+=l-k}o=j.gbf()
o.$flags&2&&A.ab(o)
if(!(q<o.length))return A.c(o,q)
o[q]=n
o=Math.min(n,15)
B.j.l(t,o,B.j.i(t,o)+1)}}B.a.ak(j.r,0,a)
t=j.w
B.a.az(t,0,t.length,0)
B.j.ak(j.x,0,j.gbf())
B.j.ak(j.y,0,j.at)
j.z=B.a.a8(a,0,new A.dm(),u.S)
while(j.z>13)j.c0()},
b8(a,b){var t,s,r,q=this.x
if(!(a>=0&&a<q.length))return A.c(q,a)
t=q[a]
s=this.y
r=Math.min(t,15)
B.j.l(s,r,B.j.i(s,r)-1)
r=t+b
q.$flags&2&&A.ab(q)
q[a]=r
r=Math.min(r,15)
B.j.l(s,r,B.j.i(s,r)+1)},
c_(a){var t,s,r,q,p,o=this,n=o.r
if(!(a<n.length))return A.c(n,a)
t=n[a]+1
B.a.l(n,a,t)
n=o.b
if(!(a<n.length))return A.c(n,a)
s=n[a]
n=o.c
if(!(a<n.length))return A.c(n,a)
r=n[a]
for(n=s.length,q=r.length,p=0;p<n;++p){if(!(p<q))return A.c(r,p)
if(r[p]>=t)o.b8(s[p],-1)}++o.z},
bb(a){var t,s,r,q,p,o=this,n=o.r
if(!(a>=0&&a<n.length))return A.c(n,a)
t=n[a]
B.a.l(n,a,t-1)
n=o.b
if(!(a<n.length))return A.c(n,a)
s=n[a]
n=o.c
if(!(a<n.length))return A.c(n,a)
r=n[a]
for(n=s.length,q=r.length,p=0;p<n;++p){if(!(p<q))return A.c(r,p)
if(r[p]>=t)o.b8(s[p],1)}--o.z},
gb1(){var t,s
for(t=this.y,s=0;s<16;++s)if(t[s]>0)return s
return 1073741824},
ai(a,b){var t=this
t.c_(a)
if(t.z>=14&&t.y[0]>0)return t.d.$1(b)
while(t.z>13)t.bk(a)
return 0},
bk(a){var t,s,r,q,p,o,n,m,l,k,j=this,i=j.gb1()
j.ax=i
t=j.y
if(!(i<16))return A.c(t,i)
j.ay=t[i]
if(a>=0){i=j.r
if(!(a<i.length))return A.c(i,a)
i=i[a]
t=j.w
if(!(a<t.length))return A.c(t,a)
s=i>t[a]}else s=!1
r=s?j.b3(a):0
if(s&&r<0){j.bb(a)
return}for(i=j.r,t=i.length,q=j.w,p=q.length,o=-1,n=0,m=0;m<t;++m){l=i[m]
if(!(m<p))return A.c(q,m)
if(l<=q[m])continue
k=m===a?r:j.b3(m)
if(k<0){o=m
break}if(o<0||k<n){n=k
o=m}}j.bb(o)},
c0(){return this.bk(-1)},
b3(a){var t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.ax,f=h.r
if(!(a>=0&&a<f.length))return A.c(f,a)
t=f[a]
f=h.b
if(!(a<f.length))return A.c(f,a)
s=f[a]
f=h.c
if(!(a<f.length))return A.c(f,a)
r=f[a]
for(f=s.length,q=h.x,p=q.length,o=r.length,n=0,m=0,l=!1,k=0;k<f;++k){if(!(k<o))return A.c(r,k)
if(r[k]<t)continue
j=s[k]
if(!(j>=0&&j<p))return A.c(q,j)
i=q[j]-g
if(i>2)continue
if(i===0){n+=0.984375;++m}else n+=i===1?0.015380859375:0.000244140625
l=!0}if(!l)return-1
return(m<h.ay?g:g+1)*1e6+n},
aV(a,b){var t,s,r,q,p,o,n,m,l,k=this
if(k.z!==13||k.y[1]===0)return 0
t=k.r
if(!(a<t.length))return A.c(t,a)
s=t[a]+1
t=k.b
if(!(a<t.length))return A.c(t,a)
r=t[a]
t=k.c
if(!(a<t.length))return A.c(t,a)
q=t[a]
for(t=r.length,p=q.length,o=k.x,n=o.length,m=0;m<t;++m){if(!(m<p))return A.c(q,m)
if(q[m]>=s){l=r[m]
if(!(l>=0&&l<n))return A.c(o,l)
l=o[l]===1}else l=!1
if(l)return k.d.$1(b)}return 0},
aT(a){return!1},
bo(a){var t
if(this.z===13&&this.y[1]>0){t=this.e
t=t==null?null:t.$1(a)
if(t==null)t=0}else t=0
return t},
bt(a){var t,s,r,q,p,o,n,m,l=this,k=!0
if(l.f){t=l.r
if(!(a<t.length))return A.c(t,a)
if(t[a]===2){k=l.w
if(!(a<k.length))return A.c(k,a)
k=k[a]>0}}if(k)return!1
s=l.gb1()
if(s<=1)return!1
k=l.b
if(!(a<k.length))return A.c(k,a)
r=k[a]
k=l.c
if(!(a<k.length))return A.c(k,a)
q=k[a]
for(k=r.length,t=q.length,p=l.x,o=p.length,n=0;n<k;++n){if(!(n<t))return A.c(q,n)
if(q[n]>=3){m=r[n]
if(!(m>=0&&m<o))return A.c(p,m)
m=p[m]===s}else m=!1
if(m){B.a.l(l.w,a,3)
return!0}}return!1}}
A.dm.prototype={
$2(a,b){return A.u(a)+A.u(b)},
$S:11}
A.hn.prototype={
$1(a){u.eE.a(a)
return A.hb(v.G.self).postMessage(B.v.c3(a,null))},
$S:59}
A.hm.prototype={
$1(a){var t,s,r,q=this,p=u.G,o=u.N,n=u.X,m=p.a(B.v.bl(A.y(A.hb(a).data),null)).au(0,o,n),l=m,k=l.$ti.h("4?").a(l.a.i(0,"rules"))
if(typeof k=="string"){q.a.a=new A.dF(A.k_(u.a.a(B.v.bl(k,null))),A.I(o,u.E),A.I(o,u.aE))
return}try{l=m
t=A.jT(p.a(l.$ti.h("4?").a(l.a.i(0,"job"))).au(0,o,n))
q.b.$1(A.bw(["odds",A.ka(q.a.a.cl(t))],o,n))}catch(r){s=A.i2(r)
q.b.$1(A.bw(["error",A.x(s)],o,n))}},
$S:60};(function aliases(){var t=J.aL.prototype
t.by=t.p
t=A.o.prototype
t.aY=t.P})();(function installTearOffs(){var t=hunkHelpers._static_2,s=hunkHelpers._static_1,r=hunkHelpers.installStaticTearOff
t(J,"kM","jM",61)
s(A,"l9","kD",21)
r(A,"lp",2,null,["$1$2","$2"],["j7",function(a,b){return A.j7(a,b,u.H)}],41,0)
t(A,"hr","k0",9)})();(function inheritance(){var t=hunkHelpers.mixin,s=hunkHelpers.inherit,r=hunkHelpers.inheritMany
s(A.D,null)
r(A.D,[A.hB,J.cH,A.c7,J.aV,A.d,A.bJ,A.G,A.X,A.E,A.ek,A.K,A.c0,A.bd,A.az,A.cc,A.c8,A.bQ,A.Y,A.bj,A.bK,A.bf,A.aN,A.fO,A.dD,A.dB,A.bZ,A.c_,A.bY,A.ak,A.dc,A.h8,A.cm,A.df,A.bh,A.o,A.cA,A.cC,A.fX,A.da,A.ca,A.fS,A.dl,A.T,A.b3,A.ba,A.h6,A.al,A.el,A.bt,A.dE,A.dF,A.a4,A.dN,A.aF,A.h1,A.fT,A.bs,A.d2,A.c6,A.d4,A.d3,A.e2,A.ej,A.a9,A.d0,A.e4,A.a_,A.b8,A.j,A.b7,A.f,A.a0])
r(J.cH,[J.cJ,J.bS,J.bU,J.bT,J.bV,J.bv,J.b_])
r(J.bU,[J.aL,J.n,A.bx,A.c3])
r(J.aL,[J.cW,J.bB,J.aK])
s(J.cI,A.c7)
s(J.dw,J.n)
r(J.bv,[J.bR,J.cK])
r(A.d,[A.aQ,A.m,A.b2,A.A,A.ay,A.bc,A.aD,A.be,A.aR])
r(A.aQ,[A.aW,A.cr])
s(A.cg,A.aW)
s(A.cf,A.cr)
s(A.aw,A.cf)
r(A.G,[A.aX,A.aC,A.dd])
r(A.X,[A.cz,A.cG,A.cy,A.d6,A.hi,A.hk,A.dp,A.dq,A.dn,A.dK,A.dM,A.dG,A.dI,A.dZ,A.e_,A.e0,A.dP,A.dR,A.dY,A.h3,A.fZ,A.fQ,A.eh,A.ei,A.e6,A.e5,A.e7,A.e8,A.e9,A.ea,A.eb,A.ec,A.ed,A.ee,A.fK,A.fM,A.fL,A.fD,A.es,A.et,A.eu,A.fA,A.fC,A.ft,A.fs,A.fm,A.fw,A.fz,A.eq,A.en,A.em,A.fv,A.fl,A.eG,A.eE,A.eB,A.eD,A.eA,A.ey,A.ez,A.ew,A.fn,A.fq,A.fr,A.fk,A.fg,A.fh,A.fj,A.eT,A.eU,A.eS,A.eV,A.f5,A.f9,A.fa,A.fb,A.fc,A.eR,A.eI,A.eJ,A.fd,A.eP,A.eQ,A.fe,A.eO,A.eW,A.eN,A.ff,A.eX,A.eM,A.eY,A.eZ,A.eL,A.f_,A.f0,A.f1,A.f2,A.f3,A.f4,A.f7,A.eK,A.eH,A.f8,A.fN,A.hn,A.hm])
r(A.cz,[A.dk,A.dx,A.hj,A.dC,A.fY,A.e1,A.dQ,A.dT,A.dU,A.dV,A.dW,A.h0,A.h_,A.e3,A.ef,A.eg,A.fJ,A.fE,A.fI,A.fB,A.fu,A.fy,A.eo,A.fo,A.fi,A.hq,A.dm])
r(A.E,[A.bX,A.cd,A.cL,A.d8,A.d_,A.db,A.bW,A.cu,A.av,A.ce,A.d7,A.bA,A.cB])
r(A.m,[A.J,A.bP,A.ai,A.aj,A.a7])
r(A.J,[A.bb,A.Q,A.de])
s(A.aZ,A.b2)
s(A.bO,A.bc)
s(A.br,A.aD)
s(A.bD,A.bj)
s(A.bk,A.bD)
s(A.bM,A.bK)
r(A.aN,[A.bL,A.cl])
s(A.bN,A.bL)
s(A.bu,A.cG)
s(A.c5,A.cd)
r(A.d6,[A.d5,A.bp])
r(A.c3,[A.cO,A.U])
r(A.U,[A.ch,A.cj])
s(A.ci,A.ch)
s(A.c2,A.ci)
s(A.ck,A.cj)
s(A.a8,A.ck)
r(A.c2,[A.cP,A.cQ])
r(A.a8,[A.cR,A.c1,A.cS,A.cT,A.cU,A.c4,A.cV])
s(A.bE,A.db)
s(A.bg,A.cl)
s(A.cM,A.bW)
s(A.dy,A.cA)
r(A.cC,[A.dA,A.dz])
s(A.fW,A.fX)
r(A.av,[A.by,A.cF])
r(A.da,[A.b6,A.d9,A.aM,A.b5,A.ap,A.aJ,A.aO,A.z,A.am,A.aY,A.bo,A.bq])
r(A.cy,[A.dH,A.dJ,A.dS,A.dO,A.dX,A.h4,A.h2,A.h5,A.fR,A.fF,A.fG,A.fH,A.ev,A.fx,A.ep,A.eF,A.eC,A.ex,A.f6,A.hp])
r(A.bs,[A.bC,A.cE])
t(A.cr,A.o)
t(A.ch,A.o)
t(A.ci,A.Y)
t(A.cj,A.o)
t(A.ck,A.Y)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{a:"int",t:"double",W:"num",p:"String",k:"bool",b3:"Null",i:"List",D:"Object",N:"Map",F:"JSObject"},mangledNames:{},types:["d<j>(j)(z)","k(N<f,a>)","k(f)","k(a)","p(f)","k(z)","k(T<f,a>)","k(al)","i<j>(j)","a(f,f)","j()","a(a,a)","a(k)","d<j>(j)","a()","~(D?,D?)","d<j>(j)(d<j>(j)(z))","i<i<f>>()","a(a,a9)","~(i<a>,a?)","i<a4>()","@(@)","+(a,a)?()","k(cw)","i<b8>()","k(ap)","0&()","~(p,N<@,@>)","p(z)","~(p{text:p?})","~(p{count:a?,text:p?})","bC()","k(T<z,a>)","k(a,aF)","a0({canClaim:k,claimFromTurn:a})","a0(a0,a0)","~(a,a)","i<al>(k)","a(a_,a_)","a(j)","a(i<f>,i<f>)","0^(0^,0^)<W>","a(+(a,i<f>),+(a,i<f>))","~(i<a>,a?,a)","a(a4,a4)","a(j,j)","k(j)","i<a>()","~(a,a,a)","a(a)","k(a_)","i<a_>()","k(i<f>)","k(am)","@(p)","d<j>(j)(f,z)","@(@,p)","k(+(z,z))","d<j>(j)()","~(N<p,D?>)","b3(F)","a(@,@)","d<j>(d<j>(j))"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.bk&&a.b(c.a)&&b.b(c.b)}}
A.ku(v.typeUniverse,JSON.parse('{"aK":"aL","cW":"aL","bB":"aL","lx":"bx","cJ":{"k":[],"B":[]},"bS":{"B":[]},"bU":{"F":[]},"aL":{"F":[]},"n":{"i":["1"],"m":["1"],"F":[],"d":["1"],"S":["1"]},"cI":{"c7":[]},"dw":{"n":["1"],"i":["1"],"m":["1"],"F":[],"d":["1"],"S":["1"]},"aV":{"C":["1"]},"bv":{"t":[],"W":[],"ax":["W"]},"bR":{"t":[],"a":[],"W":[],"ax":["W"],"B":[]},"cK":{"t":[],"W":[],"ax":["W"],"B":[]},"b_":{"p":[],"ax":["p"],"S":["@"],"B":[]},"aQ":{"d":["2"]},"bJ":{"C":["2"]},"aW":{"aQ":["1","2"],"d":["2"],"d.E":"2"},"cg":{"aW":["1","2"],"aQ":["1","2"],"m":["2"],"d":["2"],"d.E":"2"},"cf":{"o":["2"],"i":["2"],"aQ":["1","2"],"m":["2"],"d":["2"]},"aw":{"cf":["1","2"],"o":["2"],"i":["2"],"aQ":["1","2"],"m":["2"],"d":["2"],"o.E":"2","d.E":"2"},"aX":{"G":["3","4"],"N":["3","4"],"G.K":"3","G.V":"4"},"bX":{"E":[]},"m":{"d":["1"]},"J":{"m":["1"],"d":["1"]},"bb":{"J":["1"],"m":["1"],"d":["1"],"d.E":"1","J.E":"1"},"K":{"C":["1"]},"b2":{"d":["2"],"d.E":"2"},"aZ":{"b2":["1","2"],"m":["2"],"d":["2"],"d.E":"2"},"c0":{"C":["2"]},"Q":{"J":["2"],"m":["2"],"d":["2"],"d.E":"2","J.E":"2"},"A":{"d":["1"],"d.E":"1"},"bd":{"C":["1"]},"ay":{"d":["2"],"d.E":"2"},"az":{"C":["2"]},"bc":{"d":["1"],"d.E":"1"},"bO":{"bc":["1"],"m":["1"],"d":["1"],"d.E":"1"},"cc":{"C":["1"]},"aD":{"d":["1"],"d.E":"1"},"br":{"aD":["1"],"m":["1"],"d":["1"],"d.E":"1"},"c8":{"C":["1"]},"bP":{"m":["1"],"d":["1"],"d.E":"1"},"bQ":{"C":["1"]},"bk":{"bD":[],"bj":[]},"bK":{"N":["1","2"]},"bM":{"bK":["1","2"],"N":["1","2"]},"be":{"d":["1"],"d.E":"1"},"bf":{"C":["1"]},"bL":{"aN":["1"],"d1":["1"],"m":["1"],"d":["1"]},"bN":{"bL":["1"],"aN":["1"],"d1":["1"],"m":["1"],"d":["1"]},"cG":{"X":[],"aA":[]},"bu":{"X":[],"aA":[]},"c5":{"E":[]},"cL":{"E":[]},"d8":{"E":[]},"X":{"aA":[]},"cy":{"X":[],"aA":[]},"cz":{"X":[],"aA":[]},"d6":{"X":[],"aA":[]},"d5":{"X":[],"aA":[]},"bp":{"X":[],"aA":[]},"d_":{"E":[]},"aC":{"G":["1","2"],"ih":["1","2"],"N":["1","2"],"G.K":"1","G.V":"2"},"ai":{"m":["1"],"d":["1"],"d.E":"1"},"bZ":{"C":["1"]},"aj":{"m":["1"],"d":["1"],"d.E":"1"},"c_":{"C":["1"]},"a7":{"m":["T<1,2>"],"d":["T<1,2>"],"d.E":"T<1,2>"},"bY":{"C":["T<1,2>"]},"bD":{"bj":[]},"bx":{"F":[],"B":[]},"c3":{"F":[]},"cO":{"F":[],"B":[]},"U":{"a6":["1"],"F":[],"S":["1"]},"c2":{"o":["t"],"U":["t"],"i":["t"],"a6":["t"],"m":["t"],"F":[],"S":["t"],"d":["t"],"Y":["t"]},"a8":{"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"]},"cP":{"o":["t"],"U":["t"],"i":["t"],"a6":["t"],"m":["t"],"F":[],"S":["t"],"d":["t"],"Y":["t"],"B":[],"o.E":"t"},"cQ":{"o":["t"],"U":["t"],"i":["t"],"a6":["t"],"m":["t"],"F":[],"S":["t"],"d":["t"],"Y":["t"],"B":[],"o.E":"t"},"cR":{"a8":[],"ds":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"c1":{"a8":[],"dt":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"cS":{"a8":[],"du":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"cT":{"a8":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"cU":{"a8":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"c4":{"a8":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"cV":{"a8":[],"o":["a"],"U":["a"],"i":["a"],"a6":["a"],"m":["a"],"F":[],"S":["a"],"d":["a"],"Y":["a"],"B":[],"o.E":"a"},"db":{"E":[]},"bE":{"E":[]},"cm":{"C":["1"]},"aR":{"d":["1"],"d.E":"1"},"bg":{"aN":["1"],"d1":["1"],"m":["1"],"d":["1"]},"bh":{"C":["1"]},"G":{"N":["1","2"]},"aN":{"d1":["1"],"m":["1"],"d":["1"]},"cl":{"aN":["1"],"d1":["1"],"m":["1"],"d":["1"]},"dd":{"G":["p","@"],"N":["p","@"],"G.K":"p","G.V":"@"},"de":{"J":["p"],"m":["p"],"d":["p"],"d.E":"p","J.E":"p"},"bW":{"E":[]},"cM":{"E":[]},"t":{"W":[],"ax":["W"]},"a":{"W":[],"ax":["W"]},"i":{"m":["1"],"d":["1"]},"W":{"ax":["W"]},"p":{"ax":["p"]},"da":{"ad":[]},"cu":{"E":[]},"cd":{"E":[]},"av":{"E":[]},"by":{"E":[]},"cF":{"E":[]},"ce":{"E":[]},"d7":{"E":[]},"bA":{"E":[]},"cB":{"E":[]},"ca":{"E":[]},"ba":{"k3":[]},"b6":{"ad":[]},"d9":{"ad":[]},"aM":{"ad":[]},"bC":{"bs":[]},"b5":{"ad":[]},"ap":{"ad":[]},"aJ":{"ad":[]},"aO":{"ad":[]},"z":{"ad":[]},"am":{"ad":[]},"aY":{"ad":[]},"bo":{"ad":[]},"bq":{"ad":[]},"cE":{"bs":[]},"du":{"i":["a"],"m":["a"],"d":["a"]},"k9":{"i":["a"],"m":["a"],"d":["a"]},"k8":{"i":["a"],"m":["a"],"d":["a"]},"ds":{"i":["a"],"m":["a"],"d":["a"]},"k6":{"i":["a"],"m":["a"],"d":["a"]},"dt":{"i":["a"],"m":["a"],"d":["a"]},"k7":{"i":["a"],"m":["a"],"d":["a"]},"jH":{"i":["t"],"m":["t"],"d":["t"]},"jI":{"i":["t"],"m":["t"],"d":["t"]}}'))
A.kt(v.typeUniverse,JSON.parse('{"cr":2,"U":1,"cl":1,"cA":2,"cC":2}'))
var u=(function rtii(){var t=A.a2
return{R:t("cw"),e8:t("ax<@>"),O:t("m<@>"),bU:t("E"),fC:t("aJ"),ai:t("bs()"),Z:t("aA"),B:t("d<j>(j)"),U:t("d<j>(j)(z)"),bM:t("d<t>"),hf:t("d<@>"),hb:t("d<a>"),bE:t("n<ds>"),eu:t("n<dt>"),aV:t("n<du>"),g:t("n<i<f>>"),p:t("n<i<a>>"),f:t("n<a4>"),aB:t("n<+(z,z)>"),ap:t("n<+(a,i<f>)>"),r:t("n<a9>"),ey:t("n<d4>"),J:t("n<a_>"),F:t("n<b8>"),T:t("n<p>"),k:t("n<z>"),Q:t("n<f>"),eL:t("n<al>"),dT:t("n<a0>"),d:t("n<aF>"),C:t("n<j>"),h:t("n<k>"),eQ:t("n<t>"),b:t("n<@>"),t:t("n<a>"),m:t("n<d<j>(j)>"),aP:t("S<@>"),u:t("bS"),q:t("F"),V:t("aK"),aU:t("a6<@>"),aE:t("i<a4>"),E:t("i<a_>"),a9:t("i<z>"),_:t("i<f>"),j:t("i<@>"),L:t("i<a>"),gs:t("i<d<j>(j)>"),fs:t("T<z,a>"),K:t("T<f,a>"),a:t("N<p,@>"),s:t("N<f,a>"),G:t("N<@,@>"),e:t("N<a,aF>"),eE:t("N<p,D?>"),eb:t("Q<f,p>"),eB:t("a8"),P:t("b3"),D:t("D"),cC:t("aM"),Y:t("a4"),gT:t("lz"),bQ:t("+()"),fp:t("+(z,z)"),w:t("+(a,i<f>)"),hh:t("c6"),I:t("a9"),bA:t("d2"),be:t("aO"),cX:t("d3"),z:t("a_"),dl:t("b8"),N:t("p"),bw:t("p(f)"),c:t("z"),W:t("f"),o:t("al"),dm:t("B"),ak:t("bB"),eH:t("A<cw>"),gI:t("A<i<f>>"),gU:t("A<z>"),by:t("ap"),e3:t("a0"),dY:t("am"),n:t("aF"),l:t("j"),cB:t("aR<j>"),y:t("k"),bD:t("k(cw)"),dW:t("k(i<f>)"),v:t("k(N<f,a>)"),a2:t("k(z)"),i:t("t"),A:t("@"),S:t("a"),bG:t("ib<b3>?"),an:t("F?"),M:t("i<@>?"),X:t("D?"),ct:t("+(a,a)?"),dk:t("p?"),x:t("z?"),br:t("df?"),fQ:t("k?"),cD:t("t?"),h6:t("a?"),cg:t("W?"),H:t("W"),cA:t("~(p,@)")}})();(function constants(){var t=hunkHelpers.makeConstList
B.a_=J.cH.prototype
B.a=J.n.prototype
B.b=J.bR.prototype
B.a0=J.bv.prototype
B.h=J.b_.prototype
B.a1=J.aK.prototype
B.a2=J.bU.prototype
B.j=A.c1.prototype
B.N=J.cW.prototype
B.z=J.bB.prototype
B.A=new A.bo(0,"flower")
B.B=new A.bu(A.lp(),A.a2("bu<a>"))
B.n=new A.bQ(A.a2("bQ<0&>"))
B.C=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.Q=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.V=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.R=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.U=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.T=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.S=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.D=function(hooks) { return hooks; }

B.v=new A.dy()
B.l=new A.ek()
B.W=new A.bq(0,"anyTime")
B.X=new A.bq(1,"laterOnly")
B.Y=new A.bq(2,"never")
B.E=new A.aY("Green","G",1,"green")
B.F=new A.aY("Red","R",0,"red")
B.G=new A.aY("White","Wh",2,"white")
B.o=new A.aJ(0,"no")
B.H=new A.aJ(1,"half")
B.a3=new A.dz(null)
B.a4=new A.dA(null)
B.p=t([1],u.t)
B.e=t([2],u.t)
B.d=t([3,4],u.t)
B.a5=t([4],u.t)
B.aF=new A.ap("all",0,"all")
B.aG=new A.ap("winner",1,"winner")
B.aE=new A.ap("winner_or_fishing",2,"winnerOrFishing")
B.a6=t([B.aF,B.aG,B.aE],A.a2("n<ap>"))
B.ag=new A.aM(0,"special")
B.ah=new A.aM(1,"ordinary")
B.ai=new A.aM(2,"targets")
B.a7=t([B.ag,B.ah,B.ai],A.a2("n<aM>"))
B.P=new A.bo(1,"season")
B.a8=t([B.A,B.P],A.a2("n<bo>"))
B.Z=new A.aJ(2,"full")
B.a9=t([B.o,B.H,B.Z],A.a2("n<aJ>"))
B.ap=new A.aO(0,"beginner")
B.aq=new A.aO(1,"intermediate")
B.ar=new A.aO(2,"advanced")
B.aa=t([B.ap,B.aq,B.ar],A.a2("n<aO>"))
B.q=t([B.F,B.E,B.G],A.a2("n<aY>"))
B.w=t([],A.a2("n<cw>"))
B.x=t([],u.g)
B.ae=t([],u.p)
B.I=t([],u.f)
B.ab=t([],u.r)
B.ad=t([],u.J)
B.L=t([],u.F)
B.K=t([],u.T)
B.i=t([],u.Q)
B.y=t([],u.C)
B.J=t([],u.t)
B.ac=t([],u.b)
B.k=new A.z("bamboo","bamboos","B",0,"bamboo")
B.u=new A.z("character","characters","C",1,"character")
B.f=new A.z("circle","circles","D",2,"circle")
B.c=t([B.k,B.u,B.f],u.k)
B.aH=new A.am("East","E",0,"east")
B.aJ=new A.am("South","S",1,"south")
B.aK=new A.am("West","W",2,"west")
B.aI=new A.am("North","N",3,"north")
B.m=t([B.aH,B.aJ,B.aK,B.aI],A.a2("n<am>"))
B.aj=new A.b5(0,"ordinary")
B.ak=new A.b5(1,"purity")
B.al=new A.b5(2,"allHonour")
B.am=new A.b5(3,"mixed")
B.r=new A.b6(0,"chow")
B.O=new A.b6(1,"pung")
B.an=new A.b6(2,"kong")
B.t=new A.b6(3,"pair")
B.M={}
B.ao=new A.bN(B.M,0,A.a2("bN<a>"))
B.as=A.an("lt")
B.at=A.an("lu")
B.au=A.an("jH")
B.av=A.an("jI")
B.aw=A.an("ds")
B.ax=A.an("dt")
B.ay=A.an("du")
B.az=A.an("D")
B.aA=A.an("k6")
B.aB=A.an("k7")
B.aC=A.an("k8")
B.aD=A.an("k9")
B.aM=new A.d9("discard",1,"discard")
B.af=new A.bM(B.M,[],A.a2("bM<f,a>"))
B.aL=new A.j(B.af,B.i)})();(function staticFields(){$.fV=null
$.aa=A.b([],A.a2("n<D>"))
$.ir=null
$.i7=null
$.i6=null
$.j4=null
$.j2=null
$.ja=null
$.hg=null
$.hl=null
$.hZ=null
$.h7=A.b([],A.a2("n<i<D>?>"))})();(function lazyInitializers(){var t=hunkHelpers.lazyFinal
t($,"lw","jd",()=>A.hh("_$dart_dartClosure"))
t($,"lv","i3",()=>A.hh("_$dart_dartClosure_dartJSInterop"))
t($,"lQ","jo",()=>A.b([new J.cI()],A.a2("n<c7>")))
t($,"lE","je",()=>A.aE(A.fP({
toString:function(){return"$receiver$"}})))
t($,"lF","jf",()=>A.aE(A.fP({$method$:null,
toString:function(){return"$receiver$"}})))
t($,"lG","jg",()=>A.aE(A.fP(null)))
t($,"lH","jh",()=>A.aE(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"lK","jk",()=>A.aE(A.fP(void 0)))
t($,"lL","jl",()=>A.aE(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(s){return s.message}}()))
t($,"lJ","jj",()=>A.aE(A.iB(null)))
t($,"lI","ji",()=>A.aE(function(){try{null.$method$}catch(s){return s.message}}()))
t($,"lN","jn",()=>A.aE(A.iB(void 0)))
t($,"lM","jm",()=>A.aE(function(){try{(void 0).$method$}catch(s){return s.message}}()))
t($,"lO","ht",()=>A.j8(B.az))
t($,"ly","af",()=>{var s,r,q=A.I(u.W,u.S)
for(s=0;r=$.H(),s<r.length;++s)q.l(0,r[s],s)
return q})
t($,"lC","ah",()=>{var s,r=A.b([],u.Q)
for(s=0;s<4;++s)r.push(A.iA(B.m[s]))
return r})
t($,"lA","ag",()=>{var s,r=A.b([],u.Q)
for(s=0;s<3;++s)r.push(A.iz(B.q[s]))
return r})
t($,"lB","cs",()=>{var s=A.jR($.ah(),!0,u.W)
B.a.A(s,$.ag())
return s})
t($,"lD","H",()=>{var s,r,q,p=A.b([],u.Q)
for(s=0;s<3;++s){r=B.c[s]
for(q=1;q<=9;++q)p.push(A.k4(r,q))}for(s=0;s<4;++s)p.push(A.iA(B.m[s]))
for(s=0;s<3;++s)p.push(A.iz(B.q[s]))
return p})
t($,"lP","dh",()=>{var s,r,q=A.I(u.W,u.S)
for(s=0;r=$.H(),s<r.length;++s)q.l(0,r[s],s)
return q})})();(function nativeSupport(){!function(){var t=function(a){var n={}
n[a]=1
return Object.keys(hunkHelpers.convertToFastObject(n))[0]}
v.getIsolateTag=function(a){return t("___dart_"+a+v.isolateTag)}
var s="___dart_isolate_tags_"
var r=Object[s]||(Object[s]=Object.create(null))
var q="_ZxYxX"
for(var p=0;;p++){var o=t(q+"_"+p+"_")
if(!(o in r)){r[o]=1
v.isolateTag=o
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bx,SharedArrayBuffer:A.bx,ArrayBufferView:A.c3,DataView:A.cO,Float32Array:A.cP,Float64Array:A.cQ,Int16Array:A.cR,Int32Array:A.c1,Int8Array:A.cS,Uint16Array:A.cT,Uint32Array:A.cU,Uint8ClampedArray:A.c4,CanvasPixelArray:A.c4,Uint8Array:A.cV})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.U.$nativeSuperclassTag="ArrayBufferView"
A.ch.$nativeSuperclassTag="ArrayBufferView"
A.ci.$nativeSuperclassTag="ArrayBufferView"
A.c2.$nativeSuperclassTag="ArrayBufferView"
A.cj.$nativeSuperclassTag="ArrayBufferView"
A.ck.$nativeSuperclassTag="ArrayBufferView"
A.a8.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$1$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var t=document.scripts
function onLoad(b){for(var r=0;r<t.length;++r){t[r].removeEventListener("load",onLoad,false)}a(b.target)}for(var s=0;s<t.length;++s){t[s].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var t=A.ln
if(typeof dartMainRunner==="function"){dartMainRunner(t,[])}else{t([])}})})()
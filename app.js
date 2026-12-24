(()=>{var Mr=Object.create;var dn=Object.defineProperty;var Rr=Object.getOwnPropertyDescriptor;var Fr=Object.getOwnPropertyNames;var zr=Object.getPrototypeOf,Lr=Object.prototype.hasOwnProperty;var Dr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var kr=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Fr(t))!Lr.call(n,o)&&o!==r&&dn(n,o,{get:()=>t[o],enumerable:!(e=Rr(t,o))||e.enumerable});return n};var Ur=(n,t,r)=>(r=n!=null?Mr(zr(n)):{},kr(t||!n||!n.__esModule?dn(r,"default",{value:n,enumerable:!0}):r,n));var br=Dr((on,an)=>{(function(n,t){typeof on=="object"&&typeof an!="undefined"?an.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(on,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var a=o===void 0?{}:o,i=a.root,s=i===void 0?document.body:i,f=a.timeout,l=f===void 0?2e3:f,d=a.limit,m=d===void 0?0:d;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=l,this.limit=m},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(a){if(a.isIntersecting){var i=a.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(s)&&(e.observer.unobserve(i),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(f){e.logger.error(f)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(a){var i=a,s=e.barba.dom.getHref(i);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(i,{},s)||(e.observer.observe(a),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var It=[],Ht=!1;function _t(){return Ht}function ie(n){typeof n=="function"&&It.push(n)}function Ot(){let n=It,t=ScrollTrigger.getAll();return It=[],Ht=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ht=!1}}var Ir="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Ir);var ze="parallax",xt=.8;var Hr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",fn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,Vt=function(){return!1};function pn(){Xe&&gsap.timeline().to(Xe,{clipPath:fn,duration:.9,ease:ze,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:ze},0).set(Xe,{clearProps:"filter"})}function mn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?Hr:fn,duration:.9,ease:ze,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),Vt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function gn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function hn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function xn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let a=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!a)return;let i=()=>{window.location.href="mailto:"+a};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(a).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,a=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=a+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,a=new IntersectionObserver(i=>{e||!i.some(s=>s.isIntersecting)||(e=!0,a.disconnect(),o=t())},{rootMargin:r});return a.observe(n),()=>{a.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function He(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,bn=new WeakMap,Bt=new Map;function Pn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var a=0;a<t.shapes.length;a++){var i=t.shapes[a];i.t==="path"?n.fill(new Path2D(i.d)):i.t==="rect"?n.fillRect(i.x,i.y,i.w,i.h):(n.beginPath(),n.arc(i.cx,i.cy,i.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,f=new Uint32Array(e*e),l=0,d=0;d<e*e;d++)s[d*4+3]>30&&(f[l++]=d);if(!l)return new Float32Array(0);for(var m=new Float32Array(r*4),c=0;c<r;c++){var u=f[Math.floor(Math.random()*l)],h=u%e,P=(u-h)/e,S=s[u*4+3]/255,b=c*4;m[b]=(h-e/2)*1.2+(Math.random()-.5)*1.65,m[b+1]=-(P-e/2)*1.2+(Math.random()-.5)*1.65,m[b+2]=(Math.random()-.5)*37*S,m[b+3]=S}return m}function yn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),a=0;a<r;a++){var i=a*4;e[i]=n[i],e[i+1]=n[i+1]+40,e[i+2]=n[i+2],o[i]=n[i],o[i+1]=n[i+1],o[i+2]=n[i+2],o[i+3]=a*.01%t}return{init:e,tgt:o}}function qt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),a=new Float32Array(e*4),i=new Float32Array(t*2),s=0;s<e;s++){var f=s*1.37,l=s*4;o[l]=f%r,o[l+1]=f*.7%r,o[l+2]=f*2.3%r,o[l+3]=f*1.5%r,a[l]=f*1.1%r,a[l+1]=(s*2654435761&65535)/65535,a[l+2]=(s*48271&65535)/65535,a[l+3]=(s*16807&65535)/65535,s<t&&(i[s*2]=(s%n+.5)/n,i[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:a,ref:i}}var _r="var R="+Pn+",P="+yn+",S="+qt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',_e=null,ft=new Map,Or=1;function En(n){if(_e===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");_e=new Worker(URL.createObjectURL(new Blob([_r],{type:"text/javascript"}))),_e.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},_e.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),_e=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){_e=!1}return _e?new Promise(function(t,r){var e=Or++;ft.set(e,{resolve:t,reject:r}),n.id=e,_e.postMessage(n)}):Promise.reject(new Error("no worker"))}function Vr(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),a=r.getAttribute("viewBox");if(a){var i=a.split(/[\s,]+/);e=+i[2],o=+i[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(f){var l=function(m){return+f.getAttribute(m)||0};if(f.tagName==="path"){var d=f.getAttribute("d");d&&s.push({t:"path",d})}else f.tagName==="rect"?s.push({t:"rect",x:l("x"),y:l("y"),w:l("width"),h:l("height")}):f.tagName==="circle"&&s.push({t:"circle",cx:l("cx"),cy:l("cy"),r:l("r")})}),{w:e,h:o,shapes:s}}function Br(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,Pn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Vr(n)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var a=En({geo:o,count:t}).then(function(i){return i.pts.length&&bn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return Br(o,t)}).then(function(i){return!i.length&&je.get(r)===a&&je.delete(r),i});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,a),a}function Tn(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Bt.get(r);return e||(e={data:null},e.promise=En({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return qt(t,n)}).then(function(o){return e.data=o,o}),Bt.set(r,e)),e.promise}function qr(n,t){var r=Bt.get(n+"|"+t);return r&&r.data?r.data:qt(n,t)}function Gr(n){return bn.get(n)||yn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var a=e.pop();a.renderer.getContext().isContextLost()?Sn(a):o=a}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(2),i.setSize(t,r,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){Sn(t);return}r.setSize(1,1,!1),e.push(t)}function Sn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Wr=.03,Nr=.95,Xr=.005,Yr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$r=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Zr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Jr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,a=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[a(),a()],s=[a(),a()],f=0,l=qr(e,t),d=l.p1,m=l.p2,c=l.ref,u=Et(d,e),h=Et(m,e),P=new Float32Array(o*4),S=Et(P,e),b=new Float32Array(o*4),y=Et(b,e),L=new THREE.Scene,G=new THREE.Camera,T=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);T.frustumCulled=!1,L.add(T);var _=function(q,$){return new THREE.ShaderMaterial({vertexShader:Yr,fragmentShader:q,uniforms:$,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},O=_($r,{tPos:{value:null},tVel:{value:null},tTgt:{value:S},tP1:{value:u},tP2:{value:h},time:{value:0},gravity:{value:Wr},wind:{value:Xr},friction:{value:Nr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),W=_(jr,{tPos:{value:null},tVel:{value:null}}),M=_(Kr,{tSrc:{value:null}}),V=new THREE.ShaderMaterial({vertexShader:Zr,fragmentShader:Jr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:S},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(q,$){T.material=q,r.setRenderTarget($),r.render(L,G)}function B(){V.uniforms.tPos.value=i[f].texture,V.uniforms.tVel.value=s[f].texture}var I={material:V,refAttribute:function(){return new THREE.BufferAttribute(c,2)},setPoints:function(q,$){var Y=Gr(q);b.fill(0),P.fill(0),b.set(Y.init.subarray(0,$*4)),P.set(Y.tgt.subarray(0,$*4)),y.needsUpdate=!0,S.needsUpdate=!0;var A=r.getRenderTarget();f=0,M.uniforms.tSrc.value=y,j(M,i[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(A),B()},step:function(q,$){var Y=r.getRenderTarget(),A=O.uniforms;A.time.value=q,$?(A.mouseOn.value=1,A.radius.value=$.radius,A.mousePos.value.copy($.pos),A.mouseVel.value.set($.vel.x,$.vel.y),A.mouseVelLen.value=$.vel.length()):A.mouseOn.value=0;var x=1-f;A.tPos.value=i[f].texture,A.tVel.value=s[f].texture,j(O,s[x]),W.uniforms.tPos.value=i[f].texture,W.uniforms.tVel.value=s[x].texture,j(W,i[x]),f=x,r.setRenderTarget(Y),V.uniforms.uTime.value=q,B()},upload:function(){[u,h,S,y].forEach(function(q){r.initTexture(q)})},compile:function(q){var $=T.material;T.material=[M,O,W][q],r.compile(L,G),T.material=$},dispose:function(){i.concat(s).forEach(function(q){q.dispose()}),[u,h,S,y].forEach(function(q){q.dispose()}),[O,W,M,V].forEach(function(q){q.dispose()}),T.geometry.dispose()}};return n.sim=I,I}var Gt={};function Wt(n){return Gt[n]||(Gt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Gt[n]}function wn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),r.add(f);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var d=new THREE.PointLight(16750916,1.3,600);d.position.set(0,-250,200),r.add(d);var m=0,c=0,u=0,h=0,P=!1,S=0,b=0,y=Math.PI*2/6,L=new THREE.Vector2(9999,9999),G=new THREE.Raycaster,T=120,_=new THREE.Vector3(9999,9999,0),O=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,M=!1,V=0,j=0,B=8e4,I=.03,q=.95,$=.005,Y=B,A=null,x,v,D,C,ee,te,F=0,U=!1,R=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var w=new THREE.BufferGeometry;x=new Float32Array(Y*3),v=new Float32Array(Y*3),D=new Float32Array(Y*3),C=new Float32Array(Y*3),ee=new Float32Array(Y),te=new Float32Array(Y),w.setAttribute("position",new THREE.BufferAttribute(x,3)),w.setAttribute("color",new THREE.BufferAttribute(C,3)),w.setAttribute("size",new THREE.BufferAttribute(ee,1)),w.setAttribute("alpha",new THREE.BufferAttribute(te,1)),w.setAttribute("velocity",new THREE.BufferAttribute(v,3));var H=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,g=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;i=ct(o,Y),i&&w.setAttribute("ref",i.refAttribute());var ne=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:H,fragmentShader:g,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(w,ne),i&&(A.frustumCulled=!1),r.add(A)}function se(w,H){return Ke(w,H)}function X(w){F=w.length/4;for(var H=0;H<F;H++){var g=H*3,ne=H*4,re=w[ne],be=w[ne+1],E=w[ne+2],k=w[ne+3];x[g]=re,x[g+1]=be+40,x[g+2]=E,v[g]=v[g+1]=v[g+2]=0,D[g]=re,D[g+1]=be,D[g+2]=E;var p=J[Math.floor(Math.random()*J.length)],N=.7+Math.random()*.4;C[g]=p.r*N,C[g+1]=p.g*N,C[g+2]=p.b*N,ee[H]=1.8+Math.random()*3.8,te[H]=.3+(k||.7)*.75}i&&i.setPoints(w,F),A.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(oe){A.geometry.attributes[oe].needsUpdate=!0}),U=!0}function Pe(w){return se(w,Math.min(Y,B)).then(function(H){H.length&&A&&X(H)})}function fe(w){if(!(!U||!F)){if(R+=w,i){i.step(R,M?{pos:_,vel:W,radius:T}:null);return}for(var H=0;H<F;H++){var g=H*3,ne=H*1.37;if(v[g]+=Math.sin(R*.4+ne)*.008+Math.sin(R*1.1+ne*2.3)*.003,v[g+1]+=Math.cos(R*.35+ne*.7)*.008+Math.sin(R*.9+ne*1.5)*.004,v[g+2]+=Math.sin(R*.25+ne*1.1)*.004,v[g+1]-=I*.06,v[g]+=Math.sin(R*.25+x[g+1]*.008)*$*.6,v[g+2]+=Math.cos(R*.3+x[g]*.008)*$*.3,M){var re=x[g]-_.x,be=x[g+1]-_.y,E=x[g+2]-_.z,k=re*re+be*be+E*E,p=T*T;if(k<p&&k>.25){var N=Math.sqrt(k),oe=N/T,ae=(H*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),we=1+Math.min(W.length()*.12,1),de=me*Ee*1.2*we,Ie=1/N;v[g]+=re*Ie*de,v[g+1]+=be*Ie*de,v[g+2]+=E*Ie*de*.2;var Ae=.02+ae*.06;v[g]+=W.x*me*Ae,v[g+1]+=W.y*me*Ae;var ht=me*.15;v[g]+=(ae-.5)*ht,v[g+1]+=((H*48271&65535)/65535-.5)*ht}}var nt=D[g],Rt=D[g+1]+40,lt=D[g+2],We=nt-x[g],rt=Rt-x[g+1],ot=lt-x[g+2],Ft=Math.sqrt(We*We+rt*rt+ot*ot),zt=(H*48271&65535)/65535,Lt=.003+zt*.003,ut=1+Math.min(Ft*.002,.5),Ne=Lt*ut;v[g]+=We*Ne,v[g+1]+=rt*Ne,v[g+2]+=ot*Ne;var vt=(H*16807&65535)/65535,dt=q*(.92+vt*.06);v[g]*=dt,v[g+1]*=dt,v[g+2]*=dt,x[g]+=v[g],x[g+1]+=v[g+1],x[g+2]+=v[g+2];var Dt=Math.sqrt(Math.pow(x[g]-D[g],2)+Math.pow(x[g+1]-D[g+1],2)+Math.pow(x[g+2]-D[g+2],2));te[H]=.15+.55*(1-Math.min(Dt*.005,1))+Math.sin(R*1.5+H*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var Me=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(w,H){var g=a.domElement.getBoundingClientRect();if(!(g.width===0||g.height===0)&&(L.set((w-g.left)/g.width*2-1,-((H-g.top)/g.height)*2+1),G.setFromCamera(L,e),G.ray.intersectPlane(Qe,Ve))){O.copy(_),A&&_.copy(Ve).applyMatrix4(Me.copy(A.matrixWorld).invert()),W.subVectors(_,O);var ne=W.length();ne>15&&W.multiplyScalar(15/ne)}}function Z(w,H){var g=n.getBoundingClientRect();return w>=g.left&&w<=g.right&&H>=g.top&&H<=g.bottom}var z=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),Se=!1;if(!t){var Re=function(w){V=w.clientX,j=w.clientY;var H=Z(w.clientX,w.clientY);if(H){M=!0,K(w.clientX,w.clientY);var g=n.getBoundingClientRect(),ne=Math.round(w.clientX-g.left),re=Math.round(w.clientY-g.top);z&&(z.textContent="X: "+ne+"PX    Y: "+re+"PX")}else M=!1,_.set(9999,9999,0);P&&(m+=(w.clientX-S)*.005,u+=(w.clientY-b)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),S=w.clientX,b=w.clientY)},ye=function(w){Z(w.clientX,w.clientY)&&(P=!0,S=w.clientX,b=w.clientY)},pe=function(){P=!1,m=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2)};window.addEventListener("mousemove",Re),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var w=4e3,H=new THREE.BufferGeometry,g=new Float32Array(w*3),ne=new Float32Array(w*3),re=0;re<w;re++){g[re*3]=(Math.random()-.5)*2200,g[re*3+1]=(Math.random()-.5)*1800,g[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],E=.2+Math.random()*.3;ne[re*3]=be.r*E,ne[re*3+1]=be.g*E,ne[re*3+2]=be.b*E}H.setAttribute("position",new THREE.BufferAttribute(g,3)),H.setAttribute("color",new THREE.BufferAttribute(ne,3));var k=document.createElement("canvas");k.width=k.height=32;var p=k.getContext("2d"),N=p.createRadialGradient(16,16,0,16,16,16);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.3,"rgba(255,255,255,0.6)"),N.addColorStop(.7,"rgba(255,255,255,0.15)"),N.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=N,p.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(k),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(H,oe);return ae.userData={positions:g,count:w},r.add(ae),ae}var ce=null,De='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(w){qe=w[0].isIntersecting,w[0].isIntersecting&&!Se&&!t&&(Se=!0,z&&(z.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,ke=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var w=yt();w.known&&(V=w.x,j=w.y);var H=Z(V,j);H?(M=!0,K(V,j)):(M=!1,_.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){ke++;var w=Math.min(Be.getDelta(),.05),H=Be.elapsedTime;if(t)c+=y*w;else{var g=m-c;g=g%(Math.PI*2),g>Math.PI&&(g-=Math.PI*2),g<-Math.PI&&(g+=Math.PI*2),c+=g*.12,h+=(u-h)*.12}if(A&&(A.rotation.x=h,A.rotation.y=c,A.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(H*.2+re)*.05,ne[re*3]+=Math.cos(H*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-c*35*.35,ce.position.y=h*28*.35}s.position.x=300+Math.sin(H*.3)*100,s.position.y=350+Math.cos(H*.2)*80,f.intensity=2+Math.sin(H*.5)*.4,d.intensity=.8+Math.sin(H*.4+1)*.3,!(t&&he&&ke%4!==0)&&(fe(w),a.render(r,e))}}var Fe=!1;function Ue(){return new Promise(function(w){requestAnimationFrame(function(){setTimeout(w,0)})})}return(async function(){if(await Promise.all([Tn(Y),Ke(De,Math.min(Y,B))]),await Ue(),!Fe&&(Q(),await Ue(),!Fe&&(i&&i.upload(),await Ue(),!Fe))){for(var H=0;H<3;H++)if(i&&i.compile(H),await Ue(),Fe)return;ce=t?null:ge(),await Pe(De),await Ue(),!Fe&&(a.compile(r,e),await Ue(),!Fe&&gt())}})(),function(){Fe=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Re),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(w){w.geometry&&w.geometry.dispose()}),st("case",o),A=null}}function An(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,a=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var f=new THREE.PointLight(5913114,1.2,900);f.position.set(0,200,-300),t.add(f);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),t.add(l);var d=0,m=Math.PI*2/6,c=8e4,u=.03,h=.95,P=.005,S=c,b=null,y,L,G,T,_,O,W=0,M=!1,V=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function B(){var K=new THREE.BufferGeometry;y=new Float32Array(S*3),L=new Float32Array(S*3),G=new Float32Array(S*3),T=new Float32Array(S*3),_=new Float32Array(S),O=new Float32Array(S),K.setAttribute("position",new THREE.BufferAttribute(y,3)),K.setAttribute("color",new THREE.BufferAttribute(T,3)),K.setAttribute("size",new THREE.BufferAttribute(_,1)),K.setAttribute("alpha",new THREE.BufferAttribute(O,1)),K.setAttribute("velocity",new THREE.BufferAttribute(L,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,z=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;a=ct(e,S),a&&K.setAttribute("ref",a.refAttribute());var ue=a?a.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:z,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));b=new THREE.Points(K,ue),a&&(b.frustumCulled=!1),t.add(b)}function I(K,Z){return Ke(K,Z)}function q(K){W=K.length/4;for(var Z=0;Z<W;Z++){var z=Z*3,ue=Z*4,Se=K[ue],Re=K[ue+1],ye=K[ue+2],pe=K[ue+3];y[z]=Se,y[z+1]=Re+40,y[z+2]=ye,L[z]=L[z+1]=L[z+2]=0,G[z]=Se,G[z+1]=Re,G[z+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;T[z]=ge.r*ce,T[z+1]=ge.g*ce,T[z+2]=ge.b*ce,_[Z]=1.8+Math.random()*3.8,O[Z]=.3+(pe||.7)*.75}a&&a.setPoints(K,W),b.geometry.setDrawRange(0,W),["position","color","size","alpha"].forEach(function(De){b.geometry.attributes[De].needsUpdate=!0}),M=!0}function $(K){return I(K,Math.min(S,c)).then(function(Z){Z.length&&b&&q(Z)})}function Y(K){if(!(!M||!W)){if(V+=K,a){a.step(V,null);return}for(var Z=0;Z<W;Z++){var z=Z*3,ue=Z*1.37;L[z]+=Math.sin(V*.4+ue)*.008+Math.sin(V*1.1+ue*2.3)*.003,L[z+1]+=Math.cos(V*.35+ue*.7)*.008+Math.sin(V*.9+ue*1.5)*.004,L[z+2]+=Math.sin(V*.25+ue*1.1)*.004,L[z+1]-=u*.06,L[z]+=Math.sin(V*.25+y[z+1]*.008)*P*.6,L[z+2]+=Math.cos(V*.3+y[z]*.008)*P*.3;var Se=G[z],Re=G[z+1]+40,ye=G[z+2],pe=Se-y[z],ge=Re-y[z+1],ce=ye-y[z+2],De=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(De*.002,.5),he=qe*et;L[z]+=pe*he,L[z+1]+=ge*he,L[z+2]+=ce*he;var Ge=(Z*16807&65535)/65535,ke=h*(.92+Ge*.06);L[z]*=ke,L[z+1]*=ke,L[z+2]*=ke,y[z]+=L[z],y[z+1]+=L[z+1],y[z+2]+=L[z+2];var le=Math.sqrt(Math.pow(y[z]-G[z],2)+Math.pow(y[z+1]-G[z+1],2)+Math.pow(y[z+2]-G[z+2],2));O[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(V*1.5+Z*.01)*.05}b.geometry.attributes.position.needsUpdate=!0,b.geometry.attributes.alpha.needsUpdate=!0,b.geometry.attributes.velocity.needsUpdate=!0}}B();for(var A=4e3,x=new THREE.BufferGeometry,v=new Float32Array(A*3),D=new Float32Array(A*3),C=0;C<A;C++){v[C*3]=(Math.random()-.5)*2200,v[C*3+1]=(Math.random()-.5)*1800,v[C*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;D[C*3]=ee.r*te,D[C*3+1]=ee.g*te,D[C*3+2]=ee.b*te}x.setAttribute("position",new THREE.BufferAttribute(v,3)),x.setAttribute("color",new THREE.BufferAttribute(D,3));var F=document.createElement("canvas");F.width=F.height=32;var U=F.getContext("2d"),R=U.createRadialGradient(16,16,0,16,16,16);R.addColorStop(0,"rgba(255,255,255,1)"),R.addColorStop(.3,"rgba(255,255,255,0.6)"),R.addColorStop(.7,"rgba(255,255,255,0.15)"),R.addColorStop(1,"rgba(255,255,255,0)"),U.fillStyle=R,U.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(F),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(x,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';$(se);var X=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Me=n.querySelectorAll("#logo-coords, #logo-drag-label");Me.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min(X.getDelta(),.05),Z=X.elapsedTime;d+=m*K,b&&(b.rotation.y=d,b.position.y=5,b.scale.setScalar(.85));for(var z=0;z<A;z++)v[z*3+1]+=Math.sin(Z*.2+z)*.05,v[z*3]+=Math.cos(Z*.15+z*.5)*.03;x.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-d*35*.35,i.position.x=300+Math.sin(Z*.3)*100,i.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,l.intensity=.8+Math.sin(Z*.4+1)*.3,Y(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),b=null}}var Cn="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Mn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,a=null;return Wt(Cn).then(function(){o||(a=r?Qr(t):wn(t))}),function(){o=!0,a&&a()}}return r?e():at(t,e)}function Rn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Wt(Cn).then(function(){r||(e=An(t))}),function(){r=!0,e&&e()}})}function Qr(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),r.add(f);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var d=new THREE.PointLight(16750916,1.3,600);d.position.set(0,-250,200),r.add(d);var m=0,c=0,u=0,h=0,P=!1,S=0,b=0,y=Math.PI*2/6,L=new THREE.Vector2(9999,9999),G=new THREE.Raycaster,T=120,_=new THREE.Vector3(9999,9999,0),O=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,M=!1,V=0,j=0,B=8e4,I=.03,q=.95,$=.005,Y=B,A=null,x,v,D,C,ee,te,F=0,U=!1,R=!1,J=0,Q=0,se=null,X=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var E=new THREE.BufferGeometry;x=new Float32Array(Y*3),v=new Float32Array(Y*3),D=new Float32Array(Y*3),C=new Float32Array(Y*3),ee=new Float32Array(Y),te=new Float32Array(Y),E.setAttribute("position",new THREE.BufferAttribute(x,3)),E.setAttribute("color",new THREE.BufferAttribute(C,3)),E.setAttribute("size",new THREE.BufferAttribute(ee,1)),E.setAttribute("alpha",new THREE.BufferAttribute(te,1)),E.setAttribute("velocity",new THREE.BufferAttribute(v,3));var k=`attribute float size; attribute float alpha; attribute vec3 velocity;
varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vColor = color; vAlpha = alpha;
  vec4 mvPos = modelViewMatrix * vec4(position,1.0);
  vDist = -mvPos.z;
  vec3 velW = mat3(modelViewMatrix) * velocity;
  float spd = length(velW); vSpeed = min(spd*0.6,1.0);
  float baseSize = size*(400.0/-mvPos.z);
  gl_PointSize = baseSize*(1.0+vSpeed*2.5);
  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);
  gl_Position = projectionMatrix * mvPos;
}`,p=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
void main() {
  vec2 c = gl_PointCoord-vec2(0.5);
  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);
  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));
  if(dist>0.5) discard;
  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);
  float heat = 1.0+vSpeed*0.6;
  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);
  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));
  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));
}`;i=ct(o,Y),i&&E.setAttribute("ref",i.refAttribute());var N=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:k,fragmentShader:p,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(E,N),i&&(A.frustumCulled=!1),r.add(A)}function fe(E,k){return Ke(E,k)}function Me(E){F=E.length/4;for(var k=0;k<F;k++){var p=k*3,N=k*4,oe=E[N],ae=E[N+1],Ee=E[N+2],me=E[N+3];x[p]=oe,x[p+1]=ae+40,x[p+2]=Ee,v[p]=v[p+1]=v[p+2]=0,D[p]=oe,D[p+1]=ae,D[p+2]=Ee;var we=X[Math.floor(Math.random()*X.length)],de=.7+Math.random()*.4;C[p]=we.r*de,C[p+1]=we.g*de,C[p+2]=we.b*de,ee[k]=1.8+Math.random()*3.8,te[k]=.3+(me||.7)*.75}i&&i.setPoints(E,F),A.geometry.setDrawRange(0,F),["position","color","size","alpha"].forEach(function(Ie){A.geometry.attributes[Ie].needsUpdate=!0}),U=!0,R=!1,J=1}function Qe(E){return fe(E,Math.min(Y,B)).then(function(k){k.length&&A&&Me(k)})}function Ve(E){if(!(!U||!F)){if(Q+=E,i){i.step(Q,M&&le==="interactive"?{pos:_,vel:W,radius:T}:null);return}for(var k=0;k<F;k++){var p=k*3,N=k*1.37;if(v[p]+=Math.sin(Q*.4+N)*.008+Math.sin(Q*1.1+N*2.3)*.003,v[p+1]+=Math.cos(Q*.35+N*.7)*.008+Math.sin(Q*.9+N*1.5)*.004,v[p+2]+=Math.sin(Q*.25+N*1.1)*.004,v[p+1]-=I*.06,v[p]+=Math.sin(Q*.25+x[p+1]*.008)*$*.6,v[p+2]+=Math.cos(Q*.3+x[p]*.008)*$*.3,M&&le==="interactive"){var oe=x[p]-_.x,ae=x[p+1]-_.y,Ee=x[p+2]-_.z,me=oe*oe+ae*ae+Ee*Ee,we=T*T;if(me<we&&me>.25){var de=Math.sqrt(me),Ie=de/T,Ae=(k*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-Ie,1.5+Ae),Rt=1+Math.min(W.length()*.12,1),lt=nt*ht*1.2*Rt,We=1/de;v[p]+=oe*We*lt,v[p+1]+=ae*We*lt,v[p+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;v[p]+=W.x*nt*rt,v[p+1]+=W.y*nt*rt;var ot=nt*.15;v[p]+=(Ae-.5)*ot,v[p+1]+=((k*48271&65535)/65535-.5)*ot}}var Ft=D[p],zt=D[p+1]+40,Lt=D[p+2],ut=Ft-x[p],Ne=zt-x[p+1],vt=Lt-x[p+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Dt=(k*48271&65535)/65535,Sr=.003+Dt*.003,wr=1+Math.min(dt*.002,.5),kt=Sr*wr;v[p]+=ut*kt,v[p+1]+=Ne*kt,v[p+2]+=vt*kt;var Ar=(k*16807&65535)/65535,Ut=q*(.92+Ar*.06);v[p]*=Ut,v[p+1]*=Ut,v[p+2]*=Ut,x[p]+=v[p],x[p+1]+=v[p+1],x[p+2]+=v[p+2];var Cr=Math.sqrt(Math.pow(x[p]-D[p],2)+Math.pow(x[p+1]-D[p+1],2)+Math.pow(x[p+2]-D[p+2],2));te[k]=.15+.55*(1-Math.min(Cr*.005,1))+Math.sin(Q*1.5+k*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),z=new THREE.Vector3;function ue(E,k){var p=a.domElement.getBoundingClientRect();if(!(p.width===0||p.height===0)&&(L.set((E-p.left)/p.width*2-1,-((k-p.top)/p.height)*2+1),G.setFromCamera(L,e),G.ray.intersectPlane(Z,z))){O.copy(_),A&&_.copy(z).applyMatrix4(K.copy(A.matrixWorld).invert()),W.subVectors(_,O);var N=W.length();N>15&&W.multiplyScalar(15/N)}}var Se=null;function Re(){return Se||(Se=n.closest('[data-flip-element="target"]')||n),Se}function ye(E,k){var p=Re().getBoundingClientRect();return E>=p.left&&E<=p.right&&k>=p.top&&k<=p.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function De(E){if(V=E.clientX,j=E.clientY,t||le!=="interactive"){M=!1,_.set(9999,9999,0);return}var k=ye(E.clientX,E.clientY);if(k){M=!0,ue(E.clientX,E.clientY);var p=Re().getBoundingClientRect(),N=Math.round(E.clientX-p.left),oe=Math.round(E.clientY-p.top);pe&&(pe.textContent="X: "+N+"PX    Y: "+oe+"PX")}else M=!1,_.set(9999,9999,0);P&&(m+=(E.clientX-S)*.005,u+=(E.clientY-b)*.005,u=Math.max(-Math.PI/2,Math.min(Math.PI/2,u)),S=E.clientX,b=E.clientY)}function Be(E){t||le!=="interactive"||ye(E.clientX,E.clientY)&&(P=!0,S=E.clientX,b=E.clientY)}function qe(){t||(P=!1,m=0,u=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2))}window.addEventListener("mousemove",De),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var E=4e3,k=new THREE.BufferGeometry,p=new Float32Array(E*3),N=new Float32Array(E*3),oe=0;oe<E;oe++){p[oe*3]=(Math.random()-.5)*2200,p[oe*3+1]=(Math.random()-.5)*1800,p[oe*3+2]=-200-Math.random()*1800;var ae=X[Math.floor(Math.random()*X.length)],Ee=.2+Math.random()*.3;N[oe*3]=ae.r*Ee,N[oe*3+1]=ae.g*Ee,N[oe*3+2]=ae.b*Ee}k.setAttribute("position",new THREE.BufferAttribute(p,3)),k.setAttribute("color",new THREE.BufferAttribute(N,3));var me=document.createElement("canvas");me.width=me.height=32;var we=me.getContext("2d"),de=we.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),we.fillStyle=de,we.fillRect(0,0,32,32);var Ie=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(k,Ie);return Ae.userData={positions:p,count:E},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var ke=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var E=document.querySelector(".scaling-element-video");tt=E&&getComputedStyle(E).display!=="none"}if(!tt){le="spin";return}var k=window._flipProgress||0;k>.85?le="interactive":k>.7?le="transition":le="spin"}var Fe="spin",Ue=!0,w=new IntersectionObserver(function(E){Ue=E[0].isIntersecting},{threshold:0});w.observe(n);var H=!1,g=null,ne=0;function re(){H=!0,clearTimeout(g),g=setTimeout(function(){H=!1},150);var E=yt();E.known&&(V=E.x,j=E.y);var k=ye(V,j);k?(M=!0,ue(V,j)):(M=!1,_.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ue){ne++;var E=Math.min(ke.getDelta(),.05),k=ke.elapsedTime;gt(),Fe==="interactive"&&le!=="interactive"&&(M=!1,_.set(9999,9999,0),P=!1);var p=le==="transition"||le==="interactive";if(p&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!p&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),Fe=le,M&&!ye(V,j)&&(M=!1,_.set(9999,9999,0)),le==="spin")c+=y*E,h+=(0-h)*.05;else if(le==="transition")c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c+=(0-c)*.025,h+=(0-h)*.025;else{var N=m-c;N=N%(Math.PI*2),N>Math.PI&&(N-=Math.PI*2),N<-Math.PI&&(N+=Math.PI*2),c+=N*.12,h+=(u-h)*.12}A&&(A.rotation.x=h,A.rotation.y=c,A.scale.setScalar(1),A.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(k*.2+ae)*.05,oe[ae*3]+=Math.cos(k*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-c*35*.35,he.position.y=h*28*.35,s.position.x=300+Math.sin(k*.3)*100,s.position.y=350+Math.cos(k*.2)*80,f.intensity=2+Math.sin(k*.5)*.4,d.intensity=.8+Math.sin(k*.4+1)*.3,!(t&&H&&ne%4!==0)&&(Ve(E),a.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",De),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(g),w.disconnect(),r.traverse(function(E){E.geometry&&E.geometry.dispose()}),st("home",o),A=null}}function Fn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),a=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ze},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&s.set(i,{autoAlpha:1},0),a.length>=2){let f=new SplitText(a[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),l=new SplitText(a[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([f.chars,l.chars],{autoAlpha:0,yPercent:125}),gsap.set(a,{autoAlpha:1}),s.to(f.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(f.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Nt=.08,eo={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},zn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Ln(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function to(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Dn(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var a=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",f=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,l=zn[a]||zn.right,d=eo[o.getAttribute("data-highlight-marker-reveal")]||null;d&&(f=d.bar);var m=o.closest("[data-cursor-label]"),c={timeline:null,scrollTrigger:null,split:null,listeners:[]},u=!1,h=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(P){c.timeline&&c.timeline.kill(),c.scrollTrigger&&c.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(O){O.remove()}),c.listeners.forEach(function(O){O.el.removeEventListener(O.type,O.fn)}),c.listeners=[],u=!1;var S=P.lines,b=gsap.timeline({paused:!0,onComplete:function(){u=!0}});if(S.forEach(function(O,W){gsap.set(O,{position:"relative",overflow:"hidden"});var M=to(f,l.origin);gsap.set(M,{[l.prop]:0}),O.appendChild(M),d&&(gsap.set(O,{zIndex:0,color:d.text}),gsap.set(M,{zIndex:-1})),b.to(M,{[l.prop]:1,duration:xe.duration,ease:xe.ease},W*Nt);var V=function(){u&&(gsap.to(M,{[l.prop]:0,duration:xe.duration,ease:xe.ease}),d&&gsap.to(O,{color:d.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){u&&(gsap.to(M,{[l.prop]:1,duration:xe.duration,ease:xe.ease}),d&&gsap.to(O,{color:d.text,duration:xe.duration,ease:xe.ease}))};!d&&e&&(O.addEventListener("mouseenter",V),O.addEventListener("mouseleave",j),c.listeners.push({el:O,type:"mouseenter",fn:V},{el:O,type:"mouseleave",fn:j}))}),c.timeline=b,m){b.kill();var y=o.querySelectorAll(".highlight-marker-bar");gsap.set(S,{clipPath:Ln(a,0)});var L=function(O){gsap.to(y,{[l.prop]:O,duration:xe.duration,ease:xe.ease,stagger:Nt,overwrite:!0}),gsap.to(S,{clipPath:Ln(a,O),duration:xe.duration,ease:xe.ease,stagger:Nt,overwrite:!0})},G=function(){L(1)},T=function(){L(0)};m.addEventListener("cursorlabel:enter",G),m.addEventListener("cursorlabel:leave",T),c.listeners.push({el:m,type:"cursorlabel:enter",fn:G},{el:m,type:"cursorlabel:leave",fn:T});return}var _=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){b.play()}});c.scrollTrigger=_}});c.split=h,r.push(c)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(a){a.el.removeEventListener(a.type,a.fn)}),o.split&&o.split.revert()})}}function kn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let a=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=n.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),f=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),l=null,d=m=>{s(m.clientX),f(m.clientY)};return window.addEventListener("pointermove",d,{passive:!0}),i.forEach(m=>{m.addEventListener("mouseenter",()=>{l&&clearTimeout(l);let c=m.getAttribute("data-cursor-marquee-text")||"",u=(c.length||1)/e;a.forEach(h=>{h.textContent=c,h.style.animationPlayState="running",h.style.animationDuration=u+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),m.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),l&&clearTimeout(l),l=setTimeout(()=>{a.forEach(c=>{c.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",d),clearTimeout(l),gsap.killTweensOf(o)}}function Un(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let a=o.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(a=>{let i=a.target;a.isIntersecting?r(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function In(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,f){let l=f+1;if(l<t.length){let d=t[l],m=d.getBoundingClientRect(),c=s.getBoundingClientRect(),u=m.top+window.pageYOffset+d.offsetHeight/2,h=c.top+window.pageYOffset+s.offsetHeight/2,P=u-h;e.add(Flip.fit(r,d,{duration:P,ease:"none"}))}})}o();let a,i=function(){clearTimeout(a),!_t()&&(a=setTimeout(function(){_t()||o()},100))};return window.addEventListener("resize",i),function(){clearTimeout(a),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var no="150%";function ro(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let a=document.createElementNS("http://www.w3.org/2000/svg","tspan");a.textContent=o,r.append(a),t.push(a)}}),t}var St=new WeakMap;function Hn(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(a){return Array.from(a.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=r.map(ro);return o.forEach(function(a){gsap.set(a,{fillOpacity:0})}),St.set(n,{wrap:t,lines:r,lineChars:o}),function(){St.delete(n),r.forEach(function(a,i){a.querySelectorAll("textPath").forEach(function(s,f){s.textContent=e[i][f]})})}}function _n(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function On(n,t){let r=St.get(n);return r&&t.contains(r.wrap)?_n(r,gsap.timeline()):null}function Vn(n){let t=St.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=_n(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+no,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Oe=170,$t=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],Bn="sine.inOut",qn={start:"top 25%"},Xt={duration:510,stagger:40},ao=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],wt={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},io=100,Yt=1190,Gn="http://www.w3.org/2000/svg",jt=new WeakMap;function Wn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=function(u){let h=document.createElementNS(Gn,"svg");h.setAttribute("viewBox","0 0 1360 680"),h.setAttribute("aria-hidden","true"),h.setAttribute("preserveAspectRatio","none"),h.style.cssText=u;let P=document.createElementNS(Gn,"path");return P.setAttribute("fill","currentColor"),h.appendChild(P),r.appendChild(h),{svg:h,path:P}},o=e("display:block;width:100%;height:100%"),a=e("display:block;position:absolute;inset:0;width:100%;height:100%"),i=$t.map(([,u])=>({x:u[0]*Oe,y:-Oe,o:u.length===2})),s={v:0},f={v:0},l=function(u,h,P){return"M"+u.x.toFixed(2)+" "+h.toFixed(2)+"H"+(u.x+Oe).toFixed(2)+"V"+P.toFixed(2)+"H"+u.x.toFixed(2)+"Z"};function d(){let u=s.v>0,h="",P="";for(let L=0;L<i.length;L++){let G=i[L],T=Math.max(G.y,0),_=G.y+Oe;_-T<.01||(G.o&&u?P+=l(G,T,_):h+=l(G,T,_))}o.path.setAttribute("d",h),a.path.setAttribute("d",P),gsap.set(a.svg,{y:-s.v,force3D:!1});let S=r.clientWidth,b=r.clientHeight,y=f.v*Math.hypot(S*.75,b*.5)*1.01;if(y>0){let L=S*.75,G=b*.5;o.svg.style.clipPath='path(evenodd, "M0 0H'+S+"V"+b+"H0Z M"+(L-y).toFixed(2)+" "+G+" a"+y.toFixed(2)+" "+y.toFixed(2)+" 0 1 0 "+(2*y).toFixed(2)+" 0 a"+y.toFixed(2)+" "+y.toFixed(2)+" 0 1 0 "+(-2*y).toFixed(2)+' 0Z")'}else o.svg.style.clipPath=""}d();let m=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(u){return SplitText.create(u,{type:"lines",mask:"lines",aria:"none"})}),c=m.flatMap(function(u){return u.lines});return gsap.set(c,{yPercent:110}),jt.set(n,{wrap:t,stage:r,blocks:i,lift:s,white:f,omLines:c,render:d}),function(){jt.delete(n),gsap.killTweensOf(i.concat(s,f,c)),o.svg.remove(),a.svg.remove(),m.forEach(function(u){u.revert()})}}function Nn(n){let t=jt.get(n);if(!t)return function(){};let r=gsap.timeline({paused:!0,onUpdate:t.render}),e=On(n,t.wrap),o=0,a=1;function i(){let l=t.stage.getBoundingClientRect();a=l.width/1360,o=parseFloat(qn.start.split(" ")[1])/100*window.innerHeight/a,r.clear(),$t.forEach(function([h,P],S){r.fromTo(t.blocks[S],{y:-Oe},{y:h*Oe,duration:o+Xt.duration-3*Xt.stagger,ease:Bn,immediateRender:!1},P[0]*Xt.stagger)});let d=gsap.timeline();ao.forEach(function(h,P){$t.forEach(function([S,b],y){if(b.length<P+2||b[P]===b[P+1])return;let[L,G]=h.cols[b[P+1]];(P?d:r).fromTo(t.blocks[y],{x:b[P]*Oe},{x:b[P+1]*Oe,duration:G,ease:Bn,immediateRender:!1},(P?0:o)+h.at+L)})});let m=Math.ceil(l.height),c=m/a;r.fromTo(t.lift,{v:0},{v:m,duration:c,ease:"none",snap:{v:1},immediateRender:!1},o+Yt),r.add(d,o+Yt+c);let u=o+Yt+c+d.duration();r.fromTo(t.white,{v:0},{v:1,duration:wt.duration,ease:wt.ease,immediateRender:!1},u),t.omLines.length&&r.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},u+pt.at*wt.duration),e&&(e.duration(1.5*window.innerHeight/a),r.add(e,u+pt.at*wt.duration+io))}i(),ScrollTrigger.addEventListener("refreshInit",i);let s=ScrollTrigger.create({trigger:t.wrap,start:"top top",end:()=>"+="+(r.duration()-o)*a,pin:!0}),f=ScrollTrigger.create({animation:r,trigger:t.wrap,start:qn.start,end:()=>"+="+r.duration()*a,scrub:!0});return function(){ScrollTrigger.removeEventListener("refreshInit",i),f.kill(),s.kill(!0),r.kill()}}var Te=1920,Ce=1080,Kt="#E5E5E5",Zt="#000000",Xn="http://www.w3.org/2000/svg";function Yn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Xn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Ce}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,D)=>{let C=document.createElementNS(Xn,v);return C.setAttribute("fill",D),r.appendChild(C),C},o=e("polygon",Kt),a=e("polygon",Zt),i=e("rect",Zt),s=e("rect",Kt),f=e("rect",Kt),l=e("rect",Zt);[i,s,f,l].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let d=(v,D,C,ee,te)=>{v.setAttribute("x",D),v.setAttribute("y",C),v.setAttribute("width",Math.max(0,ee)),v.setAttribute("height",Math.max(0,te))},m={x:Te*(2/3),y:Ce*(1/3)},c=.1,u=.9,h={x:m.x,y:m.y},P={x:m.x,y:m.y},S={x:m.x,y:m.y},b=!1,y=()=>gsap.to(S,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:y}),L=()=>gsap.to(S,{y:gsap.utils.random(Ce*.193,Ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:L});y(),L();function G(){let v=gsap.utils.clamp(Te*c,Te*u,h.x),D=Te-v,C=gsap.utils.clamp(Ce*c,Ce*u,h.y),ee=Ce-C;o.setAttribute("points",`0,${C} ${v},0 ${Te},${C} ${Te},${Ce} 0,${Ce}`),a.setAttribute("points",`${Te},${C} ${v},0 ${v},${C}`),d(i,0,C,v,ee);let te=v*.25,F=ee*(2/3);d(s,v/2-te/2,C+ee-F,te,F),d(f,v,C,D,ee);let U=D*.5,R=ee/3;d(l,v+D/2-U/2,C+ee/2-R/2,U,R)}let T=.1,_=.03;function O(){let D=1-Math.pow(1-(b?T:_),gsap.ticker.deltaRatio(60)),C=b?P:S;h.x+=(C.x-h.x)*D,h.y+=(C.y-h.y)*D,G()}let W=(v,D)=>{let C=t.getBoundingClientRect();!C.width||!C.height||(P.x=gsap.utils.clamp(0,Te,(v-C.left)/C.width*Te),P.y=gsap.utils.clamp(0,Ce,(D-C.top)/C.height*Ce),b=!0)},M=()=>{b=!1},V=(v,D)=>{let C=t.getBoundingClientRect();v>=C.left&&v<=C.right&&D>=C.top&&D<=C.bottom?W(v,D):M()},B=window.matchMedia("(hover: hover) and (pointer: fine)").matches?He(V):null,I=v=>{let D=v.touches[0];D&&W(D.clientX,D.clientY)},q={passive:!0};t.addEventListener("touchstart",I,q),t.addEventListener("touchmove",I,q),t.addEventListener("touchend",M,q),t.addEventListener("touchcancel",M,q);let $=!1,Y=()=>{$||($=!0,gsap.ticker.add(O))},A=()=>{$&&($=!1,gsap.ticker.remove(O))},x=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?Y():A()});return G(),Y(),function(){A(),x.kill(),gsap.killTweensOf(S),B&&B(),t.removeEventListener("touchstart",I,q),t.removeEventListener("touchmove",I,q),t.removeEventListener("touchend",M,q),t.removeEventListener("touchcancel",M,q),r.remove()}}var so="http://www.w3.org/2000/svg";var co=4.1343749999999995,lo="#AFAFAF",uo="#000000",vo=5e3,fo=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],po=0,$n=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},Le=(n,t)=>{let r=document.createElementNS(so,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function jn(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++po;e.setAttribute("data-pulse-dots-paused","");let a=Le("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});a.style.setProperty("--pd-step",`${31.5}px`);let i=Le("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(Le("feGaussianBlur",{in:"SourceGraphic",stdDeviation:co.toFixed(2)}),Le("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=Le("defs",{});s.appendChild(i);let f=Le("rect",{width:1e3,height:1e3,fill:lo}),l=Le("g",{filter:`url(#${o})`,fill:uo});for(let m=0;m<20;m++)for(let c=0;c<20;c++){if(!$n(c,m))continue;let u=fo.filter(y=>$n(c+y.dx,m+y.dy)),h=u[Math.floor(Math.random()*u.length)],P=185+c*31.5+27.5625/2,S=185+m*31.5+27.5625/2,b=Le("g",{transform:`rotate(${h.deg} ${P} ${S})`});b.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*vo)}ms`),b.append(Le("circle",{class:"pulse-dots__dot is--first",cx:P,cy:S,r:27.5625/2}),Le("circle",{class:"pulse-dots__dot is--last",cx:P,cy:S,r:27.5625/2})),l.appendChild(b)}a.append(s,f,l),e.appendChild(a);let d=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:m=>e.toggleAttribute("data-pulse-dots-paused",!m.isActive)});e.toggleAttribute("data-pulse-dots-paused",!d.isActive),r.push(()=>{d.kill(),e.removeAttribute("data-pulse-dots-paused"),a.remove()})}),()=>r.forEach(e=>e())}var At=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Kn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Zn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform vec2 uMousePos;const float PI = 3.14159265359;vec2 rotate(vec2 coord, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(
coord.x * c - coord.y * s,
coord.x * s + coord.y * c
);
}out vec4 fragColor;vec3 getBgColor(vec2 uv) {return vec3(0, 0, 0);
}void main() {vec2 uv = vTextureCoord;
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
uv -= pos;
uv /= max(0.5000*2., 1e-5);
uv = rotate(uv, (0.0000 - 0.5) * 2. * PI);
vec4 color = vec4(getBgColor(uv), 1.0) * 1.0000;
fragColor = color;
}`,Jn=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.2600, 0.5000) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3799, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 1.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.6600) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.5);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.7400, 0.4997) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(1.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.6200, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform vec2 uArtboardResolution;uniform vec2 uMousePos;
uniform sampler2D uBgTexture;const float TAU = 6.28318530718;
const float PI = 3.14159265359;out vec4 fragColor;vec2 rotate2D(vec2 p, float angle) {
float s = sin(angle);
float c = cos(angle);
return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}vec2 getAnchorOffsets() {
return vec2(0.0, 0.0);
}vec3 getFillColor(vec2 localPos, vec2 elementSize, float signedDist, float maxInset) {
vec2 halfSize = elementSize * 0.5;
vec2 p = localPos - halfSize;return vec3(0.8156862745098039, 0.8156862745098039, 0.8156862745098039);
}float sdBox(vec2 p, vec2 b) {
vec2 d = abs(p) - b;
return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}float sdEllipse(vec2 p, vec2 ab) {
vec2 q = p / ab;
return (length(q) - 1.0) * min(ab.x, ab.y);
}float sdShape(vec2 canvasPosPx, vec2 elementPosPx, vec2 elementSizePx, float rotationTurns) {
vec2 p = vec2(0.0);
vec2 halfSize = vec2(0.0);elementSizePx = abs(elementSizePx);vec2 centerPx = elementPosPx + elementSizePx * 0.5;
vec2 rel = canvasPosPx - centerPx;
vec2 local = rotate2D(rel, -rotationTurns * TAU) + elementSizePx * 0.5;
p = local - elementSizePx * 0.5;
halfSize = elementSizePx * 0.5;return sdEllipse(p, vec2(max(halfSize.x, 0.00001), max(halfSize.y, 0.00001)));
return sdBox(p, halfSize);
}vec4 sampleShape(vec2 canvasUV) {
vec2 canvasPosPx = vec2(canvasUV.x * uArtboardResolution.x, (1.0 - canvasUV.y) * uArtboardResolution.y);float absWidth = 160.0000;
float absHeight = 160.0000;
vec2 elementSizePx = vec2(absWidth, absHeight);
vec2 elementPosPx = vec2(0.3800, 0.3400) * uArtboardResolution - getAnchorOffsets() * elementSizePx;float dist = sdShape(canvasPosPx, elementPosPx, elementSizePx, 0.0000);
float aa = max(length(vec2(dFdx(dist), dFdy(dist))), 0.75);
float uvGrad = max(length(dFdx(canvasUV)), length(dFdy(canvasUV)));
float seamFactor = smoothstep(0.01, 0.03, uvGrad);
aa = mix(aa, 0.75, seamFactor);float fillAlpha = 1.0 - smoothstep(mix(0.0, -150., 0.0000), mix(aa, 150., 0.0000), dist);
fillAlpha = mix(fillAlpha, step(dist, 0.0), seamFactor);
vec2 localPos;
localPos = rotate2D(canvasPosPx - (elementPosPx + elementSizePx * 0.5), 0.0000 * -TAU) + elementSizePx * 0.5;
vec2 localSize;
localSize = elementSizePx;vec2 centerPx;
centerPx = elementPosPx + elementSizePx * 0.5;
float centerDist = sdShape(centerPx, elementPosPx, elementSizePx, 0.0000);
float maxInset = max(-centerDist, 0.00001);vec3 fillRgb = getFillColor(localPos, localSize, dist, maxInset);float finalFillAlpha = fillAlpha * 1.0000;
vec4 fill = vec4(fillRgb * finalFillAlpha, finalFillAlpha);float strokeAlpha = 0.0;
vec4 stroke = vec4(vec3(0, 0, 0) * strokeAlpha, strokeAlpha);
vec4 col = stroke + fill * (1.0 - stroke.a);
return col;
}vec4 getNormalOutput(vec4 color, vec4 background) {
return mix(background, color + background * (1.0 - color.a), 1.0000);
}vec4 getOutputByMode(vec4 color, vec4 background) {
return getNormalOutput(color, background);
}vec4 getCompositeOutput(vec2 uv) {
vec4 background = vec4(0.0);background = texture(uBgTexture, vTextureCoord);vec4 color = sampleShape(uv);return getOutputByMode(color, background);
}void main() {
vec2 uv = vTextureCoord;
vec2 pos = (uMousePos - 0.5) * 0.0000;uv -= pos;fragColor = getCompositeOutput(uv);
}`],Qn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform vec2 uMousePos;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
float angleX = uMousePos.y * 0.5 - 0.25;
float angleY = (1.-uMousePos.x) * 0.5 - 0.25;mat4 rotateX = mat4(1.0, 0.0, 0.0, 0.0,
0.0, cos(angleX), -sin(angleX), 0.0,
0.0, sin(angleX), cos(angleX), 0.0,
0.0, 0.0, 0.0, 1.0);
mat4 rotateY = mat4(cos(angleY), 0.0, sin(angleY), 0.0,
0.0, 1.0, 0.0, 0.0,
-sin(angleY), 0.0, cos(angleY), 0.0,
0.0, 0.0, 0.0, 1.0);mat4 rotationMatrix = rotateX * rotateY;
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vVertexPosition = (rotationMatrix * vec4(aVertexPosition, 1.0)).xyz;
vTextureCoord = (vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,er=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec2 vTextureCoord;
in vec3 vVertexPosition;uniform sampler2D uTexture;
uniform sampler2D uPingPongTexture;uniform sampler2D uMaskTexture;
uniform int uIsMask;
uniform vec2 uMousePos;
uniform float uParentTrackMouse;vec3 blend (int blendMode, vec3 src, vec3 dst) {if(blendMode == 0) {
return src;
}if(blendMode == 1) {
return src + dst;
}if(blendMode == 2) {
return src - dst;
}if(blendMode == 3) {
return src * dst;
}if(blendMode == 4) {
return 1. - (1. - src) * (1. - dst);
}if(blendMode == 5) {
return vec3((dst.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - dst.x) * (1.0 - src.x)), (dst.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - dst.y) * (1.0 - src.y)), (dst.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - dst.z) * (1.0 - src.z)));
}if(blendMode == 6) {
return min(src, dst);
}if(blendMode == 7) {
return max(src, dst);
}if(blendMode == 8) {
return vec3((src.x == 1.0) ? 1.0 : min(1.0, dst.x / (1.0 - src.x)), (src.y == 1.0) ? 1.0 : min(1.0, dst.y / (1.0 - src.y)), (src.z == 1.0) ? 1.0 : min(1.0, dst.z / (1.0 - src.z)));
}if(blendMode == 9) {
return vec3((src.x == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.x) / src.x)), (src.y == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.y) / src.y)), (src.z == 0.0) ? 0.0 : (1.0 - ((1.0 - dst.z) / src.z)));
}if(blendMode == 10) {
return (src + dst) - 1.0;
}if(blendMode == 11) {
return vec3((src.x <= 0.5) ? (2.0 * src.x * dst.x) : (1.0 - 2.0 * (1.0 - src.x) * (1.0 - dst.x)), (src.y <= 0.5) ? (2.0 * src.y * dst.y) : (1.0 - 2.0 * (1.0 - src.y) * (1.0 - dst.y)), (src.z <= 0.5) ? (2.0 * src.z * dst.z) : (1.0 - 2.0 * (1.0 - src.z) * (1.0 - dst.z)));
}if(blendMode == 12) {
return vec3((src.x <= 0.5) ? (dst.x - (1.0 - 2.0 * src.x) * dst.x * (1.0 - dst.x)) : (((src.x > 0.5) && (dst.x <= 0.25)) ? (dst.x + (2.0 * src.x - 1.0) * (4.0 * dst.x * (4.0 * dst.x + 1.0) * (dst.x - 1.0) + 7.0 * dst.x)) : (dst.x + (2.0 * src.x - 1.0) * (sqrt(dst.x) - dst.x))), (src.y <= 0.5) ? (dst.y - (1.0 - 2.0 * src.y) * dst.y * (1.0 - dst.y)) : (((src.y > 0.5) && (dst.y <= 0.25)) ? (dst.y + (2.0 * src.y - 1.0) * (4.0 * dst.y * (4.0 * dst.y + 1.0) * (dst.y - 1.0) + 7.0 * dst.y)) : (dst.y + (2.0 * src.y - 1.0) * (sqrt(dst.y) - dst.y))), (src.z <= 0.5) ? (dst.z - (1.0 - 2.0 * src.z) * dst.z * (1.0 - dst.z)) : (((src.z > 0.5) && (dst.z <= 0.25)) ? (dst.z + (2.0 * src.z - 1.0) * (4.0 * dst.z * (4.0 * dst.z + 1.0) * (dst.z - 1.0) + 7.0 * dst.z)) : (dst.z + (2.0 * src.z - 1.0) * (sqrt(dst.z) - dst.z))));
}if(blendMode == 13) {
return abs(dst - src);
}if(blendMode == 14) {
return src + dst - 2.0 * src * dst;
}if(blendMode == 15) {
return 2.0 * src + dst - 1.0;
}if(blendMode == 16) {
return vec3((src.x > 0.5) ? max(dst.x, 2.0 * (src.x - 0.5)) : min(dst.x, 2.0 * src.x), (src.y > 0.5) ? max(dst.y, 2.0 * (src.y - 0.5)) : min(dst.y, 2.0 * src.y), (src.z > 0.5) ? max(dst.z, 2.0 * (src.z - 0.5)) : min(dst.z, 2.0 * src.z));
}if(blendMode == 17) {
return vec3((src.x <= 0.5) ? (1.0 - (1.0 - dst.x) / max(2.0 * src.x, 0.0001)) : (dst.x / max(2.0 * (1.0 - src.x), 0.0001)), (src.y <= 0.5) ? (1.0 - (1.0 - dst.y) / max(2.0 * src.y, 0.0001)) : (dst.y / max(2.0 * (1.0 - src.y), 0.0001)), (src.z <= 0.5) ? (1.0 - (1.0 - dst.z) / max(2.0 * src.z, 0.0001)) : (dst.z / max(2.0 * (1.0 - src.z), 0.0001)));
}}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}const float PI = 3.14159265359;out vec4 fragColor;vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}void main() {
vec2 uv = vTextureCoord;
vec2 pingpongUv = uv;vec3 mouseRgb = texture(uPingPongTexture, pingpongUv).rgb;
vec3 mouseTrail = rgb2hsv(mouseRgb);
float angle = mouseTrail.x;
float strength = mouseTrail.z * 0.6800 * 5.0;vec2 direction = angleToDir(angle);vec4 bg = texture(uTexture, uv - direction * 0.1 * strength * 0.0000);
vec4 color = vec4(0,0,0,1);float dither = deband();
color.rgb = vec3(strength * mix(mouseRgb, vec3(1, 1, 1), 1.0000)) + dither;vec3 blendedRgb = blend(1, color.rgb, bg.rgb);
color = vec4(mix(bg.rgb, blendedRgb, mouseTrail.z), 1.0);if(uIsMask == 1) {
vec2 maskPos = mix(vec2(0), (uMousePos - 0.5), uParentTrackMouse);
vec4 maskColor = texture(uMaskTexture, vTextureCoord - maskPos);
color = color * (maskColor.a * maskColor.a);
}fragColor = color;}`,tr=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uPingPongTexture;
uniform vec2 uPreviousMousePos;
uniform float uTime;uniform vec2 uMousePos;
uniform vec2 uResolution;const float PI = 3.14159265359;
const float TAU = 6.28318530718;out vec4 fragColor;vec3 toLinear(vec3 c) { return c * c; }
vec3 toGamma(vec3 c) { return sqrt(c); }vec3 hsv2rgb(vec3 c) {
vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}vec3 rgb2hsv(vec3 c) {
vec4 K = vec4(0.0, -1.0 / 3.0, 2.0 / 3.0, -1.0);
vec4 p = mix(vec4(c.bg, K.wz), vec4(c.gb, K.xy), step(c.b, c.g));
vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));float d = q.x - min(q.w, q.y);
float e = 1.0e-10;
return vec3(abs(q.z + (q.w - q.y) / (6.0 * d + e)), d / (q.x + e), q.x);
}mat2 rot(float a) {
float s = sin(a), c = cos(a);
return mat2(c, -s, s, c);
}vec2 angleToDir(float angle) {
float rad = angle * 2.0 * PI;
return vec2(cos(rad), sin(rad));
}vec2 liquify(vec2 st, vec2 dir, float aspectRatio) {
st.x *= aspectRatio;
float amplitude = 0.004;
float freq = 6.;
for (float i = 1.0; i <= 3.0; i++) {
st = st * rot(i / 3.0 * PI * 2.0);
st += vec2(
amplitude * cos(i * freq * st.y + uTime * 0.02 * dir.x),
amplitude * sin(i * freq * st.x + uTime * 0.02 * dir.y)
);
}
st.x /= aspectRatio;
return st;
}float trailIntensity(vec2 segStart, vec2 correctedUv, vec2 scaledDir, float segLen, float aspectRatio, float radius, float bloomExp) {
vec2 posToUv = (correctedUv - segStart) * vec2(aspectRatio, 1.0);
float projection = clamp(dot(posToUv, scaledDir), 0.0, segLen);
vec2 closestPoint = segStart * vec2(aspectRatio, 1.0) + scaledDir * projection;float distToLine = length(correctedUv - closestPoint);
float s = (1.0 + radius) / (distToLine + radius) * radius;return s;
}float minDistToCircles(vec2 pos, float aspectRatio) {
vec2 scale = vec2(aspectRatio, 1.0);
vec2 p = pos * scale;
float d = distance(p, vec2(0.30167, 0.50) * scale);
d = min(d, distance(p, vec2(0.42167, 0.61833) * scale));
d = min(d, distance(p, vec2(0.57833, 0.61833) * scale));
d = min(d, distance(p, vec2(0.69833, 0.50) * scale));
d = min(d, distance(p, vec2(0.57833, 0.38167) * scale));
d = min(d, distance(p, vec2(0.42167, 0.38167) * scale));
return d;
}void main() {
float aspectRatio = uResolution.x / uResolution.y;
vec2 uv = vTextureCoord;
vec2 correctedUv = uv * vec2(aspectRatio, 1.0);vec3 lastFrameColor = texture(uPingPongTexture, uv).rgb;vec3 hsv = rgb2hsv(lastFrameColor);
float prevStrength = hsv.z * hsv.z;
vec2 prevDir = angleToDir(hsv.x);vec2 activeMousePos = uMousePos;
vec2 activePrevMousePos = uPreviousMousePos;vec2 mouseVec = activeMousePos - activePrevMousePos;
float mouseLen = length(mouseVec);
vec2 dir = mouseVec * vec2(aspectRatio, 1.0);
float dist = length(dir);float blurAmount = 0.03 * prevStrength;
uv = uv - prevDir * blurAmount;if(prevStrength > 0.0) {
uv = mix(uv, liquify(uv - prevDir * 0.005, prevDir, aspectRatio), (1.0 - prevStrength) * 0.2500);
}lastFrameColor = toLinear(texture(uPingPongTexture, uv).rgb);float clampedDist = 0.0;
vec3 trailColor = vec3(0.0);float interactionMask = 1.0;
float uvZoneMask = 1.0;
float interactionRadius = 0.4000 * 0.5;
float dCircles = minDistToCircles(activeMousePos, aspectRatio);
interactionMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCircles);
float dCirclesUv = minDistToCircles(uv, aspectRatio);
uvZoneMask = 1.0 - smoothstep(interactionRadius * 0.4, max(interactionRadius, 0.001), dCirclesUv);if (dist > 0.001 && interactionMask > 0.001) {
vec2 normDir = mouseVec / mouseLen;
vec2 scaledDir = normDir * vec2(aspectRatio, 1.0);float angle = atan(dir.y, dir.x);
if (angle < 0.0) angle += TAU;
vec3 pointColor = toLinear(hsv2rgb(vec3(angle / TAU, 1.0, 1.0)));
float bloomExp = abs(10.0 * (1.0 - 0.6300 + 0.1));int numPoints = int(max(6.0, dist * 24.0));
float speedFactor = clamp(dist, 0.7, 1.3);
float radius = mix(0.1, 0.7, 0.2800 * speedFactor);float segLenAspect = mouseLen * aspectRatio / float(numPoints);
float totalIntensity = 0.0;
int iter = min(numPoints, 16);totalIntensity += trailIntensity(activePrevMousePos, correctedUv, scaledDir, 0.0, aspectRatio, radius, bloomExp);for (int i = 1; i <= iter; i++) {
float t = float(i - 1) / float(numPoints);
vec2 segStart = mix(activePrevMousePos, activeMousePos, t);
totalIntensity += trailIntensity(segStart, correctedUv, scaledDir, segLenAspect, aspectRatio, radius, bloomExp);
}trailColor = pointColor * totalIntensity / float(min(numPoints, 50) + 1);
trailColor = pow(trailColor, vec3(bloomExp)) * uvZoneMask;
clampedDist = clamp(length(trailColor) * dist, 0.0, 1.0) * interactionMask * uvZoneMask;
}float blurRadius = 0.005;vec3 blurredLastFrame = lastFrameColor * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(-blurRadius, 0.0)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, blurRadius)).rgb) * 0.2;
blurredLastFrame += toLinear(texture(uPingPongTexture, uv + vec2(0.0, -blurRadius)).rgb) * 0.2;blurredLastFrame *= pow(abs(0.7500), 0.2);
vec3 draw = mix(blurredLastFrame, trailColor, clampedDist);
draw = toGamma(draw);
draw = max(draw - 0.01, vec3(0.0));fragColor = vec4(draw, 1.0);
}`,nr=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 0 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 0 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 1 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 1 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 2 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 2 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);
fragColor = color;}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform vec2 uMousePos;
uniform vec2 uResolution;
float ease (int easingFunc, float t) {
return t;
}
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const int kernelSize = 36;
float getGaussianWeight(int index) {
switch(index) {
case 0: return 0.00094768;
case 1: return 0.00151965;
case 2: return 0.00237008;
case 3: return 0.00359517;
case 4: return 0.0053041;
case 5: return 0.00761097;
case 6: return 0.01062197;
case 7: return 0.01441804;
case 8: return 0.01903459;
case 9: return 0.0244409;
case 10: return 0.03052299;
case 11: return 0.03707432;
case 12: return 0.04379813;
case 13: return 0.05032389;
case 14: return 0.05623791;
case 15: return 0.06112521;
case 16: return 0.06461716;
case 17: return 0.06643724;
case 18: return 0.06643724;
case 19: return 0.06461716;
case 20: return 0.06112521;
case 21: return 0.05623791;
case 22: return 0.05032389;
case 23: return 0.04379813;
case 24: return 0.03707432;
case 25: return 0.03052299;
case 26: return 0.0244409;
case 27: return 0.01903459;
case 28: return 0.01441804;
case 29: return 0.01062197;
case 30: return 0.00761097;
case 31: return 0.0053041;
case 32: return 0.00359517;
case 33: return 0.00237008;
case 34: return 0.00151965;
case 35: return 0.00094768;
default: return 0.0;
}
}vec4 GaussianBlur(sampler2D tex, vec2 uv, vec2 direction) {
vec4 color = vec4(0.0);
vec2 pos = vec2(0.5, 0.5) + mix(vec2(0), (uMousePos-0.5), 0.0000);
float inner = distance(uv, pos);
float outer = max(0., 1.-distance(uv, pos));float amt = 3 <= 1 ? 6. : 11.;
float amount = (0.2800 * amt) * ease(0, mix(inner, outer, 0.5000));
color += texture(tex, uv) * getGaussianWeight(0);
for (int i = 0; i < kernelSize; i++) {
float x = float(i - kernelSize / 2) * amount;
color += texture(tex, uv + vec2(x * 0.001) * direction * vec2(0.5000, 1. - 0.5000)) * getGaussianWeight(i);
}
return color;
}vec4 blur(vec2 uv, vec2 direction) {
return GaussianBlur(uTexture, uv, direction);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = vec4(0);
int dir = 3 % 2;
vec2 direction = dir == 1 ? vec2(0, uResolution.x/uResolution.y) : vec2(1, 0);color = blur(uv, direction);float dither = deband();
color.rgb += dither;
fragColor = color;}`],rr=[`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 getColor(vec4 color) {
return thresholdPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 thresholdPass(vec4 color) {
color.rgb = pow(color.rgb, vec3(1.0/2.2));
color.rgb = 1.2 * (color.rgb - 0.5) + 0.5;
vec4 bloom = color * smoothstep(1.0000 - 0.1, 1.0000, luma(color));
return vec4(bloom.rgb, color.a);
}vec4 blurCombinePass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
vec4 blurred = blur(uv, vertical, radius, diamond);
return (thresholdPass(texture(uBgTexture, uv)) * 0.25 + blurred * intensity);
}vec4 getColor(vec4 color) {
return blurCombinePass(vTextureCoord, true, 30., 1.25, true);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, false, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;uniform vec2 uResolution;out vec4 fragColor;const float TAU = 6.28318530718;float getExponentialWeight(int index) {
switch(index) {
case 0: return 1.0000000000;
case 1: return 0.7165313106;
case 2: return 0.5134171190;
case 3: return 0.3678794412;
case 4: return 0.2636050919;
case 5: return 0.1888756057;
case 6: return 0.1353352832;
case 7: return 0.0969670595;
case 8: return 0.0694877157;
default: return 0.0;
}
}vec4 blur(vec2 uv, bool vertical, float radius, bool diamond) {
vec4 color = vec4(0.0);
float total_weight = 0.0;
float aspectRatio = uResolution.x/uResolution.y;vec2 dir;
if (diamond) {
dir = vertical ? vec2(1, 1) : vec2(1, -1);
} else {
dir = vertical ? vec2(0, 1) : vec2(1, 0);
}
dir *= vec2(0.5000, 1. - 0.5000);
dir.x /= aspectRatio;
vec4 center = texture(uTexture, uv);
float center_weight = getExponentialWeight(0);
color += center * center_weight;
total_weight += center_weight;radius *= 0.5660;
for (int i = 1; i <= 8; i++) {
float weight = getExponentialWeight(i);
float offset = mix(0.015, 0.025, radius) * float(i)/8.;
vec4 sample1 = texture(uTexture, uv + offset * dir);
vec4 sample2 = texture(uTexture, uv - offset * dir);
color += (sample1 + sample2) * weight;
total_weight += 2.0 * weight;
}return color / total_weight;
}vec4 blurPass(vec2 uv, bool vertical, float radius, float intensity, bool diamond) {
return blur(uv, vertical, radius, diamond);
}vec4 getColor(vec4 color) {
return blurPass(vTextureCoord, true, 10., 1., false);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`,`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;
precision highp int;in vec3 vVertexPosition;
in vec2 vTextureCoord;uniform sampler2D uTexture;
uniform sampler2D uBgTexture;
uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}
float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}out vec4 fragColor;const float TAU = 6.28318530718;float luma(vec4 color) {
return dot(color.rgb, vec3(0.299, 0.587, 0.114));
}vec4 finalPass(vec4 bloomColor) {
float dither = deband();bloomColor.rgb *= vec3(1, 1, 1);
bloomColor.rgb += dither;
bloomColor.a = luma(bloomColor);
vec4 sceneColor = texture(uBgTexture, vTextureCoord);
vec4 finalColor = mix(sceneColor, sceneColor + bloomColor, 0.5000 * 1.9);
return finalColor;
}vec4 getColor(vec4 color) {
return finalPass(color);
}void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);
fragColor = getColor(color);
}`],or=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision highp float;in vec2 vTextureCoord;uniform sampler2D uTexture;uniform float uTime;vec3 getColor(int index) {
switch(index) {
case 0: return vec3(0, 0, 0);
case 1: return vec3(0.6235294117647059, 0.6235294117647059, 0.6235294117647059);
case 2: return vec3(0.16862745098039217, 0.16862745098039217, 0.16862745098039217);
case 3: return vec3(0.3333333333333333, 0.3333333333333333, 0.3333333333333333);
case 4: return vec3(0.8196078431372549, 0.8196078431372549, 0.8196078431372549);
default: return vec3(0.0);
}
}float getStop(int index) {
switch(index) {
case 0: return 0.3438;
case 1: return 0.4125;
case 2: return 0.5344;
case 3: return 0.6094;
case 4: return 0.6906;
default: return 0.0;
}
}uvec2 pcg2d(uvec2 v) {
v = v * 1664525u + 1013904223u;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
v ^= v >> 16;
v.x += v.y * v.y * 1664525u + 1013904223u;
v.y += v.x * v.x * 1664525u + 1013904223u;
return v;
}float randFibo(vec2 p) {
uvec2 v = floatBitsToUint(p);
v = pcg2d(v);
uint r = v.x ^ v.y;
return float(r) / float(0xffffffffu);
}float deband() {
return (randFibo(gl_FragCoord.xy) - 0.5) / 255.0;
}float luma(vec3 color) {
return dot(color, vec3(0.299, 0.587, 0.114));
}vec3 linear_from_srgb(vec3 rgb) {
return pow(max(rgb, vec3(0.0)), vec3(2.2));
}vec3 srgb_from_linear(vec3 lin) {
return pow(max(lin, vec3(0.0)), vec3(1.0/2.2));
}vec3 safeCbrt(vec3 v) {
return sign(v) * pow(abs(v), vec3(1.0/3.0));
}vec3 oklab_mix(vec3 lin1, vec3 lin2, float a) {
const mat3 kCONEtoLMS = mat3(
0.4121656120, 0.2118591070, 0.0883097947,
0.5362752080, 0.6807189584, 0.2818474174,
0.0514575653, 0.1074065790, 0.6302613616);
const mat3 kLMStoCONE = mat3(
4.0767245293, -1.2681437731, -0.0041119885,
-3.3072168827, 2.6093323231, -0.7034763098,
0.2307590544, -0.3411344290, 1.7068625689);
vec3 lms1 = safeCbrt(kCONEtoLMS*lin1);
vec3 lms2 = safeCbrt(kCONEtoLMS*lin2);
vec3 lms = mix(lms1, lms2, a);
lms *= 1.0 + 0.02 * a * (1.0 - a);
return kLMStoCONE*(lms*lms*lms);
}vec3 getGradientColor(float position) {
position = clamp(position, 0.0, 1.0);
int count = 5 - 1;
for (int i = 0; i < count; i++) {
float colorPosition = getStop(i);
float nextColorPosition = getStop(i + 1);
if (position <= nextColorPosition) {
float stopDelta = nextColorPosition - colorPosition;
float mixFactor = clamp(stopDelta > 0.0001 ? (position - colorPosition) / stopDelta : 0.0, 0.0, 1.0);
vec3 linStart = linear_from_srgb(getColor(i));
vec3 linEnd = linear_from_srgb(getColor(i + 1));
vec3 mixedLin = oklab_mix(linStart, linEnd, mixFactor);
return srgb_from_linear(mixedLin);
}
}
return getColor(count);
}out vec4 fragColor;void main() {
vec2 uv = vTextureCoord;
vec4 color = texture(uTexture, uv);if(color.a > 0.001) {
float position = smoothstep(0., 1., luma(color.rgb)) * (0.3100 * 2.);
float posOffset = (dot(vec2(0.5, 0.7).x, vec2(0.5, 0.7).y) + 0.0000 + 0.0001) * 2.;
position -= (uTime*0.01 + posOffset);
float cycle = floor(position);
bool reverse = 1.0000 > 0.5 && int(cycle) % 2 == 0;
float animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = reverse ? fract(-position) : fract(position);
animatedPos = clamp(animatedPos, 0.0, 1.0);vec3 gradientColor = getGradientColor(animatedPos);
gradientColor += deband();vec3 mixedColor = mix(color.rgb, gradientColor, 1.0000);color.rgb = mixedColor;
}
fragColor = color;
;
}`;var Jt=60,go=1.5,ho=1,ar=150,Qt=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function ir(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),a=e.getExtension("KHR_parallel_shader_compile");function i(F,U){let R=e.createShader(F);return e.shaderSource(R,U),e.compileShader(R),R}let s=[];function f(F,U=Kn){let R=e.createProgram(),J=i(e.VERTEX_SHADER,U),Q=i(e.FRAGMENT_SHADER,F);e.attachShader(R,J),e.attachShader(R,Q),e.bindAttribLocation(R,0,"aVertexPosition"),e.bindAttribLocation(R,1,"aTextureCoord"),e.linkProgram(R);let se={p:R,v:J,f:Q,loc:{}};return s.push(se),se}function l(F){let{p:U,v:R,f:J}=F;e.getProgramParameter(U,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(U),e.getShaderInfoLog(R),e.getShaderInfoLog(J));let Q=e.getProgramParameter(U,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let X=e.getActiveUniform(U,se);F.loc[X.name]=e.getUniformLocation(U,X.name)}e.deleteShader(R),e.deleteShader(J)}let d={bg:f(Zn,At),shapes:Jn.map(F=>f(F,Qn)),trailSim:f(tr,At),trail:f(er),blur:nr.map(F=>f(F)),bloom:rr.map(F=>f(F)),gmap:f(or,At)},m=e.createVertexArray();e.bindVertexArray(m);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let h=[];function P(F,U,R=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),R&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,F,U,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,F,U,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:F,h:U};return h.push(se),se}function S(){h.forEach(F=>{e.deleteTexture(F.tex),e.deleteFramebuffer(F.fb)}),h.length=0}function b(F,U,R,J){e.useProgram(F.p);let Q=U?U.w:r.width,se=U?U.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,U?U.fb:null),e.viewport(0,0,Q,se);let X=F.loc;X.uMVMatrix&&e.uniformMatrix4fv(X.uMVMatrix,!1,Qt),X.uPMatrix&&e.uniformMatrix4fv(X.uPMatrix,!1,Qt),X.uTextureMatrix&&e.uniformMatrix4fv(X.uTextureMatrix,!1,Qt),X.uResolution&&e.uniform2f(X.uResolution,Q,se),X.uArtboardResolution&&e.uniform2f(X.uArtboardResolution,1920,1920),X.uAspectRatio&&e.uniform1f(X.uAspectRatio,1),X.uMousePos&&e.uniform2f(X.uMousePos,y.x,y.y),X.uIsMask&&e.uniform1i(X.uIsMask,0),X.uParentTrackMouse&&e.uniform1f(X.uParentTrackMouse,0);let Pe=0;Object.keys(R).forEach(fe=>{X[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,R[fe].tex),e.uniform1i(X[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!X[fe])return;let Me=J[fe];Array.isArray(Me)?e.uniform2f(X[fe],Me[0],Me[1]):e.uniform1f(X[fe],Me)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let y={x:.5,y:.5},L={x:.5,y:.5},G=0,T=null,_=0;function O(){S();let F=Math.min(go,window.devicePixelRatio||1),U=Math.max(1,Math.round(t.clientWidth*F)),R=Math.max(1,Math.round(t.clientHeight*F));r.width=U,r.height=R;let J=X=>[Math.max(1,Math.round(U*X)),Math.max(1,Math.round(R*X))];T={a:P(U,R),b:P(U,R),pp:[P(...J(.5),!0),P(...J(.5),!0)],trail:P(U,R),blur1:P(...J(1)),blur2:P(...J(1)),blur3:P(...J(1)),blur4:P(...J(1)),bth:P(...J(1)),bd1:P(...J(1)),bd2:P(...J(1)),bs1:P(...J(1)),bs2:P(...J(1)),bloom:P(U,R)},b(d.bg,T.a,{});let Q=T.a,se=T.b;d.shapes.forEach(X=>{b(X,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),T.base=Q,_=0}function W(){if(!T)return;let F=T.pp[_],U=T.pp[1-_];b(d.trailSim,U,{uPingPongTexture:F},{uTime:G,uPreviousMousePos:[L.x,L.y]}),_=1-_,b(d.trail,T.trail,{uTexture:T.base,uPingPongTexture:U}),b(d.blur[0],T.blur1,{uTexture:T.trail}),b(d.blur[1],T.blur2,{uTexture:T.blur1}),b(d.blur[2],T.blur3,{uTexture:T.blur2}),b(d.blur[3],T.blur4,{uTexture:T.blur3});let R=T.blur4;b(d.bloom[0],T.bth,{uTexture:R}),b(d.bloom[1],T.bd1,{uTexture:T.bth}),b(d.bloom[2],T.bd2,{uTexture:T.bd1,uBgTexture:R}),b(d.bloom[3],T.bs1,{uTexture:T.bd2}),b(d.bloom[4],T.bs2,{uTexture:T.bs1,uBgTexture:R}),b(d.bloom[5],T.bloom,{uTexture:T.bs2,uBgTexture:R}),b(d.gmap,null,{uTexture:T.bloom},{uTime:0}),L.x=y.x,L.y=y.y}let M=ar,j=He((F,U)=>{let R=r.getBoundingClientRect();!R.width||!R.height||(y.x=(F-R.left)/R.width,y.y=1-(U-R.top)/R.height,M=0,Y())}),B=null,I=0,q=!1;function $(F){if(!q||M>=ar){B=null;return}if(B=requestAnimationFrame($),F-I<1e3/Jt-1)return;let U=I?Math.min(F-I,100):1e3/Jt;I=F,G+=ho*(U/(1e3/Jt)),W(),M++}function Y(){D&&q&&!B&&(L.x=y.x,L.y=y.y,I=0,B=requestAnimationFrame($))}let A=new IntersectionObserver(([F])=>{q=F.isIntersecting,q?Y():B&&(cancelAnimationFrame(B),B=null)});A.observe(t);let x=null,v=new ResizeObserver(()=>{clearTimeout(x),x=setTimeout(()=>{D&&(O(),W())},60)});v.observe(t);let D=!1,C=null;function ee(){C=null,s.forEach(l),D=!0,O(),W()}function te(){s.every(F=>e.getProgramParameter(F.p,a.COMPLETION_STATUS_KHR))?ee():C=requestAnimationFrame(te)}return a?C=requestAnimationFrame(te):ee(),function(){C&&cancelAnimationFrame(C),B&&cancelAnimationFrame(B),B=null,clearTimeout(x),A.disconnect(),v.disconnect(),j(),S(),s.forEach(R=>e.deleteProgram(R.p)),e.deleteBuffer(c),e.deleteBuffer(u),e.deleteVertexArray(m);let U=e.getExtension("WEBGL_lose_context");U&&U.loseContext(),r.remove()}}var xo="#BBC0C8",bo="#FFFFFF";var en='"Suisseintl Book", Arial, sans-serif';var sr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Po=3,yo=1.325,mt=5,Eo=.4,cr=20,To=2;function lr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=a=>{let i=(a%mt+mt)%mt/mt;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(a=>{let i=(a.getAttribute("data-text")||"").trim();if(!i)return;let s=Array.from(Array(Po).fill(i).join(" ").toUpperCase()),f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),Object.assign(l.style,{display:"block",width:"100%",height:"100%"}),a.appendChild(l);let d=l.getContext("2d"),m=[],c=0,u=new Map,h=2;function P(){d.font=`24px ${en}`,m=s.map(I=>d.measureText(I).width),c=(3363-m.reduce((I,q)=>I+q,0))/(s.length-1)}let S=null;function b(){u=new Map,d.font=`24px ${en}`;let B=24,I=24*.35,q=[...new Set(s)].filter(x=>x!==" ").map(x=>({ch:x,w:d.measureText(x).width})),$=Math.ceil((B+I+h*2)*y),Y=0;q.forEach(x=>{x.sx=Y,x.sw=Math.ceil((x.w+h*2)*y),Y+=x.sw+2}),S=document.createElement("canvas"),S.width=Math.max(1,Y),S.height=Math.max(1,$);let A=S.getContext("2d");A.font=`${24*y}px ${en}`,A.fillStyle=bo,A.textBaseline="alphabetic",q.forEach(x=>{A.fillText(x.ch,x.sx+h*y,(h+B)*y),u.set(x.ch,{sx:x.sx,sw:x.sw,x:-x.w/2-h,y:-B-h,w:x.sw/y,h:$/y})})}let y=1;function L(){let B=Math.min(To,window.devicePixelRatio||1),I=a.clientWidth;l.width=Math.max(1,Math.round(I*B)),l.height=Math.max(1,Math.round(a.clientHeight*B)),y=l.width/1920}let G=0;function T(){d.setTransform(1,0,0,1,0,0),d.fillStyle=xo,d.fillRect(0,0,l.width,l.height);let B=f?0:e(G%cr/cr)*Math.PI*2;sr.forEach((I,q)=>{let $=sr.length-1-q,Y=f?0:o(G-mt+$*Eo),A=c+Y*yo*24,x=2*Math.PI*I.r,v=I.start*Math.PI/180+B,D=0;for(let C=0;C<s.length;C++){let ee=m[C];if(D+ee>x)break;let te=u.get(s[C]);if(te){let F=v+(D+ee/2)/I.r,U=Math.cos(F),R=Math.sin(F);d.setTransform(-R*y,U*y,-U*y,-R*y,(960+I.r*U)*y,(960+I.r*R)*y),d.drawImage(S,te.sx,0,te.sw,S.height,te.x,te.y,te.w,te.h)}D+=ee+A}})}let _=(B,I)=>{G+=I/1e3,T()},O=!1,W=()=>{!O&&!f&&(O=!0,gsap.ticker.add(_))},M=()=>{O&&(O=!1,gsap.ticker.remove(_))},V=new ResizeObserver(()=>{L(),b(),T()});V.observe(a),L(),P(),b(),T(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{P(),b(),T()});let j=ScrollTrigger.create({trigger:a,start:"top bottom",end:"bottom top",onToggle:B=>B.isActive?W():M()});j.isActive&&W(),r.push(()=>{M(),j.kill(),V.disconnect(),l.remove()})}),()=>r.forEach(a=>a())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},ur=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},So=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return ur(t)*(1-e)+ur(t+1)*e};function vr(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],a=null,i=0,s=18,f=0,l=0,d=0,m=-1e5,c=-1e5,u=!1,h=!1;function P(){a&&a.revert(),t.textContent="";let M=getComputedStyle(t);i=parseFloat(M.paddingTop),s=parseFloat(M.lineHeight),f=t.offsetHeight;let V=Math.max(1,Math.floor((f-i-parseFloat(M.paddingBottom))/s)),j=document.createDocumentFragment();for(let B=0;B<V;B++){let I=document.createElement("div");I.className="type-field__row",I.textContent=r,j.appendChild(I)}t.appendChild(j),t.setAttribute("aria-hidden","true"),a=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((B,I)=>({chars:B.querySelectorAll(".type-field__char"),cur:o[I]?o[I].cur:0,drawn:0}))}})}function S(M){let V=Math.max(0,Math.min(M.chars.length,Math.round(M.cur)));if(V===M.drawn)return;let j=Math.min(V,M.drawn),B=Math.max(V,M.drawn);for(let I=j;I<B;I++)M.chars[I].style.visibility=I<V?"visible":"hidden";M.drawn=V}function b(M,V){if(!o.length)return;let j=Math.min(V,50)/16.667,B=x=>1-Math.pow(1-x,j),I=ve.scroll,q=Math.min(Math.max(l-I,0),d-I-f);c+=(m-q-i-c)*B(Ze.followEase);let $=Math.floor(c/s),Y=I*.004,A=u&&m>=l-I&&m<=d-I;for(let x=0;x<o.length;x++){let v=o[x],D=v.chars.length,C=Math.abs(x-$),ee=0;if(A){if(C===0)ee=D;else if(C<=Ze.radius){let te=1-C/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*So(x*1.3+Y)))*(D-1)}}v.cur+=(ee-v.cur)*B(Ze.ease),S(v)}}function y(){h||(gsap.ticker.add(b),h=!0)}function L(){h&&(gsap.ticker.remove(b),h=!1)}let G=He((M,V)=>{c<-1e4&&(c=V),m=V,u=!0}),T=()=>{u=!1};document.documentElement.addEventListener("mouseleave",T),P();let _=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(M){l=M.start+window.innerHeight,d=M.end},onToggle(M){M.isActive?y():L()}});_.isActive&&y();let O,W=()=>{clearTimeout(O),O=setTimeout(()=>{Math.floor((t.offsetHeight-i-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(P(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",W),function(){L(),clearTimeout(O),G(),document.documentElement.removeEventListener("mouseleave",T),window.removeEventListener("resize",W),_.kill(),a&&a.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var dr={duration:.5,ease:"power3"};function fr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let a=gsap.quickTo(o,"x",dr),i=gsap.quickTo(o,"y",dr),s=0,f=0,l=!1,d=new ResizeObserver(()=>{s=o.offsetWidth,f=o.offsetHeight});d.observe(o),s=o.offsetWidth,f=o.offsetHeight;let c=He((h,P)=>{let S=e.getBoundingClientRect();if(!(h>=S.left&&h<=S.right&&P>=S.top&&P<=S.bottom)){l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let y=gsap.utils.clamp(0,Math.max(0,S.width-s),h-S.left-s/2),L=gsap.utils.clamp(0,Math.max(0,S.height-f),P-S.top-f/2);if(!l){l=!0,a(y,y),i(L,L),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}a(y),i(L)}),u=()=>{l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",u),r.push(()=>{c(),document.documentElement.removeEventListener("mouseleave",u),d.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var wo=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Ao=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Co="#FFFFFF";var pr="power3.out";function mr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],a=[],i=[];function s(){if(a.length&&a[0].isConnected)return;let m=e.querySelectorAll(":scope > div > div");o=(m.length?[...m]:[e]).map(u=>SplitText.create(u,{type:"chars",aria:"none"})),a=o.flatMap(u=>u.chars),i=m.length?[...e.children].map(u=>({el:u,overflow:u.style.overflow})):[],a.forEach(u=>{u.dataset.orig=u.textContent})}function f(m){m.textContent=m.dataset.orig,m.style.border=""}let l=()=>{s(),i.forEach(c=>{c.el.style.overflow="visible"});let m=(a.length-1)/2;a.forEach((c,u)=>{gsap.to(c,{color:Co,ease:pr,duration:.3,delay:Math.abs(u-m)*.03,overwrite:"auto",onStart:()=>{let h=gsap.utils.random(["0","1"]),P=gsap.utils.random(["0","1","2"]);h==1&&(c.textContent=gsap.utils.random(Ao)),P==1&&(c.style.border=`1px solid ${gsap.utils.random(wo)}`)}})})},d=()=>{if(!a.length)return;let m=getComputedStyle(e).color,c=(a.length-1)/2;i.forEach(u=>{u.el.style.overflow=u.overflow}),a.forEach((u,h)=>{gsap.to(u,{color:m,ease:pr,duration:.3,delay:Math.abs(h-c)*.03,overwrite:"auto",onStart:()=>f(u)})})};e.addEventListener("mouseenter",l),e.addEventListener("mouseleave",d),r.push(()=>{e.removeEventListener("mouseenter",l),e.removeEventListener("mouseleave",d),gsap.killTweensOf(a),o.forEach(m=>m.revert()),o=[],a=[],i=[]})}),()=>r.forEach(e=>e())}var gr="http://www.w3.org/2000/svg";var Mo=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],tn=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Ro=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],nn=new WeakMap;function Fo(n){let t="";return n.forEach(function([r,e]){let o=r*170,a=e*170;t+="M"+o+" "+a+"H"+(o+170)+"V"+(a+170)+"H"+o+"Z"}),t}function zo(n){let t="";return n.forEach(function(r){let e=r.x.toFixed(2),o=(r.x+170).toFixed(2),a=r.y;t+="M"+e+" "+a+"H"+o+"V"+(a+170)+"H"+e+"Z"}),t}function hr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=function(){let c=document.createElementNS(gr,"svg");c.setAttribute("viewBox","0 0 1360 680"),c.setAttribute("aria-hidden","true"),c.setAttribute("preserveAspectRatio","none");let u=document.createElementNS(gr,"path");return u.setAttribute("fill","currentColor"),c.appendChild(u),e.insertBefore(c,a),{svg:c,path:u}},a=e.firstChild,i=o(),s=o();i.svg.style.cssText="display:block;width:100%;height:100%",s.svg.style.cssText="display:block;position:absolute;inset:0;width:100%;height:100%",s.path.setAttribute("d",Fo(Mo));let f=tn.map(function([c,u]){return{x:u[0]*170,y:c*170}}),l={v:0};function d(){i.path.setAttribute("d",zo(f)),gsap.set(s.svg,{y:-l.v,force3D:!1})}d();let m=Array.from(e.querySelectorAll("[data-info-logo-layer]"));return{grid:e,svgs:[i.svg,s.svg],blocks:f,lift:l,layers:m,render:d}});return nn.set(n,r),function(){nn.delete(n),r.forEach(function(e){gsap.killTweensOf(e.blocks.concat(e.lift)),e.svgs.forEach(function(o){o.remove()})})}}function xr(n){let t=nn.get(n);if(!t)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){let e=t.filter(function(o){return o.grid.getClientRects().length}).map(Lo);return function(){e.forEach(function(o){o()})}}),function(){r.revert()}}function Lo(n){let t=gsap.timeline({paused:!0,onUpdate:n.render}),r=1;function e(){let s=document.querySelector("[data-menu-status]"),f=s?s.getBoundingClientRect().bottom:0,l=n.grid.parentElement.offsetHeight;return Math.max(window.innerHeight-l,f)}function o(){n.lift.v=0,tn.forEach(function([,s],f){n.blocks[f].x=s[0]*170}),gsap.set(n.layers,{clearProps:"visibility,opacity"}),n.render()}function a(){t.pause(0).clear(),o();let s=n.grid.getBoundingClientRect();r=s.width/1360;let f=n.grid.parentElement.getBoundingClientRect(),l=Math.ceil(e()+(s.bottom-f.top));t.fromTo(n.lift,{v:0},{v:l,duration:l/r,ease:"none",snap:{v:1},immediateRender:!1},0);let d=l/r;if(Ro.forEach(function(m,c){tn.forEach(function([,u],h){if(u[c]===u[c+1])return;let[P,S]=m[u[c+1]];t.fromTo(n.blocks[h],{x:u[c]*170},{x:u[c+1]*170,duration:S,ease:"sine.inOut",immediateRender:!1},d+P)})}),n.layers.length){let m=t.duration();n.layers.forEach(function(c,u){t.set(c,{visibility:"visible"},m+(1+1*u)*170)}),t.to({},{duration:340},">")}}a(),ScrollTrigger.addEventListener("refreshInit",a);let i=ScrollTrigger.create({animation:t,trigger:n.grid.parentElement,start:function(){return"clamp(top "+e()+"px)"},end:function(){return"+="+t.duration()*r},pin:!0,scrub:!0,onRefresh:n.render});return function(){ScrollTrigger.removeEventListener("refreshInit",a),i.kill(!0),t.kill(),o()}}function rn(n,t){let r=null;ie(Mn(n)),ie(Yn(n)),ie(mr(n)),ie(Wn(n)),ie(Hn(n)),ie(hr(n)),ie(Rn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Fn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Dn(n)),ie(kn(n)),ie(Pt(n)),bt(n),ie(Un(n)),r}function Ct(n){if(ie(Nn(n)),ie(xr(n)),ie(Vn(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>In(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>vr(n))),ie(fr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>jn(n))),ie(ir(n)),ie(lr(n)),ScrollTrigger.sort()}var Do={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Mt(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(r,{autoAlpha:1});var i=Do[e],s={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(a[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var Tr=Ur(br());var Pr=window.matchMedia("(prefers-reduced-motion: reduce)"),sn=.9;function yr(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(Pr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:sn,ease:ze},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:sn,ease:ze},0),e.set(r,{autoAlpha:0}),e}function cn(n,t,r="100vh"){let e=gsap.timeline();return Pr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:sn,ease:ze},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function ln(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let a=cn(n,t,r);return document.documentElement.classList.add("is--entered"),a.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,un=!1;function vn(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function ko(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Er={sync:!0,beforeLeave(n){un=Vt({keepCurtain:!0}),ve.stop(),Je||(Je=Ot()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Ot()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),hn(),rn(n.next.container,!1)},leave(n){return yr(n.current.container,n.next.container)},enter(n){return un&&(pn(),un=!1),ie(Mt(n.next.container)),cn(n.next.container,vn)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){xn(n),Ct(n.next.container),ve.start(),ScrollTrigger.refresh(),ko(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(Tr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Er,once(n){let t=document.querySelector("[data-menu-status]");mn(),gn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=rn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Mt(r)),ln(r,function(a){vn(a),Ct(a),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Mt(r)),ln(r,function(o){vn(o),Ct(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Er}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();

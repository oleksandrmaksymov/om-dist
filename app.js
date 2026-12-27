(()=>{var kr=Object.create;var Qt=Object.defineProperty;var Ir=Object.getOwnPropertyDescriptor;var Or=Object.getOwnPropertyNames;var Br=Object.getPrototypeOf,Vr=Object.prototype.hasOwnProperty;var qr=(r,t)=>()=>(t||r((t={exports:{}}).exports,t),t.exports);var Hr=(r,t,n,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Or(t))!Vr.call(r,o)&&o!==n&&Qt(r,o,{get:()=>t[o],enumerable:!(e=Ir(t,o))||e.enumerable});return r};var Gr=(r,t,n)=>(n=r!=null?kr(Br(r)):{},Hr(t||!r||!r.__esModule?Qt(n,"default",{value:r,enumerable:!0}):n,r));var hr=qr((At,Rt)=>{(function(r,t){typeof At=="object"&&typeof Rt!="undefined"?Rt.exports=t():typeof define=="function"&&define.amd?define(t):(r||self).barbaPrefetch=t()})(At,function(){var r=window.requestIdleCallback||function(t){var n=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-n))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var n=t.prototype;return n.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,l=i.timeout,c=l===void 0?2e3:l,u=i.limit,f=u===void 0?0:u;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=c,this.limit=f},n.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(l){e.logger.error(l)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},n.observe=function(){var e=this;r(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var J=new Lenis({duration:1.2,wheelMultiplier:1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(r=>{J.raf(r*1e3)});gsap.ticker.lagSmoothing(0);var at=[],st=!1;function ct(){return st}function K(r){typeof r=="function"&&at.push(r)}function lt(){let r=at,t=ScrollTrigger.getAll();return at=[],st=!0,function(){r.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,st=!1}}var Nr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Nr);var ve="parallax",ke=.8;var Wr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",en="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Pe=null,ut=function(){return!1};function tn(){Pe&&gsap.timeline().to(Pe,{clipPath:en,duration:.9,ease:ve,overwrite:!0},0).fromTo(Pe,{filter:"brightness(1)"},{filter:"brightness("+(1-ke)+")",duration:.9,ease:ve},0).set(Pe,{clearProps:"filter"})}function nn(){let r=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!r||!t)return;Pe=t.querySelector(".nav-bg"),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function n(o){t.dataset.menuStatus=o?"open":"closed",r.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function e(o){Pe&&gsap.to(Pe,{clipPath:o?Wr:en,duration:.9,ease:ve,overwrite:!0})}r.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";n(o),e(o)}),ut=function(o){return t.dataset.menuStatus!=="open"?!1:(n(!1),o&&o.keepCurtain||e(!1),!0)}}function rn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(r){var t=r.target.closest&&r.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(r){var t=r.target.closest&&r.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function on(){let r=function(n){return n.replace(/\/$/,"")||"/"},t=r(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(n){let e=new URL(n.href,location.href),o=e.origin===location.origin&&r(e.pathname)===t&&!e.hash;n.classList.toggle("w--current",o),o?n.setAttribute("aria-current","page"):n.removeAttribute("aria-current")})}function an(r){let n=new DOMParser().parseFromString(r.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(n&&document.documentElement.setAttribute("data-wf-page",n),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function Ie(r){let t=r.querySelectorAll(".copy-email-button");if(!t.length)return;let n=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),n(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Oe(r){let t=r.querySelector("[data-clock]");if(!t)return;function n(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=i+" "+s}n();let e=setInterval(n,1e3);return function(){clearInterval(e)}}function Ae(r,t,n="100% 0px"){if(!r)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=t())},{rootMargin:n});return i.observe(r),()=>{i.disconnect(),typeof o=="function"&&o()}}var dt={};function sn(r){return dt[r]||(dt[r]=new Promise(function(t,n){let e=document.createElement("script");e.src=r,e.onload=t,e.onerror=n,document.head.appendChild(e)})),dt[r]}var ye={x:0,y:0,known:!1};window.addEventListener("pointermove",r=>{ye.x=r.clientX,ye.y=r.clientY,ye.known=!0},{passive:!0});function cn(){return ye}function ge(r){let t=e=>r(e.clientX,e.clientY),n=()=>{ye.known&&r(ye.x,ye.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",n,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",n)}}var Ee=new Map,ln=new WeakMap,vt=new Map;function un(r,t,n){var e=512,o=Math.min(e/t.w,e/t.h)*.9;r.save(),r.translate((e-t.w*o)/2,(e-t.h*o)/2),r.scale(o,o),r.fillStyle="white";for(var i=0;i<t.shapes.length;i++){var a=t.shapes[i];a.t==="path"?r.fill(new Path2D(a.d)):a.t==="rect"?r.fillRect(a.x,a.y,a.w,a.h):(r.beginPath(),r.arc(a.cx,a.cy,a.r,0,Math.PI*2),r.fill())}r.restore();for(var s=r.getImageData(0,0,e,e).data,l=new Uint32Array(e*e),c=0,u=0;u<e*e;u++)s[u*4+3]>30&&(l[c++]=u);if(!c)return new Float32Array(0);for(var f=new Float32Array(n*4),b=0;b<n;b++){var v=l[Math.floor(Math.random()*c)],m=v%e,d=(v-m)/e,S=s[v*4+3]/255,g=b*4;f[g]=(m-e/2)*1.2+(Math.random()-.5)*1.65,f[g+1]=-(d-e/2)*1.2+(Math.random()-.5)*1.65,f[g+2]=(Math.random()-.5)*37*S,f[g+3]=S}return f}function dn(r){for(var t=Math.PI*2,n=r.length/4,e=new Float32Array(n*4),o=new Float32Array(n*4),i=0;i<n;i++){var a=i*4;e[a]=r[a],e[a+1]=r[a+1]+40,e[a+2]=r[a+2],o[a]=r[a],o[a+1]=r[a+1],o[a+2]=r[a+2],o[a+3]=i*.01%t}return{init:e,tgt:o}}function ft(r,t){for(var n=Math.PI*2,e=r*r,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(t*2),s=0;s<e;s++){var l=s*1.37,c=s*4;o[c]=l%n,o[c+1]=l*.7%n,o[c+2]=l*2.3%n,o[c+3]=l*1.5%n,i[c]=l*1.1%n,i[c+1]=(s*2654435761&65535)/65535,i[c+2]=(s*48271&65535)/65535,i[c+3]=(s*16807&65535)/65535,s<t&&(a[s*2]=(s%r+.5)/r,a[s*2+1]=(Math.floor(s/r)+.5)/r)}return{p1:o,p2:i,ref:a}}var Xr="var R="+un+",P="+dn+",S="+ft+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',he=null,Ce=new Map,Yr=1;function vn(r){if(he===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");he=new Worker(URL.createObjectURL(new Blob([Xr],{type:"text/javascript"}))),he.onmessage=function(t){var n=Ce.get(t.data.id);n&&(Ce.delete(t.data.id),t.data.error?n.reject(new Error(t.data.error)):n.resolve(t.data))},he.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),he=!1,Ce.forEach(function(n){n.reject(new Error("worker error"))}),Ce.clear()}}catch(t){he=!1}return he?new Promise(function(t,n){var e=Yr++;Ce.set(e,{resolve:t,reject:n}),r.id=e,he.postMessage(r)}):Promise.reject(new Error("no worker"))}function Kr(r){var t=new DOMParser().parseFromString(r,"image/svg+xml"),n=t.querySelector("svg");if(!n)return null;var e=parseFloat(n.getAttribute("width")||512),o=parseFloat(n.getAttribute("height")||512),i=n.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(l){var c=function(f){return+l.getAttribute(f)||0};if(l.tagName==="path"){var u=l.getAttribute("d");u&&s.push({t:"path",d:u})}else l.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):l.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:e,h:o,shapes:s}}function jr(r,t){try{var n=document.createElement("canvas");return n.width=n.height=512,un(n.getContext("2d"),r,t)}catch(e){return console.error(e),new Float32Array(0)}}function mt(r,t){var n=t+"|"+r,e=Ee.get(n);if(e)return e;var o=null;try{o=Kr(r)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=vn({geo:o,count:t}).then(function(a){return a.pts.length&&ln.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return jr(o,t)}).then(function(a){return!a.length&&Ee.get(n)===i&&Ee.delete(n),a});return Ee.size>=4&&Ee.delete(Ee.keys().next().value),Ee.set(n,i),i}function fn(r){var t=Math.ceil(Math.sqrt(r)),n=t+"|"+r,e=vt.get(n);return e||(e={data:null},e.promise=vn({W:t,count:r}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return ft(t,r)}).then(function(o){return e.data=o,o}),vt.set(n,e)),e.promise}function $r(r,t){var n=vt.get(r+"|"+t);return n&&n.data?n.data:ft(r,t)}function Zr(r){return ln.get(r)||dn(r)}var mn=[];function pn(){for(var r=mn,t=null;r.length&&!t;){var n=r.pop();n.renderer.getContext().isContextLost()?xn(n):t=n}return t||(t={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),t}function gn(r,t,n){var e=r.renderer;e.setDrawingBufferSize(t,n,2),e.setClearColor(0,1),e.toneMapping=THREE.ACESFilmicToneMapping,e.toneMappingExposure=1.4,e.domElement.style.width="100%",e.domElement.style.height="100%"}function hn(r){var t=r.renderer;t.domElement.parentNode&&t.domElement.parentNode.removeChild(t.domElement),t.renderLists.dispose();var n=mn;if(n.length>=1){xn(r);return}t.setSize(1,1,!1),n.push(r)}function xn(r){r.sim&&r.sim.dispose(),r.mat&&r.mat.dispose(),r.dustMat&&(r.dustMat.map&&r.dustMat.map.dispose(),r.dustMat.dispose()),r.renderer.dispose(),r.renderer.forceContextLoss()}var Jr=.03,Qr=.95,eo=.005,to="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",no=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),ro=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),oo=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),io=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),ao=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Be(r,t){var n=new THREE.DataTexture(r,t,t,THREE.RGBAFormat,THREE.FloatType);return n.minFilter=n.magFilter=THREE.NearestFilter,n.needsUpdate=!0,n}function bn(r,t){if(r.sim!==void 0)return r.sim;var n=r.renderer;if(!n.capabilities.isWebGL2||!n.extensions.get("EXT_color_buffer_float"))return r.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],l=0,c=$r(e,t),u=c.p1,f=c.p2,b=c.ref,v=Be(u,e),m=Be(f,e),d=new Float32Array(o*4),S=Be(d,e),g=new Float32Array(o*4),R=Be(g,e),q=new THREE.Scene,V=new THREE.Camera,w=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);w.frustumCulled=!1,q.add(w);var X=function(P,p){return new THREE.ShaderMaterial({vertexShader:to,fragmentShader:P,uniforms:p,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},h=X(no,{tPos:{value:null},tVel:{value:null},tTgt:{value:S},tP1:{value:v},tP2:{value:m},time:{value:0},gravity:{value:Jr},wind:{value:eo},friction:{value:Qr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),H=X(ro,{tPos:{value:null},tVel:{value:null}}),L=X(oo,{tSrc:{value:null}}),D=new THREE.ShaderMaterial({vertexShader:io,fragmentShader:ao,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:S},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function W(P,p){w.material=P,n.setRenderTarget(p),n.render(q,V)}function A(){D.uniforms.tPos.value=a[l].texture,D.uniforms.tVel.value=s[l].texture}var T={material:D,refAttribute:function(){return new THREE.BufferAttribute(b,2)},setPoints:function(P,p){var U=Zr(P);g.fill(0),d.fill(0),g.set(U.init.subarray(0,p*4)),d.set(U.tgt.subarray(0,p*4)),R.needsUpdate=!0,S.needsUpdate=!0;var I=n.getRenderTarget();l=0,L.uniforms.tSrc.value=R,W(L,a[0]),n.setRenderTarget(s[0]),n.clear(!0,!1,!1),n.setRenderTarget(I),A()},step:function(P,p){var U=n.getRenderTarget(),I=h.uniforms;I.time.value=P,p?(I.mouseOn.value=1,I.radius.value=p.radius,I.mousePos.value.copy(p.pos),I.mouseVel.value.set(p.vel.x,p.vel.y),I.mouseVelLen.value=p.vel.length()):I.mouseOn.value=0;var B=1-l;I.tPos.value=a[l].texture,I.tVel.value=s[l].texture,W(h,s[B]),H.uniforms.tPos.value=a[l].texture,H.uniforms.tVel.value=s[B].texture,W(H,a[B]),l=B,n.setRenderTarget(U),D.uniforms.uTime.value=P,A()},upload:function(){[v,m,S,R].forEach(function(P){n.initTexture(P)})},compile:function(P){var p=w.material;w.material=[L,h,H][P],n.compile(q,V),w.material=p},dispose:function(){a.concat(s).forEach(function(P){P.dispose()}),[v,m,S,R].forEach(function(P){P.dispose()}),[h,H,L,D].forEach(function(P){P.dispose()}),w.geometry.dispose()}};return r.sim=T,T}var pt=8e4,fe=pt,so=.03,co=.95,Pn=.005,lo=Math.PI*2/6,Ve=120,Tn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',uo=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,vo=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;function se(){return new Promise(function(r){requestAnimationFrame(function(){setTimeout(r,0)})})}function yn(r,t){var n=t.isTouch,e=n&&t.control!=="flip"?"spin":t.control,o=e!=="spin",i=new THREE.Scene,a=new THREE.PerspectiveCamera(50,t.aspect,1,5e3);a.position.set(0,0,700);var s=null,l=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var u=new THREE.PointLight(16107370,3,1400);u.position.set(300,350,400),i.add(u);var f=new THREE.PointLight(13931578,2.4,1200);f.position.set(-300,-100,300),i.add(f);var b=new THREE.PointLight(5913114,1.2,900);b.position.set(0,200,-300),i.add(b);var v=new THREE.PointLight(16750916,1.3,600);v.position.set(0,-250,200),i.add(v);var m=0,d=0,S=0,g=0,R=!1,q=0,V=0,w=new THREE.Vector2(9999,9999),X=new THREE.Raycaster,h=new THREE.Vector3(9999,9999,0),H=new THREE.Vector3(9999,9999,0),L=new THREE.Vector3,D=!1,W=0,A=0,T=null,P,p,U,I,B,_,C=0,M=!1,N=0,j=null,E=e==="flip"?"spin":e,F=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function z(){return D&&(e!=="flip"||E==="interactive")}function Y(){var x=new THREE.BufferGeometry;P=new Float32Array(fe*3),p=new Float32Array(fe*3),U=new Float32Array(fe*3),I=new Float32Array(fe*3),B=new Float32Array(fe),_=new Float32Array(fe),x.setAttribute("position",new THREE.BufferAttribute(P,3)),x.setAttribute("color",new THREE.BufferAttribute(I,3)),x.setAttribute("size",new THREE.BufferAttribute(B,1)),x.setAttribute("alpha",new THREE.BufferAttribute(_,1)),x.setAttribute("velocity",new THREE.BufferAttribute(p,3)),c=bn(s,fe),c&&x.setAttribute("ref",c.refAttribute());var O=c?c.material:s.mat||(s.mat=new THREE.ShaderMaterial({vertexShader:uo,fragmentShader:vo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(x,O),c&&(T.frustumCulled=!1),i.add(T)}function Q(x){C=x.length/4;for(var O=0;O<C;O++){var k=O*3,y=O*4,$=x[y],ee=x[y+1],ue=x[y+2],de=x[y+3];P[k]=$,P[k+1]=ee+40,P[k+2]=ue,p[k]=p[k+1]=p[k+2]=0,U[k]=$,U[k+1]=ee,U[k+2]=ue;var ie=F[Math.floor(Math.random()*F.length)],ae=.7+Math.random()*.4;I[k]=ie.r*ae,I[k+1]=ie.g*ae,I[k+2]=ie.b*ae,B[O]=1.8+Math.random()*3.8,_[O]=.3+(de||.7)*.75}c&&c.setPoints(x,C),T.geometry.setDrawRange(0,C),["position","color","size","alpha"].forEach(function(pe){T.geometry.attributes[pe].needsUpdate=!0}),M=!0}function Z(x){return mt(x,Math.min(fe,pt)).then(function(O){O.length&&T&&Q(O)})}function G(x){if(!(!M||!C)){N+=x;var O=z();if(c){c.step(N,O?{pos:h,vel:L,radius:Ve}:null);return}for(var k=0;k<C;k++){var y=k*3,$=k*1.37;if(p[y]+=Math.sin(N*.4+$)*.008+Math.sin(N*1.1+$*2.3)*.003,p[y+1]+=Math.cos(N*.35+$*.7)*.008+Math.sin(N*.9+$*1.5)*.004,p[y+2]+=Math.sin(N*.25+$*1.1)*.004,p[y+1]-=so*.06,p[y]+=Math.sin(N*.25+P[y+1]*.008)*Pn*.6,p[y+2]+=Math.cos(N*.3+P[y]*.008)*Pn*.3,O){var ee=P[y]-h.x,ue=P[y+1]-h.y,de=P[y+2]-h.z,ie=ee*ee+ue*ue+de*de,ae=Ve*Ve;if(ie<ae&&ie>.25){var pe=Math.sqrt(ie),Sr=pe/Ve,De=(k*2654435761&65535)/65535,wr=.6+De*.8,_e=Math.pow(1-Sr,1.5+De),Ar=1+Math.min(L.length()*.12,1),Qe=_e*wr*1.2*Ar,et=1/pe;p[y]+=ee*et*Qe,p[y+1]+=ue*et*Qe,p[y+2]+=de*et*Qe*.2;var Zt=.02+De*.06;p[y]+=L.x*_e*Zt,p[y+1]+=L.y*_e*Zt;var Jt=_e*.15;p[y]+=(De-.5)*Jt,p[y+1]+=((k*48271&65535)/65535-.5)*Jt}}var Rr=U[y],Cr=U[y+1]+40,Mr=U[y+2],tt=Rr-P[y],nt=Cr-P[y+1],rt=Mr-P[y+2],Fr=Math.sqrt(tt*tt+nt*nt+rt*rt),zr=(k*48271&65535)/65535,Lr=.003+zr*.003,Ur=1+Math.min(Fr*.002,.5),ot=Lr*Ur;p[y]+=tt*ot,p[y+1]+=nt*ot,p[y+2]+=rt*ot;var Dr=(k*16807&65535)/65535,it=co*(.92+Dr*.06);p[y]*=it,p[y+1]*=it,p[y+2]*=it,P[y]+=p[y],P[y+1]+=p[y+1],P[y+2]+=p[y+2];var _r=Math.sqrt(Math.pow(P[y]-U[y],2)+Math.pow(P[y+1]-U[y+1],2)+Math.pow(P[y+2]-U[y+2],2));_[k]=.15+.55*(1-Math.min(_r*.005,1))+Math.sin(N*1.5+k*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var xe=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),be=new THREE.Vector3;function Ut(x,O){if(l){var k=l.domElement.getBoundingClientRect();if(!(k.width===0||k.height===0)&&(w.set((x-k.left)/k.width*2-1,-((O-k.top)/k.height)*2+1),X.setFromCamera(w,a),X.ray.intersectPlane(le,be))){H.copy(h),T&&h.copy(be).applyMatrix4(xe.copy(T.matrixWorld).invert()),L.subVectors(h,H);var y=L.length();y>15&&L.multiplyScalar(15/y)}}}var Dt=t.hitEl?t.hitEl():r;function Le(x,O){var k=Dt.getBoundingClientRect();return x>=k.left&&x<=k.right&&O>=k.top&&O<=k.bottom}function _t(){return!n&&(e==="interactive"||e==="flip"&&E==="interactive")}var Ue=r.querySelector("#logo-coords"),kt=r.querySelector("#logo-drag-label"),It=!1;t.overlay==="hide"&&r.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(x){x.parentElement.style.display="none"});function Ot(x){It=x;var O=x?"translateY(0)":"translateY(100%)";kt&&(kt.style.transform=O),Ue&&(Ue.style.transform=O)}function Bt(x){if(W=x.clientX,A=x.clientY,!_t()){D=!1,h.set(9999,9999,0);return}if(Le(x.clientX,x.clientY)){D=!0,Ut(x.clientX,x.clientY);var O=Dt.getBoundingClientRect(),k=Math.round(x.clientX-O.left),y=Math.round(x.clientY-O.top);Ue&&(Ue.textContent="X: "+k+"PX    Y: "+y+"PX")}else D=!1,h.set(9999,9999,0);R&&(m+=(x.clientX-q)*.005,S+=(x.clientY-V)*.005,S=Math.max(-Math.PI/2,Math.min(Math.PI/2,S)),q=x.clientX,V=x.clientY)}function Vt(x){_t()&&Le(x.clientX,x.clientY)&&(R=!0,q=x.clientX,V=x.clientY)}function qt(){R=!1,m=0,S=0,d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2)}var Ht=o&&!n;Ht&&(window.addEventListener("mousemove",Bt),window.addEventListener("mousedown",Vt),window.addEventListener("mouseup",qt));var $e=!1,Ze=null,Gt=0;function Nt(){if($e=!0,clearTimeout(Ze),Ze=setTimeout(function(){$e=!1},150),!(!o||e==="interactive"&&n)){var x=cn();x.known&&(W=x.x,A=x.y),Le(W,A)?(D=!0,Ut(W,A)):(D=!1,h.set(9999,9999,0))}}window.addEventListener("scroll",Nt,{passive:!0});function yr(){for(var x=4e3,O=new THREE.BufferGeometry,k=new Float32Array(x*3),y=new Float32Array(x*3),$=0;$<x;$++){k[$*3]=(Math.random()-.5)*2200,k[$*3+1]=(Math.random()-.5)*1800,k[$*3+2]=-200-Math.random()*1800;var ee=F[Math.floor(Math.random()*F.length)],ue=.2+Math.random()*.3;y[$*3]=ee.r*ue,y[$*3+1]=ee.g*ue,y[$*3+2]=ee.b*ue}if(O.setAttribute("position",new THREE.BufferAttribute(k,3)),O.setAttribute("color",new THREE.BufferAttribute(y,3)),!s.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),s.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var pe=new THREE.Points(O,s.dustMat);return pe.userData={positions:k,count:x},i.add(pe),pe}var me=null,Je=null;function Er(){if(e==="flip"){if(n){E="spin";return}if(Je===null){var x=document.querySelector(".scaling-element-video");Je=x&&getComputedStyle(x).display!=="none"}if(!Je){E="spin";return}var O=window._flipProgress||0;O>.85?E="interactive":O>.7?E="transition":E="spin"}}var Wt=E,Xt=t.startVisible,Yt=!1,Kt=new IntersectionObserver(function(x){Xt=x[0].isIntersecting,t.overlay==="reveal"&&x[0].isIntersecting&&!Yt&&!n&&(Yt=!0,Ot(!0))},{threshold:t.visibleThreshold});Kt.observe(r);var jt=new THREE.Clock;function $t(){if(j=requestAnimationFrame($t),!!Xt){Gt++;var x=Math.min(jt.getDelta(),.05),O=jt.elapsedTime;if(e==="flip"){Er(),Wt==="interactive"&&E!=="interactive"&&(D=!1,h.set(9999,9999,0),R=!1);var k=E==="transition"||E==="interactive";k!==It&&Ot(k),Wt=E,D&&!Le(W,A)&&(D=!1,h.set(9999,9999,0))}if(E==="spin")d+=lo*x,g+=(0-g)*.05;else if(E==="transition")d=d%(Math.PI*2),d>Math.PI&&(d-=Math.PI*2),d<-Math.PI&&(d+=Math.PI*2),d+=(0-d)*.025,g+=(0-g)*.025;else{var y=m-d;y=y%(Math.PI*2),y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),d+=y*.12,g+=(S-g)*.12}if(T&&(T.rotation.x=g,T.rotation.y=d,T.scale.setScalar(t.scale),T.position.y=t.posY),me){for(var $=me.userData.positions,ee=0;ee<me.userData.count;ee++)$[ee*3+1]+=Math.sin(O*.2+ee)*.05,$[ee*3]+=Math.cos(O*.15+ee*.5)*.03;me.geometry.attributes.position.needsUpdate=!0,me.rotation.y+=1e-4,me.position.x=-d*35*.35,me.position.y=g*28*.35}u.position.x=300+Math.sin(O*.3)*100,u.position.y=350+Math.cos(O*.2)*80,f.intensity=2+Math.sin(O*.5)*.4,v.intensity=.8+Math.sin(O*.4+1)*.3,!(t.touchFrameSkip&&n&&$e&&Gt%4!==0)&&(G(x),l.render(i,a))}}var re=!1;return(async function(){if(await se(),!re&&(s=pn(),l=s.renderer,await se(),!re&&(gn(s,t.width,t.height),r.appendChild(l.domElement),await se(),!re&&(await Promise.all([fn(fe),mt(Tn,Math.min(fe,pt))]),await se(),!re&&(Y(),await se(),!re&&(c&&c.upload(),await se(),!re)))))){for(var O=0;O<3;O++)if(c&&c.compile(O),await se(),re)return;await Z(Tn),await se(),!re&&(l.compile(i,a),await se(),!re&&(me=n&&!t.dustOnTouch?null:yr(),await se(),!re&&(me&&l.compile(i,a),await se(),!re&&$t())))}})(),function(){re=!0,cancelAnimationFrame(j),Ht&&(window.removeEventListener("mousemove",Bt),window.removeEventListener("mousedown",Vt),window.removeEventListener("mouseup",qt)),window.removeEventListener("scroll",Nt),clearTimeout(Ze),Kt.disconnect(),i.traverse(function(x){x.geometry&&x.geometry.dispose()}),s&&hn(s),T=null}}var fo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",mo={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function gt(r,t){let n=!1,e=null;return sn(fo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(n)return;let o=mo[t];e=yn(r,Object.assign({},o,{isTouch:o.isTouch(),hitEl:t==="home"?function(){return r.closest('[data-flip-element="target"]')||r}:null}))}),function(){n=!0,e&&e()}}function En(r){let t=r.querySelector("#logo-canvas-container");return t?t.closest('[data-flip-element="target"]')?gt(t,"home"):Ae(t,function(){return gt(t,"case")}):void 0}function Sn(r){let t=r.querySelector("#axion-card");if(t)return Ae(t,function(){return gt(t,"card")})}function wn(r){let t=document.querySelector("[data-load-wrap]");if(!t)return null;J.stop();let n=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),i=Array.from(t.querySelectorAll("[data-load-text]")),a=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let l=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([l.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var ne={duration:.8,ease:"expo.out"},ht=.08,po={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},An={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Rn(r,t){var n=(1-t)*100+"%";return r==="left"?"inset(0% 0% 0% "+n+")":r==="up"?"inset("+n+" 0% 0% 0%)":r==="down"?"inset(0% 0% "+n+" 0%)":"inset(0% "+n+" 0% 0%)"}function go(r,t){var n=document.createElement("div");return n.className="highlight-marker-bar",Object.assign(n.style,{backgroundColor:r,transformOrigin:t}),n}function Cn(r){var t=r.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var n=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",l=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,c=An[i]||An.right,u=po[o.getAttribute("data-highlight-marker-reveal")]||null;u&&(l=u.bar);var f=o.closest("[data-cursor-label]"),b={timeline:null,scrollTrigger:null,split:null,listeners:[]},v=!1,m=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(d){b.timeline&&b.timeline.kill(),b.scrollTrigger&&b.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(h){h.remove()}),b.listeners.forEach(function(h){h.el.removeEventListener(h.type,h.fn)}),b.listeners=[],v=!1;var S=d.lines,g=gsap.timeline({paused:!0,onComplete:function(){v=!0}});if(S.forEach(function(h,H){gsap.set(h,{position:"relative",overflow:"hidden"});var L=go(l,c.origin);gsap.set(L,{[c.prop]:0}),h.appendChild(L),u&&(gsap.set(h,{zIndex:0,color:u.text}),gsap.set(L,{zIndex:-1})),g.to(L,{[c.prop]:1,duration:ne.duration,ease:ne.ease},H*ht);var D=function(){v&&(gsap.to(L,{[c.prop]:0,duration:ne.duration,ease:ne.ease}),u&&gsap.to(h,{color:u.hoverText,duration:ne.duration,ease:ne.ease}))},W=function(){v&&(gsap.to(L,{[c.prop]:1,duration:ne.duration,ease:ne.ease}),u&&gsap.to(h,{color:u.text,duration:ne.duration,ease:ne.ease}))};!u&&e&&(h.addEventListener("mouseenter",D),h.addEventListener("mouseleave",W),b.listeners.push({el:h,type:"mouseenter",fn:D},{el:h,type:"mouseleave",fn:W}))}),b.timeline=g,f){g.kill();var R=o.querySelectorAll(".highlight-marker-bar");gsap.set(S,{clipPath:Rn(i,0)});var q=function(h){gsap.to(R,{[c.prop]:h,duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0}),gsap.to(S,{clipPath:Rn(i,h),duration:ne.duration,ease:ne.ease,stagger:ht,overwrite:!0})},V=function(){q(1)},w=function(){q(0)};f.addEventListener("cursorlabel:enter",V),f.addEventListener("cursorlabel:leave",w),b.listeners.push({el:f,type:"cursorlabel:enter",fn:V},{el:f,type:"cursorlabel:leave",fn:w});return}var X=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){g.play()}});b.scrollTrigger=X}});b.split=m,n.push(b)}),function(){n.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Mn(r){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,n=.4,e=5,o=r.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=r.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:n,ease:"power3"}),l=gsap.quickTo(o,"y",{duration:n,ease:"power3"}),c=null,u=f=>{s(f.clientX),l(f.clientY)};return window.addEventListener("pointermove",u,{passive:!0}),a.forEach(f=>{f.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let b=f.getAttribute("data-cursor-marquee-text")||"",v=(b.length||1)/e;i.forEach(m=>{m.textContent=b,m.style.animationPlayState="running",m.style.animationDuration=v+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),f.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(b=>{b.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",u),clearTimeout(c),gsap.killTweensOf(o)}}function Fn(r){let t=[...r.querySelectorAll("video[autoplay]")];if(!t.length)return;let n=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?n(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function zn(r){let t=r.querySelectorAll("[data-flip-element='wrapper']"),n=r.querySelector("[data-flip-element='target']");if(t.length<2||!n)return;let e;function o(){e&&(e.kill(),gsap.set(n,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,l){let c=l+1;if(c<t.length){let u=t[c],f=u.getBoundingClientRect(),b=s.getBoundingClientRect(),v=f.top+window.pageYOffset+u.offsetHeight/2,m=b.top+window.pageYOffset+s.offsetHeight/2,d=v-m;e.add(Flip.fit(n,u,{duration:d,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!ct()&&(i=setTimeout(function(){ct()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var ho="150%";function xo(r){let t=[];return r.querySelectorAll("textPath").forEach(function(n){let e=n.textContent;n.textContent="";for(let o of e){if(o===" "){n.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,n.append(i),t.push(i)}}),t}var qe=new WeakMap;function Ln(r){let t=r.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let n=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!n.length)return function(){};let e=n.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=n.map(xo);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),qe.set(r,{wrap:t,lines:n,lineChars:o}),function(){qe.delete(r),n.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,l){s.textContent=e[a][l]})})}}function Un(r,t){return r.lines.forEach(function(n,e){let o=r.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(n.dataset.at)||0)*.7)}),t}function Dn(r,t){let n=qe.get(r);return n&&t.contains(n.wrap)?Un(n,gsap.timeline()):null}function _n(r){let t=qe.get(r);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let n=Un(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+ho,pin:!0,scrub:!0}}));return function(){n.scrollTrigger&&n.scrollTrigger.kill(!0),n.kill()}}var Re="sine.inOut";var He=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}];function Ge(r){let t=document.querySelector("[data-menu-status]"),n=t?t.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-r.offsetHeight,n)}function Ne(r,t){let n="position:absolute;left:0;top:0;width:100%;height:100%;overflow:clip;pointer-events:none;will-change:transform",e=document.createElement("div"),o=document.createElement("div");[e,o].forEach(function(v){v.setAttribute("aria-hidden","true"),v.style.cssText=n}),r.insertBefore(o,r.firstChild),r.insertBefore(e,r.firstChild);let i=t.map(function(v){let m=document.createElement("div");return m.style.cssText="position:absolute;left:0;top:0;background:currentColor;will-change:transform",(v.o?o:e).appendChild(m),m}),a={blocks:t,lift:{v:0},liftPx:0},s={w:0,dpr:1,side:0},l=!0;a.mark=function(){l=!0},a.measure=function(){s.w=r.getBoundingClientRect().width,s.dpr=window.devicePixelRatio||1,s.side=Math.round(170*(s.w/1360)*s.dpr+1)/s.dpr,i.forEach(function(v){v.style.width=s.side+"px",v.style.height=s.side+"px"}),l=!0};let c=function(v){return Math.round(v*s.dpr)/s.dpr},u=function(){let v=s.w/1360;a.blocks.forEach(function(m,d){let S=c((m.x+(m.a||0)+(m.b||0))*v),g=c(m.y*v);i[d].style.transform="translate3d("+S+"px,"+g+"px,0)"}),o.style.transform="translate3d(0,"+-c(a.lift.v*a.liftPx)+"px,0)"},f=function(){l&&(l=!1,u())},b=new ResizeObserver(a.measure);return b.observe(r),a.measure(),gsap.ticker.add(f),a.destroy=function(){b.disconnect(),gsap.ticker.remove(f),e.remove(),o.remove()},a}var Xe=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],bo=1,In={stagger:40},Po={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},We={duration:935,ease:"sine.in"},Me={at:.6,duration:170,stagger:40,ease:"expo.out"},To=100,yo=680,xt=new WeakMap;function On(r){let t=r.querySelector('[data-scroll-driven="wrap"]'),n=t&&t.querySelector('[data-scroll-driven="stage"]');if(!n||getComputedStyle(t).display==="none")return function(){};let e="rgb(255, 255, 255)";for(let c=t.parentElement;c;c=c.parentElement){let u=getComputedStyle(c).backgroundColor;if(u&&u!=="transparent"&&u!=="rgba(0, 0, 0, 0)"){e=u;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+e+";clip-path:circle(0px at 75% 50%)",n.appendChild(o);let i=Ne(n,Xe.map(function([,c]){return{x:c[0]*170,y:-170,a:0,b:0,o:c.length===2}})),a=r.querySelector('[data-scroll-driven="image"]'),s=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),l=s.flatMap(function(c){return c.lines});return gsap.set(l,{yPercent:110}),xt.set(r,{wrap:t,stage:n,fig:i,image:a,reveal:o,omLines:l}),function(){xt.delete(r),i.destroy(),o.remove(),s.forEach(function(c){c.revert()})}}function Bn(r){let t=xt.get(r);if(!t)return function(){};let n=t.fig,e=n.mark,o=gsap.context(function(){let i=function(){return t.stage.clientWidth/1360},a=function(){return Ge(t.wrap)},s=function(){return Math.ceil(a()+t.stage.getBoundingClientRect().height)},l=170,c=gsap.timeline({paused:!0,onUpdate:e});He.forEach(function(h,H){let L=H+1;Xe.forEach(function([,D],W){if(D.length<L+2||D[L]===D[L+1])return;let[A,T]=h[D[L+1]];c.fromTo(n.blocks[W],{b:(D[L]-D[1])*170},{b:(D[L+1]-D[1])*170,duration:T,ease:Re,immediateRender:!1},l+A)})});let u=c.duration(),f=gsap.timeline({paused:!0}),b=function(){return Math.ceil(Math.hypot(t.stage.clientWidth*.75,t.stage.clientHeight*.5))+2};f.fromTo(t.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+b()+"px at 75% 50%)"},duration:We.duration,ease:We.ease,immediateRender:!1},0),t.omLines.length&&f.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:Me.duration,stagger:Me.stagger,ease:Me.ease,immediateRender:!1},Me.at*We.duration);let v=u-l+Me.at*We.duration+To,m=Dn(r,t.wrap);m&&m.pause();let d=function(){return Math.ceil(a())*(t.image?2:1)},S=function(){return d()+yo*i()},g=function(){return S()+s()},R=function(){let h=g()+(Math.max(c.duration(),u+f.duration())-l)*i();return m?Math.max(h,g()+v*i()+1.5*window.innerHeight):h},q=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+R()},pin:!0,onRefresh:function(){n.measure(),n.liftPx=s()}}),V=function(h){return function(){return q.start+h()}},w=function(){return window.innerHeight*bo-a()};[0,1,2,3].forEach(function(h){let H=gsap.timeline({onUpdate:e,scrollTrigger:{trigger:t.wrap,start:function(){return q.start-w()+h*In.stagger*i()},end:function(){return q.start-(3-h)*In.stagger*i()},scrub:!0}});Xe.forEach(function([L,D],W){D[0]===h&&H.fromTo(n.blocks[W],{y:-170},{y:L*170,duration:1,ease:Re,immediateRender:!1},0)})}),t.image&&gsap.fromTo(t.image,{y:0},{y:function(){return Math.ceil(a())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:t.wrap,start:function(){return q.start},end:V(d),scrub:!0,invalidateOnRefresh:!0}});let X=gsap.timeline({onUpdate:e});Xe.forEach(function([,h],H){if(h[0]===h[1])return;let[L,D]=Po[h[1]];X.fromTo(n.blocks[H],{a:0},{a:(h[1]-h[0])*170,duration:D,ease:Re,immediateRender:!1},L)}),ScrollTrigger.create({animation:X,trigger:t.wrap,start:V(d),end:V(function(){return d()+X.duration()*i()}),scrub:.8}),gsap.fromTo(n.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:e,scrollTrigger:{trigger:t.wrap,start:V(S),end:V(g),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:t.wrap,start:V(function(){return g()-l*i()}),end:V(function(){return g()+(c.duration()-l)*i()}),scrub:.8}),ScrollTrigger.create({animation:f,trigger:t.wrap,start:V(function(){return g()+(u-l)*i()}),end:V(function(){return g()+(u-l+f.duration())*i()}),scrub:!0,invalidateOnRefresh:!0}),m&&ScrollTrigger.create({animation:m,trigger:t.wrap,start:V(function(){return g()+v*i()}),end:V(function(){return g()+v*i()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,bt="#E5E5E5",Pt="#000000",Vn="http://www.w3.org/2000/svg";function qn(r){let t=r.querySelector("[data-house]");if(!t)return;let n=document.createElementNS(Vn,"svg");n.setAttribute("viewBox",`0 0 ${oe} ${ce}`),n.setAttribute("preserveAspectRatio","none"),n.setAttribute("aria-hidden","true"),n.style.cssText="display:block;width:100%;height:100%;";let e=(_,C)=>{let M=document.createElementNS(Vn,_);return M.setAttribute("fill",C),n.appendChild(M),M},o=e("polygon",bt),i=e("polygon",Pt),a=e("rect",Pt),s=e("rect",bt),l=e("rect",bt),c=e("rect",Pt);[a,s,l,c].forEach(_=>_.setAttribute("shape-rendering","crispEdges")),t.appendChild(n);let u=(_,C,M,N,j)=>{_.setAttribute("x",C),_.setAttribute("y",M),_.setAttribute("width",Math.max(0,N)),_.setAttribute("height",Math.max(0,j))},f={x:oe*(2/3),y:ce*(1/3)},b=.1,v=.9,m={x:f.x,y:f.y},d={x:f.x,y:f.y},S={x:f.x,y:f.y},g=!1,R=()=>gsap.to(S,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:R}),q=()=>gsap.to(S,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:q});R(),q();function V(){let _=gsap.utils.clamp(oe*b,oe*v,m.x),C=oe-_,M=gsap.utils.clamp(ce*b,ce*v,m.y),N=ce-M;o.setAttribute("points",`0,${M} ${_},0 ${oe},${M} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${M} ${_},0 ${_},${M}`),u(a,0,M,_,N);let j=_*.25,E=N*(2/3);u(s,_/2-j/2,M+N-E,j,E),u(l,_,M,C,N);let F=C*.5,z=N/3;u(c,_+C/2-F/2,M+N/2-z/2,F,z)}let w=.1,X=.03;function h(){let C=1-Math.pow(1-(g?w:X),gsap.ticker.deltaRatio(60)),M=g?d:S;m.x+=(M.x-m.x)*C,m.y+=(M.y-m.y)*C,V()}let H=(_,C)=>{let M=t.getBoundingClientRect();!M.width||!M.height||(d.x=gsap.utils.clamp(0,oe,(_-M.left)/M.width*oe),d.y=gsap.utils.clamp(0,ce,(C-M.top)/M.height*ce),g=!0)},L=()=>{g=!1},D=(_,C)=>{let M=t.getBoundingClientRect();_>=M.left&&_<=M.right&&C>=M.top&&C<=M.bottom?H(_,C):L()},A=window.matchMedia("(hover: hover) and (pointer: fine)").matches?ge(D):null,T=_=>{let C=_.touches[0];C&&H(C.clientX,C.clientY)},P={passive:!0};t.addEventListener("touchstart",T,P),t.addEventListener("touchmove",T,P),t.addEventListener("touchend",L,P),t.addEventListener("touchcancel",L,P);let p=!1,U=()=>{p||(p=!0,gsap.ticker.add(h))},I=()=>{p&&(p=!1,gsap.ticker.remove(h))},B=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:_=>_.isActive?U():I()});return V(),U(),function(){I(),B.kill(),gsap.killTweensOf(S),A&&A(),t.removeEventListener("touchstart",T,P),t.removeEventListener("touchmove",T,P),t.removeEventListener("touchend",L,P),t.removeEventListener("touchcancel",L,P),n.remove()}}var Eo=4.1343749999999995,So=[175/255,175/255,175/255],Hn=5e3,wo=5e3,Ao=[[1,0],[0,1],[-1,0],[0,-1]],Ro=[[0,0,0],[.1,1,0],[.2,1,0],[.3,1,1],[.4,0,1],[1,0,1]],Co=[[0,0,0],[.1,1,0],[.2,1,1],[.3,1,1],[.4,0,1],[1,0,1]];function Mo(r){let t=r;for(let n=0;n<6;n++){let e=1.26*t*(1-t)*(1-t)+1.7399999999999998*t*t*(1-t)+t*t*t-r,o=3*.42*(1-t)*(1-3*t)+3*.58*t*(2-3*t)+3*t*t;if(Math.abs(e)<1e-5||o===0)break;t-=e/o}return 3*t*t*(1-t)+t*t*t}function Fo(r,t,n){for(let e=1;e<r.length;e++)if(t<=r[e][0]){let o=r[e-1],i=r[e],a=Mo((t-o[0])/(i[0]-o[0]));n[0]=o[1]+(i[1]-o[1])*a,n[1]=o[2]+(i[2]-o[2])*a;return}n[0]=r[r.length-1][1],n[1]=r[r.length-1][2]}var Gn=(r,t)=>{if(r<0||t<0||r>=20||t>=20)return!1;let n=20/2;return Math.hypot(r+.5-n,t+.5-n)<=n};function zo(){let r=[];for(let t=0;t<20;t++)for(let n=0;n<20;n++){if(!Gn(n,t))continue;let e=Ao.filter(i=>Gn(n+i[0],t+i[1])),o=e[Math.floor(Math.random()*e.length)];r.push({cx:185+n*31.5+27.5625/2,cy:185+t*31.5+27.5625/2,dx:o[0],dy:o[1],delay:Math.floor(Math.random()*wo)})}return r}var Lo=`#version 300 es
in vec2 aCorner; in vec3 aDot;            // corner of a unit quad; dot center (px) + radius (px)
uniform vec2 uSize;
out vec2 vLocal; out float vR;
void main() {
  vec2 p = aDot.xy + aCorner * (aDot.z + 1.0);
  vLocal = aCorner * (aDot.z + 1.0); vR = aDot.z;
  gl_Position = vec4(p / uSize * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y = -gl_Position.y;
}`,Uo=`#version 300 es
precision highp float;
in vec2 vLocal; in float vR; out vec4 o;
void main() {
  float a = clamp(vR - length(vLocal) + 0.5, 0.0, 1.0);   // antialiased circle edge
  o = vec4(a, 0.0, 0.0, a);
}`,Nn=`#version 300 es
in vec2 aPos; out vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,Do=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec2 uDir; uniform float uWeights[64]; uniform int uTaps;
void main() {
  float a = texture(uTex, vUv).r * uWeights[0];
  for (int i = 1; i < 64; i++) {
    if (i >= uTaps) break;
    a += (texture(uTex, vUv + uDir * float(i)).r + texture(uTex, vUv - uDir * float(i)).r) * uWeights[i];
  }
  o = vec4(a, 0.0, 0.0, 1.0);
}`,_o=`#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform vec3 uBg;
void main() {
  float a = clamp(20.0 * texture(uTex, vUv).r - 10.0, 0.0, 1.0);   // feColorMatrix alpha row: 0 0 0 20 \u221210
  o = vec4(mix(uBg, vec3(0.0), a), 1.0);                            // black dots over the grey background
}`;function Tt(r,t,n){let e=r.createProgram();return[[r.VERTEX_SHADER,t],[r.FRAGMENT_SHADER,n]].forEach(([o,i])=>{let a=r.createShader(o);r.shaderSource(a,i),r.compileShader(a),r.attachShader(e,a)}),r.linkProgram(e),e}function Wn(r,t,n){let e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,r.RGBA8,t,n,0,r.RGBA,r.UNSIGNED_BYTE,null),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE);let o=r.createFramebuffer();return r.bindFramebuffer(r.FRAMEBUFFER,o),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0),{tex:e,fb:o}}function ko(r){let t=document.createElement("canvas");t.className="pulse-dots__canvas",t.setAttribute("aria-hidden","true"),t.style.cssText="display:block;width:100%;height:100%;";let n=t.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!n)return null;r.appendChild(t);let e=zo(),o=e.length*2,i=new Float32Array(o*3),a=Tt(n,Lo,Uo),s=Tt(n,Nn,Do),l=Tt(n,Nn,_o),c={size:n.getUniformLocation(a,"uSize"),weights:n.getUniformLocation(s,"uWeights"),taps:n.getUniformLocation(s,"uTaps"),blurTex:n.getUniformLocation(s,"uTex"),dir:n.getUniformLocation(s,"uDir"),outTex:n.getUniformLocation(l,"uTex"),bg:n.getUniformLocation(l,"uBg")},u=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,u),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),n.STATIC_DRAW);let f=n.createBuffer(),b=n.createVertexArray();n.bindVertexArray(b);let v=n.getAttribLocation(a,"aCorner");n.bindBuffer(n.ARRAY_BUFFER,u),n.enableVertexAttribArray(v),n.vertexAttribPointer(v,2,n.FLOAT,!1,0,0),v=n.getAttribLocation(a,"aDot"),n.bindBuffer(n.ARRAY_BUFFER,f),n.bufferData(n.ARRAY_BUFFER,i.byteLength,n.DYNAMIC_DRAW),n.enableVertexAttribArray(v),n.vertexAttribPointer(v,3,n.FLOAT,!1,0,0),n.vertexAttribDivisor(v,1);let m=n.createVertexArray();n.bindVertexArray(m),[s,l].forEach(p=>{let U=n.getAttribLocation(p,"aPos");n.bindBuffer(n.ARRAY_BUFFER,u),n.enableVertexAttribArray(U),n.vertexAttribPointer(U,2,n.FLOAT,!1,0,0)}),n.bindVertexArray(null);let d=0,S=0,g=1,R=null,q=null,V=new Float32Array(64),w=1;function X(){let p=Math.min(window.devicePixelRatio||1,2),U=Math.max(1,Math.round(r.clientWidth*p)),I=Math.max(1,Math.round(r.clientHeight*p));if(U===d&&I===S)return;d=U,S=I,t.width=d,t.height=S,g=d/1e3,[R,q].forEach(C=>{C&&(n.deleteTexture(C.tex),n.deleteFramebuffer(C.fb))}),R=Wn(n,d,S),q=Wn(n,d,S);let B=Eo*g;w=Math.min(64,Math.ceil(B*3)+1);let _=0;V=new Float32Array(64);for(let C=0;C<w;C++)V[C]=Math.exp(-(C*C)/(2*B*B)),_+=C===0?V[C]:2*V[C];for(let C=0;C<w;C++)V[C]/=_}let h=[0,0];function H(p){X();let U=0;for(let I of e)for(let B of[Ro,Co]){let _=(p+I.delay)%Hn/Hn;Fo(B,_,h),i[U++]=(I.cx+I.dx*h[1]*31.5)*g,i[U++]=(I.cy+I.dy*h[1]*31.5)*g,i[U++]=27.5625/2*h[0]*g}n.viewport(0,0,d,S),n.bindFramebuffer(n.FRAMEBUFFER,R.fb),n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT),n.enable(n.BLEND),n.blendFunc(n.ONE,n.ONE_MINUS_SRC_ALPHA),n.useProgram(a),n.uniform2f(c.size,d,S),n.bindVertexArray(b),n.bindBuffer(n.ARRAY_BUFFER,f),n.bufferSubData(n.ARRAY_BUFFER,0,i),n.drawArraysInstanced(n.TRIANGLE_STRIP,0,4,o),n.disable(n.BLEND),n.useProgram(s),n.bindVertexArray(m),n.uniform1fv(c.weights,V),n.uniform1i(c.taps,w),n.activeTexture(n.TEXTURE0),n.uniform1i(c.blurTex,0),n.bindFramebuffer(n.FRAMEBUFFER,q.fb),n.bindTexture(n.TEXTURE_2D,R.tex),n.uniform2f(c.dir,1/d,0),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindFramebuffer(n.FRAMEBUFFER,R.fb),n.bindTexture(n.TEXTURE_2D,q.tex),n.uniform2f(c.dir,0,1/S),n.drawArrays(n.TRIANGLE_STRIP,0,4),n.bindFramebuffer(n.FRAMEBUFFER,null),n.useProgram(l),n.bindTexture(n.TEXTURE_2D,R.tex),n.uniform1i(c.outTex,0),n.uniform3fv(c.bg,So),n.drawArrays(n.TRIANGLE_STRIP,0,4)}let L=window.matchMedia("(prefers-reduced-motion: reduce)").matches,D=0,W=!1,A=performance.now();function T(p){D=requestAnimationFrame(T),H(p-A)}let P=new IntersectionObserver(p=>{W=p[0].isIntersecting,cancelAnimationFrame(D),W&&!L?D=requestAnimationFrame(T):W&&H(0)},{threshold:0});return P.observe(r),H(0),()=>{P.disconnect(),cancelAnimationFrame(D);let p=n.getExtension("WEBGL_lose_context");p&&p.loseContext(),t.remove()}}function Xn(r){let t=r.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let n=[];return t.forEach(e=>{let o=ko(e);o&&n.push(o)}),()=>n.forEach(e=>e())}var Ye=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Yn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Kn=`#version 300 es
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
}`,jn=[`#version 300 es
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
}`],$n=`#version 300 es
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
}`,Zn=`#version 300 es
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
}fragColor = color;}`,Jn=`#version 300 es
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
}`,Qn=[`#version 300 es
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
fragColor = color;}`],er=[`#version 300 es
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
}`],tr=`#version 300 es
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
}`;var yt=60,Oo=1.5,Bo=1,nr=150,Et=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function rr(r){let t=r.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=document.createElement("canvas");n.setAttribute("aria-hidden","true"),Object.assign(n.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(n);let e=n.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){n.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(E,F){let z=e.createShader(E);return e.shaderSource(z,F),e.compileShader(z),z}let s=[];function l(E,F=Yn){let z=e.createProgram(),Y=a(e.VERTEX_SHADER,F),Q=a(e.FRAGMENT_SHADER,E);e.attachShader(z,Y),e.attachShader(z,Q),e.bindAttribLocation(z,0,"aVertexPosition"),e.bindAttribLocation(z,1,"aTextureCoord"),e.linkProgram(z);let Z={p:z,v:Y,f:Q,loc:{}};return s.push(Z),Z}function c(E){let{p:F,v:z,f:Y}=E;e.getProgramParameter(F,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(F),e.getShaderInfoLog(z),e.getShaderInfoLog(Y));let Q=e.getProgramParameter(F,e.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let G=e.getActiveUniform(F,Z);E.loc[G.name]=e.getUniformLocation(F,G.name)}e.deleteShader(z),e.deleteShader(Y)}let u={bg:l(Kn,Ye),shapes:jn.map(E=>l(E,$n)),trailSim:l(Jn,Ye),trail:l(Zn),blur:Qn.map(E=>l(E)),bloom:er.map(E=>l(E)),gmap:l(tr,Ye)},f=e.createVertexArray();e.bindVertexArray(f);let b=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let v=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,v),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let m=[];function d(E,F,z=!1){let Y=e.createTexture();e.bindTexture(e.TEXTURE_2D,Y),z&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,E,F,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,E,F,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Y,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let Z={tex:Y,fb:Q,w:E,h:F};return m.push(Z),Z}function S(){m.forEach(E=>{e.deleteTexture(E.tex),e.deleteFramebuffer(E.fb)}),m.length=0}function g(E,F,z,Y){e.useProgram(E.p);let Q=F?F.w:n.width,Z=F?F.h:n.height;e.bindFramebuffer(e.FRAMEBUFFER,F?F.fb:null),e.viewport(0,0,Q,Z);let G=E.loc;G.uMVMatrix&&e.uniformMatrix4fv(G.uMVMatrix,!1,Et),G.uPMatrix&&e.uniformMatrix4fv(G.uPMatrix,!1,Et),G.uTextureMatrix&&e.uniformMatrix4fv(G.uTextureMatrix,!1,Et),G.uResolution&&e.uniform2f(G.uResolution,Q,Z),G.uArtboardResolution&&e.uniform2f(G.uArtboardResolution,1920,1920),G.uAspectRatio&&e.uniform1f(G.uAspectRatio,1),G.uMousePos&&e.uniform2f(G.uMousePos,R.x,R.y),G.uIsMask&&e.uniform1i(G.uIsMask,0),G.uParentTrackMouse&&e.uniform1f(G.uParentTrackMouse,0);let xe=0;Object.keys(z).forEach(le=>{G[le]&&(e.activeTexture(e.TEXTURE0+xe),e.bindTexture(e.TEXTURE_2D,z[le].tex),e.uniform1i(G[le],xe),xe++)}),Object.keys(Y||{}).forEach(le=>{if(!G[le])return;let be=Y[le];Array.isArray(be)?e.uniform2f(G[le],be[0],be[1]):e.uniform1f(G[le],be)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let R={x:.5,y:.5},q={x:.5,y:.5},V=0,w=null,X=0;function h(){S();let E=Math.min(Oo,window.devicePixelRatio||1),F=Math.max(1,Math.round(t.clientWidth*E)),z=Math.max(1,Math.round(t.clientHeight*E));n.width=F,n.height=z;let Y=G=>[Math.max(1,Math.round(F*G)),Math.max(1,Math.round(z*G))];w={a:d(F,z),b:d(F,z),pp:[d(...Y(.5),!0),d(...Y(.5),!0)],trail:d(F,z),blur1:d(...Y(1)),blur2:d(...Y(1)),blur3:d(...Y(1)),blur4:d(...Y(1)),bth:d(...Y(1)),bd1:d(...Y(1)),bd2:d(...Y(1)),bs1:d(...Y(1)),bs2:d(...Y(1)),bloom:d(F,z)},g(u.bg,w.a,{});let Q=w.a,Z=w.b;u.shapes.forEach(G=>{g(G,Z,{uBgTexture:Q});let xe=Q;Q=Z,Z=xe}),w.base=Q,X=0}function H(){if(!w)return;let E=w.pp[X],F=w.pp[1-X];g(u.trailSim,F,{uPingPongTexture:E},{uTime:V,uPreviousMousePos:[q.x,q.y]}),X=1-X,g(u.trail,w.trail,{uTexture:w.base,uPingPongTexture:F}),g(u.blur[0],w.blur1,{uTexture:w.trail}),g(u.blur[1],w.blur2,{uTexture:w.blur1}),g(u.blur[2],w.blur3,{uTexture:w.blur2}),g(u.blur[3],w.blur4,{uTexture:w.blur3});let z=w.blur4;g(u.bloom[0],w.bth,{uTexture:z}),g(u.bloom[1],w.bd1,{uTexture:w.bth}),g(u.bloom[2],w.bd2,{uTexture:w.bd1,uBgTexture:z}),g(u.bloom[3],w.bs1,{uTexture:w.bd2}),g(u.bloom[4],w.bs2,{uTexture:w.bs1,uBgTexture:z}),g(u.bloom[5],w.bloom,{uTexture:w.bs2,uBgTexture:z}),g(u.gmap,null,{uTexture:w.bloom},{uTime:0}),q.x=R.x,q.y=R.y}let L=nr,W=ge((E,F)=>{let z=n.getBoundingClientRect();!z.width||!z.height||(R.x=(E-z.left)/z.width,R.y=1-(F-z.top)/z.height,L=0,U())}),A=null,T=0,P=!1;function p(E){if(!P||L>=nr){A=null;return}if(A=requestAnimationFrame(p),E-T<1e3/yt-1)return;let F=T?Math.min(E-T,100):1e3/yt;T=E,V+=Bo*(F/(1e3/yt)),H(),L++}function U(){C&&P&&!A&&(q.x=R.x,q.y=R.y,T=0,A=requestAnimationFrame(p))}let I=new IntersectionObserver(([E])=>{P=E.isIntersecting,P?U():A&&(cancelAnimationFrame(A),A=null)});I.observe(t);let B=null,_=new ResizeObserver(()=>{clearTimeout(B),B=setTimeout(()=>{C&&(h(),H())},60)});_.observe(t);let C=!1,M=null;function N(){M=null,s.forEach(c),C=!0,h(),H()}function j(){s.every(E=>e.getProgramParameter(E.p,i.COMPLETION_STATUS_KHR))?N():M=requestAnimationFrame(j)}return i?M=requestAnimationFrame(j):N(),function(){M&&cancelAnimationFrame(M),A&&cancelAnimationFrame(A),A=null,clearTimeout(B),I.disconnect(),_.disconnect(),W(),S(),s.forEach(z=>e.deleteProgram(z.p)),e.deleteBuffer(b),e.deleteBuffer(v),e.deleteVertexArray(f);let F=e.getExtension("WEBGL_lose_context");F&&F.loseContext(),n.remove()}}var Vo="#BBC0C8",qo="#FFFFFF";var St='"Suisseintl Book", Arial, sans-serif';var or=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Ho=3,Go=1.325,ze=5,No=.4,ir=20,Wo=2;function ar(r){let t=r.querySelectorAll("[data-text-rings]");if(!t.length)return;let n=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%ze+ze)%ze/ze;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return t.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(Ho).fill(a).join(" ").toUpperCase()),l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let u=c.getContext("2d"),f=[],b=0,v=new Map,m=2;function d(){u.font=`24px ${St}`,f=s.map(T=>u.measureText(T).width),b=(3363-f.reduce((T,P)=>T+P,0))/(s.length-1)}let S=null;function g(){v=new Map,u.font=`24px ${St}`;let A=24,T=24*.35,P=[...new Set(s)].filter(B=>B!==" ").map(B=>({ch:B,w:u.measureText(B).width})),p=Math.ceil((A+T+m*2)*R),U=0;P.forEach(B=>{B.sx=U,B.sw=Math.ceil((B.w+m*2)*R),U+=B.sw+2}),S=document.createElement("canvas"),S.width=Math.max(1,U),S.height=Math.max(1,p);let I=S.getContext("2d");I.font=`${24*R}px ${St}`,I.fillStyle=qo,I.textBaseline="alphabetic",P.forEach(B=>{I.fillText(B.ch,B.sx+m*R,(m+A)*R),v.set(B.ch,{sx:B.sx,sw:B.sw,x:-B.w/2-m,y:-A-m,w:B.sw/R,h:p/R})})}let R=1;function q(){let A=Math.min(Wo,window.devicePixelRatio||1),T=i.clientWidth;c.width=Math.max(1,Math.round(T*A)),c.height=Math.max(1,Math.round(i.clientHeight*A)),R=c.width/1920}let V=0;function w(){u.setTransform(1,0,0,1,0,0),u.fillStyle=Vo,u.fillRect(0,0,c.width,c.height);let A=l?0:e(V%ir/ir)*Math.PI*2;or.forEach((T,P)=>{let p=or.length-1-P,U=l?0:o(V-ze+p*No),I=b+U*Go*24,B=2*Math.PI*T.r,_=T.start*Math.PI/180+A,C=0;for(let M=0;M<s.length;M++){let N=f[M];if(C+N>B)break;let j=v.get(s[M]);if(j){let E=_+(C+N/2)/T.r,F=Math.cos(E),z=Math.sin(E);u.setTransform(-z*R,F*R,-F*R,-z*R,(960+T.r*F)*R,(960+T.r*z)*R),u.drawImage(S,j.sx,0,j.sw,S.height,j.x,j.y,j.w,j.h)}C+=N+I}})}let X=(A,T)=>{V+=T/1e3,w()},h=!1,H=()=>{!h&&!l&&(h=!0,gsap.ticker.add(X))},L=()=>{h&&(h=!1,gsap.ticker.remove(X))},D=new ResizeObserver(()=>{q(),g(),w()});D.observe(i),q(),d(),g(),w(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{d(),g(),w()});let W=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:A=>A.isActive?H():L()});W.isActive&&H(),n.push(()=>{L(),W.kill(),D.disconnect(),c.remove()})}),()=>n.forEach(i=>i())}var Se={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},sr=r=>{let t=Math.sin(r*127.1+311.7)*43758.5453;return t-Math.floor(t)},Xo=r=>{let t=Math.floor(r),n=r-t,e=n*n*(3-2*n);return sr(t)*(1-e)+sr(t+1)*e};function cr(r){let t=r.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let n=t.getAttribute("data-text");if(!n||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],i=Array.from(n),a=[0];i.forEach((A,T)=>{A.trim()&&a.push(T+1)});let s=a.length-1,l=A=>i.slice(0,a[A]).join(""),c=0,u=18,f=0,b=0,v=0,m=-1e5,d=-1e5,S=!1,g=!1;function R(){t.textContent="";let A=getComputedStyle(t);c=parseFloat(A.paddingTop),u=parseFloat(A.lineHeight),f=t.offsetHeight;let T=Math.max(1,Math.floor((f-c-parseFloat(A.paddingBottom))/u)),P=document.createDocumentFragment(),p=[];for(let U=0;U<T;U++){let I=document.createElement("div");I.className="type-field__row",P.appendChild(I),p.push({el:I,cur:o[U]?o[U].cur:0,drawn:0})}t.appendChild(P),t.setAttribute("aria-hidden","true"),o=p}function q(A){let T=Math.max(0,Math.min(s,Math.round(A.cur)));T!==A.drawn&&(A.el.textContent=l(T),A.drawn=T)}function V(A,T){if(!o.length)return;let P=Math.min(T,50)/16.667,p=M=>1-Math.pow(1-M,P),U=J.scroll,I=Math.min(Math.max(b-U,0),v-U-f);d+=(m-I-c-d)*p(Se.followEase);let B=Math.floor(d/u),_=U*.004,C=S&&m>=b-U&&m<=v-U;for(let M=0;M<o.length;M++){let N=o[M],j=Math.abs(M-B),E=0;if(C){if(j===0)E=s;else if(j<=Se.radius){let F=1-j/(Se.radius+1);E=1+Math.min(Se.maxSide,F*(1-Se.ragged/2+Se.ragged*Xo(M*1.3+_)))*(s-1)}}N.cur+=(E-N.cur)*p(Se.ease),q(N)}}function w(){g||(gsap.ticker.add(V),g=!0)}function X(){g&&(gsap.ticker.remove(V),g=!1)}let h=ge((A,T)=>{d<-1e4&&(d=T),m=T,S=!0}),H=()=>{S=!1};document.documentElement.addEventListener("mouseleave",H),R();let L=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(A){b=A.start+window.innerHeight,v=A.end},onToggle(A){A.isActive?w():X()}});L.isActive&&w();let D,W=()=>{clearTimeout(D),D=setTimeout(()=>{Math.floor((t.offsetHeight-c-parseFloat(getComputedStyle(t).paddingBottom))/u)!==o.length&&(R(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",W),function(){X(),clearTimeout(D),h(),document.documentElement.removeEventListener("mouseleave",H),window.removeEventListener("resize",W),L.kill(),t.textContent="",t.removeAttribute("aria-hidden")}}var lr={duration:.5,ease:"power3"};function ur(r){let t=r.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",lr),a=gsap.quickTo(o,"y",lr),s=0,l=0,c=!1,u=new ResizeObserver(()=>{s=o.offsetWidth,l=o.offsetHeight});u.observe(o),s=o.offsetWidth,l=o.offsetHeight;let b=ge((m,d)=>{let S=e.getBoundingClientRect();if(!(m>=S.left&&m<=S.right&&d>=S.top&&d<=S.bottom)){c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let R=gsap.utils.clamp(0,Math.max(0,S.width-s),m-S.left-s/2),q=gsap.utils.clamp(0,Math.max(0,S.height-l),d-S.top-l/2);if(!c){c=!0,i(R,R),a(q,q),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(R),a(q)}),v=()=>{c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",v),n.push(()=>{b(),document.documentElement.removeEventListener("mouseleave",v),u.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!n.length)return()=>n.forEach(e=>e())}var Yo=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Ko=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],jo="#FFFFFF";var dr="power3.out";function vr(r){let t=r.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let n=[];return t.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let f=e.querySelectorAll(":scope > div > div");o=(f.length?[...f]:[e]).map(v=>SplitText.create(v,{type:"chars",aria:"none"})),i=o.flatMap(v=>v.chars),a=f.length?[...e.children].map(v=>({el:v,overflow:v.style.overflow})):[],i.forEach(v=>{v.dataset.orig=v.textContent})}function l(f){f.textContent=f.dataset.orig,f.style.border=""}let c=()=>{s(),a.forEach(b=>{b.el.style.overflow="visible"});let f=(i.length-1)/2;i.forEach((b,v)=>{gsap.to(b,{color:jo,ease:dr,duration:.3,delay:Math.abs(v-f)*.03,overwrite:"auto",onStart:()=>{let m=gsap.utils.random(["0","1"]),d=gsap.utils.random(["0","1","2"]);m==1&&(b.textContent=gsap.utils.random(Ko)),d==1&&(b.style.border=`1px solid ${gsap.utils.random(Yo)}`)}})})},u=()=>{if(!i.length)return;let f=getComputedStyle(e).color,b=(i.length-1)/2;a.forEach(v=>{v.el.style.overflow=v.overflow}),i.forEach((v,m)=>{gsap.to(v,{color:f,ease:dr,duration:.3,delay:Math.abs(m-b)*.03,overwrite:"auto",onStart:()=>l(v)})})};e.addEventListener("mouseenter",c),e.addEventListener("mouseleave",u),n.push(()=>{e.removeEventListener("mouseenter",c),e.removeEventListener("mouseleave",u),gsap.killTweensOf(i),o.forEach(f=>f.revert()),o=[],i=[],a=[]})}),()=>n.forEach(e=>e())}var $o=1,Zo=1,Jo=2,Qo=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],fr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],mr=new WeakMap;function pr(r){let t=Array.from(r.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let n=t.map(function(e){let o=fr.map(function([a,s]){return{x:s[0]*170,y:a*170,o:!1}}).concat(Qo.map(function([a,s]){return{x:a*170,y:s*170,o:!0}})),i=Ne(e,o);return mr.set(e,i),i});return function(){n.forEach(function(e){e.destroy()})}}function gr(r){let t=Array.from(r.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let n=gsap.matchMedia();return n.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(ei)}),function(){n.revert()}}function ei(r){let t=r.parentElement,n=mr.get(r);if(!n)return;let e=Array.from(r.querySelectorAll("[data-info-logo-layer]")),o=n.mark;function i(){return r.offsetWidth/1360}function a(){return Ge(t)}function s(){let v=r.getBoundingClientRect(),m=t.getBoundingClientRect();return Math.ceil(a()+(v.bottom-m.top))}let l=gsap.timeline({paused:!0,onUpdate:o});He.forEach(function(v,m){fr.forEach(function([,d],S){if(d[m]===d[m+1])return;let[g,R]=v[d[m+1]];l.fromTo(n.blocks[S],{x:d[m]*170},{x:d[m+1]*170,duration:R,ease:Re,immediateRender:!1},g)})});let c=gsap.timeline({paused:!0}),u=l.duration();e.forEach(function(v,m){c.set(v,{visibility:"visible"},u+($o+Zo*m)*170)}),c.to({},{duration:e.length?Jo*170:0},Math.max(c.duration(),u));let f=function(){return Math.max(c.duration(),u)},b=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+f()*i())},pin:!0,onRefresh:function(){n.measure(),n.liftPx=s()}});gsap.fromTo(n.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return b.start},end:function(){return b.start+s()},scrub:!0}}),ScrollTrigger.create({animation:l,trigger:t,start:function(){return b.start+s()},end:function(){return b.start+s()+u*i()},scrub:.8}),e.length&&ScrollTrigger.create({animation:c,trigger:t,start:function(){return b.start+s()},end:function(){return b.start+s()+c.duration()*i()},scrub:!0})}function wt(r,t){let n=null;K(En(r)),K(qn(r)),K(vr(r)),K(On(r)),K(Ln(r)),K(pr(r)),K(Sn(r));let e=document.querySelector("[data-load-wrap]");return e&&(n=t&&!sessionStorage.getItem("visited")?wn(r):null,n?K(function(){n.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),K(Cn(r)),K(Mn(r)),K(Oe(r)),Ie(r),K(Fn(r)),n}function Ke(r){if(K(Bn(r)),K(gr(r)),K(_n(r)),r.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>zn(r)),K(()=>t.revert())}K(Ae(r.querySelector("[data-type-field]"),()=>cr(r))),K(ur(r)),K(Ae(r.querySelector("[data-pulse-dots]"),()=>Xn(r))),K(rr(r)),K(ar(r)),ScrollTrigger.sort()}var ti={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function je(r,t=.5){var n=[];return r.querySelectorAll("[data-split]").forEach(function(e){var o=e.dataset.splitReveal||"lines",i=o==="lines"?"lines":o==="words"?"lines, words":"lines, words, chars";n.push(SplitText.create(e,{type:i,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:o==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(e,{autoAlpha:1});var s=ti[o],l={yPercent:110,duration:s.duration,stagger:s.stagger,ease:"expo.out"};return e._splitInVP===void 0&&(e._splitInVP=ScrollTrigger.isInViewport(e)),e._splitInVP?l.delay=t:l.scrollTrigger={trigger:e,start:"clamp(top 75%)",once:!0},gsap.from(a[o],l)}}))}),function(){n.forEach(function(e){e.revert()})}}var Tr=Gr(hr());var xr=window.matchMedia("(prefers-reduced-motion: reduce)"),Ct=.9;function br(r){let t=document.querySelector("[data-transition-wrap]"),n=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{r.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(xr.matches||!n)return e.set(r,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(n,{autoAlpha:0},{autoAlpha:ke,duration:Ct,ease:ve},0);let o=gsap.getProperty(r,"y");return e.fromTo(r,{y:o},{y:o-window.innerHeight*.25,duration:Ct,ease:ve},0),e.set(n,{autoAlpha:0}),e}function Mt(r,t,n="100vh"){let e=gsap.timeline();return xr.matches?e.set(r,{autoAlpha:1}):(e.set(r,{zIndex:3},0),e.fromTo(r,{y:n},{y:"0vh",duration:Ct,ease:ve},0)),e.add("pageReady"),e.call(function(){gsap.set(r,{clearProps:"zIndex"}),t(r)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function Ft(r,t,n){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(r,{position:"relative"});let i=Mt(r,t,n);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var we=null,zt=!1;function Lt(r){gsap.set(r,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function ni(r){let t=r.querySelector("h1")||r;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Pr={sync:!0,beforeLeave(r){zt=ut({keepCurtain:!0}),J.stop(),we||(we=lt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(r.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(r){we||(we=lt()),gsap.set(r.next.container,{position:"fixed",top:0,left:0,right:0}),on(),wt(r.next.container,!1)},leave(r){return br(r.current.container,r.next.container)},enter(r){return zt&&(tn(),zt=!1),Mt(r.next.container,Lt)},afterLeave(){we&&(we(),we=null)},afterEnter(r){gsap.ticker.lagSmoothing(50,17),an(r),Ke(r.next.container),J.start(),ScrollTrigger.refresh(),ni(r.next.container);let t=r.next.container;requestAnimationFrame(function(){requestAnimationFrame(function(){t.isConnected&&(K(je(t,0)),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0)}))})})}};document.addEventListener("DOMContentLoaded",function(){barba.use(Tr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:r}){if(!r||!r.href)return!1;let t=new URL(r.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Pr,once(r){let t=document.querySelector("[data-menu-status]");nn(),rn(),t&&(Ie(t),Oe(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let n=r.next.container,e=wt(n,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");K(je(n)),Ft(n,function(i){Lt(i),Ke(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),K(je(n)),Ft(n,function(o){Lt(o),Ke(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})}))}},{name:"self",...Pr}]}),window.addEventListener("pageshow",function(r){r.persisted&&ScrollTrigger.refresh()})});})();

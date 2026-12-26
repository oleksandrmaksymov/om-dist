(()=>{var Ur=Object.create;var Qt=Object.defineProperty;var Dr=Object.getOwnPropertyDescriptor;var Ir=Object.getOwnPropertyNames;var Or=Object.getPrototypeOf,_r=Object.prototype.hasOwnProperty;var Vr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var qr=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Ir(t))!_r.call(n,o)&&o!==r&&Qt(n,o,{get:()=>t[o],enumerable:!(e=Dr(t,o))||e.enumerable});return n};var Br=(n,t,r)=>(r=n!=null?Ur(Or(n)):{},qr(t||!n||!n.__esModule?Qt(r,"default",{value:n,enumerable:!0}):r,n));var mr=Vr((At,Ct)=>{(function(n,t){typeof At=="object"&&typeof Ct!="undefined"?Ct.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(At,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var i=o===void 0?{}:o,a=i.root,s=a===void 0?document.body:a,u=i.timeout,c=u===void 0?2e3:u,l=i.limit,d=l===void 0?0:l;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=c,this.limit=d},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(i){if(i.isIntersecting){var a=i.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(a));e.toPrefetch.has(s)&&(e.observer.unobserve(a),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(u){e.logger.error(u)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(i){var a=i,s=e.barba.dom.getHref(a);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(a,{},s)||(e.observer.observe(i),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var J=new Lenis({lerp:.08,wheelMultiplier:1});J.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{J.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var st=[],ct=!1;function lt(){return ct}function Y(n){typeof n=="function"&&st.push(n)}function ut(){let n=st,t=ScrollTrigger.getAll();return st=[],ct=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,ct=!1}}var Hr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Hr);var ve="parallax",Oe=.8;var Gr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",en="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",ye=null,dt=function(){return!1};function tn(){ye&&gsap.timeline().to(ye,{clipPath:en,duration:.9,ease:ve,overwrite:!0},0).fromTo(ye,{filter:"brightness(1)"},{filter:"brightness("+(1-Oe)+")",duration:.9,ease:ve},0).set(ye,{clearProps:"filter"})}function nn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;ye=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(J.stop(),document.body.style.overflow="hidden"):(J.start(),document.body.style.overflow="")}function e(o){ye&&gsap.to(ye,{clipPath:o?Gr:en,duration:.9,ease:ve,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),dt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function rn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function on(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function an(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function _e(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let i=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!i)return;let a=()=>{window.location.href="mailto:"+i};if(!navigator.clipboard||!navigator.clipboard.writeText){a();return}navigator.clipboard.writeText(i).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},a)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Ve(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,i=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=i+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function Ce(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,i=new IntersectionObserver(a=>{e||!a.some(s=>s.isIntersecting)||(e=!0,i.disconnect(),o=t())},{rootMargin:r});return i.observe(n),()=>{i.disconnect(),typeof o=="function"&&o()}}var vt={};function sn(n){return vt[n]||(vt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),vt[n]}var Se={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{Se.x=n.clientX,Se.y=n.clientY,Se.known=!0},{passive:!0});function cn(){return Se}function he(n){let t=e=>n(e.clientX,e.clientY),r=()=>{Se.known&&n(Se.x,Se.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var Ee=new Map,ln=new WeakMap,ft=new Map;function un(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var i=0;i<t.shapes.length;i++){var a=t.shapes[i];a.t==="path"?n.fill(new Path2D(a.d)):a.t==="rect"?n.fillRect(a.x,a.y,a.w,a.h):(n.beginPath(),n.arc(a.cx,a.cy,a.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,u=new Uint32Array(e*e),c=0,l=0;l<e*e;l++)s[l*4+3]>30&&(u[c++]=l);if(!c)return new Float32Array(0);for(var d=new Float32Array(r*4),h=0;h<r;h++){var p=u[Math.floor(Math.random()*c)],f=p%e,v=(p-f)/e,E=s[p*4+3]/255,m=h*4;d[m]=(f-e/2)*1.2+(Math.random()-.5)*1.65,d[m+1]=-(v-e/2)*1.2+(Math.random()-.5)*1.65,d[m+2]=(Math.random()-.5)*37*E,d[m+3]=E}return d}function dn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),i=0;i<r;i++){var a=i*4;e[a]=n[a],e[a+1]=n[a+1]+40,e[a+2]=n[a+2],o[a]=n[a],o[a+1]=n[a+1],o[a+2]=n[a+2],o[a+3]=i*.01%t}return{init:e,tgt:o}}function pt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),i=new Float32Array(e*4),a=new Float32Array(t*2),s=0;s<e;s++){var u=s*1.37,c=s*4;o[c]=u%r,o[c+1]=u*.7%r,o[c+2]=u*2.3%r,o[c+3]=u*1.5%r,i[c]=u*1.1%r,i[c+1]=(s*2654435761&65535)/65535,i[c+2]=(s*48271&65535)/65535,i[c+3]=(s*16807&65535)/65535,s<t&&(a[s*2]=(s%n+.5)/n,a[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:i,ref:a}}var Wr="var R="+un+",P="+dn+",S="+pt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',xe=null,Me=new Map,Nr=1;function vn(n){if(xe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");xe=new Worker(URL.createObjectURL(new Blob([Wr],{type:"text/javascript"}))),xe.onmessage=function(t){var r=Me.get(t.data.id);r&&(Me.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},xe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),xe=!1,Me.forEach(function(r){r.reject(new Error("worker error"))}),Me.clear()}}catch(t){xe=!1}return xe?new Promise(function(t,r){var e=Nr++;Me.set(e,{resolve:t,reject:r}),n.id=e,xe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Xr(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),i=r.getAttribute("viewBox");if(i){var a=i.split(/[\s,]+/);e=+a[2],o=+a[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(u){var c=function(d){return+u.getAttribute(d)||0};if(u.tagName==="path"){var l=u.getAttribute("d");l&&s.push({t:"path",d:l})}else u.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):u.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:e,h:o,shapes:s}}function Yr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,un(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function mt(n,t){var r=t+"|"+n,e=Ee.get(r);if(e)return e;var o=null;try{o=Xr(n)}catch(a){console.error(a)}if(!o)return Promise.resolve(new Float32Array(0));var i=vn({geo:o,count:t}).then(function(a){return a.pts.length&&ln.set(a.pts,{init:a.init,tgt:a.tgt}),a.pts},function(){return Yr(o,t)}).then(function(a){return!a.length&&Ee.get(r)===i&&Ee.delete(r),a});return Ee.size>=4&&Ee.delete(Ee.keys().next().value),Ee.set(r,i),i}function fn(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=ft.get(r);return e||(e={data:null},e.promise=vn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return pt(t,n)}).then(function(o){return e.data=o,o}),ft.set(r,e)),e.promise}function $r(n,t){var r=ft.get(n+"|"+t);return r&&r.data?r.data:pt(n,t)}function jr(n){return ln.get(n)||dn(n)}var pn=[];function mn(){for(var n=pn,t=null;n.length&&!t;){var r=n.pop();r.renderer.getContext().isContextLost()?xn(r):t=r}return t||(t={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null}),t}function gn(n,t,r){var e=n.renderer;e.setDrawingBufferSize(t,r,2),e.setClearColor(0,1),e.toneMapping=THREE.ACESFilmicToneMapping,e.toneMappingExposure=1.4,e.domElement.style.width="100%",e.domElement.style.height="100%"}function hn(n){var t=n.renderer;t.domElement.parentNode&&t.domElement.parentNode.removeChild(t.domElement),t.renderLists.dispose();var r=pn;if(r.length>=1){xn(n);return}t.setSize(1,1,!1),r.push(n)}function xn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Kr=.03,Zr=.95,Jr=.005,Qr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",eo=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),to=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),no=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),ro=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),oo=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function qe(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function bn(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,i=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},a=[i(),i()],s=[i(),i()],u=0,c=$r(e,t),l=c.p1,d=c.p2,h=c.ref,p=qe(l,e),f=qe(d,e),v=new Float32Array(o*4),E=qe(v,e),m=new Float32Array(o*4),M=qe(m,e),q=new THREE.Scene,B=new THREE.Camera,A=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);A.frustumCulled=!1,q.add(A);var N=function(P,S){return new THREE.ShaderMaterial({vertexShader:Qr,fragmentShader:P,uniforms:S,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},x=N(eo,{tPos:{value:null},tVel:{value:null},tTgt:{value:E},tP1:{value:p},tP2:{value:f},time:{value:0},gravity:{value:Kr},wind:{value:Jr},friction:{value:Zr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),W=N(to,{tPos:{value:null},tVel:{value:null}}),F=N(no,{tSrc:{value:null}}),U=new THREE.ShaderMaterial({vertexShader:ro,fragmentShader:oo,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:E},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function $(P,S){A.material=P,r.setRenderTarget(S),r.render(q,B)}function w(){U.uniforms.tPos.value=a[u].texture,U.uniforms.tVel.value=s[u].texture}var T={material:U,refAttribute:function(){return new THREE.BufferAttribute(h,2)},setPoints:function(P,S){var I=jr(P);m.fill(0),v.fill(0),m.set(I.init.subarray(0,S*4)),v.set(I.tgt.subarray(0,S*4)),M.needsUpdate=!0,E.needsUpdate=!0;var _=r.getRenderTarget();u=0,F.uniforms.tSrc.value=M,$(F,a[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(_),w()},step:function(P,S){var I=r.getRenderTarget(),_=x.uniforms;_.time.value=P,S?(_.mouseOn.value=1,_.radius.value=S.radius,_.mousePos.value.copy(S.pos),_.mouseVel.value.set(S.vel.x,S.vel.y),_.mouseVelLen.value=S.vel.length()):_.mouseOn.value=0;var V=1-u;_.tPos.value=a[u].texture,_.tVel.value=s[u].texture,$(x,s[V]),W.uniforms.tPos.value=a[u].texture,W.uniforms.tVel.value=s[V].texture,$(W,a[V]),u=V,r.setRenderTarget(I),U.uniforms.uTime.value=P,w()},upload:function(){[p,f,E,M].forEach(function(P){r.initTexture(P)})},compile:function(P){var S=A.material;A.material=[F,x,W][P],r.compile(q,B),A.material=S},dispose:function(){a.concat(s).forEach(function(P){P.dispose()}),[p,f,E,M].forEach(function(P){P.dispose()}),[x,W,F,U].forEach(function(P){P.dispose()}),A.geometry.dispose()}};return n.sim=T,T}var gt=8e4,fe=gt,io=.03,ao=.95,Pn=.005,so=Math.PI*2/6,Be=120,yn='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',co=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,lo=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;function se(){return new Promise(function(n){requestAnimationFrame(function(){setTimeout(n,0)})})}function Tn(n,t){var r=t.isTouch,e=r&&t.control!=="flip"?"spin":t.control,o=e!=="spin",i=new THREE.Scene,a=new THREE.PerspectiveCamera(50,t.aspect,1,5e3);a.position.set(0,0,700);var s=null,u=null,c=null;i.add(new THREE.AmbientLight(2760464,1));var l=new THREE.PointLight(16107370,3,1400);l.position.set(300,350,400),i.add(l);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),i.add(d);var h=new THREE.PointLight(5913114,1.2,900);h.position.set(0,200,-300),i.add(h);var p=new THREE.PointLight(16750916,1.3,600);p.position.set(0,-250,200),i.add(p);var f=0,v=0,E=0,m=0,M=!1,q=0,B=0,A=new THREE.Vector2(9999,9999),N=new THREE.Raycaster,x=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3(9999,9999,0),F=new THREE.Vector3,U=!1,$=0,w=0,T=null,P,S,I,_,V,D,O=0,C=!1,G=0,j=null,y=e==="flip"?"spin":e,R=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function z(){return U&&(e!=="flip"||y==="interactive")}function X(){var g=new THREE.BufferGeometry;P=new Float32Array(fe*3),S=new Float32Array(fe*3),I=new Float32Array(fe*3),_=new Float32Array(fe*3),V=new Float32Array(fe),D=new Float32Array(fe),g.setAttribute("position",new THREE.BufferAttribute(P,3)),g.setAttribute("color",new THREE.BufferAttribute(_,3)),g.setAttribute("size",new THREE.BufferAttribute(V,1)),g.setAttribute("alpha",new THREE.BufferAttribute(D,1)),g.setAttribute("velocity",new THREE.BufferAttribute(S,3)),c=bn(s,fe),c&&g.setAttribute("ref",c.refAttribute());var k=c?c.material:s.mat||(s.mat=new THREE.ShaderMaterial({vertexShader:co,fragmentShader:lo,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));T=new THREE.Points(g,k),c&&(T.frustumCulled=!1),i.add(T)}function Q(g){O=g.length/4;for(var k=0;k<O;k++){var L=k*3,b=k*4,K=g[b],ee=g[b+1],ue=g[b+2],de=g[b+3];P[L]=K,P[L+1]=ee+40,P[L+2]=ue,S[L]=S[L+1]=S[L+2]=0,I[L]=K,I[L+1]=ee,I[L+2]=ue;var ie=R[Math.floor(Math.random()*R.length)],ae=.7+Math.random()*.4;_[L]=ie.r*ae,_[L+1]=ie.g*ae,_[L+2]=ie.b*ae,V[k]=1.8+Math.random()*3.8,D[k]=.3+(de||.7)*.75}c&&c.setPoints(g,O),T.geometry.setDrawRange(0,O),["position","color","size","alpha"].forEach(function(ge){T.geometry.attributes[ge].needsUpdate=!0}),C=!0}function Z(g){return mt(g,Math.min(fe,gt)).then(function(k){k.length&&T&&Q(k)})}function H(g){if(!(!C||!O)){G+=g;var k=z();if(c){c.step(G,k?{pos:x,vel:F,radius:Be}:null);return}for(var L=0;L<O;L++){var b=L*3,K=L*1.37;if(S[b]+=Math.sin(G*.4+K)*.008+Math.sin(G*1.1+K*2.3)*.003,S[b+1]+=Math.cos(G*.35+K*.7)*.008+Math.sin(G*.9+K*1.5)*.004,S[b+2]+=Math.sin(G*.25+K*1.1)*.004,S[b+1]-=io*.06,S[b]+=Math.sin(G*.25+P[b+1]*.008)*Pn*.6,S[b+2]+=Math.cos(G*.3+P[b]*.008)*Pn*.3,k){var ee=P[b]-x.x,ue=P[b+1]-x.y,de=P[b+2]-x.z,ie=ee*ee+ue*ue+de*de,ae=Be*Be;if(ie<ae&&ie>.25){var ge=Math.sqrt(ie),Tr=ge/Be,De=(L*2654435761&65535)/65535,Sr=.6+De*.8,Ie=Math.pow(1-Tr,1.5+De),Er=1+Math.min(F.length()*.12,1),et=Ie*Sr*1.2*Er,tt=1/ge;S[b]+=ee*tt*et,S[b+1]+=ue*tt*et,S[b+2]+=de*tt*et*.2;var Zt=.02+De*.06;S[b]+=F.x*Ie*Zt,S[b+1]+=F.y*Ie*Zt;var Jt=Ie*.15;S[b]+=(De-.5)*Jt,S[b+1]+=((L*48271&65535)/65535-.5)*Jt}}var wr=I[b],Ar=I[b+1]+40,Cr=I[b+2],nt=wr-P[b],rt=Ar-P[b+1],ot=Cr-P[b+2],Rr=Math.sqrt(nt*nt+rt*rt+ot*ot),Mr=(L*48271&65535)/65535,zr=.003+Mr*.003,Fr=1+Math.min(Rr*.002,.5),it=zr*Fr;S[b]+=nt*it,S[b+1]+=rt*it,S[b+2]+=ot*it;var Lr=(L*16807&65535)/65535,at=ao*(.92+Lr*.06);S[b]*=at,S[b+1]*=at,S[b+2]*=at,P[b]+=S[b],P[b+1]+=S[b+1],P[b+2]+=S[b+2];var kr=Math.sqrt(Math.pow(P[b]-I[b],2)+Math.pow(P[b+1]-I[b+1],2)+Math.pow(P[b+2]-I[b+2],2));D[L]=.15+.55*(1-Math.min(kr*.005,1))+Math.sin(G*1.5+L*.01)*.05}T.geometry.attributes.position.needsUpdate=!0,T.geometry.attributes.alpha.needsUpdate=!0,T.geometry.attributes.velocity.needsUpdate=!0}}var be=new THREE.Matrix4,le=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Pe=new THREE.Vector3;function kt(g,k){if(u){var L=u.domElement.getBoundingClientRect();if(!(L.width===0||L.height===0)&&(A.set((g-L.left)/L.width*2-1,-((k-L.top)/L.height)*2+1),N.setFromCamera(A,a),N.ray.intersectPlane(le,Pe))){W.copy(x),T&&x.copy(Pe).applyMatrix4(be.copy(T.matrixWorld).invert()),F.subVectors(x,W);var b=F.length();b>15&&F.multiplyScalar(15/b)}}}var Ut=t.hitEl?t.hitEl():n;function ke(g,k){var L=Ut.getBoundingClientRect();return g>=L.left&&g<=L.right&&k>=L.top&&k<=L.bottom}function Dt(){return!r&&(e==="interactive"||e==="flip"&&y==="interactive")}var Ue=n.querySelector("#logo-coords"),It=n.querySelector("#logo-drag-label"),Ot=!1;t.overlay==="hide"&&n.querySelectorAll("#logo-coords, #logo-drag-label").forEach(function(g){g.parentElement.style.display="none"});function _t(g){Ot=g;var k=g?"translateY(0)":"translateY(100%)";It&&(It.style.transform=k),Ue&&(Ue.style.transform=k)}function Vt(g){if($=g.clientX,w=g.clientY,!Dt()){U=!1,x.set(9999,9999,0);return}if(ke(g.clientX,g.clientY)){U=!0,kt(g.clientX,g.clientY);var k=Ut.getBoundingClientRect(),L=Math.round(g.clientX-k.left),b=Math.round(g.clientY-k.top);Ue&&(Ue.textContent="X: "+L+"PX    Y: "+b+"PX")}else U=!1,x.set(9999,9999,0);M&&(f+=(g.clientX-q)*.005,E+=(g.clientY-B)*.005,E=Math.max(-Math.PI/2,Math.min(Math.PI/2,E)),q=g.clientX,B=g.clientY)}function qt(g){Dt()&&ke(g.clientX,g.clientY)&&(M=!0,q=g.clientX,B=g.clientY)}function Bt(){M=!1,f=0,E=0,v=v%(Math.PI*2),v>Math.PI&&(v-=Math.PI*2),v<-Math.PI&&(v+=Math.PI*2)}var Ht=o&&!r;Ht&&(window.addEventListener("mousemove",Vt),window.addEventListener("mousedown",qt),window.addEventListener("mouseup",Bt));var Ze=!1,Je=null,Gt=0;function Wt(){if(Ze=!0,clearTimeout(Je),Je=setTimeout(function(){Ze=!1},150),!(!o||e==="interactive"&&r)){var g=cn();g.known&&($=g.x,w=g.y),ke($,w)?(U=!0,kt($,w)):(U=!1,x.set(9999,9999,0))}}window.addEventListener("scroll",Wt,{passive:!0});function Pr(){for(var g=4e3,k=new THREE.BufferGeometry,L=new Float32Array(g*3),b=new Float32Array(g*3),K=0;K<g;K++){L[K*3]=(Math.random()-.5)*2200,L[K*3+1]=(Math.random()-.5)*1800,L[K*3+2]=-200-Math.random()*1800;var ee=R[Math.floor(Math.random()*R.length)],ue=.2+Math.random()*.3;b[K*3]=ee.r*ue,b[K*3+1]=ee.g*ue,b[K*3+2]=ee.b*ue}if(k.setAttribute("position",new THREE.BufferAttribute(L,3)),k.setAttribute("color",new THREE.BufferAttribute(b,3)),!s.dustMat){var de=document.createElement("canvas");de.width=de.height=32;var ie=de.getContext("2d"),ae=ie.createRadialGradient(16,16,0,16,16,16);ae.addColorStop(0,"rgba(255,255,255,1)"),ae.addColorStop(.3,"rgba(255,255,255,0.6)"),ae.addColorStop(.7,"rgba(255,255,255,0.15)"),ae.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=ae,ie.fillRect(0,0,32,32),s.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(de),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})}var ge=new THREE.Points(k,s.dustMat);return ge.userData={positions:L,count:g},i.add(ge),ge}var me=null,Qe=null;function yr(){if(e==="flip"){if(r){y="spin";return}if(Qe===null){var g=document.querySelector(".scaling-element-video");Qe=g&&getComputedStyle(g).display!=="none"}if(!Qe){y="spin";return}var k=window._flipProgress||0;k>.85?y="interactive":k>.7?y="transition":y="spin"}}var Nt=y,Xt=t.startVisible,Yt=!1,$t=new IntersectionObserver(function(g){Xt=g[0].isIntersecting,t.overlay==="reveal"&&g[0].isIntersecting&&!Yt&&!r&&(Yt=!0,_t(!0))},{threshold:t.visibleThreshold});$t.observe(n);var jt=new THREE.Clock;function Kt(){if(j=requestAnimationFrame(Kt),!!Xt){Gt++;var g=Math.min(jt.getDelta(),.05),k=jt.elapsedTime;if(e==="flip"){yr(),Nt==="interactive"&&y!=="interactive"&&(U=!1,x.set(9999,9999,0),M=!1);var L=y==="transition"||y==="interactive";L!==Ot&&_t(L),Nt=y,U&&!ke($,w)&&(U=!1,x.set(9999,9999,0))}if(y==="spin")v+=so*g,m+=(0-m)*.05;else if(y==="transition")v=v%(Math.PI*2),v>Math.PI&&(v-=Math.PI*2),v<-Math.PI&&(v+=Math.PI*2),v+=(0-v)*.025,m+=(0-m)*.025;else{var b=f-v;b=b%(Math.PI*2),b>Math.PI&&(b-=Math.PI*2),b<-Math.PI&&(b+=Math.PI*2),v+=b*.12,m+=(E-m)*.12}if(T&&(T.rotation.x=m,T.rotation.y=v,T.scale.setScalar(t.scale),T.position.y=t.posY),me){for(var K=me.userData.positions,ee=0;ee<me.userData.count;ee++)K[ee*3+1]+=Math.sin(k*.2+ee)*.05,K[ee*3]+=Math.cos(k*.15+ee*.5)*.03;me.geometry.attributes.position.needsUpdate=!0,me.rotation.y+=1e-4,me.position.x=-v*35*.35,me.position.y=m*28*.35}l.position.x=300+Math.sin(k*.3)*100,l.position.y=350+Math.cos(k*.2)*80,d.intensity=2+Math.sin(k*.5)*.4,p.intensity=.8+Math.sin(k*.4+1)*.3,!(t.touchFrameSkip&&r&&Ze&&Gt%4!==0)&&(H(g),u.render(i,a))}}var re=!1;return(async function(){if(await se(),!re&&(s=mn(),u=s.renderer,await se(),!re&&(gn(s,t.width,t.height),n.appendChild(u.domElement),await se(),!re&&(await Promise.all([fn(fe),mt(yn,Math.min(fe,gt))]),await se(),!re&&(X(),await se(),!re&&(c&&c.upload(),await se(),!re)))))){for(var k=0;k<3;k++)if(c&&c.compile(k),await se(),re)return;await Z(yn),await se(),!re&&(u.compile(i,a),await se(),!re&&(me=r&&!t.dustOnTouch?null:Pr(),await se(),!re&&(me&&u.compile(i,a),await se(),!re&&Kt())))}})(),function(){re=!0,cancelAnimationFrame(j),Ht&&(window.removeEventListener("mousemove",Vt),window.removeEventListener("mousedown",qt),window.removeEventListener("mouseup",Bt)),window.removeEventListener("scroll",Wt),clearTimeout(Je),$t.disconnect(),i.traverse(function(g){g.geometry&&g.geometry.dispose()}),s&&hn(s),T=null}}var uo="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js",vo={home:{control:"flip",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!0,overlay:"mode",visibleThreshold:0,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return"ontouchstart"in window||navigator.maxTouchPoints>0}},case:{control:"interactive",aspect:16/9,width:1920,height:1080,scale:1,posY:-15,dustOnTouch:!1,overlay:"reveal",visibleThreshold:.1,startVisible:!0,touchFrameSkip:!0,isTouch:function(){return!window.matchMedia("(hover: hover) and (pointer: fine)").matches}},card:{control:"spin",aspect:1,width:1080,height:1080,scale:.85,posY:5,dustOnTouch:!0,overlay:"hide",visibleThreshold:0,startVisible:!1,touchFrameSkip:!1,isTouch:function(){return!1}}};function ht(n,t){let r=!1,e=null;return sn(uo).then(function(){return new Promise(function(o){requestAnimationFrame(function(){setTimeout(o,0)})})}).then(function(){if(r)return;let o=vo[t];e=Tn(n,Object.assign({},o,{isTouch:o.isTouch(),hitEl:t==="home"?function(){return n.closest('[data-flip-element="target"]')||n}:null}))}),function(){r=!0,e&&e()}}function Sn(n){let t=n.querySelector("#logo-canvas-container");return t?t.closest('[data-flip-element="target"]')?ht(t,"home"):Ce(t,function(){return ht(t,"case")}):void 0}function En(n){let t=n.querySelector("#axion-card");if(t)return Ce(t,function(){return ht(t,"card")})}function wn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;J.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),i=Array.from(t.querySelectorAll("[data-load-text]")),a=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:ve},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(a.length&&s.set(a,{autoAlpha:1},0),i.length>=2){let u=new SplitText(i[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(i[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([u.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(i,{autoAlpha:1}),s.to(u.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(u.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var ne={duration:.8,ease:"expo.out"},xt=.08,fo={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},An={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function Cn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function po(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Rn(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var i=o.getAttribute("data-marker-direction")||"right",a=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",u=a.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(a).trim()||a,c=An[i]||An.right,l=fo[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(u=l.bar);var d=o.closest("[data-cursor-label]"),h={timeline:null,scrollTrigger:null,split:null,listeners:[]},p=!1,f=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(v){h.timeline&&h.timeline.kill(),h.scrollTrigger&&h.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(x){x.remove()}),h.listeners.forEach(function(x){x.el.removeEventListener(x.type,x.fn)}),h.listeners=[],p=!1;var E=v.lines,m=gsap.timeline({paused:!0,onComplete:function(){p=!0}});if(E.forEach(function(x,W){gsap.set(x,{position:"relative",overflow:"hidden"});var F=po(u,c.origin);gsap.set(F,{[c.prop]:0}),x.appendChild(F),l&&(gsap.set(x,{zIndex:0,color:l.text}),gsap.set(F,{zIndex:-1})),m.to(F,{[c.prop]:1,duration:ne.duration,ease:ne.ease},W*xt);var U=function(){p&&(gsap.to(F,{[c.prop]:0,duration:ne.duration,ease:ne.ease}),l&&gsap.to(x,{color:l.hoverText,duration:ne.duration,ease:ne.ease}))},$=function(){p&&(gsap.to(F,{[c.prop]:1,duration:ne.duration,ease:ne.ease}),l&&gsap.to(x,{color:l.text,duration:ne.duration,ease:ne.ease}))};!l&&e&&(x.addEventListener("mouseenter",U),x.addEventListener("mouseleave",$),h.listeners.push({el:x,type:"mouseenter",fn:U},{el:x,type:"mouseleave",fn:$}))}),h.timeline=m,d){m.kill();var M=o.querySelectorAll(".highlight-marker-bar");gsap.set(E,{clipPath:Cn(i,0)});var q=function(x){gsap.to(M,{[c.prop]:x,duration:ne.duration,ease:ne.ease,stagger:xt,overwrite:!0}),gsap.to(E,{clipPath:Cn(i,x),duration:ne.duration,ease:ne.ease,stagger:xt,overwrite:!0})},B=function(){q(1)},A=function(){q(0)};d.addEventListener("cursorlabel:enter",B),d.addEventListener("cursorlabel:leave",A),h.listeners.push({el:d,type:"cursorlabel:enter",fn:B},{el:d,type:"cursorlabel:leave",fn:A});return}var N=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){m.play()}});h.scrollTrigger=N}});h.split=f,r.push(h)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(i){i.el.removeEventListener(i.type,i.fn)}),o.split&&o.split.revert()})}}function Mn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let i=o.querySelectorAll("[data-cursor-marquee-text-target]"),a=n.querySelectorAll("[data-cursor-marquee-text]");if(!a.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),u=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),c=null,l=d=>{s(d.clientX),u(d.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),a.forEach(d=>{d.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let h=d.getAttribute("data-cursor-marquee-text")||"",p=(h.length||1)/e;i.forEach(f=>{f.textContent=h,f.style.animationPlayState="running",f.style.animationDuration=p+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),d.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{i.forEach(h=>{h.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(c),gsap.killTweensOf(o)}}function zn(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let i=o.play();i&&i.catch&&i.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(i=>{let a=i.target;i.isIntersecting?r(a):a.paused||a.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Fn(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,u){let c=u+1;if(c<t.length){let l=t[c],d=l.getBoundingClientRect(),h=s.getBoundingClientRect(),p=d.top+window.pageYOffset+l.offsetHeight/2,f=h.top+window.pageYOffset+s.offsetHeight/2,v=p-f;e.add(Flip.fit(r,l,{duration:v,ease:"none"}))}})}o();let i,a=function(){clearTimeout(i),!lt()&&(i=setTimeout(function(){lt()||o()},100))};return window.addEventListener("resize",a),function(){clearTimeout(i),window.removeEventListener("resize",a),e&&e.kill(),window._flipProgress=0}}var mo="150%";function go(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let i=document.createElementNS("http://www.w3.org/2000/svg","tspan");i.textContent=o,r.append(i),t.push(i)}}),t}var He=new WeakMap;function Ln(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(i){return Array.from(i.querySelectorAll("textPath")).map(function(a){return a.textContent})}),o=r.map(go);return o.forEach(function(i){gsap.set(i,{fillOpacity:0})}),He.set(n,{wrap:t,lines:r,lineChars:o}),function(){He.delete(n),r.forEach(function(i,a){i.querySelectorAll("textPath").forEach(function(s,u){s.textContent=e[a][u]})})}}function kn(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function Un(n,t){let r=He.get(n);return r&&t.contains(r.wrap)?kn(r,gsap.timeline()):null}function Dn(n){let t=He.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=kn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+mo,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Re="sine.inOut";var Ge=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}],In="http://www.w3.org/2000/svg";function We(n){let t=document.querySelector("[data-menu-status]"),r=t?t.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-n.offsetHeight,r)}function Ne(n,t){let r=document.createElementNS(In,"svg");r.setAttribute("aria-hidden","true"),r.setAttribute("fill","currentColor"),r.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let e=document.createElementNS(In,"path");r.appendChild(e),n.insertBefore(r,n.firstChild);let o={svg:r,blocks:t,lift:{v:0},liftPx:0},i={w:0,top:0},a=!0;o.mark=function(){a=!0},o.measure=function(){let l=n.getBoundingClientRect(),d=r.getBoundingClientRect();i.w=l.width,i.top=l.top-d.top,a=!0};let s=function(){let l=i.w/1360,d=(170*l).toFixed(2),h=o.lift.v*o.liftPx,p="";o.blocks.forEach(function(f){let v=Math.max(f.y,0),E=f.y+170-v;if(E<=0)return;let m=(f.x+(f.a||0)+(f.b||0))*l;p+="M"+m.toFixed(2)+" "+(i.top+v*l-(f.o?h:0)).toFixed(2)+"h"+d+"v"+(E*l).toFixed(2)+"h-"+d+"Z"}),e.getAttribute("d")!==p&&e.setAttribute("d",p)},u=function(){a&&(a=!1,s())},c=new ResizeObserver(o.measure);return c.observe(n),gsap.ticker.add(u),o.destroy=function(){c.disconnect(),gsap.ticker.remove(u),r.remove()},o}var Ye=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],ho=1,_n={stagger:40},xo={1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]},Xe={duration:935,ease:"sine.in"},ze={at:.6,duration:170,stagger:40,ease:"expo.out"},bo=100,Po=680,bt=new WeakMap;function Vn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e="rgb(255, 255, 255)";for(let c=t.parentElement;c;c=c.parentElement){let l=getComputedStyle(c).backgroundColor;if(l&&l!=="transparent"&&l!=="rgba(0, 0, 0, 0)"){e=l;break}}let o=document.createElement("div");o.setAttribute("aria-hidden","true"),o.style.cssText="position:absolute;inset:0;pointer-events:none;background:"+e+";clip-path:circle(0px at 75% 50%)",r.appendChild(o);let i=Ne(r,Ye.map(function([,c]){return{x:c[0]*170,y:-170,a:0,b:0,o:c.length===2}})),a=n.querySelector('[data-scroll-driven="image"]'),s=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),u=s.flatMap(function(c){return c.lines});return gsap.set(u,{yPercent:110}),bt.set(n,{wrap:t,stage:r,fig:i,image:a,reveal:o,omLines:u}),function(){bt.delete(n),i.destroy(),o.remove(),s.forEach(function(c){c.revert()})}}function qn(n){let t=bt.get(n);if(!t)return function(){};let r=t.fig,e=r.mark,o=gsap.context(function(){let i=function(){return t.stage.clientWidth/1360},a=function(){return We(t.wrap)},s=function(){return Math.ceil(a()+t.stage.getBoundingClientRect().height)},u=170,c=gsap.timeline({paused:!0,onUpdate:e});Ge.forEach(function(x,W){let F=W+1;Ye.forEach(function([,U],$){if(U.length<F+2||U[F]===U[F+1])return;let[w,T]=x[U[F+1]];c.fromTo(r.blocks[$],{b:(U[F]-U[1])*170},{b:(U[F+1]-U[1])*170,duration:T,ease:Re,immediateRender:!1},u+w)})});let l=c.duration(),d=gsap.timeline({paused:!0}),h=function(){return Math.ceil(Math.hypot(t.stage.clientWidth*.75,t.stage.clientHeight*.5))+2};d.fromTo(t.reveal,{clipPath:"circle(0px at 75% 50%)"},{clipPath:function(){return"circle("+h()+"px at 75% 50%)"},duration:Xe.duration,ease:Xe.ease,immediateRender:!1},0),t.omLines.length&&d.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:ze.duration,stagger:ze.stagger,ease:ze.ease,immediateRender:!1},ze.at*Xe.duration);let p=l-u+ze.at*Xe.duration+bo,f=Un(n,t.wrap);f&&f.pause();let v=function(){return Math.ceil(a())*(t.image?2:1)},E=function(){return v()+Po*i()},m=function(){return E()+s()},M=function(){let x=m()+(Math.max(c.duration(),l+d.duration())-u)*i();return f?Math.max(x,m()+p*i()+1.5*window.innerHeight):x},q=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+M()},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}}),B=function(x){return function(){return q.start+x()}},A=function(){return window.innerHeight*ho-a()};[0,1,2,3].forEach(function(x){let W=gsap.timeline({onUpdate:e,scrollTrigger:{trigger:t.wrap,start:function(){return q.start-A()+x*_n.stagger*i()},end:function(){return q.start-(3-x)*_n.stagger*i()},scrub:!0}});Ye.forEach(function([F,U],$){U[0]===x&&W.fromTo(r.blocks[$],{y:-170},{y:F*170,duration:1,ease:Re,immediateRender:!1},0)})}),t.image&&gsap.fromTo(t.image,{y:0},{y:function(){return Math.ceil(a())},ease:"power1.out",immediateRender:!1,scrollTrigger:{trigger:t.wrap,start:function(){return q.start},end:B(v),scrub:!0,invalidateOnRefresh:!0}});let N=gsap.timeline({onUpdate:e});Ye.forEach(function([,x],W){if(x[0]===x[1])return;let[F,U]=xo[x[1]];N.fromTo(r.blocks[W],{a:0},{a:(x[1]-x[0])*170,duration:U,ease:Re,immediateRender:!1},F)}),ScrollTrigger.create({animation:N,trigger:t.wrap,start:B(v),end:B(function(){return v()+N.duration()*i()}),scrub:.8}),gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:e,scrollTrigger:{trigger:t.wrap,start:B(E),end:B(m),scrub:!0}}),ScrollTrigger.create({animation:c,trigger:t.wrap,start:B(function(){return m()-u*i()}),end:B(function(){return m()+(c.duration()-u)*i()}),scrub:.8}),ScrollTrigger.create({animation:d,trigger:t.wrap,start:B(function(){return m()+(l-u)*i()}),end:B(function(){return m()+(l-u+d.duration())*i()}),scrub:!0,invalidateOnRefresh:!0}),f&&ScrollTrigger.create({animation:f,trigger:t.wrap,start:B(function(){return m()+p*i()}),end:B(function(){return m()+p*i()+1.5*window.innerHeight}),scrub:.8})});return function(){o.revert()}}var oe=1920,ce=1080,Pt="#E5E5E5",yt="#000000",Bn="http://www.w3.org/2000/svg";function Hn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Bn,"svg");r.setAttribute("viewBox",`0 0 ${oe} ${ce}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(D,O)=>{let C=document.createElementNS(Bn,D);return C.setAttribute("fill",O),r.appendChild(C),C},o=e("polygon",Pt),i=e("polygon",yt),a=e("rect",yt),s=e("rect",Pt),u=e("rect",Pt),c=e("rect",yt);[a,s,u,c].forEach(D=>D.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let l=(D,O,C,G,j)=>{D.setAttribute("x",O),D.setAttribute("y",C),D.setAttribute("width",Math.max(0,G)),D.setAttribute("height",Math.max(0,j))},d={x:oe*(2/3),y:ce*(1/3)},h=.1,p=.9,f={x:d.x,y:d.y},v={x:d.x,y:d.y},E={x:d.x,y:d.y},m=!1,M=()=>gsap.to(E,{x:gsap.utils.random(oe*.327,oe*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:M}),q=()=>gsap.to(E,{y:gsap.utils.random(ce*.193,ce*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:q});M(),q();function B(){let D=gsap.utils.clamp(oe*h,oe*p,f.x),O=oe-D,C=gsap.utils.clamp(ce*h,ce*p,f.y),G=ce-C;o.setAttribute("points",`0,${C} ${D},0 ${oe},${C} ${oe},${ce} 0,${ce}`),i.setAttribute("points",`${oe},${C} ${D},0 ${D},${C}`),l(a,0,C,D,G);let j=D*.25,y=G*(2/3);l(s,D/2-j/2,C+G-y,j,y),l(u,D,C,O,G);let R=O*.5,z=G/3;l(c,D+O/2-R/2,C+G/2-z/2,R,z)}let A=.1,N=.03;function x(){let O=1-Math.pow(1-(m?A:N),gsap.ticker.deltaRatio(60)),C=m?v:E;f.x+=(C.x-f.x)*O,f.y+=(C.y-f.y)*O,B()}let W=(D,O)=>{let C=t.getBoundingClientRect();!C.width||!C.height||(v.x=gsap.utils.clamp(0,oe,(D-C.left)/C.width*oe),v.y=gsap.utils.clamp(0,ce,(O-C.top)/C.height*ce),m=!0)},F=()=>{m=!1},U=(D,O)=>{let C=t.getBoundingClientRect();D>=C.left&&D<=C.right&&O>=C.top&&O<=C.bottom?W(D,O):F()},w=window.matchMedia("(hover: hover) and (pointer: fine)").matches?he(U):null,T=D=>{let O=D.touches[0];O&&W(O.clientX,O.clientY)},P={passive:!0};t.addEventListener("touchstart",T,P),t.addEventListener("touchmove",T,P),t.addEventListener("touchend",F,P),t.addEventListener("touchcancel",F,P);let S=!1,I=()=>{S||(S=!0,gsap.ticker.add(x))},_=()=>{S&&(S=!1,gsap.ticker.remove(x))},V=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:D=>D.isActive?I():_()});return B(),I(),function(){_(),V.kill(),gsap.killTweensOf(E),w&&w(),t.removeEventListener("touchstart",T,P),t.removeEventListener("touchmove",T,P),t.removeEventListener("touchend",F,P),t.removeEventListener("touchcancel",F,P),r.remove()}}var yo="http://www.w3.org/2000/svg";var To=4.1343749999999995,So="#AFAFAF",Eo="#000000",wo=5e3,Ao=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],Co=0,Gn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},pe=(n,t)=>{let r=document.createElementNS(yo,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function Wn(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++Co,i=pe("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});i.style.setProperty("--pd-step",`${31.5}px`);let a=pe("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});a.append(pe("feGaussianBlur",{in:"SourceGraphic",stdDeviation:To.toFixed(2)}),pe("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=pe("defs",{});s.appendChild(a);let u=pe("rect",{width:1e3,height:1e3,fill:So}),c=pe("g",{filter:`url(#${o})`,fill:Eo});for(let l=0;l<20;l++)for(let d=0;d<20;d++){if(!Gn(d,l))continue;let h=Ao.filter(m=>Gn(d+m.dx,l+m.dy)),p=h[Math.floor(Math.random()*h.length)],f=185+d*31.5+27.5625/2,v=185+l*31.5+27.5625/2,E=pe("g",{transform:`rotate(${p.deg} ${f} ${v})`});E.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*wo)}ms`),E.append(pe("circle",{class:"pulse-dots__dot is--first",cx:f,cy:v,r:27.5625/2}),pe("circle",{class:"pulse-dots__dot is--last",cx:f,cy:v,r:27.5625/2})),c.appendChild(E)}i.append(s,u,c),e.appendChild(i),r.push(()=>i.remove())}),()=>r.forEach(e=>e())}var $e=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,Nn=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,Xn=`#version 300 es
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
}`,Yn=[`#version 300 es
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
}`,jn=`#version 300 es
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
}fragColor = color;}`,Kn=`#version 300 es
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
}`,Zn=[`#version 300 es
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
fragColor = color;}`],Jn=[`#version 300 es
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
}`],Qn=`#version 300 es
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
}`;var Tt=60,Mo=1.5,zo=1,er=150,St=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function tr(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),i=e.getExtension("KHR_parallel_shader_compile");function a(y,R){let z=e.createShader(y);return e.shaderSource(z,R),e.compileShader(z),z}let s=[];function u(y,R=Nn){let z=e.createProgram(),X=a(e.VERTEX_SHADER,R),Q=a(e.FRAGMENT_SHADER,y);e.attachShader(z,X),e.attachShader(z,Q),e.bindAttribLocation(z,0,"aVertexPosition"),e.bindAttribLocation(z,1,"aTextureCoord"),e.linkProgram(z);let Z={p:z,v:X,f:Q,loc:{}};return s.push(Z),Z}function c(y){let{p:R,v:z,f:X}=y;e.getProgramParameter(R,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(R),e.getShaderInfoLog(z),e.getShaderInfoLog(X));let Q=e.getProgramParameter(R,e.ACTIVE_UNIFORMS);for(let Z=0;Z<Q;Z++){let H=e.getActiveUniform(R,Z);y.loc[H.name]=e.getUniformLocation(R,H.name)}e.deleteShader(z),e.deleteShader(X)}let l={bg:u(Xn,$e),shapes:Yn.map(y=>u(y,$n)),trailSim:u(Kn,$e),trail:u(jn),blur:Zn.map(y=>u(y)),bloom:Jn.map(y=>u(y)),gmap:u(Qn,$e)},d=e.createVertexArray();e.bindVertexArray(d);let h=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,h),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let p=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,p),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let f=[];function v(y,R,z=!1){let X=e.createTexture();e.bindTexture(e.TEXTURE_2D,X),z&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,y,R,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,y,R,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,X,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let Z={tex:X,fb:Q,w:y,h:R};return f.push(Z),Z}function E(){f.forEach(y=>{e.deleteTexture(y.tex),e.deleteFramebuffer(y.fb)}),f.length=0}function m(y,R,z,X){e.useProgram(y.p);let Q=R?R.w:r.width,Z=R?R.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,R?R.fb:null),e.viewport(0,0,Q,Z);let H=y.loc;H.uMVMatrix&&e.uniformMatrix4fv(H.uMVMatrix,!1,St),H.uPMatrix&&e.uniformMatrix4fv(H.uPMatrix,!1,St),H.uTextureMatrix&&e.uniformMatrix4fv(H.uTextureMatrix,!1,St),H.uResolution&&e.uniform2f(H.uResolution,Q,Z),H.uArtboardResolution&&e.uniform2f(H.uArtboardResolution,1920,1920),H.uAspectRatio&&e.uniform1f(H.uAspectRatio,1),H.uMousePos&&e.uniform2f(H.uMousePos,M.x,M.y),H.uIsMask&&e.uniform1i(H.uIsMask,0),H.uParentTrackMouse&&e.uniform1f(H.uParentTrackMouse,0);let be=0;Object.keys(z).forEach(le=>{H[le]&&(e.activeTexture(e.TEXTURE0+be),e.bindTexture(e.TEXTURE_2D,z[le].tex),e.uniform1i(H[le],be),be++)}),Object.keys(X||{}).forEach(le=>{if(!H[le])return;let Pe=X[le];Array.isArray(Pe)?e.uniform2f(H[le],Pe[0],Pe[1]):e.uniform1f(H[le],Pe)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let M={x:.5,y:.5},q={x:.5,y:.5},B=0,A=null,N=0;function x(){E();let y=Math.min(Mo,window.devicePixelRatio||1),R=Math.max(1,Math.round(t.clientWidth*y)),z=Math.max(1,Math.round(t.clientHeight*y));r.width=R,r.height=z;let X=H=>[Math.max(1,Math.round(R*H)),Math.max(1,Math.round(z*H))];A={a:v(R,z),b:v(R,z),pp:[v(...X(.5),!0),v(...X(.5),!0)],trail:v(R,z),blur1:v(...X(1)),blur2:v(...X(1)),blur3:v(...X(1)),blur4:v(...X(1)),bth:v(...X(1)),bd1:v(...X(1)),bd2:v(...X(1)),bs1:v(...X(1)),bs2:v(...X(1)),bloom:v(R,z)},m(l.bg,A.a,{});let Q=A.a,Z=A.b;l.shapes.forEach(H=>{m(H,Z,{uBgTexture:Q});let be=Q;Q=Z,Z=be}),A.base=Q,N=0}function W(){if(!A)return;let y=A.pp[N],R=A.pp[1-N];m(l.trailSim,R,{uPingPongTexture:y},{uTime:B,uPreviousMousePos:[q.x,q.y]}),N=1-N,m(l.trail,A.trail,{uTexture:A.base,uPingPongTexture:R}),m(l.blur[0],A.blur1,{uTexture:A.trail}),m(l.blur[1],A.blur2,{uTexture:A.blur1}),m(l.blur[2],A.blur3,{uTexture:A.blur2}),m(l.blur[3],A.blur4,{uTexture:A.blur3});let z=A.blur4;m(l.bloom[0],A.bth,{uTexture:z}),m(l.bloom[1],A.bd1,{uTexture:A.bth}),m(l.bloom[2],A.bd2,{uTexture:A.bd1,uBgTexture:z}),m(l.bloom[3],A.bs1,{uTexture:A.bd2}),m(l.bloom[4],A.bs2,{uTexture:A.bs1,uBgTexture:z}),m(l.bloom[5],A.bloom,{uTexture:A.bs2,uBgTexture:z}),m(l.gmap,null,{uTexture:A.bloom},{uTime:0}),q.x=M.x,q.y=M.y}let F=er,$=he((y,R)=>{let z=r.getBoundingClientRect();!z.width||!z.height||(M.x=(y-z.left)/z.width,M.y=1-(R-z.top)/z.height,F=0,I())}),w=null,T=0,P=!1;function S(y){if(!P||F>=er){w=null;return}if(w=requestAnimationFrame(S),y-T<1e3/Tt-1)return;let R=T?Math.min(y-T,100):1e3/Tt;T=y,B+=zo*(R/(1e3/Tt)),W(),F++}function I(){O&&P&&!w&&(q.x=M.x,q.y=M.y,T=0,w=requestAnimationFrame(S))}let _=new IntersectionObserver(([y])=>{P=y.isIntersecting,P?I():w&&(cancelAnimationFrame(w),w=null)});_.observe(t);let V=null,D=new ResizeObserver(()=>{clearTimeout(V),V=setTimeout(()=>{O&&(x(),W())},60)});D.observe(t);let O=!1,C=null;function G(){C=null,s.forEach(c),O=!0,x(),W()}function j(){s.every(y=>e.getProgramParameter(y.p,i.COMPLETION_STATUS_KHR))?G():C=requestAnimationFrame(j)}return i?C=requestAnimationFrame(j):G(),function(){C&&cancelAnimationFrame(C),w&&cancelAnimationFrame(w),w=null,clearTimeout(V),_.disconnect(),D.disconnect(),$(),E(),s.forEach(z=>e.deleteProgram(z.p)),e.deleteBuffer(h),e.deleteBuffer(p),e.deleteVertexArray(d);let R=e.getExtension("WEBGL_lose_context");R&&R.loseContext(),r.remove()}}var Fo="#BBC0C8",Lo="#FFFFFF";var Et='"Suisseintl Book", Arial, sans-serif';var nr=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],ko=3,Uo=1.325,Le=5,Do=.4,rr=20,Io=2;function or(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=i=>{let a=(i%Le+Le)%Le/Le;return a<.4?1-e(a/.4):a<.6?0:e((a-.6)/.4)};return t.forEach(i=>{let a=(i.getAttribute("data-text")||"").trim();if(!a)return;let s=Array.from(Array(ko).fill(a).join(" ").toUpperCase()),u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),i.appendChild(c);let l=c.getContext("2d"),d=[],h=0,p=new Map,f=2;function v(){l.font=`24px ${Et}`,d=s.map(T=>l.measureText(T).width),h=(3363-d.reduce((T,P)=>T+P,0))/(s.length-1)}let E=null;function m(){p=new Map,l.font=`24px ${Et}`;let w=24,T=24*.35,P=[...new Set(s)].filter(V=>V!==" ").map(V=>({ch:V,w:l.measureText(V).width})),S=Math.ceil((w+T+f*2)*M),I=0;P.forEach(V=>{V.sx=I,V.sw=Math.ceil((V.w+f*2)*M),I+=V.sw+2}),E=document.createElement("canvas"),E.width=Math.max(1,I),E.height=Math.max(1,S);let _=E.getContext("2d");_.font=`${24*M}px ${Et}`,_.fillStyle=Lo,_.textBaseline="alphabetic",P.forEach(V=>{_.fillText(V.ch,V.sx+f*M,(f+w)*M),p.set(V.ch,{sx:V.sx,sw:V.sw,x:-V.w/2-f,y:-w-f,w:V.sw/M,h:S/M})})}let M=1;function q(){let w=Math.min(Io,window.devicePixelRatio||1),T=i.clientWidth;c.width=Math.max(1,Math.round(T*w)),c.height=Math.max(1,Math.round(i.clientHeight*w)),M=c.width/1920}let B=0;function A(){l.setTransform(1,0,0,1,0,0),l.fillStyle=Fo,l.fillRect(0,0,c.width,c.height);let w=u?0:e(B%rr/rr)*Math.PI*2;nr.forEach((T,P)=>{let S=nr.length-1-P,I=u?0:o(B-Le+S*Do),_=h+I*Uo*24,V=2*Math.PI*T.r,D=T.start*Math.PI/180+w,O=0;for(let C=0;C<s.length;C++){let G=d[C];if(O+G>V)break;let j=p.get(s[C]);if(j){let y=D+(O+G/2)/T.r,R=Math.cos(y),z=Math.sin(y);l.setTransform(-z*M,R*M,-R*M,-z*M,(960+T.r*R)*M,(960+T.r*z)*M),l.drawImage(E,j.sx,0,j.sw,E.height,j.x,j.y,j.w,j.h)}O+=G+_}})}let N=(w,T)=>{B+=T/1e3,A()},x=!1,W=()=>{!x&&!u&&(x=!0,gsap.ticker.add(N))},F=()=>{x&&(x=!1,gsap.ticker.remove(N))},U=new ResizeObserver(()=>{q(),m(),A()});U.observe(i),q(),v(),m(),A(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{v(),m(),A()});let $=ScrollTrigger.create({trigger:i,start:"top bottom",end:"bottom top",onToggle:w=>w.isActive?W():F()});$.isActive&&W(),r.push(()=>{F(),$.kill(),U.disconnect(),c.remove()})}),()=>r.forEach(i=>i())}var we={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},ir=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},Oo=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return ir(t)*(1-e)+ir(t+1)*e};function ar(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],i=Array.from(r),a=[0];i.forEach((w,T)=>{w.trim()&&a.push(T+1)});let s=a.length-1,u=w=>i.slice(0,a[w]).join(""),c=0,l=18,d=0,h=0,p=0,f=-1e5,v=-1e5,E=!1,m=!1;function M(){t.textContent="";let w=getComputedStyle(t);c=parseFloat(w.paddingTop),l=parseFloat(w.lineHeight),d=t.offsetHeight;let T=Math.max(1,Math.floor((d-c-parseFloat(w.paddingBottom))/l)),P=document.createDocumentFragment(),S=[];for(let I=0;I<T;I++){let _=document.createElement("div");_.className="type-field__row",P.appendChild(_),S.push({el:_,cur:o[I]?o[I].cur:0,drawn:0})}t.appendChild(P),t.setAttribute("aria-hidden","true"),o=S}function q(w){let T=Math.max(0,Math.min(s,Math.round(w.cur)));T!==w.drawn&&(w.el.textContent=u(T),w.drawn=T)}function B(w,T){if(!o.length)return;let P=Math.min(T,50)/16.667,S=C=>1-Math.pow(1-C,P),I=J.scroll,_=Math.min(Math.max(h-I,0),p-I-d);v+=(f-_-c-v)*S(we.followEase);let V=Math.floor(v/l),D=I*.004,O=E&&f>=h-I&&f<=p-I;for(let C=0;C<o.length;C++){let G=o[C],j=Math.abs(C-V),y=0;if(O){if(j===0)y=s;else if(j<=we.radius){let R=1-j/(we.radius+1);y=1+Math.min(we.maxSide,R*(1-we.ragged/2+we.ragged*Oo(C*1.3+D)))*(s-1)}}G.cur+=(y-G.cur)*S(we.ease),q(G)}}function A(){m||(gsap.ticker.add(B),m=!0)}function N(){m&&(gsap.ticker.remove(B),m=!1)}let x=he((w,T)=>{v<-1e4&&(v=T),f=T,E=!0}),W=()=>{E=!1};document.documentElement.addEventListener("mouseleave",W),M();let F=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(w){h=w.start+window.innerHeight,p=w.end},onToggle(w){w.isActive?A():N()}});F.isActive&&A();let U,$=()=>{clearTimeout(U),U=setTimeout(()=>{Math.floor((t.offsetHeight-c-parseFloat(getComputedStyle(t).paddingBottom))/l)!==o.length&&(M(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",$),function(){N(),clearTimeout(U),x(),document.documentElement.removeEventListener("mouseleave",W),window.removeEventListener("resize",$),F.kill(),t.textContent="",t.removeAttribute("aria-hidden")}}var sr={duration:.5,ease:"power3"};function cr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let i=gsap.quickTo(o,"x",sr),a=gsap.quickTo(o,"y",sr),s=0,u=0,c=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,u=o.offsetHeight});l.observe(o),s=o.offsetWidth,u=o.offsetHeight;let h=he((f,v)=>{let E=e.getBoundingClientRect();if(!(f>=E.left&&f<=E.right&&v>=E.top&&v<=E.bottom)){c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let M=gsap.utils.clamp(0,Math.max(0,E.width-s),f-E.left-s/2),q=gsap.utils.clamp(0,Math.max(0,E.height-u),v-E.top-u/2);if(!c){c=!0,i(M,M),a(q,q),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}i(M),a(q)}),p=()=>{c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",p),r.push(()=>{h(),document.documentElement.removeEventListener("mouseleave",p),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var _o=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Vo=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],qo="#FFFFFF";var lr="power3.out";function ur(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],i=[],a=[];function s(){if(i.length&&i[0].isConnected)return;let d=e.querySelectorAll(":scope > div > div");o=(d.length?[...d]:[e]).map(p=>SplitText.create(p,{type:"chars",aria:"none"})),i=o.flatMap(p=>p.chars),a=d.length?[...e.children].map(p=>({el:p,overflow:p.style.overflow})):[],i.forEach(p=>{p.dataset.orig=p.textContent})}function u(d){d.textContent=d.dataset.orig,d.style.border=""}let c=()=>{s(),a.forEach(h=>{h.el.style.overflow="visible"});let d=(i.length-1)/2;i.forEach((h,p)=>{gsap.to(h,{color:qo,ease:lr,duration:.3,delay:Math.abs(p-d)*.03,overwrite:"auto",onStart:()=>{let f=gsap.utils.random(["0","1"]),v=gsap.utils.random(["0","1","2"]);f==1&&(h.textContent=gsap.utils.random(Vo)),v==1&&(h.style.border=`1px solid ${gsap.utils.random(_o)}`)}})})},l=()=>{if(!i.length)return;let d=getComputedStyle(e).color,h=(i.length-1)/2;a.forEach(p=>{p.el.style.overflow=p.overflow}),i.forEach((p,f)=>{gsap.to(p,{color:d,ease:lr,duration:.3,delay:Math.abs(f-h)*.03,overwrite:"auto",onStart:()=>u(p)})})};e.addEventListener("mouseenter",c),e.addEventListener("mouseleave",l),r.push(()=>{e.removeEventListener("mouseenter",c),e.removeEventListener("mouseleave",l),gsap.killTweensOf(i),o.forEach(d=>d.revert()),o=[],i=[],a=[]})}),()=>r.forEach(e=>e())}var Bo=1,Ho=1,Go=2,Wo=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],dr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],vr=new WeakMap;function fr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=t.map(function(e){let o=dr.map(function([a,s]){return{x:s[0]*170,y:a*170,o:!1}}).concat(Wo.map(function([a,s]){return{x:a*170,y:s*170,o:!0}})),i=Ne(e,o);return vr.set(e,i),i});return function(){r.forEach(function(e){e.destroy()})}}function pr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(No)}),function(){r.revert()}}function No(n){let t=n.parentElement,r=vr.get(n);if(!r)return;let e=Array.from(n.querySelectorAll("[data-info-logo-layer]")),o=r.mark;function i(){return n.offsetWidth/1360}function a(){return We(t)}function s(){let p=n.getBoundingClientRect(),f=t.getBoundingClientRect();return Math.ceil(a()+(p.bottom-f.top))}let u=gsap.timeline({paused:!0,onUpdate:o});Ge.forEach(function(p,f){dr.forEach(function([,v],E){if(v[f]===v[f+1])return;let[m,M]=p[v[f+1]];u.fromTo(r.blocks[E],{x:v[f]*170},{x:v[f+1]*170,duration:M,ease:Re,immediateRender:!1},m)})});let c=gsap.timeline({paused:!0}),l=u.duration();e.forEach(function(p,f){c.set(p,{visibility:"visible"},l+(Bo+Ho*f)*170)}),c.to({},{duration:e.length?Go*170:0},Math.max(c.duration(),l));let d=function(){return Math.max(c.duration(),l)},h=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+a()+"px)"},end:function(){return"+="+(s()+d()*i())},pin:!0,onRefresh:function(){r.measure(),r.liftPx=s()}});gsap.fromTo(r.lift,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:o,scrollTrigger:{trigger:t,start:function(){return h.start},end:function(){return h.start+s()},scrub:!0}}),ScrollTrigger.create({animation:u,trigger:t,start:function(){return h.start+s()},end:function(){return h.start+s()+l*i()},scrub:.8}),e.length&&ScrollTrigger.create({animation:c,trigger:t,start:function(){return h.start+s()},end:function(){return h.start+s()+c.duration()*i()},scrub:!0})}function wt(n,t){let r=null;Y(Sn(n)),Y(Hn(n)),Y(ur(n)),Y(Vn(n)),Y(Ln(n)),Y(fr(n)),Y(En(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?wn(n):null,r?Y(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),Y(Rn(n)),Y(Mn(n)),Y(Ve(n)),_e(n),Y(zn(n)),r}function je(n){if(Y(qn(n)),Y(pr(n)),Y(Dn(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Fn(n)),Y(()=>t.revert())}Y(Ce(n.querySelector("[data-type-field]"),()=>ar(n))),Y(cr(n)),Y(Ce(n.querySelector("[data-pulse-dots]"),()=>Wn(n))),Y(tr(n)),Y(or(n)),ScrollTrigger.sort()}var Xo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ke(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(i){gsap.set(r,{autoAlpha:1});var a=Xo[e],s={yPercent:110,duration:a.duration,stagger:a.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(i[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var br=Br(mr());var gr=window.matchMedia("(prefers-reduced-motion: reduce)"),Rt=.9;function hr(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(gr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:Oe,duration:Rt,ease:ve},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:Rt,ease:ve},0),e.set(r,{autoAlpha:0}),e}function Mt(n,t,r="100vh"){let e=gsap.timeline();return gr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:Rt,ease:ve},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function zt(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let i=Mt(n,t,r);return document.documentElement.classList.add("is--entered"),i.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Ae=null,Ft=!1;function Lt(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0}),J.resize()}function Yo(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var xr={sync:!0,beforeLeave(n){Ft=dt({keepCurtain:!0}),J.stop(),Ae||(Ae=ut()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),J.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Ae||(Ae=ut()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),on(),wt(n.next.container,!1)},leave(n){return hr(n.current.container,n.next.container)},enter(n){return Ft&&(tn(),Ft=!1),Y(Ke(n.next.container)),Mt(n.next.container,Lt)},afterLeave(){Ae&&(Ae(),Ae=null)},afterEnter(n){an(n),je(n.next.container),J.start(),ScrollTrigger.refresh(),Yo(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(br.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...xr,once(n){let t=document.querySelector("[data-menu-status]");nn(),rn(),t&&(_e(t),Ve(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=wt(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");Y(Ke(r)),zt(r,function(i){Lt(i),je(i),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(J.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),Y(Ke(r)),zt(r,function(o){Lt(o),je(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),J.start()})})})}))}},{name:"self",...xr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();

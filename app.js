(()=>{var Mr=Object.create;var vn=Object.defineProperty;var Rr=Object.getOwnPropertyDescriptor;var Fr=Object.getOwnPropertyNames;var zr=Object.getPrototypeOf,Lr=Object.prototype.hasOwnProperty;var Dr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var kr=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of Fr(t))!Lr.call(n,o)&&o!==r&&vn(n,o,{get:()=>t[o],enumerable:!(e=Rr(t,o))||e.enumerable});return n};var Ur=(n,t,r)=>(r=n!=null?Mr(zr(n)):{},kr(t||!n||!n.__esModule?vn(r,"default",{value:n,enumerable:!0}):r,n));var br=Dr((rn,on)=>{(function(n,t){typeof rn=="object"&&typeof on!="undefined"?on.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(rn,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var a=o===void 0?{}:o,i=a.root,s=i===void 0?document.body:i,d=a.timeout,c=d===void 0?2e3:d,l=a.limit,f=l===void 0?0:l;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=c,this.limit=f},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(a){if(a.isIntersecting){var i=a.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(s)&&(e.observer.unobserve(i),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(d){e.logger.error(d)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(a){var i=a,s=e.barba.dom.getHref(i);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(i,{},s)||(e.observer.observe(a),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var _t=[],Ot=!1;function Vt(){return Ot}function ie(n){typeof n=="function"&&_t.push(n)}function Bt(){let n=_t,t=ScrollTrigger.getAll();return _t=[],Ot=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ot=!1}}var Ir="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Ir);var Le="parallax",xt=.8;var Hr="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",dn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,qt=function(){return!1};function fn(){Xe&&gsap.timeline().to(Xe,{clipPath:dn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function pn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?Hr:dn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),qt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function mn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function gn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function hn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let a=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!a)return;let i=()=>{window.location.href="mailto:"+a};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(a).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,a=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=a+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,a=new IntersectionObserver(i=>{e||!i.some(s=>s.isIntersecting)||(e=!0,a.disconnect(),o=t())},{rootMargin:r});return a.observe(n),()=>{a.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,xn=new WeakMap,Gt=new Map;function bn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var a=0;a<t.shapes.length;a++){var i=t.shapes[a];i.t==="path"?n.fill(new Path2D(i.d)):i.t==="rect"?n.fillRect(i.x,i.y,i.w,i.h):(n.beginPath(),n.arc(i.cx,i.cy,i.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,d=new Uint32Array(e*e),c=0,l=0;l<e*e;l++)s[l*4+3]>30&&(d[c++]=l);if(!c)return new Float32Array(0);for(var f=new Float32Array(r*4),u=0;u<r;u++){var y=d[Math.floor(Math.random()*c)],E=y%e,D=(y-E)/e,F=s[y*4+3]/255,x=u*4;f[x]=(E-e/2)*1.2+(Math.random()-.5)*1.65,f[x+1]=-(D-e/2)*1.2+(Math.random()-.5)*1.65,f[x+2]=(Math.random()-.5)*37*F,f[x+3]=F}return f}function Pn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),a=0;a<r;a++){var i=a*4;e[i]=n[i],e[i+1]=n[i+1]+40,e[i+2]=n[i+2],o[i]=n[i],o[i+1]=n[i+1],o[i+2]=n[i+2],o[i+3]=a*.01%t}return{init:e,tgt:o}}function Wt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),a=new Float32Array(e*4),i=new Float32Array(t*2),s=0;s<e;s++){var d=s*1.37,c=s*4;o[c]=d%r,o[c+1]=d*.7%r,o[c+2]=d*2.3%r,o[c+3]=d*1.5%r,a[c]=d*1.1%r,a[c+1]=(s*2654435761&65535)/65535,a[c+2]=(s*48271&65535)/65535,a[c+3]=(s*16807&65535)/65535,s<t&&(i[s*2]=(s%n+.5)/n,i[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:a,ref:i}}var _r="var R="+bn+",P="+Pn+",S="+Wt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,ft=new Map,Or=1;function yn(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([_r],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Or++;ft.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Vr(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),a=r.getAttribute("viewBox");if(a){var i=a.split(/[\s,]+/);e=+i[2],o=+i[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(d){var c=function(f){return+d.getAttribute(f)||0};if(d.tagName==="path"){var l=d.getAttribute("d");l&&s.push({t:"path",d:l})}else d.tagName==="rect"?s.push({t:"rect",x:c("x"),y:c("y"),w:c("width"),h:c("height")}):d.tagName==="circle"&&s.push({t:"circle",cx:c("cx"),cy:c("cy"),r:c("r")})}),{w:e,h:o,shapes:s}}function Br(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,bn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Vr(n)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var a=yn({geo:o,count:t}).then(function(i){return i.pts.length&&xn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return Br(o,t)}).then(function(i){return!i.length&&je.get(r)===a&&je.delete(r),i});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,a),a}function En(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Gt.get(r);return e||(e={data:null},e.promise=yn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Wt(t,n)}).then(function(o){return e.data=o,o}),Gt.set(r,e)),e.promise}function qr(n,t){var r=Gt.get(n+"|"+t);return r&&r.data?r.data:Wt(n,t)}function Gr(n){return xn.get(n)||Pn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var a=e.pop();a.renderer.getContext().isContextLost()?Tn(a):o=a}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(2),i.setSize(t,r,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){Tn(t);return}r.setSize(1,1,!1),e.push(t)}function Tn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Wr=.03,Nr=.95,Xr=.005,Yr="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",$r=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Zr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Jr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,a=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[a(),a()],s=[a(),a()],d=0,c=qr(e,t),l=c.p1,f=c.p2,u=c.ref,y=Et(l,e),E=Et(f,e),D=new Float32Array(o*4),F=Et(D,e),x=new Float32Array(o*4),T=Et(x,e),b=new THREE.Scene,G=new THREE.Camera,h=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);h.frustumCulled=!1,b.add(h);var k=function(q,$){return new THREE.ShaderMaterial({vertexShader:Yr,fragmentShader:q,uniforms:$,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},z=k($r,{tPos:{value:null},tVel:{value:null},tTgt:{value:F},tP1:{value:y},tP2:{value:E},time:{value:0},gravity:{value:Wr},wind:{value:Xr},friction:{value:Nr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),W=k(jr,{tPos:{value:null},tVel:{value:null}}),S=k(Kr,{tSrc:{value:null}}),V=new THREE.ShaderMaterial({vertexShader:Zr,fragmentShader:Jr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:F},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(q,$){h.material=q,r.setRenderTarget($),r.render(b,G)}function B(){V.uniforms.tPos.value=i[d].texture,V.uniforms.tVel.value=s[d].texture}var _={material:V,refAttribute:function(){return new THREE.BufferAttribute(u,2)},setPoints:function(q,$){var Y=Gr(q);x.fill(0),D.fill(0),x.set(Y.init.subarray(0,$*4)),D.set(Y.tgt.subarray(0,$*4)),T.needsUpdate=!0,F.needsUpdate=!0;var A=r.getRenderTarget();d=0,S.uniforms.tSrc.value=T,j(S,i[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(A),B()},step:function(q,$){var Y=r.getRenderTarget(),A=z.uniforms;A.time.value=q,$?(A.mouseOn.value=1,A.radius.value=$.radius,A.mousePos.value.copy($.pos),A.mouseVel.value.set($.vel.x,$.vel.y),A.mouseVelLen.value=$.vel.length()):A.mouseOn.value=0;var g=1-d;A.tPos.value=i[d].texture,A.tVel.value=s[d].texture,j(z,s[g]),W.uniforms.tPos.value=i[d].texture,W.uniforms.tVel.value=s[g].texture,j(W,i[g]),d=g,r.setRenderTarget(Y),V.uniforms.uTime.value=q,B()},upload:function(){[y,E,F,T].forEach(function(q){r.initTexture(q)})},compile:function(q){var $=h.material;h.material=[S,z,W][q],r.compile(b,G),h.material=$},dispose:function(){i.concat(s).forEach(function(q){q.dispose()}),[y,E,F,T].forEach(function(q){q.dispose()}),[z,W,S,V].forEach(function(q){q.dispose()}),h.geometry.dispose()}};return n.sim=_,_}var Nt={};function Xt(n){return Nt[n]||(Nt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Nt[n]}function Sn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var c=new THREE.PointLight(5913114,1.2,900);c.position.set(0,200,-300),r.add(c);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var f=0,u=0,y=0,E=0,D=!1,F=0,x=0,T=Math.PI*2/6,b=new THREE.Vector2(9999,9999),G=new THREE.Raycaster,h=120,k=new THREE.Vector3(9999,9999,0),z=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,S=!1,V=0,j=0,B=8e4,_=.03,q=.95,$=.005,Y=B,A=null,g,v,U,C,ee,te,R=0,H=!1,M=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var w=new THREE.BufferGeometry;g=new Float32Array(Y*3),v=new Float32Array(Y*3),U=new Float32Array(Y*3),C=new Float32Array(Y*3),ee=new Float32Array(Y),te=new Float32Array(Y),w.setAttribute("position",new THREE.BufferAttribute(g,3)),w.setAttribute("color",new THREE.BufferAttribute(C,3)),w.setAttribute("size",new THREE.BufferAttribute(ee,1)),w.setAttribute("alpha",new THREE.BufferAttribute(te,1)),w.setAttribute("velocity",new THREE.BufferAttribute(v,3));var O=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,m=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;i=ct(o,Y),i&&w.setAttribute("ref",i.refAttribute());var ne=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:O,fragmentShader:m,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(w,ne),i&&(A.frustumCulled=!1),r.add(A)}function se(w,O){return Ke(w,O)}function X(w){R=w.length/4;for(var O=0;O<R;O++){var m=O*3,ne=O*4,re=w[ne],be=w[ne+1],P=w[ne+2],I=w[ne+3];g[m]=re,g[m+1]=be+40,g[m+2]=P,v[m]=v[m+1]=v[m+2]=0,U[m]=re,U[m+1]=be,U[m+2]=P;var p=J[Math.floor(Math.random()*J.length)],N=.7+Math.random()*.4;C[m]=p.r*N,C[m+1]=p.g*N,C[m+2]=p.b*N,ee[O]=1.8+Math.random()*3.8,te[O]=.3+(I||.7)*.75}i&&i.setPoints(w,R),A.geometry.setDrawRange(0,R),["position","color","size","alpha"].forEach(function(oe){A.geometry.attributes[oe].needsUpdate=!0}),H=!0}function Pe(w){return se(w,Math.min(Y,B)).then(function(O){O.length&&A&&X(O)})}function fe(w){if(!(!H||!R)){if(M+=w,i){i.step(M,S?{pos:k,vel:W,radius:h}:null);return}for(var O=0;O<R;O++){var m=O*3,ne=O*1.37;if(v[m]+=Math.sin(M*.4+ne)*.008+Math.sin(M*1.1+ne*2.3)*.003,v[m+1]+=Math.cos(M*.35+ne*.7)*.008+Math.sin(M*.9+ne*1.5)*.004,v[m+2]+=Math.sin(M*.25+ne*1.1)*.004,v[m+1]-=_*.06,v[m]+=Math.sin(M*.25+g[m+1]*.008)*$*.6,v[m+2]+=Math.cos(M*.3+g[m]*.008)*$*.3,S){var re=g[m]-k.x,be=g[m+1]-k.y,P=g[m+2]-k.z,I=re*re+be*be+P*P,p=h*h;if(I<p&&I>.25){var N=Math.sqrt(I),oe=N/h,ae=(O*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),we=1+Math.min(W.length()*.12,1),de=me*Ee*1.2*we,He=1/N;v[m]+=re*He*de,v[m+1]+=be*He*de,v[m+2]+=P*He*de*.2;var Ae=.02+ae*.06;v[m]+=W.x*me*Ae,v[m+1]+=W.y*me*Ae;var ht=me*.15;v[m]+=(ae-.5)*ht,v[m+1]+=((O*48271&65535)/65535-.5)*ht}}var nt=U[m],zt=U[m+1]+40,lt=U[m+2],We=nt-g[m],rt=zt-g[m+1],ot=lt-g[m+2],Lt=Math.sqrt(We*We+rt*rt+ot*ot),Dt=(O*48271&65535)/65535,kt=.003+Dt*.003,ut=1+Math.min(Lt*.002,.5),Ne=kt*ut;v[m]+=We*Ne,v[m+1]+=rt*Ne,v[m+2]+=ot*Ne;var vt=(O*16807&65535)/65535,dt=q*(.92+vt*.06);v[m]*=dt,v[m+1]*=dt,v[m+2]*=dt,g[m]+=v[m],g[m+1]+=v[m+1],g[m+2]+=v[m+2];var Ut=Math.sqrt(Math.pow(g[m]-U[m],2)+Math.pow(g[m+1]-U[m+1],2)+Math.pow(g[m+2]-U[m+2],2));te[O]=.15+.55*(1-Math.min(Ut*.005,1))+Math.sin(M*1.5+O*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(w,O){var m=a.domElement.getBoundingClientRect();if(!(m.width===0||m.height===0)&&(b.set((w-m.left)/m.width*2-1,-((O-m.top)/m.height)*2+1),G.setFromCamera(b,e),G.ray.intersectPlane(Qe,Ve))){z.copy(k),A&&k.copy(Ve).applyMatrix4(Re.copy(A.matrixWorld).invert()),W.subVectors(k,z);var ne=W.length();ne>15&&W.multiplyScalar(15/ne)}}function Z(w,O){var m=n.getBoundingClientRect();return w>=m.left&&w<=m.right&&O>=m.top&&O<=m.bottom}var L=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),Se=!1;if(!t){var Fe=function(w){V=w.clientX,j=w.clientY;var O=Z(w.clientX,w.clientY);if(O){S=!0,K(w.clientX,w.clientY);var m=n.getBoundingClientRect(),ne=Math.round(w.clientX-m.left),re=Math.round(w.clientY-m.top);L&&(L.textContent="X: "+ne+"PX    Y: "+re+"PX")}else S=!1,k.set(9999,9999,0);D&&(f+=(w.clientX-F)*.005,y+=(w.clientY-x)*.005,y=Math.max(-Math.PI/2,Math.min(Math.PI/2,y)),F=w.clientX,x=w.clientY)},ye=function(w){Z(w.clientX,w.clientY)&&(D=!0,F=w.clientX,x=w.clientY)},pe=function(){D=!1,f=0,y=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var w=4e3,O=new THREE.BufferGeometry,m=new Float32Array(w*3),ne=new Float32Array(w*3),re=0;re<w;re++){m[re*3]=(Math.random()-.5)*2200,m[re*3+1]=(Math.random()-.5)*1800,m[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],P=.2+Math.random()*.3;ne[re*3]=be.r*P,ne[re*3+1]=be.g*P,ne[re*3+2]=be.b*P}O.setAttribute("position",new THREE.BufferAttribute(m,3)),O.setAttribute("color",new THREE.BufferAttribute(ne,3));var I=document.createElement("canvas");I.width=I.height=32;var p=I.getContext("2d"),N=p.createRadialGradient(16,16,0,16,16,16);N.addColorStop(0,"rgba(255,255,255,1)"),N.addColorStop(.3,"rgba(255,255,255,0.6)"),N.addColorStop(.7,"rgba(255,255,255,0.15)"),N.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=N,p.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(I),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(O,oe);return ae.userData={positions:m,count:w},r.add(ae),ae}var ce=null,ke='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(w){qe=w[0].isIntersecting,w[0].isIntersecting&&!Se&&!t&&(Se=!0,L&&(L.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,Ue=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var w=yt();w.known&&(V=w.x,j=w.y);var O=Z(V,j);O?(S=!0,K(V,j)):(S=!1,k.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){Ue++;var w=Math.min(Be.getDelta(),.05),O=Be.elapsedTime;if(t)u+=T*w;else{var m=f-u;m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),u+=m*.12,E+=(y-E)*.12}if(A&&(A.rotation.x=E,A.rotation.y=u,A.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(O*.2+re)*.05,ne[re*3]+=Math.cos(O*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-u*35*.35,ce.position.y=E*28*.35}s.position.x=300+Math.sin(O*.3)*100,s.position.y=350+Math.cos(O*.2)*80,d.intensity=2+Math.sin(O*.5)*.4,l.intensity=.8+Math.sin(O*.4+1)*.3,!(t&&he&&Ue%4!==0)&&(fe(w),a.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(w){requestAnimationFrame(function(){setTimeout(w,0)})})}return(async function(){if(await Promise.all([En(Y),Ke(ke,Math.min(Y,B))]),await Ie(),!ze&&(Q(),await Ie(),!ze&&(i&&i.upload(),await Ie(),!ze))){for(var O=0;O<3;O++)if(i&&i.compile(O),await Ie(),ze)return;ce=t?null:ge(),await Pe(ke),await Ie(),!ze&&(a.compile(r,e),await Ie(),!ze&&gt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(w){w.geometry&&w.geometry.dispose()}),st("case",o),A=null}}function wn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,a=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var d=new THREE.PointLight(5913114,1.2,900);d.position.set(0,200,-300),t.add(d);var c=new THREE.PointLight(16750916,1.3,600);c.position.set(0,-250,200),t.add(c);var l=0,f=Math.PI*2/6,u=8e4,y=.03,E=.95,D=.005,F=u,x=null,T,b,G,h,k,z,W=0,S=!1,V=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function B(){var K=new THREE.BufferGeometry;T=new Float32Array(F*3),b=new Float32Array(F*3),G=new Float32Array(F*3),h=new Float32Array(F*3),k=new Float32Array(F),z=new Float32Array(F),K.setAttribute("position",new THREE.BufferAttribute(T,3)),K.setAttribute("color",new THREE.BufferAttribute(h,3)),K.setAttribute("size",new THREE.BufferAttribute(k,1)),K.setAttribute("alpha",new THREE.BufferAttribute(z,1)),K.setAttribute("velocity",new THREE.BufferAttribute(b,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`,L=`varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;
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
}`;a=ct(e,F),a&&K.setAttribute("ref",a.refAttribute());var ue=a?a.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:L,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));x=new THREE.Points(K,ue),a&&(x.frustumCulled=!1),t.add(x)}function _(K,Z){return Ke(K,Z)}function q(K){W=K.length/4;for(var Z=0;Z<W;Z++){var L=Z*3,ue=Z*4,Se=K[ue],Fe=K[ue+1],ye=K[ue+2],pe=K[ue+3];T[L]=Se,T[L+1]=Fe+40,T[L+2]=ye,b[L]=b[L+1]=b[L+2]=0,G[L]=Se,G[L+1]=Fe,G[L+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;h[L]=ge.r*ce,h[L+1]=ge.g*ce,h[L+2]=ge.b*ce,k[Z]=1.8+Math.random()*3.8,z[Z]=.3+(pe||.7)*.75}a&&a.setPoints(K,W),x.geometry.setDrawRange(0,W),["position","color","size","alpha"].forEach(function(ke){x.geometry.attributes[ke].needsUpdate=!0}),S=!0}function $(K){return _(K,Math.min(F,u)).then(function(Z){Z.length&&x&&q(Z)})}function Y(K){if(!(!S||!W)){if(V+=K,a){a.step(V,null);return}for(var Z=0;Z<W;Z++){var L=Z*3,ue=Z*1.37;b[L]+=Math.sin(V*.4+ue)*.008+Math.sin(V*1.1+ue*2.3)*.003,b[L+1]+=Math.cos(V*.35+ue*.7)*.008+Math.sin(V*.9+ue*1.5)*.004,b[L+2]+=Math.sin(V*.25+ue*1.1)*.004,b[L+1]-=y*.06,b[L]+=Math.sin(V*.25+T[L+1]*.008)*D*.6,b[L+2]+=Math.cos(V*.3+T[L]*.008)*D*.3;var Se=G[L],Fe=G[L+1]+40,ye=G[L+2],pe=Se-T[L],ge=Fe-T[L+1],ce=ye-T[L+2],ke=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(ke*.002,.5),he=qe*et;b[L]+=pe*he,b[L+1]+=ge*he,b[L+2]+=ce*he;var Ge=(Z*16807&65535)/65535,Ue=E*(.92+Ge*.06);b[L]*=Ue,b[L+1]*=Ue,b[L+2]*=Ue,T[L]+=b[L],T[L+1]+=b[L+1],T[L+2]+=b[L+2];var le=Math.sqrt(Math.pow(T[L]-G[L],2)+Math.pow(T[L+1]-G[L+1],2)+Math.pow(T[L+2]-G[L+2],2));z[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(V*1.5+Z*.01)*.05}x.geometry.attributes.position.needsUpdate=!0,x.geometry.attributes.alpha.needsUpdate=!0,x.geometry.attributes.velocity.needsUpdate=!0}}B();for(var A=4e3,g=new THREE.BufferGeometry,v=new Float32Array(A*3),U=new Float32Array(A*3),C=0;C<A;C++){v[C*3]=(Math.random()-.5)*2200,v[C*3+1]=(Math.random()-.5)*1800,v[C*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;U[C*3]=ee.r*te,U[C*3+1]=ee.g*te,U[C*3+2]=ee.b*te}g.setAttribute("position",new THREE.BufferAttribute(v,3)),g.setAttribute("color",new THREE.BufferAttribute(U,3));var R=document.createElement("canvas");R.width=R.height=32;var H=R.getContext("2d"),M=H.createRadialGradient(16,16,0,16,16,16);M.addColorStop(0,"rgba(255,255,255,1)"),M.addColorStop(.3,"rgba(255,255,255,0.6)"),M.addColorStop(.7,"rgba(255,255,255,0.15)"),M.addColorStop(1,"rgba(255,255,255,0)"),H.fillStyle=M,H.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(R),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(g,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';$(se);var X=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min(X.getDelta(),.05),Z=X.elapsedTime;l+=f*K,x&&(x.rotation.y=l,x.position.y=5,x.scale.setScalar(.85));for(var L=0;L<A;L++)v[L*3+1]+=Math.sin(Z*.2+L)*.05,v[L*3]+=Math.cos(Z*.15+L*.5)*.03;g.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-l*35*.35,i.position.x=300+Math.sin(Z*.3)*100,i.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,c.intensity=.8+Math.sin(Z*.4+1)*.3,Y(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),x=null}}var An="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Cn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,a=null;return Xt(An).then(function(){o||(a=r?Qr(t):Sn(t))}),function(){o=!0,a&&a()}}return r?e():at(t,e)}function Mn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Xt(An).then(function(){r||(e=wn(t))}),function(){r=!0,e&&e()}})}function Qr(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var d=new THREE.PointLight(13931578,2.4,1200);d.position.set(-300,-100,300),r.add(d);var c=new THREE.PointLight(5913114,1.2,900);c.position.set(0,200,-300),r.add(c);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),r.add(l);var f=0,u=0,y=0,E=0,D=!1,F=0,x=0,T=Math.PI*2/6,b=new THREE.Vector2(9999,9999),G=new THREE.Raycaster,h=120,k=new THREE.Vector3(9999,9999,0),z=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,S=!1,V=0,j=0,B=8e4,_=.03,q=.95,$=.005,Y=B,A=null,g,v,U,C,ee,te,R=0,H=!1,M=!1,J=0,Q=0,se=null,X=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var P=new THREE.BufferGeometry;g=new Float32Array(Y*3),v=new Float32Array(Y*3),U=new Float32Array(Y*3),C=new Float32Array(Y*3),ee=new Float32Array(Y),te=new Float32Array(Y),P.setAttribute("position",new THREE.BufferAttribute(g,3)),P.setAttribute("color",new THREE.BufferAttribute(C,3)),P.setAttribute("size",new THREE.BufferAttribute(ee,1)),P.setAttribute("alpha",new THREE.BufferAttribute(te,1)),P.setAttribute("velocity",new THREE.BufferAttribute(v,3));var I=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;i=ct(o,Y),i&&P.setAttribute("ref",i.refAttribute());var N=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:I,fragmentShader:p,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));A=new THREE.Points(P,N),i&&(A.frustumCulled=!1),r.add(A)}function fe(P,I){return Ke(P,I)}function Re(P){R=P.length/4;for(var I=0;I<R;I++){var p=I*3,N=I*4,oe=P[N],ae=P[N+1],Ee=P[N+2],me=P[N+3];g[p]=oe,g[p+1]=ae+40,g[p+2]=Ee,v[p]=v[p+1]=v[p+2]=0,U[p]=oe,U[p+1]=ae,U[p+2]=Ee;var we=X[Math.floor(Math.random()*X.length)],de=.7+Math.random()*.4;C[p]=we.r*de,C[p+1]=we.g*de,C[p+2]=we.b*de,ee[I]=1.8+Math.random()*3.8,te[I]=.3+(me||.7)*.75}i&&i.setPoints(P,R),A.geometry.setDrawRange(0,R),["position","color","size","alpha"].forEach(function(He){A.geometry.attributes[He].needsUpdate=!0}),H=!0,M=!1,J=1}function Qe(P){return fe(P,Math.min(Y,B)).then(function(I){I.length&&A&&Re(I)})}function Ve(P){if(!(!H||!R)){if(Q+=P,i){i.step(Q,S&&le==="interactive"?{pos:k,vel:W,radius:h}:null);return}for(var I=0;I<R;I++){var p=I*3,N=I*1.37;if(v[p]+=Math.sin(Q*.4+N)*.008+Math.sin(Q*1.1+N*2.3)*.003,v[p+1]+=Math.cos(Q*.35+N*.7)*.008+Math.sin(Q*.9+N*1.5)*.004,v[p+2]+=Math.sin(Q*.25+N*1.1)*.004,v[p+1]-=_*.06,v[p]+=Math.sin(Q*.25+g[p+1]*.008)*$*.6,v[p+2]+=Math.cos(Q*.3+g[p]*.008)*$*.3,S&&le==="interactive"){var oe=g[p]-k.x,ae=g[p+1]-k.y,Ee=g[p+2]-k.z,me=oe*oe+ae*ae+Ee*Ee,we=h*h;if(me<we&&me>.25){var de=Math.sqrt(me),He=de/h,Ae=(I*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-He,1.5+Ae),zt=1+Math.min(W.length()*.12,1),lt=nt*ht*1.2*zt,We=1/de;v[p]+=oe*We*lt,v[p+1]+=ae*We*lt,v[p+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;v[p]+=W.x*nt*rt,v[p+1]+=W.y*nt*rt;var ot=nt*.15;v[p]+=(Ae-.5)*ot,v[p+1]+=((I*48271&65535)/65535-.5)*ot}}var Lt=U[p],Dt=U[p+1]+40,kt=U[p+2],ut=Lt-g[p],Ne=Dt-g[p+1],vt=kt-g[p+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Ut=(I*48271&65535)/65535,Sr=.003+Ut*.003,wr=1+Math.min(dt*.002,.5),It=Sr*wr;v[p]+=ut*It,v[p+1]+=Ne*It,v[p+2]+=vt*It;var Ar=(I*16807&65535)/65535,Ht=q*(.92+Ar*.06);v[p]*=Ht,v[p+1]*=Ht,v[p+2]*=Ht,g[p]+=v[p],g[p+1]+=v[p+1],g[p+2]+=v[p+2];var Cr=Math.sqrt(Math.pow(g[p]-U[p],2)+Math.pow(g[p+1]-U[p+1],2)+Math.pow(g[p+2]-U[p+2],2));te[I]=.15+.55*(1-Math.min(Cr*.005,1))+Math.sin(Q*1.5+I*.01)*.05}A.geometry.attributes.position.needsUpdate=!0,A.geometry.attributes.alpha.needsUpdate=!0,A.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),L=new THREE.Vector3;function ue(P,I){var p=a.domElement.getBoundingClientRect();if(!(p.width===0||p.height===0)&&(b.set((P-p.left)/p.width*2-1,-((I-p.top)/p.height)*2+1),G.setFromCamera(b,e),G.ray.intersectPlane(Z,L))){z.copy(k),A&&k.copy(L).applyMatrix4(K.copy(A.matrixWorld).invert()),W.subVectors(k,z);var N=W.length();N>15&&W.multiplyScalar(15/N)}}var Se=null;function Fe(){return Se||(Se=n.closest('[data-flip-element="target"]')||n),Se}function ye(P,I){var p=Fe().getBoundingClientRect();return P>=p.left&&P<=p.right&&I>=p.top&&I<=p.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function ke(P){if(V=P.clientX,j=P.clientY,t||le!=="interactive"){S=!1,k.set(9999,9999,0);return}var I=ye(P.clientX,P.clientY);if(I){S=!0,ue(P.clientX,P.clientY);var p=Fe().getBoundingClientRect(),N=Math.round(P.clientX-p.left),oe=Math.round(P.clientY-p.top);pe&&(pe.textContent="X: "+N+"PX    Y: "+oe+"PX")}else S=!1,k.set(9999,9999,0);D&&(f+=(P.clientX-F)*.005,y+=(P.clientY-x)*.005,y=Math.max(-Math.PI/2,Math.min(Math.PI/2,y)),F=P.clientX,x=P.clientY)}function Be(P){t||le!=="interactive"||ye(P.clientX,P.clientY)&&(D=!0,F=P.clientX,x=P.clientY)}function qe(){t||(D=!1,f=0,y=0,u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2))}window.addEventListener("mousemove",ke),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var P=4e3,I=new THREE.BufferGeometry,p=new Float32Array(P*3),N=new Float32Array(P*3),oe=0;oe<P;oe++){p[oe*3]=(Math.random()-.5)*2200,p[oe*3+1]=(Math.random()-.5)*1800,p[oe*3+2]=-200-Math.random()*1800;var ae=X[Math.floor(Math.random()*X.length)],Ee=.2+Math.random()*.3;N[oe*3]=ae.r*Ee,N[oe*3+1]=ae.g*Ee,N[oe*3+2]=ae.b*Ee}I.setAttribute("position",new THREE.BufferAttribute(p,3)),I.setAttribute("color",new THREE.BufferAttribute(N,3));var me=document.createElement("canvas");me.width=me.height=32;var we=me.getContext("2d"),de=we.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),we.fillStyle=de,we.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(I,He);return Ae.userData={positions:p,count:P},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var Ue=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var P=document.querySelector(".scaling-element-video");tt=P&&getComputedStyle(P).display!=="none"}if(!tt){le="spin";return}var I=window._flipProgress||0;I>.85?le="interactive":I>.7?le="transition":le="spin"}var ze="spin",Ie=!0,w=new IntersectionObserver(function(P){Ie=P[0].isIntersecting},{threshold:0});w.observe(n);var O=!1,m=null,ne=0;function re(){O=!0,clearTimeout(m),m=setTimeout(function(){O=!1},150);var P=yt();P.known&&(V=P.x,j=P.y);var I=ye(V,j);I?(S=!0,ue(V,j)):(S=!1,k.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ie){ne++;var P=Math.min(Ue.getDelta(),.05),I=Ue.elapsedTime;gt(),ze==="interactive"&&le!=="interactive"&&(S=!1,k.set(9999,9999,0),D=!1);var p=le==="transition"||le==="interactive";if(p&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!p&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),ze=le,S&&!ye(V,j)&&(S=!1,k.set(9999,9999,0)),le==="spin")u+=T*P,E+=(0-E)*.05;else if(le==="transition")u=u%(Math.PI*2),u>Math.PI&&(u-=Math.PI*2),u<-Math.PI&&(u+=Math.PI*2),u+=(0-u)*.025,E+=(0-E)*.025;else{var N=f-u;N=N%(Math.PI*2),N>Math.PI&&(N-=Math.PI*2),N<-Math.PI&&(N+=Math.PI*2),u+=N*.12,E+=(y-E)*.12}A&&(A.rotation.x=E,A.rotation.y=u,A.scale.setScalar(1),A.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(I*.2+ae)*.05,oe[ae*3]+=Math.cos(I*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-u*35*.35,he.position.y=E*28*.35,s.position.x=300+Math.sin(I*.3)*100,s.position.y=350+Math.cos(I*.2)*80,d.intensity=2+Math.sin(I*.5)*.4,l.intensity=.8+Math.sin(I*.4+1)*.3,!(t&&O&&ne%4!==0)&&(Ve(P),a.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",ke),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(m),w.disconnect(),r.traverse(function(P){P.geometry&&P.geometry.dispose()}),st("home",o),A=null}}function Rn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),a=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&s.set(i,{autoAlpha:1},0),a.length>=2){let d=new SplitText(a[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),c=new SplitText(a[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([d.chars,c.chars],{autoAlpha:0,yPercent:125}),gsap.set(a,{autoAlpha:1}),s.to(d.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(d.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(c.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(c.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Yt=.08,eo={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Fn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function zn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function to(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Ln(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var a=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",d=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,c=Fn[a]||Fn.right,l=eo[o.getAttribute("data-highlight-marker-reveal")]||null;l&&(d=l.bar);var f=o.closest("[data-cursor-label]"),u={timeline:null,scrollTrigger:null,split:null,listeners:[]},y=!1,E=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(D){u.timeline&&u.timeline.kill(),u.scrollTrigger&&u.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(z){z.remove()}),u.listeners.forEach(function(z){z.el.removeEventListener(z.type,z.fn)}),u.listeners=[],y=!1;var F=D.lines,x=gsap.timeline({paused:!0,onComplete:function(){y=!0}});if(F.forEach(function(z,W){gsap.set(z,{position:"relative",overflow:"hidden"});var S=to(d,c.origin);gsap.set(S,{[c.prop]:0}),z.appendChild(S),l&&(gsap.set(z,{zIndex:0,color:l.text}),gsap.set(S,{zIndex:-1})),x.to(S,{[c.prop]:1,duration:xe.duration,ease:xe.ease},W*Yt);var V=function(){y&&(gsap.to(S,{[c.prop]:0,duration:xe.duration,ease:xe.ease}),l&&gsap.to(z,{color:l.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){y&&(gsap.to(S,{[c.prop]:1,duration:xe.duration,ease:xe.ease}),l&&gsap.to(z,{color:l.text,duration:xe.duration,ease:xe.ease}))};!l&&e&&(z.addEventListener("mouseenter",V),z.addEventListener("mouseleave",j),u.listeners.push({el:z,type:"mouseenter",fn:V},{el:z,type:"mouseleave",fn:j}))}),u.timeline=x,f){x.kill();var T=o.querySelectorAll(".highlight-marker-bar");gsap.set(F,{clipPath:zn(a,0)});var b=function(z){gsap.to(T,{[c.prop]:z,duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0}),gsap.to(F,{clipPath:zn(a,z),duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0})},G=function(){b(1)},h=function(){b(0)};f.addEventListener("cursorlabel:enter",G),f.addEventListener("cursorlabel:leave",h),u.listeners.push({el:f,type:"cursorlabel:enter",fn:G},{el:f,type:"cursorlabel:leave",fn:h});return}var k=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){x.play()}});u.scrollTrigger=k}});u.split=E,r.push(u)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(a){a.el.removeEventListener(a.type,a.fn)}),o.split&&o.split.revert()})}}function Dn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let a=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=n.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),d=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),c=null,l=f=>{s(f.clientX),d(f.clientY)};return window.addEventListener("pointermove",l,{passive:!0}),i.forEach(f=>{f.addEventListener("mouseenter",()=>{c&&clearTimeout(c);let u=f.getAttribute("data-cursor-marquee-text")||"",y=(u.length||1)/e;a.forEach(E=>{E.textContent=u,E.style.animationPlayState="running",E.style.animationDuration=y+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),f.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),c&&clearTimeout(c),c=setTimeout(()=>{a.forEach(u=>{u.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",l),clearTimeout(c),gsap.killTweensOf(o)}}function kn(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let a=o.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(a=>{let i=a.target;a.isIntersecting?r(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Un(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,d){let c=d+1;if(c<t.length){let l=t[c],f=l.getBoundingClientRect(),u=s.getBoundingClientRect(),y=f.top+window.pageYOffset+l.offsetHeight/2,E=u.top+window.pageYOffset+s.offsetHeight/2,D=y-E;e.add(Flip.fit(r,l,{duration:D,ease:"none"}))}})}o();let a,i=function(){clearTimeout(a),!Vt()&&(a=setTimeout(function(){Vt()||o()},100))};return window.addEventListener("resize",i),function(){clearTimeout(a),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var no="150%";function ro(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let a=document.createElementNS("http://www.w3.org/2000/svg","tspan");a.textContent=o,r.append(a),t.push(a)}}),t}var St=new WeakMap;function In(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(a){return Array.from(a.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=r.map(ro);return o.forEach(function(a){gsap.set(a,{fillOpacity:0})}),St.set(n,{wrap:t,lines:r,lineChars:o}),function(){St.delete(n),r.forEach(function(a,i){a.querySelectorAll("textPath").forEach(function(s,d){s.textContent=e[i][d]})})}}function Hn(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function _n(n,t){let r=St.get(n);return r&&t.contains(r.wrap)?Hn(r,gsap.timeline()):null}function On(n){let t=St.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=Hn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+no,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Ce=170,Ct=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],$t="sine.inOut",oo=.25,wt={duration:510,stagger:40},jt=[{at:510,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],At={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},ao=100,io=1190,Bn="http://www.w3.org/2000/svg",Kt=new WeakMap;function qn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=function(c){let l=document.createElementNS(Bn,"svg");return l.setAttribute("viewBox","0 0 1360 680"),l.setAttribute("aria-hidden","true"),l.setAttribute("preserveAspectRatio","none"),l.setAttribute("shape-rendering","crispEdges"),l.setAttribute("fill","currentColor"),l.style.cssText=c,r.appendChild(l),l},o=e("display:block;width:100%;height:100%"),a=e("display:block;position:absolute;inset:0;width:100%;height:100%"),i=Ct.map(function([,c]){let l=document.createElementNS(Bn,"rect");return l.setAttribute("x",c[0]*Ce),l.setAttribute("y",-Ce),l.setAttribute("width",Ce),l.setAttribute("height",Ce),(c.length===2?a:o).appendChild(l),l}),s=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(c){return SplitText.create(c,{type:"lines",mask:"lines",aria:"none"})}),d=s.flatMap(function(c){return c.lines});return gsap.set(d,{yPercent:110}),Kt.set(n,{wrap:t,stage:r,main:o,oPart:a,blocks:i,omLines:d}),function(){Kt.delete(n),o.remove(),a.remove(),s.forEach(function(c){c.revert()})}}function Gn(n){let t=Kt.get(n);if(!t)return function(){};let r=gsap.context(function(){let e=function(){return t.stage.clientWidth/1360},o=function(){let b=document.querySelector("[data-menu-status]"),G=b?b.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.wrap.offsetHeight,G)},a=function(){return Math.ceil(o()+t.stage.getBoundingClientRect().height)},i=Ce,s=gsap.timeline({paused:!0});jt.slice(1).forEach(function(b,G){let h=G+1;Ct.forEach(function([,k],z){if(k.length<h+2||k[h]===k[h+1])return;let[W,S]=b.cols[k[h+1]];s.fromTo(t.blocks[z],{attr:{x:k[h]*Ce}},{attr:{x:k[h+1]*Ce},duration:S,ease:$t,immediateRender:!1},i+b.at+W)})});let d=s.duration(),c={v:0},l=function(){let b=t.stage.clientWidth,G=t.stage.clientHeight,h=b*.75,k=G*.5,z=c.v*Math.hypot(h,k)*1.01;t.main.style.clipPath=z>0?'path(evenodd, "M0 0H'+b+"V"+G+"H0Z M"+(h-z).toFixed(2)+" "+k+" a"+z.toFixed(2)+" "+z.toFixed(2)+" 0 1 0 "+(2*z).toFixed(2)+" 0 a"+z.toFixed(2)+" "+z.toFixed(2)+" 0 1 0 "+(-2*z).toFixed(2)+' 0Z")':""};s.fromTo(c,{v:0},{v:1,duration:At.duration,ease:At.ease,immediateRender:!1,onUpdate:l},d),t.omLines.length&&s.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},d+pt.at*At.duration);let f=d-i+pt.at*At.duration+ao,u=_n(n,t.wrap);u&&u.pause();let y=function(){return io*e()},E=function(){return y()+a()},D=function(){let b=E()+(s.duration()-i)*e();return u?Math.max(b,E()+f*e()+1.5*window.innerHeight):b},F=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+o()+"px)"},end:function(){return"+="+D()},pin:!0}),x=function(b){return function(){return F.start+b()}};[0,1,2,3].forEach(function(b){let G=gsap.timeline({scrollTrigger:{trigger:t.wrap,start:function(){return F.start-oo*window.innerHeight+b*wt.stagger*e()},end:x(function(){return(b*wt.stagger+wt.duration-3*wt.stagger)*e()}),scrub:!0}});Ct.forEach(function([h,k],z){k[0]===b&&G.fromTo(t.blocks[z],{attr:{y:-Ce}},{attr:{y:h*Ce},duration:1,ease:$t,immediateRender:!1},0)})});let T=gsap.timeline();Ct.forEach(function([,b],G){if(b[0]===b[1])return;let[h,k]=jt[0].cols[b[1]];T.fromTo(t.blocks[G],{attr:{x:b[0]*Ce}},{attr:{x:b[1]*Ce},duration:k,ease:$t,immediateRender:!1},jt[0].at+h)}),ScrollTrigger.create({animation:T,trigger:t.wrap,start:function(){return F.start},end:x(function(){return T.duration()*e()}),scrub:!0}),gsap.fromTo(t.oPart,{y:0},{y:function(){return-a()},ease:"none",snap:{y:1},force3D:!1,immediateRender:!1,scrollTrigger:{trigger:t.wrap,start:x(y),end:x(E),scrub:!0,invalidateOnRefresh:!0}}),ScrollTrigger.create({animation:s,trigger:t.wrap,start:x(function(){return E()-i*e()}),end:x(function(){return E()+(s.duration()-i)*e()}),scrub:!0,onRefresh:l}),u&&ScrollTrigger.create({animation:u,trigger:t.wrap,start:x(function(){return E()+f*e()}),end:x(function(){return E()+f*e()+1.5*window.innerHeight}),scrub:!0})});return function(){r.revert()}}var Te=1920,Me=1080,Zt="#E5E5E5",Jt="#000000",Wn="http://www.w3.org/2000/svg";function Nn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Wn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,U)=>{let C=document.createElementNS(Wn,v);return C.setAttribute("fill",U),r.appendChild(C),C},o=e("polygon",Zt),a=e("polygon",Jt),i=e("rect",Jt),s=e("rect",Zt),d=e("rect",Zt),c=e("rect",Jt);[i,s,d,c].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let l=(v,U,C,ee,te)=>{v.setAttribute("x",U),v.setAttribute("y",C),v.setAttribute("width",Math.max(0,ee)),v.setAttribute("height",Math.max(0,te))},f={x:Te*(2/3),y:Me*(1/3)},u=.1,y=.9,E={x:f.x,y:f.y},D={x:f.x,y:f.y},F={x:f.x,y:f.y},x=!1,T=()=>gsap.to(F,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:T}),b=()=>gsap.to(F,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:b});T(),b();function G(){let v=gsap.utils.clamp(Te*u,Te*y,E.x),U=Te-v,C=gsap.utils.clamp(Me*u,Me*y,E.y),ee=Me-C;o.setAttribute("points",`0,${C} ${v},0 ${Te},${C} ${Te},${Me} 0,${Me}`),a.setAttribute("points",`${Te},${C} ${v},0 ${v},${C}`),l(i,0,C,v,ee);let te=v*.25,R=ee*(2/3);l(s,v/2-te/2,C+ee-R,te,R),l(d,v,C,U,ee);let H=U*.5,M=ee/3;l(c,v+U/2-H/2,C+ee/2-M/2,H,M)}let h=.1,k=.03;function z(){let U=1-Math.pow(1-(x?h:k),gsap.ticker.deltaRatio(60)),C=x?D:F;E.x+=(C.x-E.x)*U,E.y+=(C.y-E.y)*U,G()}let W=(v,U)=>{let C=t.getBoundingClientRect();!C.width||!C.height||(D.x=gsap.utils.clamp(0,Te,(v-C.left)/C.width*Te),D.y=gsap.utils.clamp(0,Me,(U-C.top)/C.height*Me),x=!0)},S=()=>{x=!1},V=(v,U)=>{let C=t.getBoundingClientRect();v>=C.left&&v<=C.right&&U>=C.top&&U<=C.bottom?W(v,U):S()},B=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(V):null,_=v=>{let U=v.touches[0];U&&W(U.clientX,U.clientY)},q={passive:!0};t.addEventListener("touchstart",_,q),t.addEventListener("touchmove",_,q),t.addEventListener("touchend",S,q),t.addEventListener("touchcancel",S,q);let $=!1,Y=()=>{$||($=!0,gsap.ticker.add(z))},A=()=>{$&&($=!1,gsap.ticker.remove(z))},g=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?Y():A()});return G(),Y(),function(){A(),g.kill(),gsap.killTweensOf(F),B&&B(),t.removeEventListener("touchstart",_,q),t.removeEventListener("touchmove",_,q),t.removeEventListener("touchend",S,q),t.removeEventListener("touchcancel",S,q),r.remove()}}var so="http://www.w3.org/2000/svg";var co=4.1343749999999995,lo="#AFAFAF",uo="#000000",vo=5e3,fo=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],po=0,Xn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(so,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function Yn(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++po;e.setAttribute("data-pulse-dots-paused","");let a=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});a.style.setProperty("--pd-step",`${31.5}px`);let i=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:co.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(i);let d=De("rect",{width:1e3,height:1e3,fill:lo}),c=De("g",{filter:`url(#${o})`,fill:uo});for(let f=0;f<20;f++)for(let u=0;u<20;u++){if(!Xn(u,f))continue;let y=fo.filter(T=>Xn(u+T.dx,f+T.dy)),E=y[Math.floor(Math.random()*y.length)],D=185+u*31.5+27.5625/2,F=185+f*31.5+27.5625/2,x=De("g",{transform:`rotate(${E.deg} ${D} ${F})`});x.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*vo)}ms`),x.append(De("circle",{class:"pulse-dots__dot is--first",cx:D,cy:F,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:D,cy:F,r:27.5625/2})),c.appendChild(x)}a.append(s,d,c),e.appendChild(a);let l=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:f=>e.toggleAttribute("data-pulse-dots-paused",!f.isActive)});e.toggleAttribute("data-pulse-dots-paused",!l.isActive),r.push(()=>{l.kill(),e.removeAttribute("data-pulse-dots-paused"),a.remove()})}),()=>r.forEach(e=>e())}var Mt=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,$n=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uTextureMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = (uTextureMatrix * vec4(aTextureCoord, 0.0, 1.0)).xy;
}`,jn=`#version 300 es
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
}`,Kn=[`#version 300 es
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
}`],Zn=`#version 300 es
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
}`,Jn=`#version 300 es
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
}fragColor = color;}`,Qn=`#version 300 es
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
}`,er=[`#version 300 es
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
fragColor = color;}`],tr=[`#version 300 es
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
}`],nr=`#version 300 es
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
}`;var Qt=60,go=1.5,ho=1,rr=150,en=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function or(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),a=e.getExtension("KHR_parallel_shader_compile");function i(R,H){let M=e.createShader(R);return e.shaderSource(M,H),e.compileShader(M),M}let s=[];function d(R,H=$n){let M=e.createProgram(),J=i(e.VERTEX_SHADER,H),Q=i(e.FRAGMENT_SHADER,R);e.attachShader(M,J),e.attachShader(M,Q),e.bindAttribLocation(M,0,"aVertexPosition"),e.bindAttribLocation(M,1,"aTextureCoord"),e.linkProgram(M);let se={p:M,v:J,f:Q,loc:{}};return s.push(se),se}function c(R){let{p:H,v:M,f:J}=R;e.getProgramParameter(H,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(H),e.getShaderInfoLog(M),e.getShaderInfoLog(J));let Q=e.getProgramParameter(H,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let X=e.getActiveUniform(H,se);R.loc[X.name]=e.getUniformLocation(H,X.name)}e.deleteShader(M),e.deleteShader(J)}let l={bg:d(jn,Mt),shapes:Kn.map(R=>d(R,Zn)),trailSim:d(Qn,Mt),trail:d(Jn),blur:er.map(R=>d(R)),bloom:tr.map(R=>d(R)),gmap:d(nr,Mt)},f=e.createVertexArray();e.bindVertexArray(f);let u=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,u),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let y=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,y),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let E=[];function D(R,H,M=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),M&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,R,H,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,R,H,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:R,h:H};return E.push(se),se}function F(){E.forEach(R=>{e.deleteTexture(R.tex),e.deleteFramebuffer(R.fb)}),E.length=0}function x(R,H,M,J){e.useProgram(R.p);let Q=H?H.w:r.width,se=H?H.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,H?H.fb:null),e.viewport(0,0,Q,se);let X=R.loc;X.uMVMatrix&&e.uniformMatrix4fv(X.uMVMatrix,!1,en),X.uPMatrix&&e.uniformMatrix4fv(X.uPMatrix,!1,en),X.uTextureMatrix&&e.uniformMatrix4fv(X.uTextureMatrix,!1,en),X.uResolution&&e.uniform2f(X.uResolution,Q,se),X.uArtboardResolution&&e.uniform2f(X.uArtboardResolution,1920,1920),X.uAspectRatio&&e.uniform1f(X.uAspectRatio,1),X.uMousePos&&e.uniform2f(X.uMousePos,T.x,T.y),X.uIsMask&&e.uniform1i(X.uIsMask,0),X.uParentTrackMouse&&e.uniform1f(X.uParentTrackMouse,0);let Pe=0;Object.keys(M).forEach(fe=>{X[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,M[fe].tex),e.uniform1i(X[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!X[fe])return;let Re=J[fe];Array.isArray(Re)?e.uniform2f(X[fe],Re[0],Re[1]):e.uniform1f(X[fe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let T={x:.5,y:.5},b={x:.5,y:.5},G=0,h=null,k=0;function z(){F();let R=Math.min(go,window.devicePixelRatio||1),H=Math.max(1,Math.round(t.clientWidth*R)),M=Math.max(1,Math.round(t.clientHeight*R));r.width=H,r.height=M;let J=X=>[Math.max(1,Math.round(H*X)),Math.max(1,Math.round(M*X))];h={a:D(H,M),b:D(H,M),pp:[D(...J(.5),!0),D(...J(.5),!0)],trail:D(H,M),blur1:D(...J(1)),blur2:D(...J(1)),blur3:D(...J(1)),blur4:D(...J(1)),bth:D(...J(1)),bd1:D(...J(1)),bd2:D(...J(1)),bs1:D(...J(1)),bs2:D(...J(1)),bloom:D(H,M)},x(l.bg,h.a,{});let Q=h.a,se=h.b;l.shapes.forEach(X=>{x(X,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),h.base=Q,k=0}function W(){if(!h)return;let R=h.pp[k],H=h.pp[1-k];x(l.trailSim,H,{uPingPongTexture:R},{uTime:G,uPreviousMousePos:[b.x,b.y]}),k=1-k,x(l.trail,h.trail,{uTexture:h.base,uPingPongTexture:H}),x(l.blur[0],h.blur1,{uTexture:h.trail}),x(l.blur[1],h.blur2,{uTexture:h.blur1}),x(l.blur[2],h.blur3,{uTexture:h.blur2}),x(l.blur[3],h.blur4,{uTexture:h.blur3});let M=h.blur4;x(l.bloom[0],h.bth,{uTexture:M}),x(l.bloom[1],h.bd1,{uTexture:h.bth}),x(l.bloom[2],h.bd2,{uTexture:h.bd1,uBgTexture:M}),x(l.bloom[3],h.bs1,{uTexture:h.bd2}),x(l.bloom[4],h.bs2,{uTexture:h.bs1,uBgTexture:M}),x(l.bloom[5],h.bloom,{uTexture:h.bs2,uBgTexture:M}),x(l.gmap,null,{uTexture:h.bloom},{uTime:0}),b.x=T.x,b.y=T.y}let S=rr,j=_e((R,H)=>{let M=r.getBoundingClientRect();!M.width||!M.height||(T.x=(R-M.left)/M.width,T.y=1-(H-M.top)/M.height,S=0,Y())}),B=null,_=0,q=!1;function $(R){if(!q||S>=rr){B=null;return}if(B=requestAnimationFrame($),R-_<1e3/Qt-1)return;let H=_?Math.min(R-_,100):1e3/Qt;_=R,G+=ho*(H/(1e3/Qt)),W(),S++}function Y(){U&&q&&!B&&(b.x=T.x,b.y=T.y,_=0,B=requestAnimationFrame($))}let A=new IntersectionObserver(([R])=>{q=R.isIntersecting,q?Y():B&&(cancelAnimationFrame(B),B=null)});A.observe(t);let g=null,v=new ResizeObserver(()=>{clearTimeout(g),g=setTimeout(()=>{U&&(z(),W())},60)});v.observe(t);let U=!1,C=null;function ee(){C=null,s.forEach(c),U=!0,z(),W()}function te(){s.every(R=>e.getProgramParameter(R.p,a.COMPLETION_STATUS_KHR))?ee():C=requestAnimationFrame(te)}return a?C=requestAnimationFrame(te):ee(),function(){C&&cancelAnimationFrame(C),B&&cancelAnimationFrame(B),B=null,clearTimeout(g),A.disconnect(),v.disconnect(),j(),F(),s.forEach(M=>e.deleteProgram(M.p)),e.deleteBuffer(u),e.deleteBuffer(y),e.deleteVertexArray(f);let H=e.getExtension("WEBGL_lose_context");H&&H.loseContext(),r.remove()}}var xo="#BBC0C8",bo="#FFFFFF";var tn='"Suisseintl Book", Arial, sans-serif';var ar=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],Po=3,yo=1.325,mt=5,Eo=.4,ir=20,To=2;function sr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=a=>{let i=(a%mt+mt)%mt/mt;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(a=>{let i=(a.getAttribute("data-text")||"").trim();if(!i)return;let s=Array.from(Array(Po).fill(i).join(" ").toUpperCase()),d=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=document.createElement("canvas");c.setAttribute("aria-hidden","true"),Object.assign(c.style,{display:"block",width:"100%",height:"100%"}),a.appendChild(c);let l=c.getContext("2d"),f=[],u=0,y=new Map,E=2;function D(){l.font=`24px ${tn}`,f=s.map(_=>l.measureText(_).width),u=(3363-f.reduce((_,q)=>_+q,0))/(s.length-1)}let F=null;function x(){y=new Map,l.font=`24px ${tn}`;let B=24,_=24*.35,q=[...new Set(s)].filter(g=>g!==" ").map(g=>({ch:g,w:l.measureText(g).width})),$=Math.ceil((B+_+E*2)*T),Y=0;q.forEach(g=>{g.sx=Y,g.sw=Math.ceil((g.w+E*2)*T),Y+=g.sw+2}),F=document.createElement("canvas"),F.width=Math.max(1,Y),F.height=Math.max(1,$);let A=F.getContext("2d");A.font=`${24*T}px ${tn}`,A.fillStyle=bo,A.textBaseline="alphabetic",q.forEach(g=>{A.fillText(g.ch,g.sx+E*T,(E+B)*T),y.set(g.ch,{sx:g.sx,sw:g.sw,x:-g.w/2-E,y:-B-E,w:g.sw/T,h:$/T})})}let T=1;function b(){let B=Math.min(To,window.devicePixelRatio||1),_=a.clientWidth;c.width=Math.max(1,Math.round(_*B)),c.height=Math.max(1,Math.round(a.clientHeight*B)),T=c.width/1920}let G=0;function h(){l.setTransform(1,0,0,1,0,0),l.fillStyle=xo,l.fillRect(0,0,c.width,c.height);let B=d?0:e(G%ir/ir)*Math.PI*2;ar.forEach((_,q)=>{let $=ar.length-1-q,Y=d?0:o(G-mt+$*Eo),A=u+Y*yo*24,g=2*Math.PI*_.r,v=_.start*Math.PI/180+B,U=0;for(let C=0;C<s.length;C++){let ee=f[C];if(U+ee>g)break;let te=y.get(s[C]);if(te){let R=v+(U+ee/2)/_.r,H=Math.cos(R),M=Math.sin(R);l.setTransform(-M*T,H*T,-H*T,-M*T,(960+_.r*H)*T,(960+_.r*M)*T),l.drawImage(F,te.sx,0,te.sw,F.height,te.x,te.y,te.w,te.h)}U+=ee+A}})}let k=(B,_)=>{G+=_/1e3,h()},z=!1,W=()=>{!z&&!d&&(z=!0,gsap.ticker.add(k))},S=()=>{z&&(z=!1,gsap.ticker.remove(k))},V=new ResizeObserver(()=>{b(),x(),h()});V.observe(a),b(),D(),x(),h(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{D(),x(),h()});let j=ScrollTrigger.create({trigger:a,start:"top bottom",end:"bottom top",onToggle:B=>B.isActive?W():S()});j.isActive&&W(),r.push(()=>{S(),j.kill(),V.disconnect(),c.remove()})}),()=>r.forEach(a=>a())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},cr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},So=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return cr(t)*(1-e)+cr(t+1)*e};function lr(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],a=null,i=0,s=18,d=0,c=0,l=0,f=-1e5,u=-1e5,y=!1,E=!1;function D(){a&&a.revert(),t.textContent="";let S=getComputedStyle(t);i=parseFloat(S.paddingTop),s=parseFloat(S.lineHeight),d=t.offsetHeight;let V=Math.max(1,Math.floor((d-i-parseFloat(S.paddingBottom))/s)),j=document.createDocumentFragment();for(let B=0;B<V;B++){let _=document.createElement("div");_.className="type-field__row",_.textContent=r,j.appendChild(_)}t.appendChild(j),t.setAttribute("aria-hidden","true"),a=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((B,_)=>({chars:B.querySelectorAll(".type-field__char"),cur:o[_]?o[_].cur:0,drawn:0}))}})}function F(S){let V=Math.max(0,Math.min(S.chars.length,Math.round(S.cur)));if(V===S.drawn)return;let j=Math.min(V,S.drawn),B=Math.max(V,S.drawn);for(let _=j;_<B;_++)S.chars[_].style.visibility=_<V?"visible":"hidden";S.drawn=V}function x(S,V){if(!o.length)return;let j=Math.min(V,50)/16.667,B=g=>1-Math.pow(1-g,j),_=ve.scroll,q=Math.min(Math.max(c-_,0),l-_-d);u+=(f-q-i-u)*B(Ze.followEase);let $=Math.floor(u/s),Y=_*.004,A=y&&f>=c-_&&f<=l-_;for(let g=0;g<o.length;g++){let v=o[g],U=v.chars.length,C=Math.abs(g-$),ee=0;if(A){if(C===0)ee=U;else if(C<=Ze.radius){let te=1-C/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*So(g*1.3+Y)))*(U-1)}}v.cur+=(ee-v.cur)*B(Ze.ease),F(v)}}function T(){E||(gsap.ticker.add(x),E=!0)}function b(){E&&(gsap.ticker.remove(x),E=!1)}let G=_e((S,V)=>{u<-1e4&&(u=V),f=V,y=!0}),h=()=>{y=!1};document.documentElement.addEventListener("mouseleave",h),D();let k=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(S){c=S.start+window.innerHeight,l=S.end},onToggle(S){S.isActive?T():b()}});k.isActive&&T();let z,W=()=>{clearTimeout(z),z=setTimeout(()=>{Math.floor((t.offsetHeight-i-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(D(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",W),function(){b(),clearTimeout(z),G(),document.documentElement.removeEventListener("mouseleave",h),window.removeEventListener("resize",W),k.kill(),a&&a.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var ur={duration:.5,ease:"power3"};function vr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let a=gsap.quickTo(o,"x",ur),i=gsap.quickTo(o,"y",ur),s=0,d=0,c=!1,l=new ResizeObserver(()=>{s=o.offsetWidth,d=o.offsetHeight});l.observe(o),s=o.offsetWidth,d=o.offsetHeight;let u=_e((E,D)=>{let F=e.getBoundingClientRect();if(!(E>=F.left&&E<=F.right&&D>=F.top&&D<=F.bottom)){c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let T=gsap.utils.clamp(0,Math.max(0,F.width-s),E-F.left-s/2),b=gsap.utils.clamp(0,Math.max(0,F.height-d),D-F.top-d/2);if(!c){c=!0,a(T,T),i(b,b),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}a(T),i(b)}),y=()=>{c&&(c=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",y),r.push(()=>{u(),document.documentElement.removeEventListener("mouseleave",y),l.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var wo=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Ao=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Co="#FFFFFF";var dr="power3.out";function fr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],a=[],i=[];function s(){if(a.length&&a[0].isConnected)return;let f=e.querySelectorAll(":scope > div > div");o=(f.length?[...f]:[e]).map(y=>SplitText.create(y,{type:"chars",aria:"none"})),a=o.flatMap(y=>y.chars),i=f.length?[...e.children].map(y=>({el:y,overflow:y.style.overflow})):[],a.forEach(y=>{y.dataset.orig=y.textContent})}function d(f){f.textContent=f.dataset.orig,f.style.border=""}let c=()=>{s(),i.forEach(u=>{u.el.style.overflow="visible"});let f=(a.length-1)/2;a.forEach((u,y)=>{gsap.to(u,{color:Co,ease:dr,duration:.3,delay:Math.abs(y-f)*.03,overwrite:"auto",onStart:()=>{let E=gsap.utils.random(["0","1"]),D=gsap.utils.random(["0","1","2"]);E==1&&(u.textContent=gsap.utils.random(Ao)),D==1&&(u.style.border=`1px solid ${gsap.utils.random(wo)}`)}})})},l=()=>{if(!a.length)return;let f=getComputedStyle(e).color,u=(a.length-1)/2;i.forEach(y=>{y.el.style.overflow=y.overflow}),a.forEach((y,E)=>{gsap.to(y,{color:f,ease:dr,duration:.3,delay:Math.abs(E-u)*.03,overwrite:"auto",onStart:()=>d(y)})})};e.addEventListener("mouseenter",c),e.addEventListener("mouseleave",l),r.push(()=>{e.removeEventListener("mouseenter",c),e.removeEventListener("mouseleave",l),gsap.killTweensOf(a),o.forEach(f=>f.revert()),o=[],a=[],i=[]})}),()=>r.forEach(e=>e())}var mr="http://www.w3.org/2000/svg";var Mo=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],gr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Ro=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}];function pr(n,t,r){let e=document.createElementNS(mr,"rect");return e.setAttribute("x",t),e.setAttribute("y",r),e.setAttribute("width",170),e.setAttribute("height",170),n.appendChild(e),e}function hr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=[];return t.forEach(function(e){let o=e.firstChild,a=function(d){let c=document.createElementNS(mr,"svg");return c.setAttribute("viewBox","0 0 1360 680"),c.setAttribute("aria-hidden","true"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("shape-rendering","crispEdges"),c.setAttribute("fill","currentColor"),c.style.cssText=d,e.insertBefore(c,o),r.push(c),c},i=a("display:block;width:100%;height:100%"),s=a("display:block;position:absolute;inset:0;width:100%;height:100%");gr.forEach(function([d,c]){pr(i,c[0]*170,d*170)}),Mo.forEach(function([d,c]){pr(s,d*170,c*170)}),i.setAttribute("data-info-logo-m",""),s.setAttribute("data-info-logo-o","")}),function(){r.forEach(function(e){e.remove()})}}function xr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(Fo)}),function(){r.revert()}}function Fo(n){let t=n.parentElement,r=n.querySelector("[data-info-logo-o]"),e=Array.from(n.querySelectorAll("[data-info-logo-m] rect")),o=Array.from(n.querySelectorAll("[data-info-logo-layer]"));function a(){return n.offsetWidth/1360}function i(){let l=document.querySelector("[data-menu-status]"),f=l?l.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.offsetHeight,f)}function s(){let l=n.getBoundingClientRect(),f=t.getBoundingClientRect();return Math.ceil(i()+(l.bottom-f.top))}let d=gsap.timeline({paused:!0});if(Ro.forEach(function(l,f){gr.forEach(function([,u],y){if(u[f]===u[f+1])return;let[E,D]=l[u[f+1]];d.fromTo(e[y],{attr:{x:u[f]*170}},{attr:{x:u[f+1]*170},duration:D,ease:"sine.inOut",immediateRender:!1},E)})}),o.length){let l=d.duration();o.forEach(function(f,u){d.set(f,{visibility:"visible"},l+(1+1*u)*170)}),d.to({},{duration:340},">")}let c=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+i()+"px)"},end:function(){return"+="+(s()+d.duration()*a())},pin:!0});gsap.fromTo(r,{y:0},{y:function(){return-s()},ease:"none",snap:{y:1},force3D:!1,scrollTrigger:{trigger:t,start:function(){return c.start},end:function(){return c.start+s()},scrub:!0,invalidateOnRefresh:!0}}),ScrollTrigger.create({animation:d,trigger:t,start:function(){return c.start+s()},end:function(){return c.start+s()+d.duration()*a()},scrub:!0})}function nn(n,t){let r=null;ie(Cn(n)),ie(Nn(n)),ie(fr(n)),ie(qn(n)),ie(In(n)),ie(hr(n)),ie(Mn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Rn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Ln(n)),ie(Dn(n)),ie(Pt(n)),bt(n),ie(kn(n)),r}function Rt(n){if(ie(Gn(n)),ie(xr(n)),ie(On(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Un(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>lr(n))),ie(vr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>Yn(n))),ie(or(n)),ie(sr(n)),ScrollTrigger.sort()}var zo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ft(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(r,{autoAlpha:1});var i=zo[e],s={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(a[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var Tr=Ur(br());var Pr=window.matchMedia("(prefers-reduced-motion: reduce)"),an=.9;function yr(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(Pr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:an,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:an,ease:Le},0),e.set(r,{autoAlpha:0}),e}function sn(n,t,r="100vh"){let e=gsap.timeline();return Pr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:an,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function cn(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let a=sn(n,t,r);return document.documentElement.classList.add("is--entered"),a.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,ln=!1;function un(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function Lo(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Er={sync:!0,beforeLeave(n){ln=qt({keepCurtain:!0}),ve.stop(),Je||(Je=Bt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Bt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),gn(),nn(n.next.container,!1)},leave(n){return yr(n.current.container,n.next.container)},enter(n){return ln&&(fn(),ln=!1),ie(Ft(n.next.container)),sn(n.next.container,un)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){hn(n),Rt(n.next.container),ve.start(),ScrollTrigger.refresh(),Lo(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(Tr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Er,once(n){let t=document.querySelector("[data-menu-status]");pn(),mn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=nn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Ft(r)),cn(r,function(a){un(a),Rt(a),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Ft(r)),cn(r,function(o){un(o),Rt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Er}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();

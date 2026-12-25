(()=>{var Rr=Object.create;var vn=Object.defineProperty;var Fr=Object.getOwnPropertyDescriptor;var zr=Object.getOwnPropertyNames;var Lr=Object.getPrototypeOf,Dr=Object.prototype.hasOwnProperty;var kr=(n,t)=>()=>(t||n((t={exports:{}}).exports,t),t.exports);var Ur=(n,t,r,e)=>{if(t&&typeof t=="object"||typeof t=="function")for(let o of zr(t))!Dr.call(n,o)&&o!==r&&vn(n,o,{get:()=>t[o],enumerable:!(e=Fr(t,o))||e.enumerable});return n};var Ir=(n,t,r)=>(r=n!=null?Rr(Lr(n)):{},Ur(t||!n||!n.__esModule?vn(r,"default",{value:n,enumerable:!0}):r,n));var Pr=kr((rn,on)=>{(function(n,t){typeof rn=="object"&&typeof on!="undefined"?on.exports=t():typeof define=="function"&&define.amd?define(t):(n||self).barbaPrefetch=t()})(rn,function(){var n=window.requestIdleCallback||function(t){var r=Date.now();return setTimeout(function(){t({didTimeout:!1,timeRemaining:function(){return Math.max(0,50-(Date.now()-r))}})},1)};return new((function(){function t(){this.name="@barba/prefetch",this.version="2.2.0",this.barba=void 0,this.logger=void 0,this.observer=void 0,this.root=void 0,this.timeout=void 0,this.limit=void 0,this.toPrefetch=new Set}var r=t.prototype;return r.install=function(e,o){var a=o===void 0?{}:o,i=a.root,s=i===void 0?document.body:i,u=a.timeout,l=u===void 0?2e3:u,d=a.limit,f=d===void 0?0:d;this.logger=new e.Logger(this.name),this.logger.info(this.version),this.barba=e,this.root=s,this.timeout=l,this.limit=f},r.init=function(){var e=this;this.barba.prefetchIgnore?this.logger.warn("barba.prefetchIgnore is enabled"):this.barba.cacheIgnore?this.logger.warn("barba.cacheIgnore is enabled"):(this.observer=new IntersectionObserver(function(o){o.forEach(function(a){if(a.isIntersecting){var i=a.target,s=e.barba.url.getAbsoluteHref(e.barba.dom.getHref(i));e.toPrefetch.has(s)&&(e.observer.unobserve(i),e.barba.cache.has(s)?e.barba.cache.update(s,{action:"prefetch"}):e.barba.cache.set(s,e.barba.request(s,e.barba.timeout,e.barba.onRequestError.bind(e.barba,"barba"),e.barba.cache,e.barba.headers).catch(function(u){e.logger.error(u)}),"prefetch","pending"))}})}),this.observe(),this.barba.hooks.after(this.observe,this))},r.observe=function(){var e=this;n(function(){var o=Array.from(e.root.querySelectorAll("a"));e.limit>0&&(o=o.slice(0,e.limit)),o.forEach(function(a){var i=a,s=e.barba.dom.getHref(i);e.barba.cache.has(s)||e.barba.prevent.checkHref(s)||e.barba.prevent.checkLink(i,{},s)||(e.observer.observe(a),e.toPrefetch.add(s))})},{timeout:this.timeout})},t})())})});gsap.registerPlugin(ScrollTrigger,Flip,SplitText,CustomEase);CustomEase.create("loader","0.65, 0.01, 0.05, 0.99");CustomEase.create("osmo","0.625, 0.05, 0, 1");ScrollTrigger.config({ignoreMobileResize:!0});var ve=new Lenis({lerp:.08,wheelMultiplier:1});ve.on("scroll",ScrollTrigger.update);gsap.ticker.add(n=>{ve.raf(n*1e3)});gsap.ticker.lagSmoothing(0);var _t=[],Ot=!1;function Vt(){return Ot}function ie(n){typeof n=="function"&&_t.push(n)}function Bt(){let n=_t,t=ScrollTrigger.getAll();return _t=[],Ot=!0,function(){n.forEach(function(e){try{e()}catch(o){console.error(o)}}),t.forEach(function(e){e.kill()}),window._flipProgress=0,Ot=!1}}var Hr="0.7, 0.05, 0.13, 1";CustomEase.create("parallax",Hr);var Le="parallax",xt=.8;var _r="polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",dn="polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",Xe=null,qt=function(){return!1};function fn(){Xe&&gsap.timeline().to(Xe,{clipPath:dn,duration:.9,ease:Le,overwrite:!0},0).fromTo(Xe,{filter:"brightness(1)"},{filter:"brightness("+(1-xt)+")",duration:.9,ease:Le},0).set(Xe,{clearProps:"filter"})}function pn(){let n=document.querySelector("[data-menu-button]"),t=document.querySelector("[data-menu-status]");if(!n||!t)return;Xe=t.querySelector(".nav-bg"),n.setAttribute("aria-expanded","false"),n.setAttribute("aria-controls","mobile-navigation"),t.setAttribute("id","mobile-navigation"),t.setAttribute("role","navigation"),t.setAttribute("aria-label","Main navigation");function r(o){t.dataset.menuStatus=o?"open":"closed",n.setAttribute("aria-expanded",o),o?(ve.stop(),document.body.style.overflow="hidden"):(ve.start(),document.body.style.overflow="")}function e(o){Xe&&gsap.to(Xe,{clipPath:o?_r:dn,duration:.9,ease:Le,overwrite:!0})}n.addEventListener("click",function(){let o=t.dataset.menuStatus!=="open";r(o),e(o)}),qt=function(o){return t.dataset.menuStatus!=="open"?!1:(r(!1),o&&o.keepCurtain||e(!1),!0)}}function mn(){window.matchMedia("(hover: hover)").matches&&(document.addEventListener("mouseenter",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-out 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0),document.addEventListener("mouseleave",function(n){var t=n.target.closest&&n.target.closest(".heading-link");t&&(t.style.animation="none",t.offsetHeight,t.style.animation="heading-swipe-in 0.8s cubic-bezier(0.525, 0, 0, 1)")},!0))}function gn(){let n=function(r){return r.replace(/\/$/,"")||"/"},t=n(location.pathname);document.querySelectorAll("[data-menu-status] a[href]").forEach(function(r){let e=new URL(r.href,location.href),o=e.origin===location.origin&&n(e.pathname)===t&&!e.hash;r.classList.toggle("w--current",o),o?r.setAttribute("aria-current","page"):r.removeAttribute("aria-current")})}function hn(n){let r=new DOMParser().parseFromString(n.next.html,"text/html").documentElement.getAttribute("data-wf-page");if(r&&document.documentElement.setAttribute("data-wf-page",r),window.Webflow){window.Webflow.destroy(),window.Webflow.ready();let e=window.Webflow.require("ix2");e&&e.init()}}function bt(n){let t=n.querySelectorAll(".copy-email-button");if(!t.length)return;let r=o=>{let a=o.getAttribute("data-copy-email")||o.querySelector("[data-copy-email-element]").textContent.trim();if(!a)return;let i=()=>{window.location.href="mailto:"+a};if(!navigator.clipboard||!navigator.clipboard.writeText){i();return}navigator.clipboard.writeText(a).then(()=>{o.setAttribute("data-copy-button","copied"),o.setAttribute("aria-label","Email copied to clipboard!")},i)},e=o=>{(o.type==="click"||o.type==="keydown"&&(o.key==="Enter"||o.key===" "))&&(o.preventDefault(),r(o.currentTarget))};t.forEach(o=>{o.addEventListener("click",e),o.addEventListener("keydown",e),o.addEventListener("mouseleave",()=>{o.removeAttribute("data-copy-button"),o.blur(),o.setAttribute("aria-label","Copy email to clipboard")}),o.addEventListener("blur",()=>{o.removeAttribute("data-copy-button"),o.setAttribute("aria-label","Copy email to clipboard")})})}function Pt(n){let t=n.querySelector("[data-clock]");if(!t)return;function r(){let o=new Date,a=o.toLocaleTimeString("en-GB",{timeZone:"Europe/Kyiv",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),s=o.toLocaleString("en-GB",{timeZone:"Europe/Kyiv",timeZoneName:"short"}).split(" ").pop();t.textContent=a+" "+s}r();let e=setInterval(r,1e3);return function(){clearInterval(e)}}function at(n,t,r="100% 0px"){if(!n)return;let e=!1,o=null,a=new IntersectionObserver(i=>{e||!i.some(s=>s.isIntersecting)||(e=!0,a.disconnect(),o=t())},{rootMargin:r});return a.observe(n),()=>{a.disconnect(),typeof o=="function"&&o()}}var $e={x:0,y:0,known:!1};window.addEventListener("pointermove",n=>{$e.x=n.clientX,$e.y=n.clientY,$e.known=!0},{passive:!0});function yt(){return $e}function _e(n){let t=e=>n(e.clientX,e.clientY),r=()=>{$e.known&&n($e.x,$e.y)};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",r,{passive:!0}),function(){window.removeEventListener("pointermove",t),window.removeEventListener("scroll",r)}}var je=new Map,xn=new WeakMap,Gt=new Map;function bn(n,t,r){var e=512,o=Math.min(e/t.w,e/t.h)*.9;n.save(),n.translate((e-t.w*o)/2,(e-t.h*o)/2),n.scale(o,o),n.fillStyle="white";for(var a=0;a<t.shapes.length;a++){var i=t.shapes[a];i.t==="path"?n.fill(new Path2D(i.d)):i.t==="rect"?n.fillRect(i.x,i.y,i.w,i.h):(n.beginPath(),n.arc(i.cx,i.cy,i.r,0,Math.PI*2),n.fill())}n.restore();for(var s=n.getImageData(0,0,e,e).data,u=new Uint32Array(e*e),l=0,d=0;d<e*e;d++)s[d*4+3]>30&&(u[l++]=d);if(!l)return new Float32Array(0);for(var f=new Float32Array(r*4),c=0;c<r;c++){var x=u[Math.floor(Math.random()*l)],T=x%e,b=(x-T)/e,E=s[x*4+3]/255,h=c*4;f[h]=(T-e/2)*1.2+(Math.random()-.5)*1.65,f[h+1]=-(b-e/2)*1.2+(Math.random()-.5)*1.65,f[h+2]=(Math.random()-.5)*37*E,f[h+3]=E}return f}function Pn(n){for(var t=Math.PI*2,r=n.length/4,e=new Float32Array(r*4),o=new Float32Array(r*4),a=0;a<r;a++){var i=a*4;e[i]=n[i],e[i+1]=n[i+1]+40,e[i+2]=n[i+2],o[i]=n[i],o[i+1]=n[i+1],o[i+2]=n[i+2],o[i+3]=a*.01%t}return{init:e,tgt:o}}function Wt(n,t){for(var r=Math.PI*2,e=n*n,o=new Float32Array(e*4),a=new Float32Array(e*4),i=new Float32Array(t*2),s=0;s<e;s++){var u=s*1.37,l=s*4;o[l]=u%r,o[l+1]=u*.7%r,o[l+2]=u*2.3%r,o[l+3]=u*1.5%r,a[l]=u*1.1%r,a[l+1]=(s*2654435761&65535)/65535,a[l+2]=(s*48271&65535)/65535,a[l+3]=(s*16807&65535)/65535,s<t&&(i[s*2]=(s%n+.5)/n,i[s*2+1]=(Math.floor(s/n)+.5)/n)}return{p1:o,p2:a,ref:i}}var Or="var R="+bn+",P="+Pn+",S="+Wt+';self.onmessage=function(e){var m=e.data,o={id:m.id},t=[];try{if(m.geo){o.pts=R(new OffscreenCanvas(512,512).getContext("2d"),m.geo,m.count);t.push(o.pts.buffer);if(o.pts.length){var q=P(o.pts);o.init=q.init;o.tgt=q.tgt;t.push(q.init.buffer,q.tgt.buffer);}}if(m.W){var s=S(m.W,m.count);o.p1=s.p1;o.p2=s.p2;o.ref=s.ref;t.push(s.p1.buffer,s.p2.buffer,s.ref.buffer);}}catch(x){o.error=String(x);t=[];}self.postMessage(o,t);};',Oe=null,ft=new Map,Vr=1;function yn(n){if(Oe===null)try{if(typeof Worker=="undefined"||typeof OffscreenCanvas=="undefined")throw new Error("no worker");Oe=new Worker(URL.createObjectURL(new Blob([Or],{type:"text/javascript"}))),Oe.onmessage=function(t){var r=ft.get(t.data.id);r&&(ft.delete(t.data.id),t.data.error?r.reject(new Error(t.data.error)):r.resolve(t.data))},Oe.onerror=function(t){t&&t.preventDefault&&t.preventDefault(),Oe=!1,ft.forEach(function(r){r.reject(new Error("worker error"))}),ft.clear()}}catch(t){Oe=!1}return Oe?new Promise(function(t,r){var e=Vr++;ft.set(e,{resolve:t,reject:r}),n.id=e,Oe.postMessage(n)}):Promise.reject(new Error("no worker"))}function Br(n){var t=new DOMParser().parseFromString(n,"image/svg+xml"),r=t.querySelector("svg");if(!r)return null;var e=parseFloat(r.getAttribute("width")||512),o=parseFloat(r.getAttribute("height")||512),a=r.getAttribute("viewBox");if(a){var i=a.split(/[\s,]+/);e=+i[2],o=+i[3]}var s=[];return t.querySelectorAll("path,rect,circle").forEach(function(u){var l=function(f){return+u.getAttribute(f)||0};if(u.tagName==="path"){var d=u.getAttribute("d");d&&s.push({t:"path",d})}else u.tagName==="rect"?s.push({t:"rect",x:l("x"),y:l("y"),w:l("width"),h:l("height")}):u.tagName==="circle"&&s.push({t:"circle",cx:l("cx"),cy:l("cy"),r:l("r")})}),{w:e,h:o,shapes:s}}function qr(n,t){try{var r=document.createElement("canvas");return r.width=r.height=512,bn(r.getContext("2d"),n,t)}catch(e){return console.error(e),new Float32Array(0)}}function Ke(n,t){var r=t+"|"+n,e=je.get(r);if(e)return e;var o=null;try{o=Br(n)}catch(i){console.error(i)}if(!o)return Promise.resolve(new Float32Array(0));var a=yn({geo:o,count:t}).then(function(i){return i.pts.length&&xn.set(i.pts,{init:i.init,tgt:i.tgt}),i.pts},function(){return qr(o,t)}).then(function(i){return!i.length&&je.get(r)===a&&je.delete(r),i});return je.size>=4&&je.delete(je.keys().next().value),je.set(r,a),a}function En(n){var t=Math.ceil(Math.sqrt(n)),r=t+"|"+n,e=Gt.get(r);return e||(e={data:null},e.promise=yn({W:t,count:n}).then(function(o){return{p1:o.p1,p2:o.p2,ref:o.ref}},function(){return Wt(t,n)}).then(function(o){return e.data=o,o}),Gt.set(r,e)),e.promise}function Gr(n,t){var r=Gt.get(n+"|"+t);return r&&r.data?r.data:Wt(n,t)}function Wr(n){return xn.get(n)||Pn(n)}var Tt={};function it(n,t,r){for(var e=Tt[n]||(Tt[n]=[]),o=null;e.length&&!o;){var a=e.pop();a.renderer.getContext().isContextLost()?Tn(a):o=a}o||(o={renderer:new THREE.WebGLRenderer({antialias:!1,alpha:!0,powerPreference:"high-performance"}),mat:null,dustMat:null});var i=o.renderer;return i.setPixelRatio(2),i.setSize(t,r,!1),i.setClearColor(0,1),i.toneMapping=THREE.ACESFilmicToneMapping,i.toneMappingExposure=1.4,i.domElement.style.width="100%",i.domElement.style.height="100%",o}function st(n,t){var r=t.renderer;r.domElement.parentNode&&r.domElement.parentNode.removeChild(r.domElement),r.renderLists.dispose();var e=Tt[n]||(Tt[n]=[]);if(e.length>=1){Tn(t);return}r.setSize(1,1,!1),e.push(t)}function Tn(n){n.sim&&n.sim.dispose(),n.mat&&n.mat.dispose(),n.dustMat&&(n.dustMat.map&&n.dustMat.map.dispose(),n.dustMat.dispose()),n.renderer.dispose(),n.renderer.forceContextLoss()}var Nr=.03,Xr=.95,Yr=.005,$r="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",jr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel, tTgt, tP1, tP2;","uniform float time, gravity, wind, friction;","uniform float mouseOn, radius, mouseVelLen; uniform vec3 mousePos; uniform vec2 mouseVel;","varying vec2 vUv;","void main(){","  vec3 p = texture2D(tPos, vUv).xyz; vec3 v = texture2D(tVel, vUv).xyz;","  vec4 T = texture2D(tTgt, vUv); vec4 a = texture2D(tP1, vUv); vec4 b = texture2D(tP2, vUv);","  v.x += sin(time*0.4 + a.x)*0.008 + sin(time*1.1 + a.z)*0.003;","  v.y += cos(time*0.35 + a.y)*0.008 + sin(time*0.9 + a.w)*0.004;","  v.z += sin(time*0.25 + b.x)*0.004;","  v.y -= gravity*0.06;","  v.x += sin(time*0.25 + p.y*0.008)*wind*0.6;","  v.z += cos(time*0.3 + p.x*0.008)*wind*0.3;","  if (mouseOn > 0.5) {","    vec3 m = p - mousePos; float dsq = dot(m, m);","    if (dsq < radius*radius && dsq > 0.25) {","      float md = sqrt(dsq), norm = md/radius, ps = b.y, sens = 0.6 + ps*0.8;","      float pf = pow(max(1.0 - norm, 0.0), 1.5 + ps), sp = 1.0 + min(mouseVelLen*0.12, 1.0), f = pf*sens*1.2*sp, inv = 1.0/md;","      v.x += m.x*inv*f; v.y += m.y*inv*f; v.z += m.z*inv*f*0.2;","      float mp = 0.02 + ps*0.06;","      v.x += mouseVel.x*pf*mp; v.y += mouseVel.y*pf*mp;","      float scc = pf*0.15;","      v.x += (ps - 0.5)*scc; v.y += (b.z - 0.5)*scc;","    }","  }","  vec3 d = vec3(T.x, T.y + 40.0, T.z) - p; float dist2 = length(d);","  float rb = 0.003 + b.z*0.003, db = 1.0 + min(dist2*0.002, 0.5);","  v += d*(rb*db);","  v *= friction*(0.92 + b.w*0.06);","  gl_FragColor = vec4(v, 1.0);","}"].join(`
`),Kr=["precision highp float; precision highp sampler2D;","uniform sampler2D tPos, tVel; varying vec2 vUv;","void main(){ gl_FragColor = vec4(texture2D(tPos, vUv).xyz + texture2D(tVel, vUv).xyz, 1.0); }"].join(`
`),Zr=["precision highp float; precision highp sampler2D;","uniform sampler2D tSrc; varying vec2 vUv;","void main(){ gl_FragColor = texture2D(tSrc, vUv); }"].join(`
`),Jr=["precision highp sampler2D;","attribute float size; attribute vec2 ref;","uniform sampler2D tPos, tVel, tTgt; uniform float uTime;","varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec3 pos = texture2D(tPos, ref).xyz; vec3 vel = texture2D(tVel, ref).xyz; vec4 T = texture2D(tTgt, ref);","  float d2 = length(pos - T.xyz);","  vColor = color; vAlpha = 0.15 + 0.55*(1.0 - min(d2*0.005, 1.0)) + sin(uTime*1.5 + T.w)*0.05;","  vec4 mvPos = modelViewMatrix * vec4(pos,1.0);","  vDist = -mvPos.z;","  vec3 velW = mat3(modelViewMatrix) * vel;","  float spd = length(velW); vSpeed = min(spd*0.6,1.0);","  float baseSize = size*(400.0/-mvPos.z);","  gl_PointSize = baseSize*(1.0+vSpeed*2.5);","  vStretchDir = spd > 0.001 ? normalize(velW.xy) : vec2(0,1);","  gl_Position = projectionMatrix * mvPos;","}"].join(`
`),Qr=["varying vec3 vColor; varying float vAlpha, vDist, vSpeed; varying vec2 vStretchDir;","void main() {","  vec2 c = gl_PointCoord-vec2(0.5);","  float along = dot(c,vStretchDir), perp = length(c-along*vStretchDir);","  float dist = length(vec2(along, perp*(1.0+vSpeed*2.5)));","  if(dist>0.5) discard;","  float glow = exp(-dist*4.0)*0.8, core = smoothstep(0.5,0.0,dist);","  float heat = 1.0+vSpeed*0.6;","  vec3 col = mix(vColor, vColor*1.4*heat, glow+vSpeed*0.3);","  col = mix(vec3(0.02,0.015,0.01), col, exp(-vDist*0.001));","  gl_FragColor = vec4(col, vAlpha*(core+glow*0.5)*mix(1.0,0.7,vSpeed*smoothstep(0.0,0.5,dist)));","}"].join(`
`);function Et(n,t){var r=new THREE.DataTexture(n,t,t,THREE.RGBAFormat,THREE.FloatType);return r.minFilter=r.magFilter=THREE.NearestFilter,r.needsUpdate=!0,r}function ct(n,t){if(n.sim!==void 0)return n.sim;var r=n.renderer;if(!r.capabilities.isWebGL2||!r.extensions.get("EXT_color_buffer_float"))return n.sim=null,null;var e=Math.ceil(Math.sqrt(t)),o=e*e,a=function(){return new THREE.WebGLRenderTarget(e,e,{type:THREE.FloatType,format:THREE.RGBAFormat,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:!1,stencilBuffer:!1})},i=[a(),a()],s=[a(),a()],u=0,l=Gr(e,t),d=l.p1,f=l.p2,c=l.ref,x=Et(d,e),T=Et(f,e),b=new Float32Array(o*4),E=Et(b,e),h=new Float32Array(o*4),w=Et(h,e),D=new THREE.Scene,$=new THREE.Camera,S=new THREE.Mesh(new THREE.PlaneGeometry(2,2),null);S.frustumCulled=!1,D.add(S);var _=function(U,G){return new THREE.ShaderMaterial({vertexShader:$r,fragmentShader:U,uniforms:G,depthTest:!1,depthWrite:!1,blending:THREE.NoBlending,toneMapped:!1})},B=_(jr,{tPos:{value:null},tVel:{value:null},tTgt:{value:E},tP1:{value:x},tP2:{value:T},time:{value:0},gravity:{value:Nr},wind:{value:Yr},friction:{value:Xr},mouseOn:{value:0},radius:{value:120},mouseVelLen:{value:0},mousePos:{value:new THREE.Vector3},mouseVel:{value:new THREE.Vector2}}),W=_(Kr,{tPos:{value:null},tVel:{value:null}}),P=_(Zr,{tSrc:{value:null}}),q=new THREE.ShaderMaterial({vertexShader:Jr,fragmentShader:Qr,uniforms:{tPos:{value:null},tVel:{value:null},tTgt:{value:E},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0});function j(U,G){S.material=U,r.setRenderTarget(G),r.render(D,$)}function A(){q.uniforms.tPos.value=i[u].texture,q.uniforms.tVel.value=s[u].texture}var k={material:q,refAttribute:function(){return new THREE.BufferAttribute(c,2)},setPoints:function(U,G){var N=Wr(U);h.fill(0),b.fill(0),h.set(N.init.subarray(0,G*4)),b.set(N.tgt.subarray(0,G*4)),w.needsUpdate=!0,E.needsUpdate=!0;var C=r.getRenderTarget();u=0,P.uniforms.tSrc.value=w,j(P,i[0]),r.setRenderTarget(s[0]),r.clear(!0,!1,!1),r.setRenderTarget(C),A()},step:function(U,G){var N=r.getRenderTarget(),C=B.uniforms;C.time.value=U,G?(C.mouseOn.value=1,C.radius.value=G.radius,C.mousePos.value.copy(G.pos),C.mouseVel.value.set(G.vel.x,G.vel.y),C.mouseVelLen.value=G.vel.length()):C.mouseOn.value=0;var g=1-u;C.tPos.value=i[u].texture,C.tVel.value=s[u].texture,j(B,s[g]),W.uniforms.tPos.value=i[u].texture,W.uniforms.tVel.value=s[g].texture,j(W,i[g]),u=g,r.setRenderTarget(N),q.uniforms.uTime.value=U,A()},upload:function(){[x,T,E,w].forEach(function(U){r.initTexture(U)})},compile:function(U){var G=S.material;S.material=[P,B,W][U],r.compile(D,$),S.material=G},dispose:function(){i.concat(s).forEach(function(U){U.dispose()}),[x,T,E,w].forEach(function(U){U.dispose()}),[B,W,P,q].forEach(function(U){U.dispose()}),S.geometry.dispose()}};return n.sim=k,k}var Nt={};function Xt(n){return Nt[n]||(Nt[n]=new Promise(function(t,r){let e=document.createElement("script");e.src=n,e.onload=t,e.onerror=r,document.head.appendChild(e)})),Nt[n]}function Sn(n){var t=!window.matchMedia("(hover: hover) and (pointer: fine)").matches,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("case",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var u=new THREE.PointLight(13931578,2.4,1200);u.position.set(-300,-100,300),r.add(u);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var d=new THREE.PointLight(16750916,1.3,600);d.position.set(0,-250,200),r.add(d);var f=0,c=0,x=0,T=0,b=!1,E=0,h=0,w=Math.PI*2/6,D=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,S=120,_=new THREE.Vector3(9999,9999,0),B=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,P=!1,q=0,j=0,A=8e4,k=.03,U=.95,G=.005,N=A,C=null,g,v,I,R,ee,te,z=0,O=!1,F=0,J=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Q(){var M=new THREE.BufferGeometry;g=new Float32Array(N*3),v=new Float32Array(N*3),I=new Float32Array(N*3),R=new Float32Array(N*3),ee=new Float32Array(N),te=new Float32Array(N),M.setAttribute("position",new THREE.BufferAttribute(g,3)),M.setAttribute("color",new THREE.BufferAttribute(R,3)),M.setAttribute("size",new THREE.BufferAttribute(ee,1)),M.setAttribute("alpha",new THREE.BufferAttribute(te,1)),M.setAttribute("velocity",new THREE.BufferAttribute(v,3));var V=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;i=ct(o,N),i&&M.setAttribute("ref",i.refAttribute());var ne=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:V,fragmentShader:m,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));C=new THREE.Points(M,ne),i&&(C.frustumCulled=!1),r.add(C)}function se(M,V){return Ke(M,V)}function Y(M){z=M.length/4;for(var V=0;V<z;V++){var m=V*3,ne=V*4,re=M[ne],be=M[ne+1],y=M[ne+2],H=M[ne+3];g[m]=re,g[m+1]=be+40,g[m+2]=y,v[m]=v[m+1]=v[m+2]=0,I[m]=re,I[m+1]=be,I[m+2]=y;var p=J[Math.floor(Math.random()*J.length)],X=.7+Math.random()*.4;R[m]=p.r*X,R[m+1]=p.g*X,R[m+2]=p.b*X,ee[V]=1.8+Math.random()*3.8,te[V]=.3+(H||.7)*.75}i&&i.setPoints(M,z),C.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(oe){C.geometry.attributes[oe].needsUpdate=!0}),O=!0}function Pe(M){return se(M,Math.min(N,A)).then(function(V){V.length&&C&&Y(V)})}function fe(M){if(!(!O||!z)){if(F+=M,i){i.step(F,P?{pos:_,vel:W,radius:S}:null);return}for(var V=0;V<z;V++){var m=V*3,ne=V*1.37;if(v[m]+=Math.sin(F*.4+ne)*.008+Math.sin(F*1.1+ne*2.3)*.003,v[m+1]+=Math.cos(F*.35+ne*.7)*.008+Math.sin(F*.9+ne*1.5)*.004,v[m+2]+=Math.sin(F*.25+ne*1.1)*.004,v[m+1]-=k*.06,v[m]+=Math.sin(F*.25+g[m+1]*.008)*G*.6,v[m+2]+=Math.cos(F*.3+g[m]*.008)*G*.3,P){var re=g[m]-_.x,be=g[m+1]-_.y,y=g[m+2]-_.z,H=re*re+be*be+y*y,p=S*S;if(H<p&&H>.25){var X=Math.sqrt(H),oe=X/S,ae=(V*2654435761&65535)/65535,Ee=.6+ae*.8,me=Math.pow(1-oe,1.5+ae),we=1+Math.min(W.length()*.12,1),de=me*Ee*1.2*we,He=1/X;v[m]+=re*He*de,v[m+1]+=be*He*de,v[m+2]+=y*He*de*.2;var Ae=.02+ae*.06;v[m]+=W.x*me*Ae,v[m+1]+=W.y*me*Ae;var ht=me*.15;v[m]+=(ae-.5)*ht,v[m+1]+=((V*48271&65535)/65535-.5)*ht}}var nt=I[m],zt=I[m+1]+40,lt=I[m+2],We=nt-g[m],rt=zt-g[m+1],ot=lt-g[m+2],Lt=Math.sqrt(We*We+rt*rt+ot*ot),Dt=(V*48271&65535)/65535,kt=.003+Dt*.003,ut=1+Math.min(Lt*.002,.5),Ne=kt*ut;v[m]+=We*Ne,v[m+1]+=rt*Ne,v[m+2]+=ot*Ne;var vt=(V*16807&65535)/65535,dt=U*(.92+vt*.06);v[m]*=dt,v[m+1]*=dt,v[m+2]*=dt,g[m]+=v[m],g[m+1]+=v[m+1],g[m+2]+=v[m+2];var Ut=Math.sqrt(Math.pow(g[m]-I[m],2)+Math.pow(g[m+1]-I[m+1],2)+Math.pow(g[m+2]-I[m+2],2));te[V]=.15+.55*(1-Math.min(Ut*.005,1))+Math.sin(F*1.5+V*.01)*.05}C.geometry.attributes.position.needsUpdate=!0,C.geometry.attributes.alpha.needsUpdate=!0,C.geometry.attributes.velocity.needsUpdate=!0}}var Re=new THREE.Matrix4,Qe=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),Ve=new THREE.Vector3;function K(M,V){var m=a.domElement.getBoundingClientRect();if(!(m.width===0||m.height===0)&&(D.set((M-m.left)/m.width*2-1,-((V-m.top)/m.height)*2+1),$.setFromCamera(D,e),$.ray.intersectPlane(Qe,Ve))){B.copy(_),C&&_.copy(Ve).applyMatrix4(Re.copy(C.matrixWorld).invert()),W.subVectors(_,B);var ne=W.length();ne>15&&W.multiplyScalar(15/ne)}}function Z(M,V){var m=n.getBoundingClientRect();return M>=m.left&&M<=m.right&&V>=m.top&&V<=m.bottom}var L=n.querySelector("#logo-coords"),ue=n.querySelector("#logo-drag-label"),Se=!1;if(!t){var Fe=function(M){q=M.clientX,j=M.clientY;var V=Z(M.clientX,M.clientY);if(V){P=!0,K(M.clientX,M.clientY);var m=n.getBoundingClientRect(),ne=Math.round(M.clientX-m.left),re=Math.round(M.clientY-m.top);L&&(L.textContent="X: "+ne+"PX    Y: "+re+"PX")}else P=!1,_.set(9999,9999,0);b&&(f+=(M.clientX-E)*.005,x+=(M.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),E=M.clientX,h=M.clientY)},ye=function(M){Z(M.clientX,M.clientY)&&(b=!0,E=M.clientX,h=M.clientY)},pe=function(){b=!1,f=0,x=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2)};window.addEventListener("mousemove",Fe),window.addEventListener("mousedown",ye),window.addEventListener("mouseup",pe)}function ge(){for(var M=4e3,V=new THREE.BufferGeometry,m=new Float32Array(M*3),ne=new Float32Array(M*3),re=0;re<M;re++){m[re*3]=(Math.random()-.5)*2200,m[re*3+1]=(Math.random()-.5)*1800,m[re*3+2]=-200-Math.random()*1800;var be=J[Math.floor(Math.random()*J.length)],y=.2+Math.random()*.3;ne[re*3]=be.r*y,ne[re*3+1]=be.g*y,ne[re*3+2]=be.b*y}V.setAttribute("position",new THREE.BufferAttribute(m,3)),V.setAttribute("color",new THREE.BufferAttribute(ne,3));var H=document.createElement("canvas");H.width=H.height=32;var p=H.getContext("2d"),X=p.createRadialGradient(16,16,0,16,16,16);X.addColorStop(0,"rgba(255,255,255,1)"),X.addColorStop(.3,"rgba(255,255,255,0.6)"),X.addColorStop(.7,"rgba(255,255,255,0.15)"),X.addColorStop(1,"rgba(255,255,255,0)"),p.fillStyle=X,p.fillRect(0,0,32,32);var oe=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(H),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),ae=new THREE.Points(V,oe);return ae.userData={positions:m,count:M},r.add(ae),ae}var ce=null,ke='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>',Be=new THREE.Clock,qe=!0,et=new IntersectionObserver(function(M){qe=M[0].isIntersecting,M[0].isIntersecting&&!Se&&!t&&(Se=!0,L&&(L.style.transform="translateY(0)"),ue&&(ue.style.transform="translateY(0)"))},{threshold:.1});et.observe(n);var he=!1,Ge=null,Ue=0;function le(){if(he=!0,clearTimeout(Ge),Ge=setTimeout(function(){he=!1},150),!t){var M=yt();M.known&&(q=M.x,j=M.y);var V=Z(q,j);V?(P=!0,K(q,j)):(P=!1,_.set(9999,9999,0))}}window.addEventListener("scroll",le,{passive:!0});var tt=null;function gt(){if(tt=requestAnimationFrame(gt),!!qe){Ue++;var M=Math.min(Be.getDelta(),.05),V=Be.elapsedTime;if(t)c+=w*M;else{var m=f-c;m=m%(Math.PI*2),m>Math.PI&&(m-=Math.PI*2),m<-Math.PI&&(m+=Math.PI*2),c+=m*.12,T+=(x-T)*.12}if(C&&(C.rotation.x=T,C.rotation.y=c,C.position.y=-15),ce){for(var ne=ce.userData.positions,re=0;re<ce.userData.count;re++)ne[re*3+1]+=Math.sin(V*.2+re)*.05,ne[re*3]+=Math.cos(V*.15+re*.5)*.03;ce.geometry.attributes.position.needsUpdate=!0,ce.rotation.y+=1e-4,ce.position.x=-c*35*.35,ce.position.y=T*28*.35}s.position.x=300+Math.sin(V*.3)*100,s.position.y=350+Math.cos(V*.2)*80,u.intensity=2+Math.sin(V*.5)*.4,d.intensity=.8+Math.sin(V*.4+1)*.3,!(t&&he&&Ue%4!==0)&&(fe(M),a.render(r,e))}}var ze=!1;function Ie(){return new Promise(function(M){requestAnimationFrame(function(){setTimeout(M,0)})})}return(async function(){if(await Promise.all([En(N),Ke(ke,Math.min(N,A))]),await Ie(),!ze&&(Q(),await Ie(),!ze&&(i&&i.upload(),await Ie(),!ze))){for(var V=0;V<3;V++)if(i&&i.compile(V),await Ie(),ze)return;ce=t?null:ge(),await Pe(ke),await Ie(),!ze&&(a.compile(r,e),await Ie(),!ze&&gt())}})(),function(){ze=!0,cancelAnimationFrame(tt),t||(window.removeEventListener("mousemove",Fe),window.removeEventListener("mousedown",ye),window.removeEventListener("mouseup",pe)),window.removeEventListener("scroll",le),clearTimeout(Ge),et.disconnect(),r.traverse(function(M){M.geometry&&M.geometry.dispose()}),st("case",o),C=null}}function wn(n){var t=new THREE.Scene,r=new THREE.PerspectiveCamera(50,1,1,5e3);r.position.set(0,0,700);var e=it("card",1080,1080),o=e.renderer,a=null;n.appendChild(o.domElement),t.add(new THREE.AmbientLight(2760464,1));var i=new THREE.PointLight(16107370,3,1400);i.position.set(300,350,400),t.add(i);var s=new THREE.PointLight(13931578,2.4,1200);s.position.set(-300,-100,300),t.add(s);var u=new THREE.PointLight(5913114,1.2,900);u.position.set(0,200,-300),t.add(u);var l=new THREE.PointLight(16750916,1.3,600);l.position.set(0,-250,200),t.add(l);var d=0,f=Math.PI*2/6,c=8e4,x=.03,T=.95,b=.005,E=c,h=null,w,D,$,S,_,B,W=0,P=!1,q=0,j=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function A(){var K=new THREE.BufferGeometry;w=new Float32Array(E*3),D=new Float32Array(E*3),$=new Float32Array(E*3),S=new Float32Array(E*3),_=new Float32Array(E),B=new Float32Array(E),K.setAttribute("position",new THREE.BufferAttribute(w,3)),K.setAttribute("color",new THREE.BufferAttribute(S,3)),K.setAttribute("size",new THREE.BufferAttribute(_,1)),K.setAttribute("alpha",new THREE.BufferAttribute(B,1)),K.setAttribute("velocity",new THREE.BufferAttribute(D,3));var Z=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;a=ct(e,E),a&&K.setAttribute("ref",a.refAttribute());var ue=a?a.material:e.mat||(e.mat=new THREE.ShaderMaterial({vertexShader:Z,fragmentShader:L,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));h=new THREE.Points(K,ue),a&&(h.frustumCulled=!1),t.add(h)}function k(K,Z){return Ke(K,Z)}function U(K){W=K.length/4;for(var Z=0;Z<W;Z++){var L=Z*3,ue=Z*4,Se=K[ue],Fe=K[ue+1],ye=K[ue+2],pe=K[ue+3];w[L]=Se,w[L+1]=Fe+40,w[L+2]=ye,D[L]=D[L+1]=D[L+2]=0,$[L]=Se,$[L+1]=Fe,$[L+2]=ye;var ge=j[Math.floor(Math.random()*j.length)],ce=.7+Math.random()*.4;S[L]=ge.r*ce,S[L+1]=ge.g*ce,S[L+2]=ge.b*ce,_[Z]=1.8+Math.random()*3.8,B[Z]=.3+(pe||.7)*.75}a&&a.setPoints(K,W),h.geometry.setDrawRange(0,W),["position","color","size","alpha"].forEach(function(ke){h.geometry.attributes[ke].needsUpdate=!0}),P=!0}function G(K){return k(K,Math.min(E,c)).then(function(Z){Z.length&&h&&U(Z)})}function N(K){if(!(!P||!W)){if(q+=K,a){a.step(q,null);return}for(var Z=0;Z<W;Z++){var L=Z*3,ue=Z*1.37;D[L]+=Math.sin(q*.4+ue)*.008+Math.sin(q*1.1+ue*2.3)*.003,D[L+1]+=Math.cos(q*.35+ue*.7)*.008+Math.sin(q*.9+ue*1.5)*.004,D[L+2]+=Math.sin(q*.25+ue*1.1)*.004,D[L+1]-=x*.06,D[L]+=Math.sin(q*.25+w[L+1]*.008)*b*.6,D[L+2]+=Math.cos(q*.3+w[L]*.008)*b*.3;var Se=$[L],Fe=$[L+1]+40,ye=$[L+2],pe=Se-w[L],ge=Fe-w[L+1],ce=ye-w[L+2],ke=Math.sqrt(pe*pe+ge*ge+ce*ce),Be=(Z*48271&65535)/65535,qe=.003+Be*.003,et=1+Math.min(ke*.002,.5),he=qe*et;D[L]+=pe*he,D[L+1]+=ge*he,D[L+2]+=ce*he;var Ge=(Z*16807&65535)/65535,Ue=T*(.92+Ge*.06);D[L]*=Ue,D[L+1]*=Ue,D[L+2]*=Ue,w[L]+=D[L],w[L+1]+=D[L+1],w[L+2]+=D[L+2];var le=Math.sqrt(Math.pow(w[L]-$[L],2)+Math.pow(w[L+1]-$[L+1],2)+Math.pow(w[L+2]-$[L+2],2));B[Z]=.15+.55*(1-Math.min(le*.005,1))+Math.sin(q*1.5+Z*.01)*.05}h.geometry.attributes.position.needsUpdate=!0,h.geometry.attributes.alpha.needsUpdate=!0,h.geometry.attributes.velocity.needsUpdate=!0}}A();for(var C=4e3,g=new THREE.BufferGeometry,v=new Float32Array(C*3),I=new Float32Array(C*3),R=0;R<C;R++){v[R*3]=(Math.random()-.5)*2200,v[R*3+1]=(Math.random()-.5)*1800,v[R*3+2]=-200-Math.random()*1800;var ee=j[Math.floor(Math.random()*j.length)],te=.2+Math.random()*.3;I[R*3]=ee.r*te,I[R*3+1]=ee.g*te,I[R*3+2]=ee.b*te}g.setAttribute("position",new THREE.BufferAttribute(v,3)),g.setAttribute("color",new THREE.BufferAttribute(I,3));var z=document.createElement("canvas");z.width=z.height=32;var O=z.getContext("2d"),F=O.createRadialGradient(16,16,0,16,16,16);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.3,"rgba(255,255,255,0.6)"),F.addColorStop(.7,"rgba(255,255,255,0.15)"),F.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=F,O.fillRect(0,0,32,32);var J=e.dustMat||(e.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(z),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Q=new THREE.Points(g,J);t.add(Q);var se='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';G(se);var Y=new THREE.Clock,Pe=!1,fe=new IntersectionObserver(function(K){Pe=K[0].isIntersecting},{threshold:0});fe.observe(n);var Re=n.querySelectorAll("#logo-coords, #logo-drag-label");Re.forEach(function(K){K.parentElement.style.display="none"});var Qe=null;function Ve(){if(Qe=requestAnimationFrame(Ve),!!Pe){var K=Math.min(Y.getDelta(),.05),Z=Y.elapsedTime;d+=f*K,h&&(h.rotation.y=d,h.position.y=5,h.scale.setScalar(.85));for(var L=0;L<C;L++)v[L*3+1]+=Math.sin(Z*.2+L)*.05,v[L*3]+=Math.cos(Z*.15+L*.5)*.03;g.attributes.position.needsUpdate=!0,Q.rotation.y+=1e-4,Q.position.x=-d*35*.35,i.position.x=300+Math.sin(Z*.3)*100,i.position.y=350+Math.cos(Z*.2)*80,s.intensity=2+Math.sin(Z*.5)*.4,l.intensity=.8+Math.sin(Z*.4+1)*.3,N(K),o.render(t,r)}}return Ve(),function(){cancelAnimationFrame(Qe),fe.disconnect(),t.traverse(function(K){K.geometry&&K.geometry.dispose()}),st("card",e),h=null}}var An="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";function Cn(n){let t=n.querySelector("#logo-canvas-container");if(!t)return;let r=!!t.closest('[data-flip-element="target"]');function e(){let o=!1,a=null;return Xt(An).then(function(){o||(a=r?eo(t):Sn(t))}),function(){o=!0,a&&a()}}return r?e():at(t,e)}function Mn(n){let t=n.querySelector("#axion-card");if(t)return at(t,function(){let r=!1,e=null;return Xt(An).then(function(){r||(e=wn(t))}),function(){r=!0,e&&e()}})}function eo(n){var t="ontouchstart"in window||navigator.maxTouchPoints>0,r=new THREE.Scene,e=new THREE.PerspectiveCamera(50,16/9,1,5e3);e.position.set(0,0,700);var o=it("home",1920,1080),a=o.renderer,i=null;n.appendChild(a.domElement),r.add(new THREE.AmbientLight(2760464,1));var s=new THREE.PointLight(16107370,3,1400);s.position.set(300,350,400),r.add(s);var u=new THREE.PointLight(13931578,2.4,1200);u.position.set(-300,-100,300),r.add(u);var l=new THREE.PointLight(5913114,1.2,900);l.position.set(0,200,-300),r.add(l);var d=new THREE.PointLight(16750916,1.3,600);d.position.set(0,-250,200),r.add(d);var f=0,c=0,x=0,T=0,b=!1,E=0,h=0,w=Math.PI*2/6,D=new THREE.Vector2(9999,9999),$=new THREE.Raycaster,S=120,_=new THREE.Vector3(9999,9999,0),B=new THREE.Vector3(9999,9999,0),W=new THREE.Vector3,P=!1,q=0,j=0,A=8e4,k=.03,U=.95,G=.005,N=A,C=null,g,v,I,R,ee,te,z=0,O=!1,F=!1,J=0,Q=0,se=null,Y=[new THREE.Color(13684943),new THREE.Color(13355977),new THREE.Color(14013908),new THREE.Color(13027013),new THREE.Color(14342873),new THREE.Color(12632255),new THREE.Color(12105911),new THREE.Color(13487564)];function Pe(){var y=new THREE.BufferGeometry;g=new Float32Array(N*3),v=new Float32Array(N*3),I=new Float32Array(N*3),R=new Float32Array(N*3),ee=new Float32Array(N),te=new Float32Array(N),y.setAttribute("position",new THREE.BufferAttribute(g,3)),y.setAttribute("color",new THREE.BufferAttribute(R,3)),y.setAttribute("size",new THREE.BufferAttribute(ee,1)),y.setAttribute("alpha",new THREE.BufferAttribute(te,1)),y.setAttribute("velocity",new THREE.BufferAttribute(v,3));var H=`attribute float size; attribute float alpha; attribute vec3 velocity;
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
}`;i=ct(o,N),i&&y.setAttribute("ref",i.refAttribute());var X=i?i.material:o.mat||(o.mat=new THREE.ShaderMaterial({vertexShader:H,fragmentShader:p,transparent:!0,depthWrite:!1,blending:THREE.AdditiveBlending,vertexColors:!0}));C=new THREE.Points(y,X),i&&(C.frustumCulled=!1),r.add(C)}function fe(y,H){return Ke(y,H)}function Re(y){z=y.length/4;for(var H=0;H<z;H++){var p=H*3,X=H*4,oe=y[X],ae=y[X+1],Ee=y[X+2],me=y[X+3];g[p]=oe,g[p+1]=ae+40,g[p+2]=Ee,v[p]=v[p+1]=v[p+2]=0,I[p]=oe,I[p+1]=ae,I[p+2]=Ee;var we=Y[Math.floor(Math.random()*Y.length)],de=.7+Math.random()*.4;R[p]=we.r*de,R[p+1]=we.g*de,R[p+2]=we.b*de,ee[H]=1.8+Math.random()*3.8,te[H]=.3+(me||.7)*.75}i&&i.setPoints(y,z),C.geometry.setDrawRange(0,z),["position","color","size","alpha"].forEach(function(He){C.geometry.attributes[He].needsUpdate=!0}),O=!0,F=!1,J=1}function Qe(y){return fe(y,Math.min(N,A)).then(function(H){H.length&&C&&Re(H)})}function Ve(y){if(!(!O||!z)){if(Q+=y,i){i.step(Q,P&&le==="interactive"?{pos:_,vel:W,radius:S}:null);return}for(var H=0;H<z;H++){var p=H*3,X=H*1.37;if(v[p]+=Math.sin(Q*.4+X)*.008+Math.sin(Q*1.1+X*2.3)*.003,v[p+1]+=Math.cos(Q*.35+X*.7)*.008+Math.sin(Q*.9+X*1.5)*.004,v[p+2]+=Math.sin(Q*.25+X*1.1)*.004,v[p+1]-=k*.06,v[p]+=Math.sin(Q*.25+g[p+1]*.008)*G*.6,v[p+2]+=Math.cos(Q*.3+g[p]*.008)*G*.3,P&&le==="interactive"){var oe=g[p]-_.x,ae=g[p+1]-_.y,Ee=g[p+2]-_.z,me=oe*oe+ae*ae+Ee*Ee,we=S*S;if(me<we&&me>.25){var de=Math.sqrt(me),He=de/S,Ae=(H*2654435761&65535)/65535,ht=.6+Ae*.8,nt=Math.pow(1-He,1.5+Ae),zt=1+Math.min(W.length()*.12,1),lt=nt*ht*1.2*zt,We=1/de;v[p]+=oe*We*lt,v[p+1]+=ae*We*lt,v[p+2]+=Ee*We*lt*.2;var rt=.02+Ae*.06;v[p]+=W.x*nt*rt,v[p+1]+=W.y*nt*rt;var ot=nt*.15;v[p]+=(Ae-.5)*ot,v[p+1]+=((H*48271&65535)/65535-.5)*ot}}var Lt=I[p],Dt=I[p+1]+40,kt=I[p+2],ut=Lt-g[p],Ne=Dt-g[p+1],vt=kt-g[p+2],dt=Math.sqrt(ut*ut+Ne*Ne+vt*vt),Ut=(H*48271&65535)/65535,wr=.003+Ut*.003,Ar=1+Math.min(dt*.002,.5),It=wr*Ar;v[p]+=ut*It,v[p+1]+=Ne*It,v[p+2]+=vt*It;var Cr=(H*16807&65535)/65535,Ht=U*(.92+Cr*.06);v[p]*=Ht,v[p+1]*=Ht,v[p+2]*=Ht,g[p]+=v[p],g[p+1]+=v[p+1],g[p+2]+=v[p+2];var Mr=Math.sqrt(Math.pow(g[p]-I[p],2)+Math.pow(g[p+1]-I[p+1],2)+Math.pow(g[p+2]-I[p+2],2));te[H]=.15+.55*(1-Math.min(Mr*.005,1))+Math.sin(Q*1.5+H*.01)*.05}C.geometry.attributes.position.needsUpdate=!0,C.geometry.attributes.alpha.needsUpdate=!0,C.geometry.attributes.velocity.needsUpdate=!0}}var K=new THREE.Matrix4,Z=new THREE.Plane().setFromNormalAndCoplanarPoint(new THREE.Vector3(0,0,1),new THREE.Vector3),L=new THREE.Vector3;function ue(y,H){var p=a.domElement.getBoundingClientRect();if(!(p.width===0||p.height===0)&&(D.set((y-p.left)/p.width*2-1,-((H-p.top)/p.height)*2+1),$.setFromCamera(D,e),$.ray.intersectPlane(Z,L))){B.copy(_),C&&_.copy(L).applyMatrix4(K.copy(C.matrixWorld).invert()),W.subVectors(_,B);var X=W.length();X>15&&W.multiplyScalar(15/X)}}var Se=null;function Fe(){return Se||(Se=n.closest('[data-flip-element="target"]')||n),Se}function ye(y,H){var p=Fe().getBoundingClientRect();return y>=p.left&&y<=p.right&&H>=p.top&&H<=p.bottom}var pe=n.querySelector("#logo-coords"),ge=n.querySelector("#logo-drag-label"),ce=!1;function ke(y){if(q=y.clientX,j=y.clientY,t||le!=="interactive"){P=!1,_.set(9999,9999,0);return}var H=ye(y.clientX,y.clientY);if(H){P=!0,ue(y.clientX,y.clientY);var p=Fe().getBoundingClientRect(),X=Math.round(y.clientX-p.left),oe=Math.round(y.clientY-p.top);pe&&(pe.textContent="X: "+X+"PX    Y: "+oe+"PX")}else P=!1,_.set(9999,9999,0);b&&(f+=(y.clientX-E)*.005,x+=(y.clientY-h)*.005,x=Math.max(-Math.PI/2,Math.min(Math.PI/2,x)),E=y.clientX,h=y.clientY)}function Be(y){t||le!=="interactive"||ye(y.clientX,y.clientY)&&(b=!0,E=y.clientX,h=y.clientY)}function qe(){t||(b=!1,f=0,x=0,c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2))}window.addEventListener("mousemove",ke),window.addEventListener("mousedown",Be),window.addEventListener("mouseup",qe);function et(){for(var y=4e3,H=new THREE.BufferGeometry,p=new Float32Array(y*3),X=new Float32Array(y*3),oe=0;oe<y;oe++){p[oe*3]=(Math.random()-.5)*2200,p[oe*3+1]=(Math.random()-.5)*1800,p[oe*3+2]=-200-Math.random()*1800;var ae=Y[Math.floor(Math.random()*Y.length)],Ee=.2+Math.random()*.3;X[oe*3]=ae.r*Ee,X[oe*3+1]=ae.g*Ee,X[oe*3+2]=ae.b*Ee}H.setAttribute("position",new THREE.BufferAttribute(p,3)),H.setAttribute("color",new THREE.BufferAttribute(X,3));var me=document.createElement("canvas");me.width=me.height=32;var we=me.getContext("2d"),de=we.createRadialGradient(16,16,0,16,16,16);de.addColorStop(0,"rgba(255,255,255,1)"),de.addColorStop(.3,"rgba(255,255,255,0.6)"),de.addColorStop(.7,"rgba(255,255,255,0.15)"),de.addColorStop(1,"rgba(255,255,255,0)"),we.fillStyle=de,we.fillRect(0,0,32,32);var He=o.dustMat||(o.dustMat=new THREE.PointsMaterial({size:1.5,map:new THREE.CanvasTexture(me),transparent:!0,opacity:.15,vertexColors:!0,blending:THREE.AdditiveBlending,depthWrite:!1,sizeAttenuation:!0})),Ae=new THREE.Points(H,He);return Ae.userData={positions:p,count:y},r.add(Ae),Ae}Pe();var he=et(),Ge='<svg width="1900" height="960" viewBox="0 0 1900 960" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M960 0C960 780 1120 940 1900 940V960H0V940C780 940 940 780 940 0H960Z" fill="white"/></svg>';Qe(Ge);var Ue=new THREE.Clock,le="spin",tt=null;function gt(){if(t){le="spin";return}if(tt===null){var y=document.querySelector(".scaling-element-video");tt=y&&getComputedStyle(y).display!=="none"}if(!tt){le="spin";return}var H=window._flipProgress||0;H>.85?le="interactive":H>.7?le="transition":le="spin"}var ze="spin",Ie=!0,M=new IntersectionObserver(function(y){Ie=y[0].isIntersecting},{threshold:0});M.observe(n);var V=!1,m=null,ne=0;function re(){V=!0,clearTimeout(m),m=setTimeout(function(){V=!1},150);var y=yt();y.known&&(q=y.x,j=y.y);var H=ye(q,j);H?(P=!0,ue(q,j)):(P=!1,_.set(9999,9999,0))}window.addEventListener("scroll",re,{passive:!0});function be(){if(se=requestAnimationFrame(be),!!Ie){ne++;var y=Math.min(Ue.getDelta(),.05),H=Ue.elapsedTime;gt(),ze==="interactive"&&le!=="interactive"&&(P=!1,_.set(9999,9999,0),b=!1);var p=le==="transition"||le==="interactive";if(p&&!ce?(ce=!0,ge&&(ge.style.transform="translateY(0)"),pe&&(pe.style.transform="translateY(0)")):!p&&ce&&(ce=!1,ge&&(ge.style.transform="translateY(100%)"),pe&&(pe.style.transform="translateY(100%)")),ze=le,P&&!ye(q,j)&&(P=!1,_.set(9999,9999,0)),le==="spin")c+=w*y,T+=(0-T)*.05;else if(le==="transition")c=c%(Math.PI*2),c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2),c+=(0-c)*.025,T+=(0-T)*.025;else{var X=f-c;X=X%(Math.PI*2),X>Math.PI&&(X-=Math.PI*2),X<-Math.PI&&(X+=Math.PI*2),c+=X*.12,T+=(x-T)*.12}C&&(C.rotation.x=T,C.rotation.y=c,C.scale.setScalar(1),C.position.y=-15);for(var oe=he.userData.positions,ae=0;ae<he.userData.count;ae++)oe[ae*3+1]+=Math.sin(H*.2+ae)*.05,oe[ae*3]+=Math.cos(H*.15+ae*.5)*.03;he.geometry.attributes.position.needsUpdate=!0,he.rotation.y+=1e-4,he.position.x=-c*35*.35,he.position.y=T*28*.35,s.position.x=300+Math.sin(H*.3)*100,s.position.y=350+Math.cos(H*.2)*80,u.intensity=2+Math.sin(H*.5)*.4,d.intensity=.8+Math.sin(H*.4+1)*.3,!(t&&V&&ne%4!==0)&&(Ve(y),a.render(r,e))}}return be(),function(){cancelAnimationFrame(se),window.removeEventListener("mousemove",ke),window.removeEventListener("mousedown",Be),window.removeEventListener("mouseup",qe),window.removeEventListener("scroll",re),clearTimeout(m),M.disconnect(),r.traverse(function(y){y.geometry&&y.geometry.dispose()}),st("home",o),C=null}}function Rn(n){let t=document.querySelector("[data-load-wrap]");if(!t)return null;ve.stop();let r=t.querySelector("[data-load-bg]"),e=t.querySelector("[data-load-progress]"),o=t.querySelector("[data-load-logo]"),a=Array.from(t.querySelectorAll("[data-load-text]")),i=Array.from(t.querySelectorAll("[data-load-reset]:not([data-load-text])")),s=gsap.timeline({defaults:{ease:"loader",duration:3}}).set(t,{display:"block"}).to(e,{scaleX:1}).to(o,{clipPath:"inset(0% 0% 0% 0%)"},"<").to(t.querySelector(".loader__text-wrap"),{autoAlpha:0,duration:.5}).to(e,{scaleX:0,transformOrigin:"right center",duration:.5},"<").add("hideContent","<").fromTo(t,{clipPath:"polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"},{clipPath:"polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",duration:.9,ease:Le},"hideContent").set(t,{display:"none"}).call(()=>{sessionStorage.setItem("visited","1")});if(i.length&&s.set(i,{autoAlpha:1},0),a.length>=2){let u=new SplitText(a[0],{type:"lines,chars",mask:"lines",aria:"hidden"}),l=new SplitText(a[1],{type:"lines,chars",mask:"lines",aria:"hidden"});gsap.set([u.chars,l.chars],{autoAlpha:0,yPercent:125}),gsap.set(a,{autoAlpha:1}),s.to(u.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},0),s.to(u.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},">+=0.4"),s.to(l.chars,{autoAlpha:1,yPercent:0,duration:.6,stagger:{each:.02}},"<"),s.to(l.chars,{autoAlpha:0,yPercent:-125,duration:.4,stagger:{each:.02}},"hideContent-=0.5")}return s}var xe={duration:.8,ease:"expo.out"},Yt=.08,to={dark:{bar:"#000000",text:"#FFFFFF",hoverText:"#000000"},light:{bar:"#E5E5E5",text:"#000000",hoverText:"#000000"}},Fn={right:{prop:"scaleX",origin:"left center"},left:{prop:"scaleX",origin:"right center"},up:{prop:"scaleY",origin:"center bottom"},down:{prop:"scaleY",origin:"center top"}};function zn(n,t){var r=(1-t)*100+"%";return n==="left"?"inset(0% 0% 0% "+r+")":n==="up"?"inset("+r+" 0% 0% 0%)":n==="down"?"inset(0% 0% "+r+" 0%)":"inset(0% "+r+" 0% 0%)"}function no(n,t){var r=document.createElement("div");return r.className="highlight-marker-bar",Object.assign(r.style,{backgroundColor:n,transformOrigin:t}),r}function Ln(n){var t=n.querySelectorAll("[data-highlight-marker-reveal]");if(!t.length)return function(){};var r=[],e=window.matchMedia("(hover: hover) and (pointer: fine)").matches;return t.forEach(function(o){var a=o.getAttribute("data-marker-direction")||"right",i=o.getAttribute("data-marker-theme")||"#000000",s=o.getAttribute("data-marker-scroll-start")||"top 90%",u=i.startsWith("--")&&getComputedStyle(document.body).getPropertyValue(i).trim()||i,l=Fn[a]||Fn.right,d=to[o.getAttribute("data-highlight-marker-reveal")]||null;d&&(u=d.bar);var f=o.closest("[data-cursor-label]"),c={timeline:null,scrollTrigger:null,split:null,listeners:[]},x=!1,T=SplitText.create(o,{type:"lines",linesClass:"highlight-marker-line",aria:"none",autoSplit:!0,onSplit:function(b){c.timeline&&c.timeline.kill(),c.scrollTrigger&&c.scrollTrigger.kill(),o.querySelectorAll(".highlight-marker-bar").forEach(function(B){B.remove()}),c.listeners.forEach(function(B){B.el.removeEventListener(B.type,B.fn)}),c.listeners=[],x=!1;var E=b.lines,h=gsap.timeline({paused:!0,onComplete:function(){x=!0}});if(E.forEach(function(B,W){gsap.set(B,{position:"relative",overflow:"hidden"});var P=no(u,l.origin);gsap.set(P,{[l.prop]:0}),B.appendChild(P),d&&(gsap.set(B,{zIndex:0,color:d.text}),gsap.set(P,{zIndex:-1})),h.to(P,{[l.prop]:1,duration:xe.duration,ease:xe.ease},W*Yt);var q=function(){x&&(gsap.to(P,{[l.prop]:0,duration:xe.duration,ease:xe.ease}),d&&gsap.to(B,{color:d.hoverText,duration:xe.duration,ease:xe.ease}))},j=function(){x&&(gsap.to(P,{[l.prop]:1,duration:xe.duration,ease:xe.ease}),d&&gsap.to(B,{color:d.text,duration:xe.duration,ease:xe.ease}))};!d&&e&&(B.addEventListener("mouseenter",q),B.addEventListener("mouseleave",j),c.listeners.push({el:B,type:"mouseenter",fn:q},{el:B,type:"mouseleave",fn:j}))}),c.timeline=h,f){h.kill();var w=o.querySelectorAll(".highlight-marker-bar");gsap.set(E,{clipPath:zn(a,0)});var D=function(B){gsap.to(w,{[l.prop]:B,duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0}),gsap.to(E,{clipPath:zn(a,B),duration:xe.duration,ease:xe.ease,stagger:Yt,overwrite:!0})},$=function(){D(1)},S=function(){D(0)};f.addEventListener("cursorlabel:enter",$),f.addEventListener("cursorlabel:leave",S),c.listeners.push({el:f,type:"cursorlabel:enter",fn:$},{el:f,type:"cursorlabel:leave",fn:S});return}var _=ScrollTrigger.create({trigger:o,start:s,once:!0,onEnter:function(){h.play()}});c.scrollTrigger=_}});c.split=T,r.push(c)}),function(){r.forEach(function(o){o.timeline&&o.timeline.kill(),o.scrollTrigger&&o.scrollTrigger.kill(),o.listeners.forEach(function(a){a.el.removeEventListener(a.type,a.fn)}),o.split&&o.split.revert()})}}function Dn(n){if(!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let t=.4,r=.4,e=5,o=n.querySelector("[data-cursor-marquee-status]");if(!o)return;let a=o.querySelectorAll("[data-cursor-marquee-text-target]"),i=n.querySelectorAll("[data-cursor-marquee-text]");if(!i.length)return;let s=gsap.quickTo(o,"x",{duration:r,ease:"power3"}),u=gsap.quickTo(o,"y",{duration:r,ease:"power3"}),l=null,d=f=>{s(f.clientX),u(f.clientY)};return window.addEventListener("pointermove",d,{passive:!0}),i.forEach(f=>{f.addEventListener("mouseenter",()=>{l&&clearTimeout(l);let c=f.getAttribute("data-cursor-marquee-text")||"",x=(c.length||1)/e;a.forEach(T=>{T.textContent=c,T.style.animationPlayState="running",T.style.animationDuration=x+"s"}),o.setAttribute("data-cursor-marquee-status","active")}),f.addEventListener("mouseleave",()=>{o.setAttribute("data-cursor-marquee-status","not-active"),l&&clearTimeout(l),l=setTimeout(()=>{a.forEach(c=>{c.style.animationPlayState="paused"})},t*1e3)})}),o.setAttribute("data-cursor-marquee-status","not-active"),function(){window.removeEventListener("pointermove",d),clearTimeout(l),gsap.killTweensOf(o)}}function kn(n){let t=[...n.querySelectorAll("video[autoplay]")];if(!t.length)return;let r=o=>{let a=o.play();a&&a.catch&&a.catch(function(){})},e=new IntersectionObserver(o=>{o.forEach(a=>{let i=a.target;a.isIntersecting?r(i):i.paused||i.pause()})},{rootMargin:"100% 0px"});return t.forEach(o=>{o.muted=!0,e.observe(o)}),()=>e.disconnect()}function Un(n){let t=n.querySelectorAll("[data-flip-element='wrapper']"),r=n.querySelector("[data-flip-element='target']");if(t.length<2||!r)return;let e;function o(){e&&(e.kill(),gsap.set(r,{clearProps:"all"})),e=gsap.timeline({scrollTrigger:{trigger:t[0],start:"center center",endTrigger:t[t.length-1],end:"center center",scrub:.25,onUpdate:function(s){window._flipProgress=s.progress}}}),t.forEach(function(s,u){let l=u+1;if(l<t.length){let d=t[l],f=d.getBoundingClientRect(),c=s.getBoundingClientRect(),x=f.top+window.pageYOffset+d.offsetHeight/2,T=c.top+window.pageYOffset+s.offsetHeight/2,b=x-T;e.add(Flip.fit(r,d,{duration:b,ease:"none"}))}})}o();let a,i=function(){clearTimeout(a),!Vt()&&(a=setTimeout(function(){Vt()||o()},100))};return window.addEventListener("resize",i),function(){clearTimeout(a),window.removeEventListener("resize",i),e&&e.kill(),window._flipProgress=0}}var ro="150%";function oo(n){let t=[];return n.querySelectorAll("textPath").forEach(function(r){let e=r.textContent;r.textContent="";for(let o of e){if(o===" "){r.append(" ");continue}let a=document.createElementNS("http://www.w3.org/2000/svg","tspan");a.textContent=o,r.append(a),t.push(a)}}),t}var St=new WeakMap;function In(n){let t=n.querySelector('[data-circular-text="wrap"]');if(!t)return function(){};let r=Array.from(t.querySelectorAll('[data-circular-text="svg"] [data-circular-text="line"]'));if(!r.length)return function(){};let e=r.map(function(a){return Array.from(a.querySelectorAll("textPath")).map(function(i){return i.textContent})}),o=r.map(oo);return o.forEach(function(a){gsap.set(a,{fillOpacity:0})}),St.set(n,{wrap:t,lines:r,lineChars:o}),function(){St.delete(n),r.forEach(function(a,i){a.querySelectorAll("textPath").forEach(function(s,u){s.textContent=e[i][u]})})}}function Hn(n,t){return n.lines.forEach(function(r,e){let o=n.lineChars[e];o.length&&t.fromTo(o,{fillOpacity:0},{fillOpacity:1,stagger:{amount:.7,from:"start"},duration:.7/o.length,ease:"steps(1)"},(parseFloat(r.dataset.at)||0)*.7)}),t}function _n(n,t){let r=St.get(n);return r&&t.contains(r.wrap)?Hn(r,gsap.timeline()):null}function On(n){let t=St.get(n);if(!t||t.wrap.closest('[data-scroll-driven="wrap"]'))return function(){};let r=Hn(t,gsap.timeline({scrollTrigger:{trigger:t.wrap,start:"top top",end:"+="+ro,pin:!0,scrub:!0}}));return function(){r.scrollTrigger&&r.scrollTrigger.kill(!0),r.kill()}}var Ce=170,Ct=[[0,[0,1]],[0,[1,1]],[0,[2,4,4,4]],[0,[3,6,6,6]],[0,[2,4,4,5]],[0,[3,6,6,7]],[1,[0,0]],[1,[1,2]],[1,[2,3,4,4]],[1,[3,5,5,5]],[1,[3,7,7,7]],[1,[3,5,5,6]],[2,[0,0]],[2,[1,2]],[2,[2,3,4,4]],[2,[3,5,5,5]],[2,[3,7,7,7]],[2,[3,5,5,6]],[3,[0,1]],[3,[1,1]],[3,[2,3,4,4]],[3,[3,5,5,5]],[3,[3,7,7,7]],[3,[3,5,5,6]]],$t="sine.inOut",ao=1,Bn={stagger:40},jt=[{at:0,cols:{1:[130,480],2:[110,500],3:[50,560],4:[90,540],5:[20,600],6:[50,580],7:[0,620]}},{at:0,cols:{4:[30,480]}},{at:0,cols:{5:[0,500],6:[60,460],7:[20,520]}}],wt={duration:935,ease:"sine.in"},pt={at:.6,duration:170,stagger:40,ease:"expo.out"},io=100,At=.5,so=680,qn="http://www.w3.org/2000/svg",Kt=new WeakMap;function Gn(n){let t=n.querySelector('[data-scroll-driven="wrap"]'),r=t&&t.querySelector('[data-scroll-driven="stage"]');if(!r||getComputedStyle(t).display==="none")return function(){};let e=document.createElementNS(qn,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("fill","currentColor"),e.style.cssText="display:block;position:absolute;left:0;top:-100lvh;width:100%;height:calc(100% + 100lvh);overflow:hidden;pointer-events:none";let o=document.createElementNS(qn,"path");e.appendChild(o),r.appendChild(e);let a=Ct.map(function([,u]){return{x:u[0]*Ce,y:-Ce,a:0,b:0,o:u.length===2}}),i=Array.from(t.querySelectorAll('[data-scroll-driven="om"]')).map(function(u){return SplitText.create(u,{type:"lines",mask:"lines",aria:"none"})}),s=i.flatMap(function(u){return u.lines});return gsap.set(s,{yPercent:110}),Kt.set(n,{wrap:t,stage:r,svg:e,path:o,blocks:a,omLines:s}),function(){Kt.delete(n),e.remove(),i.forEach(function(u){u.revert()})}}function Wn(n){let t=Kt.get(n);if(!t)return function(){};let r={w:0,h:0,top:0,W:0,H:0},e=function(){let c=t.stage.getBoundingClientRect(),x=t.svg.getBoundingClientRect();r.w=c.width,r.h=c.height,r.top=c.top-x.top,r.W=x.width,r.H=x.height},o={v:0},a={v:0},i=0,s=function(){let c=r.w/1360,x=o.v*i,T="";if(t.blocks.forEach(function(b){let E=Math.max(b.y,0),h=Math.min(b.y+Ce,680);if(h<=E)return;let w=(b.x+b.a+b.b)*c,D=r.top+E*c-(b.o?x:0),$=(h-E)*c;T+="M"+w.toFixed(2)+" "+D.toFixed(2)+"h"+(Ce*c).toFixed(2)+"v"+$.toFixed(2)+"h"+(-Ce*c).toFixed(2)+"Z"}),t.path.setAttribute("d",T),a.v>0){let b=r.w*.75,E=r.top+r.h*.5,h=a.v*Math.hypot(b,r.h*.5)*1.01;t.svg.style.clipPath='path(evenodd, "M-1 -1H'+(r.W+1).toFixed(2)+"V"+(r.H+1).toFixed(2)+"H-1Z M"+(b-h).toFixed(2)+" "+E.toFixed(2)+" a"+h.toFixed(2)+" "+h.toFixed(2)+" 0 1 0 "+(2*h).toFixed(2)+" 0 a"+h.toFixed(2)+" "+h.toFixed(2)+" 0 1 0 "+(-2*h).toFixed(2)+' 0Z")'}else t.svg.style.clipPath=""},u=!0,l=function(){u=!0},d=function(){u&&(u=!1,s())},f=gsap.context(function(){let c=function(){return t.stage.clientWidth/1360},x=function(){let A=document.querySelector("[data-menu-status]"),k=A?A.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.wrap.offsetHeight,k)},T=function(){return Math.ceil(x()+t.stage.getBoundingClientRect().height)},b=Ce,E=gsap.timeline({paused:!0,onUpdate:l});jt.slice(1).forEach(function(A,k){let U=k+1;Ct.forEach(function([,G],N){if(G.length<U+2||G[U]===G[U+1])return;let[C,g]=A.cols[G[U+1]];E.fromTo(t.blocks[N],{b:(G[U]-G[1])*Ce},{b:(G[U+1]-G[1])*Ce,duration:g,ease:$t,immediateRender:!1},b+A.at+C)})});let h=E.duration();E.fromTo(a,{v:0},{v:1,duration:wt.duration,ease:wt.ease,immediateRender:!1},h),t.omLines.length&&E.fromTo(t.omLines,{yPercent:110},{yPercent:0,duration:pt.duration,stagger:pt.stagger,ease:pt.ease,immediateRender:!1},h+pt.at*wt.duration);let w=h-b+pt.at*wt.duration+io,D=_n(n,t.wrap);D&&D.pause();let $=function(){return Math.ceil(x())},S=function(){return $()+so*c()},_=function(){return S()+T()},B=function(){let A=_()+(E.duration()-b)*c();return D?Math.max(A,_()+w*c()+1.5*window.innerHeight):A},W=ScrollTrigger.create({trigger:t.wrap,start:function(){return"clamp(top "+x()+"px)"},end:function(){return"+="+B()},pin:!0,onRefresh:function(){e(),i=T(),s()}}),P=function(A){return function(){return W.start+A()}},q=function(){return window.innerHeight*ao-x()};[0,1,2,3].forEach(function(A){let k=gsap.timeline({onUpdate:l,scrollTrigger:{trigger:t.wrap,start:function(){return W.start-q()+A*Bn.stagger*c()},end:function(){return W.start-(3-A)*Bn.stagger*c()},scrub:!0}});Ct.forEach(function([U,G],N){G[0]===A&&k.fromTo(t.blocks[N],{y:-Ce},{y:U*Ce,duration:1,ease:$t,immediateRender:!1},0)})});let j=gsap.timeline({onUpdate:l});Ct.forEach(function([,A],k){if(A[0]===A[1])return;let[U,G]=jt[0].cols[A[1]];j.fromTo(t.blocks[k],{a:0},{a:(A[1]-A[0])*Ce,duration:G,ease:$t,immediateRender:!1},jt[0].at+U)}),ScrollTrigger.create({animation:j,trigger:t.wrap,start:P($),end:P(function(){return $()+j.duration()*c()}),scrub:At}),gsap.fromTo(o,{v:0},{v:1,ease:"none",immediateRender:!1,onUpdate:l,scrollTrigger:{trigger:t.wrap,start:P(S),end:P(_),scrub:At}}),ScrollTrigger.create({animation:E,trigger:t.wrap,start:P(function(){return _()-b*c()}),end:P(function(){return _()+(E.duration()-b)*c()}),scrub:At}),D&&ScrollTrigger.create({animation:D,trigger:t.wrap,start:P(function(){return _()+w*c()}),end:P(function(){return _()+w*c()+1.5*window.innerHeight}),scrub:At})});return gsap.ticker.add(d),function(){gsap.ticker.remove(d),f.revert()}}var Te=1920,Me=1080,Zt="#E5E5E5",Jt="#000000",Nn="http://www.w3.org/2000/svg";function Xn(n){let t=n.querySelector("[data-house]");if(!t)return;let r=document.createElementNS(Nn,"svg");r.setAttribute("viewBox",`0 0 ${Te} ${Me}`),r.setAttribute("preserveAspectRatio","none"),r.setAttribute("aria-hidden","true"),r.style.cssText="display:block;width:100%;height:100%;";let e=(v,I)=>{let R=document.createElementNS(Nn,v);return R.setAttribute("fill",I),r.appendChild(R),R},o=e("polygon",Zt),a=e("polygon",Jt),i=e("rect",Jt),s=e("rect",Zt),u=e("rect",Zt),l=e("rect",Jt);[i,s,u,l].forEach(v=>v.setAttribute("shape-rendering","crispEdges")),t.appendChild(r);let d=(v,I,R,ee,te)=>{v.setAttribute("x",I),v.setAttribute("y",R),v.setAttribute("width",Math.max(0,ee)),v.setAttribute("height",Math.max(0,te))},f={x:Te*(2/3),y:Me*(1/3)},c=.1,x=.9,T={x:f.x,y:f.y},b={x:f.x,y:f.y},E={x:f.x,y:f.y},h=!1,w=()=>gsap.to(E,{x:gsap.utils.random(Te*.327,Te*.807),duration:gsap.utils.random(4,7),ease:"sine.inOut",onComplete:w}),D=()=>gsap.to(E,{y:gsap.utils.random(Me*.193,Me*.673),duration:gsap.utils.random(2,4),ease:"sine.inOut",onComplete:D});w(),D();function $(){let v=gsap.utils.clamp(Te*c,Te*x,T.x),I=Te-v,R=gsap.utils.clamp(Me*c,Me*x,T.y),ee=Me-R;o.setAttribute("points",`0,${R} ${v},0 ${Te},${R} ${Te},${Me} 0,${Me}`),a.setAttribute("points",`${Te},${R} ${v},0 ${v},${R}`),d(i,0,R,v,ee);let te=v*.25,z=ee*(2/3);d(s,v/2-te/2,R+ee-z,te,z),d(u,v,R,I,ee);let O=I*.5,F=ee/3;d(l,v+I/2-O/2,R+ee/2-F/2,O,F)}let S=.1,_=.03;function B(){let I=1-Math.pow(1-(h?S:_),gsap.ticker.deltaRatio(60)),R=h?b:E;T.x+=(R.x-T.x)*I,T.y+=(R.y-T.y)*I,$()}let W=(v,I)=>{let R=t.getBoundingClientRect();!R.width||!R.height||(b.x=gsap.utils.clamp(0,Te,(v-R.left)/R.width*Te),b.y=gsap.utils.clamp(0,Me,(I-R.top)/R.height*Me),h=!0)},P=()=>{h=!1},q=(v,I)=>{let R=t.getBoundingClientRect();v>=R.left&&v<=R.right&&I>=R.top&&I<=R.bottom?W(v,I):P()},A=window.matchMedia("(hover: hover) and (pointer: fine)").matches?_e(q):null,k=v=>{let I=v.touches[0];I&&W(I.clientX,I.clientY)},U={passive:!0};t.addEventListener("touchstart",k,U),t.addEventListener("touchmove",k,U),t.addEventListener("touchend",P,U),t.addEventListener("touchcancel",P,U);let G=!1,N=()=>{G||(G=!0,gsap.ticker.add(B))},C=()=>{G&&(G=!1,gsap.ticker.remove(B))},g=ScrollTrigger.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:v=>v.isActive?N():C()});return $(),N(),function(){C(),g.kill(),gsap.killTweensOf(E),A&&A(),t.removeEventListener("touchstart",k,U),t.removeEventListener("touchmove",k,U),t.removeEventListener("touchend",P,U),t.removeEventListener("touchcancel",P,U),r.remove()}}var co="http://www.w3.org/2000/svg";var lo=4.1343749999999995,uo="#AFAFAF",vo="#000000",fo=5e3,po=[{deg:0,dx:1,dy:0},{deg:90,dx:0,dy:1},{deg:180,dx:-1,dy:0},{deg:270,dx:0,dy:-1}],mo=0,Yn=(n,t)=>{if(n<0||t<0||n>=20||t>=20)return!1;let r=20/2;return Math.hypot(n+.5-r,t+.5-r)<=r},De=(n,t)=>{let r=document.createElementNS(co,n);return Object.keys(t).forEach(e=>r.setAttribute(e,t[e])),r};function $n(n){let t=n.querySelectorAll("[data-pulse-dots]");if(!t.length)return;let r=[];return t.forEach(e=>{let o="pulse-dots-liquid-"+ ++mo;e.setAttribute("data-pulse-dots-paused","");let a=De("svg",{class:"pulse-dots__svg",viewBox:"0 0 1000 1000","aria-hidden":"true"});a.style.setProperty("--pd-step",`${31.5}px`);let i=De("filter",{id:o,filterUnits:"userSpaceOnUse",x:0,y:0,width:1e3,height:1e3});i.append(De("feGaussianBlur",{in:"SourceGraphic",stdDeviation:lo.toFixed(2)}),De("feColorMatrix",{values:"1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 20 -10"}));let s=De("defs",{});s.appendChild(i);let u=De("rect",{width:1e3,height:1e3,fill:uo}),l=De("g",{filter:`url(#${o})`,fill:vo});for(let f=0;f<20;f++)for(let c=0;c<20;c++){if(!Yn(c,f))continue;let x=po.filter(w=>Yn(c+w.dx,f+w.dy)),T=x[Math.floor(Math.random()*x.length)],b=185+c*31.5+27.5625/2,E=185+f*31.5+27.5625/2,h=De("g",{transform:`rotate(${T.deg} ${b} ${E})`});h.style.setProperty("--anim-delay",`-${Math.floor(Math.random()*fo)}ms`),h.append(De("circle",{class:"pulse-dots__dot is--first",cx:b,cy:E,r:27.5625/2}),De("circle",{class:"pulse-dots__dot is--last",cx:b,cy:E,r:27.5625/2})),l.appendChild(h)}a.append(s,u,l),e.appendChild(a);let d=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onToggle:f=>e.toggleAttribute("data-pulse-dots-paused",!f.isActive)});e.toggleAttribute("data-pulse-dots-paused",!d.isActive),r.push(()=>{d.kill(),e.removeAttribute("data-pulse-dots-paused"),a.remove()})}),()=>r.forEach(e=>e())}var Mt=`#version 300 es
// Copyright (c) Unicorn Studio. Licensed under the Unicorn Studio Commercial License.
// Unauthorized copying, redistribution, or use in competing products is prohibited.
precision mediump float;in vec3 aVertexPosition;
in vec2 aTextureCoord;uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;out vec2 vTextureCoord;
out vec3 vVertexPosition;void main() {
gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
vTextureCoord = aTextureCoord;
}`,jn=`#version 300 es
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
}`,Zn=[`#version 300 es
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
}`],Jn=`#version 300 es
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
}`,Qn=`#version 300 es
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
}fragColor = color;}`,er=`#version 300 es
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
}`,tr=[`#version 300 es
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
fragColor = color;}`],nr=[`#version 300 es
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
}`],rr=`#version 300 es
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
}`;var Qt=60,ho=1.5,xo=1,or=150,en=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);function ar(n){let t=n.querySelector("[data-dots-fx]");if(!t||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=document.createElement("canvas");r.setAttribute("aria-hidden","true"),Object.assign(r.style,{position:"absolute",inset:"0",width:"100%",height:"100%",display:"block"}),getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.appendChild(r);let e=r.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1});if(!e){r.remove();return}let o=!!e.getExtension("EXT_color_buffer_float"),a=e.getExtension("KHR_parallel_shader_compile");function i(z,O){let F=e.createShader(z);return e.shaderSource(F,O),e.compileShader(F),F}let s=[];function u(z,O=jn){let F=e.createProgram(),J=i(e.VERTEX_SHADER,O),Q=i(e.FRAGMENT_SHADER,z);e.attachShader(F,J),e.attachShader(F,Q),e.bindAttribLocation(F,0,"aVertexPosition"),e.bindAttribLocation(F,1,"aTextureCoord"),e.linkProgram(F);let se={p:F,v:J,f:Q,loc:{}};return s.push(se),se}function l(z){let{p:O,v:F,f:J}=z;e.getProgramParameter(O,e.LINK_STATUS)||console.error("[dots-fx]",e.getProgramInfoLog(O),e.getShaderInfoLog(F),e.getShaderInfoLog(J));let Q=e.getProgramParameter(O,e.ACTIVE_UNIFORMS);for(let se=0;se<Q;se++){let Y=e.getActiveUniform(O,se);z.loc[Y.name]=e.getUniformLocation(O,Y.name)}e.deleteShader(F),e.deleteShader(J)}let d={bg:u(Kn,Mt),shapes:Zn.map(z=>u(z,Jn)),trailSim:u(er,Mt),trail:u(Qn),blur:tr.map(z=>u(z)),bloom:nr.map(z=>u(z)),gmap:u(rr,Mt)},f=e.createVertexArray();e.bindVertexArray(f);let c=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,c),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),e.STATIC_DRAW),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,3,e.FLOAT,!1,0,0);let x=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,x),e.bufferData(e.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),e.STATIC_DRAW),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,0,0);let T=[];function b(z,O,F=!1){let J=e.createTexture();e.bindTexture(e.TEXTURE_2D,J),F&&o?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,z,O,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,z,O,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let Q=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,Q),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,J,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT);let se={tex:J,fb:Q,w:z,h:O};return T.push(se),se}function E(){T.forEach(z=>{e.deleteTexture(z.tex),e.deleteFramebuffer(z.fb)}),T.length=0}function h(z,O,F,J){e.useProgram(z.p);let Q=O?O.w:r.width,se=O?O.h:r.height;e.bindFramebuffer(e.FRAMEBUFFER,O?O.fb:null),e.viewport(0,0,Q,se);let Y=z.loc;Y.uMVMatrix&&e.uniformMatrix4fv(Y.uMVMatrix,!1,en),Y.uPMatrix&&e.uniformMatrix4fv(Y.uPMatrix,!1,en),Y.uTextureMatrix&&e.uniformMatrix4fv(Y.uTextureMatrix,!1,en),Y.uResolution&&e.uniform2f(Y.uResolution,Q,se),Y.uArtboardResolution&&e.uniform2f(Y.uArtboardResolution,1920,1920),Y.uAspectRatio&&e.uniform1f(Y.uAspectRatio,1),Y.uMousePos&&e.uniform2f(Y.uMousePos,w.x,w.y),Y.uIsMask&&e.uniform1i(Y.uIsMask,0),Y.uParentTrackMouse&&e.uniform1f(Y.uParentTrackMouse,0);let Pe=0;Object.keys(F).forEach(fe=>{Y[fe]&&(e.activeTexture(e.TEXTURE0+Pe),e.bindTexture(e.TEXTURE_2D,F[fe].tex),e.uniform1i(Y[fe],Pe),Pe++)}),Object.keys(J||{}).forEach(fe=>{if(!Y[fe])return;let Re=J[fe];Array.isArray(Re)?e.uniform2f(Y[fe],Re[0],Re[1]):e.uniform1f(Y[fe],Re)}),e.drawArrays(e.TRIANGLE_STRIP,0,4)}let w={x:.5,y:.5},D={x:.5,y:.5},$=0,S=null,_=0;function B(){E();let z=Math.min(ho,window.devicePixelRatio||1),O=Math.max(1,Math.round(t.clientWidth*z)),F=Math.max(1,Math.round(t.clientHeight*z));r.width=O,r.height=F;let J=Y=>[Math.max(1,Math.round(O*Y)),Math.max(1,Math.round(F*Y))];S={a:b(O,F),b:b(O,F),pp:[b(...J(.5),!0),b(...J(.5),!0)],trail:b(O,F),blur1:b(...J(1)),blur2:b(...J(1)),blur3:b(...J(1)),blur4:b(...J(1)),bth:b(...J(1)),bd1:b(...J(1)),bd2:b(...J(1)),bs1:b(...J(1)),bs2:b(...J(1)),bloom:b(O,F)},h(d.bg,S.a,{});let Q=S.a,se=S.b;d.shapes.forEach(Y=>{h(Y,se,{uBgTexture:Q});let Pe=Q;Q=se,se=Pe}),S.base=Q,_=0}function W(){if(!S)return;let z=S.pp[_],O=S.pp[1-_];h(d.trailSim,O,{uPingPongTexture:z},{uTime:$,uPreviousMousePos:[D.x,D.y]}),_=1-_,h(d.trail,S.trail,{uTexture:S.base,uPingPongTexture:O}),h(d.blur[0],S.blur1,{uTexture:S.trail}),h(d.blur[1],S.blur2,{uTexture:S.blur1}),h(d.blur[2],S.blur3,{uTexture:S.blur2}),h(d.blur[3],S.blur4,{uTexture:S.blur3});let F=S.blur4;h(d.bloom[0],S.bth,{uTexture:F}),h(d.bloom[1],S.bd1,{uTexture:S.bth}),h(d.bloom[2],S.bd2,{uTexture:S.bd1,uBgTexture:F}),h(d.bloom[3],S.bs1,{uTexture:S.bd2}),h(d.bloom[4],S.bs2,{uTexture:S.bs1,uBgTexture:F}),h(d.bloom[5],S.bloom,{uTexture:S.bs2,uBgTexture:F}),h(d.gmap,null,{uTexture:S.bloom},{uTime:0}),D.x=w.x,D.y=w.y}let P=or,j=_e((z,O)=>{let F=r.getBoundingClientRect();!F.width||!F.height||(w.x=(z-F.left)/F.width,w.y=1-(O-F.top)/F.height,P=0,N())}),A=null,k=0,U=!1;function G(z){if(!U||P>=or){A=null;return}if(A=requestAnimationFrame(G),z-k<1e3/Qt-1)return;let O=k?Math.min(z-k,100):1e3/Qt;k=z,$+=xo*(O/(1e3/Qt)),W(),P++}function N(){I&&U&&!A&&(D.x=w.x,D.y=w.y,k=0,A=requestAnimationFrame(G))}let C=new IntersectionObserver(([z])=>{U=z.isIntersecting,U?N():A&&(cancelAnimationFrame(A),A=null)});C.observe(t);let g=null,v=new ResizeObserver(()=>{clearTimeout(g),g=setTimeout(()=>{I&&(B(),W())},60)});v.observe(t);let I=!1,R=null;function ee(){R=null,s.forEach(l),I=!0,B(),W()}function te(){s.every(z=>e.getProgramParameter(z.p,a.COMPLETION_STATUS_KHR))?ee():R=requestAnimationFrame(te)}return a?R=requestAnimationFrame(te):ee(),function(){R&&cancelAnimationFrame(R),A&&cancelAnimationFrame(A),A=null,clearTimeout(g),C.disconnect(),v.disconnect(),j(),E(),s.forEach(F=>e.deleteProgram(F.p)),e.deleteBuffer(c),e.deleteBuffer(x),e.deleteVertexArray(f);let O=e.getExtension("WEBGL_lose_context");O&&O.loseContext(),r.remove()}}var bo="#BBC0C8",Po="#FFFFFF";var tn='"Suisseintl Book", Arial, sans-serif';var ir=[{r:650,start:-47.2},{r:625,start:-2.2},{r:600,start:147.8},{r:575,start:-32.2},{r:550,start:27.8}],yo=3,Eo=1.325,mt=5,To=.4,sr=20,So=2;function cr(n){let t=n.querySelectorAll("[data-text-rings]");if(!t.length)return;let r=[],e=gsap.parseEase("power1.inOut"),o=a=>{let i=(a%mt+mt)%mt/mt;return i<.4?1-e(i/.4):i<.6?0:e((i-.6)/.4)};return t.forEach(a=>{let i=(a.getAttribute("data-text")||"").trim();if(!i)return;let s=Array.from(Array(yo).fill(i).join(" ").toUpperCase()),u=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=document.createElement("canvas");l.setAttribute("aria-hidden","true"),Object.assign(l.style,{display:"block",width:"100%",height:"100%"}),a.appendChild(l);let d=l.getContext("2d"),f=[],c=0,x=new Map,T=2;function b(){d.font=`24px ${tn}`,f=s.map(k=>d.measureText(k).width),c=(3363-f.reduce((k,U)=>k+U,0))/(s.length-1)}let E=null;function h(){x=new Map,d.font=`24px ${tn}`;let A=24,k=24*.35,U=[...new Set(s)].filter(g=>g!==" ").map(g=>({ch:g,w:d.measureText(g).width})),G=Math.ceil((A+k+T*2)*w),N=0;U.forEach(g=>{g.sx=N,g.sw=Math.ceil((g.w+T*2)*w),N+=g.sw+2}),E=document.createElement("canvas"),E.width=Math.max(1,N),E.height=Math.max(1,G);let C=E.getContext("2d");C.font=`${24*w}px ${tn}`,C.fillStyle=Po,C.textBaseline="alphabetic",U.forEach(g=>{C.fillText(g.ch,g.sx+T*w,(T+A)*w),x.set(g.ch,{sx:g.sx,sw:g.sw,x:-g.w/2-T,y:-A-T,w:g.sw/w,h:G/w})})}let w=1;function D(){let A=Math.min(So,window.devicePixelRatio||1),k=a.clientWidth;l.width=Math.max(1,Math.round(k*A)),l.height=Math.max(1,Math.round(a.clientHeight*A)),w=l.width/1920}let $=0;function S(){d.setTransform(1,0,0,1,0,0),d.fillStyle=bo,d.fillRect(0,0,l.width,l.height);let A=u?0:e($%sr/sr)*Math.PI*2;ir.forEach((k,U)=>{let G=ir.length-1-U,N=u?0:o($-mt+G*To),C=c+N*Eo*24,g=2*Math.PI*k.r,v=k.start*Math.PI/180+A,I=0;for(let R=0;R<s.length;R++){let ee=f[R];if(I+ee>g)break;let te=x.get(s[R]);if(te){let z=v+(I+ee/2)/k.r,O=Math.cos(z),F=Math.sin(z);d.setTransform(-F*w,O*w,-O*w,-F*w,(960+k.r*O)*w,(960+k.r*F)*w),d.drawImage(E,te.sx,0,te.sw,E.height,te.x,te.y,te.w,te.h)}I+=ee+C}})}let _=(A,k)=>{$+=k/1e3,S()},B=!1,W=()=>{!B&&!u&&(B=!0,gsap.ticker.add(_))},P=()=>{B&&(B=!1,gsap.ticker.remove(_))},q=new ResizeObserver(()=>{D(),h(),S()});q.observe(a),D(),b(),h(),S(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{b(),h(),S()});let j=ScrollTrigger.create({trigger:a,start:"top bottom",end:"bottom top",onToggle:A=>A.isActive?W():P()});j.isActive&&W(),r.push(()=>{P(),j.kill(),q.disconnect(),l.remove()})}),()=>r.forEach(a=>a())}var Ze={radius:4,ease:.12,followEase:.2,ragged:.6,maxSide:.85},lr=n=>{let t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t)},wo=n=>{let t=Math.floor(n),r=n-t,e=r*r*(3-2*r);return lr(t)*(1-e)+lr(t+1)*e};function ur(n){let t=n.querySelector("[data-type-field]");if(!t||!window.matchMedia("(min-width: 992px) and (hover: hover) and (pointer: fine)").matches)return;let r=t.getAttribute("data-text");if(!r||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let e=t.parentElement,o=[],a=null,i=0,s=18,u=0,l=0,d=0,f=-1e5,c=-1e5,x=!1,T=!1;function b(){a&&a.revert(),t.textContent="";let P=getComputedStyle(t);i=parseFloat(P.paddingTop),s=parseFloat(P.lineHeight),u=t.offsetHeight;let q=Math.max(1,Math.floor((u-i-parseFloat(P.paddingBottom))/s)),j=document.createDocumentFragment();for(let A=0;A<q;A++){let k=document.createElement("div");k.className="type-field__row",k.textContent=r,j.appendChild(k)}t.appendChild(j),t.setAttribute("aria-hidden","true"),a=SplitText.create(t.children,{type:"chars",charsClass:"type-field__char",aria:"hidden",autoSplit:!0,onSplit(){o=[...t.children].map((A,k)=>({chars:A.querySelectorAll(".type-field__char"),cur:o[k]?o[k].cur:0,drawn:0}))}})}function E(P){let q=Math.max(0,Math.min(P.chars.length,Math.round(P.cur)));if(q===P.drawn)return;let j=Math.min(q,P.drawn),A=Math.max(q,P.drawn);for(let k=j;k<A;k++)P.chars[k].style.visibility=k<q?"visible":"hidden";P.drawn=q}function h(P,q){if(!o.length)return;let j=Math.min(q,50)/16.667,A=g=>1-Math.pow(1-g,j),k=ve.scroll,U=Math.min(Math.max(l-k,0),d-k-u);c+=(f-U-i-c)*A(Ze.followEase);let G=Math.floor(c/s),N=k*.004,C=x&&f>=l-k&&f<=d-k;for(let g=0;g<o.length;g++){let v=o[g],I=v.chars.length,R=Math.abs(g-G),ee=0;if(C){if(R===0)ee=I;else if(R<=Ze.radius){let te=1-R/(Ze.radius+1);ee=1+Math.min(Ze.maxSide,te*(1-Ze.ragged/2+Ze.ragged*wo(g*1.3+N)))*(I-1)}}v.cur+=(ee-v.cur)*A(Ze.ease),E(v)}}function w(){T||(gsap.ticker.add(h),T=!0)}function D(){T&&(gsap.ticker.remove(h),T=!1)}let $=_e((P,q)=>{c<-1e4&&(c=q),f=q,x=!0}),S=()=>{x=!1};document.documentElement.addEventListener("mouseleave",S),b();let _=ScrollTrigger.create({trigger:e,start:"top bottom",end:"bottom top",onRefresh(P){l=P.start+window.innerHeight,d=P.end},onToggle(P){P.isActive?w():D()}});_.isActive&&w();let B,W=()=>{clearTimeout(B),B=setTimeout(()=>{Math.floor((t.offsetHeight-i-parseFloat(getComputedStyle(t).paddingBottom))/s)!==o.length&&(b(),ScrollTrigger.refresh())},150)};return window.addEventListener("resize",W),function(){D(),clearTimeout(B),$(),document.documentElement.removeEventListener("mouseleave",S),window.removeEventListener("resize",W),_.kill(),a&&a.revert(),t.textContent="",t.removeAttribute("aria-hidden")}}var vr={duration:.5,ease:"power3"};function dr(n){let t=n.querySelectorAll("[data-cursor-label]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];if(t.forEach(e=>{let o=e.querySelector("[data-cursor-label-item]");if(!o)return;let a=gsap.quickTo(o,"x",vr),i=gsap.quickTo(o,"y",vr),s=0,u=0,l=!1,d=new ResizeObserver(()=>{s=o.offsetWidth,u=o.offsetHeight});d.observe(o),s=o.offsetWidth,u=o.offsetHeight;let c=_e((T,b)=>{let E=e.getBoundingClientRect();if(!(T>=E.left&&T<=E.right&&b>=E.top&&b<=E.bottom)){l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")));return}let w=gsap.utils.clamp(0,Math.max(0,E.width-s),T-E.left-s/2),D=gsap.utils.clamp(0,Math.max(0,E.height-u),b-E.top-u/2);if(!l){l=!0,a(w,w),i(D,D),e.dispatchEvent(new CustomEvent("cursorlabel:enter"));return}a(w),i(D)}),x=()=>{l&&(l=!1,e.dispatchEvent(new CustomEvent("cursorlabel:leave")))};document.documentElement.addEventListener("mouseleave",x),r.push(()=>{c(),document.documentElement.removeEventListener("mouseleave",x),d.disconnect(),gsap.killTweensOf(o),gsap.set(o,{clearProps:"transform"})})}),!!r.length)return()=>r.forEach(e=>e())}var Ao=["#555555","#727272","#838383","#B1B1B1","#D3D3D3","#E5E5E5"],Co=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","0","1","2","3","4","5","6","7","8","9","<",">","%","&","@","!","#","$","^","*","(",")","-","_","+","=","{","}","[","]","|","\\",":",";",'"',"?","/","~","`"],Mo="#FFFFFF";var fr="power3.out";function pr(n){let t=n.querySelectorAll("[data-scramble-hover] [data-split]");if(!t.length||!window.matchMedia("(hover: hover) and (pointer: fine)").matches)return;let r=[];return t.forEach(e=>{let o=[],a=[],i=[];function s(){if(a.length&&a[0].isConnected)return;let f=e.querySelectorAll(":scope > div > div");o=(f.length?[...f]:[e]).map(x=>SplitText.create(x,{type:"chars",aria:"none"})),a=o.flatMap(x=>x.chars),i=f.length?[...e.children].map(x=>({el:x,overflow:x.style.overflow})):[],a.forEach(x=>{x.dataset.orig=x.textContent})}function u(f){f.textContent=f.dataset.orig,f.style.border=""}let l=()=>{s(),i.forEach(c=>{c.el.style.overflow="visible"});let f=(a.length-1)/2;a.forEach((c,x)=>{gsap.to(c,{color:Mo,ease:fr,duration:.3,delay:Math.abs(x-f)*.03,overwrite:"auto",onStart:()=>{let T=gsap.utils.random(["0","1"]),b=gsap.utils.random(["0","1","2"]);T==1&&(c.textContent=gsap.utils.random(Co)),b==1&&(c.style.border=`1px solid ${gsap.utils.random(Ao)}`)}})})},d=()=>{if(!a.length)return;let f=getComputedStyle(e).color,c=(a.length-1)/2;i.forEach(x=>{x.el.style.overflow=x.overflow}),a.forEach((x,T)=>{gsap.to(x,{color:f,ease:fr,duration:.3,delay:Math.abs(T-c)*.03,overwrite:"auto",onStart:()=>u(x)})})};e.addEventListener("mouseenter",l),e.addEventListener("mouseleave",d),r.push(()=>{e.removeEventListener("mouseenter",l),e.removeEventListener("mouseleave",d),gsap.killTweensOf(a),o.forEach(f=>f.revert()),o=[],a=[],i=[]})}),()=>r.forEach(e=>e())}var gr="http://www.w3.org/2000/svg";var Ro=[[1,0],[0,1],[2,1],[0,2],[2,2],[1,3]],hr=[[0,[4,4,4]],[0,[6,6,6]],[0,[4,4,5]],[0,[6,6,7]],[1,[3,4,4]],[1,[5,5,5]],[1,[7,7,7]],[1,[5,5,6]],[2,[3,4,4]],[2,[5,5,5]],[2,[7,7,7]],[2,[5,5,6]],[3,[3,4,4]],[3,[5,5,5]],[3,[7,7,7]],[3,[5,5,6]]],Fo=[{4:[30,480]},{5:[0,500],6:[60,460],7:[20,520]}];function mr(n,t,r){let e=document.createElementNS(gr,"rect");return e.setAttribute("x",t),e.setAttribute("y",r),e.setAttribute("width",170),e.setAttribute("height",170),n.appendChild(e),e}function xr(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=[];return t.forEach(function(e){let o=e.firstChild,a=function(u){let l=document.createElementNS(gr,"svg");return l.setAttribute("viewBox","0 0 1360 680"),l.setAttribute("aria-hidden","true"),l.setAttribute("preserveAspectRatio","none"),l.setAttribute("shape-rendering","crispEdges"),l.setAttribute("fill","currentColor"),l.style.cssText=u,e.insertBefore(l,o),r.push(l),l},i=a("display:block;width:100%;height:100%"),s=a("display:block;position:absolute;inset:0;width:100%;height:100%");hr.forEach(function([u,l]){mr(i,l[0]*170,u*170)}),Ro.forEach(function([u,l]){mr(s,u*170,l*170)}),i.setAttribute("data-info-logo-m",""),s.setAttribute("data-info-logo-o","")}),function(){r.forEach(function(e){e.remove()})}}function br(n){let t=Array.from(n.querySelectorAll("[data-info-logo]"));if(!t.length)return function(){};let r=gsap.matchMedia();return r.add("(min-width: 1280px)",function(){t.filter(function(e){return e.getClientRects().length}).forEach(zo)}),function(){r.revert()}}function zo(n){let t=n.parentElement,r=n.querySelector("[data-info-logo-o]"),e=Array.from(n.querySelectorAll("[data-info-logo-m] rect")),o=Array.from(n.querySelectorAll("[data-info-logo-layer]"));function a(){return n.offsetWidth/1360}function i(){let d=document.querySelector("[data-menu-status]"),f=d?d.getBoundingClientRect().bottom:0;return Math.max(window.innerHeight-t.offsetHeight,f)}function s(){let d=n.getBoundingClientRect(),f=t.getBoundingClientRect();return Math.ceil(i()+(d.bottom-f.top))}let u=gsap.timeline({paused:!0});if(Fo.forEach(function(d,f){hr.forEach(function([,c],x){if(c[f]===c[f+1])return;let[T,b]=d[c[f+1]];u.fromTo(e[x],{attr:{x:c[f]*170}},{attr:{x:c[f+1]*170},duration:b,ease:"sine.inOut",immediateRender:!1},T)})}),o.length){let d=u.duration();o.forEach(function(f,c){u.set(f,{visibility:"visible"},d+(1+1*c)*170)}),u.to({},{duration:340},">")}let l=ScrollTrigger.create({trigger:t,start:function(){return"clamp(top "+i()+"px)"},end:function(){return"+="+(s()+u.duration()*a())},pin:!0});gsap.fromTo(r,{y:0},{y:function(){return-s()},ease:"none",snap:{y:1},force3D:!1,scrollTrigger:{trigger:t,start:function(){return l.start},end:function(){return l.start+s()},scrub:!0,invalidateOnRefresh:!0}}),ScrollTrigger.create({animation:u,trigger:t,start:function(){return l.start+s()},end:function(){return l.start+s()+u.duration()*a()},scrub:!0})}function nn(n,t){let r=null;ie(Cn(n)),ie(Xn(n)),ie(pr(n)),ie(Gn(n)),ie(In(n)),ie(xr(n)),ie(Mn(n));let e=document.querySelector("[data-load-wrap]");return e&&(r=t&&!sessionStorage.getItem("visited")?Rn(n):null,r?ie(function(){r.kill()}):(gsap.set(e,{display:"none"}),gsap.set("[data-load-reset]",{autoAlpha:1}))),ie(Ln(n)),ie(Dn(n)),ie(Pt(n)),bt(n),ie(kn(n)),r}function Rt(n){if(ie(Wn(n)),ie(br(n)),ie(On(n)),n.querySelector("[data-flip-element]")){let t=gsap.matchMedia();t.add("(min-width: 992px)",()=>Un(n)),ie(()=>t.revert())}ie(at(n.querySelector("[data-type-field]"),()=>ur(n))),ie(dr(n)),ie(at(n.querySelector("[data-pulse-dots]"),()=>$n(n))),ie(ar(n)),ie(cr(n)),ScrollTrigger.sort()}var Lo={lines:{duration:.8,stagger:.08},words:{duration:.6,stagger:.06},chars:{duration:.4,stagger:.01}};function Ft(n){var t=[];return n.querySelectorAll("[data-split]").forEach(function(r){var e=r.dataset.splitReveal||"lines",o=e==="lines"?"lines":e==="words"?"lines, words":"lines, words, chars";t.push(SplitText.create(r,{type:o,mask:"lines",autoSplit:!0,reduceWhiteSpace:!1,aria:e==="lines"?"none":"auto",deepSlice:!1,onSplit:function(a){gsap.set(r,{autoAlpha:1});var i=Lo[e],s={yPercent:110,duration:i.duration,stagger:i.stagger,ease:"expo.out"};return r._splitInVP===void 0&&(r._splitInVP=ScrollTrigger.isInViewport(r)),r._splitInVP?s.delay=.5:s.scrollTrigger={trigger:r,start:"clamp(top 75%)",once:!0},gsap.from(a[e],s)}}))}),function(){t.forEach(function(r){r.revert()})}}var Sr=Ir(Pr());var yr=window.matchMedia("(prefers-reduced-motion: reduce)"),an=.9;function Er(n){let t=document.querySelector("[data-transition-wrap]"),r=t&&t.querySelector("[data-transition-dark]"),e=gsap.timeline({onComplete:()=>{n.remove(),t&&gsap.set(t,{clearProps:"zIndex"})}});if(yr.matches||!r)return e.set(n,{autoAlpha:0});e.set(t,{zIndex:2}),e.fromTo(r,{autoAlpha:0},{autoAlpha:xt,duration:an,ease:Le},0);let o=gsap.getProperty(n,"y");return e.fromTo(n,{y:o},{y:o-window.innerHeight*.25,duration:an,ease:Le},0),e.set(r,{autoAlpha:0}),e}function sn(n,t,r="100vh"){let e=gsap.timeline();return yr.matches?e.set(n,{autoAlpha:1}):(e.set(n,{zIndex:3},0),e.fromTo(n,{y:r},{y:"0vh",duration:an,ease:Le},0)),e.add("pageReady"),e.call(function(){gsap.set(n,{clearProps:"zIndex"}),t(n)},null,"pageReady"),new Promise(o=>{e.call(o,null,"pageReady")})}function cn(n,t,r){let e=document.querySelector("[data-transition-wrap]"),o=e&&e.querySelector("[data-transition-dark]");e&&gsap.set(e,{zIndex:2}),gsap.set(n,{position:"relative"});let a=sn(n,t,r);return document.documentElement.classList.add("is--entered"),a.then(function(){o&&gsap.set(o,{autoAlpha:0}),e&&gsap.set(e,{clearProps:"zIndex"})})}var Je=null,ln=!1;function un(n){gsap.set(n,{clearProps:"position,top,left,right,transform"}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0}),ve.resize()}function Do(n){let t=n.querySelector("h1")||n;t.hasAttribute("tabindex")||t.setAttribute("tabindex","-1"),t.focus({preventScroll:!0})}var Tr={sync:!0,beforeLeave(n){ln=qt({keepCurtain:!0}),ve.stop(),Je||(Je=Bt()),ScrollTrigger.getAll().forEach(function(t){t.kill(!1)}),gsap.set(n.current.container,{y:-window.scrollY}),window.scrollTo(0,0),ve.scrollTo(0,{immediate:!0,force:!0})},beforeEnter(n){Je||(Je=Bt()),gsap.set(n.next.container,{position:"fixed",top:0,left:0,right:0}),gn(),nn(n.next.container,!1)},leave(n){return Er(n.current.container,n.next.container)},enter(n){return ln&&(fn(),ln=!1),ie(Ft(n.next.container)),sn(n.next.container,un)},afterLeave(){Je&&(Je(),Je=null)},afterEnter(n){hn(n),Rt(n.next.container),ve.start(),ScrollTrigger.refresh(),Do(n.next.container)}};document.addEventListener("DOMContentLoaded",function(){barba.use(Sr.default),barba.init({preventRunning:!0,timeout:7e3,prevent:function({el:n}){if(!n||!n.href)return!1;let t=new URL(n.href,location.href);return!!t.hash&&t.pathname===location.pathname},transitions:[{name:"default",...Tr,once(n){let t=document.querySelector("[data-menu-status]");pn(),mn(),t&&(bt(t),Pt(t)),document.querySelector("[data-load-wrap]")||sessionStorage.setItem("visited","1");let r=n.next.container,e=nn(r,!0);e?(e.pause(0),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),e.play()})}),e.call(function(){let o=document.querySelector("[data-load-bg]");ie(Ft(r)),cn(r,function(a){un(a),Rt(a),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})},o?o.offsetHeight:void 0)},null,"hideContent")):(ve.stop(),requestAnimationFrame(function(){requestAnimationFrame(function(){gsap.ticker.lagSmoothing(50,17),ie(Ft(r)),cn(r,function(o){un(o),Rt(o),ScrollTrigger.refresh(),gsap.delayedCall(0,function(){gsap.ticker.lagSmoothing(0),ve.start()})})})}))}},{name:"self",...Tr}]}),window.addEventListener("pageshow",function(n){n.persisted&&ScrollTrigger.refresh()})});})();

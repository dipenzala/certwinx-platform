import{u as G,j as e}from"./index-CHqWihJi.js";import{r as a}from"./vendor-D2BFiBtA.js";import{Z as A,V as y,a3 as _,S as I,a8 as N,Q as B,a9 as F,D as L,J as U,y as W,Y as R}from"./react-three-fiber.esm-BhztKAnc.js";import{S as b,W as z,g as k}from"./WebGLFallback-B3qf0zP8.js";import{S as V}from"./StudioRig-C20Shfpe.js";import{O as q}from"./OrbitControls-hDNGOZDw.js";import"./gsap-DHEcmNfn.js";import"./extends-CF3RwP-h.js";const O=`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,X=`
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(vNormal, viewDir), 0.0), 2.8);
    float shimmer = 0.88 + 0.12 * sin(vWorldPos.y * 4.5 + uTime * 1.4);
    float alpha = clamp(fresnel * uIntensity * shimmer, 0.0, 0.92);
    gl_FragColor = vec4(uColor, alpha);
  }
`,Q=`
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Y=`
  uniform float uTime;
  uniform vec3 uBaseColor;
  uniform vec3 uPulseColor;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  void main() {
    vec2 grid = abs(fract(vUv * vec2(26.0, 14.0) - 0.5) - 0.5) / 0.04;
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);
    float pulse = smoothstep(0.65, 1.0, sin(vUv.x * 32.0 - uTime * 2.1 + vUv.y * 12.0));
    float scan = smoothstep(0.0, 0.08, abs(fract(vUv.y - uTime * 0.12) - 0.5));
    float band = 1.0 - scan;
    vec3 col = uBaseColor * 0.25 + uPulseColor * (line * (0.28 + 0.85 * pulse) + band * 0.35);
    gl_FragColor = vec4(col, clamp(line * 0.55 + band * 0.25 + 0.08, 0.0, 0.92));
  }
`,H=[{id:"all",label:"All 5 Layers"},{id:"atmosphere",label:"01 Atmosphere"},{id:"surface",label:"02 Tech Surface"},{id:"mechanism",label:"03 Mechanism"},{id:"core",label:"04 AI Core"},{id:"brand",label:"05 CertWinX Motif"}];function Z({activeLayer:h="all",pointer:M={x:0,y:0},particleCount:f=1200}){const n=a.useRef(),l=a.useRef(),u=a.useRef(),d=a.useRef(),g=a.useRef(),x=a.useRef(),c=s=>h==="all"||h===s,j=a.useMemo(()=>{const s=Math.min(f,1800),t=new Float32Array(s*3);for(let r=0;r<s;r++){const o=3.2+Math.random()*5.2,v=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);t[r*3]=o*Math.sin(p)*Math.cos(v),t[r*3+1]=o*Math.cos(p),t[r*3+2]=o*Math.sin(p)*Math.sin(v)}return t},[f]),i=a.useMemo(()=>{const s=[],r=Math.PI*(3-Math.sqrt(5));for(let o=0;o<42;o++){const v=1-o/41*2,p=Math.sqrt(Math.max(0,1-v*v)),C=r*o,E=new y(Math.cos(C)*p,v,Math.sin(C)*p),T=new _().setFromUnitVectors(new y(0,1,0),E),w=.14+o%5*.055,D=.055+o%3*.015;s.push({pos:E.clone().multiplyScalar(1.42+w/2),quat:T,h:w,w:D,color:o%3===0?"#00E5FF":"#008CFF"})}return s},[]),m=a.useMemo(()=>new I({vertexShader:O,fragmentShader:X,uniforms:{uColor:{value:new F("#00E5FF")},uIntensity:{value:1.05},uTime:{value:0}},transparent:!0,depthWrite:!1,blending:B,side:N}),[]),P=a.useMemo(()=>new I({vertexShader:Q,fragmentShader:Y,uniforms:{uTime:{value:0},uBaseColor:{value:new F("#001C38")},uPulseColor:{value:new F("#00E5FF")}},transparent:!0,side:L}),[]),S=a.useMemo(()=>{const s=[];for(let t=0;t<=32;t++){const r=-.8+t/32*Math.PI*1.45;s.push(new y(Math.cos(r)*2.18,Math.sin(r)*.95+t/32*.65-.3,Math.sin(r)*1.72))}return new U(s)},[]);return W((s,t)=>{const r=s.clock.getElapsedTime();if(m.uniforms.uTime.value=r,P.uniforms.uTime.value=r,n.current&&(n.current.rotation.y+=t*.14,n.current.rotation.x=R.lerp(n.current.rotation.x,M.y*.25,.04),n.current.rotation.z=R.lerp(n.current.rotation.z,-M.x*.12,.04)),l.current&&(l.current.rotation.z+=t*.42),u.current&&(u.current.rotation.x-=t*.36),d.current){d.current.rotation.y-=t*.55;const o=1+Math.sin(r*2.4)*.04;d.current.scale.setScalar(o)}g.current&&(g.current.rotation.y=r*.45),x.current&&(x.current.rotation.x=r*.6)}),e.jsxs("group",{ref:n,children:[c("core")&&e.jsxs("group",{ref:d,children:[e.jsxs("mesh",{children:[e.jsx("icosahedronGeometry",{args:[.72,2]}),e.jsx("meshStandardMaterial",{color:"#005FFF",emissive:"#00E5FF",emissiveIntensity:1.6,roughness:.18,metalness:.5})]}),e.jsxs("mesh",{children:[e.jsx("icosahedronGeometry",{args:[.92,1]}),e.jsx("meshBasicMaterial",{color:"#64D8FF",wireframe:!0,transparent:!0,opacity:.55})]})]}),c("mechanism")&&e.jsxs("group",{children:[e.jsxs("mesh",{ref:l,rotation:[Math.PI/2,0,0],children:[e.jsx("torusGeometry",{args:[1.18,.045,12,64]}),e.jsx("meshStandardMaterial",{color:"#CBD5E1",metalness:.92,roughness:.2,emissive:"#005FFF",emissiveIntensity:.35})]}),e.jsxs("mesh",{ref:u,rotation:[.6,.2,0],children:[e.jsx("torusGeometry",{args:[1.28,.032,10,64]}),e.jsx("meshStandardMaterial",{color:"#008CFF",metalness:.9,roughness:.22,emissive:"#00E5FF",emissiveIntensity:.6})]})]}),c("surface")&&e.jsxs("group",{children:[e.jsx("mesh",{material:P,children:e.jsx("sphereGeometry",{args:[1.42,48,36]})}),e.jsxs("mesh",{children:[e.jsx("sphereGeometry",{args:[1.38,32,24]}),e.jsx("meshPhysicalMaterial",{color:"#030712",metalness:.9,roughness:.24,clearcoat:.85,transparent:!0,opacity:h==="mechanism"||h==="core"?.15:.88})]}),i.map((s,t)=>e.jsxs("mesh",{position:s.pos,quaternion:s.quat,children:[e.jsx("boxGeometry",{args:[s.w,s.h,s.w]}),e.jsx("meshStandardMaterial",{color:"#071426",emissive:s.color,emissiveIntensity:.85,metalness:.8,roughness:.2})]},t)),e.jsx("group",{ref:x,children:[0,2.1,4.2].map(s=>e.jsxs("mesh",{position:[Math.cos(s)*1.62,Math.sin(s)*1.62,0],children:[e.jsx("sphereGeometry",{args:[.045,10,10]}),e.jsx("meshBasicMaterial",{color:"#00E5FF"})]},s))})]}),c("brand")&&e.jsxs("group",{children:[e.jsxs("group",{position:[0,0,1.52],scale:.5,children:[e.jsxs("mesh",{rotation:[0,0,Math.PI/4],children:[e.jsx("boxGeometry",{args:[.16,.92,.12]}),e.jsx("meshStandardMaterial",{color:"#008CFF",emissive:"#00E5FF",emissiveIntensity:1.3,metalness:.9,roughness:.18})]}),e.jsxs("mesh",{rotation:[0,0,-Math.PI/4],children:[e.jsx("boxGeometry",{args:[.16,.92,.12]}),e.jsx("meshStandardMaterial",{color:"#DDEBFF",emissive:"#00A8FF",emissiveIntensity:.9,metalness:.92,roughness:.16})]})]}),e.jsxs("mesh",{position:[0,-.35,0],rotation:[.18,0,Math.PI],children:[e.jsx("torusGeometry",{args:[1.95,.055,12,64,Math.PI*.92]}),e.jsx("meshStandardMaterial",{color:"#CBD5E1",metalness:.95,roughness:.18,emissive:"#005FFF",emissiveIntensity:.4})]}),e.jsxs("mesh",{children:[e.jsx("tubeGeometry",{args:[S,48,.032,8,!1]}),e.jsx("meshStandardMaterial",{color:"#00E5FF",emissive:"#00E5FF",emissiveIntensity:1.4,metalness:.8,roughness:.2})]}),e.jsxs("mesh",{position:S.getPoint(1),rotation:[.2,.6,-.5],children:[e.jsx("coneGeometry",{args:[.11,.28,12]}),e.jsx("meshStandardMaterial",{color:"#FFFFFF",emissive:"#00E5FF",emissiveIntensity:1.8})]})]}),c("atmosphere")&&e.jsxs("group",{children:[e.jsx("mesh",{material:m,children:e.jsx("sphereGeometry",{args:[1.82,48,36]})}),e.jsxs("group",{ref:g,children:[e.jsxs("mesh",{rotation:[Math.PI/2.2,.35,0],children:[e.jsx("torusGeometry",{args:[2.55,.012,8,96]}),e.jsx("meshBasicMaterial",{color:"#64D8FF",transparent:!0,opacity:.42})]}),[0,Math.PI*.66,Math.PI*1.33].map((s,t)=>e.jsxs("mesh",{position:[Math.cos(s)*2.55,Math.sin(s)*.4,Math.sin(s)*2.55],children:[e.jsx("boxGeometry",{args:[.12,.06,.16]}),e.jsx("meshStandardMaterial",{color:"#DDEBFF",emissive:"#00E5FF",emissiveIntensity:1.1,metalness:.9,roughness:.2})]},t))]}),e.jsxs("points",{children:[e.jsx("bufferGeometry",{children:e.jsx("bufferAttribute",{attach:"attributes-position",args:[j,3]})}),e.jsx("pointsMaterial",{color:"#64D8FF",size:.032,transparent:!0,opacity:.68,sizeAttenuation:!0})]})]})]})}function oe({heightClass:h="h-[440px] sm:h-[520px] lg:h-[600px]",showControls:M=!0,compact:f=!1}){const{motionLevel:n}=G(),l=k(n),[u,d]=a.useState("all"),[g,x]=a.useState({x:0,y:0}),c=a.useRef(null),j=i=>{const m=c.current?.getBoundingClientRect();m&&x({x:(i.clientX-m.left)/m.width*2-1,y:(i.clientY-m.top)/m.height*2-1})};return l.webglEnabled?e.jsxs("div",{className:"space-y-3",children:[e.jsxs("div",{ref:c,onMouseMove:j,onMouseLeave:()=>x({x:0,y:0}),className:`relative w-full ${h} rounded-3xl overflow-hidden bg-[#020305] border border-[#00E5FF]/20`,"aria-label":"Interactive 3D Mechanical Digital Planet",children:[e.jsx("div",{className:"pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,95,255,0.22),transparent_62%)]"}),e.jsx(z,{fallback:e.jsx(b,{title:"Digital Planet"}),children:e.jsx(a.Suspense,{fallback:e.jsx(b,{title:"Rendering Digital Planet..."}),children:e.jsxs(A,{dpr:l.dpr,camera:{position:[0,.8,f?6.6:5.9],fov:40},gl:{antialias:l.antialias,alpha:!0},children:[e.jsx(V,{intensity:1.1}),e.jsx(Z,{activeLayer:u,pointer:g,particleCount:l.particles}),e.jsx(q,{enableZoom:!f,enablePan:!1,enableDamping:!0,autoRotate:!1})]})})}),e.jsxs("div",{className:"pointer-events-none absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#030712]/80 border border-white/15 font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-cyanx",children:["Drag to Orbit · Layer: ",u.toUpperCase()]})]}),M&&e.jsx("div",{className:"flex flex-wrap gap-1.5",children:H.map(i=>e.jsx("button",{type:"button",onClick:()=>d(i.id),className:`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors border ${u===i.id?"bg-[#005FFF] border-[#00E5FF]/60 text-white":"bg-[#071426]/80 border-white/10 text-slate-300 hover:text-white"}`,children:i.label},i.id))})]}):e.jsx(b,{title:"CertWinX Mechanical Digital Planet",subtitle:"5-layer ecosystem paused in Reduced Motion mode."})}export{H as PLANET_LAYERS,oe as default};

import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Mesh,
  TorusKnotGeometry,
  ShaderMaterial,
  Color,
  DoubleSide,
} from "three";
export function start(el) {
  const gl = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  gl.setPixelRatio(Math.min(devicePixelRatio, 1.4));
  const scene = new Scene(),
    cam = new PerspectiveCamera(38, 1, 0.1, 100);
  const mat = new ShaderMaterial({
    side: DoubleSide,
    uniforms: { clock: { value: 0 }, tint: { value: new Color("#245aff") } },
    vertexShader: `varying vec3 N;varying vec3 V;varying vec2 vUv;
 void main(){vec4 v=modelViewMatrix*vec4(position,1.);V=v.xyz;N=normalMatrix*normal;vUv=uv;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying vec3 N;varying vec3 V;varying vec2 vUv;uniform vec3 tint;uniform float clock;
 float strip(float u,float w){return exp(-abs(u)*w);}
 void main(){
 vec3 n=normalize(N);vec3 eye=normalize(-V);vec3 r=reflect(-eye,n);
 float fr=pow(1.-abs(dot(eye,n)),2.);
 float d=r.y+.28*r.x+.19*sin(r.z*5.+clock);
 vec3 color=vec3(.012,.018,.048)+tint*(.11+.65*pow(max(0.,-d),3.));
 color+=vec3(.76,.89,1.)*(strip(d-.6,10.)+strip(d+.78,38.)+.52*strip(d-.28,66.));
 color+=tint*(.94*strip(d+.25,5.)+fr*1.55);
 color+=vec3(.8,.94,1.)*pow(fr,3.)+vec3(.22,.13,.25)*strip(r.x+.7,5.);
 color+=.18*pow(max(0.,sin(vUv.y*314.159)),12.)*max(.0,d);
 color+=.6*tint*pow(max(0.,cos(vUv.x*37.699-clock*3.)),12.);
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`,
  });
  const knot = new Mesh(new TorusKnotGeometry(1.75, 0.47, 312, 40, 2, 3), mat);
  scene.add(knot);
  el.replaceChildren(gl.domElement);
  let width, height;
  return (t, s, x, y, col) => {
    if (el.clientWidth !== width || el.clientHeight !== height) {
      width = el.clientWidth;
      height = el.clientHeight;
      gl.setSize(width, height, false);
      cam.aspect = width / height;
      cam.updateProjectionMatrix();
    }
    mat.uniforms.clock.value = t;
    mat.uniforms.tint.value.set(col);
    knot.rotation.set(
      0.23 * t + 0.9 * s + y,
      0.24 * t + 4 * s + x,
      0.18 * t + 2 * s,
    );
    cam.position.z =
      (12.5 - 1.8 * Math.sin(s * Math.PI)) / Math.min(1, cam.aspect);
    gl.render(scene, cam);
  };
}

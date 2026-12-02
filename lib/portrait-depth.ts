import * as THREE from "three";

// Adapted from Christian Ortiz's Depth Map Effect: depth-based UV displacement
// and damped pointer movement, with a portrait-specific map and responsive crop.
const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D uPhoto;
  uniform sampler2D uDepth;
  uniform vec2 uPointer;
  uniform vec2 uCrop;
  uniform vec2 uOrigin;
  varying vec2 vUv;
  void main() {
    // A small overscan keeps the edges covered as the portrait moves.
    vec2 uv = ((vUv - 0.5) / 1.035 + 0.5) * uCrop + uOrigin;
    float depth = smoothstep(0.04, 0.98, texture2D(uDepth, uv).r);
    vec2 displacement = uPointer * (depth - 0.42) * 0.024 * uCrop;
    vec2 planeMovement = uPointer * 0.003 * uCrop;
    gl_FragColor = texture2D(uPhoto, clamp(uv + displacement + planeMovement, 0.0, 1.0));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export async function createPortraitDepth(host: HTMLElement, onReady: (active: boolean) => void) {
  const loader = new THREE.TextureLoader();
  const results = await Promise.allSettled([
    loader.loadAsync("/images/weslly-vitor-portrait.png"),
    loader.loadAsync("/images/weslly-vitor-portrait-depth.png"),
  ]);
  if (results.some((result) => result.status === "rejected")) {
    results.forEach((result) => { if (result.status === "fulfilled") result.value.dispose(); });
    throw new Error("Portrait textures could not be loaded");
  }
  const [photo, depth] = results.map((result) => (result as PromiseFulfilledResult<THREE.Texture>).value);
  photo.colorSpace = THREE.SRGBColorSpace;
  depth.colorSpace = THREE.NoColorSpace;
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: "low-power" });
  } catch (error) {
    photo.dispose(); depth.dispose(); throw error;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const target = new THREE.Vector2();
  const current = new THREE.Vector2();
  const material = new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: {
      uPhoto: { value: photo }, uDepth: { value: depth },
      uPointer: { value: current },
      uCrop: { value: new THREE.Vector2(1, 1) },
      uOrigin: { value: new THREE.Vector2() },
    },
    depthTest: false, depthWrite: false,
  });
  const geometry = new THREE.PlaneGeometry(2, 2);
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  const canvas = renderer.domElement;
  host.append(canvas);
  let frame = 0;
  let visible = false;
  let disposed = false;
  let previousTime = 0;

  function draw(time: number) {
    frame = 0;
    if (disposed || !visible || document.hidden) return;
    const dt = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60;
    previousTime = time;
    current.lerp(target, 1 - Math.exp(-9 * dt));
    if (current.distanceToSquared(target) < 0.000001) current.copy(target);
    renderer.render(scene, camera);
    if (!current.equals(target)) frame = requestAnimationFrame(draw);
  }
  function requestDraw() {
    if (!frame && !disposed && visible && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function reset() { target.set(0, 0); requestDraw(); }
  function move(event: PointerEvent) {
    if (event.pointerType === "touch") return;
    const bounds = host.getBoundingClientRect();
    target.set(
      THREE.MathUtils.clamp((event.clientX - bounds.left) / bounds.width * 2 - 1, -1, 1),
      THREE.MathUtils.clamp(1 - (event.clientY - bounds.top) / bounds.height * 2, -1, 1),
    );
    requestDraw();
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const image = photo.image as HTMLImageElement;
    const imageAspect = image.width / image.height;
    const frameAspect = width / height;
    const cropX = Math.min(1, frameAspect / imageAspect);
    const cropY = Math.min(1, imageAspect / frameAspect);
    material.uniforms.uCrop.value.set(cropX, cropY);
    // Match the original object-position: 50% 36% (UV y starts at the bottom).
    material.uniforms.uOrigin.value.set((1 - cropX) * 0.5, (1 - cropY) * 0.64);
    requestDraw();
  }
  function visibilityChange() {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; previousTime = 0; }
    else requestDraw();
  }
  function contextLost(event: Event) { event.preventDefault(); onReady(false); }
  function contextRestored() { resize(); requestDraw(); onReady(true); }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { previousTime = 0; requestDraw(); }
    else { cancelAnimationFrame(frame); frame = 0; target.set(0, 0); current.set(0, 0); }
  });
  const sizes = new ResizeObserver(resize);
  observer.observe(host);
  sizes.observe(host);
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", reset);
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", visibilityChange);
  canvas.addEventListener("webglcontextlost", contextLost);
  canvas.addEventListener("webglcontextrestored", contextRestored);
  resize();
  renderer.render(scene, camera);
  onReady(true);

  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect(); sizes.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", reset);
    window.removeEventListener("blur", reset);
    document.removeEventListener("visibilitychange", visibilityChange);
    canvas.removeEventListener("webglcontextlost", contextLost);
    canvas.removeEventListener("webglcontextrestored", contextRestored);
    geometry.dispose(); material.dispose(); photo.dispose(); depth.dispose();
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
}

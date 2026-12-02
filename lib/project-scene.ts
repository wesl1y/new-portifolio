import * as THREE from "three";
import gsap from "gsap";
import type { Project } from "@/data/portfolio";
import type { ProjectMedia } from "@/data/project-media";
import type { Locale } from "@/lib/locale";

// Arc placement and velocity-driven bending adapted from Mathias Adolfsson's
// Codrops case study (Nov 5, 2026). Media and UI belong to this portfolio.
const vertexShader = `
  varying vec2 vUv;
  uniform float uCurve, uVelocity, uHover, uBarrel, uCenter;
  void main() {
    vUv = uv;
    vec3 p = position;
    float angle = p.x / 1.65;
    p.x = mix(p.x, sin(angle) * 1.65, uCurve);
    p.z -= (1.0 - cos(angle)) * 1.65 * uCurve;
    float dome = sin(uv.x * 3.14159265) * sin(uv.y * 3.14159265);
    p.z += dome * (uHover * 0.055 + clamp(uVelocity, -1.0, 1.0) * 0.035);
    p.x += sin(uv.y * 3.14159265) * clamp(uVelocity, -1.0, 1.0) * 0.012;
    vec4 world = modelMatrix * vec4(p, 1.0);
    if (uBarrel > 0.0) {
      float a = (world.y - uCenter) / 5.0;
      world.y = mix(world.y, sin(a) * 5.0 + uCenter, uBarrel);
      world.z -= (1.0 - cos(a)) * 5.0 * uBarrel;
    }
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;
const fragmentShader = `
  varying vec2 vUv;
  uniform sampler2D uMap;
  uniform float uOpacity, uDim, uVelocity;
  void main() {
    vec2 q = abs(vUv - .5) - vec2(.489, .484);
    float corner = length(max(q, 0.0)) - .011;
    float mask = 1.0 - smoothstep(-.001, .002, corner);
    vec4 color = texture2D(uMap, vUv);
    float split = clamp(uVelocity * .0018, -.007, .007);
    if (abs(split) > .0001) {
      color.r = texture2D(uMap, vUv + vec2(split, 0.0)).r;
      color.b = texture2D(uMap, vUv - vec2(split, 0.0)).b;
    }
    gl_FragColor = vec4(color.rgb * uDim, color.a * uOpacity * mask);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;
type Panel = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
type Options = {
  mount: HTMLElement; projects: Project[]; media: Record<string, ProjectMedia>; locale: Locale;
  onSelect: (index: number) => void; onScreen: (index: number) => void;
  onOpen: (index: number) => void; onReady: () => void; onError: () => void; initialIndex: () => number; scrollDriven?: boolean;
};
export type ProjectScene = {
  go: (index: number) => void; step: (direction: number) => void; seek: (position: number) => void;
  open: (index: number, host: HTMLElement, done: () => void) => void;
  close: (done: () => void) => void;
  screen: (index: number) => void; stepScreen: (direction: number) => void;
  refresh: () => void; dispose: () => void;
};
const modulo = (value: number, length: number) => ((value % length) + length) % length;
const wrap = (value: number, length: number) => modulo(value + length / 2, length) - length / 2;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Image unavailable: ${src}`));
    image.src = src;
  });
}
function textureFor(image: HTMLImageElement | HTMLCanvasElement) {
  const texture = new THREE.Texture(image);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
async function makeCover(project: Project, media: ProjectMedia | undefined, locale: Locale) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600; canvas.height = 900;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f5f6f2"; ctx.fillRect(0, 0, 1600, 900);
  const screens = media?.screenshots;
  if (screens?.length) {
    const portrait = screens[0].height > screens[0].width;
    const items = portrait ? [0, 2, 6].filter(i => i < screens.length) : [0];
    await Promise.all(items.map(async (index, slot) => {
      const image = await loadImage(screens[index].src);
      if (portrait) {
        const height = 790, width = height * image.width / image.height;
        const x = 800 + (slot - (items.length - 1) / 2) * 410 - width / 2;
        ctx.fillStyle = "#2d2c35";
        ctx.beginPath(); ctx.roundRect(x - 6, 49, width + 12, height + 12, 22); ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.roundRect(x, 55, width, height, 17); ctx.clip();
        ctx.drawImage(image, x, 55, width, height); ctx.restore();
      } else {
        const scale = Math.min(1600 / image.width, 900 / image.height);
        const width = image.width * scale, height = image.height * scale;
        ctx.drawImage(image, (1600 - width) / 2, (900 - height) / 2, width, height);
      }
    }));
  } else {
    ctx.fillStyle = "#111a16"; ctx.fillRect(0, 0, 1600, 900);
    ctx.strokeStyle = "#6b8156"; ctx.lineWidth = 2;
    for (let x = 0; x < 1600; x += 100) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 900); ctx.stroke(); }
    ctx.strokeStyle = "#344436";
    for (let y = 0; y < 900; y += 100) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1600, y); ctx.stroke(); }
    ctx.fillStyle = "#c4ef73"; ctx.font = "bold 102px monospace"; ctx.fillText(project.name, 100, 350);
    ctx.font = "32px monospace"; ctx.fillText(project.technologies.slice(0, 3).join(" / "), 104, 450);
    ctx.strokeStyle = "#c4ef73"; ctx.beginPath(); ctx.moveTo(104, 510); ctx.lineTo(1450, 510); ctx.stroke();
    ctx.fillStyle = "#dbe3d5"; ctx.font = "25px monospace";
    ctx.fillText(locale === "pt" ? "VISUAL CONCEITUAL / SEM CAPTURA REAL" : "CONCEPT VISUAL / NOT AN ACTUAL SCREENSHOT", 104, 760);
  }
  return textureFor(canvas);
}

export async function createProjectScene(options: Options): Promise<ProjectScene> {
  const { mount, projects, media, locale } = options;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute("aria-hidden", "true");
  renderer.domElement.className = "project-scene-canvas";
  const geometry = new THREE.PlaneGeometry(1, 1, 64, 40);
  const covers: THREE.Texture[] = [];
  try { covers.push(...await Promise.all(projects.map(p => makeCover(p, media[p.slug], locale)))); }
  catch (error) { renderer.dispose(); geometry.dispose(); throw error; }
  const textures = new Set<THREE.Texture>(covers);
  const materials: THREE.ShaderMaterial[] = [];
  function panel(map: THREE.Texture): Panel {
    const material = new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uMap: { value: map }, uCurve: { value: 1 }, uVelocity: { value: 0 }, uHover: { value: 0 }, uBarrel: { value: 0 }, uCenter: { value: 0 }, uOpacity: { value: 1 }, uDim: { value: 1 } },
    });
    materials.push(material);
    return new THREE.Mesh(geometry, material);
  }
  const scene = new THREE.Scene(), group = new THREE.Group(); scene.add(group);
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 200); camera.position.z = 9;
  const panels = covers.map(map => { const mesh = panel(map); group.add(mesh); return mesh; });
  const heroScene = new THREE.Scene(), heroCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, -2000, 2000);
  heroCamera.position.z = 1000;
  const hero = panel(covers[0]); heroScene.add(hero);
  const gallery = new THREE.Scene(), galleryCamera = new THREE.PerspectiveCamera(38, 1, .1, 200); galleryCamera.position.z = 9;
  const galleryPanels: Panel[] = [];
  let galleryTextures: THREE.Texture[] = [];
  const imageCache = new Map<string, Promise<THREE.Texture>>();
  function clearGallery() {
    galleryPanels.splice(0).forEach(mesh => {
      gallery.remove(mesh); mesh.material.dispose();
      const index = materials.indexOf(mesh.material);
      if (index >= 0) materials.splice(index, 1);
    });
  }
  let galleryScreens: NonNullable<ProjectMedia["screenshots"]> = [];
  let activeHost = mount, disposed = false, visible = true, mode: "carousel" | "opening" | "gallery" | "closing" = "carousel";
  let position = options.initialIndex(), target = position, galleryPosition = 0, galleryTarget = 0, lastSelected = -1, lastScreen = -1;
  let width = 1, height = 1, panelWidth = 1, panelHeight = 1, frame = 0, previousTime = 0, hovered = -1;
  let tiltX = 0, tiltY = 0, pointerX = 0, pointerY = 0, requestToken = 0;
  const transition = { progress: 0, fade: 0 };
  let openingPose = { x: 0, y: 0, width: 1, height: 1, rotation: 0 };
  let timeline: gsap.core.Timeline | null = null;
  const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
  let drag: { id: number; x: number; y: number; last: number; time: number; velocity: number; moved: boolean; vertical: boolean } | null = null;
  const cleanups: (() => void)[] = [];
  mount.appendChild(renderer.domElement);

  function wake() {
    if (!disposed && !frame && (visible || mode !== "carousel") && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function resize() {
    const rect = activeHost.getBoundingClientRect();
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height; camera.updateProjectionMatrix();
    galleryCamera.aspect = width / height; galleryCamera.updateProjectionMatrix();
    heroCamera.left = -width / 2; heroCamera.right = width / 2;
    heroCamera.top = height / 2; heroCamera.bottom = -height / 2; heroCamera.updateProjectionMatrix();
    const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(19)) * 9;
    panelWidth = Math.min(viewHeight * width / height * (width < 650 ? .80 : .56), viewHeight * 1.52);
    panelHeight = panelWidth / (16 / 9);
    wake();
  }
  function updateCarousel(delta: number) {
    const old = position;
    position += (target - position) * (1 - Math.exp(-delta * 11));
    const velocity = (position - old) / Math.max(delta, .001);
    tiltX += (pointerY * .018 - tiltX) * .08; tiltY += (pointerX * .026 - tiltY) * .08;
    group.rotation.set(tiltX, tiltY, 0);
    const radiusX = panelWidth * 2.6, radiusZ = panelWidth * .78;
    panels.forEach((mesh, i) => {
      const offset = wrap(i - position, projects.length), angle = offset * panelWidth * 1.16 / radiusX;
      mesh.position.set(Math.sin(angle) * radiusX, 0, (Math.cos(angle) - 1) * radiusZ);
      mesh.rotation.y = angle * .60;
      const scale = 1 - Math.min(Math.abs(angle) * .12, .22);
      mesh.scale.set(panelWidth * scale, panelHeight * scale, panelWidth * scale);
      mesh.material.uniforms.uOpacity.value = 1 - THREE.MathUtils.smoothstep(Math.abs(angle), 1.3, 1.57);
      mesh.material.uniforms.uDim.value = 1 - Math.min(.3, Math.abs(angle) * .17);
      mesh.material.uniforms.uVelocity.value = velocity * .12;
      mesh.material.uniforms.uHover.value += ((i === hovered ? 1 : 0) - mesh.material.uniforms.uHover.value) * .12;
      mesh.visible = Math.abs(angle) < 1.6;
    });
    const selected = modulo(Math.round(position), projects.length);
    if (selected !== lastSelected) { lastSelected = selected; options.onSelect(selected); }
    scene.updateMatrixWorld(true);
    return Math.abs(target - position) > .0002 || Math.abs(tiltX - pointerY * .018) > .0002 || Math.abs(tiltY - pointerX * .026) > .0002 || panels.some((mesh, i) => Math.abs(mesh.material.uniforms.uHover.value - (i === hovered ? 1 : 0)) > .001);
  }
  function updateHero() {
    const p = transition.progress, fitWidth = Math.min(width * .86, height * .64 * 16 / 9);
    hero.position.set(openingPose.x * (1 - p), openingPose.y * (1 - p), 0);
    hero.scale.set(THREE.MathUtils.lerp(openingPose.width, fitWidth, p), THREE.MathUtils.lerp(openingPose.height, fitWidth * 9 / 16, p), THREE.MathUtils.lerp(openingPose.width, fitWidth, p));
    hero.rotation.y = openingPose.rotation * (1 - p);
    hero.material.uniforms.uCurve.value = 1 - p;
    hero.material.uniforms.uOpacity.value = 1 - transition.fade;
    activeHost.style.setProperty("--scene-open", String(p));
  }
  function updateGallery(delta: number) {
    const old = galleryPosition;
    galleryPosition += (galleryTarget - galleryPosition) * (1 - Math.exp(-delta * 11));
    const velocity = (galleryPosition - old) / Math.max(delta, .001);
    const n = galleryScreens.length, center = Math.round(galleryPosition);
    const viewHeight = 2 * Math.tan(THREE.MathUtils.degToRad(19)) * 9;
    const viewWidth = viewHeight * width / height;
    const headerHeight = activeHost.parentElement?.querySelector(".curved-case-header")?.getBoundingClientRect().height ?? 100;
    const footerHeight = activeHost.parentElement?.querySelector(".curved-case-footer")?.getBoundingClientRect().height ?? 0;
    const availableHeight = Math.max(height * .25, height - headerHeight - footerHeight - 20);
    const contentHeight = viewHeight * availableHeight / height;
    const centerY = viewHeight * (footerHeight - headerHeight) / (2 * height);
    const spacing = contentHeight * 1.03;
    galleryPanels.forEach((mesh, slot) => {
      const offset = n === 1 ? 0 : slot - 2;
      const absolute = center + offset, index = modulo(absolute, n);
      const screen = galleryScreens[index], aspect = screen.width / screen.height;
      const h = Math.min(contentHeight * .94, viewWidth * .84 / aspect), w = h * aspect;
      const y = -(absolute - galleryPosition) * spacing;
      mesh.position.set(0, y + centerY, 0); mesh.scale.set(w, h, w);
      mesh.material.uniforms.uMap.value = galleryTextures[index];
      mesh.material.uniforms.uCurve.value = 0;
      mesh.material.uniforms.uCenter.value = centerY;
      mesh.material.uniforms.uBarrel.value = Math.min(1, .28 + Math.abs(velocity) * .13 + (1 - transition.fade) * .7);
      mesh.material.uniforms.uVelocity.value = velocity * .12;
      mesh.material.uniforms.uOpacity.value = transition.fade * (1 - THREE.MathUtils.smoothstep(Math.abs(y), viewHeight * .65, viewHeight * .95));
    });
    const index = modulo(center, n);
    if (index !== lastScreen) { lastScreen = index; options.onScreen(index); }
    return Math.abs(galleryTarget - galleryPosition) > .0002;
  }
  function tick(time: number) {
    frame = 0;
    if (disposed) return;
    const delta = previousTime ? Math.min((time - previousTime) / 1000, .05) : 1 / 60; previousTime = time;
    let moving = false;
    if (mode === "carousel") { moving = updateCarousel(delta); renderer.render(scene, camera); }
    else {
      updateHero();
      renderer.autoClear = true; renderer.render(heroScene, heroCamera);
      if (galleryScreens.length && galleryPanels.length && transition.fade > 0) {
        moving = updateGallery(delta); renderer.autoClear = false; renderer.clearDepth(); renderer.render(gallery, galleryCamera); renderer.autoClear = true;
      }
    }
    if (moving || mode === "opening" || mode === "closing") wake();
  }
  function selectOffscreen() {
    if (!visible) { position = target; lastSelected = modulo(Math.round(position), projects.length); options.onSelect(lastSelected); }
  }
  function seek(value: number) { target = THREE.MathUtils.clamp(value, 0, projects.length - 1); selectOffscreen(); wake(); }
  function go(index: number) { target = position + wrap(index - position, projects.length); selectOffscreen(); wake(); }
  function step(direction: number) { target = Math.round(target) + direction; selectOffscreen(); wake(); }
  function screen(index: number) { if (galleryScreens.length) { galleryTarget = galleryPosition + wrap(index - galleryPosition, galleryScreens.length); wake(); } }
  function stepScreen(direction: number) { if (galleryScreens.length > 1) { galleryTarget = Math.round(galleryTarget) + direction; wake(); } }
  function hit(event: PointerEvent) {
    const rect = mount.getBoundingClientRect();
    pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(panels.filter(mesh => mesh.visible));
    return hits.length ? panels.indexOf(hits[0].object as Panel) : -1;
  }
  function down(event: PointerEvent) {
    if ((mode !== "carousel" && mode !== "gallery") || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, last: mode === "carousel" ? event.clientX : event.clientY, time: performance.now(), velocity: 0, moved: false, vertical: false };
    if (event.pointerType === "mouse") (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent) {
    if (drag && drag.id === event.pointerId) {
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moved && Math.max(Math.abs(dx), Math.abs(dy)) > 7) {
        drag.vertical = mode === "carousel" && Math.abs(dy) > Math.abs(dx);
        drag.moved = true;
      }
      if (drag.vertical || (mode === "carousel" && options.scrollDriven)) return;
      if (drag.moved) {
        const now = performance.now(), coordinate = mode === "carousel" ? event.clientX : event.clientY;
        const distance = coordinate - drag.last, factor = mode === "carousel" ? width * .56 : height * .70;
        const change = -distance / Math.max(factor, 180);
        if (mode === "carousel") target += change; else if (galleryScreens.length > 1) galleryTarget += change;
        drag.velocity = change / Math.max((now - drag.time) / 1000, .008);
        drag.last = coordinate; drag.time = now;
        activeHost.dataset.dragging = "true"; wake();
      }
    } else if (mode === "carousel" && event.pointerType === "mouse") {
      const rect = mount.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / rect.width - .5; pointerY = (event.clientY - rect.top) / rect.height - .5;
      hovered = hit(event); mount.dataset.hovering = String(hovered >= 0); wake();
    }
  }
  function release(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.id) return;
    const was = drag; drag = null; delete activeHost.dataset.dragging;
    if ((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) (event.currentTarget as HTMLElement).releasePointerCapture(event.pointerId);
    if (event.type === "pointercancel") { if (mode === "carousel") target = Math.round(target); else galleryTarget = Math.round(galleryTarget); wake(); return; }
    if (was.vertical) return;
    if (was.moved) {
      if (mode === "carousel" && options.scrollDriven) return;
      const velocity = performance.now() - was.time < 100 ? THREE.MathUtils.clamp(was.velocity, -5, 5) : 0;
      if (mode === "carousel") target = Math.round(target + velocity * .14);
      else galleryTarget = Math.round(galleryTarget + velocity * .14);
      wake();
    } else if (mode === "carousel") { const index = hit(event); if (index >= 0) options.onOpen(index); }
  }
  function leave() { if (!drag) { hovered = -1; pointerX = pointerY = 0; wake(); } }
  function wheel(event: WheelEvent) {
    if (mode !== "gallery" || galleryScreens.length <= 1) return;
    event.preventDefault();
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1);
    galleryTarget += THREE.MathUtils.clamp(pixels / (height * .70), -.6, .6);
    wake();
  }
  function bind(host: HTMLElement, forGallery = false) {
    const bindings: [string, EventListener, AddEventListenerOptions?][] = [
      ["pointerdown", down as EventListener], ["pointermove", move as EventListener], ["pointerup", release as EventListener],
      ["pointercancel", release as EventListener], ["pointerleave", leave],
    ];
    if (forGallery) bindings.push(["wheel", wheel as EventListener, { passive: false }]);
    bindings.forEach(([name, fn, opts]) => host.addEventListener(name, fn, opts));
    return () => bindings.forEach(([name, fn, opts]) => host.removeEventListener(name, fn, opts));
  }
  cleanups.push(bind(mount));
  let unbindGallery = () => {};
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(mount);
  const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) wake(); }, { rootMargin: "100px" }); visibilityObserver.observe(mount);
  const onVisibility = () => { if (!document.hidden) wake(); };
  document.addEventListener("visibilitychange", onVisibility);
  const lost = (event: Event) => { event.preventDefault(); options.onError(); };
  renderer.domElement.addEventListener("webglcontextlost", lost);
  resize(); updateCarousel(1); renderer.render(scene, camera); options.onReady();

  return {
    go, step, seek, screen, stepScreen, refresh: resize,
    open(index, host, done) {
      const token = ++requestToken;
      const mesh = panels[index], rect = mount.getBoundingClientRect();
      const center = mesh.getWorldPosition(new THREE.Vector3()).project(camera);
      const distance = camera.position.z - mesh.position.z;
      const pixelsPerUnit = rect.height / (2 * Math.tan(THREE.MathUtils.degToRad(19)) * distance);
      openingPose = { x: rect.left + (center.x + 1) * rect.width / 2 - window.innerWidth / 2, y: window.innerHeight / 2 - rect.top - (1 - center.y) * rect.height / 2, width: mesh.scale.x * pixelsPerUnit, height: mesh.scale.y * pixelsPerUnit, rotation: mesh.rotation.y };
      mode = "opening"; activeHost = host; drag = null; hovered = -1;
      host.appendChild(renderer.domElement); unbindGallery(); unbindGallery = bind(host, true); resizeObserver.observe(host);
      hero.material.uniforms.uMap.value = covers[index];
      transition.progress = transition.fade = 0; galleryPosition = galleryTarget = 0; lastScreen = -1;
      galleryScreens = media[projects[index].slug]?.screenshots ?? [];
      clearGallery();
      const loading = Promise.all(galleryScreens.map(item => {
        if (!imageCache.has(item.src)) {
          imageCache.set(item.src, loadImage(item.src).then(image => {
            const texture = textureFor(image);
            if (disposed) texture.dispose(); else textures.add(texture);
            return texture;
          }).catch(error => { imageCache.delete(item.src); throw error; }));
        }
        return imageCache.get(item.src)!;
      }));
      resize();
      timeline?.kill();
      timeline = gsap.timeline().to(transition, { progress: 1, duration: .85, ease: "expo.out", onUpdate: wake, onComplete: () => {
        loading.then(maps => {
          if (disposed || token !== requestToken || mode !== "opening") return;
          galleryTextures = maps;
          if (maps.length) for (let i = 0; i < (maps.length === 1 ? 1 : 5); i++) { const p = panel(maps[0]); gallery.add(p); galleryPanels.push(p); }
          gsap.to(transition, { fade: maps.length ? 1 : .82, duration: .45, ease: "power2.out", onUpdate: wake, onComplete: () => { if (token === requestToken) { mode = "gallery"; done(); wake(); } } });
        }).catch(() => { if (!disposed && token === requestToken) options.onError(); });
      } });
      wake();
    },
    close(done) {
      ++requestToken; mode = "closing"; timeline?.kill(); gsap.killTweensOf(transition);
      timeline = gsap.timeline().to(transition, { fade: 0, duration: .2, onUpdate: wake }).to(transition, { progress: 0, duration: .65, ease: "power3.inOut", onUpdate: wake, onComplete: () => {
        unbindGallery(); resizeObserver.unobserve(activeHost); mount.appendChild(renderer.domElement); activeHost = mount; mode = "carousel";
        galleryScreens = []; clearGallery();
        resize(); done(); wake();
      } }); wake();
    },
    dispose() {
      disposed = true; ++requestToken; cancelAnimationFrame(frame); timeline?.kill(); gsap.killTweensOf(transition);
      cleanups.forEach(fn => fn()); unbindGallery(); resizeObserver.disconnect(); visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility); renderer.domElement.removeEventListener("webglcontextlost", lost);
      geometry.dispose(); materials.forEach(material => material.dispose()); textures.forEach(texture => texture.dispose());
      renderer.dispose(); renderer.domElement.remove();
    },
  };
}

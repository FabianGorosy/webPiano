// Guarda el juego en el dispositivo para poder jugar sin internet.
const CACHE = 'rally-polvareda-v7';
const FILES = ['./', './index.html', './manifest.webmanifest', './assets/icon-192.png', './assets/icon-512.png', './assets/logo.png',
  './vendor/three/three.module.js', './vendor/three/addons/postprocessing/EffectComposer.js', './vendor/three/addons/postprocessing/RenderPass.js',
  './vendor/three/addons/postprocessing/UnrealBloomPass.js', './vendor/three/addons/postprocessing/ShaderPass.js', './vendor/three/addons/postprocessing/OutputPass.js',
  './vendor/three/addons/postprocessing/Pass.js', './vendor/three/addons/postprocessing/MaskPass.js', './vendor/three/addons/utils/BufferGeometryUtils.js',
  './vendor/three/addons/environments/RoomEnvironment.js', './vendor/three/addons/shaders/CopyShader.js', './vendor/three/addons/shaders/LuminosityHighPassShader.js',
  './vendor/three/addons/shaders/OutputShader.js',
  // gráficos ULTRA y modelos 3D de Kenney (CC0)
  './vendor/three/addons/postprocessing/GTAOPass.js', './vendor/three/addons/postprocessing/SMAAPass.js', './vendor/three/addons/shaders/GTAOShader.js', './vendor/three/addons/shaders/PoissonDenoiseShader.js', './vendor/three/addons/shaders/SMAAShader.js', './vendor/three/addons/math/SimplexNoise.js', './vendor/three/addons/loaders/GLTFLoader.js', './assets/kenney/Textures/colormap.png', './assets/kenney/ambulance.glb', './assets/kenney/box.glb', './assets/kenney/cone.glb', './assets/kenney/delivery.glb', './assets/kenney/firetruck.glb', './assets/kenney/garbage-truck.glb', './assets/kenney/hatchback-sports.glb', './assets/kenney/police.glb', './assets/kenney/sedan.glb', './assets/kenney/suv.glb', './assets/kenney/taxi.glb', './assets/kenney/tractor.glb', './assets/kenney/truck.glb', './assets/kenney/van.glb',
  // carrocerías hechas en Blender
  './assets/modelos/benteveo.glb', './assets/modelos/carancho.glb', './assets/modelos/chaja.glb', './assets/modelos/condor.glb', './assets/modelos/cuis.glb', './assets/modelos/guanaco.glb', './assets/modelos/halcon.glb', './assets/modelos/hornero.glb', './assets/modelos/mulita.glb', './assets/modelos/nandu.glb', './assets/modelos/pejerrey.glb', './assets/modelos/pinguino.glb', './assets/modelos/puma.glb', './assets/modelos/pumagtr.glb', './assets/modelos/quirquincho.glb', './assets/modelos/ruedas.glb', './assets/modelos/surubi.glb', './assets/modelos/tatu.glb', './assets/modelos/tero.glb', './assets/modelos/tucan.glb', './assets/modelos/vizcacha.glb', './assets/modelos/yacare.glb', './assets/modelos/yaguarete.glb', './assets/modelos/zorro.glb'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// primero intenta la versión nueva; si no hay internet, usa la guardada
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // cache: 'no-cache' = siempre pregunta al servidor si hay versión nueva (si no, el navegador te daba el juego viejo)
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(fetch(same ? new Request(e.request.url, { cache: 'no-cache' }) : e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});

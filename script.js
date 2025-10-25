// placeholder: script from previous message
// Populate year
document.getElementById('year').textContent = new Date().getFullYear();

// Hero card 3D tilt based on mouse
const heroCard = document.getElementById('hero-card');
document.addEventListener('mousemove', (e) => {
  const card = heroCard;
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const dx = (x - cx) / cx;
  const dy = (y - cy) / cy;
  const tiltX = (dy * 10).toFixed(2);
  const tiltY = (dx * -10).toFixed(2);
  card.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(6px)`;
  // Replace torus with particle rings
const ringGeom = new THREE.RingGeometry(30,35,64);
const ringMat = new THREE.MeshBasicMaterial({ color:0x14b8a6, transparent:true, opacity:0.3, side:THREE.DoubleSide });
const ring = new THREE.Mesh(ringGeom, ringMat);
ring.rotation.x = Math.PI/2;
scene.add(ring);
 
function animate(){
  t += 0.008;
  ring.rotation.z += 0.002;
  // particle movement code remains
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
}

});

// Reset on leave
heroCard.addEventListener('mouseleave', () => {
  heroCard.style.transform = `rotateX(0deg) rotateY(0deg)`;
});

// Project cards tilt effect
const tilts = document.querySelectorAll('.tilt');
tilts.forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const dx = (x - cx) / cx;
    const dy = (y - cy) / cy;
    const tiltX = (dy * 6).toFixed(2);
    const tiltY = (dx * -6).toFixed(2);
    card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(2px)`;
    card.style.boxShadow = `${-dx*20}px ${dy*20}px 40px rgba(2,6,10,0.5)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = `none`;
    card.style.boxShadow = '';
  });
});

/* ----- Three.js animated background (particles + subtle object) ----- */
(function(){
  // Basic checks
  if (!window.THREE) return;

  const container = document.getElementById('three-bg');
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 2000);
  camera.position.z = 80;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // transparent
  container.appendChild(renderer.domElement);

  // Particles
  const particleCount = Math.min(1000, Math.floor(window.innerWidth * 0.6));
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++){
    positions[i*3] = (Math.random() - 0.5) * 800;
    positions[i*3+1] = (Math.random() - 0.5) * 400;
    positions[i*3+2] = (Math.random() - 0.5) * 800;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    size: 1.9,
    transparent: true,
    opacity: 0.9,
    color: 0x7fe6df
  });
  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // Torus-like object for subtle 3D energy
  const torusGeom = new THREE.TorusGeometry(28, 6, 48, 120);
  const torusMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5a4,
    emissive: 0x052022,
    metalness: 0.3,
    roughness: 0.5,
    transparent: true,
    opacity: 0.85
  });
  const torus = new THREE.Mesh(torusGeom, torusMat);
  torus.rotation.x = 0.45;
  scene.add(torus);

  // Lighting
  const hemi = new THREE.HemisphereLight(0x7fbfcf, 0x0b1a22, 0.8);
  scene.add(hemi);
  const dir = new THREE.DirectionalLight(0xffffff, 0.18);
  dir.position.set(10, 10, 10);
  scene.add(dir);

  // Resize
  window.addEventListener('resize', onWindowResize);
  function onWindowResize(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  // Mouse parallax for background
  const mouse = {x:0,y:0};
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // animate
  let t = 0;
  function animate(){
    t += 0.008;
    // rotate torus & slight bob
    torus.rotation.y += 0.0035;
    torus.rotation.z += 0.0012;
    torus.position.x = mouse.x * 8;
    torus.position.y = mouse.y * 6 + Math.sin(t * 0.7) * 1.8;

    // move particles slowly
    const pos = geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++){
      const idx = i*3 + 2;
      pos[idx] += Math.sin(t + i) * 0.0005;
      // wrap Z
      if (pos[idx] > 400) pos[idx] = -400;
      else if (pos[idx] < -400) pos[idx] = 400;
    }
    geometry.attributes.position.needsUpdate = true;

    // subtle camera parallax
    camera.position.x += (mouse.x * 10 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 8 - camera.position.y) * 0.02;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();

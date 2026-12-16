import * as THREE from "three";
import { OutlineEffect } from "three/addons/effects/OutlineEffect.js";

const fighters = [
  {
    name: "Minh Kha",
    faction: "Thiết Sơn Môn",
    title: "Kẻ mở đường",
    archetype: "Tấn công cân bằng",
    style: "Tán thủ",
    description:
      "Đệ tử Thiết Sơn Môn, lấy tán thủ làm nền tảng. Minh Kha luôn chủ động áp sát và tìm sơ hở bằng những đòn đánh dứt khoát.",
    special: "Phá Sơn Cước",
    specialDescription: "Lao tới tung cú đá quét phá thế phòng thủ.",
    colors: { main: 0xb8494c, accent: 0xf2bc76, dark: 0x332832, skin: 0xd49a78, hair: 0x211c25 },
    stats: { power: 72, speed: 68, range: 56 },
    bodyWidth: 1.1,
    build: "striker",
  },
  {
    name: "An Nhiên",
    faction: "Thanh Ảnh Đường",
    title: "Tĩnh thủ phản phong",
    archetype: "Phản đòn cự ly gần",
    style: "Vịnh Xuân cách điệu",
    description:
      "Một hộ pháp điềm tĩnh của Thanh Ảnh Đường. An Nhiên giữ khoảng cách sát, hóa giải đòn đánh rồi đáp trả bằng chuỗi thủ pháp nhanh.",
    special: "Song Ảnh Liên Thủ",
    specialDescription: "Gạt đòn liên tiếp rồi phản kích chớp nhoáng.",
    colors: { main: 0x328c84, accent: 0x9be5cf, dark: 0x20363a, skin: 0xe0b597, hair: 0x29242d },
    stats: { power: 55, speed: 91, range: 42 },
    bodyWidth: 0.9,
    build: "counter",
  },
  {
    name: "Hỏa Sơn",
    faction: "Xích Viêm Bang",
    title: "Nắm đấm hồng hỏa",
    archetype: "Áp lực cận chiến",
    style: "Muay Thai",
    description:
      "Bang chủ trẻ của Xích Viêm Bang, nổi danh với lối đánh tiến không lùi. Hỏa Sơn dồn ép đối thủ bằng chỏ và gối đầy uy lực.",
    special: "Liệt Diệm Trửu",
    specialDescription: "Xoay người tung chỏ nặng, gây choáng ở cự ly gần.",
    colors: { main: 0xd96d32, accent: 0xf3cb73, dark: 0x41262b, skin: 0xb97859, hair: 0x251e23 },
    stats: { power: 92, speed: 49, range: 44 },
    bodyWidth: 1.28,
    build: "brawler",
  },
  {
    name: "Bạch Lăng",
    faction: "Bát Ảnh Môn",
    title: "Bóng lướt vô hình",
    archetype: "Cơ động đánh lừa",
    style: "Bát Quái cách điệu",
    description:
      "Kẻ hành tẩu bí ẩn của Bát Ảnh Môn. Bạch Lăng lướt theo vòng cung, đổi hướng liên tục để mở ra những góc tấn công khó đoán.",
    special: "Du Ảnh Hoán Vị",
    specialDescription: "Lách qua đối thủ rồi xuất hiện ở phía sau.",
    colors: { main: 0x7656a7, accent: 0xc3a6ef, dark: 0x29233e, skin: 0xe0b394, hair: 0x30243e },
    stats: { power: 58, speed: 88, range: 61 },
    bodyWidth: 0.92,
    build: "evasive",
  },
  {
    name: "Thạch Vũ",
    faction: "Thiết Sơn Tiêu Cục",
    title: "Bức tường bất động",
    archetype: "Khống chế vật ngã",
    style: "Vật / nhu thuật",
    description:
      "Tiêu sư trầm lặng với đôi tay tựa gọng kìm. Thạch Vũ chậm rãi áp sát, tóm lấy sơ hở rồi quật ngã đối thủ.",
    special: "Thiết Sơn Quăng",
    specialDescription: "Khóa đòn đối thủ và quăng mạnh xuống sàn.",
    colors: { main: 0x92724b, accent: 0xd8c28e, dark: 0x343038, skin: 0xc18a6b, hair: 0x28232b },
    stats: { power: 86, speed: 38, range: 39 },
    bodyWidth: 1.42,
    build: "grappler",
  },
  {
    name: "Vân Tước",
    faction: "Phi Vũ Các",
    title: "Kiếm ảnh lưu phong",
    archetype: "Kiểm soát tầm đánh",
    style: "Kiếm pháp giang hồ",
    description:
      "Kiếm khách trẻ của Phi Vũ Các, dùng thân pháp thanh thoát để giữ đối thủ ngoài tầm với. Vân Tước nguy hiểm nhất khi làm chủ khoảng cách.",
    special: "Phi Vũ Kiếm",
    specialDescription: "Lướt tới với một đường kiếm nhanh và chính xác.",
    colors: { main: 0x477fa5, accent: 0x9edce9, dark: 0x273446, skin: 0xe5bd9d, hair: 0x252c39 },
    stats: { power: 63, speed: 75, range: 89 },
    bodyWidth: 0.88,
    build: "swordsman",
  },
];

const container = document.querySelector("#scene-container");
const errorMessage = document.querySelector("#scene-error");
let renderer;

try {
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
} catch (error) {
  console.error("Could not initialize the Three.js WebGL renderer.", error);
  errorMessage.textContent =
    "Không thể khởi tạo WebGL. Hãy bật tăng tốc phần cứng hoặc thử trình duyệt khác.";
  throw error;
}

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.domElement.setAttribute("aria-label", "Mô hình 3D có thể kéo để xoay");
container.prepend(renderer.domElement);
const outlineEffect = new OutlineEffect(renderer, {
  defaultThickness: 0,
  defaultKeepAlive: true,
});

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x12131a);
scene.fog = new THREE.Fog(0x12131a, 8, 19);

const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
camera.position.set(0, 2.15, 7.9);
camera.lookAt(0, 1.18, 0);

scene.add(new THREE.HemisphereLight(0xc8dcff, 0x211821, 2.0));

const keyLight = new THREE.DirectionalLight(0xffe4ca, 3.5);
keyLight.position.set(-3.8, 6, 4);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.left = -4;
keyLight.shadow.camera.right = 4;
keyLight.shadow.camera.top = 5;
keyLight.shadow.camera.bottom = -2;
scene.add(keyLight);

const rimLight = new THREE.PointLight(0xff536c, 28, 8);
rimLight.position.set(2.6, 2.9, -1.5);
scene.add(rimLight);

const fillLight = new THREE.PointLight(0x4abde0, 18, 7);
fillLight.position.set(-3, 2, 1.5);
scene.add(fillLight);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x15151c, roughness: 0.94 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.22;
floor.receiveShadow = true;
scene.add(floor);

const grid = new THREE.GridHelper(20, 40, 0x3e5962, 0x272d38);
grid.position.y = -0.205;
grid.material.transparent = true;
grid.material.opacity = 0.31;
scene.add(grid);

const platformMaterial = new THREE.MeshStandardMaterial({
  color: 0x24232d,
  metalness: 0.62,
  roughness: 0.38,
});
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(1.46, 1.62, 0.2, 12),
  platformMaterial,
);
platform.position.y = -0.12;
platform.castShadow = true;
platform.receiveShadow = true;
scene.add(platform);

const platformTop = new THREE.Mesh(
  new THREE.CylinderGeometry(1.4, 1.4, 0.025, 12),
  new THREE.MeshStandardMaterial({
    color: 0x302631,
    emissive: 0x451d2a,
    emissiveIntensity: 0.25,
    roughness: 0.65,
  }),
);
platformTop.position.y = -0.008;
scene.add(platformTop);

const platformRing = new THREE.Mesh(
  new THREE.TorusGeometry(1.51, 0.025, 6, 48),
  new THREE.MeshBasicMaterial({ color: 0xff5869 }),
);
platformRing.rotation.x = Math.PI / 2;
platformRing.position.y = -0.015;
scene.add(platformRing);

const halo = new THREE.Mesh(
  new THREE.TorusGeometry(1.13, 0.012, 5, 48),
  new THREE.MeshBasicMaterial({ color: 0x56d9dc, transparent: true, opacity: 0.7 }),
);
halo.position.set(0, 2.28, -0.8);
scene.add(halo);

const toonGradient = new THREE.DataTexture(
  new Uint8Array([
    70, 67, 87, 255,
    117, 112, 132, 255,
    184, 178, 191, 255,
    255, 255, 255, 255,
  ]),
  4,
  1,
  THREE.RGBAFormat,
);
toonGradient.magFilter = THREE.NearestFilter;
toonGradient.minFilter = THREE.NearestFilter;
toonGradient.generateMipmaps = false;
toonGradient.needsUpdate = true;

function material(color, options = {}) {
  const meshMaterial = new THREE.MeshToonMaterial({
    color,
    gradientMap: toonGradient,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
  });
  meshMaterial.userData.outlineParameters = {
    thickness: options.outlineThickness ?? 0.0045,
    color: [0.075, 0.045, 0.08],
    keepAlive: true,
  };
  return meshMaterial;
}

function addMesh(parent, geometry, meshMaterial, position, scale) {
  const object = new THREE.Mesh(geometry, meshMaterial);
  object.position.set(...position);
  if (scale) object.scale.set(...scale);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}

function addLimb(parent, start, end, radius, meshMaterial, sides = 8) {
  const from = new THREE.Vector3(...start);
  const to = new THREE.Vector3(...end);
  const direction = new THREE.Vector3().subVectors(to, from);
  const limb = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.86, radius, direction.length(), sides),
    meshMaterial,
  );
  limb.position.copy(from).add(to).multiplyScalar(0.5);
  limb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  limb.castShadow = true;
  parent.add(limb);
  return limb;
}

function addArm(root, side, skinMaterial, outfitMaterial, gloveMaterial) {
  const arm = new THREE.Group();
  arm.position.set(side * 0.34, 1.61, 0);
  root.add(arm);

  const shoulder = [side * 0.08, -0.12, 0];
  const elbow = [side * 0.16, -0.43, 0.035];
  const wrist = [side * 0.08, -0.66, 0.18];
  addLimb(arm, [0, 0.02, 0], shoulder, 0.15, outfitMaterial);
  addLimb(arm, shoulder, elbow, 0.115, outfitMaterial);
  addMesh(arm, new THREE.SphereGeometry(0.105, 8, 6), skinMaterial, elbow);
  addLimb(arm, elbow, wrist, 0.092, skinMaterial);
  addMesh(arm, new THREE.SphereGeometry(0.12, 8, 6), gloveMaterial, wrist);
  return arm;
}

function addLeg(root, side, skinMaterial, outfitMaterial, bootMaterial) {
  const leg = new THREE.Group();
  leg.position.set(side * 0.18, 0.82, 0);
  root.add(leg);

  const knee = [side * 0.045, -0.39, 0.015];
  const ankle = [side * 0.04, -0.73, 0.025];
  addLimb(leg, [0, 0.03, 0], knee, 0.15, outfitMaterial);
  addMesh(leg, new THREE.SphereGeometry(0.12, 8, 6), outfitMaterial, knee);
  addLimb(leg, knee, ankle, 0.105, outfitMaterial);
  addMesh(leg, new THREE.BoxGeometry(0.23, 0.13, 0.36), bootMaterial, [side * 0.04, -0.76, 0.13]);
  return leg;
}

function addSword(root, accentMaterial) {
  const sword = new THREE.Group();
  sword.position.set(0.5, 0.93, 0.13);
  sword.rotation.z = -0.45;
  sword.rotation.x = -0.12;
  root.add(sword);

  addMesh(sword, new THREE.BoxGeometry(0.055, 0.78, 0.035), material(0xcbd8df, { metalness: 0.78, roughness: 0.24 }), [0, 0.43, 0]);
  addMesh(sword, new THREE.BoxGeometry(0.2, 0.045, 0.065), accentMaterial, [0, 0.015, 0]);
  addMesh(sword, new THREE.CylinderGeometry(0.035, 0.035, 0.24, 7), material(0x392c31), [0, -0.12, 0]);
  addMesh(sword, new THREE.SphereGeometry(0.055, 7, 5), accentMaterial, [0, -0.26, 0]);
}

function decorateFighter(root, fighter, parts) {
  const { main, accent, dark } = parts;

  if (fighter.build === "striker") {
    addMesh(root, new THREE.SphereGeometry(0.16, 8, 6), accent, [-0.38, 1.49, 0]);
    addMesh(root, new THREE.SphereGeometry(0.16, 8, 6), accent, [0.38, 1.49, 0]);
  }

  if (fighter.build === "counter") {
    for (const x of [-0.34, 0.34]) {
      addMesh(root, new THREE.CylinderGeometry(0.105, 0.105, 0.24, 8), accent, [x, 1.29, 0.04], [1, 1, 0.72]);
    }
    const sash = addMesh(root, new THREE.BoxGeometry(0.12, 0.8, 0.045), accent, [-0.28, 1.23, -0.05]);
    sash.rotation.z = -0.35;
  }

  if (fighter.build === "brawler") {
    for (const x of [-0.24, 0.24]) {
      addMesh(root, new THREE.CylinderGeometry(0.12, 0.12, 0.16, 8), accent, [x, 2.25, 0]);
    }
    addMesh(root, new THREE.BoxGeometry(0.72, 0.11, 0.42), main, [0, 1.58, 0]);
  }

  if (fighter.build === "evasive") {
    const sash = addMesh(root, new THREE.TorusGeometry(0.42, 0.025, 5, 24), accent, [0, 1.12, -0.03]);
    sash.rotation.x = Math.PI / 2;
    const robePanel = addMesh(root, new THREE.BoxGeometry(0.18, 0.72, 0.06), main, [-0.19, 0.87, 0.2]);
    robePanel.rotation.z = -0.2;
    const trailingPanel = addMesh(root, new THREE.BoxGeometry(0.12, 0.66, 0.045), accent, [0.32, 1.1, -0.12]);
    trailingPanel.rotation.z = 0.3;
  }

  if (fighter.build === "grappler") {
    addMesh(root, new THREE.BoxGeometry(0.76, 0.22, 0.22), accent, [0, 1.48, 0.02]);
    for (const x of [-0.39, 0.39]) {
      addMesh(root, new THREE.SphereGeometry(0.22, 8, 6), main, [x, 1.59, 0]);
    }
    addMesh(root, new THREE.BoxGeometry(0.58, 0.12, 0.48), dark, [0, 0.99, 0]);
  }

  if (fighter.build === "swordsman") {
    const shoulderCape = addMesh(root, new THREE.BoxGeometry(0.62, 0.14, 0.45), accent, [0, 1.67, -0.04]);
    shoulderCape.rotation.z = -0.08;
    const coatTail = addMesh(root, new THREE.BoxGeometry(0.48, 0.62, 0.06), main, [0.28, 1.04, -0.12]);
    coatTail.rotation.z = 0.16;
    addSword(root, accent);
  }
}

function addAnimeHair(body, fighter, hairMaterial, accentMaterial) {
  const spike = new THREE.ConeGeometry(0.13, 0.36, 5);
  const spikeSets = {
    striker: [
      [-0.16, 2.43, -0.02, -0.28],
      [0, 2.46, -0.03, 0],
      [0.15, 2.42, -0.01, 0.3],
      [0.08, 2.39, 0.16, -0.55],
    ],
    counter: [
      [-0.2, 2.38, 0.02, -0.56],
      [0.12, 2.43, -0.01, 0.28],
    ],
    brawler: [
      [-0.16, 2.42, 0, -0.4],
      [0, 2.47, -0.02, -0.08],
      [0.17, 2.41, -0.01, 0.42],
      [0.06, 2.4, 0.17, -0.6],
    ],
    evasive: [
      [-0.2, 2.42, 0, -0.35],
      [0.08, 2.45, -0.04, 0.22],
      [0.2, 2.4, 0, 0.52],
    ],
    grappler: [
      [-0.12, 2.4, 0, -0.22],
      [0.08, 2.41, -0.01, 0.25],
    ],
    swordsman: [
      [-0.17, 2.44, -0.02, -0.4],
      [0, 2.47, -0.04, -0.05],
      [0.16, 2.42, -0.02, 0.35],
    ],
  };

  for (const [x, y, z, angle] of spikeSets[fighter.build]) {
    const lock = addMesh(body, spike, hairMaterial, [x, y, z]);
    lock.rotation.z = angle;
  }

  if (fighter.build === "counter") {
    addMesh(body, new THREE.SphereGeometry(0.17, 8, 6), hairMaterial, [0.17, 2.28, -0.2], [0.8, 0.8, 1.15]);
    addMesh(body, new THREE.ConeGeometry(0.085, 0.3, 5), hairMaterial, [-0.21, 2.12, 0.18], [1, 1, 0.7]);
  }

  if (fighter.build === "evasive") {
    for (const side of [-1, 1]) {
      addMesh(body, new THREE.SphereGeometry(0.12, 8, 6), hairMaterial, [side * 0.27, 2.31, -0.04]);
    }
    const ribbon = addMesh(body, new THREE.ConeGeometry(0.04, 0.4, 5), accentMaterial, [0.25, 2.22, -0.2]);
    ribbon.rotation.z = 0.48;
  }

  if (fighter.build === "swordsman") {
    addMesh(body, new THREE.SphereGeometry(0.14, 8, 6), hairMaterial, [0.05, 2.29, -0.23], [0.9, 0.85, 1.25]);
    const hairTie = addMesh(body, new THREE.ConeGeometry(0.035, 0.42, 5), accentMaterial, [0.08, 2.21, -0.3]);
    hairTie.rotation.z = -0.72;
  }

  if (fighter.build === "brawler") {
    addMesh(body, new THREE.ConeGeometry(0.055, 0.2, 5), accentMaterial, [0.1, 2.49, 0.04]);
  }
}

function createFighter(fighter) {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const main = material(fighter.colors.main);
  const accent = material(fighter.colors.accent, { emissive: fighter.colors.accent, emissiveIntensity: 0.035 });
  const dark = material(fighter.colors.dark);
  const skin = material(fighter.colors.skin);
  const hair = material(fighter.colors.hair);

  const torso = addMesh(
    body,
    new THREE.CapsuleGeometry(0.31, 0.42, 3, 8),
    main,
    [0, 1.4, 0],
    [fighter.bodyWidth, 1, 0.82],
  );
  torso.rotation.z = fighter.build === "counter" ? -0.035 : 0;
  addMesh(body, new THREE.CylinderGeometry(0.31, 0.33, 0.13, 10), accent, [0, 1.02, 0], [1, 1, 0.85]);
  addMesh(body, new THREE.SphereGeometry(0.105, 8, 6), accent, [0, 1.39, 0.268]);

  addMesh(body, new THREE.CylinderGeometry(0.1, 0.12, 0.16, 8), skin, [0, 1.9, 0]);
  addMesh(body, new THREE.SphereGeometry(0.3, 12, 10), skin, [0, 2.12, 0], [0.9, 1, 0.87]);
  addMesh(body, new THREE.SphereGeometry(0.29, 12, 8), hair, [0, 2.29, -0.025], [1, 0.48, 0.98]);
  addMesh(body, new THREE.BoxGeometry(0.51, 0.065, 0.3), accent, [0, 2.235, 0.025]);

  const eyeWhite = material(0xffe8dd, { outlineThickness: 0 });
  const iris = material(fighter.colors.accent, { outlineThickness: 0 });
  const pupil = material(0x211c28, { outlineThickness: 0 });
  const eyeHighlight = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const side of [-1, 1]) {
    const eye = addMesh(body, new THREE.SphereGeometry(0.082, 10, 8), eyeWhite, [side * 0.105, 2.12, 0.238], [0.88, 1, 0.42]);
    eye.rotation.z = side * -0.08;
    addMesh(body, new THREE.SphereGeometry(0.047, 8, 7), iris, [side * 0.105, 2.115, 0.267], [0.82, 1, 0.46]);
    addMesh(body, new THREE.SphereGeometry(0.027, 7, 6), pupil, [side * 0.105, 2.113, 0.285], [0.8, 1, 0.4]);
    addMesh(body, new THREE.SphereGeometry(0.012, 5, 4), eyeHighlight, [side * 0.105 - 0.012, 2.135, 0.297]);
    const brow = addMesh(body, new THREE.BoxGeometry(0.12, 0.025, 0.035), dark, [side * 0.105, 2.22, 0.248]);
    brow.rotation.z = side * -0.12;
  }

  addMesh(body, new THREE.SphereGeometry(0.023, 6, 5), skin, [0, 2.055, 0.258], [0.8, 1.3, 0.7]);
  addMesh(body, new THREE.BoxGeometry(0.07, 0.012, 0.012), dark, [0, 2.005, 0.258]);
  addAnimeHair(body, fighter, hair, accent);

  const leftArm = addArm(body, -1, skin, main, accent);
  const rightArm = addArm(body, 1, skin, main, accent);
  const leftLeg = addLeg(body, -1, skin, dark, dark);
  const rightLeg = addLeg(body, 1, skin, dark, dark);

  decorateFighter(body, fighter, { main, accent, dark });
  root.userData.animationParts = { body, leftArm, rightArm, leftLeg, rightLeg };
  root.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });

  return root;
}

let activeFighter = null;
let activeIndex = 0;
let targetRotation = 0;
let rotation = 0;
let pointerStart = null;
let storedFighter = Number.parseInt(localStorage.getItem("neon-clash-fighter") ?? "0", 10);
if (!Number.isInteger(storedFighter) || storedFighter < 0 || storedFighter >= fighters.length) {
  storedFighter = 0;
}

const elements = {
  options: [...document.querySelectorAll(".fighter-option")],
  caption: document.querySelector("#model-caption"),
  archetype: document.querySelector("#fighter-archetype"),
  name: document.querySelector("#fighter-name"),
  title: document.querySelector("#fighter-title"),
  description: document.querySelector("#fighter-description"),
  special: document.querySelector("#fighter-special"),
  specialDescription: document.querySelector("#fighter-special-description"),
  choose: document.querySelector("#choose-fighter"),
  note: document.querySelector("#selection-note"),
};

function setStat(name, value) {
  document.querySelector(`#stat-${name}`).style.setProperty("--value", `${value}%`);
  document.querySelector(`#stat-${name}-value`).textContent = String(value);
}

function selectFighter(index) {
  const fighter = fighters[index];
  if (!fighter) return;

  activeIndex = index;
  targetRotation = 0;
  rotation = 0;

  if (activeFighter) {
    scene.remove(activeFighter);
    activeFighter.traverse((object) => {
      if (object.isMesh) {
        object.geometry.dispose();
        if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose());
        else object.material.dispose();
      }
    });
  }

  activeFighter = createFighter(fighter);
  scene.add(activeFighter);

  elements.options.forEach((option, optionIndex) => {
    const selected = optionIndex === index;
    option.classList.toggle("active", selected);
    option.setAttribute("aria-pressed", String(selected));
  });

  elements.caption.textContent = `${fighter.faction.toLocaleUpperCase("vi")} / ${fighter.style.toLocaleUpperCase("vi")}`;
  elements.archetype.textContent = fighter.archetype;
  elements.name.textContent = fighter.name.toLocaleUpperCase("vi");
  elements.title.textContent = fighter.title.toLocaleUpperCase("vi");
  elements.description.textContent = fighter.description;
  elements.special.textContent = fighter.special.toLocaleUpperCase("vi");
  elements.specialDescription.textContent = fighter.specialDescription;
  elements.choose.querySelector("span").textContent = `CHỌN ${fighter.name.toLocaleUpperCase("vi")}`;
  elements.note.textContent = "LỰA CHỌN ĐƯỢC LƯU TRÊN THIẾT BỊ NÀY";

  setStat("power", fighter.stats.power);
  setStat("speed", fighter.stats.speed);
  setStat("range", fighter.stats.range);
}

elements.options.forEach((option) => {
  option.addEventListener("click", () => selectFighter(Number(option.dataset.fighter)));
});

elements.choose.addEventListener("click", () => {
  const fighter = fighters[activeIndex];
  localStorage.setItem("neon-clash-fighter", String(activeIndex));
  elements.note.textContent = `${fighter.name.toLocaleUpperCase("vi")} ĐÃ ĐƯỢC CHỌN`;
});

container.addEventListener("pointerdown", (event) => {
  pointerStart = { x: event.clientX, rotation: targetRotation };
  container.setPointerCapture(event.pointerId);
});

container.addEventListener("pointermove", (event) => {
  if (!pointerStart) return;
  targetRotation = pointerStart.rotation + (event.clientX - pointerStart.x) * 0.012;
});

container.addEventListener("pointerup", () => {
  pointerStart = null;
});

container.addEventListener("pointercancel", () => {
  pointerStart = null;
});

container.addEventListener(
  "wheel",
  (event) => {
    camera.position.z = THREE.MathUtils.clamp(camera.position.z + event.deltaY * 0.003, 6.3, 9.5);
  },
  { passive: true },
);

document.addEventListener("keydown", (event) => {
  const key = event.key.toLowerCase();
  if (key === "arrowright" || key === "arrowdown" || key === "d" || key === "s") {
    event.preventDefault();
    selectFighter((activeIndex + 1) % fighters.length);
  }
  if (key === "arrowleft" || key === "arrowup" || key === "a" || key === "w") {
    event.preventDefault();
    selectFighter((activeIndex - 1 + fighters.length) % fighters.length);
  }
});

function resizeRenderer() {
  const { width, height } = container.getBoundingClientRect();
  if (!width || !height) return;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

const resizeObserver = new ResizeObserver(resizeRenderer);
resizeObserver.observe(container);
window.addEventListener("beforeunload", () => resizeObserver.disconnect(), { once: true });

const clock = new THREE.Clock();
function render() {
  const elapsed = clock.getElapsedTime();
  if (activeFighter) {
    const parts = activeFighter.userData.animationParts;
    rotation += (targetRotation - rotation) * 0.08;
    activeFighter.rotation.y = rotation + Math.sin(elapsed * 0.32) * 0.06;
    parts.body.position.y = Math.sin(elapsed * 2.1) * 0.025;
    parts.leftArm.rotation.z = -0.06 + Math.sin(elapsed * 1.7) * 0.035;
    parts.rightArm.rotation.z = 0.06 - Math.sin(elapsed * 1.7) * 0.035;
    parts.leftLeg.rotation.x = Math.sin(elapsed * 1.7) * 0.018;
    parts.rightLeg.rotation.x = -Math.sin(elapsed * 1.7) * 0.018;
  }
  halo.rotation.z = elapsed * 0.12;
  outlineEffect.render(scene, camera);
  window.requestAnimationFrame(render);
}

selectFighter(storedFighter);
resizeRenderer();
render();

import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color,
  DirectionalLight, DoubleSide, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, PointLight, Points, PointsMaterial, Scene,
  SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { drawBrowser, REQUEST_DURATION } from "./draw-signal";

export function createHeroWorld(canvas, colors, light) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return null;
  }
  const world = new Scene();
  const camera = new PerspectiveCamera(35, 1, .1, 60);
  const stage = new Group();
  world.add(stage);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = .06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minDistance = 6.5;
  controls.maxDistance = 18;
  controls.maxPolarAngle = Math.PI * .49;
  controls.target.set(.05, 1.32, 0);
  camera.position.set(.35, 1.95, 10.6);
  controls.update();
  world.add(new AmbientLight(light ? 0xffffff : 0xe8eaed, light ? 1.25 : 1.24));
  const key = new DirectionalLight(0xffffff, light ? 2.1 : 2.9);
  key.position.set(-3, 6, 5);
  world.add(key);
  const accentColor = new Color(colors.accent || "#74d7b0");
  const brightColor = new Color(colors.bright || "#a4ead0");
  const surfaceColor = new Color(colors.surface || (light ? "#ffffff" : "#151b19"));
  const raisedColor = new Color(colors.raised || (light ? "#edf3f0" : "#202925"));
  const borderColor = new Color(colors.border || "#65716b");
  const rim = new PointLight(accentColor.getHex(), 18, 14);
  rim.position.set(2, 4, -3);
  world.add(rim);

  const metal = new MeshStandardMaterial({
    color: light ? new Color("#d8d6cf") : raisedColor.clone().lerp(accentColor, .12),
    roughness: light ? .42 : .37, metalness: light ? .18 : .25,
  });
  const edge = new MeshStandardMaterial({
    color: light ? new Color("#eceae4") : borderColor.clone().lerp(accentColor, .18),
    roughness: .4,
  });
  const dark = new MeshStandardMaterial({
    color: light ? new Color("#3f3d38") : surfaceColor.clone().lerp(accentColor, .05),
    roughness: .5,
  });
  const vent = new MeshBasicMaterial({
    color: light ? new Color("#6e6b63") : borderColor.clone().lerp(raisedColor, .25),
  });
  const accent = new MeshBasicMaterial({ color: accentColor });
  const boxGeometries = new Map();
  function box(parent, material, size, position, radius = 0) {
    const key = [...size, radius].join(",");
    if (!boxGeometries.has(key)) {
      boxGeometries.set(key, radius ? new RoundedBoxGeometry(...size, 2, radius) : new BoxGeometry(...size));
    }
    const mesh = new Mesh(boxGeometries.get(key), material);
    mesh.position.set(...position);
    parent.add(mesh);
    return mesh;
  }

  // Three separated tiers bring back the layered base while keeping the top
  // surface at the same height as the browser and server feet.
  const platformLayers = [
    { width: 6.55, depth: 3.18, y: -.57 },
    { width: 6.39, depth: 3.03, y: -.29 },
    { width: 6.22, depth: 2.88, y: -.01 },
  ];
  platformLayers.forEach(({ width, depth, y }) => {
    box(stage, dark, [width, .20, depth], [0, y, 0], .075);
    box(stage, metal, [width - .08, .06, depth - .08], [0, y + .125, 0], .025);
    box(stage, accent, [width - .36, .018, .018], [0, y - .025, depth / 2 + .005], .008);
  });

  const shadowImage = document.createElement("canvas");
  shadowImage.width = shadowImage.height = 96;
  const shadowContext = shadowImage.getContext("2d");
  const falloff = shadowContext.createRadialGradient(48, 48, 2, 48, 48, 47);
  falloff.addColorStop(0, "rgba(8,24,18,.80)");
  falloff.addColorStop(.43, "rgba(8,24,18,.38)");
  falloff.addColorStop(1, "rgba(8,24,18,0)");
  shadowContext.fillStyle = falloff;
  shadowContext.fillRect(0, 0, 96, 96);
  const shadow = new CanvasTexture(shadowImage);
  shadow.colorSpace = SRGBColorSpace;
  function contactShadow(x, y, z, width, depth, opacity) {
    const patch = new Mesh(new PlaneGeometry(width, depth), new MeshBasicMaterial({
      map: shadow, transparent: true, opacity, depthWrite: false,
    }));
    patch.rotation.x = -Math.PI / 2;
    patch.position.set(x, y, z);
    stage.add(patch);
  }
  contactShadow(0, -.72, 0, 8.5, 4.65, light ? .58 : .66);
  contactShadow(-1.27, .169, .79, 2.2, 1.28, .94);
  contactShadow(1.61, .17, .15, 2.75, 2.02, .93);


  const screen = new Group();
  screen.position.set(-1.27, 1.48, .93);
  screen.rotation.set(-.09, .26, 0);
  stage.add(screen);
  box(screen, dark, [3.26, 2.02, .22], [0, 0, -.075], .096);
  box(screen, edge, [3.18, 1.94, .10], [0, .01, .045], .048);
  const screenImage = document.createElement("canvas");
  screenImage.width = 1024;
  screenImage.height = 610;
  const ctx = screenImage.getContext("2d");
  const display = new CanvasTexture(screenImage);
  display.colorSpace = SRGBColorSpace;
  display.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const panel = new Mesh(new PlaneGeometry(3.06, 1.82), new MeshBasicMaterial({ map: display }));
  panel.position.z = .101;
  screen.add(panel);
  box(screen, metal, [.16, .44, .22], [0, -1.205, -.06]);
  box(screen, metal, [1.14, .075, .58], [0, -1.405, -.03], .036);

  const server = new Group();
  server.position.set(1.61, .17, .09);
  server.rotation.y = -.18;
  stage.add(server);
  const greenStatus = new MeshBasicMaterial({ color: "#54e78c" });
  const blueHealth = new MeshBasicMaterial({ color: "#529fff" });
  const activityOff = new Color("#20382c");
  const activityOn = new Color("#8cffab");
  const activityLeds = [];
  function addServerRack(yOffset) {
    const rack = new Group();
    rack.position.y = yOffset;
    server.add(rack);
    // R760 8-bay configuration: left controls, eight carriers, two grilles, right controls.
    box(rack, metal, [2.55, .51, 1.45], [0, .255, 0], .04);
    box(rack, dark, [2.48, .45, .08], [0, .25, .735], .022);
    for (let bay = 0; bay < 8; bay++) {
      const x = -.99 + bay * .115;
      box(rack, edge, [.105, .37, .045], [x, .25, .79], .009);
      box(rack, dark, [.066, .225, .016], [x, .225, .817], .007);
      const activity = new MeshBasicMaterial({ color: activityOff });
      box(rack, activity, [.032, .025, .012], [x - .022, .405, .821]);
      box(rack, greenStatus, [.032, .025, .012], [x + .022, .405, .821]);
      activityLeds.push(activity);
    }
    for (const x of [.235, .865]) {
      box(rack, edge, [.60, .37, .036], [x, .25, .786], .012);
      for (let slot = 0; slot < 9; slot++) {
        box(rack, vent, [.025, .30, .012], [x + (slot - 4) * .055, .25, .806]);
      }
    }
    for (let indicator = 0; indicator < 5; indicator++) {
      box(rack, vent, [.024, .023, .012], [-1.214, .39 - indicator * .066, .786]);
    }
    box(rack, blueHealth, [.026, .155, .014], [-1.158, .24, .788], .006);
    box(rack, greenStatus, [.060, .048, .014], [1.204, .395, .789], .008);
    box(rack, vent, [.066, .038, .012], [1.204, .29, .788]);
    box(rack, vent, [.066, .030, .012], [1.204, .20, .788]);
    box(rack, vent, [.025, .018, .012], [1.204, .14, .788]); // iDRAC Direct indicator, disconnected.
  }
  addServerRack(0);
  addServerRack(.55);

  const segmentsX = 20;
  const segmentsZ = 16;
  const stride = segmentsX + 1;
  const membrane = new PlaneGeometry(4.55, 2.22, segmentsX, segmentsZ);
  membrane.rotateX(-Math.PI / 2);
  const vertices = membrane.attributes.position;
  const attributes = new Float32Array(vertices.count * 3);
  membrane.setAttribute("color", new BufferAttribute(attributes, 3));
  const meshGroup = new Group();
  meshGroup.position.set(.14, 3.08, -.50);
  stage.add(meshGroup);
  const skin = new Mesh(membrane, new MeshBasicMaterial({
    vertexColors: true, transparent: true, opacity: light ? .22 : .25, side: DoubleSide, depthWrite: false,
  }));
  const lattice = new BufferGeometry();
  lattice.setAttribute("position", vertices);
  lattice.setAttribute("color", membrane.attributes.color);
  const edges = [];
  for (let z = 0; z <= segmentsZ; z++) {
    for (let x = 0; x <= segmentsX; x++) {
      const index = z * stride + x;
      if (x < segmentsX) edges.push(index, index + 1);

    }
  }
  lattice.setIndex(edges);
  const grid = new LineSegments(lattice, new LineBasicMaterial({
    vertexColors: true, transparent: true, opacity: light ? .55 : .48, depthWrite: false,
  }));
  const points = new Points(membrane, new PointsMaterial({
    vertexColors: true, size: .032, transparent: true, opacity: .9, depthWrite: false,
  }));
  meshGroup.add(skin, grid, points);
  const low = light ? accentColor.clone() : accentColor.clone().lerp(dark.color, .32);
  const high = light ? new Color("#c89f3f") : brightColor.clone().lerp(new Color("#ffffff"), .18);
  const vertexColor = new Color();

  stage.updateMatrixWorld(true);
  const start = screen.localToWorld(new Vector3(1.1, -.45, -.19));
  const end = screen.localToWorld(new Vector3(1.1, .55, -.19));
  const route = new CatmullRomCurve3([
    start,
    new Vector3(.15, .52, -.55),
    new Vector3(1.45, .52, -.72),
    new Vector3(2.45, .86, -.78),
    new Vector3(1.15, 2.75, -.58),
    new Vector3(-.65, 2.68, -.38),
    end,
  ], false, "centripetal");
  const line = new Mesh(new TubeGeometry(route, 96, .014, 6), new MeshBasicMaterial({
    color: colors.accent, transparent: true, opacity: light ? .39 : .46,
  }));
  stage.add(line);
  const halo = new Mesh(
    new TorusGeometry(.074, .011, 6, 24),
    new MeshBasicMaterial({ color: light ? "#16765b" : "#b7ffe3", transparent: true, opacity: .66, depthWrite: false }),
  );
  stage.add(halo);
  const responseDock = new Mesh(
    new TorusGeometry(.067, .012, 6, 20),
    new MeshBasicMaterial({ color: colors.accent, transparent: true, opacity: .44, depthWrite: false }),
  );
  responseDock.position.copy(end);
  responseDock.quaternion.copy(screen.quaternion);
  stage.add(responseDock);
  const packetGeometry = new SphereGeometry(.065, 12, 8);
  const packets = Array.from({ length: 8 }, (_, index) => {
    const packet = new Mesh(packetGeometry, new MeshBasicMaterial({
      color: colors.bright, transparent: true, opacity: 1 - index * .105,
    }));
    packet.scale.setScalar(1 - index * .087);
    stage.add(packet);
    return packet;
  });
  let displayKey;
  let aspect = 1;
  const packetPosition = new Vector3();

  function resize(width, height, ratio) {
    if (!width || !height) return;
    aspect = width / height;
    renderer.setPixelRatio(Math.min(ratio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  function render(position, elapsed, age, response, promptText) {
    const time = elapsed / 1000;
    const active = age >= 0 && age < REQUEST_DURATION;
    const progress = active ? age / REQUEST_DURATION : 0;
    const inference = active ? Math.max(0, 1 - Math.abs(progress - .64) * 5) : 0;
    const arrival = age >= REQUEST_DURATION ? Math.max(0, 1 - (age - REQUEST_DURATION) / 650) : 0;
    responseDock.material.opacity = .44 + arrival * .54;
    responseDock.scale.setScalar(1 + arrival * .5);
    line.material.opacity = active ? .66 : light ? .31 : .37;
    skin.material.opacity = .20 + inference * .19;
    grid.material.opacity = (light ? .49 : .46) + inference * .27;
    controls.update();
    for (let index = 0; index < vertices.count; index++) {
      const x = vertices.getX(index);
      const z = vertices.getZ(index);
      const wave = Math.sin(x * 1.54 + time + position.x * 2) * Math.cos(z * 3.39 - time * .65 + position.y * 2);
      const pointerDistance = Math.hypot(x - position.x * 2, z - position.y);
      const lift = Math.max(0, 1 - pointerDistance / 1.35) * position.energy;
      vertices.setY(index, wave * (.40 + inference * .16) + lift * .29);
      vertexColor.copy(low).lerp(high, Math.min(1, .4 + wave * .25 + lift * .35 + inference * .17));
      vertexColor.toArray(attributes, index * 3);
    }
    membrane.attributes.position.needsUpdate = true;
    membrane.attributes.color.needsUpdate = true;
    // Show one drive at a time per rack as the packet crosses the servers.
    const driveStep = (progress - .22) * 8 / .32;
    activityLeds.forEach((led, index) => {
      const bayIndex = index % 8;
      const lit = active && driveStep >= bayIndex && driveStep < bayIndex + .8;
      led.color.copy(lit ? activityOn : activityOff);
    });
    packets.forEach((packet, index) => {
      packet.visible = active ? progress >= index * .014 : elapsed > 0 && index === 4;
      if (!packet.visible) return;
      route.getPointAt(active ? Math.max(0, progress - index * .014) : (time / 8.5) % 1, packetPosition);
      packet.position.copy(packetPosition);
    });

    halo.visible = active;
    if (active) {
      halo.position.copy(packets[0].position);
      halo.quaternion.copy(camera.quaternion);
      halo.scale.setScalar(1.15 + .40 * Math.sin(progress * Math.PI * 12));
    }

    const textFrame = age < 0 ? -2 : active ? -1 : Math.min(120, Math.floor((age - REQUEST_DURATION) / 32));
    const nextKey = (promptText || "") + "|" + response[0] + textFrame;
    if (nextKey !== displayKey) {
      displayKey = nextKey;
      ctx.setTransform(screenImage.width / 193, 0, 0, screenImage.height / 113, 0, 0);
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 0, 193, 113);
      drawBrowser(ctx, colors, 0, 0, 193, 113, age, response, promptText);
      display.needsUpdate = true;
    }
    renderer.render(world, camera);
  }

  function dispose() {
    const geometries = new Set();
    const materials = new Set();
    world.traverse(object => {
      if (object.geometry) geometries.add(object.geometry);
      if (object.material) materials.add(object.material);
    });
    geometries.forEach(geometry => geometry.dispose());
    materials.forEach(material => material.dispose());
    controls.dispose();
    display.dispose();
    shadow.dispose();
    renderer.dispose();
  }

  return { resize, render, dispose };
}

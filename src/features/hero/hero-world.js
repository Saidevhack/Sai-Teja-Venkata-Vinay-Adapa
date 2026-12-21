import {
  AmbientLight, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, CatmullRomCurve3, Color,
  DirectionalLight, DoubleSide, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  PerspectiveCamera, PlaneGeometry, PointLight, Points, PointsMaterial, Scene,
  SphereGeometry, SRGBColorSpace, TorusGeometry, TubeGeometry, Vector3, WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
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
  world.add(new AmbientLight(light ? 0xf1fff8 : 0xc8ece4, light ? 1.72 : 1.24));
  const key = new DirectionalLight(0xf0fff9, 2.9);
  key.position.set(-3, 6, 5);
  world.add(key);
  const rim = new PointLight(light ? 0x469a78 : 0x62edbe, 18, 14);
  rim.position.set(2, 4, -3);
  world.add(rim);

  const metal = new MeshStandardMaterial({ color: light ? "#a5bbb1" : "#344d42", roughness: .37, metalness: .25 });
  const edge = new MeshStandardMaterial({ color: light ? "#e7f2eb" : "#6e9383", roughness: .43 });
  const dark = new MeshStandardMaterial({ color: light ? "#427062" : "#172822", roughness: .52 });
  const vent = new MeshBasicMaterial({ color: light ? "#53736a" : "#527064" });
  const accent = new MeshBasicMaterial({ color: colors.accent });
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
  screen.position.set(-1.27, 1.31, .93);
  screen.rotation.set(-.09, .26, 0);
  stage.add(screen);
  box(screen, dark, [2.94, 1.76, .21], [0, 0, -.075], .096);
  box(screen, edge, [2.86, 1.69, .10], [0, .01, .045], .048);
  const screenImage = document.createElement("canvas");
  screenImage.width = 640;
  screenImage.height = 382;
  const ctx = screenImage.getContext("2d");
  const display = new CanvasTexture(screenImage);
  display.colorSpace = SRGBColorSpace;
  display.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
  const panel = new Mesh(new PlaneGeometry(2.77, 1.61), new MeshBasicMaterial({ map: display }));
  panel.position.z = .101;
  screen.add(panel);
  box(screen, metal, [.16, .27, .22], [0, -.99, -.06]);
  box(screen, metal, [1.08, .075, .57], [0, -1.105, -.03], .036);

  const server = new Group();
  server.position.set(1.61, .17, .09);
  server.rotation.y = -.18;
  stage.add(server);
  // R760 8-bay configuration: left controls, eight carriers, two grilles, right controls.
  box(server, metal, [2.55, .51, 1.45], [0, .255, 0], .04);
  box(server, dark, [2.48, .45, .08], [0, .25, .735], .022);
  const greenStatus = new MeshBasicMaterial({ color: "#54e78c" });
  const blueHealth = new MeshBasicMaterial({ color: "#529fff" });
  const activityOff = new Color("#20382c");
  const activityOn = new Color("#8cffab");
  const activityLeds = [];
  for (let bay = 0; bay < 8; bay++) {
    const x = -.99 + bay * .115;
    box(server, edge, [.105, .37, .045], [x, .25, .79], .009);
    box(server, dark, [.066, .225, .016], [x, .225, .817], .007);
    const activity = new MeshBasicMaterial({ color: activityOff });
    box(server, activity, [.032, .025, .012], [x - .022, .405, .821]);
    box(server, greenStatus, [.032, .025, .012], [x + .022, .405, .821]);
    activityLeds.push(activity);
  }
  for (const x of [.235, .865]) {
    box(server, edge, [.60, .37, .036], [x, .25, .786], .012);
    for (let slot = 0; slot < 9; slot++) {
      box(server, vent, [.025, .30, .012], [x + (slot - 4) * .055, .25, .806]);
    }
  }
  for (let indicator = 0; indicator < 5; indicator++) {
    box(server, vent, [.024, .023, .012], [-1.214, .39 - indicator * .066, .786]);
  }
  box(server, blueHealth, [.026, .155, .014], [-1.158, .24, .788], .006);
  box(server, greenStatus, [.060, .048, .014], [1.204, .395, .789], .008);
  box(server, vent, [.066, .038, .012], [1.204, .29, .788]);
  box(server, vent, [.066, .030, .012], [1.204, .20, .788]);
  box(server, vent, [.025, .018, .012], [1.204, .14, .788]); // iDRAC Direct indicator, disconnected.

  const segmentsX = 20;
  const segmentsZ = 16;
  const stride = segmentsX + 1;
  const membrane = new PlaneGeometry(4.55, 2.22, segmentsX, segmentsZ);
  membrane.rotateX(-Math.PI / 2);
  const vertices = membrane.attributes.position;
  const attributes = new Float32Array(vertices.count * 3);
  membrane.setAttribute("color", new BufferAttribute(attributes, 3));
  const meshGroup = new Group();
  meshGroup.position.set(.14, 2.82, -.50);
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
  const low = new Color(light ? "#15825e" : "#267d64");
  const high = new Color(light ? "#184c3b" : "#b9ffe2");
  const vertexColor = new Color();

  stage.updateMatrixWorld(true);
  const start = screen.localToWorld(new Vector3(1.39, -.45, .16));
  const end = screen.localToWorld(new Vector3(1.42, .55, .18));
  const route = new CatmullRomCurve3([
    start, new Vector3(.17, .55, 1.18), new Vector3(1.36, .55, 1.04),
    new Vector3(2.61, .83, .90), new Vector3(.60, 2.80, .36),
    new Vector3(-.89, 2.70, .30), end,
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
    renderer.setPixelRatio(Math.min(ratio, 1.7));
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  function render(position, elapsed, age, response) {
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
    const distance = Math.max(1, 1.12 / aspect);
    camera.position.set((3.12 + position.x * .72) * distance,
      (4.63 - position.y * .26) * distance, (9.8 + .15 * position.y) * distance);
    camera.lookAt(0, 1.22, 0);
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
    // Show one drive at a time as the packet crosses the server.
    const driveStep = (progress - .22) * activityLeds.length / .32;
    activityLeds.forEach((led, index) => {
      const lit = active && driveStep >= index && driveStep < index + .8;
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
    const nextKey = response[0] + textFrame;
    if (nextKey !== displayKey) {
      displayKey = nextKey;
      ctx.setTransform(screenImage.width / 193, 0, 0, screenImage.height / 113, 0, 0);
      ctx.fillStyle = colors.surface;
      ctx.fillRect(0, 0, 193, 113);
      drawBrowser(ctx, colors, 0, 0, 193, 113, age, response);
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
    display.dispose();
    shadow.dispose();
    renderer.dispose();
  }

  return { resize, render, dispose };
}

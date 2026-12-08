import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * The footer's floating objects (FooterObjects): matte clay objects drifting through the name.
 * The name is a plane in the scene at z = 0, drawn to a canvas texture at the exact place and size
 * of the page's wordmark, so objects pass in front of the letters or behind them, where the
 * letters tint them. A perspective camera is set so the z = 0 plane maps 1:1 to CSS pixels.
 * Objects and characters are built from primitives (no model files) and are original: nods to
 * games, anime and comic heroes, and cartoon characters of the site's own, without anyone's
 * characters or logos.
 */

const CREAM = 0xede6da;
const WHITE = 0xf7f5f0;
const PALE = 0xb8c3f5;
const BLUE = 0x3d55e2;
const NAVY = 0x1a2350;
const DARK = 0x16182a;

const clay = (color: number) => new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0 });

function rbox(w: number, h: number, d: number, r: number, color: number) {
  return new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), clay(color));
}

function extrude(shape: THREE.Shape, depth: number, color: number, bevel = 0.04) {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geo.center();
  return new THREE.Mesh(geo, clay(color));
}

/* Each maker returns a group about 1 unit across; the scene scales it. */

function sphere(r: number, color: number, w = 24, h = 18) {
  return new THREE.Mesh(new THREE.SphereGeometry(r, w, h), clay(color));
}

function cyl(rt: number, rb: number, h: number, color: number, seg = 24) {
  return new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), clay(color));
}

/** Cartoon eyes: dark ovals with a white glint, on the +z face at (x, y, z). */
function eyes(g: THREE.Group, spread: number, y: number, z: number, r = 0.07) {
  for (const x of [-spread, spread]) {
    const eye = sphere(r, DARK, 20, 14);
    eye.scale.set(0.85, 1.15, 0.5);
    eye.position.set(x, y, z);
    const glint = sphere(r * 0.32, 0xffffff, 12, 8);
    glint.position.set(x + r * 0.3, y + r * 0.4, z + r * 0.4);
    g.add(eye, glint);
  }
}

function controller() {
  const g = new THREE.Group();
  const s = new THREE.Shape();
  s.moveTo(-0.55, 0.12);
  s.bezierCurveTo(-0.55, 0.32, -0.3, 0.3, 0, 0.3);
  s.bezierCurveTo(0.3, 0.3, 0.55, 0.32, 0.55, 0.12);
  s.bezierCurveTo(0.62, -0.15, 0.62, -0.42, 0.42, -0.42);
  s.bezierCurveTo(0.28, -0.42, 0.22, -0.2, 0, -0.2);
  s.bezierCurveTo(-0.22, -0.2, -0.28, -0.42, -0.42, -0.42);
  s.bezierCurveTo(-0.62, -0.42, -0.62, -0.15, -0.55, 0.12);
  g.add(extrude(s, 0.16, WHITE, 0.06));
  // Touch pad, shoulder buttons, sticks with caps, a cross pad and four face buttons.
  const touch = rbox(0.3, 0.16, 0.03, 0.03, PALE);
  touch.position.set(0, 0.12, 0.14);
  g.add(touch);
  for (const x of [-0.36, 0.36]) {
    const shoulder = rbox(0.26, 0.07, 0.12, 0.03, NAVY);
    shoulder.position.set(x, 0.31, 0);
    g.add(shoulder);
  }
  for (const x of [-0.18, 0.18]) {
    const stick = cyl(0.06, 0.08, 0.07, NAVY);
    stick.rotation.x = Math.PI / 2;
    stick.position.set(x, -0.1, 0.16);
    const cap = cyl(0.075, 0.075, 0.025, DARK);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(x, -0.1, 0.2);
    g.add(stick, cap);
  }
  const pad = rbox(0.18, 0.055, 0.04, 0.015, NAVY);
  pad.position.set(-0.36, 0.08, 0.13);
  const pad2 = pad.clone();
  pad2.rotation.z = Math.PI / 2;
  g.add(pad, pad2);
  [
    [0.36, 0.16, BLUE],
    [0.43, 0.08, PALE],
    [0.36, 0.0, BLUE],
    [0.29, 0.08, PALE],
  ].forEach(([x, y, c]) => {
    const b = sphere(0.032, c, 16, 12);
    b.position.set(x, y, 0.13);
    g.add(b);
  });
  return g;
}

function laptop() {
  const g = new THREE.Group();
  g.add(rbox(1, 0.05, 0.68, 0.025, CREAM));
  // A grid of keys and a trackpad.
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      const key = rbox(0.055, 0.014, 0.05, 0.008, row === 3 && col > 3 && col < 8 ? PALE : WHITE);
      key.position.set(-0.36 + col * 0.065, 0.03, -0.25 + row * 0.065);
      g.add(key);
    }
  }
  const pad = rbox(0.3, 0.008, 0.16, 0.02, PALE);
  pad.position.set(0, 0.028, 0.2);
  g.add(pad);
  const hinge = new THREE.Group();
  hinge.position.set(0, 0.025, -0.34);
  hinge.rotation.x = -1.9;
  const lid = rbox(1, 0.04, 0.68, 0.025, CREAM);
  lid.position.z = 0.34;
  const screen = rbox(0.9, 0.008, 0.58, 0.012, NAVY);
  screen.position.set(0, -0.022, 0.34);
  // Code on the screen: a few short bars.
  [0.18, 0.1, 0.02, -0.06, -0.14].forEach((z, i) => {
    const line = rbox([0.4, 0.28, 0.5, 0.22, 0.34][i], 0.004, 0.035, 0.008, i % 2 ? BLUE : PALE);
    line.position.set(-0.2 + [0.4, 0.28, 0.5, 0.22, 0.34][i] / 2 - 0.1 + (i % 2) * 0.06, -0.028, 0.34 + z);
    hinge.add(line);
  });
  hinge.add(lid, screen);
  g.add(hinge);
  return g;
}

function phone() {
  const g = new THREE.Group();
  g.add(rbox(0.5, 1, 0.07, 0.07, WHITE));
  const screen = rbox(0.44, 0.92, 0.01, 0.05, NAVY);
  screen.position.z = 0.036;
  const island = rbox(0.14, 0.04, 0.01, 0.02, DARK);
  island.position.set(0, 0.4, 0.043);
  g.add(screen, island);
  // App tiles on the screen.
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const tile = rbox(0.09, 0.09, 0.008, 0.025, [BLUE, PALE, CREAM][(r + c) % 3]);
      tile.position.set(-0.13 + c * 0.13, 0.22 - r * 0.15, 0.044);
      g.add(tile);
    }
  }
  // Camera bump and side buttons.
  const bump = rbox(0.2, 0.2, 0.03, 0.05, CREAM);
  bump.position.set(-0.1, 0.33, -0.05);
  g.add(bump);
  for (const [x, y] of [
    [-0.07, 0.36],
    [-0.13, 0.3],
  ]) {
    const lens = cyl(0.035, 0.035, 0.02, DARK, 16);
    lens.rotation.x = Math.PI / 2;
    lens.position.set(x, y, -0.07);
    g.add(lens);
  }
  const button = rbox(0.02, 0.14, 0.03, 0.01, PALE);
  button.position.set(0.26, 0.2, 0);
  g.add(button);
  return g;
}

function shuriken() {
  const s = new THREE.Shape();
  const points = 4;
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 4;
    const r = i % 2 === 0 ? 0.55 : 0.16;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0, 0.07, 0, Math.PI * 2, true);
  s.holes.push(hole);
  const g = new THREE.Group();
  g.add(extrude(s, 0.05, PALE, 0.02));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 10, 32), clay(NAVY));
  ring.position.z = 0.03;
  g.add(ring);
  return g;
}

function helmet() {
  const g = new THREE.Group();
  const shell = sphere(0.5, WHITE, 40, 32);
  shell.scale.set(0.9, 1, 0.95);
  g.add(shell);
  const visor = new THREE.Mesh(
    // Centred on the front (phi = pi / 2 faces +z), a band just above the equator.
    new THREE.SphereGeometry(0.505, 40, 16, Math.PI * 0.18, Math.PI * 0.64, Math.PI * 0.38, Math.PI * 0.2),
    new THREE.MeshStandardMaterial({ color: DARK, roughness: 0.3, metalness: 0.1 }),
  );
  visor.scale.set(0.9, 1, 0.95);
  g.add(visor);
  const crest = rbox(0.08, 0.5, 0.5, 0.03, BLUE);
  crest.position.set(0, 0.32, -0.05);
  g.add(crest);
  for (const x of [-0.45, 0.45]) {
    const ear = cyl(0.11, 0.11, 0.08, PALE);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(x, -0.02, 0);
    g.add(ear);
  }
  const chin = rbox(0.3, 0.1, 0.12, 0.04, PALE);
  chin.position.set(0, -0.38, 0.32);
  g.add(chin);
  g.scale.setScalar(0.72);
  g.rotation.y = 0.5;
  return g;
}

function bat() {
  const s = new THREE.Shape();
  s.moveTo(0, 0.12);
  s.lineTo(0.06, 0.2);
  s.lineTo(0.09, 0.08);
  s.bezierCurveTo(0.25, 0.2, 0.45, 0.22, 0.6, 0.12);
  s.bezierCurveTo(0.52, 0.02, 0.5, -0.06, 0.52, -0.14);
  s.bezierCurveTo(0.42, -0.08, 0.36, -0.1, 0.3, -0.18);
  s.bezierCurveTo(0.24, -0.1, 0.16, -0.08, 0.1, -0.16);
  s.lineTo(0, -0.24);
  s.lineTo(-0.1, -0.16);
  s.bezierCurveTo(-0.16, -0.08, -0.24, -0.1, -0.3, -0.18);
  s.bezierCurveTo(-0.36, -0.1, -0.42, -0.08, -0.52, -0.14);
  s.bezierCurveTo(-0.5, -0.06, -0.52, 0.02, -0.6, 0.12);
  s.bezierCurveTo(-0.45, 0.22, -0.25, 0.2, -0.09, 0.08);
  s.lineTo(-0.06, 0.2);
  s.closePath();
  const g = new THREE.Group();
  g.add(extrude(s, 0.06, NAVY, 0.025));
  // A friendly face: it is a cartoon bat, not an emblem.
  for (const x of [-0.035, 0.035]) {
    const eye = sphere(0.022, 0xffffff, 12, 8);
    eye.position.set(x, 0.06, 0.06);
    g.add(eye);
  }
  return g;
}

function blaster() {
  const g = new THREE.Group();
  g.add(rbox(0.6, 0.24, 0.16, 0.06, WHITE));
  const grip = rbox(0.16, 0.34, 0.14, 0.05, BLUE);
  grip.position.set(-0.16, -0.24, 0);
  grip.rotation.z = -0.25;
  const trigger = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 20, Math.PI), clay(NAVY));
  trigger.rotation.z = Math.PI;
  trigger.position.set(-0.04, -0.12, 0);
  const barrel = cyl(0.07, 0.07, 0.3, CREAM);
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.42, 0.03, 0);
  const tip = cyl(0.085, 0.085, 0.06, BLUE);
  tip.rotation.z = Math.PI / 2;
  tip.position.set(0.58, 0.03, 0);
  const fin = rbox(0.24, 0.08, 0.04, 0.02, PALE);
  fin.position.set(0.02, 0.15, 0);
  const sight = rbox(0.06, 0.06, 0.04, 0.015, NAVY);
  sight.position.set(-0.18, 0.15, 0);
  const tank = sphere(0.09, PALE);
  tank.position.set(0.12, -0.02, 0.09);
  g.add(grip, trigger, barrel, tip, fin, sight, tank);
  return g;
}

/* Original cartoon characters, chibi proportions: a big head and a small body. */

function robot() {
  const g = new THREE.Group();
  const head = rbox(0.62, 0.5, 0.5, 0.12, WHITE);
  head.position.y = 0.2;
  const face = rbox(0.5, 0.34, 0.02, 0.1, NAVY);
  face.position.set(0, 0.2, 0.25);
  g.add(head, face);
  for (const x of [-0.12, 0.12]) {
    const eye = sphere(0.055, PALE, 16, 12);
    eye.scale.z = 0.4;
    eye.position.set(x, 0.23, 0.27);
    g.add(eye);
  }
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 8, 20, Math.PI), clay(PALE));
  mouth.rotation.z = Math.PI;
  mouth.position.set(0, 0.13, 0.27);
  const antenna = cyl(0.015, 0.015, 0.16, NAVY, 8);
  antenna.position.set(0, 0.52, 0);
  const bulb = sphere(0.05, BLUE);
  bulb.position.set(0, 0.62, 0);
  const body = rbox(0.4, 0.3, 0.3, 0.08, CREAM);
  body.position.y = -0.22;
  const light = sphere(0.04, BLUE, 12, 8);
  light.position.set(0, -0.2, 0.16);
  g.add(mouth, antenna, bulb, body, light);
  for (const x of [-0.25, 0.25]) {
    const arm = cyl(0.04, 0.04, 0.22, PALE, 12);
    arm.position.set(x, -0.22, 0);
    arm.rotation.z = x > 0 ? -0.5 : 0.5;
    g.add(arm);
  }
  return g;
}

function ninja() {
  const g = new THREE.Group();
  const head = sphere(0.36, NAVY, 32, 24);
  head.position.y = 0.14;
  const band = rbox(0.6, 0.16, 0.2, 0.08, CREAM);
  band.position.set(0, 0.14, 0.24);
  g.add(head, band);
  eyes(g, 0.11, 0.15, 0.34, 0.05);
  const body = sphere(0.24, NAVY, 24, 18);
  body.scale.set(1, 0.9, 0.9);
  body.position.y = -0.3;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.03, 8, 32), clay(BLUE));
  belt.rotation.x = Math.PI / 2;
  belt.position.y = -0.3;
  g.add(body, belt);
  for (const [x, r] of [
    [-0.08, 0.6],
    [0.06, 0.9],
  ]) {
    const tail = rbox(0.06, 0.26, 0.02, 0.01, BLUE);
    tail.position.set(0.3 + x, 0.12, -0.15);
    tail.rotation.z = r;
    g.add(tail);
  }
  return g;
}

function ghost() {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.36, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), clay(WHITE));
  top.position.y = 0.12;
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.42, 32, 1, true), clay(WHITE));
  skirt.position.y = -0.09;
  g.add(top, skirt);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const scallop = sphere(0.08, WHITE, 12, 10);
    scallop.position.set(Math.sin(a) * 0.32, -0.3, Math.cos(a) * 0.32);
    g.add(scallop);
  }
  eyes(g, 0.11, 0.14, 0.33, 0.06);
  for (const x of [-0.2, 0.2]) {
    const cheek = sphere(0.04, PALE, 12, 8);
    cheek.scale.z = 0.4;
    cheek.position.set(x, 0.04, 0.33);
    g.add(cheek);
  }
  return g;
}

function cat() {
  const g = new THREE.Group();
  const head = sphere(0.36, CREAM, 32, 24);
  head.scale.set(1.1, 0.95, 1);
  g.add(head);
  for (const x of [-0.24, 0.24]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 4), clay(CREAM));
    ear.position.set(x, 0.33, 0);
    ear.rotation.z = x > 0 ? -0.35 : 0.35;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.12, 4), clay(PALE));
    inner.position.set(x * 0.98, 0.32, 0.05);
    inner.rotation.z = ear.rotation.z;
    g.add(ear, inner);
  }
  eyes(g, 0.13, 0.04, 0.33, 0.055);
  const nose = sphere(0.03, BLUE, 12, 8);
  nose.position.set(0, -0.06, 0.36);
  g.add(nose);
  for (const side of [-1, 1]) {
    for (const dy of [-0.02, 0.03]) {
      const whisker = cyl(0.006, 0.006, 0.22, NAVY, 6);
      whisker.rotation.z = Math.PI / 2 + side * dy * 4;
      whisker.position.set(side * 0.26, -0.07 + dy, 0.3);
      g.add(whisker);
    }
  }
  return g;
}

function astronaut() {
  const g = new THREE.Group();
  const head = sphere(0.34, WHITE, 32, 24);
  head.position.y = 0.16;
  const visor = sphere(0.24, NAVY, 28, 20);
  visor.scale.set(1.15, 0.85, 0.5);
  visor.position.set(0, 0.15, 0.24);
  const glint = sphere(0.05, 0xffffff, 12, 8);
  glint.scale.z = 0.4;
  glint.position.set(0.1, 0.24, 0.36);
  const body = rbox(0.4, 0.34, 0.3, 0.12, WHITE);
  body.position.y = -0.26;
  const panel = rbox(0.18, 0.1, 0.02, 0.03, BLUE);
  panel.position.set(0, -0.24, 0.16);
  const pack = rbox(0.34, 0.4, 0.14, 0.06, PALE);
  pack.position.set(0, -0.1, -0.22);
  g.add(head, visor, glint, body, panel, pack);
  for (const x of [-0.26, 0.26]) {
    const arm = sphere(0.09, WHITE, 16, 12);
    arm.scale.y = 1.4;
    arm.position.set(x, -0.24, 0);
    g.add(arm);
  }
  return g;
}

/** Characters face the viewer and sway; objects tumble. */
const CHARACTERS = new Set([robot, ninja, ghost, cat, astronaut]);
const MAKERS = [robot, controller, ninja, laptop, ghost, phone, cat, shuriken, astronaut, helmet, bat, blaster];

type Floater = {
  obj: THREE.Group;
  /** Drift speed in px per second (sign = direction). */
  vx: number;
  baseY: number;
  bob: number;
  phase: number;
  spin: THREE.Vector3;
  /** Push from the pointer, decays. */
  push: THREE.Vector2;
  size: number;
  /** Characters keep facing the viewer and sway instead of tumbling. */
  faces: boolean;
};

export type FooterScene = { dispose: () => void; setActive: (on: boolean) => void };

/**
 * Start the scene in `canvas`, sized to its CSS box. `wordmark` is the page's name element: its
 * box and text give the text plane. Returns controls to pause and to clean up.
 */
export function createFooterScene(canvas: HTMLCanvasElement, wordmark: HTMLElement, lines: string[]): FooterScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 10000);

  // Clay needs shape: a strong warm key from the top left, a cool fill, a blue rim from behind,
  // and only a little ambient so the shadow sides stay readable.
  scene.add(new THREE.HemisphereLight(0xfff6ea, 0x1c2a7a, 0.7));
  const key = new THREE.DirectionalLight(0xfff3e4, 3.2);
  key.position.set(-1.2, 1.5, 1.4);
  const fill = new THREE.DirectionalLight(0xbfcaff, 0.6);
  fill.position.set(1.4, 0.2, 1);
  const rim = new THREE.DirectionalLight(0x8fa2ff, 2.2);
  rim.position.set(0.6, 0.8, -1.6);
  scene.add(key, fill, rim);

  // The name, as a texture on a plane at z = 0.
  const textCanvas = document.createElement("canvas");
  const textTexture = new THREE.CanvasTexture(textCanvas);
  textTexture.colorSpace = THREE.SRGBColorSpace;
  const textMaterial = new THREE.MeshBasicMaterial({
    map: textTexture,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    toneMapped: false,
  });
  const textPlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), textMaterial);
  textPlane.renderOrder = 10;
  scene.add(textPlane);

  let width = 1;
  let height = 1;
  let unit = 100; // object size in px
  const floaters: Floater[] = [];

  const rand = (a: number, b: number) => a + Math.random() * (b - a);

  function drawText(w: number, h: number) {
    const dpr = renderer.getPixelRatio();
    textCanvas.width = Math.round(w * dpr);
    textCanvas.height = Math.round(h * dpr);
    const ctx = textCanvas.getContext("2d")!;
    ctx.clearRect(0, 0, textCanvas.width, textCanvas.height);
    ctx.scale(dpr, dpr);
    ctx.fillStyle = getComputedStyle(wordmark).color;
    const lineH = h / lines.length;
    lines.forEach((line, i) => {
      // Fit each line to the width, as the page's wordmark does.
      let size = lineH * 1.18;
      ctx.font = `600 ${size}px Montserrat, sans-serif`;
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-size * 0.035}px`;
      const measured = ctx.measureText(line).width;
      size *= w / measured;
      ctx.font = `600 ${size}px Montserrat, sans-serif`;
      if ("letterSpacing" in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-size * 0.035}px`;
      const m = ctx.measureText(line);
      ctx.textBaseline = "alphabetic";
      const ascent = m.actualBoundingBoxAscent;
      const y = i * lineH + (lineH + ascent) / 2;
      ctx.fillText(line, 0, Math.min(y, (i + 1) * lineH - 2));
    });
    textTexture.needsUpdate = true;
  }

  function layout() {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.set(0, 0, height / 2 / Math.tan(THREE.MathUtils.degToRad(15)));
    camera.updateProjectionMatrix();
    unit = Math.min(Math.max(width * 0.045, 44), 84);

    const w = wordmark.getBoundingClientRect();
    const cx = w.left + w.width / 2 - (rect.left + width / 2);
    const cy = -(w.top + w.height / 2 - (rect.top + height / 2));
    textPlane.position.set(cx, cy, 0);
    textPlane.scale.set(w.width, w.height, 1);
    drawText(w.width, w.height);

    const count = width < 640 ? 7 : 12;
    while (floaters.length > count) scene.remove(floaters.pop()!.obj);
    for (let i = floaters.length; i < count; i++) {
      const make = MAKERS[i % MAKERS.length];
      const inner = make();
      const obj = new THREE.Group();
      obj.add(inner);
      const size = unit * rand(0.8, 1.2);
      obj.scale.setScalar(size);
      const dir = i % 2 === 0 ? 1 : -1;
      const f: Floater = {
        obj,
        vx: dir * rand(14, 30),
        baseY: 0,
        bob: rand(8, 22),
        phase: rand(0, Math.PI * 2),
        spin: new THREE.Vector3(rand(-0.25, 0.25), rand(-0.4, 0.4), rand(-0.15, 0.15)),
        push: new THREE.Vector2(),
        size,
        faces: CHARACTERS.has(make),
      };
      if (f.faces) obj.rotation.set(0.1, 0, 0);
      else obj.rotation.set(rand(-0.6, 0.6), rand(-Math.PI, Math.PI), rand(-0.4, 0.4));
      floaters.push(f);
      scene.add(obj);
    }
    // Spread them across the width and the height, alternating in front of and behind the name.
    floaters.forEach((f, i) => {
      f.obj.position.x = -width / 2 + ((i + 0.5) / floaters.length) * width + rand(-30, 30);
      // In the band of the name, so they stay clear of the contact details above.
      f.baseY = rand(-height * 0.4, -height * 0.02);
      f.obj.position.z = (i % 2 === 0 ? 1 : -1) * rand(unit * 0.6, unit * 2.2);
    });
  }

  // Pointer: objects ease away from it.
  const pointer = new THREE.Vector2(9999, 9999);
  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(e.clientX - rect.left - width / 2, -(e.clientY - rect.top - height / 2));
  };
  const onLeave = () => pointer.set(9999, 9999);
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  let active = false;
  let frame = 0;
  let last = performance.now();
  const tmp = new THREE.Vector2();

  function tick(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const t = now / 1000;
    const margin = unit * 1.6;
    for (const f of floaters) {
      const p = f.obj.position;
      p.x += f.vx * dt;
      if (p.x > width / 2 + margin) p.x = -width / 2 - margin;
      if (p.x < -width / 2 - margin) p.x = width / 2 + margin;
      tmp.set(p.x - pointer.x, p.y - pointer.y);
      const d = tmp.length();
      const reach = unit * 1.6;
      if (d < reach && d > 0.001) {
        tmp.multiplyScalar(((reach - d) / reach) * 240 * dt / d);
        f.push.add(tmp);
        if (!f.faces) f.obj.rotation.y += 1.6 * dt;
      }
      f.push.multiplyScalar(Math.pow(0.04, dt));
      p.x += f.push.x * dt * 4;
      p.y = f.baseY + Math.sin(t * 0.9 + f.phase) * f.bob + f.push.y * 0.6;
      if (f.faces) {
        // Turn toward the direction of travel a little, sway and wobble like a hovering toy.
        const lean = Math.sign(f.vx) * 0.35;
        f.obj.rotation.y = lean + Math.sin(t * 0.7 + f.phase) * 0.35 + f.push.x * 0.004;
        f.obj.rotation.z = Math.sin(t * 1.1 + f.phase) * 0.12;
        f.obj.rotation.x = 0.08 + Math.sin(t * 0.8 + f.phase) * 0.08;
      } else {
        f.obj.rotation.x += f.spin.x * dt;
        f.obj.rotation.y += f.spin.y * dt;
        f.obj.rotation.z += f.spin.z * dt;
      }
    }
    renderer.render(scene, camera);
    frame = active ? requestAnimationFrame(tick) : 0;
  }

  const resize = new ResizeObserver(() => layout());
  resize.observe(canvas);
  layout();

  return {
    setActive(on: boolean) {
      if (on === active) return;
      active = on;
      if (on) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else cancelAnimationFrame(frame);
    },
    dispose() {
      active = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose();
          (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose());
        }
      });
      textTexture.dispose();
      renderer.dispose();
    },
  };
}

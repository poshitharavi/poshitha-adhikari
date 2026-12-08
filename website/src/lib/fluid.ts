/**
 * A small fluid simulation in WebGL2 for the Work section's smoke trail (components/fluid-trail.tsx).
 * Stable fluids on the GPU (Jos Stam, "Real-Time Fluid Dynamics for Games"): each frame the
 * velocity gets its swirl back (vorticity confinement), is made divergence free (Jacobi pressure
 * solve), then carries itself and the smoke along. The pointer stirs it with splats.
 *
 * The smoke is drawn on a transparent canvas: a warm cream body with a little glossy relief and
 * copper and sand fringes where it moves fastest (after the trail on lusion.co/projects, recoloured
 * for this site). Needs WebGL2 and renderable half float textures; `createFluid` returns null
 * without them, and the page simply shows its plain background.
 */

const CONFIG = {
  simResolution: 128, // velocity and pressure grid, short side
  dyeResolution: 512, // smoke grid, short side
  pressureIterations: 16,
  pressure: 0.8, // share of last frame's pressure kept as the solver's first guess
  curl: 14, // swirl strength
  velocityDissipation: 0.9,
  densityDissipation: 2, // the trail fades in about a second
  splatRadius: 0.2, // percent of the screen
  splatForce: 5200,
  splatAmount: 0.12,
  intensity: 0.55, // overall strength on screen
  // Brand colours (globals.css): cream body, copper and sand fringes. Linear 0 to 1.
  body: [0.945, 0.812, 0.631],
  rimA: [0.86, 0.42, 0.12],
  rimB: [0.824, 0.678, 0.498],
};

type Fbo = {
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  attach: (unit: number) => number;
};
type DoubleFbo = { read: Fbo; write: Fbo; swap: () => void; width: number; height: number };
type Program = { use: () => Record<string, WebGLUniformLocation> };

export type Fluid = {
  /** Stirs the fluid at (x, y), 0 to 1 from the bottom left, moving by (dx, dy). */
  splat: (x: number, y: number, dx: number, dy: number) => void;
  step: (dt: number) => void;
  render: () => void;
  /** Blanks the canvas (when the trail has faded and the loop stops). */
  clear: () => void;
  /** Matches the canvas to its size on screen; the trail starts over. */
  resize: () => void;
  /** Frees the GPU resources; the context stays usable for a new `createFluid`. */
  dispose: () => void;
};

const VERTEX = `#version 300 es
precision highp float;
in vec2 aPosition;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
uniform vec2 texelSize;
void main () {
  vUv = aPosition * 0.5 + 0.5;
  vL = vUv - vec2(texelSize.x, 0.0);
  vR = vUv + vec2(texelSize.x, 0.0);
  vT = vUv + vec2(0.0, texelSize.y);
  vB = vUv - vec2(0.0, texelSize.y);
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`;

const SHADERS = {
  clear: `${HEAD}
uniform sampler2D uTexture;
uniform float value;
void main () { fragColor = value * texture(uTexture, vUv); }`,

  splat: `${HEAD}
uniform sampler2D uTarget;
uniform float aspectRatio;
uniform vec3 color;
uniform vec2 point;
uniform float radius;
void main () {
  vec2 p = vUv - point;
  p.x *= aspectRatio;
  vec3 splat = exp(-dot(p, p) / radius) * color;
  fragColor = vec4(texture(uTarget, vUv).xyz + splat, 1.0);
}`,

  advection: `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 texelSize;
uniform float dt;
uniform float dissipation;
void main () {
  vec2 coord = vUv - dt * texture(uVelocity, vUv).xy * texelSize;
  fragColor = texture(uSource, coord) / (1.0 + dissipation * dt);
}`,

  divergence: `${HEAD}
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).x;
  float R = texture(uVelocity, vR).x;
  float T = texture(uVelocity, vT).y;
  float B = texture(uVelocity, vB).y;
  vec2 C = texture(uVelocity, vUv).xy;
  if (vL.x < 0.0) { L = -C.x; }
  if (vR.x > 1.0) { R = -C.x; }
  if (vT.y > 1.0) { T = -C.y; }
  if (vB.y < 0.0) { B = -C.y; }
  fragColor = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,

  curl: `${HEAD}
uniform sampler2D uVelocity;
void main () {
  float L = texture(uVelocity, vL).y;
  float R = texture(uVelocity, vR).y;
  float T = texture(uVelocity, vT).x;
  float B = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (R - L - T + B), 0.0, 0.0, 1.0);
}`,

  vorticity: `${HEAD}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float curl;
uniform float dt;
void main () {
  float L = texture(uCurl, vL).x;
  float R = texture(uCurl, vR).x;
  float T = texture(uCurl, vT).x;
  float B = texture(uCurl, vB).x;
  float C = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  force /= length(force) + 0.0001;
  force *= curl * C;
  force.y *= -1.0;
  vec2 velocity = texture(uVelocity, vUv).xy + force * dt;
  fragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}`,

  pressure: `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main () {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  fragColor = vec4((L + R + B + T - divergence) * 0.25, 0.0, 0.0, 1.0);
}`,

  gradient: `${HEAD}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main () {
  float L = texture(uPressure, vL).x;
  float R = texture(uPressure, vR).x;
  float T = texture(uPressure, vT).x;
  float B = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(R - L, T - B);
  fragColor = vec4(velocity, 0.0, 1.0);
}`,

  // The smoke on screen: density as a cream body lit from the top left (relief from its
  // gradient), plus copper and sand fringes sampled ahead of and behind the motion.
  display: `${HEAD}
uniform sampler2D uTexture;
uniform sampler2D uVelocity;
uniform vec2 texelSize;
uniform vec3 uBody;
uniform vec3 uRimA;
uniform vec3 uRimB;
uniform float uIntensity;
void main () {
  vec2 v = texture(uVelocity, vUv).xy;
  float speed = length(v);
  vec2 off = speed > 0.0001 ? v / speed * min(speed * 0.00005, 0.012) : vec2(0.0);
  float d0 = texture(uTexture, vUv).r;
  float dA = texture(uTexture, vUv + off).r;
  float dB = texture(uTexture, vUv - off).r;
  float dx = texture(uTexture, vR).r - texture(uTexture, vL).r;
  float dy = texture(uTexture, vT).r - texture(uTexture, vB).r;
  vec3 n = normalize(vec3(dx, dy, length(texelSize)));
  float light = clamp(dot(n, normalize(vec3(-0.4, 0.6, 1.0))) + 0.35, 0.8, 1.1);
  float body = 1.0 - exp(-d0 * 2.2); // soft shoulder: thick smoke never turns flat
  vec3 c = uBody * body * light + uRimA * max(dA - d0, 0.0) * 2.5 + uRimB * max(dB - d0, 0.0) * 2.5;
  c = clamp(c * uIntensity, 0.0, 1.0);
  float a = max(c.r, max(c.g, c.b));
  fragColor = vec4(c, a);
}`,
};

export function createFluid(canvas: HTMLCanvasElement): Fluid | null {
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    depth: false,
    stencil: false,
    antialias: false,
    preserveDrawingBuffer: false,
  });
  if (!gl || gl.isContextLost() || !gl.getExtension("EXT_color_buffer_float")) return null;

  try {
    return build(gl, canvas);
  } catch {
    return null; // the canvas stays empty and transparent
  }
}

function build(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement): Fluid {
  // Everything made on the GPU, so `dispose` can free it. The context itself is kept alive: the
  // canvas may be set up again (React runs effects twice in development), and a canvas whose
  // context was lost is painted as an opaque white box.
  const shaders: WebGLShader[] = [];
  const linked: WebGLProgram[] = [];
  const buffers: WebGLBuffer[] = [];

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("shader");
    shaders.push(shader);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, VERTEX);

  const program = (fragment: string): Program => {
    const p = gl.createProgram();
    if (!p) throw new Error("program");
    linked.push(p);
    gl.attachShader(p, vertex);
    gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragment));
    gl.bindAttribLocation(p, 0, "aPosition");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? "program");
    const uniforms: Record<string, WebGLUniformLocation> = {};
    const count = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < count; i++) {
      const name = gl.getActiveUniform(p, i)?.name;
      const location = name ? gl.getUniformLocation(p, name) : null;
      if (name && location) uniforms[name] = location;
    }
    return {
      use: () => {
        gl.useProgram(p);
        return uniforms;
      },
    };
  };

  const programs = {
    clear: program(SHADERS.clear),
    splat: program(SHADERS.splat),
    advection: program(SHADERS.advection),
    divergence: program(SHADERS.divergence),
    curl: program(SHADERS.curl),
    vorticity: program(SHADERS.vorticity),
    pressure: program(SHADERS.pressure),
    gradient: program(SHADERS.gradient),
    display: program(SHADERS.display),
  };

  // One quad over the whole target.
  const quad = gl.createBuffer();
  const indices = gl.createBuffer();
  if (!quad || !indices) throw new Error("buffer");
  buffers.push(quad, indices);
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array([0, 1, 2, 0, 2, 3]), gl.STATIC_DRAW);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(0);
  gl.disable(gl.BLEND);

  const blit = (target: Fbo | null) => {
    if (target) {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    } else {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
  };

  const textures: WebGLTexture[] = [];
  const framebuffers: WebGLFramebuffer[] = [];

  const fbo = (width: number, height: number): Fbo => {
    gl.activeTexture(gl.TEXTURE0);
    const texture = gl.createTexture();
    const framebuffer = gl.createFramebuffer();
    if (!texture || !framebuffer) throw new Error("texture");
    textures.push(texture);
    framebuffers.push(framebuffer);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.HALF_FLOAT, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error("framebuffer");
    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    return {
      fbo: framebuffer,
      width,
      height,
      attach: (unit) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        return unit;
      },
    };
  };

  const doubleFbo = (width: number, height: number): DoubleFbo => {
    const pair = { read: fbo(width, height), write: fbo(width, height) };
    return {
      get read() {
        return pair.read;
      },
      get write() {
        return pair.write;
      },
      swap: () => {
        [pair.read, pair.write] = [pair.write, pair.read];
      },
      width,
      height,
    };
  };

  /** Grid size for a short side of `resolution`, following the canvas's shape. */
  const gridSize = (resolution: number) => {
    const aspect = gl.drawingBufferWidth / gl.drawingBufferHeight;
    const long = Math.round(resolution * (aspect < 1 ? 1 / aspect : aspect));
    return aspect > 1 ? [long, resolution] : [resolution, long];
  };

  let velocity: DoubleFbo;
  let dye: DoubleFbo;
  let pressure: DoubleFbo;
  let divergence: Fbo;
  let curl: Fbo;

  const freeTargets = () => {
    textures.splice(0).forEach((t) => gl.deleteTexture(t));
    framebuffers.splice(0).forEach((f) => gl.deleteFramebuffer(f));
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * dpr));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * dpr));
    freeTargets();
    const [sw, sh] = gridSize(CONFIG.simResolution);
    const [dw, dh] = gridSize(CONFIG.dyeResolution);
    velocity = doubleFbo(sw, sh);
    pressure = doubleFbo(sw, sh);
    divergence = fbo(sw, sh);
    curl = fbo(sw, sh);
    dye = doubleFbo(dw, dh);
  };
  resize();

  const aspect = () => canvas.width / canvas.height;

  const splat = (x: number, y: number, dx: number, dy: number) => {
    const a = aspect();
    // Same speed in both directions on any screen shape.
    const fx = (a < 1 ? dx * a : dx) * CONFIG.splatForce;
    const fy = (a > 1 ? dy / a : dy) * CONFIG.splatForce;
    const radius = (CONFIG.splatRadius / 100) * (a > 1 ? a : 1);

    const u = programs.splat.use();
    gl.uniform1i(u.uTarget, velocity.read.attach(0));
    gl.uniform1f(u.aspectRatio, a);
    gl.uniform2f(u.point, x, y);
    gl.uniform3f(u.color, fx, fy, 0);
    gl.uniform1f(u.radius, radius);
    blit(velocity.write);
    velocity.swap();

    gl.uniform1i(u.uTarget, dye.read.attach(0));
    const amount = CONFIG.splatAmount;
    gl.uniform3f(u.color, amount, amount, amount);
    blit(dye.write);
    dye.swap();
  };

  const step = (dt: number) => {
    const texel = [1 / velocity.width, 1 / velocity.height] as const;

    let u = programs.curl.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1i(u.uVelocity, velocity.read.attach(0));
    blit(curl);

    u = programs.vorticity.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1i(u.uVelocity, velocity.read.attach(0));
    gl.uniform1i(u.uCurl, curl.attach(1));
    gl.uniform1f(u.curl, CONFIG.curl);
    gl.uniform1f(u.dt, dt);
    blit(velocity.write);
    velocity.swap();

    u = programs.divergence.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1i(u.uVelocity, velocity.read.attach(0));
    blit(divergence);

    u = programs.clear.use();
    gl.uniform1i(u.uTexture, pressure.read.attach(0));
    gl.uniform1f(u.value, CONFIG.pressure);
    blit(pressure.write);
    pressure.swap();

    u = programs.pressure.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1i(u.uDivergence, divergence.attach(0));
    for (let i = 0; i < CONFIG.pressureIterations; i++) {
      gl.uniform1i(u.uPressure, pressure.read.attach(1));
      blit(pressure.write);
      pressure.swap();
    }

    u = programs.gradient.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1i(u.uPressure, pressure.read.attach(0));
    gl.uniform1i(u.uVelocity, velocity.read.attach(1));
    blit(velocity.write);
    velocity.swap();

    u = programs.advection.use();
    gl.uniform2f(u.texelSize, ...texel);
    gl.uniform1f(u.dt, dt);
    const v = velocity.read.attach(0);
    gl.uniform1i(u.uVelocity, v);
    gl.uniform1i(u.uSource, v);
    gl.uniform1f(u.dissipation, CONFIG.velocityDissipation);
    blit(velocity.write);
    velocity.swap();

    gl.uniform1i(u.uVelocity, velocity.read.attach(0));
    gl.uniform1i(u.uSource, dye.read.attach(1));
    gl.uniform1f(u.dissipation, CONFIG.densityDissipation);
    blit(dye.write);
    dye.swap();
  };

  const render = () => {
    const u = programs.display.use();
    gl.uniform2f(u.texelSize, 1 / dye.width, 1 / dye.height);
    gl.uniform1i(u.uTexture, dye.read.attach(0));
    gl.uniform1i(u.uVelocity, velocity.read.attach(1));
    gl.uniform3f(u.uBody, CONFIG.body[0], CONFIG.body[1], CONFIG.body[2]);
    gl.uniform3f(u.uRimA, CONFIG.rimA[0], CONFIG.rimA[1], CONFIG.rimA[2]);
    gl.uniform3f(u.uRimB, CONFIG.rimB[0], CONFIG.rimB[1], CONFIG.rimB[2]);
    gl.uniform1f(u.uIntensity, CONFIG.intensity);
    blit(null);
  };

  const clear = () => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };

  const dispose = () => {
    clear();
    freeTargets();
    linked.splice(0).forEach((p) => gl.deleteProgram(p));
    shaders.splice(0).forEach((sh) => gl.deleteShader(sh));
    buffers.splice(0).forEach((b) => gl.deleteBuffer(b));
  };

  return { splat, step, render, clear, resize, dispose };
}

import { fireballs } from './pyro.js'
import * as T from 'three'
import { starts, hazards, clamp, noise } from './course.js'
const { sin, cos, PI } = Math
const v = (x, y, z) => new T.Vector3(x, y, z)
export function stormfront(scene, spark, uniforms, small) {
  const fireballsFX = fireballs(scene)
  const drops = small ? 2200 : 7500
  const seeds = new Float32Array(drops * 6)
  for (let j = 0; j < drops; j++)
    for (let k = 0; k < 6; k++)
      seeds[j * 6 + k] = k % 3 === 0 ? j : k % 3 === 1 ? (k > 2 ? 1 : 0) : noise(j)
  const rainGeometry = new T.BufferGeometry()
  rainGeometry.setAttribute('position', new T.BufferAttribute(seeds, 3))
  const rain = new T.LineSegments(
    rainGeometry,
    new T.ShaderMaterial({
      uniforms,
      depthWrite: false,
      transparent: true,
      blending: T.AdditiveBlending,
      vertexShader: `
   uniform float wind;
   varying float visibility;
   float hash(float x){return fract(sin(x)*4853.43);}
   void main(){
    float i=position.x;
    vec3 vol=vec3(23.,13.,25.);
    vec3 world=vec3(hash(i*7.),hash(i*.46),position.z)*vol;
    world=mod(world+vec3(-4.2,-22.-hash(i*2.)*7.,2.)*wind-vec3(cameraPosition.x,0.,cameraPosition.z),vol);
    world+=vec3(cameraPosition.x-11.5,-2.,cameraPosition.z-22.);
    world+=vec3(.087,.54,-.046)*position.y*(.35+.75*position.z);
    vec4 pt=viewMatrix*vec4(world,1.);
    visibility=smoothstep(.76,4.,-pt.z)*(1.-smoothstep(7.,22.,-pt.z))*(.18+.25*position.z)*position.y;
    gl_Position=projectionMatrix*pt;
   }`,
      fragmentShader: `varying float visibility;void main(){gl_FragColor=vec4(.646,.849,1.,visibility);}`,
    }),
  )
  rain.frustumCulled = false
  rain.renderOrder = 3
  scene.add(rain)
  const arcs = new T.Group(),
    rings = []
  scene.add(arcs)
  // Draw the hot core and the corona in a single batch of camera-facing ribbons.
  const geo = new T.BufferGeometry(),
    raw = new Float32Array(6000 * 3),
    ink = new Float32Array(6000 * 4)
  const pos = new T.BufferAttribute(raw, 3),
    rgba = new T.BufferAttribute(ink, 4)
  geo.setAttribute('position', pos)
  geo.setAttribute('color', rgba)
  const mat = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    forceSinglePass: true,
  })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  mesh.renderOrder = 3
  arcs.add(mesh)
  let count = 0
  function strip(a, b, width, c, opacity = 1) {
    if (count > 5990) return
    const dx = b.x - a.x,
      dy = b.y - a.y,
      len = Math.max(0.001, Math.hypot(dx, dy))
    for (let j of [0, 1, 2, 1, 2, 3]) {
      const side = ((j % 2) - 0.5) * width,
        q = j < 2 ? a : b
      pos.setXYZ(count, q.x - (dy / len) * side, q.y + (dx / len) * side, q.z)
      rgba.setXYZW(count++, c[0], c[1], c[2], opacity)
    }
  }
  const frost = [0.36, 0.77, 1],
    fire = [1, 0.314, 0.044],
    white = [1, 0.98, 0.831]
  function bolt(a, b, t, id, color, width = 0.064, twig = false) {
    const steps = twig ? 9 : 27
    let prev = a
    for (let j = 1; j <= steps; j++) {
      const u = j / steps,
        k = Math.floor(t * 16) * 37 + j + id * 103
      const q = a.clone().lerp(b, u),
        spread = sin(PI * u) * width * (twig ? 9 : 17)
      q.x += (noise(k) - 0.5) * spread
      q.y += (noise(k + 11) - 0.5) * spread * 0.61
      strip(prev, q, width * 7, color, 0.105)
      strip(prev, q, width * 2.7, color, 0.48)
      strip(prev, q, width, white, 0.99)
      if (!twig && j % 6 === 2)
        bolt(q, q.clone().add(v((noise(k) - 0.5) * 3.6, -1.71, 1.13)), t, k, color, width * 0.364, true)
      prev = q
    }
  }
  const circle = new T.RingGeometry(0.914, 1, 64)
  for (let i = 0; i < 10; i++) {
    const q = new T.Mesh(
      circle,
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
      }),
    )
    scene.add(q)
    rings.push(q)
  }
  let ringCount = 0
  function halo(x, y, z, size, tint, alpha, angle = PI / 2) {
    const q = rings[ringCount++]
    if (!q) return
    q.visible = true
    q.position.set(x, y, z)
    q.scale.setScalar(size)
    q.rotation.x = angle
    q.material.color.set(tint)
    q.material.opacity = alpha
  }
  function blast(x, y, z, age, size, hot) {
    if (age < 0 || age > 1) return
    const u = 1 - age,
      rad = size * (1 - u * u)
    const color = hot ? 0xff7121 : 0x48d7ff
    fireballsFX.burst(x, y, z, size * (0.12 + (rad / size) * 0.73), age, hot)
    halo(x, y, z, rad * 1.52, color, u * 0.94)
    halo(x, y, z, rad * 0.82, 0xffefbc, u * u, 0.24)
    spark(1, x, y, z, 2.21 * size, 0xfffbd6, 0.48 * u ** 4)
    spark(1, x, y, z, 3.6 * size, color, 0.58 * u * u)
    for (let j = 0; j < (small ? 72 : 147); j++) {
      const q = j * 2.399,
        h = noise(4 * j + 8) * 2 - 1,
        s = (0.47 + noise(j * 13) * 0.87) * Math.sqrt(1 - h * h)
      const ax = cos(q) * s,
        az = sin(q) * s,
        r = rad * (0.68 + noise(j) * 0.43)
      const xx = x + ax * r,
        yy = y + h * r + size * (age * 0.81 - age * age * 0.67),
        zz = z + az * r
      const smoothstepAge = clamp(age * 8, 0, 1)
      const rich = j % 4 ? color : 0xffe596
      spark(0, xx, yy, zz, size * u * (0.022 + 0.059 * noise(j)), rich, 0.86 * u * smoothstepAge)
      if (j % 4 === 0)
        strip(
          v(xx, yy, zz),
          v(xx + ax * size * 0.39 * u, yy + h * size * 0.32 * u, zz + az * size * 0.37 * u),
          size * u * 0.014,
          hot ? fire : frost,
          u * smoothstepAge,
        )
      if (j % 5 === 2) spark(1, xx, yy, zz, size * u * 0.613, rich, 0.48 * u * smoothstepAge)
    }
  }
  let prev = -1,
    dead = null,
    initiated = new Map()
  return (item, p, t, dt, reduce, region) => {
    count = 0
    ringCount = 0
    fireballsFX.reset()
    for (let q of rings) q.visible = false
    const storm = p.stage === 9
    const guardian = p.stage % 5 === 4 && !p.belt
    rain.visible = storm && !reduce
    const dry = p.stage === 4
    let flash = 0
    if (p.stage !== prev || p.fresh || p.s < starts[p.stage] + 0.05) {
      initiated.clear()
      dead = null
      prev = p.stage
    }
    if (guardian) {
      const s = p.s - starts[p.stage]
      const sign = dry ? -1 : 1
      const x = sin(t * 0.93) * 1.77,
        y = 3.3 + 0.41 * sin(t * 2.37),
        z = -p.s - 12.7 - 0.9 * cos(t * 1.56)
      const size = dry ? 1.91 : 1.84
      const yaw = 0.215 * sin(t * 0.76)
      if (!p.cleared) {
        if (dry) {
          item('Owl', x, y, z, size, yaw, 0.093 * sin(t * 2.9), 0.18)
          for (let k of [-1, 1]) {
            const flap = 0.42 * sin(t * 4.76) + 0.04
            item(
              'Wing',
              x + k * size * 0.814,
              y + 0.112,
              z - 0.08 - k * yaw,
              k * size,
              yaw,
              flap * k,
              0.084,
              size,
              size,
            )
            spark(1, x + 0.86 * k, y + 0.29, z + 1.63, 1.91, 0xff7316, 0.74)
          }
        } else {
          item('Wyrm', x, y, z, size, yaw, 0.11 * sin(t * 2.3), 0.193)
          for (let j = 0; j < 21; j++) {
            const a = j * 0.324,
              ss = 1 - 0.031 * j
            const xx = x + (0.8 + a * 0.47) * 1.74 * sin(t * 1.43 - a)
            const yy = y + 0.82 * a * cos(t * 1.23 - a * 0.82)
            item(
              'Scale',
              xx,
              yy,
              z - 1.26 - j * 1.36,
              1.62 * ss,
              0.71 * cos(t * 1.43 - a),
              0.24 * sin(t - a),
              -0.31 * cos(t - a),
            )
          }
          for (let k of [-1, 1]) spark(1, x + 0.93 * k, y + 0.15, z + 1.49, 1.71, 0x18baff, 0.89)
        }
        for (const h of hazards) {
          if (h.type !== 'strike' || h.i !== p.stage) continue
          const d = h.s - p.s
          if (d < -6 || d > 13) continue
          const a = v(x, y - 0.33, z + 1),
            b = v(h.cx, 0.176, -h.s)
          const hot = dry ? 0xff5b0a : 0x48cfff
          if (d > 1.15) {
            halo(b.x, 0.081, b.z, 1.18 + 0.09 * cos(t * 12), hot, 0.93)
            halo(b.x, 0.083, b.z, 0.841, 0xff5527, 0.88)
            for (let j = 0; j < 18; j++) {
              const k = j * 0.349
              spark(1, b.x + 1.03 * cos(k), 0.131, b.z + 0.55 * sin(k), 0.51, 0xff3815, 0.841)
            }
            spark(1, a.x, a.y, a.z, clamp(6 - d, 0, 4), hot, 0.76)
          } else {
            if (!initiated.has(h.s)) initiated.set(h.s, t)
            const age = t - initiated.get(h.s)
            if (!reduce && d > -0.65) {
              bolt(a, b, t, h.s, dry ? fire : frost, 0.094)
              spark(1, b.x, 0.74, b.z, 3.427, hot, 0.89)
              flash = Math.max(flash, 0.26 * Math.exp(-age * 12))
            }
            halo(b.x, 0.075, b.z, 1.014, hot, 0.91)
            if (!reduce) blast(b.x, 0.48, b.z, age * 1.46, 1.62, dry)
            else spark(1, b.x, 0.45, b.z, 1.92, hot, 0.91)
          }
        }
      } else {
        if (!dead) dead = { t, x, y, z: -p.s - 6.57 }
        const age = (t - dead.t) * 1.042
        if (!reduce) {
          blast(dead.x, dead.y, dead.z, age, 5.82, dry)
          for (let k of [-1, 1])
            blast(dead.x + 3.63 * k, dead.y + 0.27 * k, dead.z + 1.46, age - 0.143, 3.466, !dry)
          flash = 0.36 * Math.exp(-age * 5.8)
        }
      }
      if (storm && !reduce) {
        const clock = t % 2.8
        if (clock < 0.435) {
          const slope = Math.floor(t / 2.8) % 2 ? 1 : -1
          bolt(v(slope * 11, 12, -p.s - 23), v(slope * 6.9, -1, -p.s - 16), t, 7, frost, 0.124)
          flash = Math.max(flash, 0.294 * Math.exp(-clock * 8))
        }
        for (let j = 0; j < 113; j++) {
          const z = -p.s + 3 - noise(j - 364) * 13
          const x = noise(j + 14) * 6 - 3
          const cycle = (t * 1.63 + noise(j)) % 1
          if (cycle < 0.117) spark(0, x, 0.066 + cycle * 0.83, z, 0.05, 0xb5edff, 0.84)
        }
      }
    }
    uniforms.storm.value.set(+storm, flash, 0)
    geo.setDrawRange(0, count)
    mesh.visible = !!count
    pos.needsUpdate = rgba.needsUpdate = true
  }
}

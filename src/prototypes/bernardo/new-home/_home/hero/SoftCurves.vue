<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import type { ChoiceId } from './content'

// The hero's background: a few very wide folds of the brand orange that hang like cloth around the words. Each fold has
// a soft edge and fades to white below it. They drift slowly; a new choice sends one swell through them. The colour
// never changes, and the words always sit on white.
const props = defineProps<{
  choice: ChoiceId
  width: number
  height: number
  // Where the words end: the folds pass under this line.
  low: number
  running: boolean
  still: boolean
}>()

const canvas = ref<HTMLCanvasElement>()
const plain = ref(false)

const VERTEX = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }`

const FRAGMENT = `
precision highp float;
uniform vec2 size;
uniform float low;
uniform float lift;
uniform float time;
uniform float swell;
uniform vec3 pale;
uniform vec3 warm;
uniform vec3 brand;

float grain(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

// One fold: nothing above its curve, its colour strongest just under it, then fading over depth pixels.
float fold(vec2 p, float curve, float soft, float depth) {
  float under = p.y - curve;
  return smoothstep(-soft, soft, under) * exp(-max(under, 0.0) / depth);
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
  float x = p.x / size.x * 2.0 - 1.0;
  float side = abs(x);
  float t = time * 0.16;

  // A bowl: low under the words, high at the page's two sides, a little higher on the right.
  float bowl = pow(side, 3.5) * lift * (x > 0.0 ? 1.12 : 0.92);
  float wave = lift * 0.06;

  float a = low + 10.0 - bowl + wave * (sin(x * 2.6 + t) + swell * sin(x * 5.0 + 1.0));
  float b = low + 74.0 - bowl * 0.8 + wave * 1.5 * (sin(x * 2.1 - t * 0.8 + 1.7) + swell * sin(x * 4.0 + 2.4));
  float c = low + 150.0 - bowl * 0.56 + wave * 1.9 * (sin(x * 1.8 + t * 0.7 + 3.6) + swell * sin(x * 3.4 + 4.0));

  // The edges are sharper in some stretches than in others, as light on cloth is.
  float softA = mix(10.0, 46.0, 0.5 + 0.5 * sin(x * 3.0 + t * 0.6));
  float softB = mix(8.0, 54.0, 0.5 + 0.5 * sin(x * 2.4 - t * 0.5 + 2.0));
  float softC = mix(12.0, 60.0, 0.5 + 0.5 * sin(x * 2.0 + t * 0.4 + 4.0));

  float strong = mix(0.34, 1.0, smoothstep(0.1, 1.0, side));
  float ink = strong * (0.62 * fold(p, a, softA, 150.0) + 0.66 * fold(p, b, softB, 170.0) + 0.6 * fold(p, c, softC, 210.0));
  ink = 1.0 - exp(-ink * 1.25);

  vec3 colour = mix(vec3(1.0), pale, smoothstep(0.0, 0.3, ink));
  colour = mix(colour, warm, smoothstep(0.18, 0.62, ink));
  colour = mix(colour, brand, smoothstep(0.5, 0.95, ink));
  colour += (grain(p) - 0.5) / 160.0;
  gl_FragColor = vec4(colour, 1.0);
}`

let gl: WebGLRenderingContext | null = null
let at: Record<string, WebGLUniformLocation | null> = {}
let frame = 0
let last = 0
let time = 4
let since = 99

function compile(context: WebGLRenderingContext, type: number, source: string) {
  const shader = context.createShader(type)!
  context.shaderSource(shader, source)
  context.compileShader(shader)
  return shader
}

function rgb(name: string) {
  const hex = getComputedStyle(canvas.value!).getPropertyValue(name).trim()
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number]
}

function setUp() {
  gl = canvas.value!.getContext('webgl', { alpha: false, antialias: false })
  if (!gl) return false
  const program = gl.createProgram()!
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, FRAGMENT))
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error(gl.getProgramInfoLog(program))
    return false
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(gl.getAttribLocation(program, 'a'))
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0)
  at = Object.fromEntries(
    ['size', 'low', 'lift', 'time', 'swell', 'pale', 'warm', 'brand'].map((name) => [
      name,
      gl!.getUniformLocation(program, name),
    ]),
  )
  gl.uniform3fv(at.pale!, rgb('--color-orange-100'))
  gl.uniform3fv(at.warm!, rgb('--color-orange-300'))
  gl.uniform3fv(at.brand!, rgb('--color-orange-500'))
  return true
}

function resize() {
  if (!gl) return
  canvas.value!.width = Math.round(props.width)
  canvas.value!.height = Math.round(props.height)
  gl.viewport(0, 0, canvas.value!.width, canvas.value!.height)
  gl.uniform2f(at.size!, canvas.value!.width, canvas.value!.height)
  gl.uniform1f(at.low!, props.low)
  // A phone has no room beside the words: the folds stay under them.
  gl.uniform1f(at.lift!, props.width < 760 ? 70 : props.low * 1.02)
  draw()
}

function draw() {
  if (!gl) return
  gl.uniform1f(at.time!, time)
  // One swell: up fast, then a slow way back.
  gl.uniform1f(at.swell!, since < 6 ? 1.5 * Math.sin(Math.min(1, since / 0.7) * (Math.PI / 2)) * Math.exp(-since * 1.1) : 0)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}

function tick(now: number) {
  const passed = Math.min(0.05, (now - (last || now)) / 1000)
  last = now
  time += passed
  since += passed
  draw()
  frame = requestAnimationFrame(tick)
}

function start() {
  cancelAnimationFrame(frame)
  last = 0
  if (gl && props.running) frame = requestAnimationFrame(tick)
}

watch(
  () => props.choice,
  () => {
    if (!props.still) since = 0
  },
)
watch(() => [props.width, props.height, props.low], resize)
watch(() => props.running, start)
onMounted(() => {
  if (!setUp()) {
    gl = null
    plain.value = true
    return
  }
  resize()
  start()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
</script>

<template>
  <div class="curves" :class="{ plain }" aria-hidden="true">
    <canvas v-show="!plain" ref="canvas" class="size-full" />
  </div>
</template>

<style scoped>
.curves {
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
  mask-image: linear-gradient(to top, transparent, #000 160px);
}

/* Without WebGL: the same colours, still. */
.plain {
  background: radial-gradient(
    ellipse 75% 62% at 50% 22%,
    var(--ui-bg) 60%,
    var(--color-orange-100) 82%,
    var(--color-orange-300)
  );
}
</style>

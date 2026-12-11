import { length, max, min, picture, pointers, shader, smoothstep, values, vec2, vec3, vec4 } from 'claude-code/shader'

// 1 at night, when the glow dims to half.
const { night } = values({ night: [0, 1] })

// A soft orange highlighter glow that follows the pointer and fades when it rests.
const stabilo = picture(pixel => {
  let light = 0
  for (const pointer of pointers) {
    const near = smoothstep(140, 0, length(vec2(pixel.point - pointer.at)))
    const fade = min(pointer.age * 3, 1) * (1 - pointer.gone)
    light = max(light, near * near * fade)
  }
  const alpha = 0.22 * light * (1 - 0.5 * night)
  return vec4(vec3(0.95, 0.66, 0.23) * alpha, alpha)
})

export default shader({ passes: [stabilo] })

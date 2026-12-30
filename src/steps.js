import gsap from 'gsap'

// Brand motion: sink, don't slide. Ease out, 600 to 900 ms. Never a bounce, never a spin.
const SINK = { duration: 0.9, ease: 'power3.out' }

// Far enough left that the sweeping party lights stay off the title screen too.
const PARTY_AWAY = -1450

// Speedboats that come to rest in the last harbour scene: lane number, final x.
const COASTING = [[1, 610], [3, 1400]]

// Maps any colour to the brand palette by its brightness: deep night for dark, lavender for light.
const HIS_COLOUR = [[0.09, 0.722], [0.063, 0.69], [0.176, 0.941]]
  .map(([dark, light]) => [0.2126, 0.7152, 0.0722].map((w) => (w * (light - dark)).toFixed(4)).join(' ') + ` 0 ${dark}`)
  .concat('0 0 0 1 0')
  .join(' ')

/** Text settles from above, one element after the other. */
const arrive = (q, tl, name, at) =>
  tl.fromTo(q(`.say-${name} > *`), { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, stagger: 0.6, ...SINK }, at)

const leave = (q, tl, name, at = 0) => tl.to(q(`.say-${name} > *`), { autoAlpha: 0, duration: 0.5 }, at)

/** Moves Nagi's centre to a point in the 100 by 56 unit frame. Never rotated, never stretched. */
const nagiTo = (x, y, scale) => ({
  xPercent: ((x - 50) / 40) * 100,
  yPercent: ((y - 20.6) / 30) * 100,
  scale,
  duration: 1.4,
  ease: 'power2.inOut',
})

const setDepth = (q, tl, to, duration, at) => {
  const el = q('.depth-value')[0]
  const v = { m: Number(el.textContent) }
  tl.to(v, { m: to, duration, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(v.m)) }, at)
}

/** Hides everything that later steps bring in. Runs before the first paint. */
export function prepare(q) {
  gsap.set(q('.enter-party'), { x: PARTY_AWAY })
  gsap.set(q('.enter-yacht'), { x: 1300 })
  gsap.set(q('.say > *, .words > *, .sign'), { autoAlpha: 0 })
  gsap.set(q('.night, .military, .listening, .colour, .pressure, .headlights, .porthole, .surfacing, .abyss, .last > *'), { autoAlpha: 0 })
  gsap.set(q('.ping'), { transformOrigin: '50% 50%' })
}

/** 0. Dusk. The title, before anyone arrives. */
function cover(q) {
  return gsap
    .timeline()
    .from(q('.harbour .cover-title'), { autoAlpha: 0, y: -24, ...SINK }, 0.3)
    .from(q('.harbour .cover-place'), { autoAlpha: 0, y: -24, ...SINK }, 0.6)
    .from(q('.harbour .japanese-name'), { autoAlpha: 0, y: -24, ...SINK }, 0.6)
}

/** 1. The title makes way for the party boat. */
function partyBoat(q) {
  return gsap
    .timeline()
    .to(q('.harbour .cover-title, .harbour .cover-place, .harbour .japanese-name'), { autoAlpha: 0, duration: 0.6 })
    .fromTo(q('.enter-party'), { x: PARTY_AWAY }, { x: 0, duration: 1.6, ease: 'power2.out' }, 0.2)
}

/** 2. The luxury yacht pushes in front. */
function luxuryYacht(q) {
  return gsap
    .timeline()
    .fromTo(q('.enter-yacht'), { x: 1300 }, { x: 0, duration: 1.8, ease: 'power2.out' })
}

/** 3. The speedboats, all at once. They never stop crossing. */
function speedboats(q) {
  const tl = gsap.timeline()
  for (const n of [1, 2, 3]) tl.set(q(`.lane-${n}`), { attr: { class: `lane lane-${n} go` } }, 0)
  return tl
}

/** 4. Teleport. The whole harbour shrinks into one ink dot: Nagi's first porthole. */
function teleport(q) {
  const box = q('.port-0')[0].getBoundingClientRect()
  const at = `at ${box.left + box.width / 2}px ${box.top + box.height / 2}px`
  const full = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight))
  const tl = gsap
    .timeline()
    .set(q('.harbour'), { className: 'harbour frozen' })
    .fromTo(
      q('.harbour'),
      { clipPath: `circle(${full}px ${at})` },
      { clipPath: `circle(${box.width / 2}px ${at})`, duration: 0.7, ease: 'expo.inOut' },
      0.35,
    )
    .set(q('.port-0'), { opacity: 1 })
    .set(q('.harbour'), { display: 'none' })
    .fromTo(q('.ping'), { scale: 1, opacity: 0.9 }, { scale: 16, opacity: 0, duration: 2.6, ease: 'power2.out' }, '+=0.5')
    .to(q('.gauge'), { opacity: 1, ...SINK }, '<1.2')
  setDepth(q, tl, 12, 2.4, '<')
  arrive(q, tl, 'power', '>-0.2')
  return tl
}

/** 5. The mark paints itself around the dot: hull, tower, then the portholes. Then his name. */
function meetNagi(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'power')
  tl.to(q('.stroke-hull'), { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' })
    .to(q('.stroke-tower'), { strokeDashoffset: 0, duration: 0.3, ease: 'power1.inOut' })
    .to(q('.stroke-periscope'), { strokeDashoffset: 0, duration: 0.2, ease: 'power1.out' })
    .to(q('.port-1'), { opacity: 1, duration: 0.3 }, '+=0.05')
    .to(q('.port-2'), { opacity: 1, duration: 0.3 })
    .to(q('.deep .japanese-name'), { opacity: 1, ...SINK })
  arrive(q, tl, 'meet', '<0.1')
  return tl
}

/** 6. The family. Three grey hulls head one way, Nagi faces the other. */
function family(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'meet')
  tl.to(q('.nagi-place'), nagiTo(80, 44, 0.42), 0)
    .fromTo(q('.military'), { autoAlpha: 0, x: 260 }, { autoAlpha: 1, x: 0, duration: 2.2, ease: 'power2.out' }, 0.6)
  setDepth(q, tl, 18, 2, 0.4)
  arrive(q, tl, 'family', 1.6)
  return tl
}

/** 7. They leave for their missions. He stays, and listens. */
function lawyer(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'family')
  tl.to(q('.military'), { x: -900, autoAlpha: 0, duration: 2, ease: 'power2.in' }, 0)
    .to(q('.nagi-place'), nagiTo(69.3, 26, 0.85), 1.1)
    .to(q('.listening'), { autoAlpha: 1, duration: 1.2 }, 2.2)
  setDepth(q, tl, 24, 2, 1.1)
  arrive(q, tl, 'lawyer', 2)
  return tl
}

/** 8. His colour, painted over everything in four strokes. */
function purple(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'lawyer')
  tl.set(q('.colour'), { autoAlpha: 1 }, 0)
    .to(q('.gauge, .deep .japanese-name'), { autoAlpha: 0, duration: 0.5 }, 0)
    .to(q('.layer'), { strokeDashoffset: 0, duration: 1.3, stagger: 0.28, ease: 'power2.inOut' }, 0.2)
    .set(q('.listening, .nagi-place'), { autoAlpha: 0 })
  arrive(q, tl, 'purple', 1.7)
  tl.fromTo(q('.words > *'), { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, stagger: 0.7, ...SINK }, 2.4)
  return tl
}

/** 9. The sea pushes. He does not move. */
function pressure(q) {
  const tl = gsap
    .timeline()
    .set(q('.nagi'), { attr: { class: 'nagi still' } })
    .set(q('.nagi-place'), { ...nagiTo(50, 19.4, 0.7), duration: 0 })
    .to(q('.colour'), { autoAlpha: 0, duration: 0.9 })
    .to(q('.nagi-place, .gauge'), { autoAlpha: 1, duration: 0.9 }, '<0.3')
    .set(q('.pressure'), { autoAlpha: 1 }, '<')
    .fromTo(q('.push'), { x: 900, opacity: 0 }, { x: 0, opacity: 1, duration: 2.4, ease: 'power3.out', stagger: { amount: 0.8, from: 'random' } }, '<')
  setDepth(q, tl, 45, 2.6, '<')
  arrive(q, tl, 'strong', '<1.4')
  return tl
}

/** 10. The lights go out, one porthole at a time. */
function afraid(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'strong')
  tl.to(q('.pressure'), { autoAlpha: 0, duration: 0.8 }, 0)
    .to(q('.night'), { autoAlpha: 1, duration: 1.6 }, 0)
    .to(q('.nagi-place'), nagiTo(17.3, 32, 0.5), 0.2)
    .to(q('.ink'), { opacity: 0.16, duration: 1.4 }, 0.4)
    .to(q('.port-2'), { opacity: 0.1, duration: 0.4 }, 1.4)
    .to(q('.port-1'), { opacity: 0.1, duration: 0.4 }, 1.9)
    .set(q('.nagi'), { attr: { class: 'nagi' } })
  setDepth(q, tl, 60, 2.4, 0)
  arrive(q, tl, 'afraid', 2.3)
  return tl
}

/** 11. Headlights on. From here the presenter can aim them with the mouse. */
function headlights(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'afraid')
  tl.set(q('.headlights'), { attr: { 'data-lit': 'sweep' } }, 0)
    .to(q('.headlights'), { autoAlpha: 1, duration: 0.7 }, 0.5)
    .to(q('.ink, .port-1, .port-2'), { opacity: 1, duration: 0.7 }, 0.5)
  arrive(q, tl, 'lights', 1.2)
  return tl
}

/** 12. Inside, looking out. */
function place(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'lights')
  tl.to(q('.headlights, .nagi-place'), { autoAlpha: 0, duration: 0.8 }, 0)
    .set(q('.headlights'), { attr: { 'data-lit': '' } })
    .to(q('.night'), { autoAlpha: 0, duration: 1.2 }, 0.6)
    .to(q('.porthole'), { autoAlpha: 1, duration: 1.4 }, 0.8)
  arrive(q, tl, 'place', 1.6)
  return tl
}

/** 13. What he offers instead. */
function offer(q) {
  const tl = gsap.timeline()
  leave(q, tl, 'place')
  arrive(q, tl, 'offer', 0.6)
  return tl
}

const CALMING = 3.4

/** Where a running animation comes to rest: rocking and hopping end halfway, so every boat lies level. */
const settle = (a) => {
  const { duration, delay } = a.effect.getComputedTiming()
  const from = a.currentTime ?? 0
  // Easing out over this distance starts at normal speed, so nothing jerks when the wind drops.
  const glide = from + CALMING * 500
  a.pause()
  return { a, from, to: duration > 3000 ? glide : delay + (Math.round((glide - delay) / duration - 0.5) + 0.5) * duration }
}

/** 14. What his name means. The harbour comes back as loud as it was, and then the wind dies. */
function name(q) {
  const box = q('.ring')[0].getBoundingClientRect()
  const at = `at ${box.left + box.width / 2}px ${box.top + box.height / 2}px`
  const full = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight))
  const wind = { spent: 0 }
  let moving
  const tl = gsap.timeline()
  leave(q, tl, 'offer')
  tl.set(q('.harbour'), { className: 'harbour', display: 'block' }, 0)
    .set(q('.lane'), { attr: { class: (i, el) => el.getAttribute('class').replace(' go', '') } }, 0)
    .set(q('.boats'), { filter: 'url(#his-colour)' }, 0)
    .fromTo(q('.harbour'), { clipPath: `circle(0px ${at})` }, { clipPath: `circle(${full}px ${at})`, duration: 1.3, ease: 'expo.inOut' }, 0.3)
    .set(q('.harbour'), { clipPath: 'none' })
    .set(q('.porthole, .gauge'), { autoAlpha: 0 })
    // Two speedboats race in with the engine already off, and drift to a stop.
    .fromTo(COASTING.map(([n]) => q(`.lane-${n}`)[0]), { '--x': -900 }, { '--x': (i) => COASTING[i][1], duration: 4.4, stagger: 0.35, ease: 'power3.out' }, 1.1)
    .to(
      wind,
      {
        spent: 1,
        duration: CALMING,
        ease: 'power1.out',
        onUpdate: () => {
          moving ??= q('.harbour')[0].getAnimations({ subtree: true }).map(settle)
          for (const { a, from, to } of moving) a.currentTime = from + (to - from) * wind.spent
        },
      },
      2.6,
    )
    .to(q('.beams, .sparkle, .wake'), { opacity: 0, duration: 2.6, ease: 'sine.inOut' }, 2.8)
    .to(q('.his-colour'), { attr: { values: HIS_COLOUR }, duration: 3.2, ease: 'sine.inOut' }, 2.8)
    .to(q('.stroke-ring'), { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' }, 5.8)
    .to(q('.sign'), { autoAlpha: 1, duration: 1.2 }, 6.4)
  arrive(q, tl, 'name', 7)
  return tl
}

const DOOR = 1146

/** 15. The loud boats drift off. Nagi comes up in their place, and people from the city step in. */
function boarding(q) {
  const tl = gsap
    .timeline()
    .to(q('.kanji'), { autoAlpha: 0, duration: 0.8 }, 0)
    .to(q('.enter-party'), { x: PARTY_AWAY, duration: 3.4, ease: 'power2.inOut' }, 0.1)
    .to(q('.enter-yacht'), { x: 1300, duration: 3.4, ease: 'power2.inOut' }, 0.1)
    .to(COASTING.map(([n]) => q(`.lane-${n}`)[0]), { '--x': 2700, duration: 3, ease: 'power2.inOut' }, 0)
    .set(q('.surfacing'), { autoAlpha: 1 }, 2.2)
    .fromTo(q('.boat'), { y: 380 }, { y: 0, duration: 3, ease: 'power2.out' }, 2.2)
    .fromTo(q('.jetty'), { x: 520 }, { x: 0, duration: 2.4, ease: 'power2.out' }, 2.4)
    .fromTo(q('.ripples > *'), { scaleX: 0, transformOrigin: '50% 50%' }, { scaleX: 1, duration: 2.2, stagger: 0.25, ease: 'power2.out' }, 2.2)
    .fromTo(q('.above .lit'), { opacity: 0 }, { opacity: 1, duration: 0.9 }, 4.8)
    .fromTo(q('.beams-on'), { opacity: 0 }, { opacity: 1, duration: 1.2 }, 5.2)
    .fromTo(q('.above .door-light'), { opacity: 0 }, { opacity: 1, duration: 0.9 }, 5.2)

  // One passenger for each porthole: it lights up as soon as they are inside.
  q('.passenger').forEach((el, i) => {
    const at = 4 + i * 1.4
    tl.fromTo(el, { x: 1980 }, { x: DOOR, duration: 5.4, ease: 'none' }, at)
      .to(el, { autoAlpha: 0, duration: 0.5 }, at + 5.2)
      .fromTo(q(`.above .guest-${i}`), { opacity: 0 }, { opacity: 1, duration: 0.9 }, at + 6)
  })
  return tl.to(q('.above .door-light'), { opacity: 0, duration: 0.8 }, '>-0.6')
}

/**
 * 16. He takes them down in one movement: he sinks a little, the view sinks with him, and the city
 * rises out of sight. The boat above and the boat under the surface share one position throughout.
 */
function dive(q) {
  const scale = Math.max(window.innerWidth / 1920, window.innerHeight / 1080)
  const screen = window.innerHeight / scale
  const at = { view: 0, boat: 0 }
  const place = () => {
    gsap.set(q('.harbour, .above'), { yPercent: -100 * at.view })
    gsap.set(q('.abyss'), { yPercent: 100 - 100 * at.view })
    gsap.set(q('.sinking'), { y: at.boat })
    gsap.set(q('.boat'), { y: at.boat + screen * at.view })
  }
  return gsap
    .timeline()
    // Nothing in the harbour moves any more, so the browser can lift it as one still picture.
    .set(q('.boats'), { display: 'none' }, 0)
    .set(q('.harbour'), { className: 'harbour frozen' }, 0)
    .set(q('.abyss'), { yPercent: 100, autoAlpha: 1 }, 0)
    .to(q('.gangway'), { x: 220, duration: 0.9, ease: 'power2.inOut' }, 0)
    .to(q('.reflection'), { opacity: 0, duration: 1 }, 0.6)
    .to(at, { boat: 90, duration: 4.4, ease: 'sine.inOut', onUpdate: place }, 0.7)
    .to(q('.under'), { opacity: 1, duration: 2.4, ease: 'sine.inOut' }, 0.9)
    .to(at, { view: 1, duration: 5.4, ease: 'sine.inOut', onUpdate: place }, 1.3)
    .fromTo(q('.last > *'), { autoAlpha: 0, y: -24 }, { autoAlpha: 1, y: 0, stagger: 0.8, ...SINK }, 6)
}

export const STEPS = [
  cover, partyBoat, luxuryYacht, speedboats, teleport,
  meetNagi, family, lawyer, purple,
  pressure, afraid, headlights,
  place, offer, name, boarding, dive,
]

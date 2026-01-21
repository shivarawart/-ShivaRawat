import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import {
  useGLTF,
  useTexture,
  useAnimations,
  OrbitControls
} from '@react-three/drei'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type MatcapKey =
  | 'default'
  | 'tomorrowland'
  | 'navy-pier'
  | 'msi-chicago'
  | 'phone'
  | 'kikk'
  | 'kennedy'
  | 'opera'

const MATCAP_INDEX: Record<MatcapKey, number> = {
  default: 1,       // mat-2.png
  tomorrowland: 18, // mat-19.png
  'navy-pier': 1,   // mat-2.png
  'msi-chicago': 8, // mat-9.png
  phone: 11,        // mat-12.png
  kikk: 9,          // mat-10.png
  kennedy: 1,       // mat-2.png
  opera: 12,        // mat-13.png
}

const Dog = () => {
  const { camera, gl } = useThree()
  const model = useGLTF('/models/dog.drc.glb')
  const { actions } = useAnimations(model.animations, model.scene)

  // Camera & renderer setup
  useEffect(() => {
    camera.position.set(0, 0, 0.55)
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
    gl.setClearColor(0x000000, 0) // transparent bg if needed
  }, [camera, gl])

  // Animation control
  useEffect(() => {
    const action = actions['Take 001']
    if (!action) return

    action.reset().play()

    return () => {
      action.stop()
    }
  }, [actions])

  // ── Textures ────────────────────────────────────────────────
  const normalMap = useTexture('/dog_normals.jpg', (tex) => {
    tex.flipY = false
    tex.colorSpace = THREE.SRGBColorSpace
  })

  const [branchMap, branchNormalMap] = useTexture(
    ['/branches_diffuse.jpeg', '/branches_normals.jpeg'],
    (textures) => textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace))
  )

  const matcaps = useTexture(
    Array.from({ length: 20 }, (_, i) => `/matcap/mat-${i + 1}.png`),
    (textures) => textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace))
  )

  // ── Materials ───────────────────────────────────────────────
  const branchMaterial = useMemo(
    () =>
      new THREE.MeshMatcapMaterial({
        map: branchMap,
        normalMap: branchNormalMap,
      }),
    [branchMap, branchNormalMap]
  )

  const dogMaterial = useMemo(
    () =>
      new THREE.MeshMatcapMaterial({
        normalMap,
        matcap: matcaps[MATCAP_INDEX.default],
      }),
    [normalMap, matcaps]
  )

  const uniforms = useRef({
    uMatcap1: { value: matcaps[MATCAP_INDEX.default] },
    uMatcap2: { value: matcaps[MATCAP_INDEX.default] },
    uProgress: { value: 1.0 },
  })

  // Custom shader modification
  useEffect(() => {
    const mat = dogMaterial

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uMatcap1 = uniforms.current.uMatcap1
      shader.uniforms.uMatcap2 = uniforms.current.uMatcap2
      shader.uniforms.uProgress = uniforms.current.uProgress

      shader.fragmentShader = shader.fragmentShader
        .replace(
          'void main() {',
          /* glsl */ `
          uniform sampler2D uMatcap1;
          uniform sampler2D uMatcap2;
          uniform float uProgress;

          void main() {
        `
        )
        .replace(
          'vec4 matcapColor = texture2D( matcap, uv );',
          /* glsl */ `
          vec4 matcapColor1 = texture2D(uMatcap1, uv);
          vec4 matcapColor2 = texture2D(uMatcap2, uv);

          float transition = 0.2;
          float factor = smoothstep(
            uProgress - transition,
            uProgress,
            (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5
          );

          vec4 matcapColor = mix(matcapColor2, matcapColor1, factor);
        `
        )
    }

    mat.needsUpdate = true
  }, [dogMaterial])

  // Apply materials to correct parts
  useEffect(() => {
    model.scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = child.name.includes('DOG')
          ? dogMaterial
          : branchMaterial
      }
    })
  }, [model.scene, dogMaterial, branchMaterial])

  // ── Scroll-based animation ──────────────────────────────────
  const modelRef = useRef<THREE.Group>(model.scene)

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#section-1',
        endTrigger: '#section-3',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.8,
        // markers: true,
      },
    })

    tl
      .to(modelRef.current.position, { z: '-=0.75', y: '+=0.1' })
      .to(modelRef.current.rotation, { x: `+=${Math.PI / 15}` })
      .to(modelRef.current.rotation, { y: `-=${Math.PI}` }, 'phase2')
      .to(modelRef.current.position, { x: '-=0.5', z: '+=0.6', y: '-=0.05' }, 'phase2')
  }, [])

  // ── Matcap change on hover ──────────────────────────────────
  useEffect(() => {
    const changeMatcap = (key: MatcapKey) => {
      const target = matcaps[MATCAP_INDEX[key]]
      uniforms.current.uMatcap1.value = target

      gsap.to(uniforms.current.uProgress, {
        value: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: () => {
          uniforms.current.uMatcap2.value = target
          uniforms.current.uProgress.value = 1
        },
      })
    }

    const reset = () => changeMatcap('default')

    const titles = [
      ['tomorrowland', 'tomorrowland'],
      ['navy-pier', 'navy-pier'],
      ['msi-chicago', 'msi-chicago'],
      ['phone', 'phone'],
      ['kikk', 'kikk'],
      ['kennedy', 'kennedy'],
      ['opera', 'opera'],
    ] as const

    titles.forEach(([selector, key]) => {
      const el = document.querySelector(`.title[img-title="${selector}"]`)
      if (el) el.addEventListener('mouseenter', () => changeMatcap(key))
    })

    const container = document.querySelector('.titles')
    if (container) container.addEventListener('mouseleave', reset)

    return () => {
      titles.forEach(([selector]) => {
        const el = document.querySelector(`.title[img-title="${selector}"]`)
        if (el) el.removeEventListener('mouseenter', () => changeMatcap(selector as any))
      })
      if (container) container.removeEventListener('mouseleave', reset)
    }
  }, [matcaps])

  return (
    <>
      <primitive
        ref={modelRef}
        object={model.scene}
        position={[0.25, -0.55, 0]}
        rotation={[0, Math.PI / 3.9, 0]}
      />

      <directionalLight position={[0, 5, 5]} intensity={10} color="#ffffff" />
      {/* Optional: better lighting */}
      {/* <ambientLight intensity={0.4} /> */}
    </>
  )
}

export default Dog
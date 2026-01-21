import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useThree } from '@react-three/fiber'
import { useGLTF, useTexture, useAnimations } from '@react-three/drei'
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
  default: 1,
  tomorrowland: 18,
  'navy-pier': 1,
  'msi-chicago': 8,
  phone: 11,
  kikk: 9,
  kennedy: 1,
  opera: 12,
}

const Dog = () => {
  const { camera, gl } = useThree()
  const model = useGLTF('/models/dog.drc.glb')
  const { actions } = useAnimations(model.animations, model.scene)

  // ── Camera & Renderer ───────────────────────────────────────
  useEffect(() => {
    camera.position.set(0, 0, 0.55)
    gl.toneMapping = THREE.ReinhardToneMapping
    gl.outputColorSpace = THREE.SRGBColorSpace
    gl.setClearColor(0x000000, 0)
  }, [camera, gl])

  // ── Animation ───────────────────────────────────────────────
 useEffect(() => {
  if (!actions) return

  const actionList = Object.values(actions)
  const firstAction = actionList[0]
  if (!firstAction) return

  firstAction.reset()
  firstAction.play()

  return () => {
    firstAction.stop()
  }
}, [actions])


  // ── Textures ────────────────────────────────────────────────
  const normalMap = useTexture('/dog_normals.jpg', (t) => {
    t.flipY = false
    t.colorSpace = THREE.SRGBColorSpace
  })

  const [branchMap, branchNormalMap] = useTexture(
    ['/branches_diffuse.jpeg', '/branches_normals.jpeg'],
    (textures) =>
      textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace))
  )

  const matcaps = useTexture(
    Array.from({ length: 20 }, (_, i) => `/matcap/mat-${i + 1}.png`),
    (textures) =>
      textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace))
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
    uProgress: { value: 1 },
  })

  // ── Shader Extension ────────────────────────────────────────
  useEffect(() => {
    dogMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uMatcap1 = uniforms.current.uMatcap1
      shader.uniforms.uMatcap2 = uniforms.current.uMatcap2
      shader.uniforms.uProgress = uniforms.current.uProgress

      shader.fragmentShader = shader.fragmentShader
        .replace(
          'void main() {',
          `
          uniform sampler2D uMatcap1;
          uniform sampler2D uMatcap2;
          uniform float uProgress;
          void main() {
        `
        )
        .replace(
          'vec4 matcapColor = texture2D( matcap, uv );',
          `
          vec4 matcapColor1 = texture2D(uMatcap1, uv);
          vec4 matcapColor2 = texture2D(uMatcap2, uv);

          float t = smoothstep(
            uProgress - 0.2,
            uProgress,
            (vViewPosition.x + vViewPosition.y) * 0.5 + 0.5
          );

          vec4 matcapColor = mix(matcapColor2, matcapColor1, t);
        `
        )
    }

    dogMaterial.needsUpdate = true
  }, [dogMaterial])

  // ── Apply Materials ─────────────────────────────────────────
  useEffect(() => {
    model.scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = child.name.includes('DOG')
          ? dogMaterial
          : branchMaterial
      }
    })
  }, [model.scene, dogMaterial, branchMaterial])

  // ── Scroll Animation ────────────────────────────────────────
  const modelRef = useRef<THREE.Group>(model.scene)

  useGSAP(() => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: '#section-1',
          start: 'top top',
          endTrigger: '#section-3',
          end: 'bottom bottom',
          scrub: 0.8,
        },
      })
      .to(modelRef.current.position, { z: '-=0.75', y: '+=0.1' })
      .to(modelRef.current.rotation, { x: `+=${Math.PI / 15}` })
      .to(modelRef.current.rotation, { y: `-=${Math.PI}` }, 'phase2')
      .to(
        modelRef.current.position,
        { x: '-=0.5', z: '+=0.6', y: '-=0.05' },
        'phase2'
      )
  }, [])

  return (
    <>
      <primitive
        ref={modelRef}
        object={model.scene}
        position={[0.25, -0.55, 0]}
        rotation={[0, Math.PI / 3.9, 0]}
      />
      <directionalLight position={[0, 5, 5]} intensity={10} />
    </>
  )
}

export default Dog

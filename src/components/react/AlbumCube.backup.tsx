import { useRef, useEffect, Suspense, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture, Environment } from '@react-three/drei';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

interface Album {
  id: number;
  title: string;
  subtitle: string;
  image: string;
}

interface AlbumCubeConfig {
  albums: Album[];
  cubeTextures: string[];
  scrollHint: string;
}

interface CubeProps {
  rotationProgress: React.MutableRefObject<number>;
}

const Octahedron = ({ rotationProgress }: CubeProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const cubeSize = Math.min(viewport.width * 0.28, 2.2);

  useFrame(() => {
    if (meshRef.current) {
      const targetRotationY = rotationProgress.current * (Math.PI * 2 / 8);
      const targetRotationX = Math.sin(rotationProgress.current * Math.PI) * 0.1;

      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotationY,
        0.08
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotationX,
        0.08
      );
    }
  });

  return (
    <mesh ref={meshRef} castShadow rotation={[0, 0, Math.PI / 8]}>
      <cylinderGeometry args={[cubeSize, cubeSize, cubeSize, 8]} />
      <meshStandardMaterial attach="material-0" color="#4F46E5" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-1" color="#06B6D4" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-2" color="#8B5CF6" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-3" color="#F59E0B" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-4" color="#10B981" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-5" color="#EF4444" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-6" color="#EC4899" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-7" color="#3B82F6" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-8" color="#1F2937" roughness={0.15} metalness={0.2} />
      <meshStandardMaterial attach="material-9" color="#1F2937" roughness={0.15} metalness={0.2} />
    </mesh>
  );
};

const albumCubeConfig: AlbumCubeConfig = {
  albums: [
    { id: 1, title: "WORDPRESS", subtitle: "CMS POPULAR", image: "/cube-1.jpg" },
    { id: 2, title: "ASTRO + SVELTE", subtitle: "FULL STACK", image: "/cube-2.jpg" },
    { id: 3, title: "PHP - LARAVEL", subtitle: "ROBUSTO", image: "/cube-3.jpg" },
    { id: 4, title: "PYTHON", subtitle: "DATA & IA", image: "/cube-4.jpg" },
    { id: 5, title: "JAVASCRIPT", subtitle: "VANILLA JS", image: "/cube-5.jpg" },
    { id: 6, title: "NODE - DENO", subtitle: "BACKEND", image: "/cube-6.jpg" },
    { id: 7, title: "DOCKER - SERVERLESS", subtitle: "CONTAINER", image: "/cube-1.jpg" },
    { id: 8, title: "ANALYTICS + REDES", subtitle: "MARKETING", image: "/cube-2.jpg" },
  ],
  cubeTextures: [
    "/cube-1.jpg", "/cube-2.jpg", "/cube-3.jpg", "/cube-4.jpg",
    "/cube-5.jpg", "/cube-6.jpg", "/cube-1.jpg", "/cube-2.jpg",
  ],
  scrollHint: "Gira el octágono para explorar algunas de nuestras tecnologías",
};

export default function AlbumCube() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const albumTitleRef = useRef<HTMLHeadingElement>(null);
  const albumSubtitleRef = useRef<HTMLParagraphElement>(null);
  const albumIndicatorRef = useRef<HTMLDivElement>(null);
  
  const rotationProgress = useRef(0);
  const currentAlbumIndex = useRef(0);
  const blurAmount = useRef(0);
  const letterSpacing = useRef(0);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const currentAlbum = useMemo(() => albumCubeConfig.albums[currentAlbumIndex.current], []);

  useEffect(() => {
    if (!sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      scrollTriggerRef.current = ScrollTrigger.create({
        trigger: sectionRef.current!,
        start: 'top top',
        end: () => `+=${window.innerHeight * 8}`,
        scrub: 1,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const totalAlbums = 8;
          rotationProgress.current = self.progress * totalAlbums;
          
          const newAlbumIndex = Math.min(
            Math.floor(self.progress * totalAlbums),
            totalAlbums - 1
          );
          
          if (newAlbumIndex !== currentAlbumIndex.current) {
            currentAlbumIndex.current = newAlbumIndex;
            
            if (albumTitleRef.current) {
              albumTitleRef.current.textContent = albumCubeConfig.albums[newAlbumIndex].title;
            }
            if (albumSubtitleRef.current) {
              albumSubtitleRef.current.textContent = albumCubeConfig.albums[newAlbumIndex].subtitle;
            }
            
            const indicators = albumIndicatorRef.current?.querySelectorAll('.album-indicator');
            indicators?.forEach((ind, i) => {
              ind.classList.toggle('bg-neon-cyan', i === newAlbumIndex);
              ind.classList.toggle('w-2', i === newAlbumIndex);
              ind.classList.toggle('h-8', i === newAlbumIndex);
              ind.classList.toggle('h-2', i !== newAlbumIndex);
              ind.classList.toggle('bg-white/20', i !== newAlbumIndex);
            });
          }

          const velocity = Math.abs(self.getVelocity());
          blurAmount.current = blurAmount.current + (Math.min(velocity / 500, 6) - blurAmount.current) * 0.2;
          letterSpacing.current = letterSpacing.current + (Math.min(velocity / 80, 20) - letterSpacing.current) * 0.2;

          if (titleRef.current) {
            titleRef.current.style.filter = `blur(${blurAmount.current}px)`;
            titleRef.current.style.letterSpacing = `${letterSpacing.current}px`;
          }
        },
        onRefresh: () => {
          if (scrollTriggerRef.current) {
            scrollTriggerRef.current.refresh();
          }
        }
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="albums"
      ref={sectionRef}
      className="relative w-full h-screen bg-void-black overflow-hidden"
      data-scroll-section="albums"
    >
      <div
        ref={titleRef}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
        style={{
          filter: 'blur(0px)',
          letterSpacing: '0px',
        }}
      >
        <h2 className="font-display text-[18vw] text-white/5 uppercase whitespace-nowrap select-none">
          {currentAlbum.subtitle}
        </h2>
      </div>

      <div className="absolute inset-0 z-10">
        <Canvas
          camera={{ position: [0, 0, 5.5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <spotLight
              position={[10, 10, 10]}
              angle={0.15}
              penumbra={1}
              intensity={1.2}
              castShadow
            />
            <spotLight
              position={[-10, -10, -10]}
              angle={0.15}
              penumbra={1}
              intensity={0.6}
              color="#9DC4FF"
            />
            <pointLight position={[0, 0, 4]} intensity={0.6} color="#00D4FF" />
            <Octahedron rotationProgress={rotationProgress} />
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute bottom-12 left-12 z-20">
        <p className="font-mono-custom text-xs text-neon-soft/60 uppercase tracking-wider mb-2">
          Album {String(currentAlbum.id).padStart(2, '0')} / {String(albumCubeConfig.albums.length).padStart(2, '0')}
        </p>
        <h3 ref={albumTitleRef} className="font-display text-4xl md:text-6xl text-white mb-2 transition-all duration-300">
          {currentAlbum.title}
        </h3>
        <p ref={albumSubtitleRef} className="font-mono-custom text-sm text-white/50">
          {currentAlbum.subtitle}
        </p>
      </div>

      <div ref={albumIndicatorRef} className="absolute right-12 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col gap-3">
          {albumCubeConfig.albums.map((album, index) => (
            <div
              key={album.id}
              className={`album-indicator rounded-full transition-all duration-300 ${
                index === 0
                  ? 'bg-neon-cyan w-2 h-8'
                  : 'bg-white/20 w-2 h-2'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-12 right-12 z-20">
        <p className="font-mono-custom text-xs text-white/40 uppercase tracking-wider">
          {albumCubeConfig.scrollHint}
        </p>
      </div>

      <div className="absolute top-12 left-12 w-20 h-px bg-gradient-to-r from-neon-cyan/50 to-transparent" />
      <div className="absolute top-12 left-12 w-px h-20 bg-gradient-to-b from-neon-cyan/50 to-transparent" />
    </section>
  );
}

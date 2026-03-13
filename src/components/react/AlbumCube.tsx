import { useRef, useEffect, Suspense, useMemo, useState } from 'react';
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
  isMobile: boolean;
}

const Octahedron = ({ rotationProgress, isMobile }: CubeProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const { viewport, size } = useThree();

  const textures = useTexture([
    '/cube-1.jpg', '/cube-2.jpg', '/cube-3.jpg', '/cube-4.jpg',
    '/cube-5.jpg', '/cube-6.jpg', '/cube-7.jpg', '/cube-8.jpg',
  ]);
  
  const topTexture = useTexture('/cube-9.jpg');
  const bottomTexture = useTexture('/cube-10.jpg');

  const cubeSize = isMobile 
    ? Math.min(size.width * 0.35, 1.6) 
    : Math.min(viewport.width * 0.28, 2.2);
  const initialAngleOffset = Math.PI / 8;

  useFrame(() => {
    if (groupRef.current) {
      const targetRotationY = rotationProgress.current * (Math.PI * 2 / 8) + initialAngleOffset;
      const targetRotationX = Math.sin(rotationProgress.current * Math.PI) * 0.06;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotationY,
        0.08
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotationX,
        0.08
      );
    }
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const angle = (i * Math.PI * 2) / 8 - Math.PI / 8;
        const radius = cubeSize * 0.78;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const rotY = -angle + Math.PI / 2;
        
        return (
          <mesh 
            key={i} 
            position={[x, 0, z]} 
            rotation={[0, rotY, 0]}
          >
            <planeGeometry args={[cubeSize * 0.65, cubeSize * 1.0]} />
            <meshStandardMaterial 
              map={textures[i]} 
              roughness={0.15} 
              metalness={0.2}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
      
      <mesh position={[0, cubeSize * 0.52, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[cubeSize * 0.45, 8]} />
        <meshStandardMaterial map={topTexture} roughness={0.15} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
      
      <mesh position={[0, -cubeSize * 0.52, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[cubeSize * 0.45, 8]} />
        <meshStandardMaterial map={bottomTexture} roughness={0.15} metalness={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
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
    { id: 7, title: "DOCKER - SERVERLESS", subtitle: "CONTAINER", image: "/cube-7.jpg" },
    { id: 8, title: "ANALYTICS + REDES", subtitle: "MARKETING", image: "/cube-8.jpg" },
  ],
  cubeTextures: [
    "/cube-1.jpg", "/cube-2.jpg", "/cube-3.jpg", "/cube-4.jpg",
    "/cube-5.jpg", "/cube-6.jpg", "/cube-7.jpg", "/cube-8.jpg",
  ],
  scrollHint: "Gira el octágono para explorar nuestras tecnologías",
};

export default function AlbumCube() {
  const [isMobile, setIsMobile] = useState(false);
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

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
          const progress = Math.min(self.progress * totalAlbums, totalAlbums - 1);
          rotationProgress.current = progress;
          
          const newAlbumIndex = Math.min(
            Math.floor(progress),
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
      className="relative w-full h-screen md:h-screen bg-void-black overflow-hidden"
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
        <h2 className="font-display text-[18vw] md:text-[18vw] text-white/5 uppercase whitespace-nowrap select-none">
          ID.A libre
        </h2>
      </div>

      <div className="absolute inset-0 z-10">
        <Canvas
          camera={{ position: [0, 0, isMobile ? 4 : 5.5], fov: isMobile ? 50 : 45 }}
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
            <Octahedron rotationProgress={rotationProgress} isMobile={isMobile} />
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute bottom-8 md:bottom-12 left-4 md:left-12 z-20">
        <p className="font-mono-custom text-xs text-neon-soft/60 uppercase tracking-wider mb-2">
          Album {String(currentAlbum.id).padStart(2, '0')} / {String(albumCubeConfig.albums.length).padStart(2, '0')}
        </p>
        <h3 ref={albumTitleRef} className="font-display text-3xl md:text-6xl text-white mb-2 transition-all duration-300">
          {currentAlbum.title}
        </h3>
        <p ref={albumSubtitleRef} className="font-mono-custom text-xs md:text-sm text-white/50">
          {currentAlbum.subtitle}
        </p>
      </div>

      <div ref={albumIndicatorRef} className="absolute right-4 md:right-12 top-1/2 -translate-y-1/2 z-20">
        <div className="flex flex-col gap-2 md:gap-3">
          {albumCubeConfig.albums.map((album, index) => (
            <div
              key={album.id}
              className={`album-indicator rounded-full transition-all duration-300 ${
                index === 0
                  ? 'bg-neon-cyan w-1.5 md:w-2 h-6 md:h-8'
                  : 'bg-white/20 w-1.5 md:w-2 h-1.5 md:h-2'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 md:bottom-12 right-4 md:right-12 z-20 hidden md:block">
        <p className="font-mono-custom text-xs text-white/40 uppercase tracking-wider">
          {albumCubeConfig.scrollHint}
        </p>
      </div>

      <div className="absolute top-8 md:top-12 left-4 md:left-12 w-12 md:w-20 h-px bg-gradient-to-r from-neon-cyan/50 to-transparent" />
      <div className="absolute top-8 md:top-12 left-4 md:left-12 w-px h-12 md:h-20 bg-gradient-to-b from-neon-cyan/50 to-transparent" />
    </section>
  );
}

'use client'

import Image from "next/image";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);

    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return reduced;
}

function ProjectNodes({ projects, reducedMotion }) {
  const groupRef = useRef(null);
  const count = projects.length;

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion) {
      return;
    }

    groupRef.current.rotation.y += delta * 0.08;
    groupRef.current.rotation.x = Math.sin(Date.now() * 0.0002) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, index) => {
        const angle = (index / count) * Math.PI * 2;
        const radius = 2.9;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const y = Math.sin(index * 1.7) * 0.9;
        const hasLink = project.links.length > 0;

        return (
          <Float
            key={project.title}
            floatIntensity={reducedMotion ? 0 : 1.2}
            rotationIntensity={reducedMotion ? 0 : 0.55}
            speed={1.4 + index * 0.12}
          >
            <mesh position={[x, y, z]}>
              <sphereGeometry args={[hasLink ? 0.19 : 0.145, 32, 32]} />
              <meshStandardMaterial
                color={hasLink ? "#8efcff" : "#d7b3ff"}
                emissive={hasLink ? "#0ea5e9" : "#7c3aed"}
                emissiveIntensity={0.85}
                roughness={0.25}
                metalness={0.7}
              />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

function OrbitRings({ reducedMotion }) {
  const ringRef = useRef(null);

  useFrame((_, delta) => {
    if (!ringRef.current || reducedMotion) {
      return;
    }

    ringRef.current.rotation.z += delta * 0.05;
    ringRef.current.rotation.x += delta * 0.025;
  });

  return (
    <group ref={ringRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.15, 0.006, 8, 180]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.75} />
      </mesh>
      <mesh rotation={[1.15, 0.2, 0.6]}>
        <torusGeometry args={[2.15, 0.004, 8, 160]} />
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.65} />
      </mesh>
      <mesh rotation={[0.8, 1.2, 0.1]}>
        <torusGeometry args={[3.85, 0.004, 8, 180]} />
        <meshBasicMaterial color="#f0abfc" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function SignalLines({ projects, reducedMotion }) {
  const lineRef = useRef(null);
  const geometry = useMemo(() => {
    const points = [];
    projects.forEach((_, index) => {
      const angle = (index / projects.length) * Math.PI * 2;
      points.push(new THREE.Vector3(0, 0, 0));
      points.push(new THREE.Vector3(Math.cos(angle) * 2.9, Math.sin(index * 1.7) * 0.9, Math.sin(angle) * 2.9));
    });

    return new THREE.BufferGeometry().setFromPoints(points);
  }, [projects]);

  useFrame((_, delta) => {
    if (!lineRef.current || reducedMotion) {
      return;
    }

    lineRef.current.rotation.y -= delta * 0.035;
  });

  return (
    <lineSegments ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#67e8f9" transparent opacity={0.28} />
    </lineSegments>
  );
}

function LabScene({ projects, reducedMotion }) {
  return (
    <Canvas camera={{ position: [0, 1.1, 6.2], fov: 48 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
      <color attach="background" args={["#02040c"]} />
      <ambientLight intensity={0.55} />
      <pointLight position={[4, 4, 4]} intensity={18} color="#67e8f9" />
      <pointLight position={[-5, -2, -4]} intensity={9} color="#c084fc" />
      <Stars radius={45} depth={28} count={reducedMotion ? 280 : 900} factor={4} fade speed={reducedMotion ? 0 : 0.6} />
      <OrbitRings reducedMotion={reducedMotion} />
      <SignalLines projects={projects} reducedMotion={reducedMotion} />
      <ProjectNodes projects={projects} reducedMotion={reducedMotion} />
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#0f172a"
          emissive="#22d3ee"
          emissiveIntensity={0.55}
          roughness={0.2}
          metalness={0.8}
          wireframe
        />
      </mesh>
    </Canvas>
  );
}

function RawLinks({ links }) {
  if (links.length === 0) {
    return null;
  }

  return (
    <ul className="lab-link-list">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href}>{link.href}</a>
        </li>
      ))}
    </ul>
  );
}

export default function LabPortfolio({
  assets,
  engineeringFocus,
  onBack,
  paperData,
  primaryLinks,
  skillGroups,
  workData,
}) {
  const reducedMotion = useReducedMotion();

  return (
    <main className="lab-page">
      <div className="lab-canvas" aria-hidden="true">
        <LabScene projects={workData} reducedMotion={reducedMotion} />
      </div>

      <div className="lab-noise" aria-hidden="true" />

      <section className="lab-shell">
        <header className="lab-hero">
          <div className="lab-hero-grid">
            <div>
              <h1>Xiaopei Tan</h1>
              <p>
                CS at the University of Tennessee, Knoxville. B.S. December 2026.
                I build full-stack web platforms, backend plumbing, and C/C++
                systems projects when I want to understand what is really going on.
              </p>
            </div>
            <Image src={assets.profile_img} alt="Xiaopei Tan" className="lab-avatar" priority />
          </div>
          <button type="button" className="lab-back" onClick={onBack}>
            back to plain html
          </button>
        </header>

        <section className="lab-panel lab-links">
          <h2>signal</h2>
          <ul>
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <span>{link.label}</span>
                <a href={link.href}>{link.text}</a>
              </li>
            ))}
          </ul>
        </section>

        <section className="lab-grid">
          <div className="lab-panel lab-projects">
            <h2>projects</h2>
            <div className="lab-project-list">
              {workData.map((project, index) => (
                <article key={project.title} className="lab-card">
                  <div className="lab-card-index">{String(index + 1).padStart(2, "0")}</div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <RawLinks links={project.links} />
                  <div className="lab-tech">{project.tech.join(" / ")}</div>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          <aside className="lab-side">
            <section className="lab-panel">
              <h2>paper</h2>
              {paperData.map((paper) => (
                <article key={paper.title}>
                  <h3>{paper.title}</h3>
                  <p>{paper.description}</p>
                  <RawLinks links={paper.links} />
                </article>
              ))}
            </section>

            <section className="lab-panel">
              <h2>interests</h2>
              <ul className="lab-tight-list">
                {engineeringFocus.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="lab-panel">
              <h2>skills</h2>
              {skillGroups.map((group) => (
                <div key={group.title} className="lab-skill-row">
                  <strong>{group.title}</strong>
                  <span>{group.items.join(", ")}</span>
                </div>
              ))}
            </section>
          </aside>
        </section>
      </section>
    </main>
  );
}

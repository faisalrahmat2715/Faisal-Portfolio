
import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

export default function ParticleBackground() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setReady(true));
  }, []);

  const options = useMemo(() => ({
    background: {
      color: { value: "transparent" },
    },
    fullScreen: { enable: false },
    fpsLimit: 60,
    particles: {
      number: {
        value: 65,
        density: { enable: true },
      },
      color: { value: "#60a5fa" },
      links: {
        enable: true,
        color: "#60a5fa",
        distance: 140,
        opacity: 0.2,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        random: true,
        outModes: { default: "out" },
      },
      opacity: {
        value: { min: 0.15, max: 0.6 },
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  }), []);

  if (!ready) return null;

  return (
    <Particles
      id="portfolio-particles"
      options={options}
      className="particle-background"
    />
  );
}

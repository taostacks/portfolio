
import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const particlesInit = async (engine) => {
  await loadSlim(engine);
};

function ParticleCanvas() {
  const options = useMemo(() => ({
    fullScreen: {
      enable: false,
    },

    fpsLimit: 60,
    detectRetina: true,

    particles: {
      number: {
        value: 65,
        density: {
          enable: true,
          width: 900,
          height: 900,
        },
      },

      color: {
        value: ["#00D4FF", "#3B82F6", "#FFFFFF"],
      },

      links: {
        enable: true,
        distance: 150,
        color: "#00D4FF",
        opacity: 0.25,
        width: 1,
      },

      move: {
        enable: true,
        speed: 1.2,
        direction: "none",
        random: false,
        straight: false,
        outModes: {
          default: "out",
        },
      },

      opacity: {
        value: {
          min: 0.2,
          max: 0.7,
        },
      },

      size: {
        value: {
          min: 1,
          max: 3,
        },
      },
    },

    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab",
        },

        onClick: {
          enable: true,
          mode: "push",
        },
      },

      modes: {
        grab: {
          distance: 180,
          links: {
            opacity: 0.7,
          },
        },

        push: {
          quantity: 4,
        },
      },
    },

  }), []);

  return (
    <Particles
      id="portfolio-particles"
      options={options}
    />
  );
}

export default function ParticlesBackground() {
  return (
    <ParticlesProvider init={particlesInit}>
      <ParticleCanvas />
    </ParticlesProvider>
  );
}

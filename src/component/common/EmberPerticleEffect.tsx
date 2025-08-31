// src/ParticleCanvas.tsx
import React, { useEffect, useRef } from "react";
import Canvasimo from "canvasimo";

const EmberPericlesEffect: React.FC<{
  className: string;
}> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const LOOP = true;
    const PARTICLE_COUNT_LIFE = 100;
    const PARTICLE_SPEED = 1;

    const element = canvasRef.current;
    if (!element) return;

    const canvas = new Canvasimo(element)
      .setDensity(window.devicePixelRatio >= 2 ? 2 : 1)
      .setStrokeWidth(2);

    class Particle {
      life: number;
      x: number;
      y: number;
      xVel: number;
      yVel: number;

      constructor(x: number, y: number) {
        this.life = PARTICLE_COUNT_LIFE;
        this.x = x;
        this.y = y;
        this.xVel = (Math.random() - 0.5) * PARTICLE_SPEED;
        this.yVel = (Math.random() - 0.5) * PARTICLE_SPEED;
      }

      reset(x: number, y: number) {
        this.life = PARTICLE_COUNT_LIFE;
        this.x = x;
        this.y = y;
        this.xVel = (Math.random() - 0.5) * PARTICLE_SPEED;
        this.yVel = (Math.random() - 0.5) * PARTICLE_SPEED;
      }

      move() {
        this.xVel += (Math.random() - 0.5) * PARTICLE_SPEED;
        this.yVel += (Math.random() - 0.5 - 0.05) * PARTICLE_SPEED;

        this.x += this.xVel;
        this.y += this.yVel;

        this.life -= 1;
      }

      draw(canvas: Canvasimo) {
        const color = canvas.createRGBA(
          255,
          (200 / PARTICLE_COUNT_LIFE) * this.life,
          0,
          1 - Math.cos((this.life / PARTICLE_COUNT_LIFE) * Math.PI) * 0.5
        );

        canvas
          .beginPath()
          .strokeLine(
            this.x - this.xVel,
            this.y - this.yVel,
            this.x,
            this.y,
            color
          );
      }
    }

    const particles: Particle[] = [];

    const draw = () => {
      const { width, height } = canvas.getSize();

      if (particles.length < PARTICLE_COUNT_LIFE) {
        particles.push(new Particle(width / 2, height / 2));
      }

      canvas
        .clearCanvas()
        .fillCanvas("transparent")
        .forEach(particles, (particle) => {
          particle.move();
          particle.draw(canvas);

          if (!particle.life) {
            particle.reset(width / 2, height / 2);
          }
        });

      if (LOOP) {
        window.requestAnimationFrame(draw);
      }
    };

    const resize = () => {
      canvas.setSize(window.innerWidth, window.innerHeight);

      if (!LOOP) {
        window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("resize", resize);

    resize();
    window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} style={canvasStyle} className={className} />;
};

const canvasStyle: React.CSSProperties = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
};

export default EmberPericlesEffect;

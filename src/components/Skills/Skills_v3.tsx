import { onMount } from "solid-js";
import "./Skills.css";

type Skill = {
  name: string;
  ring: number;
  angle: number;
};

const Skills = () => {
  let canvasRef!: HTMLCanvasElement;
  let sectionRef!: HTMLElement;

  const skills: Skill[] = [
    { name: "Tech Skills", ring: 0, angle: 0 },

    { name: "JavaScript", ring: 2, angle: 330 },
    { name: "React.js", ring: 2, angle: 270 },
    { name: "TypeScript", ring: 2, angle: 155 },

    { name: "Node.js", ring: 3, angle: 10 },
    { name: "Express.js", ring: 3, angle: 90 },
    { name: "SQL", ring: 3, angle: 180 },

    { name: "Next.js", ring: 4, angle: 140 },
    { name: "Tailwind CSS", ring: 4, angle: 30 },
    { name: "Bootstrap", ring: 4, angle: 240 },
    { name: "CSS", ring: 4, angle: 300 },

    { name: "MongoDB", ring: 5, angle: 220 },
    { name: "C/C++", ring: 5, angle: 320 },
    { name: "Automation Testing", ring: 5, angle: 70 },
    { name: "Manual Testing", ring: 5, angle: 280 },
    { name: "HTML", ring: 5, angle: 110 },
  ];

  onMount(() => {
    const canvas = canvasRef;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const rings = 5;
    const maxRadius = 620;
    const ringGap = maxRadius / rings;
    const yScale = 0.45;

    let startTime: number | null = null;
    const duration = 3000; // ms
    let animated = false;

    /* 🔴 Intersection Observer (scroll trigger) */
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(sectionRef);

    /* 🔴 Easing function */
    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    /* 🔴 Animation loop */
    function animate(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Draw rings (static) */
      ctx.strokeStyle = "#c0c0c0ff";
      ctx.lineWidth = 1;

      for (let i = 1; i <= rings; i++) {
        const r = i * ringGap;
        ctx.beginPath();
        for (let a = 0; a <= 360; a++) {
          const rad = (a * Math.PI) / 180;
          const x = cx + r * Math.cos(rad);
          const y = cy + r * Math.sin(rad) * yScale;
          a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      /* Draw animated skills */
      skills.forEach((skill) => {
        const r = skill.ring * ringGap;
        const rad = (skill.angle * Math.PI) / 180;

        const targetX = cx + r * Math.cos(rad);
        const targetY = cy + r * Math.sin(rad) * yScale;

        const x = cx + eased * (targetX - cx);
        const y = cy + eased * (targetY - cy);
        //////////////////////////////////////////////////////////////////////////
        // ctx.font = "600 14px Inter, system-ui, sans-serif";
        // const padding = 14;
        // const textWidth = ctx.measureText(skill.name).width;
        // const w = textWidth + padding * 2;
        // const h = 36;

        const isMobile = window.innerWidth <= 768;
        const fontSize = isMobile ? 16 : 14; // Smaller font for mobile
        const fontWeight = isMobile ? "bold" : "600";
        // const letterSpacing = isMobile ? 2 : 0;
        ctx.font = `${fontWeight} ${fontSize}px Inter, system-ui, sans-serif`;
        // ctx.letterSpacing = `${letterSpacing}px`;

        // ctx.font = "600 14px Inter, system-ui, sans-serif";
        const padding = isMobile ? 20 : 14;
        // const padding = 14;

        // Measure actual text width
        const actualTextWidth = ctx.measureText(skill.name).width;

        // Define desired container width
        const maxWidth = isMobile ? 100 : actualTextWidth;
        const w = maxWidth + padding * 5;
        const h = isMobile ? 26 : 36;

        // Calculate scale factor
        // const scale = isMobile ? maxWidth / actualTextWidth : 1;

        // Save context, apply scale, draw text, restore
        // ctx.save();
        // ctx.translate(x + padding, y + h / 2);
        // ctx.scale(scale, 1); // Stretch horizontally only
        // ctx.fillText(skill.name, 0, 0);
        // ctx.restore();
        ////////////////////////////////////////////////////////////////
        if (!isMobile) {
          ctx.fillStyle = "#111827";
          ctx.beginPath();
          ctx.roundRect(x - w / 2, y - h / 2, w, h, 18);
          ctx.fill();
        }

        ctx.fillStyle = isMobile ? "#111827" : "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(skill.name, x, y);
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }
  });

  return (
    <section
      ref={sectionRef}
      class="skills-section container mt-md-5 mb-5 mobile-skill"
    >
      <div class="skills-header text-center mb-4 mob-skill-start">
        <h2 class="display-4 fw-bold skills-title">Technical Skills</h2>
      </div>

      <div class="skills-canvas-wrapper d-flex justify-content-center mobile-skill mob-skill-start">
        <canvas
          ref={canvasRef}
          width={1200}
          height={650}
          class="skills-canvas w-100 mobile-canvas"
        />
      </div>
    </section>
  );
};

export default Skills;

import { createEffect, onCleanup, onMount } from "solid-js";
import "./Skills.css";
import { theme } from "../../themeState";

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
    { name: "MongoDB", ring: 2, angle: 395 },

    { name: "Node.js", ring: 3, angle: 10 },
    { name: "Express.js", ring: 3, angle: 90 },
    { name: "SQL", ring: 3, angle: 180 },

    { name: "Next.js", ring: 4, angle: 140 },
    { name: "Tailwind CSS", ring: 4, angle: 30 },
    { name: "Bootstrap", ring: 4, angle: 240 },
    { name: "CSS", ring: 4, angle: 300 },
    { name: "HTML", ring: 4, angle: 340 },
    { name: "C/C++", ring: 4, angle: 190 },

    { name: "API Testing", ring: 5, angle: 220 },
    { name: "Playwright", ring: 5, angle: 320 },
    { name: "Automation Testing", ring: 5, angle: 70 },
    { name: "Manual Testing", ring: 5, angle: 280 },
    { name: "Robot Framework", ring: 5, angle: 110 },
  ];

  onMount(() => {
    const canvas = canvasRef;
    // const ctx = canvas.getContext("2d");
    // if (!ctx) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const ctx = context; // ✅ now TS treats it as non-null everywhere

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const rings = 5;
    // const maxRadius = 620;
    const maxRadius = window.innerWidth <= 768 ? 595 : 620;

    const ringGap = maxRadius / rings;
    // const yScale = 0.45;
    const yScale = window.innerWidth <= 768 ? 0.78 : 0.45;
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

    function drawFrame(progress: number) {
      const eased = easeOutCubic(progress);
      const isDark = theme() === "dark";
      const isMobile = window.innerWidth <= 768;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /* Draw rings (static) */
      ctx.strokeStyle = isDark
        ? isMobile
          ? "#71717a"
          : "#52525b"
        : isMobile
          ? "#757678ff"
          : "#c0c0c0ff";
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

        // FONT
        ctx.font = `${isMobile ? "bold 29px" : "600 14px"} Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        const pillBg = isDark ? "#f5f5f5" : "#111827";
        const pillText = isDark ? "#212228" : "#ffffff";

        // CENTER SKILL (Tech Skills)
        if (skill.name === "Tech Skills") {
          const radius = isMobile ? 60 : 35;
          const xScale = 1.4;

          ctx.fillStyle = pillBg;
          ctx.beginPath();
          ctx.ellipse(cx, cy, radius * xScale, radius, 0, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = pillText;
          ctx.fillText(skill.name, cx, cy);

          return;
        }

        // OTHER SKILLS
        const padding = isMobile ? 20 : 14;
        const textWidth = ctx.measureText(skill.name).width;
        const w = textWidth + padding * 2;
        const h = isMobile ? 40 : 36;

        if (!isMobile) {
          ctx.fillStyle = pillBg;
          ctx.beginPath();
          ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2);
          ctx.fill();

          ctx.fillStyle = pillText;
        } else {
          ctx.fillStyle = isDark ? "#f5f5f5" : "#111827";
        }

        ctx.fillText(skill.name, x, y);
      });
    }

    /* 🔴 Animation loop */
    function animate(timestamp: number) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      drawFrame(progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    }

    createEffect(() => {
      theme();
      if (animated) {
        drawFrame(1);
      }
    });

    onCleanup(() => observer.disconnect());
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
          // height={650}
          height={window.innerWidth <= 768 ? 960 : 650}
          class="skills-canvas w-100 mobile-canvas"
        />
      </div>
    </section>
  );
};

export default Skills;

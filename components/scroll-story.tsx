"use client";
import { useEffect, useRef } from "react";
import { sitePath } from "@/lib/paths";

function followStory(section: HTMLElement) {
  const stage = section.querySelector<HTMLElement>(".story-stage")!;
  const motion = matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 430px)");
  let frame = 0;
  let near = true;
  let inset = 0;
  let travel = 1;
  let lastProgress = "";

  function paint() {
    frame = 0;
    const distance = inset - section.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, distance / travel)).toFixed(4);
    if (progress !== lastProgress) {
      stage.style.setProperty("--travelled", progress);
      stage.toggleAttribute("data-second", Number(progress) >= 0.5);
      lastProgress = progress;
    }
  }
  function queue() {
    if (near && motion.matches && !frame) frame = requestAnimationFrame(paint);
  }
  function measure() {
    section.toggleAttribute("data-scrub", motion.matches);
    if (!motion.matches) {
      cancelAnimationFrame(frame);
      frame = 0;
      return;
    }
    inset = parseFloat(getComputedStyle(stage).top) || 0;
    travel = Math.max(1, section.offsetHeight - stage.offsetHeight);
    paint();
  }

  const proximity = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    queue();
  }, { rootMargin: "100% 0px" });
  proximity.observe(section);
  const sizes = new ResizeObserver(measure);
  sizes.observe(stage);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", measure);
  window.addEventListener("pageshow", measure);
  motion.addEventListener("change", measure);
  measure();
  return () => {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    proximity.disconnect();
    motion.removeEventListener("change", measure);
    window.removeEventListener("resize", measure);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("pageshow", measure);
  };
}

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    if (root.current && "IntersectionObserver" in window && "ResizeObserver" in window) {
      return followStory(root.current);
    }
  }, []);
  return (
  <section ref={root} className="scroll-story" id="scroll-story" aria-labelledby="story-label">
    <div className="story-stage">
      <h2 className="story-label" id="story-label">Что входит в уборку</h2>
      <div className="story-deck">
      <figure className="story-shot">
        <div className="story-photo"><img src={sitePath("/surface-900.webp")} srcSet={`${sitePath("/surface-500.webp")} 500w, ${sitePath("/surface-900.webp")} 900w`} sizes="(max-width: 700px) 94vw, (max-width: 1500px) 80vw, 1440px" width="900" height="1125" alt="Уборка каменной столешницы мягкой салфеткой" loading="lazy" decoding="async" /></div>
        <figcaption className="story-words"><h3 className="story-title">Поверхности</h3><p>Протираем столешницу и очищаем раковину.</p></figcaption>
      </figure>
      <figure className="story-shot">
        <div className="story-photo"><img src={sitePath("/living-room-1360.webp")} srcSet={`${sitePath("/living-room-540.webp")} 540w, ${sitePath("/living-room-1360.webp")} 1360w`} sizes="(max-width: 700px) 94vw, (max-width: 1500px) 80vw, 1440px" width="1360" height="1020" alt="Светлая гостиная с креслами и деревянным полом" loading="lazy" decoding="async" /></div>
        <figcaption className="story-words"><h3 className="story-title">Вся квартира</h3><p>Убираем пыль, пылесосим и моем полы.</p></figcaption>
      </figure>
      </div>
    </div>
  </section>
  );
}

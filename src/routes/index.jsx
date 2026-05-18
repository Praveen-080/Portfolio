import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import Marquee from "../Components/Marquee.jsx";
import Skills from "../Components/Skills.jsx";
import Projects from "../Components/Projects.jsx";
import DSA from "../Components/DSA.jsx";
import Education from "../Components/Education.jsx";
import About from "../Components/About.jsx";
import Contact from "../Components/Contact.jsx";
import Footer from "../Components/Footer.jsx";
import "../Components/portfolio.css";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Praveen Mooventhan — Developer Portfolio" },
      { name: "description", content: "Full-Stack Developer · Unity Developer based in Erode, Tamil Nadu." },
    ],
  }),
});

function Index() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const saveData = connection ? connection.saveData : false;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const isLowEnd = saveData || cores <= 4 || memory <= 4;
    const body = document.body;
    const isCoarsePointer = window.matchMedia
      ? window.matchMedia("(pointer: coarse)").matches
      : false;
    const perfMode = prefersReducedMotion || isLowEnd;
    const interactiveEffects = !perfMode && !isCoarsePointer;
    const cursor = document.getElementById("cursor");
    const ring = document.getElementById("cursor-ring");
    const progress = document.getElementById("progress");
    const nav = document.getElementById("nav");
    const canvas = document.getElementById("bg-canvas");

    if (perfMode) {
      body.classList.add("perf-reduce");
    }

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let ringRaf = 0;
    let canvasRaf = 0;
    let cursorRaf = 0;
    let lastScrollY = 0;
    let scrollTicking = false;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (cursor && !cursorRaf) {
        cursorRaf = requestAnimationFrame(() => {
          cursor.style.left = `${mx}px`;
          cursor.style.top = `${my}px`;
          cursorRaf = 0;
        });
      }
    };
    if (interactiveEffects) {
      document.addEventListener("mousemove", onMove, { passive: true });
    }

    const animateRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      if (ring) {
        ring.style.left = `${rx}px`;
        ring.style.top = `${ry}px`;
      }
      ringRaf = requestAnimationFrame(animateRing);
    };
    if (ring && interactiveEffects) {
      ringRaf = requestAnimationFrame(animateRing);
    }

    const hoverTargets = document.querySelectorAll("a,button,.proj-card,.sk-card,.dsa-stat,.edu-card");
    const onEnter = () => body.classList.add("cursor-hover");
    const onLeave = () => body.classList.remove("cursor-hover");
    if (interactiveEffects) {
      hoverTargets.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onLeave);
      });
    }

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");
    const onScroll = () => {
      lastScrollY = window.scrollY;
      if (scrollTicking) return;
      scrollTicking = true;
      requestAnimationFrame(() => {
        const max = document.body.scrollHeight - window.innerHeight;
        if (progress) {
          const pct = max > 0 ? (lastScrollY / max) * 100 : 0;
          progress.style.width = `${pct}%`;
        }
        if (nav) {
          nav.classList.toggle("scrolled", lastScrollY > 50);
        }
        let active = "";
        sections.forEach((s) => {
          if (lastScrollY >= s.offsetTop - 130) active = s.id;
        });
        navLinks.forEach((a) => {
          a.style.color = a.getAttribute("href") === `#${active}` ? "var(--tx)" : "";
        });
        scrollTicking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let ctx = null;
    let particles = [];
    let w = 0;
    let h = 0;
    const colors = ["#9d7bff", "#2ee8a5", "#ff6eb3", "#5ba4ff", "#00a8e0"];

    const resizeCanvas = () => {
      if (!canvas) return;
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    class Particle {
      constructor() {
        this.reset(true);
      }
      reset(init) {
        this.x = Math.random() * w;
        this.y = init ? Math.random() * h : h + 10;
        this.r = Math.random() * 1.5 + 0.3;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.4 + 0.05;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -(Math.random() * 0.4 + 0.1);
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.y < -10) this.reset(false);
      }
      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    const particleCount = perfMode ? 0 : isCoarsePointer ? 16 : 40;
    let onVisibility = null;
    if (canvas && particleCount > 0) {
      ctx = canvas.getContext("2d");
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);
      particles = Array.from({ length: particleCount }, () => new Particle());

      let isPaused = false;
      let lastFrameTime = 0;
      const frameInterval = perfMode ? 1000 / 24 : 1000 / 60;
      onVisibility = () => {
        isPaused = document.hidden;
      };
      document.addEventListener("visibilitychange", onVisibility);

      const animateCanvas = (time) => {
        if (!ctx) return;
        if (isPaused) {
          canvasRaf = requestAnimationFrame(animateCanvas);
          return;
        }
        if (!lastFrameTime) lastFrameTime = time;
        const delta = time - lastFrameTime;
        if (delta >= frameInterval) {
          lastFrameTime = time - (delta % frameInterval);
          ctx.clearRect(0, 0, w, h);
          particles.forEach((p) => {
            p.update();
            p.draw();
          });
        }
        canvasRaf = requestAnimationFrame(animateCanvas);
      };
      canvasRaf = requestAnimationFrame(animateCanvas);
    } else if (canvas) {
      canvas.style.display = "none";
    }

    const revealEls = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            entry.target.querySelectorAll("[data-w]").forEach((bar) => {
              setTimeout(() => {
                bar.style.width = `${bar.dataset.w}%`;
              }, 200);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (perfMode) {
      revealEls.forEach((el) => el.classList.add("visible"));
    } else {
      revealEls.forEach((el) => observer.observe(el));
    }

    const cards = document.querySelectorAll(".proj-card");
    const cardStates = new Map();
    const onCardMove = (e) => {
      const card = e.currentTarget;
      const state = cardStates.get(card) || { raf: 0, lastEvent: null };
      state.lastEvent = e;
      if (!state.raf) {
        state.raf = requestAnimationFrame(() => {
          const evt = state.lastEvent;
          if (!evt) {
            state.raf = 0;
            return;
          }
          const rect = card.getBoundingClientRect();
          const x = ((evt.clientX - rect.left) / rect.width) * 100;
          const y = ((evt.clientY - rect.top) / rect.height) * 100;
          card.style.setProperty("--mx", `${x}%`);
          card.style.setProperty("--my", `${y}%`);
          state.raf = 0;
        });
      }
      cardStates.set(card, state);
    };
    const onCardLeave = (e) => {
      const card = e.currentTarget;
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
      const state = cardStates.get(card);
      if (state && state.raf) cancelAnimationFrame(state.raf);
      cardStates.delete(card);
    };
    if (interactiveEffects) {
      cards.forEach((card) => {
        card.addEventListener("mousemove", onCardMove);
        card.addEventListener("mouseleave", onCardLeave);
      });
    }

    const tiltCards = document.querySelectorAll(".tilt");
    const tiltStates = new Map();
    const onTiltMove = (e) => {
      const card = e.currentTarget;
      const state = tiltStates.get(card) || { raf: 0, lastEvent: null };
      state.lastEvent = e;
      if (!state.raf) {
        state.raf = requestAnimationFrame(() => {
          const evt = state.lastEvent;
          if (!evt) {
            state.raf = 0;
            return;
          }
          const rect = card.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = (evt.clientX - cx) / rect.width;
          const dy = (evt.clientY - cy) / rect.height;
          const rx = dy * -8;
          const ry = dx * 8;
          card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
          state.raf = 0;
        });
      }
      tiltStates.set(card, state);
    };
    const onTiltLeave = (e) => {
      const card = e.currentTarget;
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      card.style.transition = "transform 0.5s cubic-bezier(.34,1.56,.64,1)";
      const state = tiltStates.get(card);
      if (state && state.raf) cancelAnimationFrame(state.raf);
      tiltStates.delete(card);
    };
    const onTiltEnter = (e) => {
      e.currentTarget.style.transition = "transform 0.15s ease";
    };
    if (interactiveEffects) {
      tiltCards.forEach((card) => {
        card.addEventListener("mousemove", onTiltMove);
        card.addEventListener("mouseleave", onTiltLeave);
        card.addEventListener("mouseenter", onTiltEnter);
      });
    }

    return () => {
      document.removeEventListener("mousemove", onMove);
      hoverTargets.forEach((el) => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resizeCanvas);
      if (onVisibility) document.removeEventListener("visibilitychange", onVisibility);
      if (ringRaf) cancelAnimationFrame(ringRaf);
      if (cursorRaf) cancelAnimationFrame(cursorRaf);
      if (canvasRaf) cancelAnimationFrame(canvasRaf);
      observer.disconnect();
      body.classList.remove("perf-reduce");
      cards.forEach((card) => {
        card.removeEventListener("mousemove", onCardMove);
        card.removeEventListener("mouseleave", onCardLeave);
      });
      tiltCards.forEach((card) => {
        card.removeEventListener("mousemove", onTiltMove);
        card.removeEventListener("mouseleave", onTiltLeave);
        card.removeEventListener("mouseenter", onTiltEnter);
      });
      tiltStates.forEach((state) => {
        if (state.raf) cancelAnimationFrame(state.raf);
      });
      cardStates.forEach((state) => {
        if (state.raf) cancelAnimationFrame(state.raf);
      });
    };
  }, []);

  return (
    <div className="portfolio-root">
      <div id="cursor"></div>
      <div id="cursor-ring"></div>
      <div id="progress"></div>
      <div className="grain"></div>
      <canvas id="bg-canvas"></canvas>
      <div className="wrap">
        <div className="ambient"></div>
        <Navbar />
        <Hero />
        <Marquee />
        <Skills />
        <Projects />
        <DSA />
        <Education />
        <About />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

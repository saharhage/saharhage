<template>
  <div class="homepage">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <div class="hero__content">
          <div class="hero__text">
            <p class="hero__kicker">Co-founder &amp; CEO, Sato Builds</p>
            <h1 class="hero__headline">
              Software you won't have to
              <span class="gradient-text">rebuild.</span>
            </h1>
            <p class="hero__subtitle">
              I design and build products, then stay while they grow. Through Sato
              Builds for founders, and directly for the marketing agencies whose
              client work runs through me. Three of the companies happen to be
              ours.
            </p>
            <div class="hero__cta">
              <NuxtLink to="/#ventures" class="btn btn--primary hero__btn">
                See what I'm building
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </NuxtLink>
              <a
                href="https://www.satobuilds.com"
                target="_blank"
                rel="noopener"
                class="btn btn--secondary"
              >
                Work with Sato Builds
              </a>
            </div>
          </div>
          <div class="hero__visual">
            <div class="hero__code-block">
              <div class="code-header">
                <div class="code-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span class="code-title">thesis.js</span>
              </div>
              <div class="code-content">
                <div class="code-line">
                  <span class="code-keyword">const</span>
                  <span class="code-variable"> thesis</span> = [
                </div>
                <div class="code-line code-indent">
                  <span class="code-string">"build it"</span>,
                </div>
                <div class="code-line code-indent">
                  <span class="code-string">"own it"</span>,
                </div>
                <div class="code-line code-indent">
                  <span class="code-string">"stay with it"</span>
                </div>
                <div class="code-line">]</div>
                <div class="code-line">
                  <span class="code-comment">// applied 3x so far</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ventures -->
    <VenturesSection />

    <!-- About Preview -->
    <section class="about-preview section">
      <div class="container">
        <div class="about-preview__content">
          <div class="about-preview__image">
            <img src="~/assets/images/sahar-linkedin.png" alt="About Preview" />
          </div>
          <div class="about-preview__text">
            <h2 class="about-preview__title">
              Six years of other people's
              <span class="gradient-text">products</span>
            </h2>
            <p class="about-preview__description">
              I'm <strong>Sahar</strong>. Before any of these companies existed,
              I spent six years building other people's.
            </p>
            <p>
              What I learned in that time didn't come from the work. It came
              from what founders started saying in first meetings, once they'd
              stopped being polite about it.
            </p>
          <NuxtLink to="/about" class="btn btn--secondary">
              What they told me
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </NuxtLink>
          </div>
          <div class="about-preview__stats">
            <div class="stat-card">
              <div class="stat-card__number">6</div>
              <div class="stat-card__label">Years building</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__number">50+</div>
              <div class="stat-card__label">Products shipped</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__number">3</div>
              <div class="stat-card__label">Companies co-founded</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Ways in (teaser - detail lives on /services) -->
    <section class="ways section">
      <div class="container">
        <div class="ways__grid">
          <div class="ways__item">
            <p class="ways__label">If you're a founder</p>
            <p class="ways__text">
              Bring it to Sato Builds. We build it, then keep building it.
            </p>
          </div>
          <div class="ways__item">
            <p class="ways__label">If you're an agency</p>
            <p class="ways__text">
              I'm the technical half. You keep the client, I take the build.
            </p>
          </div>
          <div class="ways__item ways__item--cta">
            <NuxtLink to="/services" class="btn btn--secondary">
              How that works
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio Preview -->
    <!-- Work (link out; the grid lives on /portfolio) -->
    <section class="work-link section">
      <div class="container">
        <div class="work-link__inner">
          <div>
            <h2 class="work-link__title">Selected work</h2>
            <p class="work-link__text">
              Around fifty products across six years. The ones worth showing are
              on the portfolio.
            </p>
          </div>
          <NuxtLink to="/portfolio" class="btn btn--secondary">
            See the work
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="final-cta section">
      <div class="container">
        <div class="final-cta__content">
          <h2 class="final-cta__title">
            Building something you'll
            <span class="gradient-text">still be running in three years?</span>
          </h2>
          <p class="final-cta__description">
            That's the kind of work I take on. Through Sato Builds for
            founders, directly for agencies who need a technical partner.
          </p>
          <NuxtLink to="/contact" class="btn btn--primary btn--large">
            Get in touch
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// Meta tags
useHead({
  title: "Sahar Hage - Co-founder & CEO, Sato Builds",
  meta: [
    {
      name: "description",
      content:
        "Software you won't have to rebuild. I design and build products for founders and marketing agencies, and co-founded Sato Builds, Bayté Azka and treatd.",
    },
  ],
});

// Services data

// Import projects composable
const { allProjects } = useProjects();

// Get only the 3 specific projects for homepage

const { openCalendlyPopup } = useCalendly();

onMounted(() => {
  // Respect the OS reduce-motion setting: skip scroll animation entirely.
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  if (process.client) {
    // Create floating background elements
    createFloatingElements();

    // Hero section entrance
    initHeroAnimations();

    // Scroll-triggered section animations
    initScrollAnimations();

    // Parallax effects
    initParallaxEffects();

    // Progress indicator
    initScrollProgress();
  }
});

const createFloatingElements = () => {
  // Create floating particles in the background
  const particles = [];
  for (let i = 0; i < 15; i++) {
    const particle = document.createElement("div");
    particle.className = "floating-particle";
    particle.style.cssText = `
      position: absolute;
      width: ${Math.random() * 6 + 3}px;
      height: ${Math.random() * 6 + 3}px;
      background: rgba(239, 195, 202, ${Math.random() * 0.4 + 0.1});
      border-radius: 50%;
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      pointer-events: none;
      z-index: 1;
    `;
    document.querySelector(".hero").appendChild(particle);
    particles.push(particle);
  }

  // Animate particles with different speeds
  particles.forEach((particle, i) => {
    gsap.to(particle, {
      y: `-=${Math.random() * 200 + 100}`,
      x: `+=${Math.random() * 100 - 50}`,
      rotation: 360,
      duration: Math.random() * 15 + 10,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: i * 0.2,
    });
  });
};

const initHeroAnimations = () => {
  const tl = gsap.timeline();

  tl.fromTo(
    ".hero__headline",
    { y: 100, opacity: 0, scale: 0.8 },
    { y: 0, opacity: 1, scale: 1, duration: 1.4, ease: "power3.out" }
  )
    .fromTo(
      ".hero__subtitle",
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "power2.out" },
      "-=1"
    )
    .fromTo(
      ".hero__btn",
      { y: 30, opacity: 0, scale: 0.8 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" },
      "-=0.8"
    )
    .fromTo(
      ".hero__visual",
      { scale: 0.7, opacity: 0, rotation: -10 },
      { scale: 1, opacity: 1, rotation: 0, duration: 1.6, ease: "power3.out" },
      "-=1.2"
    );
};

const initScrollAnimations = () => {
  // About section slide up reveal
  gsap.fromTo(
    ".about-preview__text > *",
    {
      y: 40,
      opacity: 0,
    },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".about-preview",
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Services cards cascade animation
  gsap.fromTo(
    ".partner-card",
    {
      y: 60,
      opacity: 0,
      rotation: (i) => (i % 2 === 0 ? 3 : -3),
      scale: 0.95,
    },
    {
      y: 0,
      opacity: 1,
      rotation: 0,
      scale: 1,
      duration: 1.2,
      stagger: {
        amount: 0.6,
        from: "start",
      },
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".partnership",
        start: "top 75%",
        end: "bottom 25%",
        toggleActions: "play none none reverse",
      },
    }
  );


  // Stats counter animation
  gsap.fromTo(
    ".stat-card",
    {
      y: 30,
      opacity: 0,
      scale: 0.9,
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1,
      stagger: 0.1,
      ease: "back.out(1.4)",
      scrollTrigger: {
        trigger: ".about-preview__stats",
        start: "top 75%",
        toggleActions: "play none none reset",
      },
    }
  );

  // Final CTA morphing entrance
  gsap.fromTo(
    ".final-cta",
    {
      scale: 0.95,
      opacity: 0,
      y: 30,
    },
    {
      scale: 1,
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".final-cta",
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    }
  );
};

const initParallaxEffects = () => {
  // Hero background parallax
  gsap.to(".hero::before", {
    yPercent: -30,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1,
    },
  });

  // Floating particles parallax
  gsap.to(".floating-particle", {
    y: (i) => -50 - i * 10,
    x: (i) => (i % 2 === 0 ? 20 : -20),
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 3,
    },
  });
};

const initScrollProgress = () => {
  // Create progress bar
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress";
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 4px;
         background: linear-gradient(90deg, #efc3ca, #ffc1e3, #daabb5);
    z-index: 9999;
    box-shadow: 0 2px 10px rgba(239, 195, 202, 0.3);
  `;
  document.body.appendChild(progressBar);

  // Animate progress bar based on scroll
  gsap.to(progressBar, {
    width: "100%",
    ease: "none",
    scrollTrigger: {
      trigger: "body",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.3,
    },
  });
};
</script>

<style lang="scss" scoped>
.work-link {
  background: $color-background;
}

.work-link__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-2xl;
  padding: $space-2xl 0;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;

  @media (max-width: $breakpoint-tablet) {
    flex-direction: column;
    align-items: flex-start;
  }
}

.work-link__title {
  font-family: $font-family-display;
  font-size: $font-size-4xl;
  font-weight: $font-weight-normal;
  margin-bottom: $space-sm;
}

.work-link__text {
  color: $color-text-light;
  max-width: 46ch;
}

.ways {
  background: $color-surface;
}

.ways__grid {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: $space-3xl;
  align-items: center;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
    gap: $space-xl;
  }
}

.ways__label {
  font-size: $font-size-sm;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: $color-accent;
  margin-bottom: $space-sm;
}

.ways__text {
  font-size: $font-size-lg;
  color: $color-text-light;
  line-height: $line-height-relaxed;
  max-width: 34ch;
}

// Hero Section
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 140px;
  background: radial-gradient(
    ellipse at top,
    $color-surface 0%,
    $color-background 50%
  );
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      90deg,
      transparent,
      transparent 98px,
      rgba(239, 195, 202, 0.03) 100px
    );
    pointer-events: none;
  }
}

.hero__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $space-4xl;
  align-items: center;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
    gap: $space-3xl;
    text-align: center;
  }
}

.hero__headline {
  font-size: clamp($font-size-4xl, 6vw, 4.5rem);
  line-height: 1.1;
  margin-bottom: $space-xl;
}

.hero__kicker {
  font-size: $font-size-sm;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: $color-text-lighter;
  margin-bottom: $space-lg;
}

.hero__lede {
  font-size: $font-size-2xl;
  font-weight: $font-weight-medium;
  color: $color-accent;
  margin-bottom: $space-lg;
  line-height: $line-height-snug;

  @media (min-width: $breakpoint-xlarge) {
    font-size: $font-size-3xl;
  }
}

.hero__subtitle {
  font-size: $font-size-lg;
  color: $color-text-light;
  line-height: 1.6;
  margin-bottom: $space-2xl;
  max-width: 90%;

  @media (min-width: $breakpoint-tablet) {
    font-size: $font-size-xl;
    margin-bottom: $space-3xl;
  }

  @media (max-width: $breakpoint-desktop) {
    max-width: 100%;
  }

  strong {
    color: $color-text;
    font-weight: 600;
  }
}

.hero__cta {
  display: flex;
  gap: $space-lg;
  flex-wrap: wrap;

  @media (max-width: $breakpoint-tablet) {
    justify-content: center;
  }
}

.hero__btn {
  svg {
    margin-left: $space-sm;
    transition: transform $transition-base;
  }

  &:hover svg {
    transform: translateX(4px);
  }
}

// Hero Visual
.hero__code-block {
  background: $color-surface;
  border-radius: $radius-2xl;
  overflow: hidden;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
  border: 1px solid $color-border;
  transform: perspective(1000px) rotateY(-5deg) rotateX(5deg);
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(239, 195, 202, 0.1) 50%,
      transparent 70%
    );
    pointer-events: none;
  }
}

.code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-md $space-lg;
  background: rgba(52, 65, 85, 0.3);
  border-bottom: 1px solid rgba(71, 85, 105, 0.3);
  backdrop-filter: blur(10px);
}

.code-dots {
  display: flex;
  gap: $space-sm;

  span {
    width: 12px;
    height: 12px;
    border-radius: 50%;

    &:nth-child(1) {
      background: #ff5f56;
    }
    &:nth-child(2) {
      background: #ffbd2e;
    }
    &:nth-child(3) {
      background: #27ca3f;
    }
  }
}

.code-title {
  color: $color-text-light;
  font-size: $font-size-sm;
  font-weight: 500;
  font-family: $font-family-primary;
}

.code-content {
  padding: $space-xl;
  font-family: "Monaco", "Menlo", monospace;
  font-size: $font-size-sm;
  line-height: 1.8;
}

.code-line {
  margin-bottom: $space-sm;

  &.code-indent {
    padding-left: $space-lg;
  }
}

.code-keyword {
  color: #efc3ca;
}
.code-variable {
  color: #06b6d4;
}
.code-property {
  color: #10b981;
}
.code-string {
  color: #f59e0b;
}
.code-number {
  color: #efc3ca;
}
.code-function {
  color: #ef4444;
}
.code-comment {
  color: #94a3b8;
}

// About Preview
.about-preview {
  background: $color-background;
}

.about-preview__image {
  width: 300px;
  height: 300px;
  object-fit: cover;
  border-radius: 50%;
  border: 1px solid $color-border;
  img {
    border-radius: 50%;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.about-preview__content {
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  flex-direction: column;
  gap: $space-2xl;

  @media (min-width: $breakpoint-desktop) {
    flex-direction: row;
    gap: $space-4xl;
  }
}

.about-preview__text {
  width: 100%;

  @media (min-width: $breakpoint-desktop) {
    width: 40%;
  }
}

.about-preview__title {
  margin-bottom: $space-xl;
}

.about-preview__description {
  font-size: $font-size-lg;
  margin-bottom: $space-lg;

  @media (min-width: $breakpoint-tablet) {
    font-size: $font-size-xl;
  }

  strong {
    color: $color-text;
    font-weight: 600;
  }
}

.about-preview__stats {
  display: flex;
  flex-direction: column;
  gap: $space-lg;

  @media (max-width: $breakpoint-desktop) {
    flex-direction: row;
    justify-content: center;
  }

  @media (max-width: $breakpoint-mobile) {
    flex-direction: column;
    align-items: center;
  }
}

.stat-card {
  text-align: center;
  padding: $space-xl;
  background: $color-surface;
  border-radius: $radius-2xl;
  border: 1px solid $color-border;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-lg;
  }
}

.stat-card__number {
  font-family: $font-family-display;
  font-size: $font-size-4xl;
  font-weight: 700;
  color: $color-accent;
  margin-bottom: $space-sm;
}

.stat-card__label {
  color: $color-text-light;
  font-weight: 500;
}

// Services Preview
.services-preview {
  background: $color-surface;
}

.services-preview__header {
  text-align: center;
  margin-bottom: $space-4xl;
}

.services-preview__title {
  margin-bottom: $space-lg;
}

.services-preview__subtitle {
  font-size: $font-size-xl;
  color: $color-text-light;
  max-width: 600px;
  margin: 0 auto;
}

.services-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-lg;
  margin-bottom: $space-2xl;

  @media (min-width: $breakpoint-tablet) {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: $space-xl;
  }

  @media (min-width: $breakpoint-desktop) {
    grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
    gap: $space-2xl;
  }
}

.service-card {
  background: $color-surface;
  padding: $space-lg;
  border-radius: $radius-xl;
  border: 1px solid $color-border;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  @media (min-width: $breakpoint-tablet) {
    padding: $space-xl;
    border-radius: $radius-2xl;
  }

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(239, 195, 202, 0.05),
      transparent
    );
    transition: left 0.6s;
  }

  &:hover {
    transform: translateY(-12px);
    box-shadow: 0 32px 64px rgba(0, 0, 0, 0.3);
    border-color: rgba(239, 195, 202, 0.3); // matches $color-accent

    &::before {
      left: 100%;
    }

    .service-card__icon {
      transform: scale(1.1);
      filter: brightness(1.1);
    }
  }
}

.service-card__header {
  display: flex;
  align-items: center;
  gap: $space-md;
}

.service-card__icon {
  width: 60px;
  height: 60px;
  background: $gradient-primary;
  border-radius: $radius-xl;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: $space-lg;
  font-size: 2rem;
  transition: all 0.3s ease;
  box-shadow: rgba(239, 195, 202, 0.3); // matches $color-accent
  position: relative;

  @media (min-width: $breakpoint-tablet) {
    width: 80px;
    height: 80px;
    border-radius: $radius-2xl;
    margin-bottom: $space-xl;
    font-size: 2.5rem;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: $radius-2xl;
    background: linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.2) 0%,
      transparent 50%
    );
    pointer-events: none;
  }
}

.service-card__title {
  font-size: $font-size-xl;
  font-weight: $font-weight-bold;
  margin-bottom: $space-md;
  color: $color-primary;
  font-family: $font-family-display;

  @media (min-width: $breakpoint-tablet) {
    font-size: $font-size-2xl;
    margin-bottom: $space-lg;
  }
}

.service-card__description {
  color: $color-text-light;
  margin-bottom: $space-xl;
  line-height: 1.7;
  font-size: $font-size-lg;
}

.service-card__features {
  list-style: none;

  li {
    position: relative;
    padding-left: $space-xl;
    margin-bottom: $space-md;
    color: $color-text;
    font-size: $font-size-md;
    font-weight: $font-weight-medium;
    transition: color 0.2s ease;

    &::before {
      content: "✓";
      position: absolute;
      left: 0;
      top: 2px;
      color: $color-accent;
      font-weight: $font-weight-bold;
      font-size: $font-size-lg;
      width: 20px;
      height: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(239, 195, 202, 0.1);
      border-radius: $radius-sm;
    }

    &:hover {
      color: $color-primary;
    }
  }
}

.services-preview__cta {
  text-align: center;
}

// Portfolio Preview
















// Final CTA
.final-cta {
  background: $color-surface;
  text-align: center;
}

.final-cta__content {
  max-width: 800px;
  margin: 0 auto;
}

.final-cta__title {
  margin-bottom: $space-xl;
}

.final-cta__description {
  font-size: $font-size-xl;
  color: $color-text-light;
  margin-bottom: $space-3xl;
  line-height: 1.6;
}

.btn--large {
  padding: $space-lg $space-3xl;
  font-size: $font-size-lg;
}

// Floating particles and scroll enhancements
.floating-particle {
  border-radius: 50%;
  backdrop-filter: blur(1px);
  animation: float 20s infinite linear;
}

@keyframes float {
  0% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
  }
  100% {
    transform: translateY(0px) rotate(360deg);
  }
}

// Enhanced scroll progress bar
.scroll-progress {
  transition: width 0.1s ease-out;
}

// Smooth scrolling for the entire page
html {
  scroll-behavior: smooth;
}

// Performance optimization for animations
* {
  will-change: auto;
}

.hero__headline,
.hero__kicker,
.hero__subtitle,
.stat-card {
  will-change: transform, opacity;
}
</style> 
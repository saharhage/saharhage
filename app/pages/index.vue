<template>
  <div class="homepage">
    <!-- Hero Section -->
    <section class="hero section">
      <div class="container">
        <div class="hero__content">
          <div class="hero__text">
            <h1 class="hero__headline">
              Websites, Apps &
              <span class="gradient-text">Digital Products</span>
              That Convert.
            </h1>
            <p class="hero__subtitle">
              I help ambitious businesses, innovative startups, and visionary
              creators transform their boldest ideas into
              <strong>scalable digital experiences</strong> that don't just look
              extraordinary - they
              <strong>sell, engage, and drive exponential growth</strong>.
            </p>
            <div class="hero__cta">
              <NuxtLink to="/contact" class="btn btn--primary hero__btn">
                Book a Free Strategy Call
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
              <NuxtLink to="/portfolio" class="btn btn--secondary">
                View My Work
              </NuxtLink>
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
                <span class="code-title">Digital Success</span>
              </div>
              <div class="code-content">
                <div class="code-line">
                  <span class="code-keyword">const</span>
                  <span class="code-variable"> business</span> = {
                </div>
                <div class="code-line code-indent">
                  <span class="code-property">vision</span>:
                  <span class="code-string">"Revolutionary idea"</span>,
                </div>
                <div class="code-line code-indent">
                  <span class="code-property">growth</span>:
                  <span class="code-number">exponential</span>,
                </div>
                <div class="code-line code-indent">
                  <span class="code-property">revenue</span>:
                  <span class="code-function">maximize</span>()
                </div>
                <div class="code-line">}</div>
                <div class="code-line">
                  <span class="code-comment"
                    >// Let's build the future together</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- About Preview -->
    <section class="about-preview section">
      <div class="container">
        <div class="about-preview__content">
          <div class="about-preview__image">
            <img src="~/assets/images/sahar-linkedin.png" alt="About Preview" />
          </div>
          <div class="about-preview__text">
            <h2 class="about-preview__title">
              I Build With an
              <span class="gradient-text">Entrepreneur's Mindset</span>
            </h2>
            <p class="about-preview__description">
              I'm <strong>Sahar</strong> - a developer who thinks like a founder
              and builds like an artist.
            </p>
            <p>
              Because I've launched my own ventures - from micro-SaaS platforms
              to e-commerce empires - I understand what truly drives business
              success:
              <strong
                >strategic thinking, conversion psychology, rapid iteration, and
                relentless execution</strong
              >.
            </p>
            <p>
              When you partner with me, you're not just hiring someone to "make
              it work." You're collaborating with someone who understands
              business strategy as deeply as code architecture.
            </p>
            <NuxtLink to="/about" class="btn btn--secondary">
              Discover My Journey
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
              <div class="stat-card__number">6+</div>
              <div class="stat-card__label">Years of Excellence</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__number">50+</div>
              <div class="stat-card__label">Projects Launched</div>
            </div>
            <div class="stat-card">
              <div class="stat-card__number">∞</div>
              <div class="stat-card__label">Possibilities Created</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Preview -->
    <section class="services-preview section">
      <div class="container">
        <div class="services-preview__header">
          <h2 class="services-preview__title">
            What I Can Build
            <span class="gradient-text">For You</span>
          </h2>
          <p class="services-preview__subtitle">
            From concept to conversion, I create digital experiences that drive
            real business results
          </p>
        </div>

        <div class="services-grid">
          <div
            class="service-card"
            v-for="service in services"
            :key="service.id"
          >
            <div class="service-card__header">
              <div class="service-card__icon">
                {{ service.icon }}
              </div>
              <h3 class="service-card__title">{{ service.title }}</h3>
            </div>
            <p class="service-card__description">{{ service.description }}</p>
            <!-- <ul class="service-card__features">
              <li v-for="feature in service.features" :key="feature">
                {{ feature }}
              </li>
            </ul> -->
          </div>
        </div>

        <div class="services-preview__cta">
          <NuxtLink to="/services" class="btn btn--primary">
            Explore All Services
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Portfolio Preview -->
    <section class="portfolio-preview section">
      <div class="container">
        <div class="portfolio-preview__header">
          <h2 class="portfolio-preview__title">
            Featured Projects That
            <span class="gradient-text">Drive Results</span>
          </h2>
          <p class="portfolio-preview__subtitle">
            Every project tells a story of transformation, growth, and success
          </p>
        </div>

        <div class="portfolio-grid">
          <div
            class="portfolio-card"
            v-for="project in homepageProjects"
            :key="project.id"
          >
            <div class="portfolio-card__image">
              <img :src="project.image" :alt="project.title" />
            </div>
            <div class="portfolio-card__content">
              <h3 class="portfolio-card__title">{{ project.title }}</h3>
              <p class="portfolio-card__description">
                {{ project.description }}
              </p>
              <div class="portfolio-card__tags">
                <span
                  v-for="tech in project.technologies"
                  :key="tech"
                  class="portfolio-card__tag"
                >
                  {{ tech }}
                </span>
              </div>
              <!-- <div class="portfolio-card__meta">
                <span class="portfolio-card__category">{{
                  project.category
                }}</span>
                <span class="portfolio-card__year">{{ project.year }}</span>
              </div> -->
            </div>
          </div>
        </div>

        <div class="portfolio-preview__cta">
          <NuxtLink to="/portfolio" class="btn btn--secondary">
            View Complete Portfolio
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="final-cta section">
      <div class="container">
        <div class="final-cta__content">
          <h2 class="final-cta__title">
            Your Digital Success Story
            <span class="gradient-text">Starts Here</span>
          </h2>
          <p class="final-cta__description">
            Your website or app should be more than just "live." It should grow
            your business, delight your users, and drive measurable results.
            Let's make that vision reality.
          </p>
          <NuxtLink to="/contact" class="btn btn--primary btn--large">
            Book Your Free Strategy Session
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
  title: "Sahar Hage - Full-Stack Developer & Digital Architect",
  meta: [
    {
      name: "description",
      content:
        "Websites, Apps & Digital Products That Convert. I help businesses transform ideas into scalable digital experiences that sell, engage, and drive growth.",
    },
  ],
});

// Services data
const services = ref([
  {
    id: 1,
    title: "Custom Websites",
    description:
      "Sleek, responsive, animated sites that showcase your brand and drive conversions.",

    icon: "🌐",
  },
  {
    id: 2,
    title: "E-Commerce Stores",
    description:
      "Shopify and custom builds engineered to sell, not just look pretty.",

    icon: "🛒",
  },
  {
    id: 3,
    title: "SaaS Platforms",
    description:
      "From MVPs to scalable apps, built for rapid growth and validation.",

    icon: "⚡",
  },
  {
    id: 4,
    title: "Mobile Applications",
    description:
      "Cross-platform apps that deliver smooth user experiences and drive engagement.",

    icon: "📱",
  },
]);

// Import projects composable
const { allProjects } = useProjects();

// Get only the 3 specific projects for homepage
const homepageProjects = computed(() => {
  const projectTitles = ["Mooodify", "Bayté Azka", "HydroShield Arabia"];
  return allProjects.value.filter((project) =>
    projectTitles.includes(project.title)
  );
});

const { openCalendlyPopup } = useCalendly();

onMounted(() => {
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
    ".service-card",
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
        trigger: ".services-preview",
        start: "top 75%",
        end: "bottom 25%",
        toggleActions: "play none none reverse",
      },
    }
  );

  // Portfolio cards slide from sides
  gsap.fromTo(
    ".portfolio-card",
    {
      x: (i) => (i % 2 === 0 ? -80 : 80),
      opacity: 0,
      rotationY: (i) => (i % 2 === 0 ? -10 : 10),
    },
    {
      x: 0,
      opacity: 1,
      rotationY: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".portfolio-preview",
        start: "top 70%",
        end: "bottom 30%",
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

  // Service icons floating effect
  gsap.to(".service-card__icon", {
    y: (i) => -15 - i * 5,
    rotation: (i) => (i % 2 === 0 ? 3 : -3),
    ease: "none",
    scrollTrigger: {
      trigger: ".services-preview",
      start: "top bottom",
      end: "bottom top",
      scrub: 2,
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
.portfolio-preview {
  background: $color-background;
}

.portfolio-preview__header {
  text-align: center;
  margin-bottom: $space-4xl;
}

.portfolio-preview__title {
  margin-bottom: $space-lg;
}

.portfolio-preview__subtitle {
  font-size: $font-size-xl;
  color: $color-text-light;
  max-width: 600px;
  margin: 0 auto;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: $space-xl;
  margin-bottom: $space-4xl;

  @media (min-width: $breakpoint-tablet) {
    grid-template-columns: repeat(2, 1fr);
    gap: $space-2xl;
  }

  @media (min-width: $breakpoint-desktop) {
    grid-template-columns: repeat(3, 1fr);
    gap: $space-2xl;
  }
}

.portfolio-card {
  background: $color-background;
  border-radius: $radius-2xl;
  overflow: hidden;
  border: 1px solid $color-border;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-xl;
  }
}

.portfolio-card__image {
  height: 200px;
  background: $color-surface;
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-base;
  }

  &:hover img {
    transform: scale(1.05);
  }
}

.portfolio-card__content {
  padding: $space-lg;

  @media (min-width: $breakpoint-tablet) {
    padding: $space-2xl;
  }
}

.portfolio-card__title {
  font-size: $font-size-xl;
  margin-bottom: $space-md;
}

.portfolio-card__description {
  color: $color-text-light;
  margin-bottom: $space-lg;
  line-height: 1.6;
}

.portfolio-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.portfolio-card__tag {
  background: $color-surface;
  color: $color-text-light;
  padding: $space-xs $space-md;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 500;
}

.portfolio-card__meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: $space-lg;
  padding-top: $space-lg;
  border-top: 1px solid $color-border;
}

.portfolio-card__category {
  background: $gradient-primary;
  color: $color-background;
  padding: $space-xs $space-md;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 600;
}

.portfolio-card__year {
  color: $color-text-lighter;
  font-size: $font-size-sm;
  font-weight: 500;
}

.portfolio-preview__cta {
  text-align: center;
}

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

.service-card,
.portfolio-card,
.stat-card,
.hero__headline,
.hero__subtitle {
  will-change: transform, opacity;
}
</style> 
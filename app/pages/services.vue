<template>
  <div class="services">
    <!-- Hero Section -->
    <section class="services-hero">
      <div class="container">
        <div class="services-hero__content">
          <h1 class="services-hero__title">
            What I Do Best
            <span class="gradient-text">(and How It Helps You Win)</span>
          </h1>
          <p class="services-hero__description">
            I don't just build websites and apps - I craft digital experiences
            that convert visitors into customers, ideas into profitable
            products, and businesses into market leaders.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="services-grid">
      <div class="container">
        <div class="services-grid__content">
          <div
            v-for="(service, index) in services"
            :key="index"
            class="service-card"
          >
            <div class="service-card__number">
              {{ String(index + 1).padStart(2, "0") }}
            </div>
            <div class="service-card__header">
              <div class="service-card__icon" v-html="service.icon"></div>
              <h3 class="service-card__title">{{ service.title }}</h3>
            </div>
            <p class="service-card__description">{{ service.description }}</p>
            <ul class="service-card__features">
              <li v-for="feature in service.features" :key="feature">
                {{ feature }}
              </li>
            </ul>
            <div class="service-card__result">
              <strong>{{ service.result }}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Process Section -->
    <section class="process">
      <div class="container">
        <div class="process__header">
          <h2 class="process__title">My Proven Process</h2>
          <p class="process__description">
            From concept to launch, here's how we'll bring your vision to life.
          </p>
        </div>
        <div class="process__steps">
          <div
            v-for="(step, index) in processSteps"
            :key="index"
            class="process-step"
          >
            <div class="process-step__number">{{ index + 1 }}</div>
            <h3 class="process-step__title">{{ step.title }}</h3>
            <p class="process-step__description">{{ step.description }}</p>
            <ul class="process-step__details">
              <li v-for="detail in step.details" :key="detail">{{ detail }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="faq">
      <div class="container">
        <div class="faq__header">
          <h2 class="faq__title">Frequently Asked Questions</h2>
          <p class="faq__description">
            Everything you need to know about working with me.
          </p>
        </div>
        <div class="faq__list">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="faq-item"
            :class="{ 'faq-item--active': activeFaq === index }"
            @click="toggleFaq(index)"
          >
            <div class="faq-item__question">
              <h3>{{ faq.question }}</h3>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
            <div class="faq-item__answer">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="services-cta">
      <div class="container">
        <div class="services-cta__content">
          <h2 class="services-cta__title">
            Ready to Build Something Extraordinary?
          </h2>
          <p class="services-cta__description">
            Whatever you need — a conversion-focused site, a scalable SaaS, or a
            smooth mobile app — I'll help you build it right.
          </p>
          <button
            @click="openCalendlyPopup"
            class="btn btn--primary btn--large"
          >
            Book Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";

const { openCalendlyPopup } = useCalendly();

// Meta tags
useHead({
  title: "Services - Sahar Hage | Full-Stack Development & Digital Solutions",
  meta: [
    {
      name: "description",
      content:
        "Custom websites, SaaS platforms, mobile apps, and digital solutions that convert. See how I can help transform your business with cutting-edge development.",
    },
  ],
});

const activeFaq = ref(null);

const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index;
};

const services = [
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>`,
    title: "Custom Websites",
    description:
      "Your website is your digital storefront. I craft sites that don’t just look good — they perform.",
    features: [
      "Fully responsive & future-proof",
      "Built with Nuxt.js, Vue, SCSS for speed and flexibility",
      "Motion-first UX: animated, engaging, unforgettable",
      "Pixel-perfect builds from Figma, Sketch, or even napkin sketches",
      "SEO-ready, lightning fast, optimized across all devices",
    ],
    result:
      "A website that’s not just a brand statement — but a sales machine.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="9" cy="21" r="1"/>
      <circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>`,
    title: "E-Commerce Development",
    description:
      "I don’t just design pretty stores. I build e-commerce experiences that sell.",
    features: [
      "Shopify and custom storefronts",
      "Conversion-driven layouts with buyer-journey mapping",
      "Trust signals, urgency, and upsells built-in",
      "Mobile-first, CTA-optimized for every stage of the funnel",
      "Performance tuned for reliability and speed",
    ],
    result: "If you’re tired of traffic that doesn’t convert, let’s fix that.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/>
      <line x1="7" y1="2" x2="7" y2="22"/>
      <line x1="17" y1="2" x2="17" y2="22"/>
      <line x1="2" y1="12" x2="22" y2="12"/>
      <line x1="2" y1="7" x2="7" y2="7"/>
      <line x1="2" y1="17" x2="7" y2="17"/>
      <line x1="17" y1="17" x2="22" y2="17"/>
      <line x1="17" y1="7" x2="22" y2="7"/>
    </svg>`,
    title: "SaaS & Micro-SaaS Platforms",
    description:
      "From MVPs to scalable platforms, I help founders validate fast, onboard smoothly, and scale effortlessly.",
    features: [
      "MVPs that attract first users quickly",
      "Custom dashboards, subscriptions, payments, and integrations",
      "Architected for scalability and growth",
      "A balance between fast launch and long-term reliability",
    ],
    result: "From MVP to market leader — let’s ship something real.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>`,
    title: "Web Animation & Interaction Design",
    description:
      "Animation isn’t fluff — it’s storytelling. It’s how users connect emotionally with your brand.",
    features: [
      "GSAP scroll triggers, SVG morphs, 3D scenes",
      "Smooth transitions, hover reveals, micro-interactions",
      "Scroll-based storytelling for immersive journeys",
      "Custom effects that make your brand unforgettable",
    ],
    result:
      "People don’t remember static sites. They remember the ones that move.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="12" r="10"/>
      <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
      <line x1="9" y1="9" x2="9.01" y2="9"/>
      <line x1="15" y1="9" x2="15.01" y2="9"/>
    </svg>`,
    title: "Performance & Optimization",
    description:
      "A slow site kills conversions. I make sure yours performs at its best — speed, Core Web Vitals, and reliability.",
    features: [
      "Speed audits and full rebuilds",
      "Lazy loading, smart compression, code splitting",
      "Core Web Vitals & Lighthouse score boosters",
      "From bloated to sleek — turning slow sites into conversion rockets",
    ],
    result: "A fast site isn’t a luxury. It’s survival.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 12h18M3 6h18M3 18h18"/>
    </svg>`,
    title: "Marketing Integrations & Growth",
    description:
      "Your site should power your marketing, not block it. I integrate the tools you need to track, test, and grow profitably.",
    features: [
      "Pixel-perfect setups for Facebook, TikTok, and Google Ads",
      "GA4 & Google Tag Manager implemented the right way",
      "Heatmaps, funnels, and user insights with Hotjar & Mixpanel",
      "A/B testing setups for continuous conversion lifts",
    ],
    result: "Better data means smarter growth. Let’s set it up right.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4 4h16v16H4z"/>
    </svg>`,
    title: "Maintenance & Support",
    description:
      "Launching is just the beginning. I provide ongoing support to keep your site secure, optimized, and ready to grow.",
    features: [
      "Regular updates, bug fixes, and improvements",
      "New features rolled out without downtime",
      "Performance monitoring and optimization over time",
      "Priority support when you need it most",
    ],
    result: "Stay focused on growth. I’ll handle the rest.",
  },
  {
    icon: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>`,
    title: "Mobile App Development",
    description:
      "When needed, I also build cross-platform mobile apps that feel native and perform flawlessly.",
    features: [
      "Built with Flutter",
      "Lightweight, intuitive, and elegant UI",
      "Features like notifications, real-time updates, and secure authentication",
      "Ideal for startups and creators who want to launch quickly without sacrificing design",
    ],
    result: "Launch a mobile app that users actually enjoy using.",
  },
];

const processSteps = [
  {
    title: "Discovery & Strategy",
    description:
      "We start by understanding your business, goals, and target audience.",
    details: [
      "Business analysis and competitor research",
      "User journey mapping and conversion-focused planning",
      "Technical requirements and architecture setup",
      "Timeline and milestone definition",
    ],
  },
  {
    title: "Design Implementation",
    description:
      "Turning approved designs into functional, responsive layouts that put UX and conversions first.",
    details: [
      "Pixel-perfect builds from Figma, Sketch, or existing assets",
      "Consistent design systems and reusable components",
      "Mobile-first responsive execution",
      "Smooth animations and interaction details",
    ],
  },
  {
    title: "Development & Testing",
    description:
      "Building your solution with clean code, best practices, and thorough testing.",
    details: [
      "Agile development with regular check-ins",
      "Cross-browser and cross-device testing",
      "Performance optimization and security implementation",
      "Quality assurance and bug fixing",
    ],
  },
  {
    title: "Launch & Optimization",
    description:
      "Deploying your project and continuously optimizing for better results.",
    details: [
      "Production deployment and monitoring setup",
      "Analytics implementation and tracking",
      "Post-launch support and maintenance",
      "Ongoing optimization and improvements",
    ],
  },
];

const faqs = [
  {
    question: "How long does a typical project take?",
    answer:
      "Project timelines vary based on complexity. A custom website typically takes 2-4 weeks, while SaaS platforms can take 6-12 weeks. I provide detailed timelines during our initial consultation.",
  },
  {
    question: "Do you work with clients worldwide?",
    answer:
      "Yes! I work with clients globally and am experienced in remote collaboration. I accommodate different time zones and use modern communication tools to ensure smooth project delivery.",
  },
  {
    question: "What's included in your development process?",
    answer:
      "Every project includes strategy consultation, custom design, development, testing, deployment, and post-launch support. I also provide training and documentation to help you manage your solution.",
  },
  {
    question: "Can you help with existing projects?",
    answer:
      "Absolutely! I can audit, optimize, redesign, or add new features to existing websites and applications. I specialize in improving performance and conversion rates.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "I primarily work with Vue.js, Nuxt.js, Node.js, and modern JavaScript frameworks. For styling, I use SCSS and CSS3. I choose technologies based on your project's specific needs and goals.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes! I offer various support packages including maintenance, updates, feature additions, and performance monitoring. I believe in long-term partnerships with my clients.",
  },
];
</script>

<style lang="scss" scoped>
.services {
  background: $color-background;
  color: $color-text;
  min-height: 100vh;
}

.services-hero {
  padding-top: 140px;
  padding-bottom: $space-2xl;
  background: radial-gradient(
    ellipse at top,
    $color-surface 0%,
    $color-background 50%
  );
  position: relative;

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

  &__content {
    text-align: center;
    max-width: 800px;
    margin: 0 auto;
  }

  &__title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    margin-bottom: $space-lg;
    line-height: 1.1;
  }

  &__description {
    font-size: $font-size-lg;
    color: $color-text-light;
    line-height: 1.6;
    margin-bottom: $space-xl;
  }
}

.services-grid {
  padding-bottom: $space-4xl;

  &__content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(500px, 1fr));
    gap: $space-3xl;

    @media (max-width: $breakpoint-tablet) {
      grid-template-columns: 1fr;
      gap: $space-2xl;
    }
  }
}

.service-card {
  background: $color-surface;
  border-radius: $radius-2xl;
  padding: $space-2xl;
  border: 1px solid $color-border;
  position: relative;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-2xl;
    border-color: $color-accent;
  }

  &__header {
    display: flex;
    align-items: center;
    gap: $space-md;
    margin-bottom: $space-md;
  }

  &__number {
    position: absolute;
    top: $space-lg;
    right: $space-lg;
    font-size: $font-size-sm;
    color: $color-accent;
    font-weight: 600;
  }

  &__icon {
    svg {
      stroke: $color-accent;
    }
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
    color: $color-primary;
  }

  &__description {
    color: $color-text-light;
    margin-bottom: $space-lg;
    line-height: 1.6;
  }

  &__features {
    list-style: none;
    margin-bottom: $space-lg;

    li {
      position: relative;
      padding-left: $space-lg;
      margin-bottom: $space-sm;
      color: $color-text-light;

      &::before {
        content: "✦";
        position: absolute;
        left: 0;
        color: $color-accent;
      }
    }
  }

  &__result {
    padding: $space-md;
    background: rgba(239, 195, 202, 0.1);
    border-left: 3px solid $color-accent;
    border-radius: $radius-md;
    font-style: italic;
    color: $color-accent-light;
  }
}

.process {
  padding: $space-4xl 0;
  background: $color-surface;

  &__header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto $space-4xl;
  }

  &__title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: $space-lg;
  }

  &__description {
    font-size: $font-size-lg;
    color: $color-text-light;
    line-height: 1.6;
  }

  &__steps {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $space-2xl;
  }
}

.process-step {
  text-align: center;
  position: relative;

  &__number {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: $gradient-primary;
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: $font-size-xl;
    font-weight: 700;
    margin: 0 auto $space-lg;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: 600;
    margin-bottom: $space-md;
  }

  &__description {
    color: $color-text-light;
    margin-bottom: $space-lg;
    line-height: 1.6;
  }

  &__details {
    list-style: none;
    text-align: left;

    li {
      position: relative;
      padding-left: $space-lg;
      margin-bottom: $space-sm;
      color: $color-text-light;
      font-size: $font-size-sm;

      &::before {
        content: "→";
        position: absolute;
        left: 0;
        color: $color-accent;
      }
    }
  }
}

.faq {
  padding: $space-4xl 0;

  &__header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto $space-4xl;
  }

  &__title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: $space-lg;
  }

  &__description {
    font-size: $font-size-lg;
    color: $color-text-light;
    line-height: 1.6;
  }

  &__list {
    max-width: 800px;
    margin: 0 auto;
  }
}

.faq-item {
  background: $color-surface;
  border-radius: $radius-lg;
  margin-bottom: $space-lg;
  border: 1px solid $color-border;
  overflow: hidden;
  transition: all $transition-base;
  cursor: pointer;

  &:hover {
    border-color: $color-accent;
  }

  &--active {
    border-color: $color-accent;

    .faq-item__question svg {
      transform: rotate(180deg);
    }

    .faq-item__answer {
      max-height: 200px;
      padding: 0 $space-xl $space-lg;
    }
  }

  &__question {
    padding: $space-lg $space-xl;
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-size: $font-size-lg;
      font-weight: 600;
      margin: 0;
    }

    svg {
      stroke: $color-accent;
      transition: transform $transition-base;
    }
  }

  &__answer {
    max-height: 0;
    overflow: hidden;
    transition: all $transition-base;

    p {
      margin: 0;
      color: $color-text-light;
      line-height: 1.6;
    }
  }
}

.services-cta {
  padding: $space-4xl 0;
  background: $gradient-surface;
  text-align: center;

  &__content {
    max-width: 600px;
    margin: 0 auto;
  }

  &__title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: $space-lg;
  }

  &__description {
    font-size: $font-size-lg;
    color: $color-text-light;
    line-height: 1.6;
    margin-bottom: $space-xl;
  }
}
</style> 
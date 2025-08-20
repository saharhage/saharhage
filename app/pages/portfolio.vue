<template>
  <div class="portfolio">
    <!-- Hero Section -->
    <section class="portfolio-hero">
      <div class="container">
        <div class="portfolio-hero__content">
          <h1 class="portfolio-hero__title">
            Selected Projects
            <span class="gradient-text">With Real Impact</span>
          </h1>
          <p class="portfolio-hero__description">
            Every project tells a story of transformation — from concept to
            conversion, idea to execution. Here's how I've helped businesses
            achieve their digital goals.
          </p>
        </div>
      </div>
    </section>

    <!-- Filters -->
    <section class="portfolio-filters">
      <div class="container">
        <div class="filters">
          <button
            v-for="filter in filters"
            :key="filter"
            :class="[
              'filter-btn',
              { 'filter-btn--active': activeFilter === filter },
            ]"
            @click="setActiveFilter(filter)"
          >
            {{ filter }}
          </button>
        </div>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="portfolio-grid">
      <div class="container">
        <div class="portfolio-grid__content">
          <div
            v-for="project in filteredProjects"
            :key="project.id"
            class="project-card"
            @click="openProject(project)"
          >
            <div class="project-card__image">
              <img :src="project.image" :alt="project.title" />
              <div class="project-card__overlay">
                <div class="project-card__info">
                  <h3 class="project-card__title">{{ project.title }}</h3>
                  <p class="project-card__description">
                    {{ project.shortDescription }}
                  </p>
                  <div class="project-card__tags">
                    <span
                      v-for="tag in project.tags"
                      :key="tag"
                      class="project-card__tag"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </div>
                <div class="project-card__action">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Section -->
    <section class="portfolio-stats">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-item__number">{{ stat.number }}</div>
            <div class="stat-item__label">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="portfolio-testimonials">
      <div class="container">
        <div class="testimonials__header">
          <h2 class="testimonials__title">What Clients Say</h2>
          <p class="testimonials__description">
            Real feedback from real projects.
          </p>
        </div>
        <div class="testimonials__grid">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.id"
            class="testimonial-card"
          >
            <div class="testimonial-card__content">
              <div class="testimonial-card__quote">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path
                    d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"
                  />
                  <path
                    d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"
                  />
                </svg>
              </div>
              <p class="testimonial-card__text">{{ testimonial.text }}</p>
              <div class="testimonial-card__author">
                <div class="testimonial-card__avatar">
                  <img :src="testimonial.avatar" :alt="testimonial.name" />
                </div>
                <div class="testimonial-card__details">
                  <h4 class="testimonial-card__name">{{ testimonial.name }}</h4>
                  <p class="testimonial-card__title">{{ testimonial.title }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="portfolio-cta">
      <div class="container">
        <div class="portfolio-cta__content">
          <h2 class="portfolio-cta__title">
            Ready to Create Your Success Story?
          </h2>
          <p class="portfolio-cta__description">
            Let's build something that drives real results for your business.
          </p>
          <button
            @click="openCalendlyPopup"
            class="btn btn--primary btn--large"
          >
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

const { openCalendlyPopup } = useCalendly();

// Meta tags
useHead({
  title: "Portfolio - Sahar Hage | Digital Solutions That Drive Results",
  meta: [
    {
      name: "description",
      content:
        "Explore my portfolio of custom websites, SaaS platforms, and mobile apps that have transformed businesses and driven real results for clients worldwide.",
    },
  ],
});

const activeFilter = ref("All");

const filters = ["All", "Websites", "E-Commerce", "SaaS", "Mobile Apps"];

const setActiveFilter = (filter) => {
  activeFilter.value = filter;
};

const openProject = (project) => {
  // Navigate to individual project page
  navigateTo(`/portfolio/${project.slug}`);
};

const projects = [
  {
    id: 1,
    title: "Hydroshield Arabia",
    shortDescription:
      "Landing page for a UAE trade company, built for credibility and trust.",
    description:
      "A comprehensive landing page for a UAE-based trade company specializing in waterproofing solutions. The project focused on building credibility and trust in an international market.",
    image: "/images/projects/hydroshield.jpg",
    tags: ["Website", "Landing Page", "B2B"],
    category: "Websites",
    slug: "hydroshield-arabia",
    technologies: ["Nuxt.js", "SCSS", "GSAP"],
    results: [
      "45% increase in lead generation",
      "60% improvement in time on page",
      "Professional brand presence established",
    ],
  },
  {
    id: 2,
    title: "Mooodify App Website",
    shortDescription: "Storytelling-driven site for an emotional wellness app.",
    description:
      "A conversion-focused website for an emotional wellness mobile app, designed to connect with young audiences through storytelling and modern design.",
    image: "/images/projects/mooodify.jpg",
    tags: ["Website", "App Marketing", "Wellness"],
    category: "Websites",
    slug: "mooodify-app",
    technologies: ["Vue.js", "Tailwind", "Animation"],
    results: [
      "300% increase in app downloads",
      "85% mobile conversion rate",
      "Featured in app store recommendations",
    ],
  },
  {
    id: 3,
    title: "Bayté Azka",
    shortDescription:
      "Shopify store engineered for conversions, trust, and repeat purchases.",
    description:
      "A comprehensive e-commerce solution built on Shopify, strategically designed to maximize conversions through trust signals, urgency tactics, and optimized user experience.",
    image: "/images/projects/bayte-azka.jpg",
    tags: ["E-Commerce", "Shopify", "Conversion"],
    category: "E-Commerce",
    slug: "bayte-azka",
    technologies: ["Shopify", "Liquid", "JavaScript"],
    results: [
      "200% increase in sales",
      "35% higher average order value",
      "50% reduction in cart abandonment",
    ],
  },
  {
    id: 4,
    title: "TaskFlow SaaS",
    shortDescription: "Project management platform built for growing teams.",
    description:
      "A comprehensive SaaS platform for project management, featuring real-time collaboration, advanced analytics, and seamless integrations.",
    image: "/images/projects/taskflow.jpg",
    tags: ["SaaS", "Dashboard", "Collaboration"],
    category: "SaaS",
    slug: "taskflow-saas",
    technologies: ["Vue.js", "Node.js", "MongoDB"],
    results: [
      "1000+ active users in first month",
      "95% user satisfaction rate",
      "Secured seed funding",
    ],
  },
  {
    id: 5,
    title: "FitTracker Mobile App",
    shortDescription: "Cross-platform fitness app with real-time tracking.",
    description:
      "A comprehensive fitness tracking mobile app with workout planning, nutrition tracking, and social features to keep users motivated.",
    image: "/images/projects/fittracker.jpg",
    tags: ["Mobile App", "Fitness", "React Native"],
    category: "Mobile Apps",
    slug: "fittracker-app",
    technologies: ["React Native", "Firebase", "API Integration"],
    results: [
      "50K+ downloads in 3 months",
      "4.8 star rating on app stores",
      "Featured by Apple & Google",
    ],
  },
  {
    id: 6,
    title: "EcoMarket Platform",
    shortDescription:
      "Sustainable marketplace connecting eco-conscious consumers.",
    description:
      "A multi-vendor marketplace focused on sustainable products, featuring advanced filtering, vendor management, and impact tracking.",
    image: "/images/projects/ecomarket.jpg",
    tags: ["E-Commerce", "Marketplace", "Sustainability"],
    category: "E-Commerce",
    slug: "ecomarket-platform",
    technologies: ["Nuxt.js", "Stripe", "API"],
    results: [
      "150+ vendors onboarded",
      "€500K+ in transactions",
      "Carbon footprint tracking implemented",
    ],
  },
];

const filteredProjects = computed(() => {
  if (activeFilter.value === "All") {
    return projects;
  }
  return projects.filter((project) => project.category === activeFilter.value);
});

const stats = [
  { number: "50+", label: "Projects Completed" },
  { number: "99%", label: "Client Satisfaction" },
  { number: "3x", label: "Average ROI Increase" },
  { number: "24/7", label: "Support Available" },
];

const testimonials = [
  {
    id: 1,
    text: "Sahar transformed our online presence completely. The new website not only looks stunning but has increased our conversions by 45%. His attention to detail and understanding of our business needs was exceptional.",
    name: "Ahmed Al-Rashid",
    title: "CEO, Hydroshield Arabia",
    avatar: "/images/testimonials/ahmed.jpg",
  },
  {
    id: 2,
    text: "Working with Sahar was a game-changer for our app launch. The website he created perfectly captured our brand essence and helped us achieve our download targets 3 months ahead of schedule.",
    name: "Sarah Chen",
    title: "Founder, Mooodify",
    avatar: "/images/testimonials/sarah.jpg",
  },
  {
    id: 3,
    text: "The e-commerce solution Sahar built for us exceeded all expectations. Our sales doubled within the first quarter, and the user experience is absolutely seamless. Highly recommended!",
    name: "Maria Rodriguez",
    title: "Owner, Bayté Azka",
    avatar: "/images/testimonials/maria.jpg",
  },
];
</script>

<style lang="scss" scoped>
.portfolio {
  background: $color-background;
  color: $color-text;
  min-height: 100vh;
}

.portfolio-hero {
  padding-top: 140px;
  padding-bottom: $space-4xl;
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

.portfolio-filters {
  padding: $space-2xl 0;
  background: $color-surface;
}

.filters {
  display: flex;
  justify-content: center;
  gap: $space-md;
  flex-wrap: wrap;
}

.filter-btn {
  padding: $space-sm $space-lg;
  border: 1px solid $color-border;
  background: transparent;
  color: $color-text-light;
  border-radius: $radius-full;
  font-weight: 500;
  transition: all $transition-base;
  cursor: pointer;

  &:hover {
    border-color: $color-accent;
    color: $color-accent;
  }

  &--active {
    background: $color-accent;
    border-color: $color-accent;
    color: white;
  }
}

.portfolio-grid {
  padding: $space-4xl 0;

  &__content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
    gap: $space-2xl;

    @media (max-width: $breakpoint-tablet) {
      grid-template-columns: 1fr;
      gap: $space-xl;
    }
  }
}

.project-card {
  border-radius: $radius-2xl;
  overflow: hidden;
  background: $color-surface;
  border: 1px solid $color-border;
  transition: all $transition-base;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-2xl;
    border-color: $color-accent;

    .project-card__overlay {
      opacity: 1;
    }
  }

  &__image {
    position: relative;
    aspect-ratio: 16/10;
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

  &__overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      135deg,
      rgba(239, 195, 202, 0.9) 0%,
      rgba(218, 171, 181, 0.9) 100%
    );
    opacity: 0;
    transition: opacity $transition-base;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: $space-xl;
  }

  &__info {
    color: white;
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
    margin-bottom: $space-sm;
  }

  &__description {
    margin-bottom: $space-lg;
    opacity: 0.9;
  }

  &__tags {
    display: flex;
    gap: $space-sm;
    flex-wrap: wrap;
  }

  &__tag {
    padding: $space-xs $space-sm;
    background: rgba(255, 255, 255, 0.2);
    border-radius: $radius-sm;
    font-size: $font-size-xs;
    font-weight: 500;
  }

  &__action {
    align-self: flex-end;
    width: 48px;
    height: 48px;
    background: rgba(255, 255, 255, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
}

.portfolio-stats {
  padding: $space-4xl 0;
  background: $color-surface;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: $space-2xl;
  text-align: center;
}

.stat-item {
  &__number {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 800;
    background: $gradient-text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: $space-sm;
  }

  &__label {
    color: $color-text-light;
    font-weight: 500;
  }
}

.portfolio-testimonials {
  padding: $space-4xl 0;

  .testimonials__header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto $space-4xl;
  }

  .testimonials__title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 700;
    margin-bottom: $space-lg;
  }

  .testimonials__description {
    font-size: $font-size-lg;
    color: $color-text-light;
    line-height: 1.6;
  }

  .testimonials__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: $space-2xl;

    @media (max-width: $breakpoint-mobile) {
      grid-template-columns: 1fr;
    }
  }
}

.testimonial-card {
  background: $color-surface;
  border-radius: $radius-2xl;
  padding: $space-2xl;
  border: 1px solid $color-border;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-lg;
    border-color: $color-accent;
  }

  &__quote {
    margin-bottom: $space-lg;

    svg {
      stroke: $color-accent;
    }
  }

  &__text {
    font-size: $font-size-md;
    line-height: 1.6;
    color: $color-text-light;
    margin-bottom: $space-xl;
    font-style: italic;
  }

  &__author {
    display: flex;
    align-items: center;
    gap: $space-md;
  }

  &__avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__name {
    font-weight: 600;
    margin-bottom: $space-xs;
  }

  &__title {
    font-size: $font-size-sm;
    color: $color-text-light;
    margin: 0;
  }
}

.portfolio-cta {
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
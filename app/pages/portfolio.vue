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
            Every project tells a story of transformation - from concept to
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
            v-for="filter in categories"
            :key="filter"
            :class="[
              'filter-btn',
              { 'filter-btn--active': selectedCategory === filter },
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
              <!-- <div class="project-card__overlay">
                <span class="project-card__cta">View Project</span>
              </div> -->
            </div>
            <div class="project-card__content">
              <div class="project-card__tags">
                <span
                  v-for="tech in project.technologies.slice(0, 3)"
                  :key="tech"
                  class="project-card__tag"
                >
                  {{ tech }}
                </span>
              </div>
              <h3 class="project-card__title">{{ project.title }}</h3>
              <a
                v-if="project.liveUrl"
                :href="project.liveUrl"
                target="_blank"
                class="project-card__link"
                >{{ project.liveUrl }}</a
              >
              <p class="project-card__description">{{ project.description }}</p>
              <div class="project-card__results">
                <div
                  v-for="result in project.results.slice(0, 2)"
                  :key="result"
                  class="project-card__result"
                >
                  {{ result }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio Stats -->
    <section class="portfolio-stats">
      <div class="container">
        <div class="stats-grid">
          <div v-for="stat in stats" :key="stat.label" class="stat-item">
            <div class="stat-item__number">{{ stat.number }}</div>
            <div class="stat-item__label">{{ stat.label }}</div>
            <div class="stat-item__description">{{ stat.description }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="portfolio-testimonials">
      <div class="container">
        <h2 class="portfolio-testimonials__title">
          What Clients Say About
          <span class="gradient-text">Working With Me</span>
        </h2>
        <div class="testimonials-grid">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.id"
            class="testimonial-card"
          >
            <div class="testimonial-card__content">
              <div class="testimonial-card__stars">
                <span
                  v-for="star in testimonial.rating"
                  :key="star"
                  class="testimonial-card__star"
                  >★</span
                >
              </div>
              <p class="testimonial-card__text">{{ testimonial.content }}</p>
            </div>
            <div class="testimonial-card__author">
              <!-- <img
                :src="testimonial.avatar"
                :alt="testimonial.name"
                class="testimonial-card__avatar"
              /> -->
              <div class="testimonial-card__info">
                <div class="testimonial-card__name">{{ testimonial.name }}</div>
                <div class="testimonial-card__role">{{ testimonial.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="portfolio-cta">
      <div class="container">
        <div class="portfolio-cta__content">
          <h2 class="portfolio-cta__title">
            Ready to Start Your
            <span class="gradient-text">Next Project</span>?
          </h2>
          <p class="portfolio-cta__description">
            Let's discuss how I can help transform your ideas into reality.
            Every great project starts with a conversation.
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
import { computed } from "vue";

// Use the projects composable
const { filteredProjects, categories, selectedCategory, projectStats } =
  useProjects();

// Use Calendly composable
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

// Set active filter (use selectedCategory from composable)
const setActiveFilter = (filter) => {
  selectedCategory.value = filter;
};

// Open project (navigate to individual project page)
const openProject = (project) => {
  return;
  // Create slug from title
  const slug = project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  navigateTo(`/portfolio/${slug}`);
};

// Stats data (use dynamic stats from composable)
const stats = computed(() => [
  {
    number: `50+`,
    label: "Projects Completed",
    description: "Delivered",
  },
  {
    number: "50+",
    label: "Happy Clients",
    description: "Worldwide",
  },
  {
    number: "6+",
    label: "Years Experience",
    description: "Building",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
    description: "Rate",
  },
]);

// Testimonials data (using actual project clients)
const testimonials = [
  {
    id: 1,
    name: "Sara",
    role: "Co-Founder | MadMindz",
    content:
      "At Madmindz marketing agency, we’ve had the pleasure of working with Sahar on multiple website development projects, and she consistently exceeds expectations. She is highly responsive, detail-oriented, and solution-driven - no challenge ever stands in her way. Sahar always meets deadlines, implements changes efficiently, and ensures a smooth and professional process from start to finish. Her reliability, punctuality, and technical expertise make her an invaluable partner for our agency.",
    avatar: "/images/testimonials/ahmed.jpg",
    rating: 5,
  },
  {
    id: 2,
    name: "Jim T.",
    role: "Co-Founder | Bango Cart",
    content:
      "Working with Sahar was a great experience. She delivered on everything we agreed on, and in a timely manner. Her work is professional and she's always willing to adapt to new ideas. Even after completion of my website, she's ready to help with any questions that may arise. Overall a great web designer with a high skill level and I would definitely recommend her, just like I have already done.",
    avatar: "/images/testimonials/sarah.jpg",
    rating: 5,
  },
  {
    id: 3,
    name: "Lujain T.",
    role: "Founder & CEO | Marra",
    content:
      "Sahar has been incredible to work with! Super reliable, creative, and always gets things done. She did an outstanding job uplifting one of my clients website and I can’t wait to keep working with her on future projects.",
    avatar: "/images/testimonials/maria.jpg",
    rating: 5,
  },
  {
    id: 4,
    name: "Charbel M.",
    role: "Founder & CEO | Rude Studios",
    rating: 5,
    content:
      "I've been looking for a developer for a while and im glad sahar ended up doing my web, she’s flexible, understanding and knows exactly what you need and gets the job done.",
  },
];
</script>

<style lang="scss" scoped>
.portfolio {
  min-height: 100vh;
}

.portfolio-hero {
  padding-top: 140px;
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
}

.portfolio-hero__content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.portfolio-hero__title {
  font-size: clamp($font-size-3xl, 5vw, $font-size-5xl);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: $space-xl;
}

.portfolio-hero__description {
  font-size: $font-size-xl;
  color: $color-text-light;
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;
}

// Filters
.portfolio-filters {
  padding: $space-3xl 0;
  background: $color-background;
}

.filters {
  display: flex;
  justify-content: center;
  gap: $space-md;
  flex-wrap: wrap;
}

.filter-btn {
  padding: $space-sm $space-lg;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-full;
  color: $color-text-light;
  font-weight: 500;
  transition: all $transition-base;
  cursor: pointer;

  &:hover {
    border-color: $color-accent;
    color: $color-accent;
  }

  &--active {
    background: $gradient-primary;
    border-color: $color-accent;
    color: $color-background;
    &:hover {
      color: $color-background !important;
    }
  }
}

// Portfolio Grid
.portfolio-grid {
  padding-bottom: $space-4xl;
  background: $color-background;
}

.portfolio-grid__content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: $space-3xl;

  @media (max-width: $breakpoint-tablet) {
    grid-template-columns: 1fr;
    gap: $space-2xl;
  }
}

.project-card {
  background: $color-surface;
  border-radius: $radius-2xl;
  overflow: hidden;
  transition: all $transition-base;
  cursor: pointer;
  border: 1px solid $color-border;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-2xl;
    border-color: $color-accent;

    .project-card__overlay {
      opacity: 1;
    }
  }
}

.project-card__image {
  position: relative;
  height: auto;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform $transition-base;
  }
}

.project-card__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(239, 195, 202, 0.9) 0%,
    rgba(218, 171, 181, 0.9) 100%
  );
  opacity: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity $transition-base;
}

.project-card__cta {
  color: white;
  font-weight: 600;
  font-size: $font-size-lg;
}

.project-card__content {
  padding: $space-2xl;
}

.project-card__tags {
  display: flex;
  gap: $space-sm;
  margin-bottom: $space-lg;
  flex-wrap: wrap;
}

.project-card__tag {
  padding: $space-xs $space-md;
  background: rgba(239, 195, 202, 0.1);
  border: 1px solid $color-accent;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  color: $color-accent;
  font-weight: 500;
}

.project-card__title {
  font-size: $font-size-2xl;
  font-weight: 700;
  color: $color-primary;
  margin-bottom: 5px;
}

.project-card__link {
  color: $color-accent;
  font-size: $font-size-sm;
  font-weight: 500;
  text-decoration: underline;
  padding-bottom: $space-md;
}
.project-card__link:hover {
  color: $color-text-light;
}

.project-card__description {
  color: $color-text-light;
  line-height: 1.6;
  margin-bottom: $space-lg;
  margin-top: $space-md;
}

.project-card__results {
  display: flex;
  flex-direction: column;
  gap: $space-sm;
}

.project-card__result {
  font-size: $font-size-sm;
  color: $color-success;
  position: relative;
  padding-left: $space-lg;

  &::before {
    content: "✓";
    position: absolute;
    left: 0;
    color: $color-accent;
    font-weight: bold;
  }
}

// Stats
.portfolio-stats {
  padding: $space-4xl 0;
  background: $color-surface;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: $space-3xl;
  text-align: center;
}

.stat-item__number {
  font-size: $font-size-4xl;
  font-weight: 800;
  color: $color-accent;
  margin-bottom: $space-sm;
}

.stat-item__label {
  font-size: $font-size-lg;
  font-weight: 600;
  margin-bottom: $space-xs;
}

.stat-item__description {
  color: $color-text-light;
  font-size: $font-size-sm;
}

// Testimonials
.portfolio-testimonials {
  padding: $space-4xl 0;
  background: $color-background;
}

.portfolio-testimonials__title {
  text-align: center;
  font-size: $font-size-3xl;
  font-weight: 700;
  margin-bottom: $space-2xl;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: $space-3xl;
}

.testimonial-card {
  background: $color-surface;
  padding: $space-2xl;
  border-radius: $radius-2xl;
  border: 1px solid $color-border;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.testimonial-card__stars {
  color: #fbbf24;
  font-size: $font-size-lg;
  margin-bottom: $space-md;
}

.testimonial-card__text {
  color: $color-text-light;
  line-height: 1.6;
  margin-bottom: $space-xl;
  font-style: italic;
}

.testimonial-card__author {
  display: flex;
  align-items: center;
  gap: $space-md;
}

.testimonial-card__avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
}

.testimonial-card__name {
  font-weight: 600;
  margin-bottom: $space-xs;
}

.testimonial-card__role {
  color: $color-text-light;
  font-size: $font-size-sm;
}

// Final CTA
.portfolio-cta {
  padding: $space-4xl 0;
  background: $color-surface;
}

.portfolio-cta__content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.portfolio-cta__title {
  font-size: $font-size-3xl;
  font-weight: 700;
  margin-bottom: $space-xl;
}

.portfolio-cta__description {
  font-size: $font-size-xl;
  color: $color-text-light;
  margin-bottom: $space-3xl;
  line-height: 1.6;
}

.btn--large {
  padding: $space-lg $space-3xl;
  font-size: $font-size-lg;
}
</style> 
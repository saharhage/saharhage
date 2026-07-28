<template>
  <div class="portfolio">
    <!-- Hero Section -->
    <section class="portfolio-hero">
      <div class="container">
        <div class="portfolio-hero__content">
          <p class="portfolio-hero__kicker">Selected work</p>
          <h1 class="portfolio-hero__title">
            Six years,
            <span class="gradient-text">fifty-odd products.</span>
          </h1>
          <p class="portfolio-hero__description">
            Storefronts, platforms, apps, and the occasional rescue job. Some of
            this is client work through Sato Builds. Some of it is ours. A few
            I can't name.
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
    <section ref="projectsSection" class="portfolio-grid">
      <div class="container">
        <!-- Loading State -->
        <div v-if="isLoading" class="loading-state">
          <div class="loading-spinner"></div>
          <p>Loading projects...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="error-state">
          <p>{{ error }}</p>
        </div>

        <!-- Empty State -->
        <div v-else-if="!filteredProjects.length" class="empty-state">
          <p class="empty-state__title">Nothing here yet</p>
          <p class="empty-state__text">
            No projects match that filter. Try another category, or
            <NuxtLink to="/contact">tell me what you're building</NuxtLink>.
          </p>
        </div>

        <!-- Projects Grid -->
        <div v-else class="portfolio-grid__content">
          <div
            v-for="project in filteredProjects"
            :key="project.id"
            :class="[
              'project-card',
              { 'project-card--confidential': project.confidential },
            ]"
            @click="openProject(project)"
          >
            <!-- Card Background Glow -->
            <div class="project-card__glow"></div>

            <!-- Regular Project with Image -->
            <div v-if="!project.confidential" class="project-card__media">
              <div class="project-card__image-container">
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="project-card__image"
                />
                <div class="project-card__image-overlay"></div>
              </div>

              <!-- Floating Elements -->
              <div class="project-card__floating-elements">
                <!-- Country Badge -->
                <div v-if="project.country" class="project-card__country-badge">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 10C21 17 12 23 12 23S3 17 3 10A8 8 0 0 1 12 2A8 8 0 0 1 21 10Z"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                  </svg>
                  {{ project.country }}
                </div>
              </div>
            </div>

            <!-- Confidential Project Header -->
            <div
              v-else
              class="project-card__media project-card__media--confidential"
            >
              <div class="project-card__confidential-visual">
                <div class="project-card__confidential-pattern"></div>
                <div class="project-card__confidential-icon">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M9 12L11 14L15 10"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                  </svg>
                </div>
                <div class="project-card__confidential-label">
                  Confidential Project
                </div>
              </div>

              <!-- Floating Elements for Confidential -->
              <div class="project-card__floating-elements">
                <div
                  v-if="project.country"
                  class="project-card__country-badge project-card__country-badge--confidential"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 10C21 17 12 23 12 23S3 17 3 10A8 8 0 0 1 12 2A8 8 0 0 1 21 10Z"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                  </svg>
                  {{ project.country }}
                </div>
              </div>
            </div>

            <!-- Card Content -->
            <div class="project-card__content">
              <h3 class="project-card__title">{{ project.title }}</h3>

              <p v-if="project.description" class="project-card__description">
                {{ project.description }}
              </p>

              <p class="project-card__meta-line">
                <span v-if="project.country">{{ project.country }}</span>
                <span v-if="project.year">{{ project.year }}</span>
                <span v-if="project.technologies.length">{{
                  project.technologies.slice(0, 3).join(" / ")
                }}</span>
              </p>

              <div class="project-card__foot">
                <a
                  v-if="project.liveUrl && !project.confidential"
                  :href="project.liveUrl"
                  target="_blank"
                  rel="noopener"
                  class="project-card__url"
                  @click.stop
                >
                  {{
                    project.liveUrl
                      .replace(/^https?:\/\//, "")
                      .replace(/^www\./, "")
                      .replace(/\/$/, "")
                  }}
                </a>
                <span v-else class="project-card__url project-card__url--muted">
                  Under NDA
                </span>

                <span class="project-card__arrow" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="portfolio-pagination">
          <button
            @click="enhancedPrevPage"
            :disabled="currentPage === 1"
            class="pagination-btn pagination-btn--prev"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Previous
          </button>

          <div class="pagination-numbers">
            <button
              v-for="page in Math.min(totalPages, 5)"
              :key="page"
              @click="enhancedGoToPage(page)"
              :class="[
                'pagination-btn',
                { 'pagination-btn--active': currentPage === page },
              ]"
            >
              {{ page }}
            </button>
            <span v-if="totalPages > 5" class="pagination-ellipsis">...</span>
          </div>

          <button
            @click="enhancedNextPage"
            :disabled="currentPage === totalPages"
            class="pagination-btn pagination-btn--next"
          >
            Next
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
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

    <!-- Project Modal -->
    <Teleport to="body">
      <div
        v-if="isModalOpen"
        class="project-modal-overlay"
        @click="closeProjectModal"
      >
        <div class="project-modal" @click.stop>
          <!-- Modal Header -->
          <div class="project-modal__header">
            <div class="project-modal__header-content">
              <div class="project-modal__badges">
                <div
                  v-if="selectedProject?.country"
                  class="project-modal__country-badge"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M21 10C21 17 12 23 12 23S3 17 3 10A8 8 0 0 1 12 2A8 8 0 0 1 21 10Z"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="3"
                      stroke="currentColor"
                      stroke-width="2"
                    />
                  </svg>
                  {{ selectedProject?.country }}
                </div>
                <div
                  v-if="selectedProject?.confidential"
                  class="project-modal__confidential-badge"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1Z"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                    <path
                      d="M9 12L11 14L15 10"
                      stroke="currentColor"
                      stroke-width="1.5"
                    />
                  </svg>
                  Confidential
                </div>
              </div>
              <button class="project-modal__close" @click="closeProjectModal">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M6 6L18 18"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>

          <!-- Modal Content -->
          <div
            :class="[
              'project-modal__content',
              {
                'project-modal__content--full-width':
                  selectedProject?.confidential,
              },
            ]"
          >
            <!-- Project Image - Sticky Left Side (only for non-confidential) -->
            <div
              v-if="selectedProject && !selectedProject.confidential"
              class="project-modal__image-section"
            >
              <div class="project-modal__image">
                <img
                  :src="selectedProject.image"
                  :alt="selectedProject.title"
                />
              </div>
            </div>

            <!-- Project Info - Scrollable Right Side (or full width for confidential) -->
            <div class="project-modal__info">
              <div class="project-modal__tech-stack">
                <div
                  v-for="tech in selectedProject?.technologies"
                  :key="tech"
                  class="project-modal__tech-pill"
                >
                  {{ tech }}
                </div>
              </div>

              <h2 class="project-modal__title">{{ selectedProject?.title }}</h2>

              <a
                v-if="
                  selectedProject?.liveUrl && !selectedProject?.confidential
                "
                :href="selectedProject.liveUrl"
                target="_blank"
                class="project-modal__url"
                @click.stop
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 13V19A2 2 0 0 1 16 21H5A2 2 0 0 1 3 19V8A2 2 0 0 1 5 6H11"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                  <path d="M15 3H21V9" stroke="currentColor" stroke-width="2" />
                  <path
                    d="M10 14L21 3"
                    stroke="currentColor"
                    stroke-width="2"
                  />
                </svg>
                <span>{{
                  selectedProject?.liveUrl
                    ?.replace(/^https?:\/\//, "")
                    .replace(/\/$/, "")
                }}</span>
              </a>

              <p class="project-modal__description">
                {{ selectedProject?.description }}
              </p>

              <div
                v-if="selectedProject?.results?.length"
                class="project-modal__results"
              >
                <h3 class="project-modal__results-title">
                  Key Results & Impact
                </h3>
                <div class="project-modal__results-list">
                  <div
                    v-for="result in selectedProject.results"
                    :key="result"
                    class="project-modal__result-item"
                  >
                    <div class="project-modal__result-icon">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M20 6L9 17L4 12"
                          stroke="currentColor"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                    <span>{{ result }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from "vue";

// Use the projects composable
const {
  filteredProjects,
  categories,
  selectedCategory,
  projectStats,
  isLoading,
  error,
  currentPage,
  totalPages,
  goToPage,
  nextPage,
  prevPage,
} = useProjects();

// Modal state
const selectedProject = ref(null);
const isModalOpen = ref(false);

// Projects section ref for scrolling
const projectsSection = ref(null);

// Booking popup (cal.com)
const { openCalendlyPopup } = useCalendly();

// Meta tags
useHead({
  title: "Selected work - Sahar Hage",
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

// Modal methods
const openProjectModal = (project) => {
  selectedProject.value = project;
  isModalOpen.value = true;
  // Prevent body scroll when modal is open
  document.body.style.overflow = "hidden";
};

const closeProjectModal = () => {
  isModalOpen.value = false;
  selectedProject.value = null;
  // Restore body scroll
  document.body.style.overflow = "auto";
};

// Open project (now opens modal)
const openProject = (project) => {
  openProjectModal(project);
};

// Close modal on escape key
const handleKeydown = (event) => {
  if (event.key === "Escape" && isModalOpen.value) {
    closeProjectModal();
  }
};

// Add event listener for escape key
onMounted(() => {
  document.addEventListener("keydown", handleKeydown);
});

onUnmounted(() => {
  document.removeEventListener("keydown", handleKeydown);
  // Ensure body scroll is restored
  document.body.style.overflow = "auto";
});

// Scroll to projects section function
const scrollToProjects = () => {
  if (projectsSection.value) {
    projectsSection.value.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

// Enhanced pagination methods with scroll to projects
const enhancedGoToPage = (page) => {
  goToPage(page);
  scrollToProjects();
};

const enhancedNextPage = () => {
  nextPage();
  scrollToProjects();
};

const enhancedPrevPage = () => {
  prevPage();
  scrollToProjects();
};

// Stats data (use dynamic stats from composable)
const stats = computed(() => [
  {
    id: 1,
    number: "6",
    label: "Years building",
    description: "Shipping products since 2019",
  },
  {
    id: 2,
    number: "50+",
    label: "Products shipped",
    description: "Storefronts, platforms, apps",
  },
  {
    id: 3,
    number: "3",
    label: "Companies co-founded",
    description: "Sato Builds, Bayté Azka, treatd",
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
  max-width: 1000px;
}

.portfolio-hero__title {
  font-size: clamp($font-size-3xl, 5vw, $font-size-5xl);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: $space-xl;
}

.portfolio-hero__description {
  max-width: $measure-prose;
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
  justify-content: flex-start;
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

// Loading and Error States
.portfolio-hero__kicker {
  font-size: $font-size-sm;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: $color-text-lighter;
  margin-bottom: $space-lg;
}

.empty-state {
  padding: $space-4xl 0;
  border-top: 1px solid $color-border;
  border-bottom: 1px solid $color-border;
}

.empty-state__title {
  font-family: $font-family-display;
  font-size: $font-size-3xl;
  margin-bottom: $space-sm;
}

.empty-state__text {
  color: $color-text-light;
  max-width: $measure-prose;

  a {
    color: $color-accent;
  }
}

.loading-state,
.error-state {
  text-align: center;
  padding: $space-4xl 0;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid $color-border;
  border-top: 3px solid $color-accent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto $space-lg;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.error-state p {
  color: #ef4444;
  font-size: $font-size-lg;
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

// Modern Project Card Design
.project-card {
  position: relative;
  background: rgba(255, 255, 255, 0.02);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(239, 195, 202, 0.1);
  border-radius: 24px;
  overflow: hidden;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;

  // Glassmorphism effect
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(239, 195, 202, 0.3),
      transparent
    );
  }

  &:hover {
    transform: translateY(-12px) scale(1.02);
    border-color: rgba(239, 195, 202, 0.3);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25),
      0 0 0 1px rgba(239, 195, 202, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);

    .project-card__glow {
      opacity: 1;
      transform: scale(1.1);
    }

    .project-card__image {
      transform: scale(1.05);
    }

    .project-card__floating-elements {
      transform: translateY(-4px);
    }
  }

  // Remove expanded state styles since we're using modal
}

// Background Glow Effect
.project-card__glow {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(239, 195, 202, 0.1) 0%,
    transparent 70%
  );
  opacity: 0;
  transition: all 0.6s ease;
  pointer-events: none;
  z-index: 0;
}

// Media Section (Image or Confidential Visual)
.project-card__media {
  position: relative;
  height: 320px; // Increased from 240px to show more of the website images
  overflow: hidden;
  z-index: 1;

  &--confidential {
    background: linear-gradient(
      135deg,
      rgba(239, 195, 202, 0.05) 0%,
      rgba(218, 171, 181, 0.02) 100%
    );
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.project-card__image-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 20px 20px 0 0;
}

.project-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card__image-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.1) 100%);
}

// Floating Elements
.project-card__floating-elements {
  position: absolute;
  top: $space-lg;
  left: $space-lg;
  right: $space-lg;
  display: flex;
  justify-content: flex-end; // Move country badge to the right
  align-items: flex-start;
  transition: transform 0.3s ease;
  z-index: 2;
}

.project-card__country-badge {
  display: flex;
  align-items: center;
  gap: $space-xs;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(20px);
  color: white;
  padding: $space-xs $space-sm;
  border-radius: $radius-full;
  font-size: $font-size-xs;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.1);

  svg {
    opacity: 0.8;
  }

  &--confidential {
    background: rgba(239, 195, 202, 0.1);
    color: $color-accent;
    border: 1px solid rgba(239, 195, 202, 0.2);
    backdrop-filter: blur(10px);
  }
}

// Removed status indicator styles since we're not using them

// Confidential Visual
.project-card__confidential-visual {
  text-align: center;
  position: relative;
}

.project-card__confidential-pattern {
  position: absolute;
  inset: -20px;
  background: radial-gradient(
      circle at 20% 50%,
      rgba(239, 195, 202, 0.1) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 50%,
      rgba(218, 171, 181, 0.1) 0%,
      transparent 50%
    );
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.project-card__confidential-icon {
  color: $color-accent;
  margin-bottom: $space-md;
  position: relative;
  z-index: 1;
}

.project-card__confidential-label {
  font-weight: 600;
  color: $color-accent;
  font-size: $font-size-lg;
  position: relative;
  z-index: 1;
}

// Card Content
.project-card__content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: $space-xl;
  position: relative;
  z-index: 1;
}

.project-card__header {
  margin-bottom: $space-lg;
}

.project-card__description {
  color: $color-text-light;
  font-size: $font-size-md;
  line-height: $line-height-relaxed;
  margin-bottom: $space-lg;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.project-card__meta-line {
  font-size: $font-size-sm;
  color: $color-text-lighter;
  margin-bottom: $space-lg;

  span + span::before {
    content: " · ";
    opacity: 0.5;
  }
}

.project-card__foot {
  margin-top: auto;
  padding-top: $space-lg;
  border-top: 1px solid $color-border;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $space-md;
}

.project-card__url {
  color: $color-accent;
  font-size: $font-size-sm;
  text-decoration: none;
  word-break: break-all;

  &:hover { text-decoration: underline; }

  &--muted {
    color: $color-text-lighter;
    font-style: italic;
  }
}

.project-card__arrow {
  color: $color-text-lighter;
  display: inline-flex;
  flex-shrink: 0;
  transition: transform $transition-base $ease-out, color $transition-base;
}

.project-card:hover .project-card__arrow {
  color: $color-accent;
  transform: translate(3px, -3px);
}

.project-card__title {
  font-size: $font-size-2xl;
  font-weight: 700;
  color: $color-primary;
  margin-bottom: $space-md;
  line-height: 1.3;
}

.project-card__url {
  display: inline-flex;
  align-items: center;
  gap: $space-sm;
  color: $color-accent;
  font-size: $font-size-sm;
  font-weight: 500;
  text-decoration: none;
  padding: $space-sm $space-md;
  background: rgba(239, 195, 202, 0.05);
  border: 1px solid rgba(239, 195, 202, 0.1);
  border-radius: $radius-lg;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(239, 195, 202, 0.1);
    border-color: rgba(239, 195, 202, 0.3);
    transform: translateY(-2px);
  }

  svg {
    opacity: 0.7;
  }
}

// View More Indicator
.project-card__view-more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $space-sm;
  margin-top: $space-lg;
  padding-top: $space-lg;
  border-top: 1px solid rgba(239, 195, 202, 0.1);
  color: $color-accent;
  font-size: $font-size-sm;
  font-weight: 500;
  opacity: 0.7;
  transition: all 0.3s ease;

  svg {
    transition: transform 0.3s ease;
  }

  .project-card:hover & {
    opacity: 1;
    transform: translateY(-2px);

    svg {
      transform: translateX(2px);
    }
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

// Pagination Styles
.portfolio-pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: $space-lg;
  margin-top: $space-3xl;
  padding-top: $space-2xl;
  border-top: 1px solid $color-border;
}

.pagination-numbers {
  display: flex;
  gap: $space-sm;
  align-items: center;
}

.pagination-btn {
  padding: $space-sm $space-lg;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  color: $color-text-light;
  font-weight: 500;
  transition: all $transition-base;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: $space-sm;

  &:hover:not(:disabled) {
    border-color: $color-accent;
    color: $color-accent;
    background: rgba(239, 195, 202, 0.05);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &--active {
    background: $gradient-primary;
    border-color: $color-accent;
    color: $color-background;

    &:hover {
      color: $color-background !important;
    }
  }

  &--prev,
  &--next {
    padding: $space-sm $space-lg;
  }
}

.pagination-ellipsis {
  color: $color-text-light;
  padding: 0 $space-sm;
}

@media (max-width: $breakpoint-tablet) {
  .portfolio-pagination {
    flex-direction: column;
    gap: $space-md;
  }

  .pagination-numbers {
    order: -1;
  }
}

// Project Modal Styles
.project-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: $z-modal;
  padding: $space-lg;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.project-modal {
  background: rgba(30, 30, 30, 0.95);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(239, 195, 202, 0.2);
  border-radius: 24px;
  max-width: 900px;
  width: 100%;
  max-height: 90vh;
  overflow: hidden;
  animation: slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5),
    0 0 0 1px rgba(239, 195, 202, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);

  @media (max-width: $breakpoint-tablet) {
    margin: $space-md;
    max-height: calc(100vh - #{$space-md * 2});
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(32px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.project-modal__header {
  padding: $space-xl;
  border-bottom: 1px solid rgba(239, 195, 202, 0.1);
}

.project-modal__header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.project-modal__badges {
  display: flex;
  gap: $space-md;
}

.project-modal__country-badge,
.project-modal__confidential-badge {
  display: flex;
  align-items: center;
  gap: $space-xs;
  background: rgba(239, 195, 202, 0.1);
  color: $color-accent;
  padding: $space-xs $space-md;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 600;
  border: 1px solid rgba(239, 195, 202, 0.2);

  svg {
    opacity: 0.8;
  }
}

.project-modal__close {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: $color-text-light;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: rgba(239, 195, 202, 0.1);
    border-color: rgba(239, 195, 202, 0.3);
    color: $color-accent;
    transform: scale(1.1);
  }
}

.project-modal__content {
  display: flex;
  gap: $space-3xl;
  padding: $space-3xl;
  max-height: calc(90vh - 120px);
  min-height: 0; // Important for flex children to be scrollable

  &--full-width {
    // For confidential projects without images
    .project-modal__info {
      max-width: 800px; // Limit width for better readability
      margin: 0 auto; // Center the content
    }
  }

  @media (max-width: $breakpoint-tablet) {
    flex-direction: column;
    gap: $space-2xl;
    padding: $space-2xl;
    overflow-y: auto;

    &--full-width {
      .project-modal__info {
        max-width: none;
        margin: 0;
      }
    }
  }
}

.project-modal__image-section {
  flex: 0 0 45%; // Fixed width for image section
  position: sticky;
  top: 0;
  height: fit-content;

  @media (max-width: $breakpoint-tablet) {
    position: static;
    flex: none;
  }
}

.project-modal__image {
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 16/10;
  width: 100%;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.project-modal__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $space-lg;
  overflow-y: auto;
  padding-right: $space-sm; // Add some padding for the scrollbar

  @media (max-width: $breakpoint-tablet) {
    overflow-y: visible;
    padding-right: 0;
  }
}

.project-modal__tech-stack {
  display: flex;
  gap: $space-sm;
  flex-wrap: wrap;
}

.project-modal__tech-pill {
  background: rgba(239, 195, 202, 0.1);
  color: $color-accent;
  padding: $space-xs $space-md;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 600;
  border: 1px solid rgba(239, 195, 202, 0.2);
}

.project-modal__title {
  font-size: $font-size-3xl;
  font-weight: 700;
  color: $color-primary;
  line-height: 1.2;
  margin: 0;
}

.project-modal__url {
  display: inline-flex;
  align-items: center;
  gap: $space-sm;
  color: $color-accent;
  font-size: $font-size-md;
  font-weight: 500;
  text-decoration: none;
  padding: $space-md $space-lg;
  background: rgba(239, 195, 202, 0.05);
  border: 1px solid rgba(239, 195, 202, 0.1);
  border-radius: $radius-lg;
  transition: all 0.3s ease;
  align-self: flex-start;

  &:hover {
    background: rgba(239, 195, 202, 0.1);
    border-color: rgba(239, 195, 202, 0.3);
    transform: translateY(-2px);
  }

  svg {
    opacity: 0.7;
  }
}

.project-modal__description {
  color: $color-text-light;
  line-height: 1.7;
  font-size: $font-size-lg;
  margin: 0;
}

.project-modal__results {
  margin-top: $space-lg;
}

.project-modal__results-title {
  font-size: $font-size-xl;
  font-weight: 600;
  color: $color-primary;
  margin-bottom: $space-lg;
}

.project-modal__results-list {
  display: flex;
  flex-direction: column;
  gap: $space-lg;
}

.project-modal__result-item {
  display: flex;
  align-items: flex-start;
  gap: $space-md;
  color: $color-text-light;
  line-height: 1.6;
  font-size: $font-size-md;
}

.project-modal__result-icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
}

// Custom scrollbar for modal content
.project-modal__content::-webkit-scrollbar,
.project-modal__info::-webkit-scrollbar {
  width: 6px;
}

.project-modal__content::-webkit-scrollbar-track,
.project-modal__info::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.05);
  border-radius: 3px;
}

.project-modal__content::-webkit-scrollbar-thumb,
.project-modal__info::-webkit-scrollbar-thumb {
  background: rgba(239, 195, 202, 0.3);
  border-radius: 3px;

  &:hover {
    background: rgba(239, 195, 202, 0.5);
  }
}
</style> 
<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero section">
      <div class="container">
        <div class="about-hero__content">
          <div class="about-hero__text">
            <h1 class="about-hero__title">
              What founders told me
              <span class="gradient-text">once they stopped being polite</span>.
            </h1>
            <p class="about-hero__subtitle">
              Sato Builds didn't start with a business plan. It started with a
              sentence I kept hearing in first meetings, from people who had
              already been burned.
            </p>
          </div>
          <div class="about-hero__image">
            <div class="profile-card">
              <div class="profile-card__image">
                <div class="profile-placeholder">
                  <img
                    src="~/assets/images/sahar-avatar.JPG"
                    alt="Sahar Hage"
                  />
                </div>
              </div>
              <div class="profile-card__content">
                <h3 class="profile-card__name">Sahar Hage</h3>
                <p class="profile-card__title">
                  Technical Co-founder & Partner
                </p>
                <div class="profile-card__location">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  Working Globally
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Story Section -->
    <section class="story section">
      <div class="container">
        <div class="story__content">
          <h2 class="story__title">
            From building for others to
            <span class="gradient-text">building my own</span>
          </h2>

          <div class="story__timeline">
            <div
              class="timeline-item"
              v-for="milestone in timeline"
              :key="milestone.id"
            >
              <div class="timeline-item__marker">
                <div class="timeline-item__dot"></div>
                <div class="timeline-item__line"></div>
              </div>
              <div class="timeline-item__content">
                <div class="timeline-item__year">{{ milestone.year }}</div>
                <h3 class="timeline-item__title">{{ milestone.title }}</h3>
                <p class="timeline-item__description">
                  {{ milestone.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Philosophy Section -->
    <section class="philosophy section">
      <div class="container">
        <div class="philosophy__content">
          <div class="philosophy__text">
            <h2 class="philosophy__title">
              "We don't trust developers
              <span class="gradient-text">anymore."</span>
            </h2>
            <div class="philosophy__description">
              <p>
                For six years I was the person founders called when something
                needed building. Around fifty products: storefronts, platforms,
                apps, and a fair number of rescue jobs.
              </p>
              <p>
                Somewhere in year four I noticed the conversations had started
                opening the same way. Not with what they wanted to build. With
                what had already gone wrong.
              </p>
              <ul class="philosophy__list">
                <li>The last agency left mid-build</li>
                <li>The site broke after two months and nobody picked up</li>
                <li>
                  There's an app live right now that no one has supported in a
                  year
                </li>
              </ul>
              <p>
                Eventually one of them said it plainly:
                <strong>we don't trust developers anymore</strong>. Once I'd
                heard it, I couldn't stop hearing it. It was underneath almost
                every brief.
              </p>
              <p>
                Here's the part that turned it into a company. Those same
                founders trusted me. They trusted Tony. Someone would finish
                describing being burned twice and then hand us the whole thing
                without hesitating.
              </p>
              <p>
                The trust hadn't gone anywhere. It just had nowhere to go. Every
                founder had a person they trusted and no company they trusted,
                and those were never the same thing.
              </p>
              <p>
                So we built somewhere to put it. Sato Builds is Tony and me,
                formalised. The same working relationship those founders already
                had with us, made into something that can take on more of them
                and still be there in month seven.
              </p>
              <p>
                We've done it twice more since. Bayté Azka in 2024, a home
                gadgets brand we run end to end. treatd this year, a booking
                marketplace for Lebanese self-care. Building for ourselves keeps
                us honest about what we ask clients to live with.
              </p>
              <p>
                I still take client work. I just don't hand anything over and
                disappear. I spent six years cleaning up after people who did.
              </p>
            </div>
          </div>
          <div class="philosophy__visual">
            <div class="mindset-cards">
              <div class="mindset-card">
                <h4 class="mindset-card__title">We stay</h4>
                <p class="mindset-card__description">
                  The relationship is designed around month seven, not launch
                  week.
                </p>
              </div>
              <div class="mindset-card">
                <h4 class="mindset-card__title">You own everything</h4>
                <p class="mindset-card__description">
                  Your code, your repositories, your accounts, your
                  infrastructure. No hostage situations.
                </p>
              </div>
              <div class="mindset-card">
                <h4 class="mindset-card__title">
                  Nothing gets thrown over a wall
                </h4>
                <p class="mindset-card__description">
                  No handover document standing in for a person who understands
                  the system.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Skills & Experience -->
    <section class="skills section">
      <div class="container">
        <div class="skills__content">
          <h2 class="skills__title">
            Technical Excellence Meets
            <span class="gradient-text">Business Acumen</span>
          </h2>

          <div class="skills__grid">
            <div class="skill-category">
              <h3 class="skill-category__title">Frontend Mastery</h3>
              <div class="skill-tags">
                <span
                  class="skill-tag"
                  v-for="skill in frontendSkills"
                  :key="skill"
                  >{{ skill }}</span
                >
              </div>
            </div>

            <div class="skill-category">
              <h3 class="skill-category__title">Backend Expertise</h3>
              <div class="skill-tags">
                <span
                  class="skill-tag"
                  v-for="skill in backendSkills"
                  :key="skill"
                  >{{ skill }}</span
                >
              </div>
            </div>

            <div class="skill-category">
              <h3 class="skill-category__title">Business Tools</h3>
              <div class="skill-tags">
                <span
                  class="skill-tag"
                  v-for="skill in businessSkills"
                  :key="skill"
                  >{{ skill }}</span
                >
              </div>
            </div>

            <div class="skill-category">
              <h3 class="skill-category__title">Growth & Analytics</h3>
              <div class="skill-tags">
                <span
                  class="skill-tag"
                  v-for="skill in analyticsSkills"
                  :key="skill"
                  >{{ skill }}</span
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience Stats -->
    <section class="experience section">
      <div class="container">
        <div class="experience__content">
          <h2 class="experience__title">
            Results That Speak for
            <span class="gradient-text">Themselves</span>
          </h2>

          <div class="stats-grid">
            <div class="stat-item" v-for="stat in stats" :key="stat.id">
              <div class="stat-item__number">{{ stat.number }}</div>
              <div class="stat-item__label">{{ stat.label }}</div>
              <div class="stat-item__description">{{ stat.description }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="about-cta section">
      <div class="container">
        <div class="about-cta__content">
          <h2 class="about-cta__title">
            Ready to Build Something
            <span class="gradient-text">Extraordinary?</span>
          </h2>
          <p class="about-cta__description">
            Let's combine your vision with my experience to create digital
            solutions that don't just work, but keep working.
          </p>
          <div class="about-cta__buttons">
            <button @click="openCalendlyPopup" class="btn btn--primary">
              Let's Talk Strategy
            </button>
            <NuxtLink to="/portfolio" class="btn btn--secondary">
              See My Work
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const { openCalendlyPopup } = useCalendly();

// Register GSAP plugins
if (process.client) {
  gsap.registerPlugin(ScrollTrigger);
}

// Meta tags
useHead({
  title: "The story - Sahar Hage, Sato Builds",
  meta: [
    {
      name: "description",
      content:
        "Technical co-founder of Sato Builds, Bayté Azka, and treatd. Six years building products for other founders, now building my own.",
    },
  ],
});

// Timeline data
const timeline = ref([
  {
    id: 1,
    year: "2019",
    title: "Started building",
    description:
      "First development work. Learning the craft on other people's problems.",
  },
  {
    id: 2,
    year: "2022",
    title: "Fifty products in",
    description:
      "Freelance work at full pace: e-commerce, platforms, performance and conversion work. Enough volume to start seeing the same failure repeat.",
  },
  {
    id: 3,
    year: "2024",
    title: "Bayté Azka",
    description:
      "Co-founded a DTC brand for smart home gadgets with Tony. Sourcing, storefront, paid acquisition, retention. All of it in-house.",
  },
  {
    id: 4,
    year: "2025",
    title: "Sato Builds",
    description:
      "Co-founded the studio to be the long-term tech partner I kept watching clients not have. Build, then stay.",
  },
  {
    id: 5,
    year: "2026",
    title: "treatd",
    description:
      "A two-sided self-care booking marketplace for Lebanon. Zero commission on bookings, because studios pay a flat subscription instead. Entering Beirut and Metn.",
  },
]);

// Skills data
const frontendSkills = ref([
  "Vue.js",
  "Nuxt.js",
  "React",
  "TypeScript",
  "GSAP",
  "Three.js",
  "SCSS/Sass",
  "Tailwind CSS",
]);

const backendSkills = ref([
  "Node.js",
  "Express",
  "Laravel",
  "PHP",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Redis",
]);

const businessSkills = ref([
  "Shopify",
  "WooCommerce",
  "Stripe",
  "PayPal",
  "Mailchimp",
  "Zapier",
  "Airtable",
  "Notion",
  "Klaviyo",
  "Figma",
]);

const analyticsSkills = ref([
  "Google Analytics",
  "Google Tag Manager",
  "Facebook Pixel",
  "Hotjar",
  "Mixpanel",
  "Conversion Optimization",
  "Meta Ads Manager ",
]);

// Stats data
const stats = ref([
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

onMounted(() => {
  // Respect the OS reduce-motion setting: skip scroll animation entirely.
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  if (process.client) {
    // Hero animations
    gsap.from(".about-hero__title", {
      duration: 1,
      y: 50,
      opacity: 1,
      ease: "power3.out",
    });

    gsap.from(".about-hero__subtitle", {
      duration: 0.8,
      y: 30,
      opacity: 1,
      ease: "power3.out",
      delay: 0.3,
    });

    gsap.from(".profile-card", {
      duration: 1,
      scale: 0.8,
      opacity: 1,
      ease: "back.out(1.7)",
      delay: 0.5,
    });

    // Timeline animations
    gsap.from(".timeline-item", {
      scrollTrigger: {
        trigger: ".story",
        start: "top 80%",
      },
      duration: 0.6,
      x: -50,
      opacity: 1,
      stagger: 0.2,
      ease: "power3.out",
    });

    // Mindset cards animation
    gsap.from(".mindset-card", {
      scrollTrigger: {
        trigger: ".philosophy",
        start: "top 80%",
      },
      duration: 0.8,
      y: 30,
      opacity: 1,
      stagger: 0.15,
      ease: "back.out(1.7)",
    });

    // Skills animation
    gsap.from(".skill-category", {
      scrollTrigger: {
        trigger: ".skills",
        start: "top 80%",
      },
      duration: 0.6,
      y: 30,
      opacity: 1,
      stagger: 0.1,
      ease: "power3.out",
    });

    // Stats animation
    gsap.from(".stat-item", {
      scrollTrigger: {
        trigger: ".experience",
        start: "top 80%",
      },
      duration: 0.8,
      scale: 0.8,
      opacity: 1,
      stagger: 0.1,
      ease: "back.out(1.7)",
    });
  }
});
</script>

<style lang="scss" scoped>
// About Hero
.about-hero {
  padding-top: 140px;
  background: linear-gradient(
    135deg,
    $color-background 0%,
    $color-surface 100%
  );
}

.about-hero__content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: $space-4xl;
  align-items: center;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
    gap: $space-3xl;
    text-align: center;
  }
}

.about-hero__title {
  font-size: clamp($font-size-4xl, 5vw, $font-size-6xl);
  line-height: 1.1;
  margin-bottom: $space-xl;
}

.about-hero__subtitle {
  font-size: $font-size-xl;
  color: $color-text-light;
  line-height: 1.6;
  max-width: 90%;

  @media (max-width: $breakpoint-desktop) {
    max-width: 100%;
  }
}

// Profile Card
.profile-card {
  background: $color-background;
  border-radius: $radius-2xl;
  padding: $space-2xl;
  box-shadow: $shadow-xl;
  border: 1px solid $color-border;
  text-align: center;
  max-width: 300px;
  margin: 0 auto;
}

.profile-card__image {
  margin-bottom: $space-lg;
}

.profile-placeholder {
  width: 120px;
  height: 120px;
  background: $color-surface;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  color: $color-text-lighter;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }
}

.profile-card__name {
  font-size: $font-size-2xl;
  font-weight: 700;
  margin-bottom: $space-sm;
}

.profile-card__title {
  color: $color-text-light;
  margin-bottom: $space-md;
}

.profile-card__location {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: $space-sm;
  color: $color-text-lighter;
  font-size: $font-size-sm;

  svg {
    width: 16px;
    height: 16px;
  }
}

// Story Section
.story {
  background: $color-background;
}

.story__title {
  text-align: center;
  margin-bottom: $space-4xl;
}

.story__timeline {
  max-width: 800px;
  margin: 0 auto;
}

.timeline-item {
  display: flex;
  gap: $space-2xl;
  margin-bottom: $space-3xl;

  &:last-child {
    .timeline-item__line {
      display: none;
    }
  }

  @media (max-width: $breakpoint-tablet) {
    gap: $space-lg;
  }
}

.timeline-item__marker {
  position: relative;
  flex-shrink: 0;
}

.timeline-item__dot {
  width: 20px;
  height: 20px;
  background: $gradient-primary;
  border-radius: 50%;
  position: relative;
  z-index: 2;
}

.timeline-item__line {
  position: absolute;
  left: 50%;
  top: 20px;
  width: 2px;
  height: 60px;
  background: $color-border;
  transform: translateX(-50%);
}

.timeline-item__content {
  flex: 1;
}

.timeline-item__year {
  font-size: $font-size-sm;
  font-weight: 600;
  color: $color-accent;
  margin-bottom: $space-sm;
}

.timeline-item__title {
  font-size: $font-size-xl;
  font-weight: 600;
  margin-bottom: $space-sm;
}

.timeline-item__description {
  color: $color-text-light;
  line-height: 1.6;
}

// Philosophy Section
.philosophy {
  background: $color-surface;
}

.philosophy__content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: $space-4xl;
  align-items: center;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
    gap: $space-3xl;
  }
}

.philosophy__title {
  margin-bottom: $space-xl;
}

.philosophy__description {
  p {
    margin-bottom: $space-lg;
    font-size: $font-size-lg;
    line-height: 1.7;

    strong {
      color: $color-text;
      font-weight: 600;
    }
  }
}

.philosophy__list {
  list-style: none;
  margin: $space-xl 0;

  li {
    position: relative;
    padding-left: $space-xl;
    margin-bottom: $space-md;
    color: $color-text-light;
    font-size: $font-size-lg;

    &::before {
      content: "→";
      position: absolute;
      left: 0;
      color: $color-accent;
      font-weight: bold;
    }
  }
}

.mindset-cards {
  display: flex;
  flex-direction: column;
  gap: $space-lg;
}

.mindset-card {
  background: $color-background;
  padding: $space-xl;
  border-radius: $radius-xl;
  border: 1px solid $color-border;
  text-align: center;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-4px);
    box-shadow: $shadow-lg;
  }
}

.mindset-card__icon {
  font-size: $font-size-3xl;
  margin-bottom: $space-md;
}

.mindset-card__title {
  font-size: $font-size-lg;
  font-weight: 600;
  margin-bottom: $space-sm;
}

.mindset-card__description {
  color: $color-text-light;
  font-size: $font-size-sm;
}

// Skills Section
.skills {
  background: $color-background;
}

.skills__title {
  text-align: center;
  margin-bottom: $space-4xl;
}

.skills__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $space-2xl;
}

.skill-category__title {
  font-size: $font-size-xl;
  font-weight: 600;
  margin-bottom: $space-lg;
  color: $color-text;
}

.skill-tags {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
}

.skill-tag {
  background: $color-surface;
  color: $color-text-light;
  padding: $space-sm $space-md;
  border-radius: $radius-full;
  font-size: $font-size-sm;
  font-weight: 500;
  border: 1px solid $color-border;
  transition: all $transition-base;

  &:hover {
    background: $color-accent;
    color: white;
    border-color: $color-accent;
    transform: translateY(-2px);
  }
}

// Experience Section
.experience {
  background: $color-surface;
}

.experience__title {
  text-align: center;
  margin-bottom: $space-4xl;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: $space-2xl;
}

.stat-item {
  text-align: center;
  background: $color-background;
  padding: $space-3xl $space-xl;
  border-radius: $radius-2xl;
  border: 1px solid $color-border;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-xl;
  }
}

.stat-item__number {
  font-family: $font-family-display;
  font-size: $font-size-5xl;
  font-weight: 700;
  color: $color-accent;
  margin-bottom: $space-md;
}

.stat-item__label {
  font-size: $font-size-lg;
  font-weight: 600;
  color: $color-text;
  margin-bottom: $space-sm;
}

.stat-item__description {
  color: $color-text-light;
  font-size: $font-size-sm;
}

// About CTA
.about-cta {
  background: $color-background;
  text-align: center;
}

.about-cta__content {
  max-width: 600px;
  margin: 0 auto;
}

.about-cta__title {
  margin-bottom: $space-xl;
}

.about-cta__description {
  font-size: $font-size-xl;
  color: $color-text-light;
  margin-bottom: $space-3xl;
  line-height: 1.6;
}

.about-cta__buttons {
  display: flex;
  gap: $space-lg;
  justify-content: center;
  flex-wrap: wrap;

  @media (max-width: $breakpoint-mobile) {
    flex-direction: column;
    align-items: center;
  }
}
</style> 
<template>
  <section id="ventures" class="ventures section">
    <div class="container">
      <div class="ventures__header">
        <h2 class="ventures__title">What we're building</h2>
        <p class="ventures__deck">
          Tony and I run all three. Building for ourselves is what keeps us honest
          about what we ask clients to live with.
        </p>
      </div>

      <div class="ventures__grid">
        <article
          v-for="venture in ventures"
          :key="venture.name"
          class="venture-card"
        >
          <header class="venture-card__header">
            <span class="venture-card__logo-slot">
            <img
              :src="venture.logo"
              :alt="venture.name"
              class="venture-card__logo"
              :style="{ height: venture.logoHeight }"
              loading="lazy"
              decoding="async"
            />
            </span>
            <p class="venture-card__meta">{{ venture.meta }}</p>
          </header>

          <div class="venture-card__body">
            <p v-for="(para, i) in venture.body" :key="i">{{ para }}</p>
          </div>

          <footer class="venture-card__footer">
            <p class="venture-card__stack">
              {{ venture.stack || "" }}
            </p>
            <a
              v-if="venture.href"
              :href="venture.href"
              target="_blank"
              rel="noopener"
              class="venture-card__link"
            >
              {{ venture.linkLabel }}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <span v-else class="venture-card__status">{{
              venture.statusNote
            }}</span>
          </footer>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
import satoLogo from "~/assets/images/sato-builds.png";
import bayteLogo from "~/assets/images/bayte-azka.png";
import treatdLogo from "~/assets/images/treatd.png";

const ventures = [
  {
    name: "Sato Builds",
    logo: satoLogo,
    logoHeight: "30px",
    meta: "Co-founded with Tony · Active",
    body: [
      "A product studio for founders who need someone to build the thing and then still be there when it needs to change.",
      "We take on the whole surface: product, design, build, infrastructure, and the unglamorous maintenance nobody quotes for.",
    ],
    stack: "Where client work lives.",
    href: "https://www.satobuilds.com",
    linkLabel: "Start a project",
  },
  {
    name: "Bayté Azka",
    logo: bayteLogo,
    logoHeight: "52px",
    meta: "Co-founded with Tony · Live since 2024",
    body: [
      "Smart home gadgets that fix real daily annoyances. Everyday life, upgraded.",
      "Built and operated end to end: sourcing, storefront, paid acquisition, retention.",
    ],
    href: "https://bayteazka.com",
    linkLabel: "Visit the store",
  },
  {
    name: "treatd",
    logo: treatdLogo,
    logoHeight: "32px",
    meta: "Co-founded with Tony · Pre-launch · Beirut & Metn, 2026",
    body: [
      "Self-care booking for Lebanon. Customers browse salons, barbers, nail bars, clinics, spas and physios with real prices and live availability, and book in three taps.",
      "Studios run calendar, staff, clients and revenue from treatd Pro, a flat subscription with zero commission on bookings.",
      "One app, three roles: customer, studio, employee.",
    ],
    stack: "React Native · Expo · Supabase",
    href: "https://getreatd.com",
    linkLabel: "Early access",
  },
];
</script>

<style lang="scss" scoped>
.ventures {
  background: $color-background;
}

.ventures__header {
  margin-bottom: $space-3xl;
}

.ventures__title {
  font-family: $font-family-display;
  font-size: $font-size-5xl;
  font-weight: $font-weight-normal;
  line-height: $line-height-tight;
  margin-bottom: $space-md;

  @media (min-width: $breakpoint-xlarge) {
    font-size: $font-size-6xl;
  }
}

.ventures__deck {
  font-size: $font-size-xl;
  color: $color-accent;
  max-width: $measure-prose;
}

.ventures__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $grid-gap;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
    gap: $space-lg;
  }
}

.venture-card {
  display: flex;
  flex-direction: column;
  padding: $space-xl;
  background: $color-surface;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
  transition: border-color $transition-base $ease-out,
    transform $transition-base $ease-out;

  &:hover {
    border-color: $color-accent-dark;
    transform: translateY(-4px);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover {
      transform: none;
    }
  }
}

.venture-card__header {
  margin-bottom: $space-lg;
}

.venture-card__logo-slot {
  display: flex;
  align-items: flex-end;
  min-height: 56px;
  margin-bottom: $space-md;
}

.venture-card__logo {
  display: block;
  width: auto;
  max-width: 190px;
  object-fit: contain;
  object-position: left center;
  margin-bottom: $space-md;
}

.venture-card__meta {
  font-size: $font-size-sm;
  color: $color-text-lighter;
}

.venture-card__body {
  flex: 1;

  p {
    color: $color-text-light;
    line-height: $line-height-relaxed;
    margin-bottom: $space-md;

    &:last-child {
      margin-bottom: 0;
    }
  }
}

.venture-card__footer {
  margin-top: $space-xl;
  padding-top: $space-lg;
  border-top: 1px solid $color-border;
}

.venture-card__stack {
  font-size: $font-size-sm;
  color: $color-text-lighter;
  margin-bottom: $space-md;
  // Always occupies a line so every card's footer rule sits at the same height.
  min-height: 1.4em;
}

.venture-card__link {
  display: inline-flex;
  align-items: center;
  gap: $space-xs;
  color: $color-accent;
  font-weight: $font-weight-medium;
  text-decoration: none;
  transition: gap $transition-fast $ease-out;

  &:hover {
    gap: $space-sm;
  }
}

.venture-card__status {
  font-size: $font-size-sm;
  color: $color-text-lighter;
  font-style: italic;
}
</style>

<template>
  <section class="partnership section">
    <div class="container">
      <div class="partnership__header">
        <h2 class="partnership__title">How I partner</h2>
        <p class="partnership__deck">
          Who you are changes how we work, not how much I care about the outcome.
        </p>
      </div>

      <div class="partnership__grid">
        <article v-for="mode in modes" :key="mode.title" class="partner-card">
          <p class="partner-card__label">{{ mode.label }}</p>
          <h3 class="partner-card__title">{{ mode.title }}</h3>

          <p v-for="(para, i) in mode.body" :key="i" class="partner-card__body">
            {{ para }}
          </p>

          <p class="partner-card__best">
            <span>Best for</span>
            {{ mode.bestFor }}
          </p>

          <a
            v-if="mode.href"
            :href="mode.href"
            target="_blank"
            rel="noopener"
            class="btn btn--secondary partner-card__cta"
          >
            {{ mode.cta }}
          </a>
          <NuxtLink
            v-else
            to="/contact"
            class="btn btn--secondary partner-card__cta"
          >
            {{ mode.cta }}
          </NuxtLink>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const modes = [
  {
    label: "For founders",
    title: "Product partner",
    body: [
      "A full build through Sato Builds: product, design, engineering, infrastructure. Scoped and closed out if that is what you want, or ongoing if you would rather keep a team who already knows your system."
    ],
    bestFor:
      "founders building something they'll still be running in three years.",
    href: "https://www.satobuilds.com",
    cta: "Start a project",
  },
  {
    label: "For agencies",
    title: "Technical partner",
    body: [
      "I work as the technical arm for several marketing agencies. You keep the client relationship and the creative. I take the build, the architecture, and the 2am pager."
    ],
    bestFor: "agencies who win technical work they don't want to staff for.",
    cta: "Let's talk",
  },
];
</script>

<style lang="scss" scoped>
.partnership {
  background: $color-surface;
}

.partnership__header {
  margin-bottom: $space-3xl;
}

.partnership__title {
  font-family: $font-family-display;
  font-size: $font-size-5xl;
  font-weight: $font-weight-normal;
  line-height: $line-height-tight;
  margin-bottom: $space-md;

  @media (min-width: $breakpoint-xlarge) {
    font-size: $font-size-6xl;
  }
}

.partnership__deck {
  font-size: $font-size-xl;
  color: $color-text-light;
  max-width: $measure-prose;
}

.partnership__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $grid-gap;

  @media (max-width: $breakpoint-desktop) {
    grid-template-columns: 1fr;
  }
}

.partner-card {
  display: flex;
  flex-direction: column;
  padding: $space-2xl;
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-xl;
}

.partner-card__label {
  font-size: $font-size-sm;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: $color-accent;
  margin-bottom: $space-sm;
}

.partner-card__title {
  font-size: $font-size-3xl;
  font-weight: $font-weight-semibold;
  margin-bottom: $space-lg;
}

.partner-card__body {
  color: $color-text-light;
  line-height: $line-height-relaxed;
  margin-bottom: $space-lg;
  max-width: $measure-prose;
}

.partner-card__best {
  flex: 1;
  font-size: $font-size-sm;
  color: $color-text-lighter;
  margin-bottom: $space-xl;

  span {
    display: block;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: $font-size-xs;
    color: $color-text-lighter;
    margin-bottom: $space-xs;
    opacity: 0.7;
  }
}

.partner-card__cta {
  align-self: flex-start;
}
</style>

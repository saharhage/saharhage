<template>
  <div class="services">
    <section class="services-hero">
      <div class="container">
        <div class="services-hero__content">
          <p class="services-hero__kicker">Working together</p>
          <h1 class="services-hero__title">
            Build it once.
            <span class="gradient-text">Build it properly.</span>
          </h1>
          <p class="services-hero__description">
            Some clients want a defined project delivered and closed out. Others
            want someone alongside them for years. Both are normal here, and you
            do not have to decide which one you are on the first call.
          </p>
          <div class="services-hero__facts">
            <div class="services-hero__fact">
              <span>One-off builds</span>
              A scoped project, delivered properly, with everything documented
              and handed over so your next developer is not starting from
              nothing.
            </div>
            <div class="services-hero__fact">
              <span>Ongoing partnership</span>
              We stay on as your technical team, shipping continuously as the
              business changes.
            </div>
          </div>
        </div>
      </div>
    </section>

    <PartnershipSection />

    <section class="services-cta section">
      <div class="container">
        <div class="services-cta__content">
          <h2 class="services-cta__title">
            Tell me what
            <span class="gradient-text">you're building</span>
          </h2>
          <p class="services-cta__description">
            Send over what you have, even if it is half an idea. I will tell you
            what I would do, what it would take, and whether it is a project or
            a partnership.
          </p>
          <NuxtLink to="/contact" class="btn btn--primary btn--large">
            Start the conversation
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useHead({
  title: "Partner with me - Sahar Hage",
  meta: [
    {
      name: "description",
      content:
        "Two ways to work together: product partner for founders through Sato Builds, or technical partner for marketing agencies who win work they don't want to staff for.",
    },
  ],
});
</script>

<style lang="scss" scoped>
.services-hero {
  padding: $space-4xl 0 $space-2xl;
  background: $color-background;
}

.services-hero__content {
  max-width: 1000px;
}

.services-hero__kicker {
  font-size: $font-size-sm;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: $color-text-lighter;
  margin-bottom: $space-lg;
}

.services-hero__facts {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: $space-2xl;
  margin-top: $space-3xl;
  padding-top: $space-2xl;
  border-top: 1px solid $color-border;

  @media (max-width: $breakpoint-tablet) {
    grid-template-columns: 1fr;
    gap: $space-xl;
  }
}

.services-hero__fact {
  color: $color-text-light;
  line-height: $line-height-relaxed;
  font-size: $font-size-md;

  span {
    display: block;
    color: $color-accent;
    font-size: $font-size-sm;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: $space-sm;
  }
}

.services-hero__title {
  font-size: $font-size-4xl;
  font-weight: $font-weight-bold;
  line-height: $line-height-tight;
  letter-spacing: -0.02em;
  margin-bottom: $space-lg;

  @media (min-width: $breakpoint-tablet) {
    font-size: $font-size-5xl;
  }

  @media (min-width: $breakpoint-xlarge) {
    font-size: $font-size-6xl;
  }
}

.services-hero__description {
  font-size: $font-size-lg;
  color: $color-text-light;
  line-height: $line-height-relaxed;
  max-width: $measure-prose;
}

.services-cta {
  background: $color-background;
  text-align: center;
}

.services-cta__title {
  font-family: $font-family-display;
  font-size: $font-size-4xl;
  font-weight: $font-weight-normal;
  margin-bottom: $space-lg;

  @media (min-width: $breakpoint-tablet) {
    font-size: $font-size-5xl;
  }
}

.services-cta__description {
  font-size: $font-size-lg;
  color: $color-text-light;
  max-width: $measure-prose;
  margin: 0 auto $space-2xl;
}
</style>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <!-- Logo & Description -->
        <div class="footer__brand">
          <div class="footer__logo">
            <img
              src="~/assets/images/logo.png"
              alt="Sahar Hage"
              class="footer__logo-image"
              @error="showTextLogo = true"
              v-if="!showTextLogo"
            />
            <span v-else class="footer__logo-text gradient-text"
              >Sahar Hage</span
            >
          </div>
          <h3 class="gradient-text mb-md">Sahar Hage</h3>
          <p class="footer__description">
            Building digital experiences that convert visitors into customers
            and ideas into profitable businesses.
          </p>
          <div class="footer__social">
            <a href="#" class="footer__social-link" aria-label="LinkedIn">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
                />
              </svg>
            </a>
            <a href="#" class="footer__social-link" aria-label="GitHub">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
                />
              </svg>
            </a>
          </div>
        </div>

        <!-- Contact -->
        <div class="footer__contact">
          <h4 class="footer__title">Let's Connect</h4>
          <div class="footer__contact-info">
            <p class="footer__contact-item">
              <span class="footer__contact-label">Email:</span>
              <a href="mailto:hello@saharhage.com" class="footer__contact-link">
                hello@saharhage.com
              </a>
            </p>
            <p class="footer__contact-item">
              <span class="footer__contact-label">Phone:</span>
              <a href="tel:+9613475407" class="footer__contact-link">
                +9613475407
              </a>
            </p>
            <p class="footer__contact-item">
              <span class="footer__contact-label">Location:</span>
              <span>Working Worldwide</span>
            </p>
          </div>
          <NuxtLink to="/contact" class="btn btn--primary mt-lg">
            Start a Project
          </NuxtLink>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer__bottom">
        <p class="footer__copyright">
          © {{ currentYear }} Sahar Hage. Crafted with precision and passion.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed, ref } from "vue";

const currentYear = computed(() => new Date().getFullYear());
const showTextLogo = ref(false);
</script>

<style lang="scss" scoped>
.footer {
  background: $color-surface;
  border-top: 1px solid $color-border;
  padding: $space-2xl 0 $space-lg;

  @media (max-width: $breakpoint-tablet) {
    padding: $space-xl 0 $space-md;
  }
}

.footer__content {
  display: grid;
  grid-template-columns: 2fr 1.5fr;
  gap: $space-2xl;
  margin-bottom: $space-2xl;

  @media (max-width: $breakpoint-tablet) {
    grid-template-columns: 1fr;
    gap: $space-lg;
  }
}

.footer__brand {
  .footer__logo {
    margin-bottom: $space-md;

    &-image {
      height: 50px;
      width: auto;
      transition: all $transition-base;

      &:hover {
        transform: scale(1.05);
      }
    }

    &-text {
      font-family: $font-family-display;
      font-size: $font-size-xl;
      font-weight: 700;
    }
  }

  h3 {
    font-family: $font-family-display;
    font-size: $font-size-xl;
    font-weight: 700;
    margin-bottom: $space-md;

    @media (min-width: $breakpoint-tablet) {
      font-size: $font-size-2xl;
    }
  }
}

.footer__description {
  color: $color-text-light;
  margin-bottom: $space-lg;
  line-height: 1.7;
}

.footer__social {
  display: flex;
  gap: $space-md;
}

.footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: $color-background;
  border: 1px solid $color-border;
  border-radius: $radius-lg;
  color: $color-text-light;
  transition: all $transition-base;

  &:hover {
    background: $color-accent;
    border-color: $color-accent;
    color: white;
    transform: translateY(-2px);
  }

  svg {
    width: 20px;
    height: 20px;
  }
}

.footer__title {
  font-size: $font-size-lg;
  font-weight: 600;
  color: $color-text;
  margin-bottom: $space-lg;
}

.footer__contact-info {
  margin-bottom: $space-lg;
}

.footer__contact-item {
  margin-bottom: $space-md;

  &:last-child {
    margin-bottom: 0;
  }
}

.footer__contact-label {
  font-weight: 500;
  color: $color-text;
  display: block;
  margin-bottom: $space-xs;
}

.footer__contact-link {
  color: $color-accent;
  transition: color $transition-base;

  &:hover {
    color: $color-accent-light;
  }
}

.footer__bottom {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: $space-lg;
  border-top: 1px solid $color-border;
}

.footer__copyright {
  color: $color-text-lighter;
  font-size: $font-size-sm;
}
</style> 
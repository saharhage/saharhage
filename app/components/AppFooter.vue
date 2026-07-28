<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__content">
        <!-- Logo & Description -->
        <div class="footer__brand">
          <div class="footer__logo">
            <img
              src="~/assets/images/logo.png"
              class="footer__logo-image"
              @error="showTextLogo = true"
              v-if="!showTextLogo"
            />
            <span v-else class="footer__logo-text gradient-text"
              >Sahar Hage</span
            >
          </div>
          <p class="footer__description">
            Technical co-founder. I build companies and the products other
            people's companies run on.
          </p>
          <p class="footer__ventures">
            <a href="https://www.satobuilds.com" target="_blank" rel="noopener"
              >Sato Builds</a
            >
            <span aria-hidden="true">·</span>
            <a href="https://bayteazka.com" target="_blank" rel="noopener"
              >Bayté Azka</a
            >
            <span aria-hidden="true">·</span>
            <a href="https://getreatd.com" target="_blank" rel="noopener"
              >treatd</a
            >
          </p>
          <div class="footer__social">
            <a
              href="https://www.linkedin.com/in/sahar-hage"
              class="footer__social-link"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
            >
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
            <a
              href="https://www.instagram.com/saharbuilds"
              class="footer__social-link"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"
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
              <span>Beirut · working across time zones</span>
            </p>
          </div>
          <NuxtLink to="/contact" class="btn btn--primary mt-lg">
            Get in touch
          </NuxtLink>
        </div>
      </div>

      <!-- Footer Bottom -->
      <div class="footer__bottom">
        <p class="footer__copyright">
          © {{ currentYear }} Sahar Hage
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
.footer__ventures {
  display: flex;
  flex-wrap: wrap;
  gap: $space-sm;
  margin-top: $space-md;
  font-size: $font-size-sm;
  letter-spacing: 0.04em;
  color: $color-text-lighter;

  a {
    color: $color-text-lighter;
    text-decoration: none;
    transition: color $transition-fast $ease-out;

    &:hover {
      color: $color-accent;
    }
  }
}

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
      // height: 50px;
      width: 150px;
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
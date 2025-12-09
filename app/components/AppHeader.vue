<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="container">
      <nav class="nav">
        <!-- Logo -->
        <NuxtLink to="/" class="logo">
          <img
            src="~/assets/images/logo.png"
            alt="Sahar Hage"
            class="logo__image"
            @error="showTextLogo = true"
            v-if="!showTextLogo"
          />
          <span v-else class="logo__text gradient-text">Sahar Hage</span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <ul class="nav__list" :class="{ 'nav__list--open': isMobileMenuOpen }">
          <li class="nav__item">
            <NuxtLink to="/" class="nav__link" @click="closeMobileMenu"
              >Home</NuxtLink
            >
          </li>
          <li class="nav__item">
            <NuxtLink to="/about" class="nav__link" @click="closeMobileMenu"
              >About</NuxtLink
            >
          </li>
          <li class="nav__item">
            <NuxtLink to="/services" class="nav__link" @click="closeMobileMenu"
              >Services</NuxtLink
            >
          </li>
          <li class="nav__item">
            <NuxtLink to="/portfolio" class="nav__link" @click="closeMobileMenu"
              >Portfolio</NuxtLink
            >
          </li>
          <li class="nav__item">
            <NuxtLink to="/contact" class="nav__link" @click="closeMobileMenu"
              >Contact</NuxtLink
            >
          </li>
        </ul>

        <!-- CTA Button -->
        <div class="nav__cta">
          <button @click="openCalendlyPopup" class="btn btn--primary">
            Let's Talk
          </button>
        </div>

        <!-- Mobile Menu Toggle -->
        <button
          class="mobile-toggle"
          :class="{ 'mobile-toggle--active': isMobileMenuOpen }"
          @click="toggleMobileMenu"
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </div>

    <!-- Mobile Menu Overlay -->
    <div
      class="mobile-overlay"
      :class="{ 'mobile-overlay--active': isMobileMenuOpen }"
      @click="closeMobileMenu"
    ></div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";

const { openCalendlyPopup } = useCalendly();

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const showTextLogo = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;

  if (isMobileMenuOpen.value) {
    document.body.style.overflow = "hidden";
    // Animate menu items
    gsap.from(".nav__item", {
      duration: 0.5,
      y: 30,
      opacity: 0,
      stagger: 0.1,
      ease: "power3.out",
    });
  } else {
    document.body.style.overflow = "";
  }
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
  document.body.style.overflow = "";
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);

  // Initial header animation
  gsap.from(".header", {
    duration: 1,
    y: -100,
    opacity: 0,
    ease: "power3.out",
  });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
  document.body.style.overflow = "";
});
</script>

<style lang="scss" scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: $z-fixed;
  background: rgba(18, 18, 18, 0.85);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(71, 85, 105, 0.3);
  transition: all $transition-base;
  max-width: 100vw;

  &--scrolled {
    // background: rgba(15, 23, 42, 0.95);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    border-bottom: 1px solid rgba(239, 195, 202, 0.3);
  }
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $space-md 0;
  position: relative;
}

.logo {
  display: flex;
  &__image {
    width: 150px;
    // width: auto;
    transition: all $transition-base;

    @media (min-width: $breakpoint-tablet) {
      // height: 60px;
    }

    &:hover {
      transform: scale(1.05);
    }
  }

  &__text {
    font-family: $font-family-display;
    font-size: $font-size-xl;
    font-weight: 700;

    @media (min-width: $breakpoint-tablet) {
      font-size: $font-size-2xl;
    }
  }
}

.nav__list {
  display: none;
  list-style: none;
  align-items: center;
  gap: $space-2xl;
  margin-bottom: 0;

  @media (min-width: $breakpoint-desktop) {
    display: flex;
  }

  &--open {
    display: flex;
    position: fixed;
    top: 0;
    left: -15px;
    right: 0;
    bottom: 0;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: rgba(18, 18, 18, 0.98);
    backdrop-filter: blur(20px);
    z-index: $z-modal;
    gap: $space-2xl;
    padding: $space-4xl $space-2xl;
    height: 100vh;
    min-width: 100vw;

    .nav__item {
      opacity: 0;
      transform: translateY(20px);
      animation: slideInUp 0.5s ease forwards;

      &:nth-child(1) {
        animation-delay: 0.1s;
      }
      &:nth-child(2) {
        animation-delay: 0.2s;
      }
      &:nth-child(3) {
        animation-delay: 0.3s;
      }
      &:nth-child(4) {
        animation-delay: 0.4s;
      }
      &:nth-child(5) {
        animation-delay: 0.5s;
      }
    }

    .nav__link {
      font-size: $font-size-2xl;
      font-weight: $font-weight-semibold;
      text-align: center;
      color: $color-primary;
      padding: $space-md $space-lg;
      border-radius: $radius-lg;
      transition: all $transition-base;

      &:hover {
        background: rgba(239, 195, 202, 0.1);
        color: $color-accent;
        transform: translateY(-2px);
      }
    }
  }
}

.nav__link {
  color: $color-text;
  font-weight: 500;
  position: relative;
  transition: color $transition-base;

  &::after {
    content: "";
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: $gradient-primary;
    transition: width $transition-base;
  }

  &:hover,
  &.router-link-active {
    color: $color-accent;

    &::after {
      width: 100%;
    }
  }
}

.nav__cta {
  display: none;

  @media (min-width: $breakpoint-tablet) {
    display: block;
  }

  .btn {
    padding: $space-sm $space-lg;
    font-size: $font-size-sm;

    @media (min-width: $breakpoint-desktop) {
      padding: $space-md $space-xl;
      font-size: $font-size-md;
    }
  }
}

.mobile-toggle {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 22px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
  z-index: $z-modal + 1;

  @media (min-width: $breakpoint-desktop) {
    display: none;
  }

  span {
    width: 100%;
    height: 3px;
    background: $color-primary;
    transition: all $transition-base;
    transform-origin: center;
    border-radius: 2px;
  }

  &--active {
    span:nth-child(1) {
      transform: rotate(45deg) translate(6px, 6px);
    }

    span:nth-child(2) {
      opacity: 0;
    }

    span:nth-child(3) {
      transform: rotate(-45deg) translate(6px, -6px);
    }
  }
}

.mobile-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  opacity: 0;
  visibility: hidden;
  transition: all $transition-base;
  z-index: $z-modal - 1;
  backdrop-filter: blur(5px);

  &--active {
    opacity: 1;
    visibility: visible;
  }
}

// Mobile menu animations
@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style> 
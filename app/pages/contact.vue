<template>
  <div class="contact">
    <!-- Hero Section -->
    <section class="contact-hero">
      <div class="container">
        <div class="contact-hero__content">
          <h1 class="contact-hero__title">
            Let's Build Something
            <span class="gradient-text">That Converts</span>
          </h1>
          <p class="contact-hero__description">
            Your website or app is the engine of your business. Let's make sure
            it's designed to grow, scale, and convert visitors into customers.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Methods -->
    <section class="contact-methods">
      <div class="container">
        <div class="contact-methods__grid">
          <div class="contact-method">
            <div class="contact-method__icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </div>
            <h3 class="contact-method__title">Email</h3>
            <p class="contact-method__description">
              Drop me a line and let's discuss your project. I usually respond
              within 24 hours.
            </p>
            <a href="mailto:hello@saharhage.com" class="contact-method__info">
              hello@saharhage.com
            </a>
          </div>

          <div class="contact-method">
            <div class="contact-method__icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                />
              </svg>
            </div>
            <h3 class="contact-method__title">Phone</h3>
            <p class="contact-method__description">
              Call me directly for urgent inquiries or to discuss your project
              in detail.
            </p>
            <a
              href="tel:+9613475407"
              class="contact-method__info contact-method__link"
            >
              +9613475407
            </a>
          </div>

          <!-- <div class="contact-method">
            <div class="contact-method__icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 class="contact-method__title">Location</h3>
            <p class="contact-method__description">
              Working with clients worldwide, delivering exceptional results
              remotely.
            </p>
            <span class="contact-method__info"> Remote Worldwide </span>
          </div> -->

          <div class="contact-method">
            <div class="contact-method__icon">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                <line x1="8" y1="21" x2="16" y2="21" />
                <line x1="12" y1="17" x2="12" y2="21" />
              </svg>
            </div>
            <h3 class="contact-method__title">Schedule a Call</h3>
            <p class="contact-method__description">
              Book a free 30-minute consultation to discuss your project and
              goals.
            </p>
            <button @click="openCalendlyPopup" class="contact-method__cta">
              Book Free Consultation
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form -->
    <section class="contact-form-section">
      <div class="container">
        <div class="contact-form-section__content">
          <div class="contact-form-section__header">
            <h2 class="contact-form-section__title">Get In Touch</h2>
            <p class="contact-form-section__description">
              Tell me about your project and let's start building something
              amazing together.
            </p>
          </div>

          <form @submit.prevent="submitForm" class="contact-form">
            <div class="form-grid">
              <div class="form-group">
                <label for="name" class="form-label">Full Name *</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  class="form-input"
                  :class="{ 'form-input--error': errors.name }"
                  placeholder="Your full name"
                  required
                />
                <span v-if="errors.name" class="form-error">{{
                  errors.name
                }}</span>
              </div>

              <div class="form-group">
                <label for="email" class="form-label">Email Address *</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  class="form-input"
                  :class="{ 'form-input--error': errors.email }"
                  placeholder="your@email.com"
                  required
                />
                <span v-if="errors.email" class="form-error">{{
                  errors.email
                }}</span>
              </div>

              <div class="form-group">
                <label for="company" class="form-label">Company</label>
                <input
                  id="company"
                  v-model="form.company"
                  type="text"
                  class="form-input"
                  placeholder="Your company name"
                />
              </div>

              <div class="form-group">
                <label for="phone" class="form-label">Phone Number</label>
                <input
                  id="phone"
                  v-model="form.phone"
                  type="tel"
                  class="form-input"
                  placeholder="+961 70 111 111"
                />
              </div>
            </div>

            <div class="form-group">
              <label for="service" class="form-label">Service Needed *</label>
              <select
                id="service"
                v-model="form.service"
                class="form-select"
                :class="{ 'form-input--error': errors.service }"
                required
              >
                <option value="">Select a service</option>
                <option value="website">Custom Website</option>
                <option value="ecommerce">E-Commerce Store</option>
                <option value="saas">SaaS Platform</option>
                <option value="mobile">Mobile App</option>
                <option value="optimization">Performance Optimization</option>
                <option value="other">Other</option>
              </select>
              <span v-if="errors.service" class="form-error">{{
                errors.service
              }}</span>
            </div>

            <div class="form-group">
              <label for="budget" class="form-label">Project Budget</label>
              <select id="budget" v-model="form.budget" class="form-select">
                <option value="">Select budget range</option>
                <option value="5k-10k">$5,000 - $10,000</option>
                <option value="10k-25k">$10,000 - $25,000</option>
                <option value="25k-50k">$25,000 - $50,000</option>
                <option value="50k+">$50,000+</option>
              </select>
            </div>

            <div class="form-group">
              <label for="timeline" class="form-label">Timeline</label>
              <select id="timeline" v-model="form.timeline" class="form-select">
                <option value="">Select timeline</option>
                <option value="asap">ASAP</option>
                <option value="1-2months">1-2 months</option>
                <option value="3-6months">3-6 months</option>
                <option value="6months+">6+ months</option>
              </select>
            </div>

            <div class="form-group">
              <label for="message" class="form-label">Project Details *</label>
              <textarea
                id="message"
                v-model="form.message"
                class="form-textarea"
                :class="{ 'form-input--error': errors.message }"
                rows="6"
                placeholder="Tell me about your project, goals, and any specific requirements..."
                required
              ></textarea>
              <span v-if="errors.message" class="form-error">{{
                errors.message
              }}</span>
            </div>

            <button
              type="submit"
              class="btn btn--primary btn--large form-submit"
              :disabled="isSubmitting"
            >
              <span v-if="!isSubmitting">Send Message</span>
              <span v-else>Sending...</span>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="contact-faq">
      <div class="container">
        <div class="contact-faq__header">
          <h2 class="contact-faq__title">Common Questions</h2>
          <p class="contact-faq__description">
            Quick answers to help you get started.
          </p>
        </div>
        <div class="faq-list">
          <div
            v-for="(faq, index) in faqs"
            :key="index"
            class="faq-item"
            :class="{ 'faq-item--active': activeFaq === index }"
            @click="toggleFaq(index)"
          >
            <div class="faq-item__question">
              <h3>{{ faq.question }}</h3>
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
            <div class="faq-item__answer">
              <p>{{ faq.answer }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Success/Error Messages -->
    <div
      v-if="submitMessage"
      class="submit-message"
      :class="submitMessage.type"
    >
      <div class="container">
        <p>{{ submitMessage.text }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";

const { openCalendlyPopup } = useCalendly();

// Meta tags
useHead({
  title: "Contact - Sahar Hage | Start Your Project Today",
  meta: [
    {
      name: "description",
      content:
        "Ready to transform your business with a custom website, SaaS platform, or mobile app? Get in touch with Sahar Hage for a free consultation.",
    },
  ],
});

const activeFaq = ref(null);
const isSubmitting = ref(false);
const submitMessage = ref(null);

const form = reactive({
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
});

const errors = reactive({
  name: "",
  email: "",
  service: "",
  message: "",
});

const toggleFaq = (index) => {
  activeFaq.value = activeFaq.value === index ? null : index;
};

const validateForm = () => {
  // Reset errors
  Object.keys(errors).forEach((key) => (errors[key] = ""));

  let isValid = true;

  if (!form.name.trim()) {
    errors.name = "Name is required";
    isValid = false;
  }

  if (!form.email.trim()) {
    errors.email = "Email is required";
    isValid = false;
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.email = "Please enter a valid email";
    isValid = false;
  }

  if (!form.service.trim()) {
    errors.service = "Please select a service";
    isValid = false;
  }

  if (!form.message.trim()) {
    errors.message = "Please describe your project";
    isValid = false;
  } else if (form.message.trim().length < 20) {
    errors.message = "Please provide more details about your project";
    isValid = false;
  }

  return isValid;
};

const submitForm = async () => {
  if (!validateForm()) return;

  isSubmitting.value = true;
  submitMessage.value = null;

  try {
    // Send form data to API
    const response = await $fetch("/api/contact", {
      method: "POST",
      body: form,
    });

    if (response.success) {
      submitMessage.value = {
        type: "success",
        text: "Thank you! Your message has been sent successfully. I'll get back to you within 24 hours.",
      };

      // Reset form
      Object.keys(form).forEach((key) => (form[key] = ""));
    } else {
      throw new Error(response.message);
    }
  } catch (error) {
    console.error("Form submission error:", error);

    let errorMessage =
      "Sorry, there was an error sending your message. Please try again or email me directly.";

    // Try to get more specific error message from API response
    if (error.data && error.data.message) {
      errorMessage = error.data.message;
    }

    submitMessage.value = {
      type: "error",
      text: errorMessage,
    };
  } finally {
    isSubmitting.value = false;

    // Clear message after 5 seconds
    setTimeout(() => {
      submitMessage.value = null;
    }, 5000);
  }
};

const faqs = [
  {
    question: "How quickly can you start my project?",
    answer:
      "I typically start new projects within 1-2 weeks, depending on my current workload and your project requirements. During our consultation, I'll give you an exact timeline.",
  },
  {
    question: "Do you offer ongoing support after launch?",
    answer:
      "Yes! I provide various support packages including maintenance, updates, feature additions, and performance monitoring. I believe in long-term partnerships with my clients.",
  },
  {
    question: "What information do you need to provide a quote?",
    answer:
      "To provide an accurate quote, I need to understand your project goals, required features, timeline, and any design preferences. The more details you can share, the better I can tailor my proposal.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Absolutely! I work with clients worldwide and am experienced in remote collaboration. I accommodate different time zones and use modern communication tools to ensure smooth project delivery.",
  },
  {
    question: "What's your payment structure?",
    answer:
      "I typically work with a 50% upfront payment and 50% upon completion for smaller projects. For larger projects, we can arrange milestone-based payments. All terms are discussed and agreed upon before starting.",
  },
];
</script>

<style lang="scss" scoped>
.contact {
  background: $color-background;
  color: $color-text;
  min-height: 100vh;
}

.contact-hero {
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

.contact-methods {
  padding: $space-xl 0;

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: $space-2xl;
  }
}

.contact-method {
  background: $color-surface;
  border-radius: $radius-2xl;
  padding: $space-2xl;
  border: 1px solid $color-border;
  text-align: center;
  transition: all $transition-base;

  &:hover {
    transform: translateY(-8px);
    box-shadow: $shadow-2xl;
    border-color: $color-accent;
  }

  &__icon {
    width: 80px;
    height: 80px;
    background: $gradient-primary;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto $space-lg;

    svg {
      stroke: white;
    }
  }

  &__title {
    font-size: $font-size-xl;
    font-weight: 700;
    margin-bottom: $space-md;
  }

  &__description {
    color: $color-text-light;
    margin-bottom: $space-lg;
    line-height: 1.6;
  }

  &__info {
    font-weight: 600;
    color: $color-accent;
    text-decoration: none;
    transition: color $transition-base;

    &:hover {
      color: $color-accent-light;
    }

    &.contact-method__link {
      display: inline-block;
      padding: $space-xs $space-md;
      background: rgba(239, 195, 202, 0.1);
      border-radius: $radius-md;
      border: 1px solid rgba(239, 195, 202, 0.2);

      &:hover {
        background: rgba(239, 195, 202, 0.2);
        border-color: rgba(239, 195, 202, 0.4);
        transform: translateY(-2px);
      }
    }
  }

  &__cta {
    background: $color-accent;
    color: $color-background;
    border: none;
    padding: $space-sm $space-lg;
    border-radius: $radius-md;
    font-weight: 600;
    cursor: pointer;
    transition: all $transition-base;

    &:hover {
      background: $color-accent-light;
      transform: translateY(-2px);
    }
  }
}

.contact-form-section {
  padding: $space-4xl 0;
  background: $color-surface;

  &__content {
    max-width: 800px;
    margin: 0 auto;
  }

  &__header {
    text-align: center;
    margin-bottom: $space-3xl;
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
  }
}

.contact-form {
  background: $color-background;
  border-radius: $radius-2xl;
  padding: $space-3xl;
  border: 1px solid $color-border;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: $space-lg;
  margin-bottom: $space-lg;
}

.form-group {
  margin-bottom: $space-lg;
}

.form-label {
  display: block;
  font-weight: 600;
  margin-bottom: $space-sm;
  color: $color-text;
}

.form-input,
.form-select,
.form-textarea {
  width: 100%;
  padding: $space-md;
  border: 1px solid $color-border;
  border-radius: $radius-md;
  background: $color-surface;
  color: $color-text;
  font-size: $font-size-md;
  transition: all $transition-base;

  &:focus {
    outline: none;
    border-color: $color-accent;
    box-shadow: 0 0 0 3px rgba(239, 195, 202, 0.1);
  }

  &::placeholder {
    color: $color-text-lighter;
  }

  &--error {
    border-color: $color-error;
  }
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.form-error {
  display: block;
  color: $color-error;
  font-size: $font-size-sm;
  margin-top: $space-xs;
}

.form-submit {
  width: 100%;
  margin-top: $space-lg;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
}

.contact-faq {
  padding: $space-4xl 0;

  &__header {
    text-align: center;
    max-width: 600px;
    margin: 0 auto $space-4xl;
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
  }
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: $color-surface;
  border-radius: $radius-lg;
  margin-bottom: $space-lg;
  border: 1px solid $color-border;
  overflow: hidden;
  transition: all $transition-base;
  cursor: pointer;

  &:hover {
    border-color: $color-accent;
  }

  &--active {
    border-color: $color-accent;

    .faq-item__question svg {
      transform: rotate(180deg);
    }

    .faq-item__answer {
      max-height: 200px;
      padding: 0 $space-xl $space-lg;
    }
  }

  &__question {
    padding: $space-lg $space-xl;
    display: flex;
    justify-content: space-between;
    align-items: center;

    h3 {
      font-size: $font-size-lg;
      font-weight: 600;
      margin: 0;
    }

    svg {
      stroke: $color-accent;
      transition: transform $transition-base;
    }
  }

  &__answer {
    max-height: 0;
    overflow: hidden;
    transition: all $transition-base;

    p {
      margin: 0;
      color: $color-text-light;
      line-height: 1.6;
    }
  }
}

.submit-message {
  position: fixed;
  top: 100px;
  right: $space-lg;
  left: $space-lg;
  z-index: $z-modal;
  padding: $space-lg;
  border-radius: $radius-lg;
  font-weight: 600;
  animation: slideIn 0.3s ease-out;

  @media (min-width: $breakpoint-tablet) {
    left: auto;
    min-width: 400px;
  }

  &.success {
    background: $color-success;
    color: white;
  }

  &.error {
    background: $color-error;
    color: white;
  }
}

@keyframes slideIn {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
</style> 
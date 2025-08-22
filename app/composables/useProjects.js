export const useProjects = () => {
  // Project categories for filtering
  const categories = ref([
    "All",
    "Landing Page",
    "E-Commerce",
    "SaaS Platform",
    "Web Application",
    "Custom Development",
  ]);

  // All projects data  -  filled from your portfolio (starting from bottom)
  const allProjects = ref([
    {
      id: 22,
      title: "Mooodify",
      description:
        "Modern, story-driven site for a Lebanese emotional wellness app, designed to connect with youth through clarity, warmth, and trust.",
      longDescription:
        "A custom Nuxt site that communicates Mooodify’s core pillars - therapy chat, community, focus tools - through calm visual language, clean information hierarchy, and mobile-first performance. The experience invites users to explore features and convert without friction.",
      image: "/images/projects/mooodify.jpg",
      technologies: ["Nuxt.js", "JavaScript", "SCSS"],
      category: "Landing Page",
      featured: true,
      liveUrl: "https://mooodify.com/",
      githubUrl: "",
      year: 2025,
      status: "completed",
      client: "Mooodify",
      duration: "2–3 weeks",
      results: [
        "Mobile-first UX that reduces bounce on low-end devices",
        "Narrative sections that increase feature discovery",
        "Clear CTAs for signups/downloads",
      ],
    },
    {
      id: 11,
      title: "Bayté Azka",
      description:
        "Minimalist Shopify store engineered for sales - lean UI, strong CTAs, and frictionless checkout.",
      longDescription:
        "Custom layouts and conversion patterns for innovative kitchen & home gadgets. Stable base for paid traffic and content.",
      image: "/images/projects/bayte-azka.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: true,
      liveUrl: "https://bayteazka.com/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "Bayté Azka",
      duration: "3–4 weeks",
      results: [
        "Consistent PDP structure for testing",
        "Solid pixel/tracking foundation",
        "Improved repeat purchase flow",
      ],
    },
    {
      id: 21,
      title: "HydroShield Arabia",
      description:
        "Bilingual corporate website for advanced waterproofing solutions - clean, credible, and technically reassuring, for Saudi Arabia.",
      longDescription:
        "Custom Nuxt build emphasizing reliability and expertise. Clear IA for product ranges/services, bilingual EN/AR structure, and performance/SEO enhancements for regional discovery.",
      image: "/images/projects/hydroshield.jpg",
      technologies: ["Nuxt.js", "JavaScript", "SCSS"],
      category: "Landing Page",
      featured: true,
      liveUrl: "https://www.hydroshieldarabia.com/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "HydroShield Arabia",
      duration: "2–3 weeks",
      results: [
        "Crawlability and on-page SEO",
        "Fast time-to-content for services display",
        "Clear lead paths for B2B inquiries",
      ],
    },
    {
      id: 17,
      title: "Coords Concept Store",
      description:
        "Multi-brand Shopify experience with custom filtering and brand sections - built for browsing depth.",
      longDescription:
        "Custom collection filtering, brand landing sections, and responsive components designed to keep users exploring longer and converting smoother.",
      image: "/images/projects/coords.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: true,
      liveUrl: "https://coordsconcept.com/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "Coords Concept",
      duration: "3–4 weeks",
      results: [
        "Deeper catalog exploration via brand sections",
        "Improved filter use on mobile",
        "Cleaner PDP layout for faster decisions",
      ],
    },
    {
      id: 20,
      title: "AUS TRADE",
      description:
        "Sleek, authority-building landing site for a UAE trade & supply company - aligned with Australian standards and UAE trust.",
      longDescription:
        "Minimal, high-credibility design with modern typography, crisp sections, and fast loading. Built to communicate brand values and drive contact inquiries.",
      image: "/images/projects/austrade.jpg",
      technologies: ["Nuxt.js", "JavaScript", "SCSS"],
      category: "Landing Page",
      featured: true,
      liveUrl: "https://www.austrade.ae/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "AUS TRADE",
      duration: "1–2 weeks",
      results: [
        "High trust via clean structure and proof points",
        "Streamlined lead capture",
      ],
    },
    {
      id: 19,
      title: "Rude Studios",
      description:
        "Minimalist Shopify for a new concept store in Lebanon - simple, fast, and conversion-focused.",
      longDescription:
        "Clean product storytelling, consistent sections, and smooth purchase flow to reduce friction from discovery to checkout.",
      image: "/images/projects/rude-studios.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: false,
      liveUrl: "https://rudestudios.co/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "Rude Studios",
      duration: "2–3 weeks",
      results: [
        "Fast product discovery with curated layouts",
        "Mobile-friendly PDPs and cart UX",
        "Stable baseline for growth campaigns",
      ],
    },
    {
      id: 18,
      title: "Bango Cart",
      description:
        "Straightforward Shopify build for a gadgets general store - built for speed and clarity.",
      longDescription:
        "Lean storefront with optimized sections, clear categories, and simplified checkout to improve session-to-cart ratio.",
      image: "/images/projects/bango-cart.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: false,
      liveUrl: "https://bangocart.com/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "BangoCart",
      duration: "2 weeks",
      results: [
        "Consistent section templates for scaling SKUs",
        "Stable performance on mobile",
      ],
    },

    {
      id: 16,
      title: "HOBO",
      description:
        "Dark, minimalist Shopify storefront with custom layouts and refined shopping flow.",
      longDescription:
        "Emphasis on brand mood and purchase ease - clean PDPs, reliable cart, and responsive behaviors across devices.",
      image: "/images/projects/hobo.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: false,
      liveUrl: "https://hobobeirut.com/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "HOBO",
      duration: "2–3 weeks",
      results: [
        "Strong brand feel with minimal UI",
        "Consistent add-to-cart behavior",
      ],
    },
    {
      id: 15,
      title: "MadMindz - Creative Marketing Agency",
      description:
        "High-performance Nuxt + headless CMS site that merges bold creative with clean conversion paths.",
      longDescription:
        "Custom Nuxt frontend with Strapi CMS powering blogs/case studies. Subtle motion (GSAP), tight content choreography, and embedded booking flows (Calendly) to move prospects toward contact.",
      image: "/images/projects/madmindz.jpg",
      technologies: [
        "Nuxt.js",
        "Strapi",
        "JavaScript",
        "SCSS",
        "GSAP",
        "Calendly API",
      ],
      category: "Web Application",
      featured: true,
      liveUrl: "https://madmindz.com/",
      githubUrl: "",
      year: 2025,
      status: "completed",
      client: "MadMindz",
      duration: "3–4 weeks",
      results: [
        "Flexible CMS for rapid publishing",
        "Improved lead quality via clearer services pages",
        "Snappy performance for SEO",
      ],
    },
    {
      id: 14,
      title: "Promoteam",
      description:
        "Optimized and extended a live WordPress site for an events/exhibitions company - faster and clearer.",
      longDescription:
        "Took over an existing build; improved performance, UX, and event/exhibition booking flows. Mobile-first adjustments and cleaner templates.",
      image: "/images/projects/promoteam.jpg",
      technologies: ["WordPress", "Elementor", "Evently"],
      category: "Web Application",
      featured: false,
      liveUrl: "https://promoteam.me/",
      githubUrl: "",
      year: 2024,
      status: "completed",
      client: "Promoteam",
      duration: "1–2 weeks",
      results: [
        "Smoother event discovery on mobile",
        "Improved website performance by 40% + enhanced UI",
        "Cleaner lead capture",
      ],
    },
    {
      id: 13,
      title: "TOFF",
      description:
        "Minimalist Shopify store with crisp layouts and performant flows.",
      longDescription:
        "Customizable sections for brand storytelling, responsive components, and tuned checkout path.",
      image: "/images/projects/toff.jpg",
      technologies: ["Shopify", "Liquid", "JavaScript", "CSS3"],
      category: "E-Commerce",
      featured: false,
      liveUrl: "https://toffbeirut.com/",
      githubUrl: "",
      year: 2023,
      status: "completed",
      client: "TOFF Beirut",
      duration: "2 weeks",
      results: [
        "Responsive UX across devices",
        "Streamlined cart and checkout",
        "Consistent product presentation",
      ],
    },
    {
      id: 12,
      title: "SmartFit KSA",
      description:
        "WordPress site for an EMS fitness center - clear, persuasive, and conversion-ready.",
      longDescription:
        "Direct navigation, persuasive sections for services and membership, and lead forms optimized for speed.",
      image: "/images/projects/smartfit.jpg",
      technologies: ["WordPress"],
      category: "Landing Page",
      featured: false,
      liveUrl: "https://smartfitksa.com/",
      githubUrl: "",
      year: 2023,
      status: "completed",
      client: "SmartFit KSA",
      duration: "1–2 weeks",
      results: [
        "Faster inquiry flow",
        "Clearer service breakdown",
        "Mobile-first structure",
      ],
    },

    // {
    //   id: 10,
    //   title: "Smart Space",
    //   description:
    //     "Custom WordPress for a smart solutions company - functional, responsive, and business-first.",
    //   longDescription:
    //     "Built around clarity and device reliability; trims fluff, emphasizes value and services.",
    //   image: "/images/projects/smartspace.jpg",
    //   technologies: ["WordPress"],
    //   category: "Landing Page",
    //   featured: false,
    //   liveUrl: "https://smartspace.com.au/",
    //   githubUrl: "",
    //   year: 2023,
    //   status: "completed",
    //   client: "Smart Space",
    //   duration: "1–2 weeks",
    //   results: [
    //     "Responsive templates",
    //     "Customized layouts and menu bar",
    //     "Better contact funnel",
    //   ],
    // },
    {
      id: 9,
      title: "Gino Pro Training",
      description:
        "Lean personal training site optimized for lead generation - fast, credible, and simple.",
      longDescription:
        "Direct structure with social proof, program sections, and focused CTAs for bookings.",
      image: "/images/projects/gino-pro.jpg",
      technologies: ["WordPress"],
      category: "Landing Page",
      featured: false,
      liveUrl: "https://ginopro-training.com/",
      githubUrl: "",
      year: 2023,
      status: "completed",
      client: "Gino Pro Training",
      duration: "1 week",
      results: ["Mobile-first layouts", "Clean, fast pages"],
    },
    {
      id: 8,
      title: "Med & More",
      description:
        "Medical services site with clean IA and easy navigation - built to reduce confusion and speed up booking.",
      longDescription:
        "Clear service taxonomy, readable typography, and pragmatic components to help users find what they need faster.",
      image: "/images/projects/med-and-more.jpg",
      technologies: ["WordPress"],
      category: "Landing Page",
      featured: false,
      liveUrl: "https://medandmore.co/",
      githubUrl: "",
      year: 2023,
      status: "completed",
      client: "Med & More",
      duration: "1–2 weeks",
      results: [
        "Task completion through clear IA",
        "Mobile-optimized and fast navigation",
      ],
    },
    {
      id: 7,
      title: "Stamina Club",
      description:
        "Dynamic gym website tailored for fitness audiences - bold visuals, clear offerings, fast flows.",
      longDescription:
        "Gym-specific sections and focused conversion elements for memberships and sessions.",
      image: "/images/projects/stamina-club.jpg",
      technologies: ["WordPress"],
      category: "Landing Page",
      featured: false,
      liveUrl: "https://staminaorder.com/stamina-club/",
      githubUrl: "",
      year: 2022,
      status: "completed",
      client: "Stamina Club",
      duration: "1 week",
      results: [
        "Faster path to booking",
        "Responsive schedules/sections",
        "Clearer value props",
      ],
    },
    {
      id: 6,
      title: "Shopify Review App",
      description:
        "Custom Shopify app for collecting and managing reviews - customization, moderation, and Liquid-compatible widgets.",
      longDescription:
        "React + Polaris UI admin with theme-safe embeds. Built for merchants to collect, curate, and publish reviews without breaking themes.",
      image: "/images/projects/shopify-review-app.jpg",
      technologies: ["React.js", "Shopify Polaris", "Liquid"],
      category: "Custom Development",
      featured: false,
      liveUrl: "",
      githubUrl: "",
      year: 2022,
      status: "completed",
      client: "Internal/Client App",
      duration: "3–4 weeks",
      results: [
        "Production ready shopify review app",
        "High UGC trust signals",
      ],
    },
    {
      id: 5,
      title: "Workflow Management System",
      description:
        "Modular Vue system that rewards user actions - real‑time updates and reusable workflows.",
      longDescription:
        "Trigger-based actions with a component architecture designed for scalability and smooth transitions.",
      image: "/images/projects/workflow-system.jpg",
      technologies: ["Vue.js"],
      category: "Custom Development",
      featured: false,
      liveUrl: "",
      githubUrl: "",
      year: 2021,
      status: "completed",
      client: "Internal/Client System",
      duration: "2–3 weeks",
      results: ["Real-time feedback loops", "High engagement via triggers"],
    },
    {
      id: 4,
      title: "HTML Drag‑and‑Drop Editor",
      description:
        "Custom template editor with real‑time preview and import/export - built for non‑technical users.",
      longDescription:
        "GrapesJS + Vue implementation with a simplified component palette and immediate visual feedback to accelerate template creation.",
      image: "/images/projects/html-dnd-editor.jpg",
      technologies: ["Vue.js", "GrapesJS"],
      category: "Custom Development",
      featured: false,
      liveUrl: "",
      githubUrl: "",
      year: 2021,
      status: "completed",
      client: "Internal/Client Tool",
      duration: "3 weeks",
      results: [
        "Lower learning curve for editors",
        "Portable code via import/export",
        "Faster iteration cycles",
      ],
    },
    // {
    //   id: 3,
    //   title: "Book Reading Platform",
    //   description:
    //     "Bilingual e‑reading site with lists, progress tracking, deep links, and in‑browser ePub reader.",
    //   longDescription:
    //     "Accessible, responsive reader experience in Arabic/English with chapter-level routing and personal libraries.",
    //   image: "/images/projects/book-reader.jpg",
    //   technologies: ["Nuxt.js", "Vue.js", "ePub.js"],
    //   category: "SaaS Platform",
    //   featured: false,
    //   liveUrl: "",
    //   githubUrl: "",
    //   year: 2021,
    //   status: "completed",
    //   client: "Reading Community",
    //   duration: "3–4 weeks",
    //   results: [
    //     "Faster resume‑reading via deep links",
    //     "Accessible reader UI",
    //     "Dual‑language support",
    //   ],
    // },
    // {
    //   id: 2,
    //   title: "E‑Commerce & Food Delivery",
    //   description:
    //     "Full platform for groceries and delivery with maps, payments, auth, and multilingual UX.",
    //   longDescription:
    //     "Geo‑aware address handling, location‑based recommendations, streamlined checkout, push notifications, and social login - designed for low friction on mobile.",
    //   image: "/images/projects/food-delivery.jpg",
    //   technologies: ["Nuxt.js", "Vue.js", "Google Maps API", "Stripe/PayPal"],
    //   category: "SaaS Platform",
    //   featured: false,
    //   liveUrl: "",
    //   githubUrl: "",
    //   year: 2020,
    //   status: "completed",
    //   client: "Delivery Startup",
    //   duration: "4–6 weeks",
    //   results: [
    //     "Faster checkout with saved addresses",
    //     "Reduced cart abandonment via push re‑engagement",
    //     "Multilingual UX for wider reach",
    //   ],
    // },
    // {
    //   id: 1,
    //   title: "Music Platform",
    //   description:
    //     "Custom music web app with continuous playback, robust auth, and advanced search/filters.",
    //   longDescription:
    //     "Nuxt/Vue app with role‑based access, REST endpoints, and performance tuning to keep streaming smooth under load.",
    //   image: "/images/projects/music-platform.jpg",
    //   technologies: ["Nuxt.js", "Vue.js", "REST"],
    //   category: "SaaS Platform",
    //   featured: false,
    //   liveUrl: "",
    //   githubUrl: "",
    //   year: 2019,
    //   status: "completed",
    //   client: "Music Community",
    //   duration: "4–6 weeks",
    //   results: [
    //     "Seamless audio continuity across pages",
    //     "Granular user roles and control",
    //     "Fast search with advanced filters",
    //   ],
    // },
  ]);

  // Reactive filter state
  const selectedCategory = ref("All");
  const searchQuery = ref("");
  const sortBy = ref("newest"); // newest, oldest, title

  // Computed filtered projects
  const filteredProjects = computed(() => {
    let projects = allProjects.value;

    // Filter by category
    if (selectedCategory.value !== "All") {
      projects = projects.filter(
        (project) => project.category === selectedCategory.value
      );
    }

    // Filter by search query
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      projects = projects.filter(
        (project) =>
          project.title.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some((tech) =>
            tech.toLowerCase().includes(query)
          )
      );
    }

    return projects;
  });

  // Get featured projects only
  const featuredProjects = computed(() =>
    allProjects.value.filter((project) => project.featured)
  );

  // Get project by ID
  const getProjectById = (id) => {
    return allProjects.value.find((project) => project.id === parseInt(id));
  };

  // Get related projects (same category, excluding current)
  const getRelatedProjects = (currentProject, limit = 3) => {
    return allProjects.value
      .filter(
        (project) =>
          project.id !== currentProject.id &&
          project.category === currentProject.category
      )
      .slice(0, limit);
  };

  // Get projects by technology
  const getProjectsByTechnology = (technology) => {
    return allProjects.value.filter((project) =>
      project.technologies.includes(technology)
    );
  };

  // Get all unique technologies
  const allTechnologies = computed(() => {
    const techs = new Set();
    allProjects.value.forEach((project) => {
      project.technologies.forEach((tech) => techs.add(tech));
    });
    return Array.from(techs).sort();
  });

  // Statistics
  const projectStats = computed(() => ({
    total: allProjects.value.length,
    completed: allProjects.value.filter((p) => p.status === "completed").length,
    featured: featuredProjects.value.length,
    categories: categories.value.length - 1, // Exclude 'All'
    technologies: allTechnologies.value.length,
  }));

  return {
    // Data
    allProjects: readonly(allProjects),
    categories: readonly(categories),

    // Filtered data
    filteredProjects,
    featuredProjects,

    // Filter state
    selectedCategory,
    searchQuery,
    sortBy,

    // Computed
    allTechnologies,
    projectStats,

    // Methods
    getProjectById,
    getRelatedProjects,
    getProjectsByTechnology,
  };
};

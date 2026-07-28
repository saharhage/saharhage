const STRAPI_URL =
  "https://meaningful-art-5d6c04fcf7.strapiapp.com/api/public-projects?populate=*&pagination[pageSize]=1000";

const FALLBACK_CATEGORIES = [
  "All",
  "Brand & Marketing",
  "E-Commerce",
  "SaaS Platform",
  "Web Application",
  "Custom Development",
];

const transformProject = (project) => ({
  id: project.id,
  documentId: project.documentId,
  title: project.title,
  description: project.description,
  image: project.image?.url,
  technologies: project.technologies || [],
  category: project.category,
  featured: project.featured || false,
  confidential: project.confidential || false,
  liveUrl: project.website || "",
  country: project.country,
  results: project.results || [],
  order: project.order || 0,
  year: new Date(project.createdAt).getFullYear(),
  status: "completed",
  client: project.title,
  createdAt: project.createdAt,
  updatedAt: project.updatedAt,
});

export const useProjects = () => {
  // Fetched during SSR so projects are in the server-rendered HTML.
  // Previously this ran client-side only, which meant search engines and
  // link previews saw an empty portfolio.
  //
  // Failure is non-fatal by design: if Strapi is slow or down the page still
  // renders, just without projects. Never let the CMS take the site down.
  const fetchProjectData = async () => {
    const response = await $fetch(STRAPI_URL, {
      timeout: 8000,
      headers: {
        "User-Agent": "saharhage.com",
        Accept: "application/json",
      },
    });

    if (!response?.data) return { projects: [], categories: FALLBACK_CATEGORIES, ok: false };

    const projects = response.data
      .map(transformProject)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const unique = [...new Set(response.data.map((p) => p.category))].filter(Boolean);

    return { projects, categories: ["All", ...unique.sort()], ok: true };
  };

  const { data, pending, error, refresh } = useAsyncData(
    "public-projects",
    async () => {
      try {
        return await fetchProjectData();
      } catch (err) {
        console.error("Failed to fetch projects (SSR):", err);
        // Non-fatal: the page still renders. The client retries below, so the
        // worst case matches the old client-only behaviour rather than a
        // blank portfolio.
        return { projects: [], categories: FALLBACK_CATEGORIES, ok: false };
      }
    },
    {
      default: () => ({ projects: [], categories: FALLBACK_CATEGORIES, ok: false }),
    },
  );

  // If the server could not reach the CMS, try again from the browser once
  // mounted. Server-side blocks (WAF, IP reputation, bot rules) usually do not
  // apply to a real browser request from the user's own network. This is what
  // guarantees the change can never be worse than the old client-only fetch.
  const clientRetried = ref(false);
  onMounted(async () => {
    if (data.value?.ok || clientRetried.value) return;
    clientRetried.value = true;
    try {
      data.value = await fetchProjectData();
    } catch (err) {
      console.error("Failed to fetch projects (client retry):", err);
    }
  });

  const allProjects = computed(() => data.value?.projects ?? []);
  const categories = computed(() => data.value?.categories ?? FALLBACK_CATEGORIES);
  const isLoading = pending;

  // Reactive filter state
  const selectedCategory = ref("All");
  const searchQuery = ref("");
  const sortBy = ref("newest");

  // Pagination state
  const currentPage = ref(1);
  const itemsPerPage = ref(6);

  const allFilteredProjects = computed(() => {
    let projects = allProjects.value;

    if (selectedCategory.value !== "All") {
      projects = projects.filter((p) => p.category === selectedCategory.value);
    }

    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      projects = projects.filter(
        (p) =>
          p.title?.toLowerCase().includes(query) ||
          p.description?.toLowerCase().includes(query) ||
          p.technologies.some((tech) => tech.toLowerCase().includes(query)),
      );
    }

    return projects;
  });

  // Derived, not written to during render (the old version mutated a ref
  // inside a computed, which is a side effect Vue does not guarantee).
  const totalPages = computed(() =>
    Math.ceil(allFilteredProjects.value.length / itemsPerPage.value),
  );

  // Clamp the page when filters shrink the result set.
  watch(allFilteredProjects, () => {
    if (currentPage.value > totalPages.value) currentPage.value = 1;
  });

  const filteredProjects = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    return allFilteredProjects.value.slice(start, start + itemsPerPage.value);
  });

  const featuredProjects = computed(() =>
    allProjects.value.filter((p) => p.featured),
  );

  const getProjectById = (id) =>
    allProjects.value.find((p) => p.id === parseInt(id));

  const getRelatedProjects = (currentProject, limit = 3) =>
    allProjects.value
      .filter(
        (p) => p.id !== currentProject.id && p.category === currentProject.category,
      )
      .slice(0, limit);

  const getProjectsByTechnology = (technology) =>
    allProjects.value.filter((p) => p.technologies.includes(technology));

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) currentPage.value = page;
  };

  const nextPage = () => {
    if (currentPage.value < totalPages.value) currentPage.value++;
  };

  const prevPage = () => {
    if (currentPage.value > 1) currentPage.value--;
  };

  const allTechnologies = computed(() => {
    const techs = new Set();
    allProjects.value.forEach((p) => p.technologies.forEach((t) => techs.add(t)));
    return Array.from(techs).sort();
  });

  const projectStats = computed(() => ({
    total: allProjects.value.length,
    completed: allProjects.value.filter((p) => p.status === "completed").length,
    featured: featuredProjects.value.length,
    categories: categories.value.length - 1,
    technologies: allTechnologies.value.length,
  }));

  return {
    allProjects,
    categories,
    isLoading,
    error,
    filteredProjects,
    featuredProjects,
    allFilteredProjects,
    selectedCategory,
    searchQuery,
    sortBy,
    currentPage,
    itemsPerPage,
    totalPages,
    allTechnologies,
    projectStats,
    getProjectById,
    getRelatedProjects,
    getProjectsByTechnology,
    fetchProjects: refresh,
    goToPage,
    nextPage,
    prevPage,
  };
};

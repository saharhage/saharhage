// Portfolio content lives in the repo (exported from Strapi, which is no
// longer used). Images are served from /public/images/portfolio.
import projectData from "~/data/projects.json";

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

const PROJECTS = projectData
  .map(transformProject)
  .sort((a, b) => (a.order || 0) - (b.order || 0));

const CATEGORIES = (() => {
  const unique = [...new Set(projectData.map((p) => p.category))].filter(Boolean);
  return unique.length ? ["All", ...unique.sort()] : FALLBACK_CATEGORIES;
})();

export const useProjects = () => {
  const allProjects = computed(() => PROJECTS);
  const categories = computed(() => CATEGORIES);
  const isLoading = ref(false);
  const error = ref(null);
  const refresh = async () => {};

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

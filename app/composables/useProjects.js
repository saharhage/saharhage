export const useProjects = () => {
  // Project categories for filtering - will be populated from API
  const categories = ref(["All"]);

  // All projects data - will be fetched from Strapi
  const allProjects = ref([]);
  const isLoading = ref(false);
  const error = ref(null);

  // Fetch projects from Strapi API
  const fetchProjects = async () => {
    isLoading.value = true;
    error.value = null;

    try {
      const response = await $fetch(
        "https://meaningful-art-5d6c04fcf7.strapiapp.com/api/public-projects?populate=*&pagination[pageSize]=1000",
      );

      if (response?.data) {
        // Transform Strapi data to match our component structure
        allProjects.value = response.data.map((project) => ({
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
        }));

        // Sort by order field
        allProjects.value.sort((a, b) => (a.order || 0) - (b.order || 0));

        // Extract unique categories from projects
        const uniqueCategories = [
          ...new Set(response.data.map((project) => project.category)),
        ];
        categories.value = ["All", ...uniqueCategories.sort()];
      }
    } catch (err) {
      console.error("Failed to fetch projects:", err);
      error.value = "Failed to load projects";

      // Fallback to static data if API fails
      allProjects.value = [];
      categories.value = [
        "All",
        "Brand & Marketing",
        "E-Commerce",
        "SaaS Platform",
        "Web Application",
        "Custom Development",
      ];
    } finally {
      isLoading.value = false;
    }
  };

  // Initialize data on composable creation
  if (process.client) {
    fetchProjects();
  }

  // Reactive filter state
  const selectedCategory = ref("All");
  const searchQuery = ref("");
  const sortBy = ref("newest"); // newest, oldest, title

  // Pagination state
  const currentPage = ref(1);
  const itemsPerPage = ref(6);
  const totalPages = ref(0);

  // Computed filtered projects (without pagination)
  const allFilteredProjects = computed(() => {
    let projects = allProjects.value;

    // Filter by category
    if (selectedCategory.value !== "All") {
      projects = projects.filter(
        (project) => project.category === selectedCategory.value,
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
            tech.toLowerCase().includes(query),
          ),
      );
    }

    // Update total pages when filters change
    totalPages.value = Math.ceil(projects.length / itemsPerPage.value);

    // Reset to first page when filters change
    if (currentPage.value > totalPages.value && totalPages.value > 0) {
      currentPage.value = 1;
    }

    return projects;
  });

  // Computed paginated projects
  const filteredProjects = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage.value;
    const end = start + itemsPerPage.value;
    return allFilteredProjects.value.slice(start, end);
  });

  // Get featured projects only
  const featuredProjects = computed(() =>
    allProjects.value.filter((project) => project.featured),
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
          project.category === currentProject.category,
      )
      .slice(0, limit);
  };

  // Get projects by technology
  const getProjectsByTechnology = (technology) => {
    return allProjects.value.filter((project) =>
      project.technologies.includes(technology),
    );
  };

  // Pagination methods
  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page;
    }
  };

  const nextPage = () => {
    if (currentPage.value < totalPages.value) {
      currentPage.value++;
    }
  };

  const prevPage = () => {
    if (currentPage.value > 1) {
      currentPage.value--;
    }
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

    // Loading states
    isLoading: readonly(isLoading),
    error: readonly(error),

    // Filtered data
    filteredProjects,
    featuredProjects,
    allFilteredProjects,

    // Filter state
    selectedCategory,
    searchQuery,
    sortBy,

    // Pagination state
    currentPage,
    itemsPerPage,
    totalPages: readonly(totalPages),

    // Computed
    allTechnologies,
    projectStats,

    // Methods
    getProjectById,
    getRelatedProjects,
    getProjectsByTechnology,
    fetchProjects,
    goToPage,
    nextPage,
    prevPage,
  };
};

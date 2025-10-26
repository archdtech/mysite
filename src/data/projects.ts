// @ts-nocheck
import { getAllProjectItems, ProjectContent } from "@/utils/projects-content";

interface ProjectsData {
  title: string;
  description: string;
  categories: string[];
  items: ProjectContent[];
  featuredItems: ProjectContent[];
}

export async function getProjectsData(): Promise<ProjectsData> {
  const items = await getAllProjectItems();

  // Add manual projects to the items array, removing duplicates
  const seenSlugs = new Set();
  const filteredManualProjects = manualProjects.filter(project => {
    const duplicate = seenSlugs.has(project.slug);
    seenSlugs.add(project.slug);
    return !duplicate;
  });

  filteredManualProjects.forEach(project => {
    const exists = items.some(item => item.slug === project.slug);
    if (!exists) {
      items.push(project);
    }
  });

  // Make sure all static projects are included, removing duplicates
  await import("@/data/projects-list").then(({ staticProjects }) => {
    if (staticProjects && staticProjects.length > 0) {
      const filteredStaticProjects = staticProjects.filter(project => {
        const duplicate = seenSlugs.has(project.slug);
        seenSlugs.add(project.slug);
        return !duplicate;
      });
      filteredStaticProjects.forEach(project => {
        const exists = items.some(item => item.slug === project.slug);
        if (!exists) {
          items.push(project);
        }
      });
    }
  });

  // Combine all projects and filter out duplicates by slug
  const projectSet = new Map();
  items.forEach(project => {
    if (!projectSet.has(project.slug)) {
      projectSet.set(project.slug, project);
    } else {
      console.log('Filtering out duplicate project:', project.slug);
    }
  });

  const combinedProjects = Array.from(projectSet.values());


  // Log the projects data for debugging
  console.log('Projects data loaded:', combinedProjects.length, 'items');
  console.log('Projects with "Design" category:',
    combinedProjects.filter(item =>
      item.category === 'Design' ||
      (Array.isArray(item.category) && item.category.includes('Design')) ||
      (item.categories && Array.isArray(item.categories) && item.categories.includes('Design'))
    ).map(p => p.slug)
  );

  return {
    title: "Projects",
    description: "A showcase of my work, side projects, and experiments.",
    categories: ["All"],  // Categories are dynamically extracted in the Projects component
    items: combinedProjects,
    featuredItems: combinedProjects.filter(item => item.featured)
  };
}

// Define manual projects that should be included
const manualProjects = [
  {
    id: "video-portfolio",
    slug: "video-portfolio",
    title: "Digital Architecture & Product Design Portfolio",
    description: "A comprehensive showcase of digital strategy, product design, and development projects demonstrating expertise in creating innovative digital solutions",
    thumbnail: "/images/projects/video-portfolio/video-thumbnail.jpg",
    category: ["Digital", "Design", "Strategy"],
    date: "2024-03-29",
    featured: true
  },
  {
    id: "majesticq-branding",
    slug: "majesticq-branding",
    title: "MajesticQ - Premium Animal Care",
    description: "Comprehensive brand identity and e-commerce platform for natural horse grooming and animal care products",
    thumbnail: "/images/projects/majesticq/majesticq-thumb.png",
    category: ["Branding", "E-commerce", "Design"],
    date: "2024-03-20",
    featured: true
  },
  {
    id: "khalifa",
    slug: "khalifa",
    title: "Khalifa Lounge - Comprehensive Design & Renovation",
    description: "A multidisciplinary project encompassing branding, interior design, furniture design, and architectural renovation for a premium nargile bar",
    thumbnail: "/images/projects/Khalifa/Khalifa-Art-closup-diamond.jpg",
    category: ["Branding", "Interior", "Architecture", "Furniture"],
    date: "2024-03-15",
    featured: true
  },
  {
    id: "alaser4x4",
    slug: "alaser4x4",
    title: "Alaser4x4 - Branding & Identity",
    description: "Full branding and website design for an automotive modification company specializing in desert racing vehicles",
    thumbnail: "/images/projects/Alaser4x4/alaserlogofinal.jpg",
    category: ["Branding", "Design"],
    date: "2024-03-01",
    featured: true
  },
  {
    id: "eqiro-branding",
    slug: "eqiro-branding",
    title: "EQIRO - Branding Project",
    description: "Building a visual identity for a venture builder focused on impact and innovation",
    thumbnail: "/images/projects/eqiro/eqiro-thumb.png",
    category: "Design",
    date: "2024-01-01",
    featured: true
  },
  // Other manual projects...
];
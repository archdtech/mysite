
# Portfolio Structure

This document explains the portfolio structure and how to add new portfolio items to the website.

## Folder Structure

The portfolio is organized as follows:

```
public/images/portfolio/
├── branding/
├── web-design/
├── illustrations/
├── ui-ux/
├── photography/
```

Each category folder contains image files that are automatically loaded and displayed in the portfolio section.

## Adding New Portfolio Items

### Step 1: Prepare Your Images

1. Optimize your images for web (recommended max size: 1200px width, file size under 300KB)
2. Use descriptive filenames (e.g., `project-name-feature.jpg`)
3. Prepare both thumbnail and full-size versions if needed

### Step 2: Add to the Correct Category

1. Place your images in the appropriate category folder:
   - `/public/images/portfolio/branding/` - for branding work
   - `/public/images/portfolio/web-design/` - for web design projects
   - `/public/images/portfolio/illustrations/` - for illustration work
   - `/public/images/portfolio/ui-ux/` - for UI/UX design
   - `/public/images/portfolio/photography/` - for photography

### Step 3: Add Placeholder Images (Optional)

Each category should have placeholders to ensure consistent display:
- `placeholder-1.jpg`
- `placeholder-2.jpg`
- `placeholder-3.jpg`

### Step 4: Create Project Detail (For Featured Projects)

For detailed project pages, create a markdown file in:
```
public/content/projects/
```

Use the following frontmatter template:

```md
---
id: project-unique-id
title: "Project Title"
date: "YYYY-MM-DD"
category: "Web Design"
thumbnail: "/images/projects/thumbnail.jpg"
heroImage: "/images/projects/hero.jpg"
technologies: ["HTML/CSS", "JavaScript", "React", "Figma"]
description: "A brief description of the project focusing on goals and outcomes."
client: "Client Name"
timeline: "Duration"
role: "Your Role"
gallery: [
  {
    "url": "/images/projects/image1.jpg",
    "caption": "Caption for image 1"
  },
  {
    "url": "/images/projects/image2.jpg",
    "caption": "Caption for image 2"
  }
]
---

# Project Content

Put your project content here using Markdown.
```

## Displaying Projects

The portfolio items are automatically loaded by the application. The system will:

1. Scan the directory structure
2. Generate thumbnails/previews
3. Create clickable galleries
4. Link to detailed project pages when available

## Web Design Projects Structure

For web design projects specifically:
- Use screenshots that clearly show the design
- Include responsive views when possible (desktop, tablet, mobile)
- Consider adding mockups showing the design in context (e.g., on a device)
- For detailed case studies, include process work and wireframes


# Image Documentation

This document provides guidelines for images used in the project.

## Image Categories

### Portfolio Images
- Located in: `/public/images/portfolio/[folder_name]/`
- Used for: Portfolio gallery and detail views
- Format: JPG/PNG
- Recommended size: 1200x800px

### Project Images
- Located in: `/public/images/projects/`
- Used for: Project case studies and documentation
- Format: JPG/PNG
- Recommended size: 1600x900px

## Image Layout Tags

The project supports several layout options for displaying images:

### Single Image
```
<single-image>
![Alt Text](/path/to/image.jpg)
</single-image>
```

### Double Image (Two-column)
```
<double-image>
![Alt Text 1](/path/to/image1.jpg)
![Alt Text 2](/path/to/image2.jpg)
</double-image>
```

### Triple Image (Three-column)
```
<triple-image>
![Alt Text 1](/path/to/image1.jpg)
![Alt Text 2](/path/to/image2.jpg)
![Alt Text 3](/path/to/image3.jpg)
</triple-image>
```

## Image Optimization

For optimal performance:
1. Compress images before uploading
2. Use appropriate image formats (JPG for photos, PNG for graphics with transparency)
3. Consider using WebP format for better compression
4. Keep file sizes under 500KB when possible

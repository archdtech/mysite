# Portfolio Folder Guide

This guide explains how to add a new folder with images to the portfolio section of the website. Follow these steps carefully to ensure your new folder works correctly the first time.

## 1. Create the Physical Folder

1. Navigate to the `/public/images/portfolio/` directory
2. Create a new folder with your desired name (e.g., `Photography`)
   - **Important**: Remember that folder names are case-sensitive
   - Use a clear, descriptive name without spaces (use hyphens instead, e.g., `digital-art`)
   - The folder name will be displayed in the UI, so choose something presentable

## 2. Add Images to the Folder

1. Add your images to the newly created folder
2. Ensure all images are in a web-friendly format (JPG, PNG, WebP)
3. For best performance:
   - Optimize images for web (compress them)
   - Use consistent dimensions (recommended: 800×600 or similar aspect ratio)
   - Keep file sizes under 500KB when possible

## 3. Update the Portfolio Configuration

Open the file: `src/utils/portfolio-utils.ts` and update the `folderImageMap` object:

```typescript
export const folderImageMap: Record<string, string[]> = {
  // Existing folders...
  
  // Add your new folder here with the EXACT same name as the physical folder
  "Photography": [
    "image1.jpg",
    "image2.jpg",
    "image3.png",
    // List all image filenames in your folder
  ],
};
```

**Critical Notes:**
- The folder name in the code MUST match the physical folder name exactly, including capitalization
- Only list image files that actually exist in the folder
- Include the file extension for each image

## 4. Verify Your Changes

Before deploying, run the image validation script to ensure all images are properly configured:

1. Open your browser's developer console (F12)
2. Run the following command:

```javascript
import('/src/utils/image-validator.js').then(module => {
  module.validateAllPortfolioImages();
});
```

This will check all portfolio images and report any issues in the console.

## 5. Test the New Folder

1. Navigate to the portfolio section of your website
2. Your new folder should appear in the portfolio grid
3. Click on it to view the gallery of images
4. Verify that all images load correctly

## Troubleshooting

If images aren't displaying correctly:

1. **Check folder name case**: Ensure the folder name in `folderImageMap` exactly matches the physical folder name
2. **Verify image filenames**: Make sure all listed filenames exist in the folder with the exact spelling and extension
3. **Check browser console**: Look for any errors related to image loading
4. **Clear cache**: Try clearing your browser cache or using incognito mode to test
5. **Run validation**: Use the image validation script to identify any configuration issues

## Advanced: Adding Image Captions

If you want to add captions to your images:

```typescript
export const folderImageMap: Record<string, string[]> = {
  "Photography": [
    "sunset-beach.jpg",  // This filename will be converted to "Sunset Beach" caption
    "mountain-view.jpg", // This becomes "Mountain View"
  ],
};
```

For the "webdev" folder specifically, you can use a special format for filenames:
`project-name_description.jpg` which will extract "description" as the caption.

## Remember

- The portfolio system is designed to only load images that are explicitly listed in the configuration
- This prevents errors from trying to load non-existent images
- Always keep the configuration in sync with the actual files in your folders

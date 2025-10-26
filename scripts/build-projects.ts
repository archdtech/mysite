import fs from 'fs/promises';
import path from 'path';

async function buildProjectsList() {
  const projectsDir = path.join(process.cwd(), 'public', 'content', 'projects');
  const outputPath = path.join(process.cwd(), 'src', 'data', 'projects-list.ts');
  
  try {
    // Create the data directory if it doesn't exist
    const dataDir = path.dirname(outputPath);
    try {
      await fs.access(dataDir);
    } catch {
      await fs.mkdir(dataDir, { recursive: true });
      console.log(`Created data directory: ${dataDir}`);
    }
    
    // Create the projects directory if it doesn't exist
    try {
      await fs.access(projectsDir);
    } catch {
      await fs.mkdir(projectsDir, { recursive: true });
      console.log(`Created projects directory: ${projectsDir}`);
      
      // Since we just created an empty directory, we'll proceed with empty project list
      const emptyContent = `// This file is auto-generated. Do not edit it manually.
// Empty list generated because projects directory was just created
export const projectsList = [] as const;
`;
      await fs.writeFile(outputPath, emptyContent, 'utf-8');
      console.log('Successfully generated empty projects list');
      return; // Exit early since we already wrote the file
    }
    
    // Get all markdown files
    let files: string[] = [];
    try {
      files = await fs.readdir(projectsDir);
    } catch (readError) {
      console.warn(`Warning: Could not read projects directory. Using empty list instead.`);
      files = [];
    }
    
    const projectFiles = files.filter(file => file.endsWith('.md'));
    
    console.log("Available project files:", projectFiles);
    
    // Extract IDs (filenames without .md extension)
    const projectIds = projectFiles
      .map(file => file.replace('.md', ''))
      // Only include ultiro-branding and eqiro-branding
      .filter(id => id === 'ultiro-branding' || id === 'eqiro-branding');
    
    console.log("Filtered project IDs:", projectIds);
    
    // Generate the TypeScript content
    const content = `// This file is auto-generated. Do not edit it manually.
// Generated on ${new Date().toISOString()}
export const projectsList = ${JSON.stringify(projectIds, null, 2)} as const;
`;
    
    // Write the file
    await fs.writeFile(outputPath, content, 'utf-8');
    
    console.log('Successfully generated projects list');
  } catch (error) {
    console.error('Error building projects list:', error);
    
    // Create a fallback file instead of exiting
    try {
      const fallbackContent = `// Fallback file generated due to error
// Generated on ${new Date().toISOString()}
export const projectsList = [] as const;
`;
      
      // Create the data directory if needed
      const dataDir = path.dirname(outputPath);
      try {
        await fs.access(dataDir);
      } catch {
        await fs.mkdir(dataDir, { recursive: true });
      }
      
      await fs.writeFile(outputPath, fallbackContent, 'utf-8');
      console.log('Generated fallback projects list file');
    } catch (fallbackError) {
      console.error('Failed to create fallback file:', fallbackError);
      process.exit(1);
    }
  }
}

buildProjectsList();

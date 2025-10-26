import fs from 'fs';
import path from 'path';

const INSIGHTS_DIR = path.join(process.cwd(), 'public', 'content', 'insights');
const OUTPUT_FILE = path.join(process.cwd(), 'src', 'data', 'insights-list.ts');

function generateInsightsList() {
  try {
    // Create data directory if it doesn't exist
    const dataDir = path.dirname(OUTPUT_FILE);
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
      console.log(`Created data directory: ${dataDir}`);
    }

    // Create insights directory if it doesn't exist
    if (!fs.existsSync(INSIGHTS_DIR)) {
      fs.mkdirSync(INSIGHTS_DIR, { recursive: true });
      console.log(`Created insights directory: ${INSIGHTS_DIR}`);
    }

    // Read all markdown files from insights directory, or use empty array if none exist
    let insightFiles: string[] = [];
    try {
      insightFiles = fs.readdirSync(INSIGHTS_DIR)
        .filter(file => file.endsWith('.md'))
        .map(file => path.basename(file, '.md'));
    } catch (readError) {
      console.warn(`Warning: Could not read insights directory. Using empty list instead.`);
      // Continue with empty array
    }

    // Generate TypeScript content
    const content = `// This file is auto-generated. Do not edit manually.
// Generated on ${new Date().toISOString()}

export const insightsList = ${JSON.stringify(insightFiles, null, 2)} as const;

export type InsightId = typeof insightsList[number];
`;

    // Write the file
    fs.writeFileSync(OUTPUT_FILE, content);
    console.log(`✅ Generated insights list with ${insightFiles.length} items`);
    console.log(`📝 Output written to: ${path.relative(process.cwd(), OUTPUT_FILE)}`);
  } catch (error) {
    console.error('❌ Error generating insights list:', error);
    // Write fallback file instead of exiting
    try {
      const fallbackContent = `// Fallback file generated due to error
// Generated on ${new Date().toISOString()}

export const insightsList = [] as const;

export type InsightId = typeof insightsList[number];
`;
      // Create data directory if needed
      const dataDir = path.dirname(OUTPUT_FILE);
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      
      fs.writeFileSync(OUTPUT_FILE, fallbackContent);
      console.log('✅ Generated fallback insights list file');
    } catch (fallbackError) {
      console.error('Failed to create fallback file:', fallbackError);
      process.exit(1);
    }
  }
}

generateInsightsList();

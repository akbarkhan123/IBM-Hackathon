/**
 * Documentation Generator
 * Generates comprehensive documentation from code analysis
 * 
 * This module leverages IBM Bob IDE's understanding to create
 * clear, consistent documentation following best practices.
 */

import fs from 'fs/promises';
import path from 'path';
import { analyzeCode, extractFunctionSignatures } from '../analyzer/codeParser.js';
import { logger } from '../utils/logger.js';
import { ensureDirectoryExists } from '../utils/fileHandler.js';

/**
 * Generate documentation for a code file
 * @param {string} filePath - Path to the source file
 * @param {string} outputDir - Directory for generated documentation
 * @returns {Promise<string>} Path to generated documentation
 */
export async function generateDocumentation(filePath, outputDir = './docs') {
  try {
    logger.info(`Generating documentation for: ${filePath}`);
    
    // Analyze the code
    const analysis = await analyzeCode(filePath);
    
    // Generate documentation content
    const docContent = await createDocumentation(analysis);
    
    // Ensure output directory exists
    await ensureDirectoryExists(outputDir);
    
    // Create output file path
    const fileName = path.basename(filePath, path.extname(filePath));
    const outputPath = path.join(outputDir, `${fileName}.md`);
    
    // Write documentation
    await fs.writeFile(outputPath, docContent, 'utf-8');
    
    logger.success(`Documentation generated: ${outputPath}`);
    return outputPath;
  } catch (error) {
    logger.error(`Failed to generate documentation: ${error.message}`);
    throw error;
  }
}

/**
 * Create documentation content from analysis
 * @param {Object} analysis - Code analysis results
 * @returns {Promise<string>} Markdown documentation
 */
async function createDocumentation(analysis) {
  const sections = [];
  
  // Header
  sections.push(`# ${analysis.fileName}\n`);
  sections.push(`> Auto-generated documentation by IBM Bob IDE\n`);
  
  // Overview
  sections.push(`## Overview\n`);
  sections.push(`**File:** \`${analysis.filePath}\``);
  sections.push(`**Lines of Code:** ${analysis.linesOfCode}`);
  sections.push(`**Complexity:** ${analysis.complexityScore}\n`);
  
  // Imports
  if (analysis.imports.length > 0) {
    sections.push(`## Dependencies\n`);
    sections.push(`This module imports the following dependencies:\n`);
    
    analysis.imports.forEach(imp => {
      sections.push(`- \`${imp.source}\``);
      if (imp.specifiers.length > 0) {
        const imports = imp.specifiers.map(s => s.imported).join(', ');
        sections.push(`  - Imports: ${imports}`);
      }
    });
    sections.push('');
  }
  
  // Classes
  if (analysis.classes.length > 0) {
    sections.push(`## Classes\n`);
    
    for (const cls of analysis.classes) {
      sections.push(`### \`${cls.name}\`\n`);
      
      if (cls.superClass) {
        sections.push(`Extends: \`${cls.superClass}\`\n`);
      }
      
      sections.push(`**Methods:**\n`);
      
      if (cls.methods.length === 0) {
        sections.push(`- No methods defined\n`);
      } else {
        cls.methods.forEach(method => {
          const modifiers = [];
          if (method.static) modifiers.push('static');
          if (method.async) modifiers.push('async');
          
          const prefix = modifiers.length > 0 ? `${modifiers.join(' ')} ` : '';
          sections.push(`- \`${prefix}${method.name}()\` - ${method.kind}`);
        });
        sections.push('');
      }
    }
  }
  
  // Functions
  if (analysis.functions.length > 0) {
    sections.push(`## Functions\n`);
    
    const signatures = extractFunctionSignatures(analysis);
    
    for (const fn of signatures) {
      sections.push(`### \`${fn.name}()\`\n`);
      sections.push(`**Signature:**`);
      sections.push(`\`\`\`javascript`);
      sections.push(fn.signature);
      sections.push(`\`\`\`\n`);
      
      sections.push(`**Parameters:**`);
      if (fn.params.length === 0) {
        sections.push(`- None\n`);
      } else {
        fn.params.forEach(param => {
          sections.push(`- \`${param}\` - Description needed`);
        });
        sections.push('');
      }
      
      sections.push(`**Returns:**`);
      sections.push(`- Return type and description needed\n`);
      
      sections.push(`**Description:**`);
      sections.push(`Add detailed description of what this function does.\n`);
      
      if (fn.isAsync) {
        sections.push(`**Note:** This is an async function.\n`);
      }
    }
  }
  
  // Exports
  if (analysis.exports.length > 0) {
    sections.push(`## Exports\n`);
    sections.push(`This module exports:\n`);
    
    analysis.exports.forEach(exp => {
      sections.push(`- \`${exp.name}\` (${exp.type})`);
    });
    sections.push('');
  }
  
  // Usage Example
  sections.push(`## Usage Example\n`);
  sections.push(`\`\`\`javascript`);
  
  if (analysis.imports.length > 0) {
    const firstExport = analysis.exports[0];
    if (firstExport) {
      if (firstExport.type === 'default') {
        sections.push(`import ${firstExport.name} from './${analysis.fileName}';`);
      } else {
        sections.push(`import { ${firstExport.name} } from './${analysis.fileName}';`);
      }
      sections.push('');
      sections.push(`// Example usage`);
      sections.push(`// Add your usage example here`);
    }
  } else {
    sections.push(`// Add usage example here`);
  }
  
  sections.push(`\`\`\`\n`);
  
  // Notes
  sections.push(`## Notes\n`);
  sections.push(`- This documentation was auto-generated and should be reviewed`);
  sections.push(`- Add specific implementation details and examples`);
  sections.push(`- Update parameter and return type descriptions`);
  sections.push(`- Consider adding error handling documentation\n`);
  
  // Footer
  sections.push(`---`);
  sections.push(`*Generated by IBM Bob IDE Code Documentation Generator*`);
  sections.push(`*Date: ${new Date().toISOString()}*`);
  
  return sections.join('\n');
}

/**
 * Generate API reference documentation for multiple files
 * @param {Array<string>} filePaths - Array of file paths
 * @param {string} outputDir - Output directory
 * @returns {Promise<string>} Path to API reference
 */
export async function generateAPIReference(filePaths, outputDir = './docs') {
  try {
    logger.info('Generating API reference...');
    
    const sections = [];
    sections.push(`# API Reference\n`);
    sections.push(`> Auto-generated API documentation\n`);
    
    for (const filePath of filePaths) {
      const analysis = await analyzeCode(filePath);
      
      sections.push(`## ${analysis.fileName}\n`);
      
      // Add functions
      if (analysis.functions.length > 0) {
        const signatures = extractFunctionSignatures(analysis);
        signatures.forEach(fn => {
          sections.push(`### ${fn.name}`);
          sections.push(`\`${fn.signature}\`\n`);
        });
      }
      
      // Add classes
      if (analysis.classes.length > 0) {
        analysis.classes.forEach(cls => {
          sections.push(`### ${cls.name} (Class)`);
          sections.push(`Methods: ${cls.methods.map(m => m.name).join(', ')}\n`);
        });
      }
    }
    
    const outputPath = path.join(outputDir, 'API_REFERENCE.md');
    await fs.writeFile(outputPath, sections.join('\n'), 'utf-8');
    
    logger.success(`API reference generated: ${outputPath}`);
    return outputPath;
  } catch (error) {
    logger.error(`Failed to generate API reference: ${error.message}`);
    throw error;
  }
}

// Made with Bob

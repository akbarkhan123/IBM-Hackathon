/**
 * Bob IDE Commands
 * Custom commands and integrations for IBM Bob IDE
 * 
 * This module provides specialized commands that leverage Bob's
 * context awareness and AI capabilities for enhanced productivity.
 */

import { analyzeCode } from '../analyzer/codeParser.js';
import { generateDocumentation } from '../generator/docGenerator.js';
import { generateTests } from '../generator/testGenerator.js';
import { logger } from '../utils/logger.js';

/**
 * Bob command: Analyze and explain code
 * Usage in Bob IDE: @file <path> explain this code
 * 
 * @param {string} filePath - Path to file
 * @returns {Promise<string>} Explanation
 */
export async function explainCode(filePath) {
  try {
    const analysis = await analyzeCode(filePath);
    
    const explanation = `
# Code Explanation: ${analysis.fileName}

## Overview
This file contains ${analysis.functions.length} function(s) and ${analysis.classes.length} class(es).
Complexity: ${analysis.complexityScore}

## Structure
${analysis.functions.length > 0 ? `
### Functions
${analysis.functions.map(f => `- ${f.name}(${f.params.join(', ')})`).join('\n')}
` : ''}

${analysis.classes.length > 0 ? `
### Classes
${analysis.classes.map(c => `- ${c.name}${c.superClass ? ` extends ${c.superClass}` : ''}`).join('\n')}
` : ''}

## Dependencies
${analysis.imports.length > 0 ? analysis.imports.map(i => `- ${i.source}`).join('\n') : 'No external dependencies'}

## Recommendations
${analysis.complexityScore === 'High' || analysis.complexityScore === 'Very High' 
  ? '⚠️ Consider refactoring to reduce complexity' 
  : '✓ Complexity is manageable'}
    `.trim();
    
    return explanation;
  } catch (error) {
    logger.error(`Failed to explain code: ${error.message}`);
    throw error;
  }
}

/**
 * Bob command: Quick documentation generation
 * Usage in Bob IDE: @file <path> generate quick docs
 * 
 * @param {string} filePath - Path to file
 * @returns {Promise<string>} Documentation path
 */
export async function quickDocs(filePath) {
  try {
    logger.info('Generating quick documentation...');
    const docPath = await generateDocumentation(filePath, './docs');
    return `Documentation generated: ${docPath}`;
  } catch (error) {
    logger.error(`Failed to generate quick docs: ${error.message}`);
    throw error;
  }
}

/**
 * Bob command: Quick test generation
 * Usage in Bob IDE: @file <path> generate quick tests
 * 
 * @param {string} filePath - Path to file
 * @returns {Promise<string>} Test file path
 */
export async function quickTests(filePath) {
  try {
    logger.info('Generating quick tests...');
    const testPath = await generateTests(filePath, './tests');
    return `Tests generated: ${testPath}`;
  } catch (error) {
    logger.error(`Failed to generate quick tests: ${error.message}`);
    throw error;
  }
}

/**
 * Bob command: Complete processing
 * Usage in Bob IDE: @file <path> process completely
 * 
 * @param {string} filePath - Path to file
 * @returns {Promise<Object>} Processing results
 */
export async function completeProcess(filePath) {
  try {
    logger.section('Complete Processing');
    
    // Step 1: Analyze
    logger.info('Step 1: Analyzing code...');
    const analysis = await analyzeCode(filePath);
    logger.success('Analysis complete');
    
    // Step 2: Generate documentation
    logger.info('Step 2: Generating documentation...');
    const docPath = await generateDocumentation(filePath, './docs');
    logger.success('Documentation generated');
    
    // Step 3: Generate tests
    logger.info('Step 3: Generating tests...');
    const testPath = await generateTests(filePath, './tests');
    logger.success('Tests generated');
    
    return {
      analysis,
      documentation: docPath,
      tests: testPath,
      summary: `
✓ Analysis: ${analysis.functions.length} functions, ${analysis.classes.length} classes
✓ Documentation: ${docPath}
✓ Tests: ${testPath}
      `.trim(),
    };
  } catch (error) {
    logger.error(`Complete processing failed: ${error.message}`);
    throw error;
  }
}

/**
 * Bob command: Code quality check
 * Usage in Bob IDE: @file <path> check quality
 * 
 * @param {string} filePath - Path to file
 * @returns {Promise<Object>} Quality report
 */
export async function checkQuality(filePath) {
  try {
    const analysis = await analyzeCode(filePath);
    
    const issues = [];
    const recommendations = [];
    
    // Check complexity
    if (analysis.complexityScore === 'Very High') {
      issues.push('Very high complexity detected');
      recommendations.push('Consider breaking down complex functions');
    } else if (analysis.complexityScore === 'High') {
      issues.push('High complexity detected');
      recommendations.push('Review and simplify complex logic');
    }
    
    // Check function count
    if (analysis.functions.length > 20) {
      issues.push('Large number of functions in single file');
      recommendations.push('Consider splitting into multiple modules');
    }
    
    // Check for documentation
    if (analysis.exports.length > 0 && analysis.functions.length > 0) {
      recommendations.push('Ensure all exported functions are documented');
    }
    
    // Check for tests
    recommendations.push('Verify test coverage for all functions');
    
    return {
      file: analysis.fileName,
      score: calculateQualityScore(analysis, issues),
      issues,
      recommendations,
      metrics: {
        linesOfCode: analysis.linesOfCode,
        functions: analysis.functions.length,
        classes: analysis.classes.length,
        complexity: analysis.complexityScore,
      },
    };
  } catch (error) {
    logger.error(`Quality check failed: ${error.message}`);
    throw error;
  }
}

/**
 * Calculate quality score
 * @param {Object} analysis - Code analysis
 * @param {Array} issues - Detected issues
 * @returns {number} Score out of 100
 */
function calculateQualityScore(analysis, issues) {
  let score = 100;
  
  // Deduct for complexity
  if (analysis.complexityScore === 'Very High') score -= 30;
  else if (analysis.complexityScore === 'High') score -= 20;
  else if (analysis.complexityScore === 'Medium') score -= 10;
  
  // Deduct for issues
  score -= issues.length * 10;
  
  // Deduct for large files
  if (analysis.linesOfCode > 500) score -= 10;
  if (analysis.linesOfCode > 1000) score -= 20;
  
  return Math.max(0, score);
}

/**
 * Bob skill: Documentation workflow
 * Demonstrates a complete documentation workflow using Bob
 */
export const documentationWorkflow = {
  name: 'Documentation Workflow',
  description: 'Complete workflow for documenting a codebase',
  steps: [
    {
      step: 1,
      action: 'Analyze codebase structure',
      command: 'analyze',
      bobPrompt: '@folder src/ analyze all files',
    },
    {
      step: 2,
      action: 'Generate documentation for each file',
      command: 'generate-docs',
      bobPrompt: '@folder src/ generate documentation',
    },
    {
      step: 3,
      action: 'Create API reference',
      command: 'create-api-ref',
      bobPrompt: 'Create comprehensive API reference from all docs',
    },
    {
      step: 4,
      action: 'Review and enhance',
      command: 'review',
      bobPrompt: 'Review generated docs and suggest improvements',
    },
  ],
};

/**
 * Bob skill: Testing workflow
 * Demonstrates a complete testing workflow using Bob
 */
export const testingWorkflow = {
  name: 'Testing Workflow',
  description: 'Complete workflow for creating comprehensive tests',
  steps: [
    {
      step: 1,
      action: 'Analyze code for testability',
      command: 'analyze',
      bobPrompt: '@folder src/ identify functions needing tests',
    },
    {
      step: 2,
      action: 'Generate unit tests',
      command: 'generate-tests',
      bobPrompt: '@folder src/ generate unit tests',
    },
    {
      step: 3,
      action: 'Add edge case tests',
      command: 'add-edge-cases',
      bobPrompt: 'Add edge case tests for critical functions',
    },
    {
      step: 4,
      action: 'Run and verify coverage',
      command: 'test',
      bobPrompt: 'Run tests and check coverage',
    },
  ],
};

// Made with Bob

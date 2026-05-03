/**
 * Code Parser
 * Analyzes JavaScript code structure using Babel parser
 * 
 * This module is designed to work with IBM Bob IDE's context understanding
 * to provide deep code analysis capabilities.
 */

import { parse } from '@babel/parser';
import traverse from '@babel/traverse';
import fs from 'fs/promises';
import path from 'path';
import { logger } from '../utils/logger.js';

/**
 * Parse and analyze a JavaScript file
 * @param {string} filePath - Path to the file to analyze
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeCode(filePath) {
  try {
    logger.info(`Analyzing: ${filePath}`);
    
    // Read file content
    const code = await fs.readFile(filePath, 'utf-8');
    
    // Parse the code into an AST
    const ast = parse(code, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript'],
    });
    
    // Initialize analysis results
    const analysis = {
      filePath,
      fileName: path.basename(filePath),
      functions: [],
      classes: [],
      imports: [],
      exports: [],
      variables: [],
      complexity: 0,
      linesOfCode: code.split('\n').length,
    };
    
    // Traverse the AST and extract information
    traverse.default(ast, {
      // Function declarations
      FunctionDeclaration(path) {
        analysis.functions.push({
          name: path.node.id?.name || 'anonymous',
          params: path.node.params.map(p => p.name || 'destructured'),
          async: path.node.async,
          generator: path.node.generator,
          line: path.node.loc?.start.line,
        });
        analysis.complexity++;
      },
      
      // Arrow functions and function expressions
      ArrowFunctionExpression(path) {
        const parent = path.parent;
        const name = parent.type === 'VariableDeclarator' 
          ? parent.id.name 
          : 'anonymous';
        
        analysis.functions.push({
          name,
          params: path.node.params.map(p => p.name || 'destructured'),
          async: path.node.async,
          type: 'arrow',
          line: path.node.loc?.start.line,
        });
      },
      
      // Class declarations
      ClassDeclaration(path) {
        const methods = [];
        
        path.traverse({
          ClassMethod(methodPath) {
            methods.push({
              name: methodPath.node.key.name,
              kind: methodPath.node.kind, // constructor, method, get, set
              static: methodPath.node.static,
              async: methodPath.node.async,
            });
          },
        });
        
        analysis.classes.push({
          name: path.node.id.name,
          superClass: path.node.superClass?.name,
          methods,
          line: path.node.loc?.start.line,
        });
        analysis.complexity += 2; // Classes add more complexity
      },
      
      // Import statements
      ImportDeclaration(path) {
        analysis.imports.push({
          source: path.node.source.value,
          specifiers: path.node.specifiers.map(s => ({
            type: s.type,
            imported: s.imported?.name || s.local.name,
            local: s.local.name,
          })),
        });
      },
      
      // Export statements
      ExportNamedDeclaration(path) {
        if (path.node.declaration) {
          const declaration = path.node.declaration;
          if (declaration.type === 'FunctionDeclaration') {
            analysis.exports.push({
              type: 'function',
              name: declaration.id.name,
            });
          } else if (declaration.type === 'VariableDeclaration') {
            declaration.declarations.forEach(d => {
              analysis.exports.push({
                type: 'variable',
                name: d.id.name,
              });
            });
          }
        }
      },
      
      ExportDefaultDeclaration(path) {
        analysis.exports.push({
          type: 'default',
          name: path.node.declaration.name || 'default',
        });
      },
      
      // Variable declarations
      VariableDeclaration(path) {
        path.node.declarations.forEach(declaration => {
          if (declaration.id.type === 'Identifier') {
            analysis.variables.push({
              name: declaration.id.name,
              kind: path.node.kind, // const, let, var
              line: path.node.loc?.start.line,
            });
          }
        });
      },
      
      // Control flow (adds to complexity)
      IfStatement() {
        analysis.complexity++;
      },
      ForStatement() {
        analysis.complexity++;
      },
      WhileStatement() {
        analysis.complexity++;
      },
      SwitchStatement() {
        analysis.complexity++;
      },
      ConditionalExpression() {
        analysis.complexity++;
      },
    });
    
    // Calculate complexity score
    analysis.complexityScore = calculateComplexityScore(analysis);
    
    return analysis;
  } catch (error) {
    logger.error(`Failed to analyze ${filePath}: ${error.message}`);
    throw error;
  }
}

/**
 * Calculate a complexity score based on various metrics
 * @param {Object} analysis - Analysis results
 * @returns {string} Complexity rating
 */
function calculateComplexityScore(analysis) {
  const score = analysis.complexity;
  
  if (score < 5) return 'Low';
  if (score < 15) return 'Medium';
  if (score < 30) return 'High';
  return 'Very High';
}

/**
 * Generate a summary of the analysis
 * @param {Object} analysis - Analysis results
 * @returns {string} Human-readable summary
 */
export function generateAnalysisSummary(analysis) {
  return `
File: ${analysis.fileName}
Lines of Code: ${analysis.linesOfCode}
Functions: ${analysis.functions.length}
Classes: ${analysis.classes.length}
Imports: ${analysis.imports.length}
Exports: ${analysis.exports.length}
Complexity: ${analysis.complexityScore} (${analysis.complexity} points)
  `.trim();
}

/**
 * Extract function signatures for documentation
 * @param {Object} analysis - Analysis results
 * @returns {Array} Function signatures
 */
export function extractFunctionSignatures(analysis) {
  return analysis.functions.map(fn => ({
    name: fn.name,
    signature: `${fn.async ? 'async ' : ''}function ${fn.name}(${fn.params.join(', ')})`,
    params: fn.params,
    isAsync: fn.async,
    line: fn.line,
  }));
}

// Made with Bob

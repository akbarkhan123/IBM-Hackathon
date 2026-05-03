#!/usr/bin/env node

/**
 * Demo Script
 * Demonstrates the Code Documentation & Test Generator in action
 */

import { analyzeCode, generateAnalysisSummary } from '../src/analyzer/codeParser.js';
import { generateDocumentation } from '../src/generator/docGenerator.js';
import { generateTests } from '../src/generator/testGenerator.js';
import { logger } from '../src/utils/logger.js';
import chalk from 'chalk';

async function runDemo() {
  console.log(chalk.bold.cyan('\n╔════════════════════════════════════════════════════════════╗'));
  console.log(chalk.bold.cyan('║  Code Documentation & Test Generator - Demo               ║'));
  console.log(chalk.bold.cyan('║  Powered by IBM Bob IDE                                    ║'));
  console.log(chalk.bold.cyan('╚════════════════════════════════════════════════════════════╝\n'));

  const sampleFile = './examples/sample-code/calculator.js';

  try {
    // Step 1: Analyze the code
    logger.section('Step 1: Code Analysis');
    logger.info(`Analyzing: ${sampleFile}`);
    
    const analysis = await analyzeCode(sampleFile);
    const summary = generateAnalysisSummary(analysis);
    
    console.log(chalk.white('\n' + summary + '\n'));
    
    // Display detailed analysis
    console.log(chalk.yellow('Functions found:'));
    analysis.functions.forEach(fn => {
      console.log(chalk.gray(`  • ${fn.name}(${fn.params.join(', ')})`));
    });
    
    console.log(chalk.yellow('\nClasses found:'));
    analysis.classes.forEach(cls => {
      console.log(chalk.gray(`  • ${cls.name}`));
      cls.methods.forEach(method => {
        console.log(chalk.gray(`    - ${method.name}()`));
      });
    });
    
    logger.success('Analysis complete!\n');
    
    // Step 2: Generate documentation
    logger.section('Step 2: Documentation Generation');
    logger.info('Generating comprehensive documentation...');
    
    const docPath = await generateDocumentation(sampleFile, './examples/generated-output/docs');
    
    console.log(chalk.green(`\n✓ Documentation created: ${docPath}\n`));
    
    // Step 3: Generate tests
    logger.section('Step 3: Test Generation');
    logger.info('Generating unit tests with edge cases...');
    
    const testPath = await generateTests(sampleFile, './examples/generated-output/tests');
    
    console.log(chalk.green(`\n✓ Tests created: ${testPath}\n`));
    
    // Summary
    logger.section('Demo Complete!');
    
    console.log(chalk.bold.white('Summary of Generated Files:\n'));
    console.log(chalk.cyan('📄 Documentation:'), chalk.white(docPath));
    console.log(chalk.cyan('🧪 Tests:'), chalk.white(testPath));
    
    console.log(chalk.bold.green('\n✨ Success! Your code is now documented and tested.\n'));
    
    console.log(chalk.yellow('Next Steps:'));
    console.log(chalk.white('  1. Review the generated documentation'));
    console.log(chalk.white('  2. Run the tests: npm test'));
    console.log(chalk.white('  3. Customize as needed'));
    console.log(chalk.white('  4. Use with Bob IDE for even better results!\n'));
    
    console.log(chalk.gray('Tip: Use Bob IDE context mentions like @file to analyze multiple files at once\n'));
    
  } catch (error) {
    logger.error(`Demo failed: ${error.message}`);
    console.error(error);
    process.exit(1);
  }
}

// Run the demo
runDemo();

// Made with Bob

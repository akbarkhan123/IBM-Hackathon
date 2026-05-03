#!/usr/bin/env node

/**
 * Code Documentation & Test Generator
 * Main entry point for the application
 * 
 * This tool leverages IBM Bob IDE to automatically generate
 * documentation and tests for existing codebases.
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { analyzeCode } from './analyzer/codeParser.js';
import { generateDocumentation } from './generator/docGenerator.js';
import { generateTests } from './generator/testGenerator.js';
import { processDirectory } from './utils/fileHandler.js';
import { logger } from './utils/logger.js';

const program = new Command();

program
  .name('code-doc-test-generator')
  .description('Automated code documentation and test generation powered by IBM Bob IDE')
  .version('1.0.0');

// Analyze command
program
  .command('analyze')
  .description('Analyze code structure and dependencies')
  .option('-f, --file <path>', 'File to analyze')
  .option('-d, --dir <path>', 'Directory to analyze')
  .option('-o, --output <path>', 'Output directory', './analysis')
  .action(async (options) => {
    try {
      logger.info('Starting code analysis...');
      
      if (options.file) {
        const result = await analyzeCode(options.file);
        logger.success(`Analysis complete for ${options.file}`);
        console.log(chalk.cyan(JSON.stringify(result, null, 2)));
      } else if (options.dir) {
        const files = await processDirectory(options.dir, '**/*.js');
        logger.info(`Found ${files.length} files to analyze`);
        
        for (const file of files) {
          const result = await analyzeCode(file);
          logger.success(`Analyzed: ${file}`);
        }
      } else {
        logger.error('Please specify --file or --dir');
        process.exit(1);
      }
    } catch (error) {
      logger.error(`Analysis failed: ${error.message}`);
      process.exit(1);
    }
  });

// Generate documentation command
program
  .command('generate-docs')
  .description('Generate documentation for code')
  .option('-f, --file <path>', 'File to document')
  .option('-d, --dir <path>', 'Directory to document')
  .option('-o, --output <path>', 'Output directory', './docs')
  .action(async (options) => {
    try {
      logger.info('Starting documentation generation...');
      
      if (options.file) {
        await generateDocumentation(options.file, options.output);
        logger.success(`Documentation generated for ${options.file}`);
      } else if (options.dir) {
        const files = await processDirectory(options.dir, '**/*.js');
        logger.info(`Generating documentation for ${files.length} files`);
        
        for (const file of files) {
          await generateDocumentation(file, options.output);
          logger.success(`Documented: ${file}`);
        }
      } else {
        logger.error('Please specify --file or --dir');
        process.exit(1);
      }
      
      logger.success('Documentation generation complete!');
    } catch (error) {
      logger.error(`Documentation generation failed: ${error.message}`);
      process.exit(1);
    }
  });

// Generate tests command
program
  .command('generate-tests')
  .description('Generate unit tests for code')
  .option('-f, --file <path>', 'File to test')
  .option('-d, --dir <path>', 'Directory to test')
  .option('-o, --output <path>', 'Output directory', './tests')
  .action(async (options) => {
    try {
      logger.info('Starting test generation...');
      
      if (options.file) {
        await generateTests(options.file, options.output);
        logger.success(`Tests generated for ${options.file}`);
      } else if (options.dir) {
        const files = await processDirectory(options.dir, '**/*.js');
        logger.info(`Generating tests for ${files.length} files`);
        
        for (const file of files) {
          await generateTests(file, options.output);
          logger.success(`Tests created: ${file}`);
        }
      } else {
        logger.error('Please specify --file or --dir');
        process.exit(1);
      }
      
      logger.success('Test generation complete!');
    } catch (error) {
      logger.error(`Test generation failed: ${error.message}`);
      process.exit(1);
    }
  });

// Process command (analyze + generate docs + generate tests)
program
  .command('process')
  .description('Complete processing: analyze, document, and test')
  .option('-f, --file <path>', 'File to process')
  .option('-d, --dir <path>', 'Directory to process')
  .option('--docs <path>', 'Documentation output directory', './docs')
  .option('--tests <path>', 'Tests output directory', './tests')
  .action(async (options) => {
    try {
      logger.info('Starting complete processing...');
      
      const files = options.file 
        ? [options.file] 
        : await processDirectory(options.dir, '**/*.js');
      
      logger.info(`Processing ${files.length} file(s)`);
      
      for (const file of files) {
        logger.info(`Processing: ${file}`);
        
        // Analyze
        await analyzeCode(file);
        logger.success(`✓ Analyzed`);
        
        // Generate documentation
        await generateDocumentation(file, options.docs);
        logger.success(`✓ Documentation generated`);
        
        // Generate tests
        await generateTests(file, options.tests);
        logger.success(`✓ Tests generated`);
        
        console.log('');
      }
      
      logger.success('Complete processing finished!');
      logger.info(`Documentation: ${options.docs}`);
      logger.info(`Tests: ${options.tests}`);
    } catch (error) {
      logger.error(`Processing failed: ${error.message}`);
      process.exit(1);
    }
  });

// Parse command line arguments
program.parse();

// Show help if no command provided
if (!process.argv.slice(2).length) {
  program.outputHelp();
}

// Made with Bob

/**
 * Logger Utility
 * Provides colored console logging for better visibility
 */

import chalk from 'chalk';

export const logger = {
  /**
   * Log an informational message
   * @param {string} message - Message to log
   */
  info(message) {
    console.log(chalk.blue('ℹ'), message);
  },

  /**
   * Log a success message
   * @param {string} message - Message to log
   */
  success(message) {
    console.log(chalk.green('✓'), message);
  },

  /**
   * Log a warning message
   * @param {string} message - Message to log
   */
  warn(message) {
    console.log(chalk.yellow('⚠'), message);
  },

  /**
   * Log an error message
   * @param {string} message - Message to log
   */
  error(message) {
    console.log(chalk.red('✗'), message);
  },

  /**
   * Log a debug message
   * @param {string} message - Message to log
   */
  debug(message) {
    if (process.env.DEBUG) {
      console.log(chalk.gray('🐛'), message);
    }
  },

  /**
   * Log a section header
   * @param {string} title - Section title
   */
  section(title) {
    console.log('\n' + chalk.bold.cyan('═'.repeat(50)));
    console.log(chalk.bold.cyan(`  ${title}`));
    console.log(chalk.bold.cyan('═'.repeat(50)) + '\n');
  },
};

// Made with Bob

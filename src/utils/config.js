/**
 * Configuration Utility
 * Manages application configuration and settings
 */

export const config = {
  // File patterns to analyze
  filePatterns: {
    javascript: '**/*.js',
    typescript: '**/*.ts',
    jsx: '**/*.jsx',
    tsx: '**/*.tsx',
  },

  // Directories to ignore
  ignorePaths: [
    '**/node_modules/**',
    '**/dist/**',
    '**/build/**',
    '**/coverage/**',
    '**/*.test.js',
    '**/*.spec.js',
  ],

  // Output directories
  outputDirs: {
    docs: './docs',
    tests: './tests',
    analysis: './analysis',
  },

  // Documentation settings
  documentation: {
    includePrivate: false,
    includeExamples: true,
    format: 'markdown',
  },

  // Test generation settings
  testing: {
    framework: 'node:test',
    coverage: {
      threshold: 80,
    },
    includeEdgeCases: true,
    includeIntegrationTests: true,
  },

  // Analysis settings
  analysis: {
    complexityThreshold: {
      low: 5,
      medium: 15,
      high: 30,
    },
    detectPatterns: true,
    analyzeDependencies: true,
  },

  // Bob IDE integration settings
  bob: {
    useContextMentions: true,
    exportTaskReports: true,
    sessionReportsDir: './bob_sessions',
  },
};

/**
 * Get configuration value by path
 * @param {string} path - Dot-notation path (e.g., 'testing.framework')
 * @returns {*} Configuration value
 */
export function getConfig(path) {
  return path.split('.').reduce((obj, key) => obj?.[key], config);
}

/**
 * Update configuration value
 * @param {string} path - Dot-notation path
 * @param {*} value - New value
 */
export function setConfig(path, value) {
  const keys = path.split('.');
  const lastKey = keys.pop();
  const target = keys.reduce((obj, key) => obj[key], config);
  target[lastKey] = value;
}

// Made with Bob

/**
 * File Handler Utility
 * Handles file system operations for the application
 */

import fs from 'fs/promises';
import path from 'path';
import { glob } from 'glob';
import { logger } from './logger.js';

/**
 * Ensure a directory exists, create if it doesn't
 * @param {string} dirPath - Directory path
 * @returns {Promise<void>}
 */
export async function ensureDirectoryExists(dirPath) {
  try {
    await fs.access(dirPath);
  } catch {
    await fs.mkdir(dirPath, { recursive: true });
    logger.info(`Created directory: ${dirPath}`);
  }
}

/**
 * Process all files in a directory matching a pattern
 * @param {string} dirPath - Directory to search
 * @param {string} pattern - Glob pattern (e.g., star-star-slash-star.js)
 * @returns {Promise<Array<string>>} Array of file paths
 */
export async function processDirectory(dirPath, pattern = '**/*.js') {
  try {
    const files = await glob(pattern, {
      cwd: dirPath,
      absolute: true,
      ignore: ['**/node_modules/**', '**/dist/**', '**/build/**', '**/*.test.js'],
    });
    
    return files;
  } catch (error) {
    logger.error(`Failed to process directory: ${error.message}`);
    throw error;
  }
}

/**
 * Read file content safely
 * @param {string} filePath - Path to file
 * @returns {Promise<string>} File content
 */
export async function readFileSafe(filePath) {
  try {
    return await fs.readFile(filePath, 'utf-8');
  } catch (error) {
    logger.error(`Failed to read file ${filePath}: ${error.message}`);
    throw error;
  }
}

/**
 * Write file content safely
 * @param {string} filePath - Path to file
 * @param {string} content - Content to write
 * @returns {Promise<void>}
 */
export async function writeFileSafe(filePath, content) {
  try {
    await ensureDirectoryExists(path.dirname(filePath));
    await fs.writeFile(filePath, content, 'utf-8');
  } catch (error) {
    logger.error(`Failed to write file ${filePath}: ${error.message}`);
    throw error;
  }
}

/**
 * Check if a file exists
 * @param {string} filePath - Path to file
 * @returns {Promise<boolean>} True if file exists
 */
export async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get file statistics
 * @param {string} filePath - Path to file
 * @returns {Promise<Object>} File stats
 */
export async function getFileStats(filePath) {
  try {
    const stats = await fs.stat(filePath);
    return {
      size: stats.size,
      created: stats.birthtime,
      modified: stats.mtime,
      isDirectory: stats.isDirectory(),
      isFile: stats.isFile(),
    };
  } catch (error) {
    logger.error(`Failed to get file stats: ${error.message}`);
    throw error;
  }
}

/**
 * Copy a file
 * @param {string} source - Source file path
 * @param {string} destination - Destination file path
 * @returns {Promise<void>}
 */
export async function copyFile(source, destination) {
  try {
    await ensureDirectoryExists(path.dirname(destination));
    await fs.copyFile(source, destination);
    logger.success(`Copied: ${source} → ${destination}`);
  } catch (error) {
    logger.error(`Failed to copy file: ${error.message}`);
    throw error;
  }
}

/**
 * Delete a file
 * @param {string} filePath - Path to file
 * @returns {Promise<void>}
 */
export async function deleteFile(filePath) {
  try {
    await fs.unlink(filePath);
    logger.success(`Deleted: ${filePath}`);
  } catch (error) {
    logger.error(`Failed to delete file: ${error.message}`);
    throw error;
  }
}

/**
 * List all files in a directory
 * @param {string} dirPath - Directory path
 * @param {boolean} recursive - Whether to list recursively
 * @returns {Promise<Array<string>>} Array of file paths
 */
export async function listFiles(dirPath, recursive = false) {
  try {
    if (recursive) {
      return await processDirectory(dirPath, '**/*');
    } else {
      const entries = await fs.readdir(dirPath, { withFileTypes: true });
      return entries
        .filter(entry => entry.isFile())
        .map(entry => path.join(dirPath, entry.name));
    }
  } catch (error) {
    logger.error(`Failed to list files: ${error.message}`);
    throw error;
  }
}

// Made with Bob

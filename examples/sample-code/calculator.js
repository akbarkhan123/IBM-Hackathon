/**
 * Simple Calculator Module
 * This is a sample file to demonstrate the documentation and test generator
 */

/**
 * Add two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 */
export function add(a, b) {
  return a + b;
}

/**
 * Subtract two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Difference of a and b
 */
export function subtract(a, b) {
  return a - b;
}

/**
 * Multiply two numbers
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Product of a and b
 */
export function multiply(a, b) {
  return a * b;
}

/**
 * Divide two numbers
 * @param {number} a - Numerator
 * @param {number} b - Denominator
 * @returns {number} Quotient of a and b
 * @throws {Error} If denominator is zero
 */
export function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

/**
 * Calculate percentage
 * @param {number} value - The value
 * @param {number} percentage - The percentage to calculate
 * @returns {number} Percentage of the value
 */
export function calculatePercentage(value, percentage) {
  return (value * percentage) / 100;
}

/**
 * Calculator class with memory functionality
 */
export class Calculator {
  constructor() {
    this.memory = 0;
    this.history = [];
  }

  /**
   * Store value in memory
   * @param {number} value - Value to store
   */
  memorySave(value) {
    this.memory = value;
    this.history.push({ operation: 'memorySave', value });
  }

  /**
   * Recall value from memory
   * @returns {number} Stored value
   */
  memoryRecall() {
    return this.memory;
  }

  /**
   * Clear memory
   */
  memoryClear() {
    this.memory = 0;
    this.history.push({ operation: 'memoryClear' });
  }

  /**
   * Add to memory
   * @param {number} value - Value to add
   */
  memoryAdd(value) {
    this.memory += value;
    this.history.push({ operation: 'memoryAdd', value });
  }

  /**
   * Get calculation history
   * @returns {Array} History of operations
   */
  getHistory() {
    return [...this.history];
  }

  /**
   * Clear history
   */
  clearHistory() {
    this.history = [];
  }
}

// Made with Bob

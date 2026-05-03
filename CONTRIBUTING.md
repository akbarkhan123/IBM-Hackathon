# Contributing to Code Documentation & Test Generator

Thank you for your interest in contributing! This document provides guidelines for contributing to this IBM Bob Dev Day Hackathon project.

## Getting Started

1. **Fork the repository**
2. **Clone your fork**
   ```bash
   git clone <your-fork-url>
   cd code-doc-test-generator
   ```
3. **Install dependencies**
   ```bash
   npm install
   ```
4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Development Workflow

### Using IBM Bob IDE

This project is designed to work seamlessly with IBM Bob IDE. We recommend using Bob for:

- Code analysis and understanding
- Generating documentation
- Creating tests
- Code reviews
- Refactoring

See [docs/bob-setup.md](docs/bob-setup.md) for detailed Bob IDE setup instructions.

### Making Changes

1. **Write clear, focused commits**
   ```bash
   git commit -m "feat: add support for TypeScript files"
   ```

2. **Follow commit conventions**
   - `feat:` New features
   - `fix:` Bug fixes
   - `docs:` Documentation changes
   - `test:` Test additions or changes
   - `refactor:` Code refactoring
   - `style:` Code style changes
   - `chore:` Maintenance tasks

3. **Test your changes**
   ```bash
   npm test
   npm run demo
   ```

4. **Update documentation**
   - Update README.md if needed
   - Add/update JSDoc comments
   - Update relevant docs in docs/

## Code Style

### JavaScript Style Guide

- Use ES6+ features
- Use async/await for asynchronous code
- Add JSDoc comments for all functions
- Use meaningful variable names
- Keep functions small and focused

### Example

```javascript
/**
 * Analyze code and extract metrics
 * @param {string} filePath - Path to the file
 * @returns {Promise<Object>} Analysis results
 */
export async function analyzeCode(filePath) {
  // Implementation
}
```

### Formatting

We use Prettier for code formatting:

```bash
npm run format
```

### Linting

We use ESLint for code quality:

```bash
npm run lint
```

## Testing

### Writing Tests

- Place tests in `tests/` directory
- Name test files with `.test.js` suffix
- Use Node.js built-in test runner
- Aim for 80%+ code coverage

### Example Test

```javascript
import { describe, it } from 'node:test';
import assert from 'node:assert';
import { analyzeCode } from '../src/analyzer/codeParser.js';

describe('analyzeCode', () => {
  it('should analyze a JavaScript file', async () => {
    const result = await analyzeCode('./examples/sample-code/calculator.js');
    assert.ok(result.functions.length > 0);
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Documentation

### Code Documentation

- Add JSDoc comments to all exported functions
- Include parameter types and descriptions
- Document return types
- Add usage examples where helpful

### Project Documentation

- Update README.md for user-facing changes
- Update docs/ for detailed guides
- Keep examples up to date

## Pull Request Process

1. **Update your branch**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create Pull Request**
   - Use a clear, descriptive title
   - Reference any related issues
   - Describe what changed and why
   - Include screenshots if relevant

4. **PR Template**
   ```markdown
   ## Description
   Brief description of changes
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Documentation update
   - [ ] Refactoring
   
   ## Testing
   - [ ] Tests added/updated
   - [ ] All tests passing
   - [ ] Demo runs successfully
   
   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Documentation updated
   - [ ] No breaking changes
   ```

5. **Code Review**
   - Address reviewer feedback
   - Keep discussions focused
   - Be open to suggestions

## Bob IDE Integration

### Exporting Task Sessions

When contributing, please export your Bob IDE task sessions:

1. Complete your work in Bob IDE
2. Export task session reports
3. Save to `bob_sessions/` folder
4. Include in your PR

This helps demonstrate how Bob IDE was used in development.

### Bob Best Practices

- Use context mentions (@file, @folder)
- Create custom modes for repetitive tasks
- Document successful prompts
- Share useful Bob workflows

## Feature Requests

Have an idea? We'd love to hear it!

1. Check existing issues first
2. Create a new issue with:
   - Clear description
   - Use case explanation
   - Expected behavior
   - Possible implementation approach

## Bug Reports

Found a bug? Please report it!

1. Check if it's already reported
2. Create a new issue with:
   - Clear title
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details
   - Error messages/logs

## Questions?

- Check the [README.md](README.md)
- Review [docs/](docs/)
- Ask in project discussions
- Contact maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Acknowledgments

- Thanks to all contributors!
- Built with IBM Bob IDE
- Created for IBM Bob Dev Day Hackathon 2026

---

**Happy Contributing! 🚀**
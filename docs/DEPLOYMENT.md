# Deployment Guide

This guide covers how to deploy and use the Code Documentation & Test Generator in various environments.

## Table of Contents

- [Local Development](#local-development)
- [Team Deployment](#team-deployment)
- [CI/CD Integration](#cicd-integration)
- [Docker Deployment](#docker-deployment)
- [Best Practices](#best-practices)

## Local Development

### Prerequisites

- Node.js 18 or higher
- npm or yarn
- Git
- IBM Bob IDE (for enhanced features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd code-doc-test-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm run start -- --help
   ```

### Running Locally

#### Analyze a single file
```bash
npm run analyze -- --file src/example.js
```

#### Generate documentation
```bash
npm run generate-docs -- --file src/example.js --output docs/
```

#### Generate tests
```bash
npm run generate-tests -- --file src/example.js --output tests/
```

#### Process entire directory
```bash
npm run process -- --dir src/ --docs docs/ --tests tests/
```

#### Run demo
```bash
npm run demo
```

## Team Deployment

### Shared Configuration

1. **Create team configuration file**
   ```bash
   cp src/utils/config.js config/team-config.js
   ```

2. **Customize settings**
   ```javascript
   export const config = {
     outputDirs: {
       docs: './team-docs',
       tests: './team-tests',
     },
     // ... other settings
   };
   ```

3. **Share with team**
   - Commit configuration to repository
   - Document team conventions
   - Set up pre-commit hooks

### Git Hooks

Add pre-commit hook to generate docs automatically:

```bash
# .git/hooks/pre-commit
#!/bin/bash

# Generate documentation for staged files
STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACM | grep '\.js$')

if [ -n "$STAGED_FILES" ]; then
  echo "Generating documentation for staged files..."
  for file in $STAGED_FILES; do
    npm run generate-docs -- --file "$file" --output docs/
  done
fi
```

## CI/CD Integration

### GitHub Actions

Create `.github/workflows/docs-and-tests.yml`:

```yaml
name: Generate Docs and Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  generate:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Generate documentation
      run: npm run generate-docs -- --dir src/ --output docs/
    
    - name: Generate tests
      run: npm run generate-tests -- --dir src/ --output tests/
    
    - name: Run tests
      run: npm test
    
    - name: Commit generated files
      run: |
        git config --local user.email "action@github.com"
        git config --local user.name "GitHub Action"
        git add docs/ tests/
        git diff --quiet && git diff --staged --quiet || git commit -m "Auto-generate docs and tests"
    
    - name: Push changes
      uses: ad-m/github-push-action@master
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
```

### GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - generate
  - test

generate-docs:
  stage: generate
  image: node:18
  script:
    - npm ci
    - npm run generate-docs -- --dir src/ --output docs/
    - npm run generate-tests -- --dir src/ --output tests/
  artifacts:
    paths:
      - docs/
      - tests/

run-tests:
  stage: test
  image: node:18
  script:
    - npm ci
    - npm test
  dependencies:
    - generate-docs
```

## Docker Deployment

### Dockerfile

Create `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Create output directories
RUN mkdir -p docs tests analysis

# Set entrypoint
ENTRYPOINT ["node", "src/index.js"]

# Default command
CMD ["--help"]
```

### Build and Run

```bash
# Build image
docker build -t code-doc-test-generator .

# Run analysis
docker run -v $(pwd)/src:/app/src \
           -v $(pwd)/docs:/app/docs \
           code-doc-test-generator \
           analyze --dir /app/src

# Generate documentation
docker run -v $(pwd)/src:/app/src \
           -v $(pwd)/docs:/app/docs \
           code-doc-test-generator \
           generate-docs --dir /app/src --output /app/docs

# Generate tests
docker run -v $(pwd)/src:/app/src \
           -v $(pwd)/tests:/app/tests \
           code-doc-test-generator \
           generate-tests --dir /app/src --output /app/tests
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  generator:
    build: .
    volumes:
      - ./src:/app/src
      - ./docs:/app/docs
      - ./tests:/app/tests
    command: process --dir /app/src --docs /app/docs --tests /app/tests
```

Run with:
```bash
docker-compose up
```

## Best Practices

### 1. Version Control

- **Commit generated files**: Include docs and tests in version control
- **Use .gitignore**: Exclude temporary files and build artifacts
- **Tag releases**: Version your documentation

### 2. Documentation Standards

- **Review generated docs**: Always review before committing
- **Add examples**: Enhance with real-world usage examples
- **Keep updated**: Regenerate when code changes

### 3. Test Coverage

- **Run tests regularly**: Integrate with CI/CD
- **Monitor coverage**: Aim for 80%+ coverage
- **Update tests**: Modify generated tests as needed

### 4. Performance

- **Batch processing**: Process multiple files together
- **Cache results**: Avoid regenerating unchanged files
- **Parallel execution**: Use workers for large codebases

### 5. Security

- **No credentials**: Never commit API keys or secrets
- **Validate inputs**: Sanitize file paths and content
- **Audit dependencies**: Keep packages updated

## Monitoring and Maintenance

### Health Checks

Create a health check script:

```javascript
// scripts/health-check.js
import { analyzeCode } from './src/analyzer/codeParser.js';

async function healthCheck() {
  try {
    await analyzeCode('./examples/sample-code/calculator.js');
    console.log('✓ Health check passed');
    process.exit(0);
  } catch (error) {
    console.error('✗ Health check failed:', error.message);
    process.exit(1);
  }
}

healthCheck();
```

### Logging

Configure logging for production:

```javascript
// config/production.js
export const config = {
  logging: {
    level: 'info',
    file: './logs/app.log',
    maxSize: '10m',
    maxFiles: 5,
  },
};
```

### Metrics

Track usage metrics:

```javascript
// Track files processed
// Track generation time
// Track error rates
// Monitor Bobcoin usage (if using Bob IDE)
```

## Troubleshooting

### Common Issues

#### Issue: Module not found
```bash
# Solution: Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

#### Issue: Permission denied
```bash
# Solution: Fix permissions
chmod +x src/index.js
```

#### Issue: Out of memory
```bash
# Solution: Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm run process
```

### Debug Mode

Enable debug logging:

```bash
DEBUG=true npm run analyze -- --file src/example.js
```

## Scaling

### For Large Codebases

1. **Use worker threads**
   ```javascript
   import { Worker } from 'worker_threads';
   // Process files in parallel
   ```

2. **Implement caching**
   ```javascript
   // Cache analysis results
   // Skip unchanged files
   ```

3. **Batch processing**
   ```bash
   # Process in chunks
   npm run process -- --dir src/module1
   npm run process -- --dir src/module2
   ```

## Support

For deployment issues:
- Check logs in `./logs/`
- Review error messages
- Consult documentation
- Contact support team

---

**Next Steps:**
1. Choose your deployment method
2. Configure for your environment
3. Test thoroughly
4. Deploy to production
5. Monitor and maintain
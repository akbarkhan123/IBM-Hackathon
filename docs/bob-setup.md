# IBM Bob IDE Setup Guide

This guide will help you set up and use IBM Bob IDE with the Code Documentation & Test Generator project.

## Prerequisites

- VS Code installed
- IBM Bob IDE extension installed
- IBMid account
- Hackathon-provisioned Bob account access

## Installation Steps

### 1. Install Bob IDE Extension

1. Open VS Code
2. Go to Extensions (Ctrl+Shift+X / Cmd+Shift+X)
3. Search for "IBM Bob"
4. Click Install
5. Restart VS Code

### 2. Sign In to Bob

1. Click the Bob icon in the VS Code sidebar
2. Click "Log in to Bob"
3. Complete IBMid authentication in your browser
4. Return to VS Code

### 3. Select Hackathon Account

1. Click the Settings icon in Bob IDE
2. Under "General", find the team dropdown
3. Select "ibm-coding-challenge-xxx" (your hackathon account)
4. Verify Bobcoin balance is displayed

## Using Bob with This Project

### Basic Workflow

1. **Open the project in VS Code**
   ```bash
   cd code-doc-test-generator
   code .
   ```

2. **Start Bob chat**
   - Click the Bob icon in the sidebar
   - The chat interface will open

3. **Use context mentions**
   ```
   @file src/analyzer/codeParser.js explain this code
   @folder src/ analyze all files
   @problems show me issues in this project
   ```

### Recommended Bob Features for This Project

#### 1. Context Mentions

Use `@` to reference files and folders:

```
@file examples/sample-code/calculator.js generate documentation
@folder src/generator/ review and improve code quality
```

#### 2. Custom Modes

Create a custom mode for documentation:

1. Open Bob Settings
2. Go to "Custom Modes"
3. Create new mode:
   - Name: "Doc Generator"
   - Role: "You are a technical documentation expert"
   - Instructions: "Generate clear, comprehensive documentation with examples"

#### 3. Literate Coding

Write comments describing what you want, then let Bob generate the code:

```javascript
// TODO: Create a function that analyzes code complexity
// It should:
// - Parse the AST
// - Count control flow statements
// - Return a complexity score

// Bob will generate the implementation here
```

#### 4. Code Actions

1. Select code in the editor
2. Right-click → "Bob: Refactor"
3. Or use the lightbulb icon for quick fixes

### Example Bob Prompts for This Project

#### Analyzing Code

```
@file src/analyzer/codeParser.js
Explain how this code parser works and suggest improvements
```

#### Generating Documentation

```
@file examples/sample-code/calculator.js
Generate comprehensive documentation including:
- Function descriptions
- Parameter details
- Return types
- Usage examples
```

#### Creating Tests

```
@file src/generator/docGenerator.js
Generate unit tests with:
- Happy path scenarios
- Edge cases
- Error handling
- Mock data
```

#### Code Review

```
@folder src/
Review all files and provide:
- Code quality assessment
- Security concerns
- Performance suggestions
- Best practice recommendations
```

### Bob Workflows

#### Workflow 1: Complete File Processing

```
1. @file <path> analyze code structure
2. @file <path> generate documentation
3. @file <path> generate comprehensive tests
4. Review and approve changes
5. Export task session report
```

#### Workflow 2: Batch Processing

```
1. @folder src/ list all JavaScript files
2. For each file, generate docs and tests
3. Create API reference from all files
4. Export task session reports
```

## Best Practices

### 1. Efficient Bobcoin Usage

- **Be specific**: Clear prompts use fewer tokens
- **Use context mentions**: More efficient than pasting code
- **Batch operations**: Process multiple files together
- **Review before approving**: Avoid regenerating

### 2. Task Organization

- Create separate tasks for different features
- Use descriptive task names
- Keep tasks focused and manageable
- Export reports regularly

### 3. Context Management

- Start new conversations for different topics
- Use checkpoints before major changes
- Clear context when switching between unrelated tasks

### 4. Collaboration

- Share custom modes with team
- Document Bob workflows in project
- Export and share successful prompts

## Exporting Task Session Reports

**Important**: Required for hackathon submission!

1. Open Bob chat interface
2. Click "Views and More Actions" (⋮)
3. Select "History"
4. Choose your project workspace
5. Select a task
6. Click the task header
7. Take screenshot of consumption summary
8. Click "Export task history" icon
9. Save to `bob_sessions/` folder

## Troubleshooting

### Bob Not Responding

1. Check internet connection
2. Verify you're signed in
3. Check Bobcoin balance
4. Try refreshing VS Code

### Wrong Account Selected

1. Open Bob Settings
2. Switch to "ibm-coding-challenge-xxx"
3. Restart Bob chat

### High Bobcoin Usage

1. Review prompt efficiency
2. Use more specific context mentions
3. Avoid regenerating unnecessarily
4. Consider using smaller code snippets

### Authentication Issues

1. Sign out of Bob
2. Clear browser cache
3. Sign in again with IBMid
4. Ensure using hackathon email

## Advanced Features

### Custom Skills

Create reusable skills for common tasks:

```yaml
name: "Generate Complete Documentation"
description: "Analyze code and generate comprehensive docs"
steps:
  - Analyze code structure
  - Extract function signatures
  - Generate markdown documentation
  - Add usage examples
```

### MCP Servers

Connect external tools (if needed):

1. Configure MCP in Bob settings
2. Add server configurations
3. Use in Advanced mode

### Checkpoints

Use checkpoints for safe experimentation:

1. Bob creates automatic checkpoints
2. Review changes before accepting
3. Revert if needed

## Resources

- [Bob IDE Documentation](https://ibm.com/bob)
- [Hackathon Guide](../README.md)
- [Bob Best Practices](https://ibm.com/bob/best-practices)
- [Example Workflows](../src/bob-integration/bobCommands.js)

## Support

For hackathon-specific Bob issues:
- Check hackathon Slack channel
- Contact hackathon support team
- Review Bob documentation

---

**Ready to start?** Open Bob IDE and try:
```
@file examples/sample-code/calculator.js analyze and document this code
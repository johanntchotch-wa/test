# Contributing to BRVM Market Extension

Thank you for your interest in contributing to the BRVM Market Chrome Extension!

## Development Setup

1. Fork the repository
2. Clone your fork:
```bash
git clone https://github.com/YOUR_USERNAME/brvm-market.git
cd brvm-market
```

3. Install dependencies:
```bash
npm install
```

4. Build the extension:
```bash
npm run build
```

## Making Changes

1. Create a new branch for your feature or bugfix:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes following the code style of the project

3. Test your changes:
   - Load the extension in Chrome (see INSTALLATION.md)
   - Verify all functionality works as expected
   - Run type checking: `npm run type-check`

4. Commit your changes with a clear commit message:
```bash
git commit -m "Add: Brief description of your changes"
```

## Code Style

- Follow the existing TypeScript and React patterns in the codebase
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure proper TypeScript typing (no `any` types)

## Pull Request Process

1. Push your changes to your fork:
```bash
git push origin feature/your-feature-name
```

2. Open a Pull Request against the main repository

3. Describe your changes in detail in the PR description

4. Wait for review and address any feedback

## Reporting Issues

- Use the GitHub issue tracker
- Include steps to reproduce the issue
- Include Chrome version and extension version
- Include any relevant error messages or screenshots

## Feature Requests

- Open an issue with the "enhancement" label
- Describe the feature and its use case clearly
- Be open to discussion and feedback

## Questions?

Feel free to open an issue for any questions about contributing.

# Contributing to Milofin

Thank you for considering contributing to Milofin! We welcome contributions from everyone and appreciate your help in making this project better.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Workflow](#development-workflow)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/milofin.git
   cd milofin
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Create a branch** for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (OS, browser, Node version)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why would this be useful?
- **Possible implementation** (optional)
- **Alternative solutions** you've considered

### Your First Code Contribution

Unsure where to begin? Look for issues labeled:
- `good first issue` - Good for newcomers
- `help wanted` - Extra attention needed
- `bug` - Something isn't working

### Pull Requests

We actively welcome your pull requests:

1. Fork the repo and create your branch from `main`
2. Make your changes
3. Add or update tests as needed
4. Ensure the test suite passes
5. Update documentation if needed
6. Submit your pull request

## Development Workflow

### Running the Development Server

```bash
npm run dev
```

Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Style Guidelines

### Code Style

- Use **TypeScript** for all new code
- Follow the existing code style
- Use **functional components** with hooks
- Use **meaningful variable names**
- Add **comments** for complex logic
- Keep functions **small and focused**

### TypeScript

- Use proper typing, avoid `any` when possible
- Define interfaces for component props
- Use type inference where appropriate

### React/Next.js

- Use the App Router (not Pages Router)
- Prefer server components unless client interactivity is needed
- Use `"use client"` directive only when necessary
- Follow React best practices and hooks rules

### Styling

- Use **Tailwind CSS** utility classes
- Follow the existing design system
- Use shadcn/ui components when possible
- Maintain responsive design
- Use CSS variables for theming

### File Organization

```
src/
├── app/              # Next.js pages and layouts
├── components/       # React components
│   ├── ui/          # shadcn/ui components
│   └── [feature]/   # Feature-specific components
├── lib/             # Utility functions
├── hooks/           # Custom React hooks
└── types/           # TypeScript type definitions
```

## Commit Messages

Write clear, concise commit messages:

- Use the present tense ("Add feature" not "Added feature")
- Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
- Limit the first line to 72 characters
- Reference issues and pull requests

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Example:**
```
feat: add stock price chart component

Implement interactive stock price chart using recharts library.
Includes zoom, pan, and time range selection features.

Closes #123
```

## Pull Request Process

1. **Update documentation** - Update the README.md and other docs with details of changes
2. **Update CHANGELOG.md** - Add your changes under the "Unreleased" section
3. **Follow the PR template** - Fill out all sections of the pull request template
4. **Link related issues** - Use "Closes #123" in the PR description
5. **Request review** - Assign reviewers or wait for automatic assignment
6. **Address feedback** - Make changes requested by reviewers
7. **Keep it up to date** - Rebase or merge the main branch if needed

### PR Title Format

```
<type>: <description>
```

Example: `feat: add mutual fund comparison page`

### PR Review Process

- At least one approval is required before merging
- All checks must pass (linting, tests, build)
- Conflicts must be resolved
- Code must follow style guidelines

## Questions?

Feel free to open an issue with the `question` label, or reach out to the maintainers.

## Recognition

Contributors will be recognized in:
- The project README
- Release notes
- GitHub contributors page

Thank you for contributing to Milofin! 🚀

---

**Happy Coding!** 💻

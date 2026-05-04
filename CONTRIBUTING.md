# Contributing to AI Expense Tracker

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Code of Conduct

- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on constructive feedback
- No harassment or discrimination

## Getting Started

1. Fork the repository
2. Clone your fork
3. Create a branch for your feature
4. Make changes
5. Submit a pull request

## Development Process

### Branch Naming
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring

### Commit Message Format
Use lowercase, descriptive messages:
```
add feature: description of what was added
fix: description of what was fixed
update: description of what was updated
refactor: description of what was refactored
```

### Pull Request Process

1. Update README.md with changes if applicable
2. Add tests for new features
3. Ensure all tests pass
4. Update documentation
5. Use a clear PR title and description

## Testing Requirements

- All new features must have tests
- Tests should cover happy path and edge cases
- Existing tests must continue to pass
- Aim for >80% code coverage

## Code Style

- Use async/await over callbacks
- Use meaningful variable names
- Add comments for complex logic
- Follow existing code patterns
- Use 2-space indentation

## Documentation

- Update API_DOCUMENTATION.md for new endpoints
- Update README.md for major changes
- Add code comments for complex functions
- Keep DEVELOPMENT.md updated

## Performance Considerations

- Minimize database queries
- Use pagination for large datasets
- Cache frequently accessed data
- Optimize image uploads

## Security

- Never commit secrets or passwords
- Validate all user input
- Use parameterized queries
- Follow OWASP guidelines
- Report security issues privately

## Review Process

- All PRs require review
- Address feedback promptly
- Keep discussions professional
- Iterate until approval

## Questions?

- Check existing issues and discussions
- Review documentation
- Ask in PR comments
- Create a new discussion

Thank you for contributing! 🚀

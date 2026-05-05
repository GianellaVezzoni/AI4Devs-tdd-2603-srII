# Testing & TDD Guidelines

Work with a testing and TDD approach.

- Propose test cases before implementation.
- Use Jest and TypeScript for backend unit tests.
- Prefer testing business logic over framework details.
- Do not connect tests to a real database.
- Mock Prisma, repositories, external services, filesystem and APIs.
- Keep tests small, readable and behavior-focused.
- Use descriptive test names.
- Follow Arrange / Act / Assert.
- Clear mocks between tests.
- Do not modify production code unless it improves testability.
- If a test fails, explain the cause before changing code.
- Follow the red green refactor cycle.

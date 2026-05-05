## Prompt 1

I'm working on an ATS backend built with Node.js, TypeScript, Express and Prisma.

There is a feature to create candidates from a form (name, lastName, email, phone, address, CV, etc).

Before writing tests, I need to understand the flow.

Analyze the codebase and identify:

- the route responsible for creating a candidate
- the controller handling the request
- the service or business logic layer
- how data is validated
- how data is persisted (Prisma or repository)

Explain the full flow from request to database.
Do not write tests yet.

---

## Prompt 2

Based on the current implementation of candidate creation, define a unit test suite.

Focus on two main areas:

1. Input validation:

- valid candidate data
- missing required fields
- invalid email format

2. Persistence:

- correct call to the persistence layer (Prisma or repository)
- correct data being sent
- handling errors if persistence fails

List the test cases with clear names and expected behavior.

Do not implement them yet.

---

## Prompt 3

Now implement the unit tests for candidate creation.

Create the file:
backend/src/tests/tests-GV.test.ts

Requirements:

- use Jest with TypeScript
- do not use a real database
- mock Prisma or the repository layer
- test business logic, not Express routing
- follow arrange / act / assert
- keep tests simple and readable
- clear mocks between tests

Respect the existing architecture of the project.

Generate only the test file.

---

## Prompt 4

Review the candidate creation test suite.

Check that:

- it covers input validation and persistence
- it does not use a real database
- mocks are correctly implemented
- test names are clear and meaningful
- tests are focused on behavior
- there is no unnecessary complexity

Suggest improvements only if needed.

---

## Prompt 5

Refactor the test that checks error handling during candidate creation.

Replace the try/catch pattern with Jest's async error assertions.

Constraints:

- use `await expect(promise).rejects.toThrow()`
- ensure the test fails if no error is thrown
- keep mocks and setup unchanged
- do not affect other tests

Return only the corrected test block.

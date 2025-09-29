## Mikro-ORM EntityManager Test Timeout Bug Reproduction

This repository demonstrates a bug where tests timeout when including the `EntityManager` from MikroORM in a NestJS service and test setup.

### Bug Summary

When the `EntityManager` is injected into a NestJS service and mocked in tests, running the tests with Vitest causes them to hang or timeout. This repo provides a minimal reproduction of the issue.

### How to Reproduce

1. Install dependencies:
	```sh
	npm install
	```
2. Run the tests:
	```sh
	npm test
	```
	or
	```sh
	npx vitest
	```

### Relevant Files

- `src/app.service.ts`: Service with injected `EntityManager` and `User` repository.
- `src/app.service.spec.ts`: Test file that mocks `EntityManager` and repository, and triggers the timeout.
- `src/user.entity.ts`: Simple MikroORM entity definition.

### Notes

- Removing either the `EntityManager` **or** the `User` repository from the service constructor resolves the timeout—tests pass if only one is present. The issue only occurs when both are injected together.

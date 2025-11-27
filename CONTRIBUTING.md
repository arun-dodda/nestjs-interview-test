# Contributing to Pet Rescue Center API

Thank you for your interest in this interview project! This guide will help you understand the codebase structure and coding standards.

## Development Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Docker Services**
   ```bash
   npm run docker:up
   ```

3. **Run Database Migrations**
   ```bash
   npm run db:migrate
   npm run db:seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── common/           # Shared utilities and helpers
├── database/         # Database configuration and migrations
├── entities/         # TypeORM entity definitions
├── shelters/         # ✅ Complete reference implementation
├── pets/            # ⚠️ Your Task 1 implementation
├── adoption-applications/  # ⚠️ Your Task 2 implementation
├── app.module.ts    # Root application module
└── main.ts          # Application bootstrap
```

## Coding Standards

### 1. NestJS Patterns

- Use dependency injection for all services
- Decorate controllers with `@Controller()` and `@ApiTags()`
- Use DTOs for all request/response validation
- Implement proper error handling with NestJS exceptions

### 2. TypeScript

- No `any` types - use proper typing
- Enable strict mode
- Use interfaces for complex types
- Leverage TypeScript's type inference

### 3. Validation

- Use `class-validator` decorators in DTOs
- Validate all user inputs
- Provide clear error messages

### 4. Error Handling

```typescript
// Use NestJS built-in exceptions
throw new NotFoundException(`Resource with ID "${id}" not found`);
throw new BadRequestException('Invalid request data');
throw new ConflictException('Resource already exists');
```

### 5. Database Queries

- Use TypeORM repositories
- Leverage relations for associated data
- Use QueryBuilder for complex queries
- Avoid N+1 query problems

### 6. API Documentation

- Add Swagger decorators to all endpoints
- Document request/response types
- Include example values
- Add operation descriptions

## Testing Guidelines

### Unit Tests

- Test services in isolation
- Mock dependencies
- Focus on business logic
- Aim for >80% coverage

```typescript
const mockRepository = {
  findOne: jest.fn(),
  save: jest.fn(),
  // ...
};
```

### Integration/E2E Tests

- Test full request/response cycle
- Use test database
- Clean up after tests
- Test error scenarios

## Common Patterns

### Pagination

```typescript
import { PaginationDto } from '@common/dto/pagination.dto';
import { createPaginatedResponse } from '@common/helpers/pagination.helper';

async findAll(paginationDto: PaginationDto) {
  const { page, limit } = paginationDto;
  const [data, total] = await repository.findAndCount({ skip, take: limit });
  return createPaginatedResponse(data, total, page, limit);
}
```

### Error Handling

```typescript
const entity = await repository.findOne({ where: { id } });
if (!entity) {
  throw new NotFoundException(`Entity with ID "${id}" not found`);
}
```

### Relations

```typescript
const entity = await repository.findOne({
  where: { id },
  relations: ['relatedEntity'],
});
```

## Git Workflow

1. Create a feature branch
2. Make your changes
3. Write/update tests
4. Run linter: `npm run lint`
5. Run tests: `npm test`
6. Commit with clear message
7. Submit for review

## Questions?

If you're stuck or need clarification:
1. Check the `SheltersModule` for reference
2. Read the TODO comments - they contain hints
3. Consult the SOLUTION.md (for reviewers)
4. Ask the interviewer!

## Good Luck! 🚀


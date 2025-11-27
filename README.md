# Pet Rescue Center API - NestJS Interview Project

A fun and practical NestJS coding assessment featuring a Pet Rescue Center Management API. This project tests your understanding of NestJS fundamentals, TypeORM, validation, error handling, and API design.

## 🚀 Quick Start

Get up and running in 3 commands:

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL with Docker
npm run docker:up

# 3. Run migrations and seed data
npm run db:migrate && npm run db:seed

# 4. Start the development server
npm run dev
```

Visit **http://localhost:3000/api/docs** to see the Swagger API documentation.

## 📋 Project Overview

You're building features for a Pet Rescue Center Management System. The project includes:

- **Shelters**: Physical locations that house pets
- **Pets**: Animals available for adoption
- **Adoption Applications**: Requests from people wanting to adopt pets

### What's Already Built (Reference Implementation)

✅ **SheltersModule** - Complete working example with:
- CRUD operations
- Pagination
- Validation
- Error handling
- Unit tests
- Swagger documentation

✅ **Common Utilities** - Reusable helpers for:
- Pagination
- Response formatting
- Exception handling
- Validation

✅ **Database Setup** - TypeORM with:
- Entity definitions
- Relationships
- Migrations
- Seed data

## 🎯 Interview Instructions

**Time Limit**: 1 hour

**Goal**: Complete as many tasks as possible. Don't worry if you don't finish everything!

### Your Tasks

#### **Task 1: Pet Management APIs (25 minutes)** ⭐ PRIORITY

Complete the TODO items in the `PetsModule`:

**Files to edit:**
- `src/pets/pets.service.ts`
- `src/pets/pets.controller.ts`

**What to implement:**

1. **GET /api/pets** - List pets with filtering
   - Query parameters: `species`, `adoption_status`, `shelter_id`, `page`, `limit`
   - Return paginated response
   - Use the `FilterPetsDto` and pagination helpers

2. **GET /api/pets/:id** - Get single pet
   - Include shelter details (use TypeORM relations)
   - Return 404 if not found

3. **PATCH /api/pets/:id/adopt** - Mark pet as adopted
   - Validate pet is AVAILABLE
   - Update `adoption_status` to ADOPTED
   - Set `adoption_date` to current timestamp
   - Return appropriate errors

**Success Criteria:**
- All three endpoints work correctly
- Proper error handling (404, 400)
- Pagination works
- Relations load correctly

---

#### **Task 2: Adoption Application APIs (20 minutes)** ⭐ PRIORITY

Complete the TODO items in the `AdoptionApplicationsModule`:

**Files to edit:**
- `src/adoption-applications/adoption-applications.service.ts`
- `src/adoption-applications/adoption-applications.controller.ts`

**What to implement:**

1. **POST /api/adoption-applications** - Submit application
   - Validate pet exists and is AVAILABLE
   - Create application with status PENDING
   - Return 400 if pet is not available

2. **PATCH /api/adoption-applications/:id/review** - Review application
   - Accept `{ status: 'APPROVED' | 'REJECTED', notes?: string }`
   - Validate application is PENDING
   - Set `reviewed_at` timestamp
   - **If APPROVED**: Automatically adopt the pet
   - Return appropriate errors

**Success Criteria:**
- Can submit applications for available pets
- Cannot submit for adopted/pending pets
- Review updates application correctly
- Approved applications adopt the pet automatically

---

#### **Task 3: Statistics Endpoint (15 minutes)** ⭐ NICE TO HAVE

Add a statistics endpoint to the `SheltersController`:

**File to edit:**
- `src/shelters/shelters.controller.ts`
- `src/shelters/shelters.service.ts`

**What to implement:**

**GET /api/shelters/:id/stats** - Return shelter statistics

```json
{
  "total_pets": 10,
  "available_pets": 6,
  "adopted_pets": 3,
  "pending_adoptions": 1,
  "capacity_remaining": 40,
  "species_breakdown": {
    "DOG": 5,
    "CAT": 3,
    "RABBIT": 1,
    "BIRD": 1
  }
}
```

**Requirements:**
- Calculate all statistics from the database
- Use TypeORM QueryBuilder for efficiency (avoid N+1 queries)
- Calculate `capacity_remaining` as `shelter.capacity - total_pets`

**Success Criteria:**
- Endpoint returns correct statistics
- Efficient database queries
- Proper error handling

---

## 🧪 Testing Your Work

### Using Swagger UI

Visit http://localhost:3000/api/docs and test your endpoints interactively.

### Using cURL Examples

```bash
# Get all pets
curl http://localhost:3000/api/pets?species=DOG&page=1&limit=10

# Get single pet
curl http://localhost:3000/api/pets/{pet-id}

# Adopt a pet
curl -X PATCH http://localhost:3000/api/pets/{pet-id}/adopt

# Submit adoption application
curl -X POST http://localhost:3000/api/adoption-applications \
  -H "Content-Type: application/json" \
  -d '{
    "pet_id": "{pet-id}",
    "applicant_name": "John Doe",
    "applicant_email": "john@example.com",
    "applicant_phone": "(415) 555-0123",
    "has_experience": true,
    "living_situation": "HOUSE"
  }'

# Review application
curl -X PATCH http://localhost:3000/api/adoption-applications/{app-id}/review \
  -H "Content-Type: application/json" \
  -d '{
    "status": "APPROVED",
    "notes": "Great candidate!"
  }'
```

## 📊 Evaluation Criteria

You will be evaluated on:

- ✅ **Code Organization** - Clean, readable, and well-structured code
- ✅ **NestJS Patterns** - Proper use of decorators, DI, modules
- ✅ **Input Validation** - Correct use of DTOs and class-validator
- ✅ **Error Handling** - Appropriate exceptions with helpful messages
- ✅ **TypeORM Usage** - Efficient queries, relations, transactions
- ✅ **Business Logic** - Correct implementation of requirements
- ✅ **Type Safety** - No `any` types, proper TypeScript usage
- ✅ **API Documentation** - Swagger decorators and descriptions
- ✅ **Bonus: Tests** - Unit tests for your implementations

## 💡 Tips & Hints

### Reference the Working Code

The `SheltersModule` is a complete, working example. Use it as a reference for:
- Service patterns
- Controller structure
- Error handling
- Pagination implementation
- Swagger decorators

### Common Utilities Available

Located in `src/common/`:
- `PaginationDto` - For pagination query params
- `createPaginatedResponse()` - Helper for paginated responses
- `getSkipValue()` - Calculate skip for pagination

### TypeORM Quick Reference

```typescript
// Find with conditions
await repository.findOne({ where: { id }, relations: ['shelter'] });

// Find with pagination
await repository.findAndCount({ where, skip, take, order });

// Save changes
const entity = await repository.save(updatedEntity);
```

### Error Handling

```typescript
import { NotFoundException, BadRequestException } from '@nestjs/common';

throw new NotFoundException(`Pet with ID "${id}" not found`);
throw new BadRequestException('Pet is not available for adoption');
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev              # Start with hot-reload
npm run build           # Build for production
npm run start:prod      # Run production build

# Docker
npm run docker:up       # Start PostgreSQL
npm run docker:down     # Stop PostgreSQL
npm run docker:logs     # View logs

# Database
npm run db:migrate      # Run migrations
npm run db:seed         # Seed sample data

# Testing
npm run test            # Run unit tests
npm run test:watch      # Run tests in watch mode
npm run test:cov        # Generate coverage report
```

## 📁 Project Structure

```
src/
├── common/                    # ✅ Shared utilities (Complete)
│   ├── dto/
│   ├── filters/
│   ├── interceptors/
│   ├── pipes/
│   └── helpers/
├── database/                  # ✅ Database config (Complete)
│   ├── database.module.ts
│   ├── data-source.ts
│   ├── migrations/
│   └── seeds/
├── entities/                  # ✅ TypeORM entities (Complete)
│   ├── shelter.entity.ts
│   ├── pet.entity.ts
│   └── adoption-application.entity.ts
├── shelters/                  # ✅ Reference implementation (Complete)
│   ├── dto/
│   ├── shelters.controller.ts
│   ├── shelters.service.ts
│   ├── shelters.module.ts
│   └── shelters.controller.spec.ts
├── pets/                      # ⚠️ TODO: Task 1 (Your work)
│   ├── dto/
│   ├── pets.controller.ts
│   ├── pets.service.ts
│   └── pets.module.ts
├── adoption-applications/     # ⚠️ TODO: Task 2 (Your work)
│   ├── dto/
│   ├── adoption-applications.controller.ts
│   ├── adoption-applications.service.ts
│   └── adoption-applications.module.ts
├── app.module.ts             # ✅ Root module (Complete)
└── main.ts                   # ✅ Bootstrap (Complete)
```

## 🗄️ Database Schema

### Shelters
- `id` (UUID)
- `name` (string, unique)
- `location` (string)
- `capacity` (integer)
- `phone` (string, optional)
- `email` (string)
- `is_active` (boolean)
- `pets` → One-to-Many with Pet

### Pets
- `id` (UUID)
- `name` (string)
- `species` (enum: DOG, CAT, RABBIT, BIRD, OTHER)
- `breed` (string, optional)
- `age` (integer)
- `gender` (enum: MALE, FEMALE, UNKNOWN)
- `description` (text, optional)
- `adoption_status` (enum: AVAILABLE, PENDING, ADOPTED)
- `rescue_date` (timestamp)
- `adoption_date` (timestamp, optional)
- `shelter_id` (UUID, foreign key)
- `shelter` → Many-to-One with Shelter

### Adoption Applications
- `id` (UUID)
- `pet_id` (UUID, foreign key)
- `applicant_name` (string)
- `applicant_email` (string)
- `applicant_phone` (string)
- `has_experience` (boolean)
- `living_situation` (enum: HOUSE, APARTMENT, OTHER)
- `application_status` (enum: PENDING, APPROVED, REJECTED)
- `notes` (text, optional)
- `applied_at` (timestamp)
- `reviewed_at` (timestamp, optional)
- `pet` → Many-to-One with Pet

## ❓ Questions?

If anything is unclear:
1. Check the `SheltersModule` for reference implementations
2. Look at the TODO comments in the code - they contain detailed hints
3. Use the Swagger docs to understand the expected API behavior
4. Ask the interviewer for clarification

## 🎉 Good Luck!

Remember:
- **Quality over quantity** - Working code is better than half-finished features
- **Use the reference code** - The SheltersModule shows you the patterns
- **Test as you go** - Use Swagger to verify each endpoint
- **Ask questions** - If stuck, ask for help!

The seed data includes 3 shelters and 10 pets to test with. Happy coding! 🐶🐱🐰🐦


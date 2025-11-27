# Quick Start Guide - Pet Rescue Center API

## For Candidates

### Setup (3 commands)

```bash
# 1. Install dependencies
npm install

# 2. Start PostgreSQL with Docker
npm run docker:up

# 3. Initialize database
npm run db:migrate && npm run db:seed
```

### Start Coding

```bash
# Start development server
npm run dev

# Open Swagger API docs
open http://localhost:3000/api/docs
```

### Your Tasks

**Read the full instructions in `README.md`**

1. **Task 1** (25 min): Complete Pet Management APIs in `src/pets/`
2. **Task 2** (20 min): Complete Adoption Applications in `src/adoption-applications/`
3. **Task 3** (15 min): Add Statistics endpoint to `src/shelters/`

### Testing Your Work

Visit http://localhost:3000/api/docs to test your endpoints with Swagger UI.

### Need Help?

- Check `src/shelters/` for working examples
- Read TODO comments - they have detailed hints
- Ask the interviewer if stuck!

---

## For Evaluators

### Setup

```bash
# Clone and setup
git clone [repository-url]
cd pet-rescue-api
npm install
npm run docker:up
npm run db:migrate && npm run db:seed
npm run dev
```

### Evaluation

1. **Let candidate work independently for 1 hour**
2. **Test their implementation**: Visit http://localhost:3000/api/docs
3. **Review code quality**: Check against `SOLUTION.md`
4. **Score using**: Evaluation checklist in `SOLUTION.md`

### Resources

- `INTERVIEW_NOTES.md` - Detailed evaluation guide
- `SOLUTION.md` - Complete implementations
- `CONTRIBUTING.md` - Coding standards

### Time Warnings

- ⏰ 30 minutes: "Halfway through!"
- ⏰ 45 minutes: "15 minutes remaining"
- ⏰ 55 minutes: "5 minutes left"

---

## Troubleshooting

### Database Issues

```bash
# Reset database
npm run docker:down
npm run docker:up
npm run db:migrate && npm run db:seed
```

### Port Already in Use

```bash
# Change PORT in .env file
PORT=3001
```

### TypeORM Errors

```bash
# Check environment variables
cat .env

# Should have:
# DATABASE_HOST=localhost
# DATABASE_PORT=5432
# DATABASE_USER=petrescue
# DATABASE_PASSWORD=petrescue123
# DATABASE_NAME=pet_rescue_db
```

### Docker Not Starting

```bash
# Check Docker is running
docker ps

# View logs
npm run docker:logs
```

---

## Project Structure

```
src/
├── shelters/          ✅ Complete - Use as reference!
├── pets/              ⚠️  TODO - Task 1
├── adoption-applications/  ⚠️  TODO - Task 2
├── common/            ✅ Utilities available
└── entities/          ✅ Database models
```

---

## Available Endpoints

### ✅ Working (Reference)

- GET /api/shelters - List shelters
- GET /api/shelters/:id - Get shelter
- POST /api/shelters - Create shelter

### ⚠️ Your Tasks

- GET /api/pets - List pets (TODO)
- GET /api/pets/:id - Get pet (TODO)
- PATCH /api/pets/:id/adopt - Adopt pet (TODO)
- POST /api/adoption-applications - Submit application (TODO)
- PATCH /api/adoption-applications/:id/review - Review application (TODO)
- GET /api/shelters/:id/stats - Get statistics (TODO - Bonus)

---

## Sample Data

After seeding, you'll have:

- 3 shelters
- 10 pets (various species, different adoption statuses)
- 0 applications (you'll create these during testing)

## Good Luck! 🚀

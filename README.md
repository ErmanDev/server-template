# School Management Server Template

A starter backend template for a school management system using TypeScript, Express, Prisma, and MySQL.

## Stack

- Node.js + Express
- TypeScript
- Prisma ORM
- MySQL

## Project Structure

```txt
src/
  config/         # env and database setup
  controllers/    # request handlers (CRUD)
  models/         # business/data logic using Prisma
  routes/         # API route definitions
  middlewares/    # global middleware
  utils/          # reusable helpers
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment file:

```bash
copy .env.example .env
```

3. Update `DATABASE_URL` in `.env` with your MySQL credentials.

4. Run migration and generate Prisma client:

```bash
npm run prisma:migrate -- --name init
npm run prisma:generate
```

5. Start development server:

```bash
npm run dev
```

Server default URL: `http://localhost:5000`

## API Endpoints

### Health

- `GET /api/health`

### Students

- `POST /api/students`
- `GET /api/students`
- `GET /api/students/:id`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

### Teachers

- `POST /api/teachers`
- `GET /api/teachers`
- `GET /api/teachers/:id`
- `PUT /api/teachers/:id`
- `DELETE /api/teachers/:id`

### Classes

- `POST /api/classes`
- `GET /api/classes`
- `GET /api/classes/:id`
- `PUT /api/classes/:id`
- `DELETE /api/classes/:id`

## Example Payloads

### Create Student

```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@school.com",
  "dateOfBirth": "2008-01-15",
  "classId": 1
}
```

### Create Teacher

```json
{
  "firstName": "Mary",
  "lastName": "Smith",
  "email": "mary.smith@school.com",
  "subject": "Mathematics"
}
```

### Create Class

```json
{
  "name": "Grade 10",
  "section": "A",
  "capacity": 40,
  "teacherId": 1
}
```

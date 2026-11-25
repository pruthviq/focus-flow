# Prisma ORM 8 + Express.js

## Beginner's CRUD Cheatsheet

**Database:** PostgreSQL  
**Backend:** Express.js 5  
**Language:** TypeScript  
**ORM:** Prisma ORM 8

> \*\*Important:\*\* As of November 25, 2026, Prisma ORM 8 is a release candidate (RC), not yet a final general-availability release. This guide uses its current API, which differs significantly from Prisma 7.

\---

## 1\. What is Prisma?

Prisma is an ORM (Object-Relational Mapper) that helps your Node.js application communicate with a database.

Instead of writing SQL for every operation, you use typed JavaScript/TypeScript queries.

**Basic architecture:**

```
Client (Postman / Browser)
         |
         v
    Express API
         |
         v
    Prisma ORM 8
         |
         v
     PostgreSQL
```

**Understand these four things:**

|Component|Purpose|
|-|-|
|Express|Handles HTTP requests and routes|
|Prisma Contract|Defines database models|
|Prisma Client (`db`)|Executes database queries|
|PostgreSQL|Stores the actual data|

\---

## 2\. Install Prisma with Express

### Prerequisites

* Node.js 22.18+, 24.11+, or 26+
* PostgreSQL database
* TypeScript 5.9+

### Create your project

```
mkdir express-prisma-api
cd express-prisma-api

npm init -y
npm pkg set type=module

npm install express@5
npm install -D typescript tsx @types/express@5
```

### Initialize Prisma 8

```
npx prisma@latest orm init --yes --target postgres --authoring psl --write-env
```

This command creates the Prisma configuration, contract, database client, and supporting files.

### Add a development script

```
npm pkg set scripts.dev="tsx watch src/server.ts"
```

\---

## 3\. Understand the Project Structure

Your important files will look like this:

```
express-prisma-api/
│
├── src/
│   ├── server.ts
│   │
│   └── prisma/
│       ├── contract.prisma
│       ├── contract.json
│       ├── contract.d.ts
│       └── db.ts
│
├── migrations/
├── prisma.config.ts
├── .env
├── package.json
└── tsconfig.json
```

**Remember:**

* `contract.prisma` → Your database models.
* `contract.json` → Generated contract information.
* `contract.d.ts` → Generated TypeScript types.
* `db.ts` → Creates and exports the Prisma database client.
* `prisma.config.ts` → Configures Prisma CLI and database connection.
* `.env` → Stores your database connection string.

Do not manually edit the generated contract files.

\---

## 4\. Connect PostgreSQL

Open `.env` and configure your database URL:

```
DATABASE\_URL="postgresql://postgres:password@localhost:5432/todo\_db"
```

Replace the username, password, host, and database name with your actual PostgreSQL credentials.

Make sure the PostgreSQL database already exists.

\---

## 5\. Create Your First Model

Open:

`src/prisma/contract.prisma`

Add this model:

```
// use prisma-8

model Todo {
  id        Int      @id @default(autoincrement())
  title     String
  completed Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

### Understand the fields

|Syntax|Meaning|
|-|-|
|`model Todo`|Creates a Todo model|
|`id`|Primary key|
|`Int`|Integer data type|
|`@id`|Primary key constraint|
|`@default(autoincrement())`|Automatically generates IDs|
|`String`|Text field|
|`Boolean`|True or false|
|`@default(false)`|Default value is false|
|`DateTime`|Date and time|
|`@default(now())`|Automatically records creation time|

### Apply the model to your database

```
npx prisma contract emit
npx prisma db init
```

The first command generates the contract artifacts.

The second initializes the database and creates the required tables.

Run this initialization only for your first database setup.

\---

## 6\. Understand the Prisma 8 Database Client

The initialization command creates:

`src/prisma/db.ts`

It exports your database client as `db`.

```
import { db } from "./prisma/db.js";
```

You will import this `db` wherever you need database operations.

**Important Prisma 8 difference:**

Prisma 7:

```
prisma.todo.findMany()
```

Prisma 8:

```
db.orm.public.Todo.all()
```

In Prisma 8, PostgreSQL models are accessed through:

```
db.orm.public.ModelName
```

Here, `public` is the PostgreSQL database schema.

\---

## 7\. CRUD Operations in Prisma 8

CRUD means:

|Operation|Purpose|Prisma 8 method|
|-|-|-|
|Create|Insert data|`.create()`|
|Read|Retrieve data|`.all()` / `.first()`|
|Update|Modify data|`.update()`|
|Delete|Remove data|`.delete()`|

### A. CREATE — Insert a record

```
const todo = await db.orm.public.Todo.create({
  title: "Learn Prisma",
});
```

The database automatically generates:

* `id`
* `completed`
* `createdAt`

You only supply the required fields.

### B. READ — Get all records

```
const todos = await db.orm.public.Todo.all();
```

### Get one record

```
const todo = await db.orm.public.Todo
  .where({ id: 1 })
  .first();
```

Returns the record or `null` if it does not exist.

### C. UPDATE — Modify a record

```
const updatedTodo = await db.orm.public.Todo
  .where({ id: 1 })
  .update({
    title: "Learn Express and Prisma",
    completed: true,
  });
```

Returns the updated record or `null` if no record matches.

### D. DELETE — Remove a record

```
const deletedTodo = await db.orm.public.Todo
  .where({ id: 1 })
  .delete();
```

Returns the deleted record or `null` if no record matches.

**Important:** `.update()` and `.delete()` operate on one matching record. Use `.updateAll()` and `.deleteAll()` when you intend to change or remove every matching record.

\---

## 8\. Filtering, Sorting and Limiting

### Filter records

```
const todos = await db.orm.public.Todo
  .where({ completed: true })
  .all();
```

### Filter multiple conditions

```
const todos = await db.orm.public.Todo
  .where({ completed: false })
  .where({ id: 1 })
  .all();
```

Chained filters combine conditions with AND.

### Sort records

```
const todos = await db.orm.public.Todo
  .orderBy((todo) => todo.createdAt.desc())
  .all();
```

### Limit results

```
const todos = await db.orm.public.Todo
  .limit(10)
  .all();
```

### Select specific fields

```
const todos = await db.orm.public.Todo
  .select("id", "title")
  .all();
```

\---

## 9\. Build Your Express CRUD API

Create:

`src/server.ts`

This example implements all four CRUD operations.

```
import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";

import { db } from "./prisma/db.js";

const app = express();

app.use(express.json());

const PORT = 3000;

// Validate URL IDs
function parseId(value: string): number | null {
  const id = Number(value);

  return Number.isSafeInteger(id) \&\& id > 0
    ? id
    : null;
}

// 1. GET ALL TODOS
app.get("/todos", async (req, res) => {
  const todos = await db.orm.public.Todo
    .orderBy((todo) => todo.createdAt.desc())
    .all();

  res.json(todos);
});

// 2. GET ONE TODO
app.get("/todos/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const todo = await db.orm.public.Todo
    .where({ id })
    .first();

  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  res.json(todo);
});

// 3. CREATE TODO
app.post("/todos", async (req, res) => {
  const title = req.body?.title;

  if (typeof title !== "string" || !title.trim()) {
    res.status(400).json({ error: "Title is required" });
    return;
  }

  const todo = await db.orm.public.Todo.create({
    title: title.trim(),
  });

  res.status(201).json(todo);
});

// 4. UPDATE TODO
app.patch("/todos/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const body = req.body as Record<string, unknown> | null;

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const updates: {
    title?: string;
    completed?: boolean;
  } = {};

  if ("title" in body) {
    if (typeof body.title !== "string" || !body.title.trim()) {
      res.status(400).json({ error: "Invalid title" });
      return;
    }

    updates.title = body.title.trim();
  }

  if ("completed" in body) {
    if (typeof body.completed !== "boolean") {
      res.status(400).json({ error: "Invalid completed value" });
      return;
    }

    updates.completed = body.completed;
  }

  if (Object.keys(updates).length === 0) {
    res.status(400).json({ error: "No fields to update" });
    return;
  }

  const todo = await db.orm.public.Todo
    .where({ id })
    .update(updates);

  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  res.json(todo);
});

// 5. DELETE TODO
app.delete("/todos/:id", async (req, res) => {
  const id = parseId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const todo = await db.orm.public.Todo
    .where({ id })
    .delete();

  if (!todo) {
    res.status(404).json({ error: "Todo not found" });
    return;
  }

  res.status(204).send();
});

// GLOBAL ERROR HANDLER
app.use((
  error: unknown,
  \_req: Request,
  res: Response,
  \_next: NextFunction
) => {
  console.error(error);

  res.status(500).json({
    error: "Internal server error",
  });
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

This example uses Express 5, which automatically forwards rejected promises from asynchronous route handlers to error-handling middleware.

\---

## 10\. Run Your Application

Start Express:

```
npm run dev
```

Expected output:

```
Server running at http://localhost:3000
```

Your API is now ready.

\---

## 11\. Test CRUD Using Postman

Base URL:

```
http://localhost:3000
```

|Method|Endpoint|Operation|
|-|-|-|
|GET|`/todos`|Get all todos|
|GET|`/todos/1`|Get one todo|
|POST|`/todos`|Create todo|
|PATCH|`/todos/1`|Update todo|
|DELETE|`/todos/1`|Delete todo|

### POST request

URL:

```
POST http://localhost:3000/todos
```

Body → raw → JSON:

```
{
  "title": "Learn Prisma ORM"
}
```

### PATCH request

URL:

```
PATCH http://localhost:3000/todos/1
```

Body:

```
{
  "completed": true
}
```

### DELETE request

```
DELETE http://localhost:3000/todos/1
```

Expected response: `204 No Content`.

\---

## 12\. Important Prisma CLI Commands

|Command|Purpose|
|-|-|
|`npx prisma orm init`|Initialize Prisma|
|`npx prisma contract emit`|Generate contract files|
|`npx prisma db init`|Initialize a new database|
|`npx prisma db verify`|Verify database structure|
|`npx prisma migration plan --name init`|Plan a migration|
|`npx prisma db migrate`|Apply pending migrations|
|`npx prisma migration status`|Check migration status|
|`npx prisma migration show <directory>`|Inspect a migration|

### When you change your model

Follow this sequence:

```
# 1. Edit contract.prisma

# 2. Generate updated contract
npx prisma contract emit

# 3. Plan the migration
npx prisma migration plan --name add\_todo\_field

# 4. Review the generated migration

# 5. Apply it
npx prisma db migrate
```

Do not confuse migration planning with applying a migration. Planning generates the migration; `db migrate` applies it.

\---

## 13\. Prisma 8 vs Prisma 7 — Important Differences

|Prisma 7|Prisma 8|
|-|-|
|`schema.prisma`|`contract.prisma`|
|`PrismaClient`|`db`|
|`@prisma/client`|`@prisma/orm-postgres`|
|`prisma.user.findMany()`|`db.orm.public.User.all()`|
|`prisma.user.findUnique()`|`db.orm.public.User.whereUnique(...).first()`|
|`prisma.user.create({ data })`|`db.orm.public.User.create({ ... })`|
|`prisma.user.update({ where, data })`|`db.orm.public.User.where(...).update(...)`|
|`prisma.user.delete({ where })`|`db.orm.public.User.where(...).delete()`|
|`prisma generate`|`prisma contract emit`|
|`prisma migrate dev`|`migration plan` + `db migrate`|
|`db push`|No equivalent command|

**Do not blindly copy Prisma 7 tutorials into Prisma 8 projects.**

\---

## 14\. Beginner Rules to Remember

1. Define database models inside `contract.prisma`.
2. Run `contract emit` after changing your contract.
3. Use `db.orm.public.ModelName` to access PostgreSQL models.
4. Use `create()` to insert records.
5. Use `all()` to retrieve multiple records.
6. Use `first()` to retrieve one record.
7. Use `where()` to filter records.
8. Use `update()` to modify one record.
9. Use `delete()` to remove one record.
10. Never expose database credentials from `.env`.
11. Validate incoming API data before sending it to Prisma.
12. Create the Prisma client once and close it once when your server shuts down, not after each request.

\---

## 15\. Your Learning Roadmap

Learn Prisma in this order:

|Step|Topic|Goal|
|-|-|-|
|1|Models and fields|Understand database structure|
|2|Create and Read|Insert and retrieve records|
|3|Update and Delete|Complete CRUD|
|4|Filtering|Understand `where()`|
|5|Relations|Connect multiple models|
|6|Migrations|Manage database changes|
|7|Transactions|Handle multiple operations safely|
|8|Authentication|Build real-world APIs|

**Your first practical project:** Build a Todo REST API with Express, Prisma 8 and PostgreSQL. Once it works, add a `User` model and connect every Todo to its owner.

\---

### Official Documentation

* [Prisma ORM 8 — Getting Started](https://www.prisma.io/docs/getting-started)
* [Prisma ORM 8 — Release Status](https://www.prisma.io/docs/orm/release-status)
* [Prisma ORM 8 — Reading Data](https://www.prisma.io/docs/orm/fundamentals/reading-data)
* [Prisma ORM 8 — Writing Data](https://www.prisma.io/docs/orm/fundamentals/writing-data)
* [Prisma ORM 8 — Migrations](https://www.prisma.io/docs/orm/migrations/how-migrations-work)
* [Express 5 — Official Documentation](https://expressjs.com/en/5x/)



**Technical note:** The examples use PostgreSQL because it is the most complete Prisma 8 target at this release stage. Prisma 8's release-candidate status and its changed CRUD API are documented by Prisma itself. 

[image](https://www.google.com/s2/favicons?domain=https://www.prisma.io&sz=32)

Prisma Documentation+4


# Book Directory API

A RESTful API for managing a book directory built with Express.js, TypeScript, and Prisma ORM.

## Prerequisites

- Node.js (v18+)
- MongoDB account (for database)

## Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd book-directory-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` and update with your MongoDB connection URL:

```bash
cp .env.example .env
```

Edit `.env` and replace the connection string with your actual MongoDB credentials:

```
PORT=3000
DATABASE_URL="mongodb+srv://yourUsername:yourPassword@yourCluster.mongodb.net/books?appName=YourApp"
```

### 4. Set up database

```bash
npx prisma db push
```

### 5. Run the development server

```bash
npm run dev
```

The server will start at `http://localhost:3000`

## API Endpoints

- `GET /api/books` - Get all books
- `POST /api/books` - Create a new book
- `GET /api/books/:id` - Get book by ID
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

## Project Structure

```
src/
  ├── app.ts              # Express app entry point
  ├── api/                # API routes and controllers
  ├── entity/             # Data repositories
  ├── middlewares/        # Express middlewares
  └── utils/              # Utility functions
prisma/
  └── schema.prisma       # Database schema
```

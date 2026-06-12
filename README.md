# Basic REST API with CRUD Operations

This project implements a simple in-memory REST API for user management using Node.js and Express.

## Features

- Create, Read, Update, Delete users
- In-memory storage using a `Map`
- Validation for name, email, and age
- Proper HTTP status codes for success and errors

## Endpoints

- `GET /users` - List all users
- `GET /users/:id` - Get a user by ID
- `POST /users` - Create a new user
- `PUT /users/:id` - Update an existing user
- `DELETE /users/:id` - Delete a user

## User fields

- `id`: UUID
- `name`: string
- `email`: valid email string
- `age`: integer

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the server:

```bash
npm start
```

The API will be available at `http://localhost:3000`.

## Example payload for create/update

```json
{
  "name": "Jane Doe",
  "email": "jane.doe@example.com",
  "age": 28
}
```

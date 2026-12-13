# TaskFlow – MERN Task Management System

TaskFlow is a task management web application built with MongoDB, Express.js, React.js and Node.js. It helps users create, organize, search, prioritize and track tasks from a single dashboard.

## Features

- Create, read, update and delete tasks.
- Track task status: Todo, In Progress and Completed.
- Set task priority: Low, Medium and High.
- Add optional due dates and identify overdue tasks.
- Search by task title or description.
- Filter by status and priority.
- Dashboard statistics for total, pending, in-progress, completed and overdue tasks.
- Server-side validation, centralized error handling and clear API responses.
- Responsive React and Material UI interface.

## Technology stack

- Frontend: React 18, Vite, Material UI, Axios
- Backend: Node.js, Express.js
- Database: MongoDB Atlas, Mongoose
- API style: REST

## Architecture

```text
React UI (Vite :5173)
       |
       | Axios / JSON over HTTP
       v
Express REST API (:5000)
       |
       +-- Routes
       +-- Controllers (validation and business logic)
       +-- Middleware (404 and error handling)
       |
       v
Mongoose models
       |
       v
MongoDB Atlas
```

## Prerequisites

- Node.js 18 or later and npm
- A MongoDB Atlas account and database user
- Git
- VS Code
- Postman (recommended for API testing)

## MongoDB Atlas setup

1. Sign in to MongoDB Atlas and create a free cluster.
2. Create a database user with a username and password.
3. In Network Access, allow your current IP address. For a short local assessment, you may temporarily use `0.0.0.0/0`; remove that broad rule after testing.
4. Select Connect > Drivers and copy the Node.js connection string.
5. Replace the username, password and cluster details in the connection string. URL-encode special characters in the password.
6. The database name in the example URI is `taskflow`.

Never commit your real `.env` file or expose your database credentials.

## Installation and run

Open two terminals in the project root.

### 1. Configure and start the backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and set your real MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/taskflow?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the API:

```bash
npm run dev
```

Expected terminal messages include `MongoDB connected` and `Server running on http://localhost:5000`.

### 2. Configure and start the frontend

In a second terminal:

```bash
cd client
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start React:

```bash
npm run dev
```

Open http://localhost:5173.

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check (root path: `/api/health`) |
| GET | `/tasks` | Get all tasks |
| GET | `/tasks?search=report` | Search title and description |
| GET | `/tasks?status=Todo&priority=High` | Filter tasks |
| GET | `/tasks/stats` | Dashboard statistics |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

### Create task request

`POST /api/tasks`

```json
{
  "title": "Complete MERN assessment",
  "description": "Build and test the TaskFlow application",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

### Successful response example

```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "_id": "YOUR_MONGODB_DOCUMENT_ID",
    "title": "Complete MERN assessment",
    "description": "Build and test the TaskFlow application",
    "status": "In Progress",
    "priority": "High"
  }
}
```

## Postman testing checklist

Set `baseUrl` to `http://localhost:5000/api`.

1. `GET {{baseUrl}}/health` – expect HTTP 200.
2. `POST {{baseUrl}}/tasks` – create a task using the JSON body above; expect HTTP 201. Save the returned `_id`.
3. `GET {{baseUrl}}/tasks` – confirm the task appears.
4. `GET {{baseUrl}}/tasks?status=In%20Progress&priority=High` – confirm filtering.
5. `GET {{baseUrl}}/tasks?search=assessment` – confirm search.
6. `GET {{baseUrl}}/tasks/stats` – confirm counts.
7. `PUT {{baseUrl}}/tasks/<id>` – change status to `Completed`; expect HTTP 200.
8. `DELETE {{baseUrl}}/tasks/<id>` – expect HTTP 200.
9. `POST {{baseUrl}}/tasks` with title `ab` – expect HTTP 400.
10. `GET {{baseUrl}}/tasks/not-a-valid-id` is not a task detail route; use `PUT` or `DELETE` with an invalid ID to verify HTTP 400.

## Testing and debugging

Before submission, verify each item yourself:

- [ ] Backend connects to MongoDB Atlas.
- [ ] Health endpoint returns HTTP 200.
- [ ] Create a task and confirm it is stored in Atlas.
- [ ] Edit task title, description, priority, due date and status.
- [ ] Delete a task and confirm it is removed.
- [ ] Search and both filters work together.
- [ ] Dashboard counts change after create, update and delete.
- [ ] Empty title and invalid enum values are rejected.
- [ ] Invalid IDs and missing routes return useful errors.
- [ ] Refresh the browser and confirm data remains in MongoDB.

## Code0 AI development experience

The assessment asks for 3–5 real examples of using the Code0 VS Code extension. Install and use the extension during development, then complete this table based on your actual prompts, changes and verification. Do not claim an activity you did not perform.

| Activity | How Code0 assisted | What I independently verified | Outcome |
|---|---|---|---|
| Understand project structure | Asked Code0 to explain the client/server folders and request flow. | Traced the React Axios call to the Express route and controller. | Understood the end-to-end request flow. |
| Backend API review | Asked Code0 to review CRUD handlers and validation cases. | Tested valid and invalid requests in Postman and checked MongoDB documents. | Confirmed API behavior and corrected issues found during testing. |
| React component development | Asked Code0 to help review the task form and reusable UI components. | Created, edited and submitted tasks in the browser. | Confirmed form state and UI behavior. |
| Debugging and refactoring | Shared any actual error with Code0 and requested an explanation and fix. | Reproduced the issue before and after the fix. | Document the specific bug and verified fix here. |
| Testing/documentation | Asked Code0 to suggest edge cases and review setup instructions. | Ran the test checklist and followed the README from a clean terminal. | Improved test coverage and setup clarity. |

Keep a few screenshots or notes of your actual Code0 prompts and the responses that influenced your implementation.

## Known limitations

- This assessment version does not include authentication or multiple user accounts.
- All tasks belong to one shared workspace.
- No pagination is implemented; the list is suitable for a small assessment dataset.
- Automated unit/integration test suites are not included; API and browser workflows should be tested using the checklist above.
- Due dates are stored as date values and displayed in the browser's local timezone.

## Screenshots / demonstration

Add screenshots after running the application:

- `docs/dashboard.png`
- `docs/create-task.png`
- `docs/task-filters.png`

Insert them here when available:

```markdown
![TaskFlow dashboard](docs/dashboard.png)
```

A short screen recording showing create, edit, filter, status update and delete workflows is recommended.

## Future enhancements

- User authentication and personal task ownership.
- Pagination and sorting.
- Automated tests with Jest/Vitest and Supertest.
- Deployment with a hosted frontend, API and MongoDB Atlas.

## Author

Shirisha Pabba

Built as a MERN stack practical development assessment.

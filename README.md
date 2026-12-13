# TaskFlow – MERN Task Management System

TaskFlow is a full-stack task management application built with the MERN stack. It provides a simple workspace for creating tasks, organizing priorities, tracking progress, and reviewing work from a dashboard.

## Live demo

- **Frontend:** https://taskflow-mern-task-management-client.vercel.app/
- **Backend:** https://taskflow-api-jhlo.onrender.com/
- **GitHub repository:** https://github.com/PabbaShirisha/taskflow-mern-task-management.git

> The frontend is deployed on Vercel, the backend API is deployed on Render, and task data is stored in MongoDB Atlas.

## Screenshots

### Dashboard
![TaskFlow dashboard](docs/dashboard.png)

<img width="1920" height="1860" alt="image" src="https://github.com/user-attachments/assets/84b22d21-0834-4d81-afeb-58b9e5523151" />

### Create task
![Create task dialog](docs/create-task.png)

<img width="1912" height="823" alt="image" src="https://github.com/user-attachments/assets/633adc0d-9aee-45a4-8e50-16a74658bb65" />


### Edit task
![Edit task dialog](docs/edit-task.png)

<img width="1912" height="822" alt="image" src="https://github.com/user-attachments/assets/b8ff2768-1581-408b-9c7c-cfda323f10fa" />

### Staus filter
<img width="1920" height="1399" alt="image" src="https://github.com/user-attachments/assets/2c5d4490-e449-4f22-94a2-9982313ccaab" />

### Prority filter
<img width="1920" height="1170" alt="image" src="https://github.com/user-attachments/assets/da1ea20b-1358-4dc6-b04c-9e542fef8286" />

## Features

- Dashboard summary showing total, To do, In progress, Completed, and overdue tasks.
- Create, view, update, and delete tasks.
- Task title and description fields.
- Priority levels: Low, Medium, and High.
- Task statuses: Todo, In Progress, and Completed.
- Optional due dates and overdue indication.
- Search tasks by title or description.
- Filter tasks by status and priority.
- Responsive interface built with Material UI.
- Backend request validation and centralized error handling.
- MongoDB persistence through Mongoose.

## Technology stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite |
| UI | Material UI |
| HTTP client | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Frontend hosting | Vercel |
| Backend hosting | Render |
| AI development assistant | Code0 VS Code Extension |

## Application architecture

```text
React + Material UI (Vercel)
          |
          | HTTP requests using Axios
          v
Node.js + Express REST API (Render)
          |
          +-- Routes
          +-- Controllers and validation
          +-- Error-handling middleware
          |
          v
Mongoose
          |
          v
MongoDB Atlas
```

The frontend sends HTTP requests to the Express API. The API routes requests to controller functions, which validate input and use Mongoose models to read or update task documents in MongoDB Atlas. The API returns JSON responses to the React application.

## Project structure

```text
TaskFlow/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── docs/
│   ├── dashboard.png
│   ├── create-task.png
│   └── edit-task.png
├── .gitignore
└── README.md
```

## API overview

The deployed backend base URL is:

```text
https://taskflow-api-jhlo.onrender.com
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check API health |
| GET | `/api/tasks` | Retrieve tasks |
| GET | `/api/tasks?search=keyword` | Search by title or description |
| GET | `/api/tasks?status=Todo` | Filter by status |
| GET | `/api/tasks?priority=High` | Filter by priority |
| GET | `/api/tasks/stats` | Retrieve dashboard statistics |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Example: create a task

`POST /api/tasks`

```json
{
  "title": "Complete project documentation",
  "description": "Prepare the README and submission details",
  "status": "In Progress",
  "priority": "High",
  "dueDate": "2026-12-20"
}
```

The API validates required fields and allowed status/priority values before saving the task. A successful create request returns HTTP `201`.

## Run the project locally

### Prerequisites

- Node.js 18 or later
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd TaskFlow
```

Replace the placeholder with your actual GitHub repository URL.

### 2. Configure the backend

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/taskflow?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Use your own MongoDB Atlas connection string. URL-encode special characters in the database password. Do not commit `.env` or expose database credentials.

Start the backend:

```bash
npm run dev
```

The API should start at `http://localhost:5000` after a successful database connection.

### 3. Configure the frontend

Open a second terminal:

```bash
cd client
npm install
```

Create `client/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Testing and verification

The following workflows should be checked before submission:

- [ ] Open the deployed frontend and confirm the dashboard loads.
- [ ] Create a task and confirm it appears in the task list.
- [ ] Edit the title, description, priority, status, and due date.
- [ ] Change a task's status from the task list.
- [ ] Delete a task and confirm it disappears.
- [ ] Search by a task title or description.
- [ ] Apply status and priority filters individually and together.
- [ ] Confirm dashboard statistics change after task updates.
- [ ] Refresh the page and confirm saved tasks remain available.
- [ ] Submit invalid input, such as a title shorter than three characters, and confirm the API returns a validation error.

### API testing with Postman

Use `https://taskflow-api-jhlo.onrender.com` as the deployed API host, or `http://localhost:5000` for local testing.

1. `GET /api/health` – check API availability.
2. `POST /api/tasks` – create a task using the JSON example above.
3. `GET /api/tasks` – retrieve tasks.
4. `GET /api/tasks?status=In%20Progress&priority=High` – test combined filters.
5. `GET /api/tasks?search=documentation` – test search.
6. `GET /api/tasks/stats` – retrieve dashboard counts.
7. `PUT /api/tasks/<taskId>` – update a task.
8. `DELETE /api/tasks/<taskId>` – delete a task.
9. Send invalid values and confirm the API returns appropriate 4xx responses.

Record the actual results of your tests before marking the checklist complete.

## AI development experience – Code0

I used the **Code0 VS Code Extension** as an AI-assisted development tool during the TaskFlow development process.

- Extension: [Code0 on Visual Studio Code Marketplace](https://marketplace.visualstudio.com/items?itemName=frigga.code0)

The following activities describe the areas in which Code0 assisted. The independent checks should reflect the work actually performed during development:

| Development activity | How Code0 assisted | Independent verification / outcome |
|---|---|---|
| Application understanding | Assisted in understanding the MERN project structure and the flow between the React client, Express routes/controllers, Mongoose models, and MongoDB. | Reviewed the relevant files and traced the request flow from the frontend to the database layer. |
| Component development | Assisted with the development and review of React components for the dashboard, task list, and create/edit task form. | Ran the frontend and checked the dashboard and task dialogs in the browser. |
| API creation and database integration | Assisted with the task API implementation and the integration between Express, Mongoose, and MongoDB Atlas. | Checked task creation and retrieval through the running application and confirmed that task data was available after refresh. |
| Debugging and refactoring | Used Code0 to help investigate development issues and review code changes for readability and maintainability. | Re-ran the affected workflow after changes and checked that the application continued to behave as expected. |
| Testing support | Used Code0 to help identify important CRUD, search, filter, and validation scenarios. | Manually exercised the relevant workflows in the application. Add specific Postman results here if you performed those tests. |

**Important:** Keep this section accurate to your actual Code0 sessions. Retain only the activities you performed, and be ready to explain one prompt, the suggested change, and how you verified the result for each activity.

## Known limitations

- The current version is a single shared workspace and does not include user authentication or individual task ownership.
- Pagination is not implemented.
- Automated unit and integration test suites are not included; the manual test plan above is provided for verification.
- The application is intended as a focused practical assessment project and can be extended with authentication, pagination, and automated tests.

## Future enhancements

- User registration and login with protected routes.
- Per-user task ownership.
- Pagination and sorting for larger task lists.
- Automated frontend and backend tests.
- Task labels, reminders, and activity history.

## Author

**Shirisha Pabba**

MERN Stack Project – Software Developer Intern Practical Assessment.

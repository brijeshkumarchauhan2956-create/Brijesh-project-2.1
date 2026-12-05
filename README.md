# Smart Campus – Student Utility Portal

A beginner-friendly full-stack individual college project.

## Current features
- Responsive student dashboard
- Attendance calculator connected to backend API
- Add, complete and delete tasks
- Local JSON data storage
- Upcoming exam schedule UI
- Study notes placeholder for the next phase
- AI Study Assistant placeholder for the next phase

## Technology
- Frontend: HTML, CSS, Vanilla JavaScript
- Backend: Node.js, Express.js
- Current storage: local JSON file (`data/db.json`)
- Planned database: SQLite

## Requirements
Install Node.js (LTS) on your computer.

## Run the project
1. Extract the ZIP file.
2. Open the extracted folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

```bash
npm install
npm start
```

5. Open `http://localhost:3000` in your browser.

For automatic server restart while developing, use `npm run dev`.

## API endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/dashboard` | Get dashboard summary |
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Add a task |
| PATCH | `/api/tasks/:id` | Update task completion |
| DELETE | `/api/tasks/:id` | Delete a task |
| PUT | `/api/attendance` | Update attendance |

## Important project notes
- This is a learning prototype, not a production-ready student information system.
- It does not yet include authentication, authorization, file upload, or a real AI connection.
- The JSON file is suitable for local learning only; use a proper database and secure authentication before handling real student data.
- Demo name, exam dates, notes and attendance are sample content. Replace them before your college demonstration.
- Never put private API keys in browser-side JavaScript.

## Planned roadmap
1. SQLite database and structured data models
2. Student registration and secure login
3. Notes upload and download
4. Exam planner with editable entries
5. AI study assistant through a secure backend
6. Testing, documentation and deployment

## Folder structure
```text
smart-campus-fullstack/
├── data/
│   └── db.json
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── server.js
├── package.json
└── README.md
```

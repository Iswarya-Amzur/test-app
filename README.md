# Task Manager App

A full-stack task management application built with FastAPI (backend) and React (frontend).

## Features

- ✅ Create, Read, Update, Delete tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Beautiful gradient UI
- ✅ REST API with FastAPI
- ✅ React frontend with Vite
- ✅ CORS enabled for local development

## Project Structure

```
test-app/
├── backend/           # FastAPI REST API
│   ├── app.py        # Main application
│   └── requirements.txt
└── frontend/          # React + Vite app
    ├── src/
    │   ├── App.jsx   # Main component
    │   ├── App.css   # Styles
    │   └── main.jsx  # Entry point
    ├── package.json
    └── vite.config.js
```

## Running Locally

### Backend (FastAPI)

```bash
cd backend
pip install -r requirements.txt
python app.py
```

Backend runs on: http://localhost:8000
API Docs: http://localhost:8000/docs

### Frontend (React)

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

## API Endpoints

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `GET /api/health` - Health check

## Docker

To dockerize this application, use the Docker MCP tool:

```
dockerize_project(project_root="C:\\path\\to\\test-app")
```

Then run:
```bash
docker-compose up --build
```

## Tech Stack

**Backend:**
- FastAPI - Modern Python web framework
- Uvicorn - ASGI server
- Pydantic - Data validation

**Frontend:**
- React 18
- Vite - Fast build tool
- Axios - HTTP client
- CSS - Custom styling with gradients

## License

MIT

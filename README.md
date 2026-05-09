# Task Manager

A simple, modern, and responsive Task Manager application built with Flask and vanilla HTML/CSS/JS.

## Features

- **Create Tasks:** Add new tasks with a title and an optional description.
- **View Tasks:** View all your tasks in a clean, card-based layout.
- **Edit Tasks:** Update the title and description of existing tasks.
- **Delete Tasks:** Remove tasks you no longer need.
- **Mark as Complete:** Toggle the completion status of tasks.
- **Responsive Design:** A modern dashboard interface that works seamlessly across different screen sizes.

## Technologies Used

- **Backend:** Python, Flask, Flask-SQLAlchemy, Flask-CORS
- **Database:** SQLite
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)

## Prerequisites

- Python 3.7+
- pip (Python package installer)

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Create a virtual environment (optional but recommended):**
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On macOS/Linux:
   source venv/bin/activate
   ```

3. **Install the dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the application:**
   ```bash
   python app.py
   ```
   *Note: The SQLite database (`tasks.db`) will be created automatically in the `instance/` folder when you run the application for the first time.*

5. **Access the application:**
   Open your web browser and navigate to `http://127.0.0.1:5000/`.

## API Endpoints

The backend provides the following RESTful API endpoints:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Returns the main web interface (index.html). |
| `GET` | `/tasks` | Retrieves a list of all tasks. |
| `POST` | `/tasks` | Creates a new task. Requires a JSON payload with `title` and optionally `description`. |
| `PUT` | `/tasks/<id>` | Updates an existing task by its ID. Requires a JSON payload with `title` and/or `description`. |
| `DELETE` | `/tasks/<id>`| Deletes a task by its ID. |
| `PATCH` | `/tasks/<id>/complete` | Toggles the completion status of a task by its ID. |

## Project Structure

```text
task manager/
├── app.py               # Main Flask application file and API routes
├── models.py            # SQLAlchemy database models
├── requirements.txt     # Python dependencies
├── instance/            # Contains the SQLite database (tasks.db)
├── static/              # Static files
│   ├── css/
│   │   └── style.css    # Stylesheet for the application
│   └── js/
│       └── script.js    # Frontend JavaScript logic
└── templates/           # HTML templates
    └── index.html       # Main application interface
```

## License

This project is open-source and available under the MIT License.

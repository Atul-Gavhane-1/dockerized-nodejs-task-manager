# 🚀 Dockerized Node.js Task Manager

### A Full-Stack Task Management Application | Docker | Docker Compose | MySQL | AWS EC2

A full-stack Task Management Application built using **Node.js, Express.js, MySQL, HTML, CSS and JavaScript**, containerized using **Docker** and deployed on an **AWS EC2 Linux server**.

This project demonstrates practical implementation of Docker containerization, multi-container orchestration, container networking, persistent storage, health checks and application deployment.

Users can create, update, search, complete and delete tasks through a simple and responsive web dashboard.

---

## 📸 Application Preview

### Application Dashboard

The dashboard provides an overview of tasks, including total tasks, pending tasks and completed tasks. Users can also create new tasks directly from the interface.

![Task Manager Dashboard](screenshots/dashboard.png)

### Task Management Interface

Users can view and manage tasks, search existing tasks, edit task details, change task status and delete tasks.

![Task Management Interface](screenshots/task-management.png)

### Docker Deployment

The application and MySQL database run as separate Docker containers managed using Docker Compose.

The following screenshot demonstrates running containers, database health status, port mapping and available Docker images.

![Docker Containers and Images](screenshots/docker-deployment.png)

---

## 🎯 Project Overview

The objective of this project was to develop a working web application and deploy it using Docker.

The application consists of two main services:

- **Node.js Application:** Handles frontend requests, backend logic and REST API operations.
- **MySQL Database:** Stores task information persistently.

Both services run inside separate Docker containers and communicate through a custom Docker bridge network.

Docker Compose manages the complete application environment, making deployment and container management easier.

---

## ✨ Key Features

### Application Features

- Create new tasks with title and description.
- View all tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Search tasks.
- Dashboard statistics.
- Responsive web interface.

### Docker & DevOps Features

- Custom Dockerfile for the Node.js application.
- Multi-container deployment using Docker Compose.
- Separate application and database containers.
- Custom Docker bridge network.
- Persistent MySQL storage using a named volume.
- MySQL health check configuration.
- Container restart policies.
- Environment variable configuration.
- Application health check endpoint.
- Deployment on AWS EC2 Linux server.

---

## 🏗️ Application Architecture

```text
                    USER
                      |
                      v
                 WEB BROWSER
                      |
                      |
                 HTTP : 3000
                      |
                      v
          +------------------------+
          |                        |
          |     NODE.JS APP        |
          |                        |
          |     Express.js         |
          |     REST API           |
          |     Frontend           |
          |                        |
          +------------------------+
                      |
                      |
             Docker Bridge Network
             taskmanager-network
                      |
                      v
          +------------------------+
          |                        |
          |       MYSQL 8.0        |
          |                        |
          |      taskmanager       |
          |                        |
          +------------------------+
                      |
                      v
               Docker Named Volume
                  mysql-data
                      |
                      v
              Persistent Database
                    Storage
```

### Architecture Explanation

**1. Frontend**

HTML, CSS and JavaScript provide the user interface through which users manage their tasks.

**2. Backend**

Node.js and Express.js handle application logic and REST API requests.

**3. Database**

MySQL stores task information. The application connects to MySQL using the MySQL2 library.

**4. Docker Networking**

Both containers communicate using a custom bridge network. The application connects to the database using the Docker Compose service hostname `db`.

**5. Persistent Storage**

A named Docker volume stores MySQL data at `/var/lib/mysql`, helping preserve database information when containers are recreated.

---

## 🐳 Docker Implementation

| Docker Concept | Implementation |
|---|---|
| Dockerfile | Builds the Node.js application image |
| Docker Image | Custom application image |
| Docker Compose | Manages multiple containers |
| Docker Network | Enables communication between services |
| Named Volume | Persists MySQL database data |
| Health Check | Monitors MySQL availability |
| Restart Policy | Configures automatic container restart |
| Environment Variables | Manages application and database configuration |
| Port Mapping | Exposes the application on port 3000 |

### Container Details

**Application Container**
- Runs the Node.js application.
- Uses a custom Docker image.
- Exposes port `3000`.
- Connects to MySQL through the Docker network.

**Database Container**
- Runs MySQL 8.0.
- Stores task information in the `taskmanager` database.
- Uses a named volume for persistent storage.
- Includes a health check.

---

## 🛠️ Technology Stack

| Category | Technology |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL 8.0 |
| Database Driver | MySQL2 |
| Containerization | Docker |
| Orchestration | Docker Compose |
| Operating System | Linux |
| Cloud Platform | AWS EC2 |
| Version Control | Git |
| Code Hosting | GitHub |

---

## 📂 Project Structure

```text
nodejs-task-manager/
│
├── database/
│   └── init.sql
│
├── public/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── index.html
│
├── src/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── routes/
│   │   └── taskRoutes.js
│   └── server.js
│
├── screenshots/
│   ├── dashboard.png
│   ├── task-management.png
│   └── docker-deployment.png
│
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation & Deployment

### Prerequisites

- Linux environment
- Docker Engine
- Docker Compose plugin
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Atul-Gavhane-1/dockerized-nodejs-task-manager.git
```

### Step 2: Navigate to Project Directory

```bash
cd dockerized-nodejs-task-manager
```

### Step 3: Configure Environment Variables

Create the environment file:

```bash
cp .env.example .env
```

Edit the configuration:

```bash
nano .env
```

Configure your own database passwords.

**Important:** Never commit the `.env` file or expose real database credentials on GitHub.

### Step 4: Build and Start Containers

```bash
docker compose up -d --build
```

### Step 5: Verify Containers

```bash
docker compose ps
```

### Step 6: Check Application Logs

```bash
docker compose logs --tail=50 app
```

### Step 7: Verify Application Health

```bash
curl http://localhost:3000/health
```

Expected response:

```json
{
  "status": "OK",
  "application": "Node.js Task Manager",
  "database": "Connected"
}
```

### Step 8: Access the Application

Open your browser:

```text
http://localhost:3000
```

For an AWS EC2 deployment, use the EC2 public IP with port `3000`, provided the security group allows the connection.

---

## 🔗 REST API Endpoints

The application provides the following REST API endpoints:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update an existing task |
| PATCH | `/api/tasks/:id/complete` | Toggle task status |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/health` | Check application and database health |

---

## 🧪 Testing & Verification

The following operations were tested during project development:

- Application container startup.
- MySQL container startup and health status.
- Application-to-database connectivity.
- Application health endpoint.
- Task creation and updating.
- Task completion and deletion.
- Task search functionality.
- Dashboard statistics.
- Container restart.
- Database persistence using a Docker named volume.

---

## 📚 Key Learning Outcomes

Through this project, I gained practical experience in:

- Building Docker images using Dockerfiles.
- Containerizing Node.js applications.
- Managing multiple services using Docker Compose.
- Creating custom Docker networks.
- Implementing named volumes for persistent storage.
- Configuring database health checks.
- Managing environment variables.
- Deploying applications on AWS EC2 Linux servers.
- Troubleshooting container and database connectivity issues.
- Managing project versions using Git and GitHub.

---

## 👨‍💻 Author

**Atul Gavhane**

Aspiring DevOps Engineer | Cloud & DevOps Enthusiast

**GitHub:** [Atul-Gavhane-1](https://github.com/Atul-Gavhane-1)

**Project Repository:** [Dockerized Node.js Task Manager](https://github.com/Atul-Gavhane-1/dockerized-nodejs-task-manager)

---

⭐ If you find this project useful, feel free to star the repository!

## Table of content
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [How to Run The Application](#how-to-run-the-application)
    - [Option A: Run with Docker Compose](#option-a-run-with-docker-compose)
    - [Option B: Run locally without Docker](#option-b-run-locally-without-docker)
- [API Documentation](#api-documentation)
- [Docker Setup](#docker-setup)

# Project Overview

Employee Management API is a RESTful backend application built with Node.js, Express.js, and MongoDB. It provides employee management operations with JWT-based authentication and role-based access control. It also provides basic user operations. The application is structured using the MVC pattern and containerized with Docker Compose for consistent deployment and development environments.

# Key Features

- **Employee Management:** CRUD operations for managing employee records.
- **Authentication:** JWT-based authentication with protected routes.
- **Authorization:** Role-based access control to restrict access to resources.
- **MVC Architecture:** Separation of routes, controllers, and data models.
- **Middleware:** Custom middleware for authentication, request logging, and error handling.
- **Database Integration:** MongoDB integration using Mongoose.
- **Containerization:** Dockerized API and MongoDB services managed with Docker Compose.
- **Health Monitoring:** Health checks conifgured for both application and database containers.

# Tech Stack

| Category | Technologies |
|:--------:|:------------:|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| Containerization | Docker, Docker Compose |
| API Testing | Thunder Client |

# Architecture

This project follows the Model-View-Controller (MVC) architectural pattern, which separates the application into three interconnected layers. Each layer has one clear responsibility, which keeps the codebase easier to test and extend.

Main directories:
- `routes/` - Defines API endpoints and routes requests to controllers.
- `controllers/` - Contains request handling and application logic.
- `model/` - Defines MongoDB schemas and data models.
- `middleware/` - Handles authentication, authorization, and other request-processing tasks.
- `config` - Contains application configuration.

# How to Run The Application

### Option A: Run with Docker Compose

Clone the repository:
```bash
git clone https://github.com/Omar-55x/employee-management-api.git
cd employee-management-api
```

Create your `.env` file using the `.env.example` file and fill the required fields  


Build and start the application:
```bash
docker compose up -d --build
```


Initialize the admin account for the application (required to perform employee operations):
```bash
read -rp "Admin username: " ADMIN_USERNAME
read -rsp "Admin password: " ADMIN_PASSWORD
echo

export ADMIN_USERNAME ADMIN_PASSWORD

docker compose exec \
  -e ADMIN_USERNAME \
  -e ADMIN_PASSWORD \
  api npm run create:admin

unset ADMIN_USERNAME ADMIN_PASSWORD
```
This code block sets admin username and password and then removes those variables from your current terminal session (it doesn't delete your admin account or affect the container)


Check the running containers:
```bash
docker compose ps
```

The API will be accessible at: `http://localhost:3500`


**Stopping the application:**
```bash
docker compose down
```

This stops and removes the container, but preserves the database volume.

### Option B: Run locally without Docker

Clone the repository:
```bash
git clone https://github.com/Omar-55x/employee-management-api.git
cd employee-management-api
```
Install dependencies:
```bash
npm ci
```

Create your `.env` file using the `.env.example` file


Create an initial admin account with full privileges:
```bash
npm run create:admin
```

Start the application:
```bash
npm start
```

The application will run at: `http://localhost:3500`

# API Documentation

Available API endpoints:

|  Method  |  Endpoint  |  Description  |  Access  |
|:-------:|:-------:|:-------:|:-------:|
|  POST  |  `/register`  |  Register a user  |  Public  |
|  POST  |  `/auth`  |  Authenticate user  |  Public  |
|  GET  |  `/employees`  |  Retrieve employees  |  Protected  |
|  POST  |  `/employees`  |  Add an employee  |  Authorized (employee/admin only)  |
|  PUT  |  `/employees`  |  Update an employee  |  Authorized (employee/admin only)  |
|  DELETE  |  `/employees`  |  Delete an employee  |  Authorized (admin only)  |
|  GET  |  `/users`  |  Retrieve users  |  Authorized (admin only)  |
|  DELETE  |  `/users`  |  Delete a user  |  Authorized (admin only)  |

# Docker Setup

The application uses Docker Compose to run the Node.js API and MongoDB as separate containers. The environment consists of two services:

- **API:** Runs the Express.js application.
- **MongoDB:** For persistent database storage using a Docker volume.  

Both services communicate through a Docker network with health checks configured
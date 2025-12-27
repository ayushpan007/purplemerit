# PurpleMerit Backend Assignment

A production-grade backend service implementing authentication, role-based access control (RBAC), background job processing, and real-time events, built with Node.js and Docker.

# Overview

This project demonstrates how to design and implement a scalable, collaborative backend system with:
JWT-based authentication
Project-scoped RBAC (OWNER / COLLABORATOR / VIEWER)
Asynchronous background jobs using BullMQ + Redis
Real-time events using Socket.IO
PostgreSQL as the primary database
Dockerized setup for easy local and reviewer execution
The system models projects with multiple members and roles, similar to real collaboration tools.

# Tech Stack

Backend: Node.js, Express.js
Database: PostgreSQL (Sequelize ORM)
Auth: JWT (JSON Web Tokens)
RBAC: Project-scoped role mapping
Queue / Jobs: BullMQ + Redis
Real-time: Socket.IO
Containerization: Docker, Docker Compose

# High-Level Architecture

Client
│
├── REST APIs (Express, JWT, RBAC)
│ │
│ ├── PostgreSQL (Projects, Users, Roles)
│ └── Redis (Queues)
│
├── Background Worker (BullMQ)
│
└── Real-time Events (Socket.IO)

# Authentication

JWT issued on login
Token passed via Authorization: Bearer <token>
Auth middleware sets req.user

# Roles

Predefined roles seeded into DB:OWNER,COLLABORATOR,VIEWER

# Environment Variables

PORT=3000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/purplemerit
JWT_SECRET=supersecretkey
JWT_EXPIRES_IN=1h

# PostgreSQL

DB_HOST=postgres
DB_PORT=5432
DB_NAME=purplemerit_db
DB_USER=purplemerit
DB_PASSWORD=purplemerit

# MongoDB

MONGO_URI=mongodb://localhost:27017/purplemerit

# Redis

REDIS_HOST=redis
REDIS_PORT=6379

Running with Docker
docker-compose up --build

Example Flow

Register & login
Create a project
Worker processes background job
Real-time PROJECT_CREATED event emitted
Invite collaborator
Collaborator updates project
Viewer can only read

# API Documentation

# Auth

POST /auth/register  
POST /auth/login

# Projects

POST /projects  
GET /projects/:projectId  
PATCH /projects/:projectId  
POST /projects/:projectId/invite

All protected endpoints require:
Authorization: Bearer <JWT_TOKEN>

# Design Decisions & Trade-offs

RBAC via DB, not hardcoded → scalable & flexible
Separate worker process → realistic production setup
Socket.IO only in API server → avoids stateful workers
Minimal APIs → clarity over overengineering
Docker first → easy evaluation & reproducibility

# Design Decisions & Trade-offs

Used project-scoped RBAC instead of global roles to support fine-grained access control.
Chose BullMQ + Redis for background jobs to keep API responses fast and scalable.
Used Socket.IO for real-time events instead of polling to reduce load.
Separated API and Worker into different Docker containers to mirror production setups.

# Trade-offs:

MongoDB is included for extensibility but not heavily used in core flows.
Tests are kept minimal due to time constraints, focusing more on architecture correctness.

# Scalability Considerations

Stateless API allows horizontal scaling behind a load balancer.
Background jobs can be scaled independently by running multiple worker containers.
Redis enables efficient queueing and pub/sub.
PostgreSQL schema supports indexing and future sharding if needed.
Socket.IO rooms are scoped per project to limit broadcast overhead.

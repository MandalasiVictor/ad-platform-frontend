# Digital Advertising Management Platform

A full-stack ad campaign management platform with user authentication, package-based subscriptions, ad lifecycle workflows, and admin controls.

## Architecture

- **Backend**: Spring Boot, Spring Security, JWT, JPA, PostgreSQL, Flyway
- **Frontend**: React, React Router, Axios, Tailwind CSS
- **Database**: PostgreSQL with Flyway migrations

## Features

- User registration and login
- Role-based access control for USERS and ADMINS
- Subscription packages with ad limits
- Ad creation with channel and dimension selection
- Ad approval workflow and status management
- Dashboard analytics and recent activity
- Admin panel for viewing and approving pending ads
- Profile update, package subscription, and ad management

## Prerequisites

- Java 17+ (or compatible JDK)
- Maven
- Node.js 18+ and npm
- PostgreSQL

### 1. Frontend

1. Open a terminal and navigate to the frontend folder:
   ```bash
   cd ad-platform-frontend
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```

The frontend will typically run on `http://localhost:3000` and proxy API requests to the backend.

## Tailwind CSS

This project uses Tailwind CSS through PostCSS.
- Tailwind config: `tailwind.config.js`
- PostCSS config: `postcss.config.js`
- Main CSS entry: `src/index.css`

If port 3000 is busy, React will prompt to run on another available port.

## API Reference

Base path: `/api`

### Authentication

#### `POST /api/auth/login`
- Public endpoint
- Request body:
  ```json
  {
    "username": "user1",
    "password": "secret"
  }
  ```
- Response body:
  ```json
  {
    "token": "<jwt-token>",
    "username": "user1",
    "email": "user1@example.com",
    "role": "USER"
  }
  ```

#### `POST /api/auth/register`
- Public endpoint
- Request body:
  ```json
  {
    "username": "newuser",
    "password": "secret",
    "email": "newuser@example.com"
  }
  ```
- Response body:
  ```json
  {
    "id": 1,
    "username": "newuser",
    "email": "newuser@example.com",
    "role": "USER",
    "currentPackageName": null,
    "createdAt": "2026-05-03T12:00:00"
  }
  ```

### Ads

#### `GET /api/ads/channels`
- Requires authentication
- Response:
  ```json
  [
    {
      "id": 1,
      "name": "Websites",
      "dimensions": [
        { "width": 728, "height": 90 },
        { "width": 320, "height": 50 }
      ]
    }
  ]
  ```

#### `POST /api/ads`
- Requires authentication
- Request body:
  ```json
  {
    "title": "Spring Sale Campaign",
    "description": "Banner ad for spring sale",
    "channelId": 3,
    "width": 728,
    "height": 90,
    "startDate": "2026-05-10T09:00:00",
    "endDate": "2026-06-10T09:00:00"
  }
  ```
- Response body: `AdResponse`
  ```json
  {
    "id": 10,
    "title": "Spring Sale Campaign",
    "description": "Banner ad for spring sale",
    "contentUrl": null,
    "width": 728,
    "height": 90,
    "status": "DRAFT",
    "channelName": "Websites",
    "createdAt": "2026-05-03T12:10:00",
    "startDate": "2026-05-10T09:00:00",
    "endDate": "2026-06-10T09:00:00",
    "expiresAt": null,
    "ownerUsername": "user1"
  }
  ```

#### `POST /api/ads/{id}/upload`
- Requires authentication
- Request type: `multipart/form-data`
- Form field: `file`
- Response body: `AdResponse`

#### `POST /api/ads/{id}/submit`
- Requires authentication
- No request body
- Response body: `AdResponse`

#### `GET /api/ads`
- Requires authentication
- Response body: array of `AdResponse`

#### `GET /api/ads/admin`
- Requires authentication
- Response body: array of `AdResponse`

#### `POST /api/ads/{id}/activate`
- Requires authentication
- No request body
- Response body: `AdResponse`

#### `POST /api/ads/{id}/pause`
- Requires authentication
- No request body
- Response body: `AdResponse`

### Packages

#### `GET /api/packages`
- Requires authentication
- Response body:
  ```json
  [
    {
      "id": 1,
      "name": "Basic",
      "description": "Best for getting started with website and social placements.",
      "adLimit": 5,
      "price": 9.99,
      "supportedChannels": ["Websites", "Social Media"]
    }
  ]
  ```

#### `POST /api/packages/subscribe/{packageId}`
- Requires authentication
- No request body
- Response body: `UserProfileResponse`

### Dashboard

#### `GET /api/dashboard`
- Requires authentication
- Response body:
  ```json
  {
    "totalAds": 12,
    "activeCampaigns": 5,
    "expiredCampaigns": 2,
    "adCountsByStatus": {
      "DRAFT": 3,
      "APPROVED": 5,
      "PENDING": 2,
      "EXPIRED": 2
    },
    "packageUsagePercentage": 65.0,
    "currentPackageName": "Standard",
    "recentActivity": [
      { "description": "Ad submitted for approval", "timestamp": "2026-05-03T12:15:00" }
    ]
  }
  ```

### Admin

#### `GET /api/admin/overview`
- Requires `ADMIN` role
- Response body: `AdminOverviewResponse` (overview and lists of users/packages)

#### `POST /api/admin/ads/{id}/approve`
- Requires `ADMIN` role
- No request body
- Response body: `AdResponse`

#### `POST /api/admin/ads/{id}/reject`
- Requires `ADMIN` role
- No request body
- Response body: `AdResponse`

### Authentication header

For all protected endpoints, add:
```http
Authorization: Bearer <jwt-token>
```

## Database Schema Overview

### `packages`
- `id`: primary key
- `name`: package name
- `description`: package description
- `ad_limit`: maximum allowed ads
- `price`: package price

### `channels`
- `id`: primary key
- `name`: channel name

### `channel_dimensions`
- `id`: primary key
- `channel_id`: foreign key to `channels`
- `width`: ad width
- `height`: ad height

### `package_channels`
- `package_id`: foreign key to `packages`
- `channel_id`: foreign key to `channels`
- composite primary key: `(package_id, channel_id)`

### `users`
- `id`: primary key
- `username`: unique username
- `password`: encrypted password
- `email`: unique email
- `role`: user role (`USER` or `ADMIN`)
- `package_id`: foreign key to `packages`
- `created_at`: account creation timestamp

### `ads`
- `id`: primary key
- `user_id`: foreign key to `users`
- `channel_id`: foreign key to `channels`
- `title`: ad title
- `description`: ad description
- `content_url`: optional uploaded asset URL
- `width`: ad width
- `height`: ad height
- `status`: ad state (`DRAFT`, `PENDING`, `APPROVED`, `REJECTED`, `EXPIRED`)
- `created_at`: creation timestamp
- `start_date`: campaign start
- `end_date`: campaign end
- `expires_at`: automatic expiry timestamp

## Running the full app

1. Start PostgreSQL and ensure the database exists.
2. Start the backend from `ad-platform-backend`.
3. Start the frontend from `ad-platform-frontend`.
4. Open the frontend URL in your browser.

## Notes

- The frontend uses `npm start` and supports Tailwind CSS.
- The backend uses Flyway migrations to create and seed the schema.
- If you need a different database name, update both PostgreSQL and `application.properties`.

## Useful commands

Backend:
```bash
cd ad-platform-backend
mvn spring-boot:run
```

Frontend:
```bash
cd ad-platform-frontend
npm install
npm start
```

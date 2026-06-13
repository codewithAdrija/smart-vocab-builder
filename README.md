# Smart Vocab Builder

## Project Overview

Smart Vocab Builder is a MERN stack application that allows users to:

* Add new vocabulary words
* Automatically fetch definitions from a dictionary API
* Save words in MongoDB
* Review words using a spaced repetition system
* Test review scheduling using Dev Mode

---

## Tech Stack

### Frontend

* React
* Vite
* Axios
* React Router DOM

### Backend

* Node.js
* Express.js
* Mongoose

### Database

* MongoDB Atlas

### External API

* Dictionary API (api.dictionaryapi.dev)

---

## Features

### Add Word

Users can enter a vocabulary word.

The backend fetches:

* Definition
* Example sentence

The word is then saved to MongoDB.

### Duplicate Protection

The application prevents duplicate words from being added.

Examples:

* happy
* HAPPY
* Happy

All are treated as the same word.

### Review Mode

Users can review words that are due.

The interface shows:

* Word
* Reveal button
* Definition
* Example sentence

Users can then choose:

* Got It Right
* Needs Work

### Spaced Repetition Logic

Needs Work:

* Next review in 1 day

Got It Right:

* Next review in 3 days

### Dev Mode

To make testing easier:

* 1 day = 1 minute
* 3 days = 3 minutes

This allows the reviewer to test the complete review cycle quickly.

---

## Installation

### Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Backend Setup

Open terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a .env file:

```env
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

Start backend:

```bash
node src/server.js
```

Server runs on:

```txt
http://localhost:5000
```

---

### Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

## API Endpoints

### Add Word

```http
POST /api/words
```

### Get Due Words

```http
GET /api/review
```

### Review Word

```http
PATCH /api/review/:id
```

---

## Architecture Decisions

### Service Layer

Dictionary API calls are separated into a dedicated service file.

This keeps route handlers and controllers clean.

### MongoDB Data Model

Each word stores:

* Word
* Definition
* Example
* Review Count
* Next Review Date

### Dev Mode Design

Instead of waiting days for reviews:

* 1 day is treated as 1 minute
* 3 days is treated as 3 minutes

This makes testing fast and reviewer-friendly.

---

## Author

Adrija Halder

# PropertyEase - Property Documentation Made Simple

PropertyEase is a modern, full-stack PropTech platform that simplifies property documentation, registration, tax, legal, and verification services.

## Repository Structure

- `client/`: React + Vite frontend application.
- `server/`: Node.js + Express backend application.

## Prerequisites

- **Node.js**: v16+ or newer
- **MongoDB**: A running local MongoDB instance or MongoDB Atlas URI

## Project Setup

### 1. Backend Setup
1. Navigate to the `server/` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Copy `.env.example` to `.env` and fill in the required details:
   ```bash
   cp .env.example .env
   ```
4. Seed the database (once backend is set up):
   ```bash
   npm run seed
   ```
5. Start the backend:
   - For development (with hot reload):
     ```bash
     npm run dev
     ```
   - For production:
     ```bash
     npm start
     ```

### 2. Frontend Setup
1. Navigate to the `client/` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Copy `.env.example` to `.env` and set `VITE_API_URL`:
   ```bash
   cp .env.example .env
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
5. Build the application for production:
   ```bash
   npm run build
   ```

## Technology Stack

- **Frontend**: React.js, Vite, Tailwind CSS, React Router DOM, Framer Motion, Lucide React, Axios, React Hot Toast
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), JWT, BcryptJS, Cookie Parser, Helmet, Express Rate Limit, Mongo Sanitize
- **Deployment**: Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

---
© 2026 PropertyEase. All rights reserved.

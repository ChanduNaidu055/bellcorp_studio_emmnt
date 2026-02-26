# Bellcorp Studio Event Management Application:

A full-stack Event Management platform built using the `MERN` that allows users to explore events, register securely, and manage their participation through a responsive dashboard.

This project was developed as part of the `Bellcorp Studio Engineering Assignment`, focusing on scalable architecture, clean UI/UX, and real-world application design.

## Live Demo's

Frontend: https://bellcorpstudioemmnt-chandu-naidus-projects.vercel.app

Backend: https://bellcorpstudio-emmnt-api.onrender.com

## Technologies I've Used:

## Frontend:

1. React.js (React Hooks + Functional Components)
2. React Router DOM
3. Axios
4. React Hot Toast (For Non-blocking notifications)
5. Responsive Design For: Mobile and Desktop

## Backend:

1. Node.js
2. Express.js
3. JWT Authentication
4. bcrypt for Password Hashing
5. RESTful APIs

## Database:

MongoDB

## Features:

## Authentication:

1. User Registration & Login
2. JWT-based protected routes
3. Secure password encryption

## Event Discovery:

1. Browse dynamic event listings
2. Debounced search functionality
3. Filter by category and location
4. Responsive grid layout for

## Event Registration:

1. Register and cancel events
2. Seat availability tracking
3. Backend validation for duplicate registrations
4. Industry-style toast notifications

## User Dashboard:

1. View registered events
2. Upcoming and Past event categorization
3. Summary cards UI

## Responsive UI:

1. Mobile-friendly navbar with hamburger menu
2. Modern card-based layout
3. Clean and minimal UX

## Project Structure:

root/
├── server/
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ ├── middleware/
│ └── server.js
│
├── client/
│ ├── components/
│ ├── pages/
│ ├── services/
│ └── App.js

## Installation and Setup:

## Backend Setup:

cd server
npm install

Create .env file and add these credentials:

PORT=5000

MONGO_URI=mongodb+srv://ChanduNaidu_DB:Chandu_1997@cluster-a.674e3pc.mongodb.net/bellcorpDB?retryWrites=true&w=majority

JWT_SECRET=eb9c341e321980e4eb04ac15eec8f50ba1244d9a7c199ce84f91ad80b73e73a6d5e4342fd09181fb2e0d5c8bbb456073360dfea6d5a3924c2b110ed9e48d1234

Run backend:
npm run dev

## Frontend Setup:

cd client
npm install
npm start

## About Me

## Owner

**Chandu Naidu**

MERN Stack Developer passionate about crafting scalable, user‑friendly web applications with clean architecture and modern design practices.

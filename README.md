# NexCare - Patient Management System

A premium hospital backbone built with the MERN stack.

## Architecture

* **Backend**: Node.js, Express.js, MongoDB (Mongoose), Multer for file uploads.
* **Frontend**: React (Vite), React Router, Axios, Lucide React (Icons), Vanilla CSS with an advanced design system (Glassmorphism, gradients, CSS variables).

## Features Implemented
* **Patient Registration**: Register new patients yielding a unique `patientId` (e.g. PT-42931).
* **Comprehensive Dashboard**: View stats, search by name/ID, view recent registers.
* **Medical History Tracking**: Add distinct condition/treatment/notes logs to a patient's historic timeline.
* **Lab Reports Upload**: Multer storage pipeline for PDFs / Image scan uploads securely linked to the patient profile.

## Setup Instructions

### Backend Setup
1. Open up a terminal.
2. Navigate into the backend repository: `cd "backend"`
3. Install dependencies: `npm install`
4. Start the server: `npm start`
5. *Note: Server will run on http://localhost:5000 and create an `uploads` directory automatically.*

### Frontend Setup
1. Open up a second terminal.
2. Navigate into the frontend repository: `cd "frontend"`
3. Install dependencies: `npm install`
4. Start development web server: `npm run dev`
5. *Open your browser to http://localhost:5173 to view the application.*

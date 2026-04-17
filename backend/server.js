const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const fs = require('fs');
const path = require('path');

// Load env variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Serve static files from uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
const patientsRoute = require('./routes/patients');
const chatRoute = require('./routes/chat');

app.use('/api/patients', patientsRoute);
app.use('/api/chat', chatRoute);

app.listen(PORT, () => console.log(`Server running on port ${PORT} (Using Local JSON Database)`));

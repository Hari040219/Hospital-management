const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const DATA_FILE = path.join(__dirname, '../data.json');

// Helper to read data
const readData = () => {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]));
  }
  const raw = fs.readFileSync(DATA_FILE);
  return JSON.parse(raw);
};

// Helper to write data
const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// GET all patients
router.get('/', (req, res) => {
  try {
    const patients = readData();
    // Sort descending by createdAt roughly
    patients.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(patients);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single patient
router.get('/:id', (req, res) => {
  try {
    const patients = readData();
    const patient = patients.find(p => p.patientId === req.params.id);
    if (!patient) return res.status(404).json({ message: 'Patient not found' });
    res.json(patient);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new patient
router.post('/', (req, res) => {
  const { name, age, contact, gender } = req.body;
  
  try {
    const patients = readData();
    
    // Generate unique patient ID (e.g., PT-12345)
    const patientId = 'PT-' + Math.floor(10000 + Math.random() * 90000);
    
    const newPatient = {
      _id: Date.now().toString(),
      patientId,
      name,
      age,
      contact,
      gender: gender || 'Other',
      history: [],
      reports: [],
      createdAt: new Date().toISOString()
    };

    patients.push(newPatient);
    writeData(patients);
    res.status(201).json(newPatient);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST add medical history
router.post('/:id/history', (req, res) => {
  try {
    const patients = readData();
    const patientIndex = patients.findIndex(p => p.patientId === req.params.id);
    
    if (patientIndex === -1) return res.status(404).json({ message: 'Patient not found' });

    patients[patientIndex].history.push({
      date: new Date().toISOString(),
      condition: req.body.condition,
      treatment: req.body.treatment,
      notes: req.body.notes
    });

    writeData(patients);
    res.json(patients[patientIndex]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// POST upload report
router.post('/:id/reports', upload.single('report'), (req, res) => {
  try {
    const patients = readData();
    const patientIndex = patients.findIndex(p => p.patientId === req.params.id);
    
    if (patientIndex === -1) return res.status(404).json({ message: 'Patient not found' });

    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    patients[patientIndex].reports.push({
      fileName: req.file.originalname,
      filePath: req.file.path.replace(/\\/g, '/'), // Windows path formatting fix for URLs
      uploadDate: new Date().toISOString()
    });

    writeData(patients);
    res.json(patients[patientIndex]);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;

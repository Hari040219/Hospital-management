import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Save } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/patients';

export default function AddPatient() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'Other',
    contact: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(API_URL, formData);
      setLoading(false);
      navigate('/');
    } catch (err) {
      console.error('Failed to add patient', err);
      alert('Error registering patient');
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="flex items-center gap-4 mb-8">
        <Link to="/" style={{ color: 'var(--text-muted)' }}>
          <ArrowLeft size={24} />
        </Link>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Register New Patient</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-6">
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <input 
              type="text" 
              name="name"
              required 
              className="input-field" 
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Age</label>
            <input 
              type="number" 
              name="age"
              required 
              min="0"
              className="input-field" 
              placeholder="e.g. 34"
              value={formData.age}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Gender</label>
            <select 
              name="gender" 
              className="input-field"
              value={formData.gender}
              onChange={handleChange}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="input-group">
            <label className="input-label">Contact Number</label>
            <input 
              type="text" 
              name="contact"
              required 
              className="input-field" 
              placeholder="e.g. +1 234 567 8900"
              value={formData.contact}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : <><Save size={18} /> Register Patient</>}
          </button>
        </div>
      </form>
    </div>
  );
}

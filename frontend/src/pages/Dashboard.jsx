import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Search, UserPlus, Eye, Calendar, User, FileText } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/patients';

export default function Dashboard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get(API_URL);
        setPatients(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching patients', err);
        setLoading(false);
      }
    };
    fetchPatients();
  }, []);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6">
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>Total Patients</p>
            <h3 style={{ fontSize: '2rem', fontWeight: '700' }}>{patients.length}</h3>
          </div>
          <div style={{ padding: '1rem', background: '#e0f2fe', borderRadius: '50%', color: '#0ea5e9' }}>
            <User size={28} />
          </div>
        </div>
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>Recent Registrations</p>
            <h3 style={{ fontSize: '2rem', fontWeight: '700' }}>
              {patients.filter(p => {
                const today = new Date();
                const diff = Math.abs(today - new Date(p.createdAt));
                return diff / (1000 * 60 * 60 * 24) < 7;
              }).length}
            </h3>
          </div>
          <div style={{ padding: '1rem', background: '#dcfce7', borderRadius: '50%', color: '#166534' }}>
            <Calendar size={28} />
          </div>
        </div>
        <div className="card flex items-center justify-between">
          <div>
            <p className="text-muted" style={{ fontSize: '0.9rem' }}>Total Reports Uploaded</p>
            <h3 style={{ fontSize: '2rem', fontWeight: '700' }}>
              {patients.reduce((acc, curr) => acc + (curr.reports?.length || 0), 0)}
            </h3>
          </div>
          <div style={{ padding: '1rem', background: '#fef3c7', borderRadius: '50%', color: '#d97706' }}>
            <FileText size={28} />
          </div>
        </div>
      </div>

      {/* Main Table Area */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Patient Directory</h3>
          <div className="flex gap-4 items-center">
            <div style={{ position: 'relative' }}>
              <Search style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '10px', color: 'var(--text-muted)' }} size={18} />
              <input 
                type="text" 
                placeholder="Search by name or ID..." 
                className="input-field" 
                style={{ paddingLeft: '2.5rem', width: '300px' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Link to="/new" className="btn btn-primary">
              <UserPlus size={18} /> Add Patient
            </Link>
          </div>
        </div>

        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading records...</div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border-color)' }}>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Patient ID</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Name</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Age/Gender</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Registered On</th>
                  <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '600' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No patients found</td>
                  </tr>
                ) : (
                  filteredPatients.map(patient => (
                    <tr key={patient._id} style={{ borderBottom: '1px solid var(--border-color)', transition: 'background 0.2s' }} className="hover-row">
                      <td style={{ padding: '1rem', fontWeight: '500', color: 'var(--primary-dark)' }}>{patient.patientId}</td>
                      <td style={{ padding: '1rem', fontWeight: '600' }}>{patient.name}</td>
                      <td style={{ padding: '1rem' }}><span className="badge badge-blue">{patient.age} yrs, {patient.gender}</span></td>
                      <td style={{ padding: '1rem' }}>{new Date(patient.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '1rem' }}>
                        <Link to={`/patient/${patient.patientId}`} style={{ color: 'var(--secondary)', background: '#eff6ff', padding: '0.5rem', borderRadius: '0.375rem', display: 'inline-flex', alignItems: 'center' }}>
                          <Eye size={18} />
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

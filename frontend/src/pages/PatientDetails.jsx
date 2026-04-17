import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Plus, UploadCloud, FileText, Activity, Clock } from 'lucide-react';

const API_URL = 'http://localhost:5000/api/patients';

export default function PatientDetails() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // History form state
  const [historyForm, setHistoryForm] = useState({ condition: '', treatment: '', notes: '' });
  const [showHistoryForm, setShowHistoryForm] = useState(false);
  
  // Report upload state
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const fetchPatient = async () => {
    try {
      const res = await axios.get(`${API_URL}/${id}`);
      setPatient(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatient();
  }, [id]);

  const handleAddHistory = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/${id}/history`, historyForm);
      setHistoryForm({ condition: '', treatment: '', notes: '' });
      setShowHistoryForm(false);
      fetchPatient(); // refresh
    } catch (err) {
      console.error(err);
      alert('Error adding history');
    }
  };

  const handleUploadReport = async (e) => {
    e.preventDefault();
    if (!file) return;

    const formData = new FormData();
    formData.append('report', file);

    setUploading(true);
    try {
      await axios.post(`${API_URL}/${id}/reports`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFile(null);
      setUploading(false);
      fetchPatient(); // refresh
    } catch (err) {
      console.error(err);
      alert('Upload failed');
      setUploading(false);
    }
  };

  if (loading) return <div style={{ padding: '2rem' }}>Loading patient profile...</div>;
  if (!patient) return <div style={{ padding: '2rem' }}>Patient not found</div>;

  return (
    <div className="flex flex-col gap-6">
      {/* Header Profile */}
      <div className="card flex justify-between items-start" style={{ borderLeft: '4px solid var(--primary)' }}>
        <div>
          <div className="flex items-center gap-4 mb-2">
            <Link to="/" style={{ color: 'var(--text-muted)' }}><ArrowLeft size={20} /></Link>
            <span className="badge badge-blue">{patient.patientId}</span>
          </div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.5rem' }}>{patient.name}</h2>
          <div className="flex gap-4 text-muted">
            <span>{patient.age} years old</span>
            <span>•</span>
            <span>{patient.gender}</span>
            <span>•</span>
            <span>{patient.contact}</span>
          </div>
        </div>
        <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
          <p className="text-muted" style={{ fontSize: '0.85rem' }}>Registered On</p>
          <p style={{ fontWeight: '500' }}>{new Date(patient.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        
        {/* Medical History Section */}
        <div className="card">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <Activity color="var(--accent)" />
              <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Medical History</h3>
            </div>
            <button onClick={() => setShowHistoryForm(!showHistoryForm)} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
              <Plus size={16} /> Record
            </button>
          </div>

          {showHistoryForm && (
            <form onSubmit={handleAddHistory} className="mb-6 pb-6" style={{ borderBottom: '1px solid var(--border-color)' }}>
              <div className="input-group">
                <label className="input-label">Condition / Diagnosis</label>
                <input type="text" required className="input-field" value={historyForm.condition} onChange={e => setHistoryForm({...historyForm, condition: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Treatment Provided</label>
                <input type="text" className="input-field" value={historyForm.treatment} onChange={e => setHistoryForm({...historyForm, treatment: e.target.value})} />
              </div>
              <div className="input-group">
                <label className="input-label">Doctor Notes</label>
                <textarea className="input-field" rows="2" value={historyForm.notes} onChange={e => setHistoryForm({...historyForm, notes: e.target.value})}></textarea>
              </div>
              <button type="submit" className="btn btn-primary">Save Record</button>
            </form>
          )}

          <div className="flex flex-col gap-4">
            {patient.history && patient.history.length > 0 ? (
              patient.history.map((record, i) => (
                <div key={i} style={{ padding: '1.5rem', background: '#f8fafc', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--accent)' }}>
                  <div className="flex items-center gap-2 mb-2 text-muted" style={{ fontSize: '0.85rem' }}>
                    <Clock size={14} /> {new Date(record.date).toLocaleDateString()}
                  </div>
                  <h4 style={{ fontWeight: '600', fontSize: '1.1rem', marginBottom: '0.5rem' }}>{record.condition}</h4>
                  {record.treatment && <p style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}><strong>Treatment:</strong> {record.treatment}</p>}
                  {record.notes && <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}><strong>Notes:</strong> {record.notes}</p>}
                </div>
              ))
            ) : (
              <p className="text-muted">No medical history records found.</p>
            )}
          </div>
        </div>

        {/* Reports & Documents Section */}
        <div className="card">
          <div className="flex items-center gap-2 mb-6">
            <FileText color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Lab Reports & Documents</h3>
          </div>

          <form onSubmit={handleUploadReport} className="mb-6 flex gap-4 items-end">
            <div className="input-group" style={{ flex: 1, marginBottom: 0 }}>
              <label className="input-label">Upload New Report (PDF/Images)</label>
              <input type="file" className="input-field" onChange={e => setFile(e.target.files[0])} />
            </div>
            <button type="submit" className="btn btn-primary" disabled={!file || uploading}>
              {uploading ? 'Uploading...' : <><UploadCloud size={18} /> Upload</>}
            </button>
          </form>

          <div className="flex flex-col gap-3">
            {patient.reports && patient.reports.length > 0 ? (
              patient.reports.map((report, i) => (
                <a key={i} href={`http://localhost:5000/${report.filePath}`} target="_blank" rel="noreferrer" 
                   style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'var(--bg-color)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'inherit', border: '1px solid var(--border-color)', transition: 'background 0.2s' }} className="hover-row">
                  <div className="flex items-center gap-3">
                    <div style={{ background: '#e0f2fe', padding: '0.5rem', borderRadius: '0.375rem', color: '#0ea5e9' }}>
                      <FileText size={20} />
                    </div>
                    <span style={{ fontWeight: '500' }}>{report.fileName}</span>
                  </div>
                  <span className="text-muted" style={{ fontSize: '0.85rem' }}>{new Date(report.uploadDate).toLocaleDateString()}</span>
                </a>
              ))
            ) : (
              <p className="text-muted">No reports uploaded yet.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

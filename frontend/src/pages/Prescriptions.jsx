import React from 'react';
import { Pill, Search, Clipboard } from 'lucide-react';

export default function Prescriptions() {
  return (
    <div className="flex flex-col gap-6">
      <div className="card flex justify-between items-center">
        <div>
           <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Prescriptions & E-Pharmacy</h2>
           <p className="text-muted mt-1">Issue and track patient medications</p>
        </div>
        <button className="btn btn-primary"><Pill size={18} /> Issue New Prescription</button>
      </div>

      <div className="card">
        <div className="flex gap-4 mb-6">
           <input type="text" placeholder="Search medicines or patients..." className="input-field" style={{ flex: 1 }} />
           <button className="btn btn-outline"><Search size={18} /></button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#f8fafc', borderBottom: '2px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Date</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Patient</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Medication</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Dosage</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
            </tr>
          </thead>
          <tbody>
             {['Amoxicillin', 'Lisinopril', 'Metformin'].map((med, i) => (
               <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                 <td style={{ padding: '1rem' }}>Today</td>
                 <td style={{ padding: '1rem', fontWeight: '500' }}>John Doe {i}</td>
                 <td style={{ padding: '1rem', color: 'var(--primary-dark)', fontWeight: '600' }}><Pill size={14} className="inline mr-1"/> {med}</td>
                 <td style={{ padding: '1rem' }}>1x Daily • 7 Days</td>
                 <td style={{ padding: '1rem' }}><span className="badge badge-green">Dispensed</span></td>
               </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

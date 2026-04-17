import React from 'react';
import { Activity, Users, FileText, CheckCircle } from 'lucide-react';

export default function DoctorDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="card border-l-4" style={{ borderLeftColor: 'var(--accent)' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Welcome back, Dr. Smith</h2>
        <p className="text-muted mt-2">You have 8 patients scheduled for today. Your first appointment is in 15 minutes.</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {[
          { title: 'Total Patients Today', val: '8', icon: Users, color: '#0ea5e9', bg: '#e0f2fe' },
          { title: 'Pending Reports', val: '12', icon: FileText, color: '#f59e0b', bg: '#fef3c7' },
          { title: 'Surgeries', val: '1', icon: Activity, color: '#dc2626', bg: '#fee2e2' },
          { title: 'Completed', val: '3', icon: CheckCircle, color: '#16a34a', bg: '#dcfce7' },
        ].map((stat, i) => (
          <div key={i} className="card flex items-center gap-4">
            <div style={{ background: stat.bg, color: stat.color, padding: '1rem', borderRadius: '50%' }}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-muted" style={{ fontSize: '0.85rem' }}>{stat.title}</p>
              <p style={{ fontSize: '1.5rem', fontWeight: '700' }}>{stat.val}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Patient Queue</h3>
          <div className="flex flex-col gap-3">
             {[1,2,3].map(i => (
                <div key={i} className="p-3 border rounded flex justify-between items-center" style={{ borderColor: 'var(--border-color)' }}>
                  <div>
                    <p style={{ fontWeight: '600' }}>Patient #{1042 + i}</p>
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>Waiting in Room {i}</p>
                  </div>
                  <button className="btn btn-outline" style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}>Call In</button>
                </div>
             ))}
          </div>
        </div>
        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Recent Notifications</h3>
          <ul className="flex flex-col gap-4 text-sm mt-4">
            <li className="flex items-start gap-2">
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', marginTop: '6px' }}></div>
              <p>Lab Results for <strong>Emily Watson</strong> are ready.</p>
            </li>
            <li className="flex items-start gap-2">
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)', marginTop: '6px' }}></div>
              <p>Staff meeting at 12:30 PM in Conference Room A.</p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

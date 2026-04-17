import React from 'react';
import { Calendar as CalendarIcon, Clock, User, ChevronRight } from 'lucide-react';

export default function Appointments() {
  const dummyAppointments = [
    { id: 1, patient: "Sarah Jenkins", type: "General Checkup", time: "09:00 AM", doctor: "Dr. Smith", status: "Upcoming" },
    { id: 2, patient: "Michael Chen", type: "Cardiology Consult", time: "10:30 AM", doctor: "Dr. Adams", status: "In Progress" },
    { id: 3, patient: "Emily Watson", type: "Vaccination", time: "11:15 AM", doctor: "Dr. Smith", status: "Upcoming" },
    { id: 4, patient: "Robert Miller", type: "Follow-up", time: "02:00 PM", doctor: "Dr. Adams", status: "Upcoming" }
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="card flex justify-between items-center bg-gradient-to-r from-primary to-secondary text-white">
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Appointment Scheduler</h2>
          <p style={{ opacity: 0.9 }}>Manage your daily appointments and patient flow</p>
        </div>
        <button className="btn" style={{ background: 'white', color: 'var(--primary)' }}>+ New Appointment</button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="card" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Today's Schedule</h3>
          <div className="flex flex-col gap-4">
            {dummyAppointments.map(apt => (
              <div key={apt.id} className="flex justify-between items-center p-4 border rounded-lg hover:shadow-md transition-shadow" style={{ borderColor: 'var(--border-color)' }}>
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-center justify-center bg-blue-50 text-primary rounded-lg p-2 min-w-[80px]">
                    <Clock size={16} />
                    <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>{apt.time}</span>
                  </div>
                  <div>
                    <h4 style={{ fontWeight: '600', fontSize: '1.1rem' }}>{apt.patient}</h4>
                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>{apt.type} • {apt.doctor}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`badge ${apt.status === 'In Progress' ? 'badge-green' : 'badge-blue'}`}>{apt.status}</span>
                  <ChevronRight color="var(--text-muted)" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Quick Calendar</h3>
          <div className="flex flex-col items-center justify-center h-64 border-dashed border-2 rounded-lg text-muted" style={{ borderColor: 'var(--border-color)' }}>
            <CalendarIcon size={48} style={{ marginBottom: '1rem', opacity: 0.5 }} />
            <p>Calendar Widget Integration</p>
            <p style={{ fontSize: '0.85rem' }}>(Coming Soon)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

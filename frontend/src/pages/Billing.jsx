import React from 'react';
import { DollarSign, Download, FileText } from 'lucide-react';

export default function Billing() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
          <p style={{ opacity: 0.9 }}>Total Revenue (Month)</p>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginTop: '0.5rem' }}>$42,500</h2>
        </div>
        <div className="card">
          <p className="text-muted">Pending Payments</p>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', color: 'var(--accent)', marginTop: '0.5rem' }}>$4,250</h2>
          <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: 'var(--text-muted)' }}>14 Invoices Unpaid</p>
        </div>
        <div className="card flex items-center justify-center">
            <button className="btn btn-primary w-full"><DollarSign size={18}/> Generate Invoice</button>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '1.5rem' }}>Recent Invoices</h3>
        
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Invoice ID</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Patient Name</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Amount</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Status</th>
              <th style={{ padding: '1rem', color: 'var(--text-muted)' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
             {[
               { id: 'INV-2041', patient: 'Sarah Jenkins', amount: '$150.00', status: 'Paid' },
               { id: 'INV-2042', patient: 'Michael Chen', amount: '$1,250.00', status: 'Pending' },
               { id: 'INV-2043', patient: 'Emily Watson', amount: '$75.00', status: 'Paid' },
             ].map((inv, i) => (
               <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                 <td style={{ padding: '1rem', fontWeight: '500' }}>{inv.id}</td>
                 <td style={{ padding: '1rem' }}>{inv.patient}</td>
                 <td style={{ padding: '1rem', fontWeight: '600' }}>{inv.amount}</td>
                 <td style={{ padding: '1rem' }}>
                    <span className={`badge ${inv.status === 'Paid' ? 'badge-green' : 'badge-blue'}`} style={{background: inv.status === 'Pending' ? '#fef3c7' : '', color: inv.status === 'Pending' ? '#d97706' : ''}}>{inv.status}</span>
                 </td>
                 <td style={{ padding: '1rem' }}>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem' }}><Download size={14}/></button>
                 </td>
               </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React from 'react';
import type { Patient } from '../types/patient';
import '../../../components/ui/Card.scss';
import './PatientList.scss';

export const PatientList: React.FC<{ items: Patient[] }> = ({ items }) => {
  return (
    <div className="patient-list">
      {items?.map((p) => (
        <div key={p.id} className="patient-item card">
          <div>
            <h3>{p.firstName} {p.lastName}</h3>
            <div className="muted">{p.email ?? '—'} • {p.phone ?? '—'}</div>
          </div>
          <div><small>DOB: {new Date(p.dob).toLocaleDateString()}</small></div>
        </div>
      ))}
    </div>
  );
};
export default PatientList;

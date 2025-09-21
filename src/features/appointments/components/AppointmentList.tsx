import React from 'react';
import type { Appointment } from '../types/appointment';
import '../../../components/ui/Card.scss';
import './AppointmentList.scss';

export const AppointmentList: React.FC<{ items: Appointment[] }> = ({ items }) => {
  return (
    <div className="appointment-list">
      {items?.map((a) => (
        <div key={a.id} className="appointment-item card">
          <div>
            <h4>{a.reason ?? 'Appointment'}</h4>
            <div className="muted">Patient: {a.patientId}</div>
          </div>
          <div><small>{new Date(a.date).toLocaleString()}</small></div>
        </div>
      ))}
    </div>
  );
};
export default AppointmentList;

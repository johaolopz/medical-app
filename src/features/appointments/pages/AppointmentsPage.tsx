import React from 'react';
import Card from '../../../components/ui/Card';
import { useAppointments } from '../hooks/useAppointments';
import AppointmentList from '../components/AppointmentList';

const AppointmentsPage: React.FC = () => {
  const { items, loading, error } = useAppointments();

  return (
    <section>
      <h2>Appointments</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error loading appointments</p>}
      {!loading && !error && (
        <Card>
          <AppointmentList items={items} />
        </Card>
      )}
    </section>
  );
};

export default AppointmentsPage;

import React from 'react';
import Card from '../../../components/ui/Card';
import { usePatients } from '../hooks/usePatients';
import PatientList from '../components/PatientList';

const PatientsPage: React.FC = () => {
  const { patients, loading, error } = usePatients();

  return (
    <section>
      <h2>Patients</h2>
      {loading && <p>Loading...</p>}
      {error && <p>Error loading patients</p>}
      {!loading && !error && (
        <Card>
          <PatientList items={patients} />
        </Card>
      )}
    </section>
  );
};
export default PatientsPage;

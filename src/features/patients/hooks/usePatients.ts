import { useEffect, useState } from 'react';
import type { Patient } from '../types/patient';
import { patientService } from '../services/patientService';

export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    patientService
      .list()
      .then((data) => { if (mounted) setPatients(data); })
      .catch((err) => { if (mounted) setError(err); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  return { patients, loading, error };
}

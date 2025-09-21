import { useEffect, useState } from 'react';
import type { Appointment } from '../types/appointment';
import { appointmentService } from '../services/appointmentService';

export function useAppointments() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    appointmentService
      .list()
      .then((data) => { if (mounted) setItems(data); })
      .catch((err) => { if (mounted) setError(err); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  return { items, loading, error };
}

import { api } from '../../../api/api';
import type { Appointment } from '../types/appointment';

export async function fetchAppointments(): Promise<Appointment[]> {
  const res = await api.get<Appointment[]>('/mocks/appointments.json');
  return res.data;
}

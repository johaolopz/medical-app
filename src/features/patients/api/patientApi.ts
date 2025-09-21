import { api } from '../../../api/api';
import type { Patient } from '../types/patient';

export async function fetchPatients(): Promise<Patient[]> {
  const res = await api.get<Patient[]>('/mocks/patients.json');
  return res.data;
}

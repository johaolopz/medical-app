import type { Patient } from '../types/patient';
import * as patientApi from '../api/patientApi';

export const patientService = {
  async list(): Promise<Patient[]> {
    return await patientApi.fetchPatients();
  },
};

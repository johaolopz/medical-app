import type { Appointment } from '../types/appointment';
import * as appointmentApi from '../api/appointmentApi';

export const appointmentService = {
  async list(): Promise<Appointment[]> {
    return await appointmentApi.fetchAppointments();
  },
};

import { render, screen } from '@testing-library/react';
import AppointmentsPage from '../pages/AppointmentsPage';
import React from 'react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import mockAppointments from '../../../../public/mocks/appointments.json';

const server = setupServer(
  rest.get('/mocks/appointments.json', (req, res, ctx) => res(ctx.json(mockAppointments)))
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('renders appointments list', async () => {
  render(<AppointmentsPage />);
  expect(await screen.findByText(/Routine check/)).toBeInTheDocument();
  expect(screen.getByText(/Follow-up/)).toBeInTheDocument();
});

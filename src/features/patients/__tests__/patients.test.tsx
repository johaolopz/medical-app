import { render, screen } from '@testing-library/react';
import PatientsPage from '../pages/PatientsPage';
import React from 'react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import patientsMock from '../../../../public/mocks/patients.json';

const server = setupServer(
  rest.get('/mocks/patients.json', (req, res, ctx) => res(ctx.json(patientsMock)))
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('renders patients list', async () => {
  render(<PatientsPage />);
  expect(await screen.findByText(/María González/)).toBeInTheDocument();
  expect(screen.getByText(/Carlos Ruiz/)).toBeInTheDocument();
});

import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from '../components/Header';

test('renders header with navigation links', () => {
  render(
    <Router>
      <Header />
    </Router>
  );

  expect(screen.getByText('Home')).toBeInTheDocument();
  expect(screen.getByText('Book Now')).toBeInTheDocument();
  expect(screen.getByText('Check Appointment')).toBeInTheDocument();
});

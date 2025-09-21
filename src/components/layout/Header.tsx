import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { theme, toggle } = useTheme();
  return (
    <header style={{ display: 'flex', alignItems: 'center', padding: 12, gap: 12 }}>
      <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
        <h2>Medical App</h2>
      </Link>
      <nav style={{ marginLeft: 16 }}>
        <Link to="/patients" style={{ marginRight: 12 }}>Patients</Link>
        <Link to="/appointments">Appointments</Link>
      </nav>
      <div style={{ marginLeft: 'auto' }}>
        <Button variant="primary" onClick={() => toggle()}>
          Theme: {theme}
        </Button>
      </div>
    </header>
  );
};

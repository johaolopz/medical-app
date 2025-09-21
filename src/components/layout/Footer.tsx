import React from 'react';

export const Footer: React.FC = () => (
  <footer style={{ padding: 16, borderTop: '1px solid rgba(0,0,0,0.06)' }}>
    <small>© {new Date().getFullYear()} Medical App</small>
  </footer>
);

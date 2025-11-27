import React from 'react';

const Navbar = () => (
  <nav style={{ padding: '1rem', background: '#f5f5f5', borderBottom: '1px solid #ddd' }}>
    <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Patreon Clone</span>
    <span style={{ float: 'right' }}>
      <a href="/" style={{ marginRight: '1rem' }}>Home</a>
      <a href="/creators">Creators</a>
    </span>
  </nav>
);

export default Navbar;

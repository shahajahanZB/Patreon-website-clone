import React from 'react';

const CreatorCard = ({ creator }) => (
  <div style={{ border: '1px solid #eee', borderRadius: '8px', padding: '1rem', margin: '1rem 0', background: '#fff' }}>
    <h3>{creator.display_name}</h3>
    <p>{creator.tagline}</p>
    <p>{creator.description}</p>
    <span>{creator.total_patrons} patrons</span>
  </div>
);

export default CreatorCard;

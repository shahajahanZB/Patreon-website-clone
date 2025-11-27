import React from 'react';
import CreatorCard from '../components/CreatorCard';

const sampleCreators = [
  {
    display_name: 'John Doe',
    tagline: 'Digital Artist',
    description: 'Creating amazing digital art and tutorials.',
    total_patrons: 120
  },
  {
    display_name: 'Jane Smith',
    tagline: 'Music Producer',
    description: 'Exclusive beats and behind-the-scenes content.',
    total_patrons: 85
  }
];

const HomePage = () => (
  <div style={{ padding: '2rem' }}>
    <h2>Featured Creators</h2>
    {sampleCreators.map((creator, idx) => (
      <CreatorCard key={idx} creator={creator} />
    ))}
  </div>
);

export default HomePage;

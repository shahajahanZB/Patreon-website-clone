import React, { useEffect, useState } from 'react';
import { getCreators } from '../services/apiService';
import CreatorCard from '../components/CreatorCard';

const CreatorsPage = () => {
  const [creators, setCreators] = useState([]);

  useEffect(() => {
    getCreators().then(res => setCreators(res.data));
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>All Creators</h2>
      {creators.map((creator, idx) => (
        <CreatorCard key={idx} creator={creator} />
      ))}
    </div>
  );
};

export default CreatorsPage;

// src/components/CareerCard.jsx
import React from 'react';

const CareerCard = ({ career }) => {
  return (
    <div className="bg-white shadow rounded p-4">
      <h2 className="text-xl font-bold mb-2">{career.field}</h2>
      <img src={career.imageUrl} alt={career.field} className="w-full h-40 object-cover rounded mb-2" />
      <p>{career.description}</p>
      <div className="mt-2">
        <strong>Skills:</strong> {career.recommendedSkills?.join(', ')}
      </div>
    </div>
  );
};

export default CareerCard;

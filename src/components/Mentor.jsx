import React from 'react';
import PropTypes from 'prop-types';

const Mentor = ({ mentor }) => {
  const { name, specialization, experience, bio, availability, rating, image } = mentor;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover"
      />
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{name}</h2>
        <p className="text-sm text-gray-500 italic mb-2">{specialization}</p>
        <p className="text-gray-600 text-sm mb-4">
          <strong>Experience:</strong> {experience}
        </p>
        <p className="text-gray-700 text-sm mb-4">{bio}</p>
        <p className="text-gray-600 text-sm mb-2">
          <strong>Availability:</strong> {availability}
        </p>
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 text-lg font-bold mr-2">{rating}</span>
          <span className="text-sm text-gray-500">/ 5 Rating</span>
        </div>
        <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200">
          Book Now
        </button>
      </div>
    </div>
  );
};

Mentor.propTypes = {
  mentor: PropTypes.shape({
    name: PropTypes.string.isRequired,
    specialization: PropTypes.string.isRequired,
    experience: PropTypes.string.isRequired,
    bio: PropTypes.string.isRequired,
    availability: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
  }).isRequired,
};

export default Mentor;

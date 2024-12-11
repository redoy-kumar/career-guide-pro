import { useEffect } from 'react';
import PropTypes from 'prop-types';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Mentor = ({ mentor }) => {
  const { name, specialization, experience, bio, availability, rating, image } = mentor;

  useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: 'ease-in-out', 
      once: true,
    });
  }, []);

  return (
    <div 
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
      data-aos="fade-up"
      data-aos-duration="1200" 
      data-aos-delay="200"
    >
      <img
        src={image}
        alt={name}
        className="w-full h-56 object-cover"
        data-aos="zoom-in" 
        data-aos-duration="1000"
        data-aos-delay="300"
      />
      <div className="p-6">
        <h2
          className="text-2xl font-bold text-gray-800 mb-2"
          data-aos="fade-in"
          data-aos-duration="1200"
          data-aos-delay="400" 
        >
          {name}
        </h2>
        <p
          className="text-sm text-gray-500 italic mb-2"
          data-aos="fade-in" 
          data-aos-duration="1200"
          data-aos-delay="500"
        >
          {specialization}
        </p>
        <p
          className="text-gray-600 text-sm mb-4"
          data-aos="slide-left"
          data-aos-duration="1000"
          data-aos-delay="600"
        >
          <strong>Experience:</strong> {experience}
        </p>
        <p
          className="text-gray-700 text-sm mb-4"
          data-aos="fade-up"
          data-aos-duration="1200"
          data-aos-delay="700"
        >
          {bio}
        </p>
        <p
          className="text-gray-600 text-sm mb-2"
          data-aos="slide-left" // Slide-left effect for availability
          data-aos-duration="1000"
          data-aos-delay="800"
        >
          <strong>Availability:</strong> {availability}
        </p>
        <div className="flex items-center mb-4">
          <span
            className="text-yellow-500 text-lg font-bold mr-2"
            data-aos="flip-left" 
            data-aos-duration="1200"
            data-aos-delay="900"
          >
            {rating}
          </span>
          <span
            className="text-sm text-gray-500"
            data-aos="fade-up" 
            data-aos-duration="1200"
            data-aos-delay="1000"
          >
            / 5 Rating
          </span>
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

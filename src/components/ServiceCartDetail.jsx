import { useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";

const ServiceCartDetail = () => {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const { serviceId } = useParams();

  const data = useLoaderData();
  const service = data.find((service) => service.id === serviceId);

  const handleCommentSubmit = () => {
    if (comment.trim()) {
      setComments([...comments, comment]);
      setComment(""); // Clear the input field after submission
    }
  };

  // Helper function to render stars based on rating
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

    return (
      <div className="flex items-center space-x-1">
        {[...Array(fullStars)].map((_, index) => (
          <span key={`full-${index}`} className="text-yellow-500">★</span>
        ))}
        {halfStar && <span className="text-yellow-500">☆</span>}
        {[...Array(emptyStars)].map((_, index) => (
          <span key={`empty-${index}`} className="text-gray-300">★</span>
        ))}
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow-lg my-6">
      {/* Service Image */}
      <img src={service.image} alt={service.name} className="w-full h-64 object-cover rounded-lg mb-4" />
      
      {/* Service Name */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-4 text-center">{service.name}</h1>
      
      <div className="space-y-4">
        <p className="text-gray-700"><strong>Price: </strong><span className="font-semibold text-green-500">{service.price}</span></p>
        <p className="text-gray-700"><strong>Duration: </strong>{service.duration}</p>
        <p className="text-gray-700"><strong>Counselor: </strong>{service.counselor}</p>
        
        {/* Rating with Stars and Number */}
        <p className="text-gray-700"><strong>Rating: </strong>
          <div className="flex items-center space-x-2">
            {renderStars(service.rating)}
            <span className="text-gray-700">{service.rating}</span>
          </div>
        </p>
        
        <p className="text-gray-700"><strong>Category: </strong>{service.category}</p>
        
        <h3 className="text-xl font-medium text-gray-800 mt-6">More Details</h3>
        <p className="text-gray-700">{service.more_description}</p>
      </div>

      {/* Comment Section */}
      <div className="mt-6">
        <textarea
          placeholder="Leave your comment or feedback..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          onClick={handleCommentSubmit}
          className="mt-2 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition duration-300"
        >
          Submit Feedback
        </button>
      </div>

      {/* Display Comments */}
      <div className="mt-6">
        <h3 className="text-xl font-medium text-gray-800">Submitted Comments:</h3>
        <ul className="space-y-2">
          {comments.map((c, index) => (
            <li key={index} className="text-gray-700">{c}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServiceCartDetail;

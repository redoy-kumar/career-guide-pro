import { Link } from "react-router-dom";
import PropTypes from "prop-types"; // Import PropTypes

const BlogCart = ({ blog }) => {
  const { id, image, title, category, excerpt, date, author } = blog;

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img
        src={image}
        alt={title}
        className="w-full h-48 sm:h-60 md:h-72 lg:h-80 object-cover"
      />
      <div className="p-4 sm:p-5 md:p-6 lg:p-8">
        <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2">{title}</h2>
        <p className="text-gray-500 text-sm sm:text-base mb-2">
          By <span className="font-medium text-gray-700">{author}</span> | {date}
        </p>
        <p className="text-blue-600 font-medium text-sm sm:text-base mb-2">{category}</p>
        <p className="text-gray-700 line-clamp-3 mb-4">{excerpt}</p>
        <Link to={`/blog/${id}`}>
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            Read More
          </button>
        </Link>
      </div>
    </div>
  );
};

BlogCart.propTypes = {
  blog: PropTypes.shape({
    id: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    excerpt: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
  }).isRequired,
};

export default BlogCart;

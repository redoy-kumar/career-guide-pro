import PropTypes from "prop-types";

const ServiceCart = ({ service }) => {
    const { image, name, category, counselor, price, description } = service;
    return (
        <div className="bg-white shadow-md rounded-lg overflow-hidden transition-transform transform hover:scale-105">
            <img
                src={image}
                alt={name}
                className="h-48 w-full object-cover"
            />
            <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-800">{name}</h2>
                <p className="text-gray-600 text-sm mb-2">Category: {category}</p>
                <p className="text-gray-600 text-sm mb-2">
                    Counselor: <span className="font-medium">{counselor}</span>
                </p>
                <p className="text-gray-800 text-lg font-bold">{price}</p>
                <p className="text-gray-800 text-sm">{description}</p>
                <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                    Learn More
                </button>
            </div>
        </div>
    );
};

// Add PropType validation
ServiceCart.propTypes = {
    service: PropTypes.shape({
        image: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        counselor: PropTypes.string.isRequired,
        price: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
    }).isRequired,
};

export default ServiceCart;

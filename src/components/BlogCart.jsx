const BlogCart = ({ blog }) => {
    const { image, title, category, content, excerpt, date, author } = blog;
  
    return (
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="text-gray-500 text-sm mb-2">
            By <span className="font-medium text-gray-700">{author}</span> | {date}
          </p>
          <p className="text-blue-600 font-medium text-sm mb-2">{category}</p>
          <p className="text-gray-700 line-clamp-3 mb-4">{excerpt}</p>
          <button
            className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
            onClick={() => alert(content)}
          >
            Read More
          </button>
        </div>
      </div>
    );
  };
  
  export default BlogCart;
  
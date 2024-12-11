import { useLoaderData, useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

const BlogDetails = () => {
  const navigate = useNavigate();
  const { blogId } = useParams();

  const data = useLoaderData();
  const blog = data.find((blog) => blog.id === parseInt(blogId));

  const { image, title, author, date, category, content } = blog;

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8 my-6 sm:my-10">
      <img
        src={image}
        alt={title}
        className="w-full h-48 sm:h-64 md:h-72 lg:h-80 object-cover rounded-md mb-6"
      />
      <div className="mb-4">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">{title}</h1>
        <div className="flex items-center text-gray-500 text-sm sm:text-base mt-2">
          <span className="mr-2">By <strong>{author}</strong></span> | 
          <span className="mx-2">{date}</span> |  
          <span className="text-blue-500 font-medium">{category}</span>
        </div>
      </div>
      <p className="text-gray-700 leading-relaxed text-sm sm:text-base md:text-lg">{content}</p>
      <button
        onClick={() => navigate('/blogs')}
        className="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Back to Blog
      </button>
    </div>
  );
};

export default BlogDetails;

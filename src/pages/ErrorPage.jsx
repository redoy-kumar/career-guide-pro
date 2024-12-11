const ErrorPage = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="text-center">
                <img
                    src="https://i.ibb.co/0JQqHsT/6325257.jpg"
                    alt="404 Image"
                    className="mx-auto mt-4 rounded-lg shadow-xl w-[200px] h-[200px]"
                />
                <p className="text-2xl text-gray-800 mt-4">Oops! The page you're looking for doesn't exist.</p>
                <p className="text-lg text-gray-600 mt-2">It seems like the page has either been moved or deleted.</p>
                <div className="mt-8">
                    <a
                        href="/"
                        className="inline-block px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg transform transition duration-300 hover:scale-105"
                    >
                        Go Back to Home
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ErrorPage;

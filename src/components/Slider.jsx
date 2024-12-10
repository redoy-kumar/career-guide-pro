import { Link } from "react-router-dom";

const Slider = () => {
    return (
        <div className="carousel w-full h-[500px] sm:h-[400px] md:h-[450px] lg:h-[500px]">
            <div id="slide1" className="carousel-item relative w-full">
                {/* Link applied on the container of image */}
                <Link to="/about" className="absolute inset-0 block w-full h-full">
                    <img
                        src="https://i.ibb.co/yQ6H6z3/picture0.jpg"
                        className="w-full h-full object-cover"
                        alt="Career Guide Pro 1"
                    />
                </Link>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h2 className="text-white text-3xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">Welcome to Career Guide Pro</h2>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide4" className="btn btn-circle">❮</a>
                    <a href="#slide2" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide2" className="carousel-item relative w-full">
                <Link to="/link2" className="absolute inset-0 block w-full h-full">
                    <img
                        src="https://i.ibb.co/wcj96T6/picture2.jpg"
                        className="w-full h-full object-cover"
                        alt="Career Guide Pro 2"
                    />
                </Link>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h2 className="text-white text-3xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">Explore Your Career Options</h2>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide1" className="btn btn-circle">❮</a>
                    <a href="#slide3" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide3" className="carousel-item relative w-full">
                <Link to="/link3" className="absolute inset-0 block w-full h-full">
                    <img
                        src="https://i.ibb.co/H2Zq675/picture1.jpg"
                        className="w-full h-full object-cover"
                        alt="Career Guide Pro 3"
                    />
                </Link>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h2 className="text-white text-3xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">Find Guidance for Success</h2>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide2" className="btn btn-circle">❮</a>
                    <a href="#slide4" className="btn btn-circle">❯</a>
                </div>
            </div>

            <div id="slide4" className="carousel-item relative w-full">
                <Link to="/link4" className="absolute inset-0 block w-full h-full">
                    <img
                        src="https://i.ibb.co/vD148BG/picture3.jpg"
                        className="w-full h-full object-cover"
                        alt="Career Guide Pro 4"
                    />
                </Link>
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <h2 className="text-white text-3xl sm:text-2xl md:text-3xl lg:text-4xl font-bold">Your Career, Your Way</h2>
                </div>
                <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                    <a href="#slide3" className="btn btn-circle">❮</a>
                    <a href="#slide1" className="btn btn-circle">❯</a>
                </div>
            </div>
        </div>
    );
};

export default Slider;

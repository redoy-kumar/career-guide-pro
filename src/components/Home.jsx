import { useEffect, useState } from "react";
import axios from "axios";
import ServiceCart from "./ServiceCart";
import Slider from "../components/Slider";
import MentorList from "./MentorList";
import AOS from 'aos';
import 'aos/dist/aos.css'; // Import AOS CSS
import { Helmet } from "react-helmet";

const Home = () => {
    const [service, setService] = useState([]);
    const galleryImages = [
        "https://i0.wp.com/www.mindgroom.com/wp-content/uploads/2023/02/Online-Career-Guidance-and-Career-Counselling-in-Delhi-e1675786790399.webp?w=1024&ssl=1", 
        "https://iub.ac.bd/_next/image?url=https%3A%2F%2Fiub.ac.bd%2Fmedia-backend%2Fmedia%2FCareer_Networking_Day_2023_16_9-a6ea76bf-8a8e-493a-9d87-33dafd038be4.jpg&w=1920&q=75",
        "https://i0.wp.com/www.mindgroom.com/wp-content/uploads/2023/02/Importance_of_career_counselling.webp?ssl=1",
        "https://i0.wp.com/www.mindgroom.com/wp-content/uploads/2023/02/career_counselling_session_by_dr_varun_vohra.webp?w=1128&ssl=1",
    ];

    useEffect(() => {
        // Initialize AOS
        AOS.init();
        
        axios.get("/public/services.json")
            .then(response => {
                console.log("Fetched Data:", response.data);
                setService(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="">
            <Helmet>
                <title>Home</title>
            </Helmet>

            {/* Slider Section */}
            <section className="w-11/12 mx-auto my-4" data-aos="fade-up" data-aos-duration="1000">
                <Slider />
            </section>

            {/* Service Section */}
            <section className="w-11/12 mx-auto my-4" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="text-center text-4xl font-bold my-6">Our Services</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {
                        service.map(service => (
                            <ServiceCart key={service.id} service={service} data-aos="flip-left" data-aos-duration="1000" />
                        ))
                    }
                </div>
            </section>

            {/* Gallery Section */}
            <section className="w-11/12 mx-auto my-4" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="text-center text-4xl font-bold my-6">Our Gallery</h1>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 p-6">
                    {galleryImages.map((image, index) => (
                        <div key={index} className="relative" data-aos="zoom-in" data-aos-duration="1000">
                            <img
                                src={image}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-64 object-cover rounded-lg shadow-md"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Video Section */}
            <section className="w-11/12 mx-auto my-4" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="text-center text-4xl font-bold my-6">Our Video</h1>
                <div className="flex justify-center">
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/laM9Jxmzs9E?si=lipc4_EETk-16Vuo" title="YouTube video player" allowFullScreen ></iframe>
                </div>
            </section>

            {/* Mentor Section */}
            <section className="w-11/12 mx-auto my-4" data-aos="fade-up" data-aos-duration="1000">
                <MentorList />
            </section>
        </div>
    );
};

export default Home;

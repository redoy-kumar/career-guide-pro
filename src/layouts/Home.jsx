import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import axios from "axios";
import ServiceCart from "../components/ServiceCart";

const Home = () => {
    const [service, setService] = useState([]);

    useEffect(() => {
        axios.get("/public/services.json")
            .then(response => {
                console.log("Fetched Data:", response.data);
                setService(response.data)
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="">
            <Navbar></Navbar>
            {/* Slider Section*/}
            <section className="w-11/12 mx-auto">
                <div className="carousel w-full">
                    <div id="slide1" className="carousel-item relative w-full h-[600px]">
                        <img
                            src="https://i.ibb.co.com/yQ6H6z3/picture0.jpg"
                            className="w-full h-full" />
                        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                            <a href="#slide4" className="btn btn-circle">❮</a>
                            <a href="#slide2" className="btn btn-circle">❯</a>
                        </div>
                    </div>
                    <div id="slide2" className="carousel-item relative w-full h-[600px]">
                        <img
                            src="https://i.ibb.co.com/vB9kp10/picture1.jpg"
                            className="w-full h-full" />
                        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                            <a href="#slide1" className="btn btn-circle">❮</a>
                            <a href="#slide3" className="btn btn-circle">❯</a>
                        </div>
                    </div>
                    <div id="slide3" className="carousel-item relative w-full h-[600px]">
                        <img
                            src="https://i.ibb.co.com/6XL3s2s/picture2.jpg"
                            className="w-full h-full" />
                        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                            <a href="#slide2" className="btn btn-circle">❮</a>
                            <a href="#slide4" className="btn btn-circle">❯</a>
                        </div>
                    </div>
                    <div id="slide4" className="carousel-item relative w-full h-[600px]">
                        <img
                            src="https://i.ibb.co.com/vD148BG/picture3.jpg"
                            className="w-full h-full" />
                        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                            <a href="#slide3" className="btn btn-circle">❮</a>
                            <a href="#slide1" className="btn btn-circle">❯</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Service Section */}
            <section className="w-11/12 mx-auto my-4">
                <h1 className="text-center text-4xl font-bold my-6">Our Services</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {
                        service.map(service => <ServiceCart key={service.id} service={service}></ServiceCart>)
                    }
                </div>
            </section>

            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Home;
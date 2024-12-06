import { useEffect, useState } from "react";
import axios from "axios";
import ServiceCart from "./ServiceCart";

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
            {/* Service Section */}
            <section className="w-11/12 mx-auto my-4">
                <h1 className="text-center text-4xl font-bold my-6">Our Services</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {
                        service.map(service => <ServiceCart key={service.id} service={service}></ServiceCart>)
                    }
                </div>
            </section>
        </div>
    );
};

export default Home;
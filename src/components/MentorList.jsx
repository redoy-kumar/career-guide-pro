import axios from "axios";
import { useEffect, useState } from "react";
import Mentor from "./Mentor";

const MentorList = () => {
    const [mentors, setMentors] = useState([]);

    useEffect(() => {
        axios.get("/public/mentor.json")
            .then(response => {
                console.log("Fetched Data:", response.data);
                setMentors(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="w-11/12 mx-auto my-16">
            <h1 className="text-center text-4xl font-bold my-6">Meet Our Mentors</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
                {
                    mentors.map(mentor => <Mentor key={mentor.id} mentor={mentor} />)
                }
            </div>
        </div>
    );
};

export default MentorList;

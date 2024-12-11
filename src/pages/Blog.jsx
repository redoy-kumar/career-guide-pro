import axios from 'axios';
import { useEffect, useState } from 'react';
import BlogCart from '../components/BlogCart';

const Blog = () => {
    const [blog, setBlog] = useState([]);
    useEffect(() => {
        axios.get("/public/blog.json")
            .then(response => {
                console.log("Fetched Data:", response.data);
                setBlog(response.data);
            })
            .catch(error => {
                console.error("Error fetching data:", error);
            });
    }, []);

    return (
        <div className="w-11/12 mx-auto my-4">
            <h1 className="text-center text-4xl font-bold my-6">Latest Blogs</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {
                    blog.map(blog => <BlogCart key={blog.id} blog={blog} />)
                }
            </div>
        </div>
    );
};

export default Blog;
import axios from 'axios';
import { useEffect, useState } from 'react';
import BlogCart from '../components/BlogCart';
import { Helmet } from 'react-helmet';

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
            <Helmet>
                <title>Blogs</title>
            </Helmet>
            <h1 className="text-center text-4xl font-bold my-6">Latest Blogs</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                {
                    blog.length > 0 ? (
                        blog.map(blogItem => <BlogCart key={blogItem.id} blog={blogItem} />)
                    ) : (
                        <p className="text-center text-xl">No blogs available at the moment.</p>
                    )
                }
            </div>
        </div>
    );
};

export default Blog;

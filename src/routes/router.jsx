import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "../pages/ErrorPage";
import Home from "../components/Home";
import Root from "../components/Root";
import Profile from "../pages/Profile";
import ServiceCartDetail from "../components/ServiceCartDetail";
import Register from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";
import PrivateRouter from "./PrivateRouter";
import Blog from "../pages/Blog";
import BlogDetails from "../components/BlogDetails";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";

const Router = createBrowserRouter([
    {
        path: "/",
        element: <Root></Root>,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                path: '/',
                element: <Home></Home>,
            },
            {
                path: '/home',
                element: <Home></Home>,
            },
            {
                path: '/profile',
                element: <Profile></Profile>
            },
            {
                path: 'service/:serviceId',
                element: <PrivateRouter>
                            <ServiceCartDetail></ServiceCartDetail>
                        </PrivateRouter>,
                loader: () => fetch('/services.json')
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: '/login',
                element: <LoginPage></LoginPage>
            },
            {
                path: '/blogs',
                element: <Blog></Blog>
            },
            {
                path: 'blog/:blogId',
                element: <PrivateRouter>
                            <BlogDetails></BlogDetails>
                        </PrivateRouter>,
                loader: () => fetch('/blog.json')
            },
            {
                path: '/forgot-password',
                element: <ForgotPasswordPage></ForgotPasswordPage>
            }
        ]
    }
])

export default Router;
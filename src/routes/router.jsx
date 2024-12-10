import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "../pages/ErrorPage";
import Home from "../components/Home";
import Root from "../components/Root";
import Profile from "../pages/Profile";
import ServiceCartDetail from "../components/ServiceCartDetail";
import Register from "../pages/RegisterPage";
import LoginPage from "../pages/LoginPage";

const router = createBrowserRouter([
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
                element: <ServiceCartDetail></ServiceCartDetail>,
                loader: () => fetch('/services.json')
            },
            {
                path: '/register',
                element: <Register></Register>
            },
            {
                path: '/login',
                element: <LoginPage></LoginPage>
            }
        ]
    }
])

export default router;
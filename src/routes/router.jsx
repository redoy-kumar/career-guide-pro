import { createBrowserRouter } from "react-router-dom";
import Home from "../layouts/Home";
import Profile from "../pages/Profile";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home></Home>,
        children:[
            {
                path: "/profile",
                element:<Profile></Profile>
            }
        ]
    },
    {
        path:"*",
        element: <h1>Error</h1>
    }
])

export default router;
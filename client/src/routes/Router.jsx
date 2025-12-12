import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import PrivateRoute from "../layouts/PrivateRoute";
import AddNote from "../pages/AddNote";
import AllNotes from "../pages/AllNotes";
import MyNotes from "../pages/MyNotes";
import PublicRoute from "../layouts/PublicRoute";

const router = createBrowserRouter([
    {
        path: "/",
        element:<RootLayout/>,
        errorElement: <ErrorPage/>,
        children:[
            {
                index:true,
                Component:Home
            },
            {
                path:'/signup',
                 element:(
                    <PublicRoute>
                        <Signup />
                    </PublicRoute>
                )
            },
            {
                path:'/login',
                element:(
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                )
            },
            {
                 path:'/all-notes',
                element:(
                    <PrivateRoute>
                        <AllNotes/>
                    </PrivateRoute>
                )
            },
            {
                path:'/add-note',
                element:(
                    <PrivateRoute>
                        <AddNote/>
                    </PrivateRoute>
                )
            },
            {
                 path:'/my-notes',
                element:(
                    <PrivateRoute>
                        <MyNotes />
                    </PrivateRoute>
                )
            },
           

            
        ]
    }
]);
export default router;
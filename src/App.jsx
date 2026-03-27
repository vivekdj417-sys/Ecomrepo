import { createBrowserRouter } from "react-router-dom";
import { Outlet } from "react-router-dom";
import Header from "./comp/Header"
import Footer from "./comp/Footer"
import Home from "./comp/Home"
import About from "./comp/About";
import Login from "./comp/Login"
import Product from "./comp/Product";
import Contact from "./comp/Contact"
import Buy from "./comp/Buy";

const MainLayout=()=>{
    return(
        <>
        <Header/>
        <Outlet/>
        <Footer/>
        </>
    )
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/contact", element: <Contact /> },
            { path: "/about", element: <About /> },
            { path: "/product", element: <Product /> },
            { path: "/buy", element: <Buy /> },
        ]
    },
    {
        path: "/login",
        element: <Login />
    }
]);
export default router;
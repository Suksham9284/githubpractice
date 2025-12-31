
import { useContext } from "react";
import Signin from "../../Pages/Signin/Signin.jsx";
import Home from "../../Pages/Home/Home.jsx";
import loginContext from "./loginContext.js";
import { Route, Routes } from "react-router-dom";
import Products from "../../Pages/Products/Products.jsx";
import Profile from "../../Pages/profile/Profile.jsx";
import ContactUs from "../../Pages/ContactUs/ContactUs.jsx";
import Signup from "../../Pages/Signup/Signup.jsx";
import ProductDetails from "../../Pages/ProductDetails/ProductDetails.jsx";
import Cart from "../../Pages/Cart/Cart.jsx";
function Container() {
    const { isLoggedIn } = useContext(loginContext);
    return (
        <div>
            <Routes>
                <Route path={"/"} element={isLoggedIn ? <Home /> : <Signin />} />
                <Route path={"/products"} element={<Products />} />
                <Route path={"/profile"} element={<Profile />} />
                <Route path={"/contact"} element={<ContactUs />} />
                <Route path={"/sign-in"} element={<Signin />} />
                <Route path={"/Signup"} element={<Signup />} />
                <Route path={"/cart"} element={<Cart />} />
                <Route path={"/product-details/:id"} element={<ProductDetails />} />
            </Routes>

        </div >
    );

}
export default Container;
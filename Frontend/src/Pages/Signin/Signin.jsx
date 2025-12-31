import "./Signin.css";

import { useContext, useState } from "react";
import loginContext from "../../components/Context-api/loginContext";
import { Link } from "react-router-dom";
import { loginUser } from "./Signin.js";
function Signin(props) {
    const { login } = useContext(loginContext);
    const [Credentials, setCredentials] = useState({ email: "", password: "" });
    function handleUserEmail(event) {
        setCredentials({ ...Credentials, email: event.target.value });
        // console.log("function called");
        // console.log(event.target);//inputDomElementaccess
    }
    function handleUserPassword(event) {
        setCredentials({ ...Credentials, password: event.target.value });

    }
    return (
        <div className="login-container">
            <div className="login-box">
                <h2 className="h4 text-primary" style={{ marginBottom: "10px" }}>
                    Sign In Page
                </h2>
                <form className="login-form">
                    <input type="text" placeholder="email" onChange={handleUserEmail} />
                    <input type="password" placeholder="Password" onChange={handleUserPassword} />
                    <button
                        type="button"
                        onClick={() => {
                            loginUser(Credentials, login)
                            //console.log(Credentials);
                        }}>
                        Sign In
                    </button>


                </form>
                <div className="divider">OR</div>
                <button className="facebook-login">Log in with Facebook</button>
                <Link href="#" className="forgot-password">
                    Forgot password?
                </Link>
            </div>
            <div className="signup-box">
                Don't have an account? <Link to="/Signup">Sign up</Link>
            </div>
        </div>
    );
}

export default Signin;
import React from 'react';
import { useRef } from 'react';
import './Signup.css';
import useSignUp from './Signup.js';
import { data, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
const URL = "http://localhost:5001/auth/sign-up";
function SignUp() {
    const navigate = useNavigate()
    const { formData, handleChange, handleSubmit } = useSignUp();
    const nameRef = useRef(null);
    const cityRef = useRef(null);
    const genderRef = useRef(null);
    const emailRef = useRef(null);
    const phnoRef = useRef(null);
    const passwordRef = useRef(null);
    const registerUser = () => {
        var data = {
            fullName: nameRef.current.value,
            city: cityRef.current.value,
            gender: genderRef.current.value,
            email: emailRef.current.value,
            phone: phnoRef.current.value,
            password: passwordRef.current.value
        };

        axios.post(URL, data)
            .then(function (res) {
                console.log(res.data);
                if (res.data.ok) {
                    toast("Account created", {
                        autoClose: 1000,
                        className: "success-notification",
                    });
                    setTimeout(() => {
                        navigate("/")
                    }, 2000)
                    nameRef.current.value = "",
                        cityRef.current.value = "",
                        genderRef.current.value = "",
                        emailRef.current.value = "",
                        phnoRef.current.value = "",
                        passwordRef.current.value = ""
                }
                else {
                    throw Error(res.data.error);
                }
            })
            .catch(function (error) {
                toast.error(error.message);
                console.log(error.message);
            });
    };

    return (
        <div className="signup-container">
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>

                <label>Full Name:</label>
                <input ref={nameRef}
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <label>City:</label>
                <select ref={cityRef}
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                >
                    <option value="">-- Select City --</option>
                    <option>New York</option>
                    <option>San Francisco</option>
                    <option>Chicago</option>
                    <option>Los Angeles</option>
                    <option>Other</option>
                </select>

                <label>Gender:</label>
                <select
                    ref={genderRef}
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">-- Select Gender --</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <label>Email:</label>
                <input
                    ref={emailRef}
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Phone Number:</label>
                <input
                    ref={phnoRef}
                    type="tel"
                    name="phone"
                    placeholder="1234567890"
                    required
                />

                <label>Password:</label>
                <input
                    ref={passwordRef}
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                />

                <button type="button" onClick={registerUser}>Register</button>
            </form>
            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <Link to="/" >Have a Account? Signin</Link>
            </div>
        </div>
    );
}

export default SignUp;

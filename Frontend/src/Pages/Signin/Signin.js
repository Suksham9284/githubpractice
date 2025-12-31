// import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
const URL = "http://localhost:5001/auth/sign-in";
export function loginUser(credentials, login) {
    axios.post(URL, credentials)
        .then((res) => {
            if (res.data.ok) {
                toast.success(res.data.result);
                login();
            }
            else {
                throw error(res.data.error);
            }
        })

        .catch((error) => {
            toast.error(error.message);
        });

}

function useSignin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name === 'email') setEmail(value);
        else if (name === 'password') setPassword(value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Put your login logic here (API call etc)
        console.log('Logging in with:', { email, password });
    };

    return { email, password, handleChange, handleSubmit };
}

export default useSignin;

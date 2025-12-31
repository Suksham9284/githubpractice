import { useState } from 'react';

export default function useSignUp() {
    const [formData, setFormData] = useState({
        fullName: '',
        city: '',
        gender: '',
        email: '',
        phone: '',
        password: '',
    });

    const handleChange = e => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        console.log('SignUp data:', formData);
        alert('Registration successful! Check console.');
        // TODO: add API call or validation here
    };

    return { formData, handleChange, handleSubmit };
}

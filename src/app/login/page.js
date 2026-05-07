'use client';

import { useState } from 'react';
import axios from 'axios';
import { TextField, Button, Container } from '@mui/material';
import { useRouter } from 'next/navigation';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = async () => {
        try {
            const res = await axios.post(
                'https://dummyjson.com/auth/login',
                {
                    username: username,
                    password: password,
                    expiresInMins: 30,
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                }
            );

            console.log(res.data);

            localStorage.setItem('token', res.data.token);

            alert('Login Successful');

            router.push('/users');
        } catch (err) {
            console.log(err);

            alert('Login Failed');
        }
    };

    return (
        <Container>
            <h2>Login Page</h2>

            <TextField
                label="Username"
                fullWidth
                margin="normal"
                onChange={(e) => setUsername(e.target.value)}
            />

            <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                onChange={(e) => setPassword(e.target.value)}
            />

            <Button variant="contained" onClick={handleLogin}>
                Login
            </Button>
        </Container>
    );
}
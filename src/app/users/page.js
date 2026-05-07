'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import {
    Container,
    Card,
    CardContent,
    Typography,
    Grid,
} from '@mui/material';

export default function UsersPage() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await axios.get(
                'https://dummyjson.com/users?limit=10&skip=0'
            );

            setUsers(res.data.users);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Container>
            <h1>Users List</h1>

            <Grid container spacing={2}>
                {users.map((user) => (
                    <Grid item xs={12} md={6} lg={4} key={user.id}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">
                                    {user.firstName} {user.lastName}
                                </Typography>

                                <Typography>Email: {user.email}</Typography>

                                <Typography>Phone: {user.phone}</Typography>

                                <Typography>Gender: {user.gender}</Typography>

                                <Typography>
                                    Company: {user.company?.name}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </Container>
    );
}
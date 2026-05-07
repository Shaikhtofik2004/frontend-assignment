'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

import {
    Container,
    Grid,
    Card,
    CardContent,
    CardMedia,
    Typography,
    TextField,
    Button,
} from '@mui/material';

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState('');
    const [skip, setSkip] = useState(0);

    useEffect(() => {
        fetchProducts(skip);
    }, [skip]);

    const fetchProducts = async (skipValue) => {
        try {
            const res = await axios.get(
                `https://dummyjson.com/products?limit=10&skip=${skipValue}`
            );

            setProducts(res.data.products);
        } catch (err) {
            console.log(err);
        }
    };

    const searchProducts = async (value) => {
        setSearch(value);

        try {
            const res = await axios.get(
                `https://dummyjson.com/products/search?q=${value}`
            );

            setProducts(res.data.products);
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <Container>
            <h1>Products List</h1>

            <TextField
                label="Search Products"
                fullWidth
                margin="normal"
                value={search}
                onChange={(e) => searchProducts(e.target.value)}
            />

            <Grid container spacing={2}>
                {products.map((product) => (
                    <Grid item xs={12} md={6} lg={4} key={product.id}>
                        <Card>
                            <CardMedia
                                component="img"
                                height="200"
                                image={product.thumbnail}
                                alt={product.title}
                            />

                            <CardContent>
                                <Typography variant="h6">
                                    {product.title}
                                </Typography>

                                <Typography>
                                    Price: ${product.price}
                                </Typography>

                                <Typography>
                                    Rating: {product.rating}
                                </Typography>

                                <Typography>
                                    Category: {product.category}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <br />

            <Button
                variant="contained"
                onClick={() => setSkip(skip - 10)}
                disabled={skip === 0}
                sx={{ mr: 2 }}
            >
                Previous
            </Button>

            <Button
                variant="contained"
                onClick={() => setSkip(skip + 10)}
            >
                Next
            </Button>
        </Container>
    );
}
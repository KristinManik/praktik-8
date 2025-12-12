import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const products = [
        { id: 1, name: 'Laptop', price: 12000000, category: 'Electronics', description: 'Laptop gaming dengan spesifikasi tinggi' },
        { id: 2, name: 'Smartphone', price: 5000000, category: 'Electronics', description: 'Smartphone dengan kamera 48MP' },
        { id: 3, name: 'Headphones', price: 800000, category: 'Electronics', description: 'Headphones noise cancelling' },
        { id: 4, name: 'Book', price: 150000, category: 'Education', description: 'Buku panduan React JS' },
        { id: 5, name: 'Desk Lamp', price: 300000, category: 'Home', description: 'Lampu meja LED adjustable' },
    ];

    const product = products.find(p => p.id === parseInt(id));

    if (!product) {
        return (
            <div className="page product-detail">
                <h1>Product Not Found</h1>
                <button onClick={() => navigate('/products')} className="btn btn-primary">
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div className="page product-detail">
            <h1>&#128717;&#65039; {product.name}</h1>
            
            <div className="product-info">
                <p><strong>Price:</strong> Rp {product.price.toLocaleString('id-ID')}</p>
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>Description:</strong> {product.description}</p>
                <p><strong>Product ID:</strong> {product.id}</p>
            </div>

            <div className="product-actions">
                <button onClick={() => navigate('/products')} className="btn btn-secondary">
                    Back to Products
                </button>
                <button onClick={() => navigate('/contact')} className="btn btn-primary">
                    Contact for Order
                </button>
            </div>
        </div>
    );
};

export default ProductDetail;
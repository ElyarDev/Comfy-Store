import React from 'react'
import ProductsGrid from '../components/ProductsGrid';
import ProductsList from './ProductsList';

function ProductsContainer() {
    return (
        <>
            <ProductsList />
            <ProductsGrid />
        </>
    )
}

export default ProductsContainer
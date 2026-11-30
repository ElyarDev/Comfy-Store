import React from 'react';
import Filters from '../components/Filters';
import ProductsContainer from '../components/ProductsContainer';
import PaginationContainer from '../components/PaginationContainer';
import { customFetch } from '../utils';

const url = '/products';

export const loader = async ({ request }) => {
    const response = await customFetch(url);
    const products = response.data.data;
    const meta = response.data.meta;

    return { products, meta }
}

function Products() {
    return (
        <>
            <Filters />
            <ProductsContainer />
            <PaginationContainer />
        </>
    )
}

export default Products
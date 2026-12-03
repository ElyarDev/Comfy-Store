import React from 'react'
import { useSelector } from 'react-redux';
import { CheckoutForm, SectionTitle, CartTotals } from '../components';
import { toast } from 'react-toastify';
import { redirect } from 'react-router-dom';

// RESTRICT ACCESS
export const loader = (store) => () => {
    const user = store.getState().userState.user;

    // IF THERE IS NO USER
    if (!user) {
        toast.warn('You must be logged in to checkout');
        return redirect('/login');
    }
    return null;
}

function Checkout() {
    const cartTotal = useSelector((state) => state.cartState.cartTotal);

    // IF THE CART IS EMPTY
    if (cartTotal === 0) {
        return (
            <SectionTitle text='Your cart is empty' />
        )
    }

    return (
        <>
            <SectionTitle text='place your order' />
            <div className="mt-8 grid gap-8 md:grid-cols-2 items-start">
                <CheckoutForm />
                <CartTotals />
            </div>
        </>
    )
}

export default Checkout
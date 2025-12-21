import React from 'react';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import CheckoutForm from '../components/CheckoutForm';
import AnnouncementModal from '../components/AnnouncementModal';

export default function HomePage() {
    return (
        <>
            <AnnouncementModal />
            <Hero />
            <ProductGrid />
            <CheckoutForm />
        </>
    );
}

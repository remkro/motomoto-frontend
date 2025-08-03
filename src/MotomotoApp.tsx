import React, {useState} from "react";
import type {FilterState} from "./types/types.ts";
import {Header} from "./components/Header.tsx";
import {Hero} from "./components/Hero.tsx";
import {SearchFilters} from "./components/SearchFilters.tsx";
import {ResultsPlaceholder} from "./components/ResultsPlaceholder.tsx";
import {AuthModal} from "./components/auth/AuthModal.tsx";

const MotomotoApp: React.FC = () => {
    const [filters, setFilters] = useState<FilterState>({
        brand: '',
        model: '',
        yearFrom: '',
        yearTo: '',
        transmission: '',
        fuelType: '',
        powerFrom: '',
        powerTo: '',
        priceFrom: '',
        priceTo: '',
        mileageFrom: '',
        mileageTo: ''
    });

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleFilterChange = (key: keyof FilterState, value: string) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <>
            <div className={`app-container ${isModalOpen ? 'modal-open' : ''}`}>
                <Header onAuthModalOpen={() => setIsModalOpen(true)} />

                <main className="main-content">
                    <Hero />
                    <SearchFilters
                        filters={filters}
                        onFilterChange={handleFilterChange}
                    />
                    <ResultsPlaceholder />
                </main>
            </div>

            <AuthModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
};

export default MotomotoApp;
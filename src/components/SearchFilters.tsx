import React from "react";
import {Search} from "lucide-react";
import {CustomSelect, CustomSelectWithInput} from "./CustomSelect.tsx";
import {CustomInput} from "./CustomInput.tsx";
import type {FilterState} from "../types/types.ts";

interface SearchFiltersProps {
    filters: FilterState;
    onFilterChange: (key: keyof FilterState, value: string) => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({ filters, onFilterChange }) => {
    const brands = ['Audi', 'BMW', 'Mercedes-Benz', 'Volkswagen', 'Toyota', 'Honda', 'Ford', 'Opel', 'Skoda', 'Renault'];
    const models = ['A4', 'X3', 'C-Class', 'Golf', 'Corolla', 'Civic', 'Focus', 'Astra', 'Octavia', 'Clio'];
    const years = Array.from({ length: 36 }, (_, i) => (2025 - i).toString());
    const transmissions = ['Manualna', 'Automatyczna', 'Półautomatyczna'];
    const fuelTypes = ['Benzyna', 'Diesel', 'Elektryczny', 'Hybryda', 'LPG'];

    return (
        <div className="search-container">
            <div className="filters-grid">
                <div className="filter-group">
                    <label className="filter-label">Marka</label>
                    <CustomSelect
                        value={filters.brand}
                        onChange={(value) => onFilterChange('brand', value)}
                        options={brands}
                        placeholder="Wybierz markę"
                    />
                </div>

                <div className="filter-group">
                    <label className="filter-label">Model</label>
                    <CustomSelect
                        value={filters.model}
                        onChange={(value) => onFilterChange('model', value)}
                        options={models}
                        placeholder="Wybierz model"
                    />
                </div>

                <div className="filter-group">
                    <label className="filter-label">Skrzynia biegów</label>
                    <CustomSelect
                        value={filters.transmission}
                        onChange={(value) => onFilterChange('transmission', value)}
                        options={transmissions}
                        placeholder="Wybierz skrzynię"
                    />
                </div>

                <div className="filter-group">
                    <label className="filter-label">Paliwo</label>
                    <CustomSelect
                        value={filters.fuelType}
                        onChange={(value) => onFilterChange('fuelType', value)}
                        options={fuelTypes}
                        placeholder="Wybierz paliwo"
                    />
                </div>

                <div className="filter-group">
                    <label className="filter-label">Rok produkcji</label>
                    <div className="range-inputs">
                        <CustomSelectWithInput
                            value={filters.yearFrom}
                            onChange={(value) => onFilterChange('yearFrom', value)}
                            options={years}
                            placeholder="od"
                        />
                        <span className="range-separator">-</span>
                        <CustomSelectWithInput
                            value={filters.yearTo}
                            onChange={(value) => onFilterChange('yearTo', value)}
                            options={years}
                            placeholder="do"
                        />
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Moc (KM)</label>
                    <div className="range-inputs">
                        <CustomInput
                            value={filters.powerFrom}
                            onChange={(value) => onFilterChange('powerFrom', value)}
                            placeholder="od"
                            type="number"
                        />
                        <span className="range-separator">-</span>
                        <CustomInput
                            value={filters.powerTo}
                            onChange={(value) => onFilterChange('powerTo', value)}
                            placeholder="do"
                            type="number"
                        />
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Cena (PLN)</label>
                    <div className="range-inputs">
                        <CustomInput
                            value={filters.priceFrom}
                            onChange={(value) => onFilterChange('priceFrom', value)}
                            placeholder="od"
                            type="number"
                        />
                        <span className="range-separator">-</span>
                        <CustomInput
                            value={filters.priceTo}
                            onChange={(value) => onFilterChange('priceTo', value)}
                            placeholder="do"
                            type="number"
                        />
                    </div>
                </div>

                <div className="filter-group">
                    <label className="filter-label">Przebieg (km)</label>
                    <div className="range-inputs">
                        <CustomInput
                            value={filters.mileageFrom}
                            onChange={(value) => onFilterChange('mileageFrom', value)}
                            placeholder="od"
                            type="number"
                        />
                        <span className="range-separator">-</span>
                        <CustomInput
                            value={filters.mileageTo}
                            onChange={(value) => onFilterChange('mileageTo', value)}
                            placeholder="do"
                            type="number"
                        />
                    </div>
                </div>
            </div>

            <div className="search-button-container">
                <button className="search-button">
                    <Search/>
                    Pokaż ogłoszenia
                </button>
            </div>
        </div>
    );
};
import React from "react";
import {Search} from "lucide-react";

export const ResultsPlaceholder: React.FC = () => {
    return (
        <div className="results-placeholder">
            <div className="results-icon">
                <Search/>
            </div>
            <h3>Gotowy do wyszukiwania</h3>
            <p>Użyj filtrów powyżej, aby znaleźć samochody odpowiadające Twoim kryteriom</p>
        </div>
    );
};
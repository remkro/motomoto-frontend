import React from "react";
import {Heart} from "lucide-react";
import MotomotoLogo from "../assets/motomoto.svg";

interface HeaderProps {
    onAuthModalOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onAuthModalOpen }) => {
    return (
        <header className="header">
            <div className="header-content">
                <div className="logo-section">
                    <div className="logo-placeholder">
                        <img
                            src={MotomotoLogo}
                            alt="Motomoto"
                            className="logo"
                        />
                    </div>
                </div>

                <div className="header-actions">
                    <div className="favorites-counter">
                        <Heart className="heart-icon"/>
                        <span className="favorites-text">Ulubione</span>
                        <span className="favorites-count">0</span>
                    </div>

                    <button className="cta-button" onClick={onAuthModalOpen}>
                        Zacznij sprzedawać
                    </button>
                </div>
            </div>
        </header>
    );
};

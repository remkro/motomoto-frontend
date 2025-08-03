import React from "react";

interface TabSwitcherProps {
    activeTab: 'login' | 'register';
    onTabChange: (tab: 'login' | 'register') => void;
}

export const TabSwitcher: React.FC<TabSwitcherProps> = ({ activeTab, onTabChange }) => {
    return (
        <div className="tab-switcher">
            <button
                className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => onTabChange('login')}
            >
                Zaloguj się
            </button>
            <button
                className={`tab-button ${activeTab === 'register' ? 'active' : ''}`}
                onClick={() => onTabChange('register')}
            >
                Zarejestruj się
            </button>
        </div>
    );
};
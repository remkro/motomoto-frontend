import React, {useEffect, useState} from "react";
import {X} from "lucide-react";
import {RegisterForm} from "./RegisterForm.tsx";
import {LoginForm} from "./LoginForm.tsx";
import type {LoginFormData, RegisterFormData} from "../../types/types.ts";
import {TabSwitcher} from "./TabSwitcher.tsx";

interface AuthModalProps {
    isOpen: boolean;
    onClose: () => void;
}

// function TabSwitcher(props: {
//     onTabChange: (value: (((prevState: ("login" | "register")) => ("login" | "register")) | "login" | "register")) => void,
//     activeTab: "login" | "register"
// }) {
//     return null;
// }

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loginForm, setLoginForm] = useState<LoginFormData>({
        email: '',
        password: ''
    });

    const [registerForm, setRegisterForm] = useState<RegisterFormData>({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const handleLoginSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Login:', loginForm);
        // Handle login logic here
    };

    const handleRegisterSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Register:', registerForm);
        // Handle register logic here
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <button className="modal-close" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-content">
                    <div className="modal-title">
                        <h2>Dołącz do MOTOMOTO</h2>
                        <p>Zacznij sprzedawać swój samochód już dziś</p>
                    </div>

                    <TabSwitcher
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    {activeTab === 'login' ? (
                        <LoginForm
                            formData={loginForm}
                            onFormChange={setLoginForm}
                            onSubmit={handleLoginSubmit}
                            showPassword={showPassword}
                            onTogglePassword={() => setShowPassword(!showPassword)}
                        />
                    ) : (
                        <RegisterForm
                            formData={registerForm}
                            onFormChange={setRegisterForm}
                            onSubmit={handleRegisterSubmit}
                            showPassword={showPassword}
                            onTogglePassword={() => setShowPassword(!showPassword)}
                            showConfirmPassword={showConfirmPassword}
                            onToggleConfirmPassword={() => setShowConfirmPassword(!showConfirmPassword)}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};
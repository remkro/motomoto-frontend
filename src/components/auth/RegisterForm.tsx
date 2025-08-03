import React from "react";
import {AuthInput} from "./AuthInput.tsx";
import type {RegisterFormData} from "../../types/types.ts";
import {Mail, User, Lock} from "lucide-react";

interface RegisterFormProps {
    formData: RegisterFormData;
    onFormChange: (data: RegisterFormData) => void;
    onSubmit: (e: React.FormEvent) => void;
    showPassword: boolean;
    onTogglePassword: () => void;
    showConfirmPassword: boolean;
    onToggleConfirmPassword: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
                                                       formData,
                                                       onFormChange,
                                                       onSubmit,
                                                       showPassword,
                                                       onTogglePassword,
                                                       showConfirmPassword,
                                                       onToggleConfirmPassword
                                                   }) => {
    return (
        <form className="auth-form" onSubmit={onSubmit}>
            <AuthInput
                label="Imię i nazwisko"
                type="text"
                value={formData.name}
                onChange={(value) => onFormChange({ ...formData, name: value })}
                placeholder="Jan Kowalski"
                icon={<User size={20} />}
                required
            />

            <AuthInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => onFormChange({ ...formData, email: value })}
                placeholder="twoj@email.com"
                icon={<Mail size={20} />}
                required
            />

            <AuthInput
                label="Hasło"
                type="password"
                value={formData.password}
                onChange={(value) => onFormChange({ ...formData, password: value })}
                placeholder="Minimum 8 znaków"
                icon={<Lock size={20} />}
                required
                minLength={8}
                showPasswordToggle
                showPassword={showPassword}
                onTogglePassword={onTogglePassword}
            />

            <AuthInput
                label="Potwierdź hasło"
                type="password"
                value={formData.confirmPassword}
                onChange={(value) => onFormChange({ ...formData, confirmPassword: value })}
                placeholder="Powtórz hasło"
                icon={<Lock size={20} />}
                required
                showPasswordToggle
                showPassword={showConfirmPassword}
                onTogglePassword={onToggleConfirmPassword}
            />

            <button type="submit" className="auth-submit-button">
                Zarejestruj się
            </button>

            <div className="auth-footer">
                <p className="terms-text">
                    Rejestrując się, akceptujesz nasze{' '}
                    <button type="button" className="terms-link">
                        Warunki użytkowania
                    </button>
                </p>
            </div>
        </form>
    );
};
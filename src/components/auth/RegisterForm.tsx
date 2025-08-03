import React, { useState, useEffect } from "react";
import {AuthInput} from "./AuthInput.tsx";
import {Mail, User, Lock} from "lucide-react";
import type {RegisterFormData} from "../../types/types.ts";

interface RegisterFormProps {
    formData: RegisterFormData;
    onFormChange: (data: RegisterFormData) => void;
    onSubmit: (e: React.FormEvent) => void;
    showPassword: boolean;
    onTogglePassword: () => void;
    showConfirmPassword: boolean;
    onToggleConfirmPassword: () => void;
}

interface ValidationErrors {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}

interface ValidationState {
    name: boolean;
    email: boolean;
    password: boolean;
    confirmPassword: boolean;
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
    const [errors, setErrors] = useState<ValidationErrors>({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });

    const [touched, setTouched] = useState<ValidationState>({
        name: false,
        email: false,
        password: false,
        confirmPassword: false
    });

    const [isValid, setIsValid] = useState<ValidationState>({
        name: true,
        email: true,
        password: true,
        confirmPassword: true
    });

    // Validation functions
    const validateName = (name: string): { isValid: boolean; error: string } => {
        if (!name.trim()) {
            return { isValid: false, error: 'Imię i nazwisko jest wymagane' };
        }
        if (name.trim().length < 3) {
            return { isValid: false, error: 'Imię i nazwisko musi mieć co najmniej 3 znaki' };
        }
        return { isValid: true, error: '' };
    };

    const validateEmail = (email: string): { isValid: boolean; error: string } => {
        if (!email.trim()) {
            return { isValid: false, error: 'Email jest wymagany' };
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return { isValid: false, error: 'Wprowadź poprawny adres email' };
        }
        return { isValid: true, error: '' };
    };

    const validatePassword = (password: string): { isValid: boolean; error: string } => {
        if (!password) {
            return { isValid: false, error: 'Hasło jest wymagane' };
        }
        if (password.length < 8) {
            return { isValid: false, error: 'Hasło musi mieć co najmniej 8 znaków' };
        }
        return { isValid: true, error: '' };
    };

    const validateConfirmPassword = (password: string, confirmPassword: string): { isValid: boolean; error: string } => {
        if (!confirmPassword) {
            return { isValid: false, error: 'Potwierdzenie hasła jest wymagane' };
        }
        if (password !== confirmPassword) {
            return { isValid: false, error: 'Hasła muszą być identyczne' };
        }
        return { isValid: true, error: '' };
    };

    // Real-time validation
    useEffect(() => {
        const nameValidation = validateName(formData.name);
        const emailValidation = validateEmail(formData.email);
        const passwordValidation = validatePassword(formData.password);
        const confirmPasswordValidation = validateConfirmPassword(formData.password, formData.confirmPassword);

        setErrors({
            name: nameValidation.error,
            email: emailValidation.error,
            password: passwordValidation.error,
            confirmPassword: confirmPasswordValidation.error
        });

        setIsValid({
            name: nameValidation.isValid,
            email: emailValidation.isValid,
            password: passwordValidation.isValid,
            confirmPassword: confirmPasswordValidation.isValid
        });
    }, [formData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({
            name: true,
            email: true,
            password: true,
            confirmPassword: true
        });

        // Check if all fields are valid
        const allValid = isValid.name && isValid.email && isValid.password && isValid.confirmPassword;

        if (allValid) {
            onSubmit(e);
        }
    };

    const handleFieldChange = (field: keyof RegisterFormData, value: string) => {
        onFormChange({ ...formData, [field]: value });
        // Mark field as touched when user starts typing
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
            <AuthInput
                label="Imię i nazwisko"
                type="text"
                value={formData.name}
                onChange={(value) => handleFieldChange('name', value)}
                placeholder="Jan Kowalski"
                icon={<User size={20} />}
                required
                error={errors.name}
                isValid={isValid.name || !touched.name}
            />

            <AuthInput
                label="Email"
                type="email"
                value={formData.email}
                onChange={(value) => handleFieldChange('email', value)}
                placeholder="twoj@email.com"
                icon={<Mail size={20} />}
                required
                error={errors.email}
                isValid={isValid.email || !touched.email}
            />

            <AuthInput
                label="Hasło"
                type="password"
                value={formData.password}
                onChange={(value) => handleFieldChange('password', value)}
                placeholder="Minimum 8 znaków"
                icon={<Lock size={20} />}
                required
                minLength={8}
                showPasswordToggle
                showPassword={showPassword}
                onTogglePassword={onTogglePassword}
                error={errors.password}
                isValid={isValid.password || !touched.password}
            />

            <AuthInput
                label="Potwierdź hasło"
                type="password"
                value={formData.confirmPassword}
                onChange={(value) => handleFieldChange('confirmPassword', value)}
                placeholder="Powtórz hasło"
                icon={<Lock size={20} />}
                required
                showPasswordToggle
                showPassword={showConfirmPassword}
                onTogglePassword={onToggleConfirmPassword}
                error={errors.confirmPassword}
                isValid={isValid.confirmPassword || !touched.confirmPassword}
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
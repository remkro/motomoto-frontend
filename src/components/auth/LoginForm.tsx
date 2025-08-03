import React, { useState, useEffect } from "react";
import {AuthInput} from "./AuthInput.tsx";
import type {LoginFormData} from "../../types/types.ts";
import {Mail, Lock} from "lucide-react";

interface LoginFormProps {
    formData: LoginFormData;
    onFormChange: (data: LoginFormData) => void;
    onSubmit: (e: React.FormEvent) => void;
    showPassword: boolean;
    onTogglePassword: () => void;
}

interface ValidationErrors {
    email: string;
    password: string;
}

interface ValidationState {
    email: boolean;
    password: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
                                                        formData,
                                                        onFormChange,
                                                        onSubmit,
                                                        showPassword,
                                                        onTogglePassword
                                                    }) => {
    const [errors, setErrors] = useState<ValidationErrors>({
        email: '',
        password: ''
    });

    const [touched, setTouched] = useState<ValidationState>({
        email: false,
        password: false
    });

    const [isValid, setIsValid] = useState<ValidationState>({
        email: true,
        password: true
    });

    // Validation functions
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

    // Real-time validation
    useEffect(() => {
        const emailValidation = validateEmail(formData.email);
        const passwordValidation = validatePassword(formData.password);

        setErrors({
            email: emailValidation.error,
            password: passwordValidation.error
        });

        setIsValid({
            email: emailValidation.isValid,
            password: passwordValidation.isValid
        });
    }, [formData]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({
            email: true,
            password: true
        });

        // Check if all fields are valid
        const allValid = isValid.email && isValid.password;

        if (allValid) {
            onSubmit(e);
        }
    };

    const handleFieldChange = (field: keyof LoginFormData, value: string) => {
        onFormChange({ ...formData, [field]: value });
        // Mark field as touched when user starts typing
        setTouched(prev => ({ ...prev, [field]: true }));
    };

    return (
        <form className="auth-form" onSubmit={handleSubmit}>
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

            <button type="submit" className="auth-submit-button">
                Zaloguj się
            </button>

            <div className="auth-footer">
                <button type="button" className="forgot-password">
                    Zapomniałeś hasła?
                </button>
            </div>
        </form>
    );
};
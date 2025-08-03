import React from "react";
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

export const LoginForm: React.FC<LoginFormProps> = ({
                                                 formData,
                                                 onFormChange,
                                                 onSubmit,
                                                 showPassword,
                                                 onTogglePassword
                                             }) => {
    return (
        <form className="auth-form" onSubmit={onSubmit}>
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
                placeholder="Twoje hasło"
                icon={<Lock size={20} />}
                required
                showPasswordToggle
                showPassword={showPassword}
                onTogglePassword={onTogglePassword}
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
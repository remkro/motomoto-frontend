import React from "react";
import {Eye, EyeOff} from "lucide-react";

interface AuthInputProps {
    label: string;
    type: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    icon: React.ReactNode;
    required?: boolean;
    minLength?: number;
    showPasswordToggle?: boolean;
    showPassword?: boolean;
    onTogglePassword?: () => void;
}

export const AuthInput: React.FC<AuthInputProps> = ({
                                                 label,
                                                 type,
                                                 value,
                                                 onChange,
                                                 placeholder,
                                                 icon,
                                                 required = false,
                                                 minLength,
                                                 showPasswordToggle = false,
                                                 showPassword = false,
                                                 onTogglePassword
                                             }) => {
    return (
        <div className="input-group">
            <label className="input-label">{label}</label>
            <div className="input-with-icon">
                <div className="input-icon">{icon}</div>
                <input
                    type={showPasswordToggle ? (showPassword ? "text" : "password") : type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={placeholder}
                    className="auth-input"
                    required={required}
                    minLength={minLength}
                />
                {showPasswordToggle && onTogglePassword && (
                    <button
                        type="button"
                        className="password-toggle"
                        onClick={onTogglePassword}
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                )}
            </div>
        </div>
    );
};
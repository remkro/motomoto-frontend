import React from "react";

interface CustomInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    type?: string;
}

export const CustomInput: React.FC<CustomInputProps> = ({
                                                     value,
                                                     onChange,
                                                     placeholder,
                                                     type = "text"
                                                 }) => {
    return (
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="custom-input"
        />
    );
};

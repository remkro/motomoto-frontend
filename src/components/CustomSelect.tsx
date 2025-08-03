import React, {useState} from "react";
import {ChevronDown} from "lucide-react";

interface CustomSelectProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
                                                       value,
                                                       onChange,
                                                       options,
                                                       placeholder
                                                   }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="custom-select">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="select-button"
            >
                <span className={value ? 'selected' : 'placeholder'}>
                    {value || placeholder}
                </span>
                <ChevronDown className={`chevron ${isOpen ? 'open' : ''}`} />
            </button>

            {isOpen && (
                <div className="select-dropdown">
                    <button
                        onClick={() => {
                            onChange('');
                            setIsOpen(false);
                        }}
                        className="select-option placeholder-option"
                    >
                        {placeholder}
                    </button>
                    {options.map((option) => (
                        <button
                            key={option}
                            onClick={() => {
                                onChange(option);
                                setIsOpen(false);
                            }}
                            className="select-option"
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export const CustomSelectWithInput: React.FC<CustomSelectProps> = ({
                                                                value,
                                                                onChange,
                                                                options,
                                                                placeholder
                                                            }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState(value);

    const handleInputChange = (newValue: string) => {
        setInputValue(newValue);
        onChange(newValue);
    };

    const handleOptionSelect = (option: string) => {
        setInputValue(option);
        onChange(option);
        setIsOpen(false);
    };

    return (
        <div className="custom-select">
            <div className="select-input-container">
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => setIsOpen(true)}
                    onBlur={() => setTimeout(() => setIsOpen(false), 150)}
                    placeholder={placeholder}
                    className="select-input"
                />
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="select-dropdown-button"
                >
                    <ChevronDown className={`chevron ${isOpen ? 'open' : ''}`} />
                </button>
            </div>

            {isOpen && (
                <div className="select-dropdown">
                    {options
                        .filter(option => option.toLowerCase().includes(inputValue.toLowerCase()))
                        .map((option) => (
                            <button
                                key={option}
                                onMouseDown={() => handleOptionSelect(option)}
                                className="select-option"
                            >
                                {option}
                            </button>
                        ))}
                    {options.filter(option => option.toLowerCase().includes(inputValue.toLowerCase())).length === 0 && (
                        <div className="select-option no-results">Brak wyników</div>
                    )}
                </div>
            )}
        </div>
    );
};
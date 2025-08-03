export interface FilterState {
    brand: string;
    model: string;
    yearFrom: string;
    yearTo: string;
    transmission: string;
    fuelType: string;
    powerFrom: string;
    powerTo: string;
    priceFrom: string;
    priceTo: string;
    mileageFrom: string;
    mileageTo: string;
}

export interface LoginFormData {
    email: string;
    password: string;
}

export interface RegisterFormData {
    name: string;
    email: string;
    password: string;
    confirmPassword: string;
}
"use cient";

import SearchableDropDown from "@/components/common/SearchableDropDown";
import { useEffect } from "react";
import { useOffenseStore } from "@/stores/useOffenseStore";
interface SelectInterface {
    label: string;
    placeholder?: string;
    name: string;
    onChange: (e: any) => void;
    error?: string;
    value?: string | number;
    required?: boolean;
}

const OffenseDropDown = ({
    label,
    placeholder,
    name,
    onChange,
    error,
    value,
    required = false
}: SelectInterface) => {

    const {offense, loading, getOffenses} = useOffenseStore();

    useEffect(() => {
        getOffenses();
    },[getOffenses]);

    const options = offense.map((offense:any) => ({
        label:offense.description,
        value:offense.id
    }))

    return (
        <SearchableDropDown
            label={label}
            placeholder={placeholder}
            name={name}
            onChange={onChange}
            error={error}
            value={value}
            loading={loading}
            options={options}
            required={required}
        />
    );
};

export default OffenseDropDown;
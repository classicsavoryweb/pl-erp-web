"use cient";

import { getSanctions } from "@/api/offenses";
import SearchableDropDown from "@/components/common/SearchableDropDown";
import { useEffect } from "react";
import { useOffenceSanctionStore } from "@/stores/useSanctionStore";
interface SelectInterface {
    label: string;
    placeholder?: string;
    name: string;
    onChange: (e: any) => void;
    error?: string;
    value?: string | number;
    required?: boolean;
}

const SanctionDropDown = ({
    label,
    placeholder,
    name,
    onChange,
    error,
    value,
    required = false
}: SelectInterface) => {

    const { sanction, loading, getSanctions } = useOffenceSanctionStore();

    useEffect(() => {
        getSanctions();
    }, [getSanctions]);

    const options = sanction.map((offense: any) => ({
        label: offense.description,
        value: offense.id
    }));

    return (
        <SearchableDropDown
            label={label}
            placeholder={placeholder}
            name={name}
            onChange={onChange}
            error={error}
            value={value}
            loading={loading}
            options={sanction}
            required={required}
        />
    );
};

export default SanctionDropDown;
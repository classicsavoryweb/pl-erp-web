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
    subcategory?: string;
}

const OffenseDropDown = ({
    label,
    placeholder,
    name,
    onChange,
    error,
    value,
    required = false,
    subcategory = "all"
}: SelectInterface) => {

    const {offense, loading, getOffenses} = useOffenseStore();

    useAsyncEffect(() => {
        api.setLoading(true);
        getOffenses({
            subcategory
        })
        .then((resp) => {
            if (!resp.error) {
                const newDataset = resp.data.offenses.map((offenses: any) => {
                    return {
                        label: offenses.description,
                        value: offenses.id
                    };
                });
                api.setDataSet(newDataset);
            }
        })
        .finally(() => {
            api.setLoading(false);
        });
    }, [subcategory]);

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
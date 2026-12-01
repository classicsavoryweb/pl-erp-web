"use cient";

import { getOffenses } from "@/api/offenses";
import SearchableDropDown from "@/components/common/SearchableDropDown";
import { useApiCall } from "@/hooks/api-call";
import { useAsyncEffect } from "@/hooks/async-effect";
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

    const api = useApiCall();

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
            loading={api.loading}
            options={api.dataSet}
            required={required}
        />
    );
};

export default OffenseDropDown;
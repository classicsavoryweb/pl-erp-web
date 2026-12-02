"use client";

import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import Textfield from "@/components/common/Textfield";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import confirm from "@/components/common/Confirm";
import { createBdoBranch } from "@/api/maintenance/bdo-branches";
import { useAsyncEffect } from "@/hooks/async-effect";
import { useApiCall } from "@/hooks/api-call";
import { useState } from "react";
import { getBranches } from "@/api/branches";
import Grid from "@/components/common/Grid";
import Checkbox from "@/components/common/Checkbox";

interface FormModalInterface {
    modal: any;
    onSubmitCallback: () => void;
};

const CreateBdoBranchForm = ({
    modal,
    onSubmitCallback
}: FormModalInterface) => {
    const api = useApiCall();
    const [filteredBranches, setFilteredBranches] = useState<any[]>([]);

    const createFormHandler = useFormik<{
        key_word: string,
        branch_name: string,
        branch_address: string,
        address_name: string,
        position: string,
        contact: string,
        branch_id: number[],
    }>({
        initialValues: {
            branch_name: "",
            branch_address: "",
            address_name: "",
            position: "",
            contact: "",
            branch_id: [],
            key_word: ""
        },
        validateOnChange: false,
        validationSchema: Yup.object().shape({
            branch_name : Yup.string().required("Branch name is required"),
            branch_address : Yup.string().required("Branch address is required"),
            address_name : Yup.string().required("Address name is required")
        }),
        onSubmit: async (values, {resetForm, setSubmitting}) => {
            if (values.branch_id.length == 0) {
                toast.error("Must assign atleast 1 branch");
                return;
            }

            const isConfirmed = await confirm({
                title: "BDO Branch",
                message: "Are you sure you want to create?"
            });
            if (isConfirmed) {
                setSubmitting(true);
                try {
                    const resp = await createBdoBranch(values);

                    if (!resp.error) {
                        toast.success("BDO Bank saved successfully");
                        onSubmitCallback();
                        modal.onClose();
                        resetForm();
                    } else {
                        toast.error(resp.data.message);
                    }
                } catch {
                    toast.error("Error encountered");
                } finally {
                    setSubmitting(false);
                }
            }
        }
    });

    useAsyncEffect(() => {
        if (modal.isShowing) {
            api.setLoading(true);
            getBranches()
                .then((resp) => {
                    if (!resp.error) {
                        api.setDataSet(resp.data.branches);
                        setFilteredBranches(resp.data.branches);
                    }
                })
                .finally(() => {
                    api.setLoading(false);
                });
        }
    }, [modal.isShowing]);

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, value: number) => {
        const current = [...createFormHandler.values.branch_id];
        if (e.target.checked) {
            if (!current.includes(value)) {
                current.push(value);
            }
        } else {
            const index = current.indexOf(value);
            if (index !== -1) {
                current.splice(index, 1);
            }
        }
        createFormHandler.setFieldValue("branch_id", current);
    };

    return (
        <Modal
            isShowing={modal.isShowing}
            title="Create BDO Branch"
            onClose={() => {
                modal.onClose();
                createFormHandler.resetForm();
            }}
            loading={modal.loading}
            size="md"
        >
            <form onSubmit={createFormHandler.handleSubmit}>
                <Textfield
                    label="Branch Name"
                    placeholder="enter branch name"
                    name="branch_name"
                    type="text"
                    value={createFormHandler.values.branch_name}
                    required
                    onChange={createFormHandler.handleChange}
                    error={createFormHandler.errors.branch_name}
                />
                <Textfield
                    label="Branch Address"
                    placeholder="enter branch address"
                    name="branch_address"
                    type="text"
                    value={createFormHandler.values.branch_address}
                    required
                    onChange={createFormHandler.handleChange}
                    error={createFormHandler.errors.branch_address}
                />
                <Textfield
                    label="Address Name"
                    placeholder="enter address name"
                    name="address_name"
                    type="text"
                    value={createFormHandler.values.address_name}
                    required
                    onChange={createFormHandler.handleChange}
                    error={createFormHandler.errors.address_name}
                />
                <Textfield
                    label="Position"
                    placeholder="enter position"
                    name="position"
                    type="text"
                    value={createFormHandler.values.position}
                    required
                    onChange={createFormHandler.handleChange}
                    error={createFormHandler.errors.position}
                />
                <Textfield
                    label="Contact"
                    placeholder="enter contact"
                    name="contact"
                    type="text"
                    value={createFormHandler.values.contact}
                    required
                    onChange={createFormHandler.handleChange}
                    error={createFormHandler.errors.contact}
                />

                <div className="py-3">
                    <Textfield
                        name="key_word"
                        label="Assign Branches"
                        placeholder="search for branch"
                        value={createFormHandler.values.key_word}
                        onChange={(e) => {
                            createFormHandler.setFieldValue("key_word", e.target.value);
                            const keyword = e.target.value.trim().toLowerCase();
                            if (keyword) {
                                const filtered = api.dataSet.filter((branch) =>
                                    String(branch.name).toLowerCase().includes(keyword)
                                );
                                setFilteredBranches(filtered);
                            } else {
                                setFilteredBranches(api.dataSet);
                            }
                        }}
                    />
                    <div className="max-h-[250px] overflow-hidden overflow-y-auto p-3">
                        <Grid cols={2}>
                            {filteredBranches.map((data, key) => (
                                <Checkbox
                                    label={data.name}
                                    key={key}
                                    value={data.id}
                                    checked={createFormHandler.values.branch_id.includes(data.id)}
                                    onChange={(e) => handleCheckboxChange(e, data.id)}
                                />
                            ))}
                        </Grid>
                    </div>
                </div>

                <hr className="mt-6 pb-2 text-slate-300"/>
                <div className="flex justify-end">
                    <div className="w-1/2 flex justify-end items-center gap-x-2">
                        <Button
                            label="Cancel"
                            variant="secondary"
                            onClick={() => {
                                modal.onClose();
                                createFormHandler.resetForm();
                            }}
                        />
                        <Button
                            type="submit"
                            label="Submit"
                            loading={createFormHandler.isSubmitting}
                            onClick={() => {}}
                        />
                    </div>              
                </div>
            </form>
        </Modal>
    );
};

export default CreateBdoBranchForm;

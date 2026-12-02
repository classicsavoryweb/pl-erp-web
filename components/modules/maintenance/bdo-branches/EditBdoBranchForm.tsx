"use client";

import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import Textfield from "@/components/common/Textfield";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import confirm from "@/components/common/Confirm";
import { createBdoBranch, editBdoBranch } from "@/api/maintenance/bdo-branches";
import { useEffect, useState } from "react";
import { useApiCall } from "@/hooks/api-call";
import { useAsyncEffect } from "@/hooks/async-effect";
import { getBranches } from "@/api/branches";
import Grid from "@/components/common/Grid";
import Checkbox from "@/components/common/Checkbox";

interface FormModalInterface {
    modal: any;
    onSubmitCallback: () => void;
    formValue: any;
};

const EditBdoBranchForm = ({
    modal,
    onSubmitCallback,
    formValue
}: FormModalInterface) => {
    const api = useApiCall();
    const [filteredBranches, setFilteredBranches] = useState<any[]>([]);

    const editFormHandler = useFormik<{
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
            address_name : Yup.string().required("Address name is required"),
        }),
        onSubmit: async (values, {resetForm, setSubmitting}) => {

            if (values.branch_id.length == 0) {
                toast.error("Must assign atleast 1 branch");
                return;
            }

            const isConfirmed = await confirm({
                title: "BDO Branch",
                message: "Are you sure you want to save changes?"
            });
            if (isConfirmed) {
                setSubmitting(true);

                try {
                    const resp = await editBdoBranch(values, formValue.id);

                    if(!resp.error) {
                        toast.success("BDO Bank updated successfully");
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

    useEffect(() => {
        if (modal.isShowing) {
            editFormHandler.setValues(formValue);
        }
    }, [modal.isShowing]);

    useAsyncEffect(() => {
        if (modal.isShowing) {
            editFormHandler.setValues(formValue);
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
        const { checked } = e.target;
        const current = editFormHandler.values.branch_id;

        if (checked) {
            if (!current.includes(value)) {
            editFormHandler.setFieldValue("branch_id", [...current, value]);
            }
        } else {
            const updated = current.filter((id) => id !== value);
            editFormHandler.setFieldValue("branch_id", updated);
        }
    };

    return (
        <Modal
            isShowing={modal.isShowing}
            title="Edit BDO Branch"
            onClose={() => {
                modal.onClose();
                editFormHandler.resetForm();
            }}
            loading={modal.loading}
            size="md"
        >
            <form onSubmit={editFormHandler.handleSubmit}>
                <Textfield
                    label="Branch Name"
                    placeholder="enter branch name"
                    name="branch_name"
                    type="text"
                    value={editFormHandler.values.branch_name ?? ""}
                    required
                    onChange={editFormHandler.handleChange}
                    error={editFormHandler.errors.branch_name}
                />
                <Textfield
                    label="Branch Address"
                    placeholder="enter branch address"
                    name="branch_address"
                    type="text"
                    value={editFormHandler.values.branch_address ?? ""}
                    required
                    onChange={editFormHandler.handleChange}
                    error={editFormHandler.errors.branch_address}
                />
                <Textfield
                    label="Address Name"
                    placeholder="enter address name"
                    name="address_name"
                    type="text"
                    value={editFormHandler.values.address_name ?? ""}
                    required
                    onChange={editFormHandler.handleChange}
                    error={editFormHandler.errors.address_name}
                />
                <Textfield
                    label="Position"
                    placeholder="enter position"
                    name="position"
                    type="text"
                    value={editFormHandler.values.position ?? ""}
                    required
                    onChange={editFormHandler.handleChange}
                    error={editFormHandler.errors.position}
                />
                <Textfield
                    label="Contact"
                    placeholder="enter contact"
                    name="contact"
                    type="text"
                    value={editFormHandler.values.contact ?? ""}
                    required
                    onChange={editFormHandler.handleChange}
                    error={editFormHandler.errors.contact}
                />

                <div className="py-3">
                    <Textfield
                        name="key_word"
                        label="Assign Branches"
                        placeholder="search for branch"
                        value={editFormHandler.values.key_word ?? ""}
                        onChange={(e) => {
                            editFormHandler.setFieldValue("key_word", e.target.value);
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
                                    checked={editFormHandler.values.branch_id.includes(data.id)}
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
                                editFormHandler.resetForm();
                            }}
                        />
                        <Button
                            type="submit"
                            label="Submit"
                            loading={editFormHandler.isSubmitting}
                            onClick={() => {}}
                        />
                    </div>              
                </div>
            </form>
        </Modal>
    );
};

export default EditBdoBranchForm;

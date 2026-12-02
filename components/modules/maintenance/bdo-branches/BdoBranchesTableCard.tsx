"use client";

import Card from "@/components/common/Card";
import Table from "@/components/common/Table";
import { COLUMNTYPES } from "@/constants/column";
import { useApiCall } from "@/hooks/api-call";
import { useAsyncEffect } from "@/hooks/async-effect";
import usePagination from "@/hooks/pagination";
import { toast } from "react-toastify";
import { useModal } from "@/hooks/modal";
import { useState } from "react";
import FilterCard from "../../cards/FilterCard";
import { useFilter } from "@/hooks/use-filter";
import moment from "moment";
import DropDownButtons from "@/components/common/DropDownButtons";
import { deleteBdoBranch, exportAllBdoBranches, getAllBdoBranches } from "@/api/maintenance/bdo-branches";
import CreateBdoBranchForm from "./CreateBdoBranchForm";
import EditBdoBranchForm from "./EditBdoBranchForm";
import confirm from "@/components/common/Confirm";

const BdoBranchesTableCard = () => {
    const api = useApiCall();
    const createModal = useModal();
    const editModal = useModal();
    const [data, setData] = useState({});
    const paginator = usePagination();
    const filter = useFilter();

    useAsyncEffect(() => {
        api.setLoading(true);
        getAllBdoBranches({
            page: paginator.page,
            per_page: paginator.per_page,
            ...filter.filters
        })
        .then((resp) => {
            if (resp.error) {
                toast.error("Error fetching bdo branches");
            } else {
                api.setDataSet(resp.data.data);
                paginator.setPage(resp.data.current_page);
                paginator.setPaginationData(resp.data);
            }
        })
        .catch(() => {
            toast.error("Error encountered");
        })
        .finally(() => {
            api.setLoading(false);
        });
    }, [paginator.reload, api.reload, filter.reload]);

    const columnSettings = [
        {
            columnHead: "Branch Name",
            path: "branch_name",
            columnType: COLUMNTYPES.string
        },
        {
            columnHead: "Branch Address",
            path: "branch_address",
            columnType: COLUMNTYPES.string,
        },
        {
            columnHead: "Address Name",
            path: "address_name",
            columnType: COLUMNTYPES.string,
        },
        {
            columnHead: "Position",
            path: "position",
            columnType: COLUMNTYPES.string,
        },
        {
            columnHead: "Contact",
            path: "contact",
            columnType: COLUMNTYPES.string,
        },
    ];

    const actionSettings = [
        {
            label: "Create BDO Branch",
            onClick: () => {
                createModal.onOpen();
            }
        },
    ];

    const tableActions = [
        {
            label: "Edit",
            onClick: (data: any) => {
                editModal.onOpen();
                const branchIds = data.branches && data.branches.map((branch: any) => {
                    return Number(branch.photoline_branch_id)
                });
                const formValue = {
                    ...data,
                    branch_id: branchIds ?? []
                };
                setData(formValue);
            }
        },
        {
            label: "Delete",
            onClick: async (data: any) => {
                const isConfirmed = await confirm({
                    message: "Are you sure you want to delete?",
                    title: "BDO Branch"
                });

                if (isConfirmed) {
                    const resp = await deleteBdoBranch(data.id);

                    if (!resp.error) {
                        toast.success("BDO Branch deleted successfully");
                        api.triggerReload();
                    } else {
                        toast.error(resp.data.message);
                    }
                }

            }
        },
    ];

    return (
        <>
            <FilterCard
                columnSettings={columnSettings}
                filterHandler={filter}
                hasExport
                api={exportAllBdoBranches}
                exportFileName={`BDO-BRANCHES-${moment().format("YYYY-MM-DD")}.xls`}
                defaultColumnSelected="branch_name"
                callBack={() => {
                    paginator.setPage(1);
                }}
            />
            <Card>
                <div className="flex justify-end gap-x-3">
                    <DropDownButtons
                        actions={actionSettings}
                    />
                </div>
                <Table
                    dataSet={api.dataSet}
                    columnSettings={columnSettings}
                    loading={api.loading}
                    paginator={paginator}
                    withActions
                    actions={tableActions}
                />
            </Card>

            <CreateBdoBranchForm
                modal={createModal}
                onSubmitCallback={api.triggerReload}
            />

            <EditBdoBranchForm
                modal={editModal}
                onSubmitCallback={api.triggerReload}
                formValue={data}
            />
        </>
    );
};

export default BdoBranchesTableCard;

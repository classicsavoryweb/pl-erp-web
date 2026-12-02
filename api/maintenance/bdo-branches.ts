import { axiosHelper } from "../axios-config";

export const getAllBdoBranches = async (payload?: {}) => {
    const resData = await axiosHelper({
        func_path: "/get-all-bdo-branches",
        method: "GET",
        payload: payload,
    });

    return resData;
};

export const exportAllBdoBranches = async (payload?: {}) => {
    const resData = await axiosHelper({
        func_path: "/export-all-bdo-branches",
        method: "GET",
        payload: payload,
        responseType: "blob",
        additionalHeaders: {
            Accept: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        },
    });

    return resData;
};

export const createBdoBranch = async (payload: {}) => {
    const resData = await axiosHelper({
        func_path: "/create-bdo-branch",
        method: "POST",
        payload: payload,
    });

    return resData;
};

export const editBdoBranch = async (payload: {}, id: number) => {
    const resData = await axiosHelper({
        func_path: `/edit-bdo-branch/${id}`,
        method: "POST",
        payload: payload,
    });

    return resData;
};

export const deleteBdoBranch = async (id: number) => {
    const resData = await axiosHelper({
        func_path: `/delete-bdo-branch/${id}`,
        method: "GET",
    });

    return resData;
};
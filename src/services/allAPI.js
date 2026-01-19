import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// TRIP APIs
export const addTripAPI = async (tripDetails) => {
    return await commonAPI("POST", `${serverURL}/trips`, tripDetails);
};

export const getTripAPI = async () => {
    return await commonAPI("GET", `${serverURL}/trips`, "");
};

export const deleteTripAPI = async (id) => {
    return await commonAPI("DELETE", `${serverURL}/trips/${id}`, {});
};

// EXPENSE APIs
export const addExpenseAPI = async (expenseDetails) => {
    return await commonAPI("POST", `${serverURL}/expenses`, expenseDetails);
};

export const getExpenseAPI = async () => {
    return await commonAPI("GET", `${serverURL}/expenses`, "");
};

export const deleteExpenseAPI = async (id) => {
    return await commonAPI("DELETE", `${serverURL}/expenses/${id}`, {});
};
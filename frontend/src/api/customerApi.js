import api from "./axios";

export const getCustomers = () => api.get("/customers");
export const addCustomer = (data) => api.post("/customers", data);

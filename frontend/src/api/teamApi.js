import api from "./axios";

export const getTeam = () => api.get("/team");

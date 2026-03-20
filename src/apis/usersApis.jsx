import { axiosInstance } from "../config/axiosInstance";

export const fetchUsers = async () => {
    console.log("rendering for users...");
    try {
        const res = await axiosInstance.get("/users")
        return res.data;
    } catch (error) {
        console.log("error in user api", error);
        throw error;
    }
}
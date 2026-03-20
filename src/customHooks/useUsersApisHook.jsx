import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../apis/usersApis";

export const useUsers = () => {
    return useQuery({
        queryKey: ["users"],
        queryFn: fetchUsers,
        staleTime: Infinity,
    })
}
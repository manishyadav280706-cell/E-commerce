import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../apis/productApis";

export const useProducts = () => {
    return useQuery({
        queryKey: ["products"],
        queryFn: fetchProducts,
        staleTime: Infinity,
    })
}
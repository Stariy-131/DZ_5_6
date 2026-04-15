import { api } from "./axios"

export const getProducts = async () => {
    const res = await api.get("/api/products");
    return res.data;
}

export const getProductsById = async (id) => {
    const res = await api.get(`/api/products/${id}`);
    return res.data;
}
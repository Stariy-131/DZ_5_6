import { api } from "../api/axios"

export const getCart = async () => {
    const res = await api.get("/api/cart");
    return res.data
}
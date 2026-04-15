// /api/categories/
import { api } from "./axios"

export const getCategories = async (value) => {
    const res = await api.get("/api/categories");
    return res.data
}


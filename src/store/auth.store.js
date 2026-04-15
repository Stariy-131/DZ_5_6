import { create } from "zustand"
import { authApi } from "../api/auth.api"
import { api } from "../api/axios";

export const useAuthStore = create((set) => ({
    user: null,
    loading: false,
    accessToken: null,
    refreshToken: null,
    isAuth: localStorage.getItem('isAuth') === 'true',

    getProfile: async () => {
        try {
            set({ isLoading: true })

            const response = await api.get('/api/profile');

            set({ user: response.data, username: response.data.username, isLoading: false, })
                } catch (error) {
            console.log(error);
        } finally {
            set({ loading: false})
        }
    },
    register: async (username, email, password) => {
        set({ loading: true })
        try {
            await authApi.register(username, email, password)
            set({ loading: false })
        } catch (error) {
            console.log("Пизда рулям! Здесь", error);
            set({ loading: false })
        }
    },
    login: async (email, password) => {
        set({ loading: true })
        try {
            const response = await authApi.login(email, password)
            set({
                user: response.data.user,
                accessToken: response.data.token.accessToken,
                refreshToken: response.data.token.refreshToken,
                loading: false,
                isAuth: true
            }),

                localStorage.setItem('accessToken', response.data.token.accessToken),
                localStorage.setItem('refreshToken', response.data.token.refreshToken),
                localStorage.setItem('isAuth', 'true')
        } catch (error) {
            console.log("Пизда рулям! Здесь", error.response);
            set({ loading: false })
        }
    }
}))

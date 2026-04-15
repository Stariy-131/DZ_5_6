import { useQuery } from "@tanstack/react-query";
import { api } from "../api/axios";

export function Example() {

    const { data, isLoading, error } = useQuery ({
        queryKey: ['products'],
        queryFn: () => api.get('/api/products')
            .then(res => res.data)
    })

    if (isLoading) return "Loading..."
    if (error) return "Error"

    return data && data.map(p => <div key={p.id}>{p.title}</div>)
}
import { useQuery } from "@tanstack/react-query";
import { Card, Spin } from "antd";
import { useParams } from "react-router-dom";
import { getProductsById } from "../api/product";

export function ProductDetailPage() {

    const { id } = useParams()
    const { data, isLoading, error } = useQuery({
        queryKey: ['product', id],
        queryFn: () => getProductsById(id),
        enabled: !!id // - вызывать без объявления, выступает как обязательно для выполнения правило-требование.
    })

    if (isLoading) return <Spin size="large" />
    if (error) return <h2>Ярик водила!</h2>
    // console.log(data.categories);
     

    return (
        <Card
            title={data?.title} style={{ maxWidth: 600, }}
        >
            <p><b>Категория:</b>{data?.categories.title}</p>
            <p>{data?.description}</p>
        </Card>
    )
}
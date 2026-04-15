import { useQuery } from "@tanstack/react-query"
import { getCart } from "../store/cart"
import { Button, Card, Spin } from "antd"
import { useNavigate } from "react-router-dom"

export function Cart() {
    const { data, isLoading } = useQuery({
        queryKey: ['cart'],
        queryFn: getCart
    })

    const navigate = useNavigate()

    if (isLoading) return <Spin size="large" />

    return (
        <div>
            <h2>Cart</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 15 }}>
                {data?.map((item) => (
                    <Card
                        key={item.product.id}
                        title={item.product.title}
                        style={{ width: 300, marginBottom: 16 }}
                        cover={<img alt={item.product.title} src={item?.product?.image} style={{ height: 200, }}></img>}
                        onClick={() => navigate(`/products/${item.product.id}`)}
                    >
                        <p>{item.product.description}</p>
                        <Button>Add to cart</Button>
                    </Card>
                ))}

            </div>
        </div>

    )
}
import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../api/product"
import { Button, Card, Select } from "antd";
import { useNavigate } from "react-router-dom";
import { getCategories } from "../api/categories";
import Item from "antd/es/list/Item";
import { useState } from "react";

const { Meta } = Card;

export function ProductPage() {
    const { data, isLoading } = useQuery({
        queryKey: ["products"],
        queryFn: getProducts
    })

    const { data: dataCategories } = useQuery ({
        queryKey: ["categories"],
        queryFn: getCategories
    })

    const [ selectedCotegory, setSelectedCategory ] = useState(null);

    const filteredProducts = selectedCotegory
        ? data?.filter(product => product.categories.title === selectedCotegory)
        : data;

    const navigate = useNavigate()

    return (
        <div>
            <h2>Products</h2>
            <Select 
                placeholder="Category"
                style={{
                    width: 280, 
                    marginBottom: 20 
                }}
                onChange={(value) => setSelectedCategory(value)}
                allowClear
            >
                {dataCategories?.map((cat) => (
                    <Select.Option
                        key={cat.id}
                        value={cat.title}
                    >
                        {cat.title}
                    </Select.Option>
                ))}
            </Select>
            <div 
                style={{ 
                    display: "flex", 
                    justifyContent: "center", 
                    flexWrap: "wrap", 
                    gap: 20 
                }}
            >
                {filteredProducts?.map((p) => (
                    <Card
                        key={p.id}
                        hoverable
                        style={{ width: 280 }}
                        onClick={() => navigate(`${p.id}`)}
                        cover={
                            <img
                                draggable={false}
                                alt="example"
                                src={p.img}
                            />
                        }
                    >
                        <Meta title={p.title} />
                        <Button 
                            style={{ 
                                marginTop: 10, 
                                width: "100%" 
                            }}
                        >
                            Add to cart
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    )
}
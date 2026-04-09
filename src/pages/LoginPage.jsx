import { Card, Form, Input, Button } from "antd";
import { useAuthStore } from "../store/auth.store";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export function LoginPage() {
    const { login, loading, getProfile } = useAuthStore()
    const navigate = useNavigate()

    const onFinish = async (values) => {
        try {
            login(values.email, values.password)
            navigate("/")
        } catch(error) {
            console.log("Login is failed", error);
        }

    }

    useEffect(() => {
        getProfile()
    }, [])

    return (
        <Card title="Login" style={{ width: 400, margin: '100px auto' }}>
            <Form layout="vertical" onFinish={onFinish}>
                <Form.Item name="email" rules={[{ required: true }]}>
                    <Input placeholder="Email" />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true }]}>
                    <Input.Password placeholder="Password" />
                </Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                    Login
                </Button>
            </Form>
        </Card>
    )
}
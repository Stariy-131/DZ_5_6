import { Button, Card, Form, Input } from "antd";
import { useAuthStore } from "../store/auth.store";

export function RegisterPage() {
    const { register, loading } = useAuthStore()

    const onFinish = (values) => {
        register(values.username, values.email, values.password)
    }
    return (
        <Card title="Register" style={{ width: 400, margin: '100px auto' }}>
            <Form layout="vertical" onFinish={onFinish}>
                <Form.Item name="username" rules={[{ required: true }]}>
                    <Input placeholder="Username" />
                </Form.Item>
                <Form.Item name="email" rules={[{ required: true }]}>
                    <Input placeholder="Email" />
                </Form.Item>
                <Form.Item name="password" rules={[{ required: true }]}>
                    <Input.Password placeholder="Password" />
                </Form.Item>
                <Button type="primary" htmlType="submit" loading={loading} block>
                    Register
                </Button>
            </Form>
        </Card>
    )
}
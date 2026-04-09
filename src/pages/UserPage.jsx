import { Form, Avatar, Space } from "antd"
import { UserOutlined } from '@ant-design/icons';
import { useAuthStore } from "../store/auth.store";

export const UserPage = () => {
    const { username } = useAuthStore()

    return (
        <Form
            style={{
                width: 400,
                borderRadius: 15,
                backgroundColor: "#fff",
                margin: "0 auto",
                marginTop: 20,

            }}
        >
            <Form.Item
                style={{
                    padding: 10,
                }}
            >
                <Space vertical size={16}>
                    <Space wrap size={16}>
                        <Avatar
                            size={96}
                            icon={<UserOutlined />}
                        />
                    </Space>
                </Space>
            </Form.Item>
            <Form.Item>
                <h2
                    style={{
                        fontSize: 42,
                        // color: "#fff"
                    }}
                >
                    {username}
                </h2>
            </Form.Item>
        </Form>
    )
}
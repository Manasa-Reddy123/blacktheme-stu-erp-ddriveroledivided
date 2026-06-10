import React, { useState } from 'react';
import {
  Card, Form, Input, Button, Radio, Typography, Space, message, Divider,
} from 'antd';
import {
  UserOutlined, LockOutlined, BankOutlined,
} from '@ant-design/icons';
import { useAuthActions } from '../../contexts/AuthContext';

const { Title, Text } = Typography;

const ROLE_LABELS = {
  admin: { label: 'Admin', color: '#1a237e' },
  staff: { label: 'Staff', color: '#1565c0' },
  student: { label: 'Student', color: '#0277bd' },
  parent: { label: 'Parent', color: '#006064' },
};

// Mock credentials for demo — replace with real API call
const MOCK_USERS = {
  admin:   { username: 'admin',   password: 'admin123',   name: 'Super Admin',     id: 'ADM001' },
  staff:   { username: 'staff',   password: 'staff123',   name: 'Dr. R. Sharma',   id: 'FAC042' },
  student: { username: 'student', password: 'student123', name: 'Arjun Mehta',     id: 'STU2024001' },
  parent:  { username: 'parent',  password: 'parent123',  name: 'Mr. V. Mehta',    id: 'PAR2024001' },
};

export default function LoginPage() {
  const [form] = Form.useForm();
  const [role, setRole] = useState('admin');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthActions();

  const handleSubmit = async (values) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    const mock = MOCK_USERS[role];
    if (values.username === mock.username && values.password === mock.password) {
      login({ name: mock.name, id: mock.id, username: mock.username }, `mock-token-${role}`, role);
    } else {
      message.error('Invalid username or password');
      setLoading(false);
    }
  };

  return (
    <Card
      style={{
        width: 420,
        borderRadius: 16,
        boxShadow: '0 24px 64px rgba(0,0,0,0.24)',
        border: 'none',
      }}
      bodyStyle={{ padding: '40px 40px 32px' }}
    >
      <Space direction="vertical" size={4} style={{ width: '100%', textAlign: 'center', marginBottom: 28 }}>
        <BankOutlined style={{ fontSize: 48, color: '#1a237e' }} />
        <Title level={3} style={{ margin: 0, color: '#1a237e' }}>EduERP Portal</Title>
        <Text type="secondary">Integrated School Management System</Text>
      </Space>

      <Divider style={{ marginBottom: 20 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>Sign in as</Text>
      </Divider>

      <Radio.Group
        value={role}
        onChange={(e) => { setRole(e.target.value); form.resetFields(); }}
        style={{ width: '100%', marginBottom: 24 }}
      >
        <Space wrap style={{ width: '100%', justifyContent: 'center' }}>
          {Object.entries(ROLE_LABELS).map(([key, { label }]) => (
            <Radio.Button
              key={key}
              value={key}
              style={{
                borderRadius: 8,
                fontWeight: role === key ? 600 : 400,
                minWidth: 72,
                textAlign: 'center',
              }}
            >
              {label}
            </Radio.Button>
          ))}
        </Space>
      </Radio.Group>

      <Form form={form} layout="vertical" onFinish={handleSubmit} size="large">
        <Form.Item
          name="username"
          rules={[{ required: true, message: 'Please enter your username' }]}
        >
          <Input
            prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
            placeholder={`${ROLE_LABELS[role].label} username`}
            autoComplete="username"
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: 'Please enter your password' }]}
        >
          <Input.Password
            prefix={<LockOutlined style={{ color: '#bfbfbf' }} />}
            placeholder="Password"
            autoComplete="current-password"
          />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0 }}>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            block
            style={{
              height: 44,
              borderRadius: 8,
              background: ROLE_LABELS[role].color,
              fontWeight: 600,
              fontSize: 15,
            }}
          >
            Sign In
          </Button>
        </Form.Item>
      </Form>

      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <Text type="secondary" style={{ fontSize: 12 }}>
          Demo: use <strong>{MOCK_USERS[role].username}</strong> / <strong>{MOCK_USERS[role].password}</strong>
        </Text>
      </div>
    </Card>
  );
}

import React from 'react';
import { Card, Button, Space, Typography } from 'antd';
import { ThunderboltOutlined } from '@ant-design/icons';

const { Text } = Typography;

export default function QuickActions({ actions = [] }) {
  return (
    <Card
      title={
        <span>
          <ThunderboltOutlined style={{ marginRight: 8, color: '#faad14' }} />
          Quick Actions
        </span>
      }
      style={{ borderRadius: 12 }}
      bodyStyle={{ padding: '16px 24px' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
        }}
      >
        {actions.map((action) => (
          <Button
            key={action.label}
            type="default"
            icon={action.icon}
            onClick={action.onClick}
            style={{
              height: 64,
              borderRadius: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              border: '1px solid #f0f0f0',
              background: action.color ? `${action.color}0d` : '#fafafa',
            }}
          >
            <Space direction="vertical" size={2} style={{ textAlign: 'center' }}>
              {React.cloneElement(action.icon, {
                style: { fontSize: 20, color: action.color || '#1677ff' },
              })}
              <Text style={{ fontSize: 11, color: action.color || '#595959' }}>
                {action.label}
              </Text>
            </Space>
          </Button>
        ))}
      </div>
    </Card>
  );
}

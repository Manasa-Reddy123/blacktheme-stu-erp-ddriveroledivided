import React from 'react';
import { Card, List, Tag, Typography, Space } from 'antd';
import { WarningOutlined } from '@ant-design/icons';

const { Text } = Typography;

const SEVERITY_COLOR = { high: 'red', medium: 'orange', low: 'blue', info: 'default' };

export default function AlertsNoticePanel({ alerts = [] }) {
  return (
    <Card
      title={
        <span>
          <WarningOutlined style={{ marginRight: 8, color: '#faad14' }} />
          Alerts & Notices
        </span>
      }
      style={{ borderRadius: 12 }}
      bodyStyle={{ padding: '0 24px 16px' }}
    >
      <List
        size="small"
        dataSource={alerts}
        renderItem={(item) => (
          <List.Item style={{ padding: '10px 0' }}>
            <Space style={{ width: '100%', justifyContent: 'space-between' }}>
              <Space>
                <Tag color={SEVERITY_COLOR[item.severity] || 'default'} style={{ margin: 0 }}>
                  {item.severity?.toUpperCase()}
                </Tag>
                <Text style={{ fontSize: 13 }}>{item.message}</Text>
              </Space>
              <Text type="secondary" style={{ fontSize: 12, whiteSpace: 'nowrap' }}>
                {item.count && <Tag>{item.count}</Tag>}
              </Text>
            </Space>
          </List.Item>
        )}
      />
    </Card>
  );
}

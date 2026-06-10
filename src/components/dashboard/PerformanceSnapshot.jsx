import React from 'react';
import { Card, Progress, Space, Typography, Tag } from 'antd';
import { TrophyOutlined } from '@ant-design/icons';

const { Text } = Typography;

export default function PerformanceSnapshot({ subjects = [], gpa }) {
  return (
    <Card
      title={
        <span>
          <TrophyOutlined style={{ marginRight: 8, color: '#faad14' }} />
          Performance Snapshot
        </span>
      }
      extra={gpa && <Tag color="gold" style={{ fontSize: 14 }}>GPA: {gpa}</Tag>}
      style={{ borderRadius: 12 }}
      bodyStyle={{ padding: '16px 24px' }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size={12}>
        {subjects.map((s) => (
          <div key={s.subject}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <Text style={{ fontSize: 13 }}>{s.subject}</Text>
              <Text strong style={{ fontSize: 13 }}>{s.score}%</Text>
            </div>
            <Progress
              percent={s.score}
              showInfo={false}
              strokeColor={s.score >= 75 ? '#52c41a' : s.score >= 50 ? '#faad14' : '#ff4d4f'}
              size="small"
            />
          </div>
        ))}
      </Space>
    </Card>
  );
}

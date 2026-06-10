import React from 'react';
import { Card, Timeline, Tag, Typography } from 'antd';
import { HistoryOutlined } from '@ant-design/icons';

const { Text } = Typography;

const TYPE_COLOR = {
  admission: 'blue', payment: 'green', leave: 'orange',
  exam: 'purple', attendance: 'cyan', alert: 'red', other: 'default',
};

export default function RecentActivityFeed({ activities = [] }) {
  return (
    <Card
      title={
        <span>
          <HistoryOutlined style={{ marginRight: 8, color: '#1677ff' }} />
          Recent Activity
        </span>
      }
      extra={<a href="#activity">View All</a>}
      style={{ borderRadius: 12 }}
      bodyStyle={{ padding: '16px 24px', maxHeight: 320, overflowY: 'auto' }}
    >
      <Timeline
        items={activities.map((a) => ({
          color: TYPE_COLOR[a.type] || 'blue',
          children: (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Tag color={TYPE_COLOR[a.type]} style={{ margin: 0, fontSize: 10 }}>
                  {a.type}
                </Tag>
                <Text style={{ fontSize: 13 }}>{a.message}</Text>
              </div>
              <Text type="secondary" style={{ fontSize: 11 }}>{a.time}</Text>
            </div>
          ),
        }))}
      />
    </Card>
  );
}

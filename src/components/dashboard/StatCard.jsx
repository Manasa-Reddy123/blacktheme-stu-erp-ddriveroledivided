import React from 'react';
import { Card, Statistic, Space, Typography } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';

const { Text } = Typography;

export default function StatCard({
  title, value, prefix, suffix, icon, color = '#1677ff',
  trend, trendValue, footer, extra, loading = false,
  onClick,
}) {
  return (
    <Card
      loading={loading}
      style={{
        borderRadius: 12,
        cursor: onClick ? 'pointer' : 'default',
        boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
        borderTop: `3px solid ${color}`,
      }}
      bodyStyle={{ padding: '20px 24px' }}
      onClick={onClick}
      hoverable={!!onClick}
    >
      <Space style={{ width: '100%', justifyContent: 'space-between' }} align="start">
        <div>
          <Text type="secondary" style={{ fontSize: 13, display: 'block', marginBottom: 4 }}>
            {title}
          </Text>
          <Statistic
            value={value}
            prefix={prefix}
            suffix={suffix}
            valueStyle={{ fontSize: 28, fontWeight: 700, color }}
          />
          {trend && (
            <Space size={4} style={{ marginTop: 6 }}>
              {trend === 'up'
                ? <ArrowUpOutlined style={{ color: '#52c41a', fontSize: 12 }} />
                : <ArrowDownOutlined style={{ color: '#ff4d4f', fontSize: 12 }} />}
              <Text style={{ fontSize: 12, color: trend === 'up' ? '#52c41a' : '#ff4d4f' }}>
                {trendValue}
              </Text>
              <Text type="secondary" style={{ fontSize: 12 }}>vs last month</Text>
            </Space>
          )}
          {footer && (
            <Text type="secondary" style={{ fontSize: 12, marginTop: 6, display: 'block' }}>
              {footer}
            </Text>
          )}
        </div>
        <div
          style={{
            width: 48, height: 48, borderRadius: 12,
            background: `${color}1a`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {React.cloneElement(icon, { style: { fontSize: 24, color } })}
        </div>
      </Space>
      {extra && <div style={{ marginTop: 12 }}>{extra}</div>}
    </Card>
  );
}

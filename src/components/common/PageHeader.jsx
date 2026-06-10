import React from 'react';
import { Typography, Space, Breadcrumb } from 'antd';

const { Title } = Typography;

export default function PageHeader({ title, subtitle, extra, breadcrumb }) {
  return (
    <div style={{ marginBottom: 24 }}>
      {breadcrumb && <Breadcrumb items={breadcrumb} style={{ marginBottom: 8 }} />}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Space direction="vertical" size={0}>
          <Title level={4} style={{ margin: 0 }}>{title}</Title>
          {subtitle && <span style={{ color: '#8c8c8c', fontSize: 13 }}>{subtitle}</span>}
        </Space>
        {extra && <Space>{extra}</Space>}
      </div>
    </div>
  );
}

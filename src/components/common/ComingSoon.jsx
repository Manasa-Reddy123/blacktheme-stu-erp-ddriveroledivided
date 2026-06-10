import React from 'react';
import { Result } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';

export default function ComingSoon({ title }) {
  return (
    <Result
      icon={<ClockCircleOutlined style={{ color: '#1677ff' }} />}
      title={title || 'Coming Soon'}
      subTitle="This module is under development and will be available shortly."
    />
  );
}

import React from 'react';
import { Card, Timeline, Tag, Typography, Empty } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Text } = Typography;

const SUBJECT_COLORS = {
  Mathematics: 'blue', Science: 'green', English: 'purple',
  History: 'orange', Physics: 'cyan', Chemistry: 'magenta',
  Biology: 'lime', Computer: 'geekblue', Physical: 'volcano',
  Break: 'default',
};

export default function TodayTimetable({ periods = [], title = "Today's Timetable" }) {
  const now = dayjs();
  const today = now.format('dddd');
  const isWeekend = today === 'Saturday' || today === 'Sunday';

  return (
    <Card
      title={
        <span>
          <ClockCircleOutlined style={{ marginRight: 8, color: '#1677ff' }} />
          {title}
        </span>
      }
      extra={<Tag color="blue">{now.format('ddd, DD MMM')}</Tag>}
      style={{ borderRadius: 12 }}
      bodyStyle={{ padding: '16px 24px' }}
    >
      {isWeekend ? (
        <Empty description="No classes today (Weekend)" image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : periods.length === 0 ? (
        <Empty description="No periods scheduled" image={Empty.PRESENTED_IMAGE_SIMPLE} />
      ) : (
        <Timeline
          style={{ marginTop: 8 }}
          items={periods.map((p) => {
            const isPast = now.isAfter(dayjs(p.endTime, 'HH:mm'));
            const isNow = now.isAfter(dayjs(p.startTime, 'HH:mm')) && now.isBefore(dayjs(p.endTime, 'HH:mm'));
            return {
              color: isNow ? 'green' : isPast ? 'gray' : 'blue',
              dot: isNow ? <ClockCircleOutlined style={{ color: '#52c41a' }} /> : undefined,
              children: (
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                  <Text type="secondary" style={{ fontSize: 12, minWidth: 100 }}>
                    {p.startTime} – {p.endTime}
                  </Text>
                  <Tag color={SUBJECT_COLORS[p.subject] || 'default'} style={{ margin: 0 }}>
                    {p.subject}
                  </Tag>
                  {p.room && <Text type="secondary" style={{ fontSize: 12 }}>Room {p.room}</Text>}
                  {p.class && <Text type="secondary" style={{ fontSize: 12 }}>{p.class}</Text>}
                  {isNow && <Tag color="green" style={{ margin: 0 }}>Now</Tag>}
                </div>
              ),
            };
          })}
        />
      )}
    </Card>
  );
}

import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { ProLayout } from '@ant-design/pro-components';
import { Badge, Dropdown, Space, Typography, Tag, Button, Tooltip } from 'antd';
import {
  BellOutlined, LogoutOutlined, UserOutlined, BankOutlined,
} from '@ant-design/icons';
import useAuth from '../hooks/useAuth';
import { useAuthActions } from '../contexts/AuthContext';

const { Text } = Typography;

const ROLE_COLOR = {
  admin:   '#1a237e',
  staff:   '#1565c0',
  student: '#0277bd',
  parent:  '#006064',
};

const ROLE_LABEL = {
  admin:   'Administrator',
  staff:   'Faculty',
  student: 'Student',
  parent:  'Parent',
};

export default function DashboardLayout({ menuData }) {
  const { user, role } = useAuth();
  const { logout } = useAuthActions();
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);

  const avatarMenu = {
    items: [
      { key: 'profile', label: 'My Profile', icon: <UserOutlined /> },
      { type: 'divider' },
      { key: 'logout', label: 'Logout', icon: <LogoutOutlined />, danger: true },
    ],
    onClick: ({ key }) => {
      if (key === 'logout') logout();
      if (key === 'profile') navigate(`/${role}/profile`);
    },
  };

  return (
    <ProLayout
      title="EduERP"
      logo={<BankOutlined style={{ fontSize: 22, color: '#fff' }} />}
      layout="side"
      navTheme="realDark"
      colorPrimary={ROLE_COLOR[role] || '#1677ff'}
      collapsed={collapsed}
      onCollapse={setCollapsed}
      location={{ pathname: location.pathname }}
      route={{ path: '/', routes: menuData }}
      menuItemRender={(item, dom) => (
        <div onClick={() => item.path && !item.routes && navigate(item.path)}>{dom}</div>
      )}
      actionsRender={() => [
        <Tooltip title="Notifications" key="bell">
          <Badge count={5} size="small">
            <Button type="text" icon={<BellOutlined style={{ fontSize: 18, color: '#fff' }} />} />
          </Badge>
        </Tooltip>,
      ]}
      avatarProps={{
        src: null,
        icon: <UserOutlined />,
        title: (
          <Space size={4}>
            <Text style={{ color: '#fff', fontSize: 13 }}>{user?.name}</Text>
            <Tag
              color={ROLE_COLOR[role]}
              style={{ margin: 0, fontSize: 10, lineHeight: '16px' }}
            >
              {ROLE_LABEL[role]}
            </Tag>
          </Space>
        ),
        render: (_, dom) => (
          <Dropdown menu={avatarMenu} placement="bottomRight">
            {dom}
          </Dropdown>
        ),
      }}
      style={{ minHeight: '100vh' }}
      contentStyle={{ padding: '24px' }}
    >
      <Outlet />
    </ProLayout>
  );
}

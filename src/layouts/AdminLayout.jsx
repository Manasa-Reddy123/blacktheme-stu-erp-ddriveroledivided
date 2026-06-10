import React from 'react';
import DashboardLayout from './DashboardLayout';
import { adminMenu } from '../components/navigation/menuConfigs';

export default function AdminLayout() {
  return <DashboardLayout menuData={adminMenu} />;
}

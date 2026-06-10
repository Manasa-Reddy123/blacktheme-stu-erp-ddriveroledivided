import React from 'react';
import DashboardLayout from './DashboardLayout';
import { staffMenu } from '../components/navigation/menuConfigs';

export default function StaffLayout() {
  return <DashboardLayout menuData={staffMenu} />;
}

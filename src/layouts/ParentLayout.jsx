import React from 'react';
import DashboardLayout from './DashboardLayout';
import { parentMenu } from '../components/navigation/menuConfigs';

export default function ParentLayout() {
  return <DashboardLayout menuData={parentMenu} />;
}

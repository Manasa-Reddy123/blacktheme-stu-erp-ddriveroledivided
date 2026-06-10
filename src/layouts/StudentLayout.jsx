import React from 'react';
import DashboardLayout from './DashboardLayout';
import { studentMenu } from '../components/navigation/menuConfigs';

export default function StudentLayout() {
  return <DashboardLayout menuData={studentMenu} />;
}

import React, { useEffect, useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import CandidateDashboard from './CandidateDashboard';
import RecruiterDashboard from './RecruiterDashboard';
import { UserRole } from '../types';

const AUTH_ROLE_KEY = "inclusivejobs_role";

export default function Dashboard() {
  const { navigate } = useNavigation();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const storedRole = localStorage.getItem(AUTH_ROLE_KEY);
    if (!storedRole) {
      // If no role is found, redirect to login
      navigate('login');
    } else {
      setRole(storedRole);
    }
  }, [navigate]);

  if (!role) {
    return <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">Loading...</div>;
  }

  return (
    <>
      {role === UserRole.CANDIDATE ? <CandidateDashboard /> : <RecruiterDashboard />}
    </>
  );
}

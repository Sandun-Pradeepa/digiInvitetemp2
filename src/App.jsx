import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './lib/supabaseClient';
import InvitationPage from './pages/InvitationPage';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function AdminRoute() {
  const [session, setSession] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecked(true);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!checked) return null;
  if (!session) return <AdminLogin onLoggedIn={setSession} />;
  return <AdminDashboard onLogout={() => supabase.auth.signOut()} />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/invite/:token" element={<InvitationPage />} />
      <Route path="/admin" element={<AdminRoute />} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}

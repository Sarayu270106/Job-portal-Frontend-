import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import JobDetails from '../pages/JobDetails'
import PostJob from '../pages/PostJob'
import EmployerDashboard from '../pages/EmployerDashboard'
import JobSeekerDashboard from '../pages/JobSeekerDashboard'
import AdminDashboard from '../pages/AdminDashboard'

function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, user } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user?.role)) return <Navigate to="/" replace />
  return children
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/jobs/:id" element={<JobDetails />} />

      <Route path="/post-job" element={
        <ProtectedRoute roles={['employer', 'admin']}>
          <PostJob />
        </ProtectedRoute>
      } />

      <Route path="/employer/dashboard" element={
        <ProtectedRoute roles={['employer']}>
          <EmployerDashboard />
        </ProtectedRoute>
      } />

      <Route path="/dashboard" element={
        <ProtectedRoute roles={['jobseeker']}>
          <JobSeekerDashboard />
        </ProtectedRoute>
      } />

      <Route path="/admin" element={
        <ProtectedRoute roles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
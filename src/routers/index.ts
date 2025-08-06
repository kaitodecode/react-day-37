import { createBrowserRouter } from 'react-router-dom'
import LoginPage from '../features/login'
import AppLayout from '../layouts/app'
import DashboardPage from '../features/dashboard'
import UsersPage from '../features/users'
import StudentsPage from '../features/students'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: LoginPage,
  },
  {
    path: '/app',
    Component: AppLayout,
    children: [
      {
        path: '/app/dashboard',
        Component: DashboardPage,
      },
      {
        path: '/app/users',
        Component: UsersPage,
      },
      {
        path: '/app/students',
        Component: StudentsPage,
      },
    ]
  }

])
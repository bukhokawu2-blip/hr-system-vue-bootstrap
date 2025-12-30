import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'

// Employee
import EmployeeLayout from '../layouts/EmployeeLayout.vue'
import EmployeeDashboard from '../views/employee/EmployeeDashboard.vue'
import Attendance from '../views/employee/Attendance.vue'
import LeaveRequest from '../views/employee/LeaveRequest.vue'
import Performance from '../views/employee/Performance.vue'

// HR
import AttendanceHistory from '../views/hr/AttendanceHistory.vue'
import HRLayout from '../layouts/HRLayout.vue'
import HRDashboard from '../views/hr/HRDashboard.vue'
import Employees from '../views/hr/Employees.vue'
import LeaveManagement from '../views/hr/LeaveManagement.vue'
import Payroll from '../views/hr/Payroll.vue'
import PerformanceReview from '../views/hr/PerformanceReview.vue'

const routes = [
  { path: '/', component: Login },

  {
    path: '/employee',
    component: EmployeeLayout,
    children: [
      { path: 'dashboard', component: EmployeeDashboard },
      { path: 'attendance', component: Attendance },
      { path: 'leave', component: LeaveRequest },
      { path: 'performance', component: Performance }
    ]
  },

  {
    path: '/hr',
    component: HRLayout,
    children: [
      { path: 'dashboard', component: HRDashboard },
      { path: 'employees', component: Employees },
      { path: 'leave', component: LeaveManagement },
      { path: 'payroll', component: Payroll },
      { path: 'performance', component: PerformanceReview },
      { path: 'attendance', component: AttendanceHistory }
    ]
  }
]

export default createRouter({
  history: createWebHistory(),
  routes
})

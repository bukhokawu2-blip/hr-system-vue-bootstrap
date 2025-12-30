<template>
  <div class="border-end bg-light" style="width: 230px; min-height: 100vh;">
    <ul class="list-group list-group-flush">
      <li class="list-group-item">
        <router-link to="/hr/dashboard">Dashboard</router-link>
      </li>
      <li class="list-group-item">
        <router-link to="/hr/employees">Employees</router-link>
      </li>
      <li class="list-group-item">
        <router-link to="/hr/leave">Leave Management</router-link>
      </li>
      <li class="list-group-item">
        <router-link to="/hr/attendance">Employee Attendance</router-link>
      </li>
      <li class="list-group-item">
        <router-link to="/hr/payroll">Payroll</router-link>
      </li>
      <li class="list-group-item">
        <router-link to="/hr/performance">Performance Review</router-link>
      </li>
    </ul>
  </div>
</template>

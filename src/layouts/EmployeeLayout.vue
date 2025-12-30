<template>
  <div>
    <!-- TOP NAVBAR -->
    <nav class="navbar navbar-dark px-4" style="background-color:#0d1b2a;">
      <span class="navbar-brand">Employee Portal</span>

      <button class="btn btn-outline-light btn-sm" @click="logout">
        Logout
      </button>
    </nav>

    <div class="d-flex">
      <!-- SIDEBAR -->
      <div class="border-end p-3"
     style="width: 220px; min-height: calc(100vh - 56px); background-color:#f8f9fa;">
        <ul class="nav flex-column">
          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/employee/dashboard">
              Dashboard
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/employee/attendance">
              Attendance
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link
              class="nav-link d-flex justify-content-between align-items-center"
              to="/employee/leave"
            >
              <span>Leave</span>

              <span
                v-if="pendingLeaveCount > 0"
                class="badge bg-warning"
              >
                {{ pendingLeaveCount }}
              </span>
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/employee/performance">
              Performance
            </router-link>
          </li>
        </ul>
      </div>

      <!-- MAIN CONTENT -->
      <div class="flex-grow-1 p-4">
        <router-view />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmployeeLayout',

  computed: {
    pendingLeaveCount() {
      const user = JSON.parse(localStorage.getItem('user'))
      const leaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []

      return leaves.filter(
        leave =>
          leave.employeeId === user.id &&
          leave.status === 'PENDING'
      ).length
    }
  },

  methods: {
    logout() {
      localStorage.removeItem('user')
      this.$router.push('/')
    }
  }
}
</script>

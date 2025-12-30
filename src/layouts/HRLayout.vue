<template>
  <div>
    <!-- TOP NAVBAR -->
    <nav class="navbar navbar-dark px-4" style="background-color:#0d1b2a;">
      <span class="navbar-brand">HR Management System</span>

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
            <router-link class="nav-link" to="/hr/dashboard">
              Dashboard
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/hr/employees">
              Employees
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/hr/attendance">
              Attendance
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link d-flex justify-content-between align-items-center" to="/hr/leave">
              <span>Leave Management</span>

              <span
                v-if="pendingLeavesCount > 0"
                class="badge bg-danger"
              >
                {{ pendingLeavesCount }}
              </span>
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/hr/payroll">
              Payroll
            </router-link>
          </li>

          <li class="nav-item mb-2">
            <router-link class="nav-link" to="/hr/performance">
              Performance Review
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
  name: 'HRLayout',

  computed: {
    pendingLeavesCount() {
      const leaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []

      return leaves.filter(
        leave => leave.status === 'PENDING'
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

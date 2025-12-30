<template>
  <div class="container-fluid">
    <h3>Employee Dashboard</h3>

    <div class="row mt-4">
      <!-- PENDING LEAVE CARD -->
      <div class="col-md-4">
        <div class="card text-center shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Pending Leave Requests</h6>
            <h1 class="text-warning">
              {{ pendingLeaveCount }}
            </h1>
          </div>
        </div>
      </div>

      <!-- PLACEHOLDER CARD -->
      <div class="col-md-4">
        <div class="card text-center shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Attendance This Month</h6>
            <h1>—</h1>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmployeeDashboard',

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
  }
}
</script>

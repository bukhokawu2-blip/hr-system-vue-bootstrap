<template>
  <div class="container-fluid">
    <h3>HR Dashboard</h3>

    <div class="row mt-4">
      <!-- PENDING LEAVES CARD -->
      <div class="col-md-4">
        <div class="card text-center shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Pending Leave Requests</h6>
            <h1 class="text-danger">
              {{ pendingLeavesCount }}
            </h1>
          </div>
        </div>
      </div>

      <!-- PLACEHOLDER CARD -->
      <div class="col-md-4">
        <div class="card text-center shadow-sm">
          <div class="card-body">
            <h6 class="text-muted">Total Employees</h6>
            <h1>15</h1>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HRDashboard',

  computed: {
    pendingLeavesCount() {
      const leaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []

      return leaves.filter(
        leave => leave.status === 'PENDING'
      ).length
    }
  }
}
</script>

<template>
  <div class="container-fluid">
    <h3>Leave Management</h3>

    <table class="table table-bordered mt-4">
      <thead class="table-dark">
        <tr>
          <th>Employee</th>
          <th>Start Date</th>
          <th>End Date</th>
          <th>Reason</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="(leave, index) in leaves" :key="index">
          <td>{{ leave.employeeName }}</td>
          <td>{{ leave.startDate }}</td>
          <td>{{ leave.endDate }}</td>
          <td>
            {{ leave.reason }}
            <div v-if="leave.hrReason" class="text-danger">
              HR Reason: {{ leave.hrReason }}
            </div>
          </td>
          <td>
            <span
              :class="{
                'badge bg-warning': leave.status === 'PENDING',
                'badge bg-success': leave.status === 'APPROVED',
                'badge bg-danger': leave.status === 'REJECTED'
              }"
            >
              {{ leave.status }}
            </span>
          </td>
          <td>
            <button
              class="btn btn-success btn-sm me-1"
              @click="approveLeave(index)"
            >
              Approve
            </button>

            <button
              class="btn btn-danger btn-sm"
              @click="rejectLeave(index)"
            >
              Reject
            </button>
          </td>
        </tr>

        <tr v-if="leaves.length === 0">
          <td colspan="6" class="text-center">
            No leave requests found.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'LeaveManagement',

  data() {
    return {
      leaves: []
    }
  },

  mounted() {
    this.loadLeaves()
  },

  methods: {
    loadLeaves() {
      // 🔑 HR MUST READ THE SAME KEY
      this.leaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []
    },

    approveLeave(index) {
      this.leaves[index].status = 'APPROVED'
      this.leaves[index].hrReason = ''

      this.save()
    },

    rejectLeave(index) {
      const reason = prompt('Reason for rejection:')

      if (!reason) return

      this.leaves[index].status = 'REJECTED'
      this.leaves[index].hrReason = reason

      this.save()
    },

    save() {
      localStorage.setItem(
        'leaveRequests',
        JSON.stringify(this.leaves)
      )
    }
  }
}
</script>

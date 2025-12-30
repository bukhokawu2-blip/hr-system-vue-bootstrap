<template>
  <div class="container-fluid">
    <h3>Leave Request</h3>

    <!-- LEAVE FORM -->
    <div class="card p-4 mt-3">
      <div class="row">
        <div class="col-md-6 mb-3">
          <label>Start Date</label>
          <input type="date" v-model="startDate" class="form-control" />
        </div>

        <div class="col-md-6 mb-3">
          <label>End Date</label>
          <input type="date" v-model="endDate" class="form-control" />
        </div>
      </div>

      <div class="mb-3">
        <label>Reason</label>
        <input type="text" v-model="reason" class="form-control" />
      </div>

      <button class="btn btn-primary" @click="submitLeave">
        Submit Leave Request
      </button>
    </div>

    <!-- LEAVE HISTORY -->
    <div class="card p-4 mt-4">
      <h5>My Leave History</h5>

      <table class="table table-bordered mt-3">
        <thead class="table-black">
          <tr>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
          </tr>
        </thead>
        
        <tbody>
          <tr v-for="(leave, index) in myLeaves" :key="index">
            <td>{{ leave.startDate }}</td>
            <td>{{ leave.endDate }}</td>
            <td>
              {{ leave.reason }}
              <span
                v-if="leave.hrReason"
                class="text-danger"
              >
                | HR Reason: {{ leave.hrReason }}
              </span>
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
          </tr>

          <tr v-if="myLeaves.length === 0">
            <td colspan="4" class="text-center">
              No leave requests submitted yet.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LeaveRequest',

  data() {
    return {
      startDate: '',
      endDate: '',
      reason: '',
      myLeaves: []
    }
  },

  mounted() {
    this.loadMyLeaves()
  },

  methods: {
    loadMyLeaves() {
      const user = JSON.parse(localStorage.getItem('user'))

      const allLeaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []

      // 🔑 FILTER BY LOGGED-IN EMPLOYEE
      this.myLeaves = allLeaves.filter(
        leave => leave.employeeId === user.id
      )
    },

    submitLeave() {
      const user = JSON.parse(localStorage.getItem('user'))

      const allLeaves =
        JSON.parse(localStorage.getItem('leaveRequests')) || []

      allLeaves.push({
        employeeId: user.id,
        employeeName: `${user.name} ${user.surname}`,
        startDate: this.startDate,
        endDate: this.endDate,
        reason: this.reason,
        status: 'PENDING',
        hrReason: ''
      })

      localStorage.setItem(
        'leaveRequests',
        JSON.stringify(allLeaves)
      )

      this.startDate = ''
      this.endDate = ''
      this.reason = ''

      this.loadMyLeaves()
    }
  }
}
</script>

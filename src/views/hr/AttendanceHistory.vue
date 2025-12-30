<template>
  <div class="container-fluid">
    <h3>Attendance Management</h3>

    <!-- CURRENTLY AT WORK -->
    <div class="card p-4 mt-3">
      <h5>Employees Currently At Work</h5>

      <ul v-if="clockedInEmployees.length">
        <li v-for="emp in clockedInEmployees" :key="emp.employeeId">
          {{ emp.employeeName }} ({{ emp.clockIn }})
        </li>
      </ul>

      <p v-else class="text-muted">
        No employees currently clocked in.
      </p>
    </div>

    <!-- ATTENDANCE HISTORY -->
    <div class="card p-4 mt-4">
      <h5>Attendance History</h5>

      <table class="table table-bordered mt-3">
        <thead class="table-black">
          <tr>
            <th>Employee</th>
            <th>Date</th>
            <th>Clock In</th>
            <th>Clock Out</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="(rec, index) in records" :key="index">
            <td>{{ rec.employeeName }}</td>
            <td>{{ rec.date }}</td>
            <td>{{ rec.clockIn }}</td>
            <td>{{ rec.clockOut || '-' }}</td>
            <td>
              <span
                :class="{
                  'badge bg-success': rec.status === 'CLOCKED_IN',
                  'badge bg-secondary': rec.status === 'CLOCKED_OUT'
                }"
              >
                {{ rec.status }}
              </span>
            </td>
          </tr>

          <tr v-if="records.length === 0">
            <td colspan="5" class="text-center">
              No attendance records found.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AttendanceHistory',

  data() {
    return {
      records: []
    }
  },

  mounted() {
    this.loadRecords()
  },

  computed: {
    clockedInEmployees() {
      return this.records.filter(
        r => r.status === 'CLOCKED_IN'
      )
    }
  },

  methods: {
    loadRecords() {
      this.records =
        JSON.parse(localStorage.getItem('attendanceRecords')) || []
    }
  }
}
</script>

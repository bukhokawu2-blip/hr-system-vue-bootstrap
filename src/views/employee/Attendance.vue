<template>
  <div class="card shadow-sm">
  <div class="card-body text-center">
    <h5 class="mb-3">Attendance</h5>

    <button
      class="btn btn-success me-2"
      @click="clockIn"
      :disabled="hasClockedIn"
    >
      Clock In
    </button>

    <button
      class="btn btn-danger"
      @click="clockOut"
      :disabled="!hasClockedIn || hasClockedOut"
    >
      Clock Out
    </button>

    <p class="mt-3 text-muted">
      {{ statusMessage }}
    </p>
  </div>
</div>
</template>

<script>
export default {
  data() {
    return {
      todayAttendance: null
    }
  },

  computed: {
    hasClockedIn() {
      return this.todayAttendance !== null
    },
    hasClockedOut() {
      return this.todayAttendance?.clockOut !== null
    },
    statusMessage() {
      if (!this.todayAttendance) return 'Not clocked in yet'
      if (this.todayAttendance && !this.todayAttendance.clockOut)
        return 'Clocked in – remember to clock out'
      return 'Attendance completed for today'
    }
  },

  methods: {
    loadTodayAttendance() {
      const user = JSON.parse(localStorage.getItem('user'))
      const records =
        JSON.parse(localStorage.getItem('attendanceRecords')) || []

      const today = new Date().toISOString().slice(0, 10)

      this.todayAttendance = records.find(
        r =>
          r.employeeId === user.id &&
          r.date === today
      ) || null
    },

    clockIn() {
      const user = JSON.parse(localStorage.getItem('user'))
      const records =
        JSON.parse(localStorage.getItem('attendanceRecords')) || []

      const today = new Date().toISOString().slice(0, 10)
      const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })

      const existing = records.find(
        r =>
          r.employeeId === user.id &&
          r.date === today
      )

      if (existing) return

      records.push({
        employeeId: user.id,
        employeeName: user.name + ' ' + user.surname,
        date: today,
        clockIn: time,
        clockOut: null,
        status: 'CLOCKED_IN'
      })

      localStorage.setItem(
        'attendanceRecords',
        JSON.stringify(records)
      )

      this.loadTodayAttendance() // 🔥 THIS IS THE FIX
    },

    clockOut() {
      const user = JSON.parse(localStorage.getItem('user'))
      const records =
        JSON.parse(localStorage.getItem('attendanceRecords')) || []

      const today = new Date().toISOString().slice(0, 10)
      const time = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
      })

      const record = records.find(
        r =>
          r.employeeId === user.id &&
          r.date === today
      )

      if (!record || record.clockOut) return

      record.clockOut = time
      record.status = 'CLOCKED_OUT'

      localStorage.setItem(
        'attendanceRecords',
        JSON.stringify(records)
      )

      this.loadTodayAttendance() 
    }
  },

  mounted() {
    this.loadTodayAttendance()
  }
}
</script>

<template>
  <div class="container mt-4">
    <div class="card shadow-sm">
      <div class="card-header bg-dark text-white">
        <strong>Payroll</strong>
      </div>

      <div class="card-body p-0">
        <table class="table table-striped table-hover mb-0">
          <thead class="table-dark">
            <tr>
              <th>Employee</th>
              <th>Department</th>
              <th>Total Hours Worked</th>
              <th>Hourly Rate</th>
              <th>Gross Pay</th>
              <th>Tax</th>
              <th>Net Pay</th>
              <th>Payslip</th>
            </tr>
          </thead>

          <tbody>
            <tr v-if="payroll.length === 0">
              <td colspan="8" class="text-center py-4">
                No payroll data available
              </td>
            </tr>

            <tr v-for="p in payroll" :key="p.id">
              <td>{{ p.name }} {{ p.surname }}</td>
              <td>{{ p.department }}</td>
              <td>{{ p.totalHours.toFixed(2) }}</td>
              <td>R{{ p.hourlyRate.toFixed(2) }}</td>
              <td>R{{ p.grossPay.toFixed(2) }}</td>
              <td>R{{ p.tax.toFixed(2) }}</td>
              <td class="fw-bold">
                R{{ p.netPay.toFixed(2) }}
              </td>
              <td>
                <button
                  class="btn btn-sm btn-outline-primary"
                  @click="openPayslip(p)"
                >
                  View
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- PAYSLIP MODAL -->
    <div
      class="modal fade show"
      v-if="selectedPayslip"
      style="display:block; background:rgba(0,0,0,0.5)"
    >
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content">
          <div class="modal-header bg-dark text-white">
            <h5 class="modal-title">Digital Payslip</h5>
            <button class="btn-close btn-close-white" @click="closePayslip"></button>
          </div>

          <div class="modal-body">
            <p><strong>Employee:</strong> {{ selectedPayslip.name }} {{ selectedPayslip.surname }}</p>
            <p><strong>Department:</strong> {{ selectedPayslip.department }}</p>
            <hr />
            <p><strong>Total Hours Worked:</strong> {{ selectedPayslip.totalHours.toFixed(2) }}</p>
            <p><strong>Hourly Rate:</strong> R{{ selectedPayslip.hourlyRate.toFixed(2) }}</p>
            <hr />
            <p><strong>Gross Pay:</strong> R{{ selectedPayslip.grossPay.toFixed(2) }}</p>
            <p><strong>Tax (18%):</strong> R{{ selectedPayslip.tax.toFixed(2) }}</p>
            <p class="fw-bold">
              <strong>Net Pay:</strong> R{{ selectedPayslip.netPay.toFixed(2) }}
            </p>
          </div>

          <div class="modal-footer">
            <button class="btn btn-secondary" @click="closePayslip">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
export default {
  name: 'Payroll',

  data() {
    return {
      employees: [],
      attendanceRecords: [],
      payroll: [],
      selectedPayslip: null
    }
  },

  methods: {
    calculatePayroll() {
      this.payroll = []

      this.employees.forEach(emp => {
        const records = this.attendanceRecords.filter(
          r =>
            r.employeeId === emp.id &&
            r.clockIn &&
            r.clockOut
        )

        let totalMinutes = 0

        records.forEach(r => {
          const inTime = new Date(`${r.date} ${r.clockIn}`)
          const outTime = new Date(`${r.date} ${r.clockOut}`)
          const diffMinutes = (outTime - inTime) / 1000 / 60
          totalMinutes += diffMinutes
        })

        const totalHours = totalMinutes / 60
        const hourlyRate = emp.salary / 160
        const grossPay = totalHours * hourlyRate
        const tax = grossPay * 0.18
        const netPay = grossPay - tax

        this.payroll.push({
          ...emp,
          totalHours,
          hourlyRate,
          grossPay,
          tax,
          netPay
        })
      })
    },

    openPayslip(p) {
      this.selectedPayslip = p
    },

    closePayslip() {
      this.selectedPayslip = null
    }
  },

  mounted() {
    this.employees =
      JSON.parse(localStorage.getItem('employees')) || []

    this.attendanceRecords =
      JSON.parse(localStorage.getItem('attendanceRecords')) || []

    this.calculatePayroll()
  }
}
</script>

<style scoped>
table th,
table td {
  vertical-align: middle;
  font-size: 0.9rem;
}
</style>

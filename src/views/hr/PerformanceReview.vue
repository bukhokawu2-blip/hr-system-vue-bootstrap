<template>
  <div class="container-fluid">
    <h3>Performance Review</h3>

    <div class="card p-4 mt-3">
      <div class="mb-3">
        <label class="form-label">Select Employee</label>
        <select v-model="selectedEmployeeId" class="form-select">
          <option disabled value="">-- Select Employee --</option>
          <option
            v-for="emp in employees"
            :key="emp.id"
            :value="emp.id"
          >
            {{ emp.name }} {{ emp.surname }}
          </option>
        </select>
      </div>

      <div v-if="selectedEmployeeId">
        <div class="row">
          <div class="col-md-6 mb-3">
            <label>Teamwork (1–5)</label>
            <input type="number" v-model.number="ratings.teamwork" min="1" max="5" class="form-control" />
          </div>

          <div class="col-md-6 mb-3">
            <label>Communication (1–5)</label>
            <input type="number" v-model.number="ratings.communication" min="1" max="5" class="form-control" />
          </div>

          <div class="col-md-6 mb-3">
            <label>Punctuality (1–5)</label>
            <input type="number" v-model.number="ratings.punctuality" min="1" max="5" class="form-control" />
          </div>

          <div class="col-md-6 mb-3">
            <label>Productivity (1–5)</label>
            <input type="number" v-model.number="ratings.productivity" min="1" max="5" class="form-control" />
          </div>
        </div>

        <div class="mb-3">
          <label>HR Comment</label>
          <textarea
            class="form-control"
            rows="3"
            v-model="comment"
          ></textarea>
        </div>

        <button class="btn btn-primary" @click="submitReview">
          Send Performance Review
        </button>

        <p v-if="success" class="text-success mt-3">
          Performance review sent to employee ✔
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { employees } from '../../data/dummyData'

export default {
  name: 'PerformanceReview',

  data() {
    return {
      employees,
      selectedEmployeeId: '',
      ratings: {
        teamwork: 3,
        communication: 3,
        punctuality: 3,
        productivity: 3
      },
      comment: '',
      success: false
    }
  },

  methods: {
    submitReview() {
      const employee = this.employees.find(
        e => e.id === this.selectedEmployeeId
      )

      const feedback =
        JSON.parse(
          localStorage.getItem('performanceFeedback')
        ) || []

      feedback.push({
        employeeId: employee.id,
        employeeName: `${employee.name} ${employee.surname}`,
        ratings: { ...this.ratings },
        comment: this.comment,
        date: new Date().toLocaleDateString()
      })

      localStorage.setItem(
        'performanceFeedback',
        JSON.stringify(feedback)
      )

      this.success = true
      this.comment = ''
    }
  }
}
</script>

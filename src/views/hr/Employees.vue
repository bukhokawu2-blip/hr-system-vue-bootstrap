<template>
  <div class="container-fluid">
    <h3>Employee Records</h3>

    <div class="row mt-4">
      <!-- EMPLOYEE TABLE -->
      <div class="col-md-7">
        <div class="card p-3">
          <table class="table table-hover">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Name</th>
                <th>Department</th>
                <th>Salary (R)</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              <tr
                v-for="emp in employees"
                :key="emp.id"
              >
                <td>{{ emp.id }}</td>
                <td>{{ emp.name }} {{ emp.surname }}</td>
                <td>{{ emp.department }}</td>
                <td>{{ emp.salary }}</td>
                <td>
                  <button
                    class="btn btn-sm btn-primary"
                    @click="viewDetails(emp)"
                  >
                    View
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- EMPLOYEE DETAILS -->
      <div class="col-md-5" v-if="selectedEmployee">
        <div class="card p-4">
          <h5>Employee Details</h5>
          <hr />

          <p><strong>Name:</strong> {{ selectedEmployee.name }} {{ selectedEmployee.surname }}</p>
          <p><strong>Email:</strong> {{ selectedEmployee.email }}</p>
          <p><strong>Department:</strong> {{ selectedEmployee.department }}</p>
          <p><strong>Salary:</strong> R{{ selectedEmployee.salary }}</p>

          <h6 class="mt-3">Employment History</h6>
          <p><strong>Start Date:</strong> {{ selectedEmployee.employmentHistory.startDate }}</p>
          <p><strong>Employment Type:</strong> {{ selectedEmployee.employmentHistory.employmentType }}</p>
          <p><strong>Position:</strong> {{ selectedEmployee.employmentHistory.position }}</p>
          <p>
            <strong>Status:</strong>
            <span class="badge bg-success">
              {{ selectedEmployee.employmentHistory.status }}
            </span>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { employees } from '../../data/dummyData'

export default {
  name: 'Employees',

  data() {
    return {
      employees,
      selectedEmployee: null
    }
  },

  methods: {
    viewDetails(emp) {
      this.selectedEmployee = emp
    }
  }
}
</script>

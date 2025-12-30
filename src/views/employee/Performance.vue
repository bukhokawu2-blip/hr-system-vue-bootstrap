<template>
  <div class="container-fluid">
    <h3>My Performance Reviews</h3>

    <div v-if="reviews.length === 0" class="alert alert-info mt-3">
      No performance feedback received yet.
    </div>

    <div
      v-for="(rev, index) in reviews"
      :key="index"
      class="card p-4 mt-3"
    >
      <div class="row align-items-center">
        <!-- SCORES -->
        <div class="col-md-8">
          <p><strong>Date:</strong> {{ rev.date }}</p>

          <ul class="list-unstyled">
            <li>Teamwork: {{ rev.ratings.teamwork }}/5</li>
            <li>Communication: {{ rev.ratings.communication }}/5</li>
            <li>Punctuality: {{ rev.ratings.punctuality }}/5</li>
            <li>Productivity: {{ rev.ratings.productivity }}/5</li>
          </ul>

          <p><strong>HR Comment:</strong></p>
          <p class="text-muted">{{ rev.comment }}</p>
        </div>

        <!-- PIE CHART -->
        <div class="col-md-4 text-center">
          <canvas :id="'chart-' + index" width="150" height="150"></canvas>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Chart, PieController, ArcElement, Tooltip, Legend } from 'chart.js'

Chart.register(PieController, ArcElement, Tooltip, Legend)

export default {
  name: 'EmployeePerformance',

  data() {
    return {
      reviews: []
    }
  },

  mounted() {
    const user = JSON.parse(localStorage.getItem('user'))

    const allFeedback =
      JSON.parse(localStorage.getItem('performanceFeedback')) || []

    this.reviews = allFeedback.filter(
      f => f.employeeId === user.id
    )

    this.$nextTick(() => {
      this.renderCharts()
    })
  },

  methods: {
    renderCharts() {
      this.reviews.forEach((rev, index) => {
        const ctx = document
          .getElementById(`chart-${index}`)
          .getContext('2d')

        new Chart(ctx, {
          type: 'pie',
          data: {
            labels: [
              'Teamwork',
              'Communication',
              'Punctuality',
              'Productivity'
            ],
            datasets: [
              {
                data: [
                  rev.ratings.teamwork,
                  rev.ratings.communication,
                  rev.ratings.punctuality,
                  rev.ratings.productivity
                ],
                backgroundColor: [
                  '#0d6efd',
                  '#198754',
                  '#ffc107',
                  '#dc3545'
                ]
              }
            ]
          },
          options: {
            responsive: false,
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  boxWidth: 10,
                  font: {
                    size: 9
                  }
                }
              }
            }
          }
        })
      })
    }
  }
}
</script>

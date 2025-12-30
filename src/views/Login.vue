<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-4">

        <!-- CARD START -->
        <div class="card p-4">
          <h3 class="text-center fw-bold mb-1">
            HR Management System
          </h3>
          <p class="text-center text-muted mb-4">
            Secure Employee Portal
          </p>

          <form @submit.prevent="login">
            <input
              type="email"
              class="form-control mb-3"
              placeholder="Email"
              v-model="email"
              required
            />

            <input
              type="password"
              class="form-control mb-3"
              placeholder="Password"
              v-model="password"
              required
            />

            <button class="btn btn-primary w-100">
              Login
            </button>

            <p v-if="error" class="text-danger text-center mt-3">
              Invalid login details
            </p>
          </form>
        </div>
        <!-- CARD END -->

      </div>
    </div>
  </div>
</template>


<script>
import { users } from '../data/dummyData'

export default {
  data() {
    return {
      email: '',
      password: '',
      error: false
    }
  },
  methods: {
    login() {
      const user = users.find(
        u => u.email === this.email && u.password === this.password
      )

      if (!user) {
        this.error = true
        return
      }

      localStorage.setItem('user', JSON.stringify(user))

      if (user.role === 'employee') {
        this.$router.push('/employee/dashboard')
      } else {
        this.$router.push('/hr/dashboard')
      }
    }
  }
}
</script>

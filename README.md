# HR Management System (Vue + Bootstrap)

## 📌 Project Overview
This project is a simple HR Management System developed using **Vue 3**, **Vite**, and **Bootstrap**.  
The system is designed to support both **HR users** and **Employees**, each with their own dashboards and functionality.

The application focuses on:
- Attendance tracking
- Leave management
- Performance monitoring
- Automated payroll calculations
- Digital payslip generation

The system uses **localStorage** to store data, ensuring simplicity and stability without a backend.

---

## 👥 User Roles

### 1️⃣ Employee
Employees can:
- Log in using their credentials
- Clock in and clock out (attendance tracking)
- Submit leave requests
- View leave history and status updates
- View performance feedback from HR

---

### 2️⃣ HR
HR users can:
- View employee details in a table format
- Track employee attendance records
- Review and manage leave requests (Approve / Reject with reason)
- View employee performance and provide feedback
- Calculate payroll automatically based on attendance
- Generate digital payslips

---

## 🕒 Attendance Management
- Employees can clock in and clock out once per day
- Attendance records are timestamped
- HR can view attendance history and track employees currently at work
- Attendance data is used directly in payroll calculations

---

## 💰 Payroll & Payslips
Payroll is calculated automatically using:
- Hours worked (derived from attendance)
- Hourly rate (salary ÷ 160 hours)

Each payslip includes:
- Employee information
- Days worked
- Gross pay
- Tax deductions
- Net pay

---

## 📊 Performance Management
- Performance is tracked across four areas
- HR can submit feedback comments
- Employees can view their performance feedback
- Performance is visualised using charts for clarity

---

## 🛠️ Technologies Used
- Vue 3
- Vite
- Bootstrap 5
- Chart.js
- LocalStorage

---

## ▶️ How to Run the Project

```bash
npm install
npm run dev

📁 Project Structure
src/
 ├── assets/
 ├── components/
 ├── views/
 │   ├── employee/
 │   ├── hr/
 ├── router/
 ├── store/
 └── main.js

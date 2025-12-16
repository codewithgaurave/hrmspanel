// src/routes/EmployeeRoutes.jsx
import { lazy } from "react";

const EmployeeDashboard = lazy(() => import("../employee/EmployeeDashboard"));
const MyTasks = lazy(() => import("../employee/MyTasks"));
const EmployeeAttendance = lazy(() => import("../employee/EmployeeAttendance"));
const Payroll = lazy(() => import("../pages/Payroll"));
const Reports = lazy(() => import("../pages/Reports"));

//  Then use them in routes
const routes = [
    { path: "/dashboard", component: EmployeeDashboard, name: "Dashboard", icon: "📊" },
    { path: "/my-tasks", component: MyTasks, name: "My Tasks", icon: "📊" },
    { path: "/attendance", component: EmployeeAttendance, name: "Attendance", icon: "📋" },
  { path: "/payroll", component: Payroll, name: "Payroll", icon: "💰" },
  { path: "/reports", component: Reports, name: "Reports", icon: "📈" },
];

export default routes;

// src/routes/TeamLeaderRoutes.jsx
import { lazy } from "react";
import TeamTasks from "../team-leader/TeamTasks";
import TeamLeaderAttendance from "../team-leader/TeamLeaderAttendance";

const TeamLeaderDashboard = lazy(() => import("../team-leader/TeamLeaderDashboard"));
const Reports = lazy(() => import("../pages/Reports"));

const routes = [
  { path: "/dashboard", component: TeamLeaderDashboard, name: "Dashboard", icon: "📊" },
  { path: "/team-tasks", component: TeamTasks, name: "Manage Tasks", icon: "📊" },
  { path: "/attendance", component: TeamLeaderAttendance, name: "Attendance", icon: "📋" },
  { path: "/reports", component: Reports, name: "Reports", icon: "📈" },
];

export default routes;
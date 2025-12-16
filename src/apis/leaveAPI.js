// src/apis/leaveAPI.js
import axios from "axios";
import apiRoutes from "../contants/api";

const getAuthHeader = () => {
  const token = localStorage.getItem("hrms-token");
  return {
    Authorization: `Bearer ${token}`,
  };
};

const leaveAPI = {
  // Employee creates leave
  create: (data) =>
    axios.post(`${apiRoutes.leaves}`, data, {
      headers: getAuthHeader(),
    }),

  // Get all leaves (HR only)
  getAll: (params = {}) =>
    axios.get(`${apiRoutes.leaves}`, {
      params,
      headers: getAuthHeader(),
    }),

  // Get leaves of self + team members with filters
  getMyAndTeamLeaves: (params = {}) =>
    axios.get(`${apiRoutes.leaves}/my-teams-leaves`, {
      params: {
        status: params.status || "",
        leaveType: params.leaveType || "",
        employeeId: params.employeeId || "",
        startDate: params.startDate || "",
        endDate: params.endDate || "",
        sortBy: params.sortBy || "createdAt",
        sortOrder: params.sortOrder || "desc",
        page: params.page || 1,
        limit: params.limit || 10,
      },
      headers: getAuthHeader(),
    }),

  // Get leaves of self + team members without filters
  getMyAndTeamLeavesWithoutFilters: () =>
    axios.get(`${apiRoutes.leaves}/team/without-filters`, {
      headers: getAuthHeader(),
    }),

  // Get leaves of current employee
  getMyLeaves: () =>
    axios.get(`${apiRoutes.leaves}/my-leaves`, {
      headers: getAuthHeader(),
    }),
    
  // Get leaves of current employee
  getMyLeaves: () =>
    axios.get(`${apiRoutes.leaves}/my-leaves`, {
      headers: getAuthHeader(),
    }),

  // Get single leave by ID
  getById: (id) =>
    axios.get(`${apiRoutes.leaves}/${id}`, {
      headers: getAuthHeader(),
    }),

  // HR approves/rejects leave
  updateStatus: (id, status) =>
    axios.put(
      `${apiRoutes.leaves}/${id}/status`,
      { status },
      { headers: getAuthHeader() }
    ),

  // Employee cancels leave
  cancel: (id) =>
    axios.delete(`${apiRoutes.leaves}/${id}`, {
      headers: getAuthHeader(),
    }),

  // Get available leave types for employee
  getAvailableLeaveTypes: () =>
    axios.get(`${apiRoutes.leaves}/available-types`, {
      headers: getAuthHeader(),
    }),

  // Get leave balance for current employee
  getLeaveBalance: (year) =>
    axios.get(`${apiRoutes.leaves}/balance`, {
      params: { year },
      headers: getAuthHeader(),
    }),

  // Get leave balance for specific employee (HR only)
  getEmployeeLeaveBalance: (employeeId, year) =>
    axios.get(`${apiRoutes.leaves}/balance/${employeeId}`, {
      params: { year },
      headers: getAuthHeader(),
    }),
};

export default leaveAPI;
# Attendance Components Documentation

## Overview
Created comprehensive attendance management components for Employee and Team Leader roles with separate specialized views for each role.

---

## Components Created

### 1. **EmployeeAttendance.jsx** (`src/employee/EmployeeAttendance.jsx`)

#### Features:
- **Today's Status Card**: Display punch in/out times and current attendance status
- **Quick Actions**: Punch In/Out buttons with location-based validation
- **Monthly Summary**: Present, Late, Absent, and attendance percentage
- **Attendance Records**: Filterable list/grid view of attendance records
- **Filters**: Status, Date Range filtering
- **Location Services**: Real-time location tracking with accuracy display
- **Multiple Views**: List and Grid view modes for records

#### Key Functions:
- `handlePunchIn()` - Punch in with location validation
- `handlePunchOut()` - Punch out with location validation
- `fetchTodayAttendance()` - Get today's attendance record
- `fetchRecords()` - Get filtered attendance records
- `fetchSummary()` - Get monthly summary statistics

#### Data States:
- `todayAttendance` - Current day attendance record
- `attendanceRecords` - Filtered attendance history
- `attendanceSummary` - Monthly statistics
- `currentLocation` - GPS location with accuracy

---

### 2. **TeamLeaderAttendance.jsx** (`src/team-leader/TeamLeaderAttendance.jsx`)

#### Features:
- **Dual Tab View**:
  - **My Attendance Tab**: Team leader's personal attendance (same as Employee)
  - **Team Attendance Tab**: View all team members' attendance records
- **Today's Status Card**: Team leader's own punch in/out times
- **Quick Actions**: Team leader can punch in/out for themselves
- **Monthly Summary**: Team leader's personal attendance summary
- **Team Records Management**: 
  - Search employees by name or ID
  - Filter team attendance by status and date range
  - View employee details (name, ID, department)
- **Multiple Views**: List and Grid view modes
- **Location Services**: Same as employee component

#### Key Functions:
- `handlePunchIn()` - Team leader's punch in
- `handlePunchOut()` - Team leader's punch out
- `fetchMyAttendance()` - Get team leader's attendance
- `fetchTeamAttendance()` - Get team members' attendance
- `fetchTodayAttendance()` - Get team leader's today's record
- `fetchSummary()` - Get team leader's monthly summary

#### Data States:
- `todayAttendance` - Team leader's current day attendance
- `myAttendanceRecords` - Team leader's attendance history
- `teamAttendanceRecords` - Team members' attendance
- `attendanceSummary` - Team leader's monthly statistics
- `activeTab` - "myAttendance" or "teamAttendance"

---

## Routes Updated

### Employee Routes (`src/routes/EmployeeRoutes.jsx`)
```javascript
{ path: "/attendance", component: EmployeeAttendance, name: "Attendance", icon: "📋" }
```

### Team Leader Routes (`src/routes/TeamLeaderRoutes.jsx`)
```javascript
{ path: "/attendance", component: TeamLeaderAttendance, name: "Attendance", icon: "📋" }
```

---

## API Integration

### APIs Used:

1. **Punch In/Out**
   - `attendanceAPI.punchIn(coordinates)` - Record punch in
   - `attendanceAPI.punchOut(coordinates)` - Record punch out

2. **Get Records**
   - `attendanceAPI.getTodayAttendance()` - Today's attendance
   - `attendanceAPI.getMyAttendance(params)` - My attendance records
   - `attendanceAPI.getAttendance(params)` - All attendance (for team leaders)

3. **Get Summary**
   - `attendanceAPI.getAttendanceSummary()` - Monthly summary

---

## UI Features

### Common Features (Both Components):
- **Theme Integration**: Uses ThemeContext for colors
- **Responsive Design**: Mobile, Tablet, and Desktop views
- **Error/Success Messages**: Toast-like notifications
- **Loading States**: Skeleton loaders and spinning indicators
- **Status Badges**: Color-coded status display
  - Green: Present
  - Yellow: Late
  - Orange: Early Departure
  - Blue: Half Day
  - Red: Absent
  - Purple: On Leave
- **Location Indicator**: Shows current location and accuracy
- **Multiple View Modes**: List view (table) and Grid view (cards)

### Filter Options:
**Employee:**
- Status
- Start Date
- End Date

**Team Leader (Additional):**
- Search Employee (by name/ID)
- Same filters as Employee for Team view

### Display Information:
- **Date**: Formatted date with day of week
- **Punch Times**: 12-hour format
- **Work Hours**: Decimal format (e.g., 8.50h)
- **Overtime Hours**: Highlighted in green
- **Location Status**: In Office / Outside Office indicator

---

## Component Structure

### EmployeeAttendance
```
EmployeeAttendance
├── Header with refresh & location buttons
├── Messages (error/success)
├── Location Display
├── Quick Action Cards (3 columns)
│   ├── Today's Status
│   ├── Punch In/Out Actions
│   └── Monthly Summary
└── Records Section
    ├── Filters
    └── List/Grid View
```

### TeamLeaderAttendance
```
TeamLeaderAttendance
├── Header with refresh & location buttons
├── Messages (error/success)
├── Location Display
├── Quick Action Cards (same as Employee)
├── Main Content with Tabs
│   ├── My Attendance Tab
│   │   ├── Filters (Status, Dates)
│   │   └── Records View
│   └── Team Attendance Tab
│       ├── Filters (Search, Status, Dates)
│       └── Records View (with employee info)
└── View Mode Toggle (List/Grid)
```

---

## Reusable Components & Utilities Used

1. **Theme Context** (`useTheme`) - For consistent styling
2. **Location Utilities** (`getCurrentLocation`) - For GPS tracking
3. **Attendance API** - Centralized API calls
4. **Lucide Icons** - For consistent icon usage:
   - Clock, MapPin, Calendar, Users, CheckCircle, AlertCircle, etc.

---

## Key Differences Between Components

| Feature | Employee | Team Leader |
|---------|----------|-------------|
| **My Attendance** | ✓ | ✓ |
| **Team Attendance** | ✗ | ✓ |
| **Punch In/Out** | ✓ | ✓ |
| **Employee Search** | ✗ | ✓ |
| **Tabs** | Single View | Dual Tabs |
| **Department Display** | ✗ | ✓ (Team view) |

---

## State Management

### EmployeeAttendance State Flow:
1. User opens component → Fetch location, today's data, summary
2. User changes filters → Re-fetch records with new filters
3. User clicks Punch In/Out → Get location → Call API → Update state
4. Show success/error messages for 5 seconds → Auto clear

### TeamLeaderAttendance State Flow:
1. User opens component → Same initialization as Employee
2. User switches tabs → Fetch appropriate data (my or team)
3. User changes filters → Re-fetch based on active tab
4. Same punch in/out flow as Employee for personal attendance

---

## Error Handling

- **Location Errors**: Display user-friendly messages
- **API Errors**: Show error notifications with auto-dismiss
- **Validation**: Disable buttons based on state (already punched in/out)
- **Loading States**: Show spinners during data fetch

---

## Future Enhancements

1. **Analytics Dashboard**: Charts for attendance trends
2. **Export Functionality**: Download attendance records as CSV/PDF
3. **Batch Operations**: Team leaders can approve/reject attendance
4. **Notifications**: Real-time alerts for team member attendance
5. **Mobile App Integration**: Better mobile experience
6. **Calendar View**: Visual calendar representation
7. **Advanced Filters**: Department, Designation, Office Location
8. **Attendance Approval Workflow**: Manager approval system

---

## File Changes Summary

| File | Change | Type |
|------|--------|------|
| `src/employee/EmployeeAttendance.jsx` | Created | New |
| `src/team-leader/TeamLeaderAttendance.jsx` | Created | New |
| `src/routes/EmployeeRoutes.jsx` | Updated | Import + Route |
| `src/routes/TeamLeaderRoutes.jsx` | Updated | Import + Route |
| `src/apis/attendanceAPI.js` | Fixed | URL typo fix |

---

## Usage

### For Employees:
- Navigate to `/attendance` route
- View today's attendance status
- Punch in/out with location validation
- Filter and view attendance history

### For Team Leaders:
- Navigate to `/attendance` route
- View personal attendance in "My Attendance" tab
- Switch to "Team Attendance" tab to view team members' records
- Search, filter, and analyze team attendance
- Punch in/out like regular employees

---

## Testing Checklist

- [ ] Employee Attendance - Punch In/Out functionality
- [ ] Employee Attendance - Record filtering
- [ ] Employee Attendance - View mode switching
- [ ] Team Leader - My Attendance tab
- [ ] Team Leader - Team Attendance tab
- [ ] Team Leader - Employee search
- [ ] Location services integration
- [ ] Error message display
- [ ] Success notifications
- [ ] Responsive design (mobile, tablet, desktop)
- [ ] Theme colors applied correctly
- [ ] Filter state management

---

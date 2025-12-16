# Attendance Components - Quick Developer Guide

## Files Created/Modified

```
src/
├── employee/
│   └── EmployeeAttendance.jsx          [NEW] - Employee attendance component
├── team-leader/
│   └── TeamLeaderAttendance.jsx        [NEW] - Team leader attendance component
├── routes/
│   ├── EmployeeRoutes.jsx              [MODIFIED] - Added EmployeeAttendance route
│   └── TeamLeaderRoutes.jsx            [MODIFIED] - Added TeamLeaderAttendance route
└── apis/
    └── attendanceAPI.js                [MODIFIED] - Fixed URL typo
```

---

## Component Imports

### EmployeeAttendance
```javascript
import EmployeeAttendance from "../employee/EmployeeAttendance";
```

### TeamLeaderAttendance
```javascript
import TeamLeaderAttendance from "../team-leader/TeamLeaderAttendance";
```

---

## Navigation Routes

### Employee Navigation
```javascript
// Route: /attendance
<Navigate to="/attendance" /> // Leads to EmployeeAttendance
```

### Team Leader Navigation
```javascript
// Route: /attendance
<Navigate to="/attendance" /> // Leads to TeamLeaderAttendance
```

---

## Key Props & States

### EmployeeAttendance Props
- None required (uses useTheme hook and attendanceAPI)

### TeamLeaderAttendance Props
- None required (uses useTheme hook and attendanceAPI)

---

## Dependencies Used

```javascript
// UI Libraries
import { useState, useEffect } from "react";
import { useTheme } from "../context/ThemeContext";

// APIs
import attendanceAPI from "../apis/attendanceAPI";

// Utilities
import { getCurrentLocation } from "../utils/locationUtils";

// Icons (Lucide React)
import { 
  Clock, MapPin, Calendar, Users, User, 
  CheckCircle, AlertCircle, TrendingUp, 
  Filter, RefreshCw, Navigation, List, Grid 
} from "lucide-react";
```

---

## Component API Calls

### Attendance API Methods Used

```javascript
// Get Today's Attendance
attendanceAPI.getTodayAttendance()

// Get My Attendance Records
attendanceAPI.getMyAttendance(params)
// params: { startDate, endDate, status, page, limit, sortBy, sortOrder }

// Get All Attendance (for Team Leaders)
attendanceAPI.getAttendance(params)
// params: { ...above + employeeId, department, designation, officeLocation, shift, search }

// Get Summary
attendanceAPI.getAttendanceSummary(params)
// params: { employeeId, startDate, endDate }

// Punch In
attendanceAPI.punchIn(data)
// data: { coordinates: { latitude, longitude } }

// Punch Out
attendanceAPI.punchOut(data)
// data: { coordinates: { latitude, longitude } }
```

---

## Filter Objects

### My Filters (Employee & Team Leader)
```javascript
{
  startDate: "YYYY-MM-DD" | "",
  endDate: "YYYY-MM-DD" | "",
  status: "All" | "Present" | "Late" | "Early Departure" | "Half Day" | "Absent" | "On Leave",
  page: 1,
  limit: 20,
  sortBy: "date",
  sortOrder: "desc"
}
```

### Team Filters (Team Leader Only)
```javascript
{
  ...myFilters,
  search: "employee name or ID" | ""
}
```

---

## Utility Functions

### Format Time
```javascript
formatTime(dateString: string): string
// Returns: "14:30" (12-hour format)
// Returns: "--:--" if no dateString
```

### Format Date
```javascript
formatDate(dateString: string): string
// Returns: "Mon, Jan 15, 2024"
// Returns: "N/A" if no dateString
```

### Format Employee Name
```javascript
formatEmployeeName(employee: object): string
// Returns: "John Doe" or name or "N/A"
```

### Get Status Badge
```javascript
getStatusBadge(status: string): string
// Returns CSS classes for status-specific styling
// Statuses: Present, Late, Early Departure, Half Day, Absent, On Leave
```

### Get Status Icon
```javascript
getStatusIcon(status: string): JSX.Element
// Returns appropriate icon for status
```

---

## State Examples

### EmployeeAttendance States
```javascript
const [activeView, setActiveView] = useState("today");
const [viewMode, setViewMode] = useState("list");
const [loading, setLoading] = useState(false);
const [locationLoading, setLocationLoading] = useState(false);
const [error, setError] = useState(null);
const [success, setSuccess] = useState(null);
const [todayAttendance, setTodayAttendance] = useState(null);
const [attendanceRecords, setAttendanceRecords] = useState([]);
const [attendanceSummary, setAttendanceSummary] = useState(null);
const [currentLocation, setCurrentLocation] = useState(null);
```

### TeamLeaderAttendance Additional States
```javascript
const [activeTab, setActiveTab] = useState("myAttendance");
const [myAttendanceRecords, setMyAttendanceRecords] = useState([]);
const [teamAttendanceRecords, setTeamAttendanceRecords] = useState([]);
// ... other states same as EmployeeAttendance
```

---

## Event Handlers

### Common Handlers
```javascript
handlePunchIn()              // Punch in with location
handlePunchOut()             // Punch out with location
fetchCurrentLocation()       // Get GPS location
fetchTodayAttendance()       // Get today's record
fetchRecords()               // Get attendance records (Employee)
fetchMyAttendance()          // Get my records (Team Leader)
fetchTeamAttendance()        // Get team records (Team Leader)
fetchSummary()               // Get monthly summary
handleFilterChange(key, val) // Update filter (Employee)
handleMyFilterChange(k, v)   // Update my filter (Team Leader)
handleTeamFilterChange(k, v) // Update team filter (Team Leader)
clearFilters()               // Reset all filters
```

---

## View Modes

### List View
- Displays attendance in table format
- Shows all columns: Date, Name (if team), Dept (if team), Punch In/Out, Hours, Status, Location
- Supports hover effects
- Responsive table layout

### Grid View
- Displays attendance in card format (1-3 columns)
- Shows key information in card structure
- Better for mobile viewing
- Shows location as chip

---

## Status Badge Colors

| Status | Background | Text |
|--------|-----------|------|
| Present | Green-100 | Green-800 |
| Late | Yellow-100 | Yellow-800 |
| Early Departure | Orange-100 | Orange-800 |
| Half Day | Blue-100 | Blue-800 |
| Absent | Red-100 | Red-800 |
| On Leave | Purple-100 | Purple-800 |

---

## Location Services

### getCurrentLocation() Response
```javascript
{
  latitude: number,
  longitude: number,
  accuracy: number,      // in meters
  address: string        // formatted address
}
```

### Location Validation
- Validates punch in/out only within 100 meters of office
- Shows "Within Office" or "Outside Office" indicator
- Color coded: Green (inside), Red (outside)

---

## Error Handling

### Common Errors
```javascript
// Location Error
"Location Error: Permission denied"
"Location Error: Timeout"

// API Errors (from server)
"You have already punched in for today"
"Cannot punch in on Week Off/Holiday"
"Punch in Service is available only inside the office"
"Employee not found"

// Network Errors
Handled by axios with try-catch
```

### Error Display
- Shown in red banner at top of component
- Auto-dismisses after 5 seconds
- User can dismiss manually

---

## Success Messages

```javascript
// Punch In Success
"Punch in successful!"

// Punch Out Success
"Punch out successful!"
```

- Shown in green banner
- Auto-dismisses after 3-5 seconds

---

## Responsive Breakpoints

```javascript
// Mobile (< 768px)
- Single column layout
- Stack filters vertically
- Grid shows 1 column

// Tablet (768px - 1024px)
- Two column layout
- Grid shows 2 columns

// Desktop (> 1024px)
- Full layout
- Grid shows 3 columns
- Side-by-side filters
```

---

## ThemeContext Colors Used

```javascript
themeColors = {
  primary: string,        // Main brand color
  success: string,        // Green color
  danger: string,         // Red color
  info: string,          // Blue color
  text: string,          // Primary text
  textSecondary: string, // Secondary text
  background: string,    // Background color
  surface: string,       // Surface/card background
  border: string         // Border color
}
```

---

## Data Flow

### Employee Attendance Flow
```
Component Mount
    ↓
fetchCurrentLocation() → setCurrentLocation
fetchTodayAttendance() → setTodayAttendance
fetchSummary() → setAttendanceSummary
    ↓
User Interacts
    ↓
Filter Change / Punch In-Out / Tab Switch
    ↓
API Call
    ↓
Update State
    ↓
Re-render with new data
```

### Team Leader Attendance Flow
```
Same as Employee +
    ↓
Tab Switch (My Attendance / Team Attendance)
    ↓
Fetch appropriate records
    ↓
Update myAttendanceRecords or teamAttendanceRecords
    ↓
Re-render based on activeTab
```

---

## Performance Considerations

1. **Memo Components**: Consider wrapping with React.memo if needed
2. **Lazy Loading**: Routes already use lazy() for code splitting
3. **API Calls**: Combined calls in useEffect to reduce requests
4. **List Performance**: Current implementation handles ~100 records efficiently
5. **Filter Debouncing**: Consider adding debounce for search filter in future

---

## Accessibility Features

- Semantic HTML structure
- ARIA labels on interactive elements (implicit)
- Color contrast meets WCAG standards
- Keyboard navigation support
- Focus indicators on buttons

---

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Common Issues & Solutions

### Issue: Punch In/Out button not enabling
**Solution**: Check if:
- Location services are enabled
- Today's attendance record exists
- User hasn't already punched in/out

### Issue: Filters not working
**Solution**: Check if:
- Filter state is being set correctly
- API params are being passed
- Date format is correct (YYYY-MM-DD)

### Issue: Location always shows as "Outside"
**Solution**: Check if:
- Office location is correctly set in backend
- GPS coordinates are accurate
- 100-meter radius validation is working

---

## Testing

### Unit Test Examples
```javascript
// Test punch in
test('should handle punch in', async () => {
  // Mock location
  // Mock API response
  // Click punch in button
  // Assert success message
});

// Test filters
test('should filter by status', () => {
  // Set status filter
  // Assert records are filtered
});
```

---

## Documentation Links

- [ThemeContext](../context/ThemeContext.jsx)
- [AttendanceAPI](../apis/attendanceAPI.js)
- [LocationUtils](../utils/locationUtils.js)
- [Routes](./index.jsx)

---

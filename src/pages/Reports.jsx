// src/pages/Reports.jsx
import { useTheme } from "../context/ThemeContext";

const Reports = () => {
  const { themeColors } = useTheme();

  return (
    <>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold" style={{ color: themeColors.text }}>
          Reports & Analytics
        </h1>
        <div 
          className="p-6 rounded-lg"
          style={{
            backgroundColor: themeColors.surface,
            border: `1px solid ${themeColors.border}`,
          }}
        >
          <p style={{ color: themeColors.text }}>Reports and analytics content will go here.</p>
        </div>
      </div>
    </>
  );
};

export default Reports;
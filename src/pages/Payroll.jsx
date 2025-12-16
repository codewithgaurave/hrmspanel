// src/pages/Payroll.jsx
import { useTheme } from "../context/ThemeContext";

const Payroll = () => {
  const { themeColors } = useTheme();

  return (
    <>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold" style={{ color: themeColors.text }}>
          Payroll Management
        </h1>
        <div 
          className="p-6 rounded-lg"
          style={{
            backgroundColor: themeColors.surface,
            border: `1px solid ${themeColors.border}`,
          }}
        >
          <p style={{ color: themeColors.text }}>Payroll management content will go here.</p>
        </div>
      </div>
    </>
  );
};

export default Payroll;
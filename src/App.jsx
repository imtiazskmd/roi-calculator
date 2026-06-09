import { useState, useRef, useEffect } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import MonthlyBreakdown from './components/MonthlyBreakdown';
import EmbedModal from './components/EmbedModal';
import {
  calculateMonthlyNetProfit,
  calculatePaybackPeriod,
  calculateTotalNetProfit,
  calculateROI,
  generateCashFlowData,
  generateMonthlyBreakdown
} from './utils/calculations';
import { isFormValid } from './utils/validation';
import { exportToPDF } from './utils/pdfExport';
import './App.css';

function App() {
  // Theme state and persistence
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('roi-calculator-theme');
    return savedTheme || 'light';
  });

  // Apply theme on mount and when it changes
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem('roi-calculator-theme', theme);
  }, [theme]);

  // Toggle theme function
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Embed mode detection
  const isEmbedMode = new URLSearchParams(window.location.search).get('embed') === 'true';

  // Embed modal state
  const [showEmbedModal, setShowEmbedModal] = useState(false);

  // Refs for capturing chart images
  const chartRefA = useRef(null);
  const chartRefB = useRef(null);

  // State for comparison mode
  const [isComparisonMode, setIsComparisonMode] = useState(false);
  const [formValuesA, setFormValuesA] = useState({
    initialInvestment: 100000,
    monthlyRevenue: 15000,
    monthlyCosts: 5000,
    period: 12
  });

  // State for form inputs - Scenario B (for comparison)
  const [formValuesB, setFormValuesB] = useState({
    initialInvestment: 80000,
    monthlyRevenue: 12000,
    monthlyCosts: 4000,
    period: 12
  });

  // Calculate derived values for Scenario A
  const monthlyNetProfitA = calculateMonthlyNetProfit(
    formValuesA.monthlyRevenue,
    formValuesA.monthlyCosts
  );

  const totalNetProfitA = calculateTotalNetProfit(
    monthlyNetProfitA,
    formValuesA.period,
    formValuesA.initialInvestment
  );

  const roiA = calculateROI(totalNetProfitA, formValuesA.initialInvestment);

  const paybackPeriodA = calculatePaybackPeriod(
    formValuesA.initialInvestment,
    monthlyNetProfitA
  );

  const chartDataA = generateCashFlowData(
    monthlyNetProfitA,
    formValuesA.period,
    formValuesA.initialInvestment
  );

  const breakdownDataA = generateMonthlyBreakdown(
    formValuesA.monthlyRevenue,
    formValuesA.monthlyCosts,
    formValuesA.period,
    formValuesA.initialInvestment
  );

  // Calculate derived values for Scenario B
  const monthlyNetProfitB = calculateMonthlyNetProfit(
    formValuesB.monthlyRevenue,
    formValuesB.monthlyCosts
  );

  const totalNetProfitB = calculateTotalNetProfit(
    monthlyNetProfitB,
    formValuesB.period,
    formValuesB.initialInvestment
  );

  const roiB = calculateROI(totalNetProfitB, formValuesB.initialInvestment);

  const paybackPeriodB = calculatePaybackPeriod(
    formValuesB.initialInvestment,
    monthlyNetProfitB
  );

  const chartDataB = generateCashFlowData(
    monthlyNetProfitB,
    formValuesB.period,
    formValuesB.initialInvestment
  );

  const breakdownDataB = generateMonthlyBreakdown(
    formValuesB.monthlyRevenue,
    formValuesB.monthlyCosts,
    formValuesB.period,
    formValuesB.initialInvestment
  );

  // Validate form inputs
  const isFormAValid = isFormValid(formValuesA);
  const isFormBValid = isFormValid(formValuesB);
  const isSingleModeValid = isFormAValid;
  const isComparisonModeValid = isFormAValid && isFormBValid;

  // Export handler for single scenario
  const handleExportSingle = async () => {
    try {
      const exportData = {
        title: 'ROI Analysis Report',
        formValues: formValuesA,
        roi: roiA,
        paybackPeriod: paybackPeriodA,
        totalNetProfit: totalNetProfitA,
        monthlyBreakdownData: breakdownDataA
      };
      
      await exportToPDF(exportData, 'ROI-Report');
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  // Export handler for scenario A in comparison mode
  const handleExportScenarioA = async () => {
    try {
      const exportData = {
        title: 'ROI Analysis Report',
        scenarioName: 'Scenario A (Primary)',
        formValues: formValuesA,
        roi: roiA,
        paybackPeriod: paybackPeriodA,
        totalNetProfit: totalNetProfitA,
        monthlyBreakdownData: breakdownDataA
      };
      
      await exportToPDF(exportData, 'ROI-Report-Scenario-A');
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  // Export handler for scenario B in comparison mode
  const handleExportScenarioB = async () => {
    try {
      const exportData = {
        title: 'ROI Analysis Report',
        scenarioName: 'Scenario B (Comparison)',
        formValues: formValuesB,
        roi: roiB,
        paybackPeriod: paybackPeriodB,
        totalNetProfit: totalNetProfitB,
        monthlyBreakdownData: breakdownDataB
      };
      
      await exportToPDF(exportData, 'ROI-Report-Scenario-B');
    } catch (error) {
      console.error('Export failed:', error);
    }
  };

  return (
    <>
      {/* Embed Modal */}
      <EmbedModal isOpen={showEmbedModal} onClose={() => setShowEmbedModal(false)} />

      {/* Embed Mode (Minimal) */}
      {isEmbedMode ? (
        <div className="app-container embed-mode">
          <main className="main-content">
            <div className="content-grid">
              {/* Input Form */}
              <InputForm values={formValuesA} onChange={setFormValuesA} />

              {/* Results with Export Button */}
              <div>
                <div className="export-button-container">
                  <button 
                    className="export-button"
                    onClick={handleExportSingle}
                    disabled={!isSingleModeValid}
                    title={!isSingleModeValid ? 'Fix form errors to enable export' : 'Export to PDF'}
                  >
                    📥 Export to PDF
                  </button>
                </div>
                <Results 
                  roi={roiA}
                  paybackPeriod={paybackPeriodA}
                  totalNetProfit={totalNetProfitA}
                  isDisabled={!isSingleModeValid}
                />
              </div>

              {/* Cash Flow Chart */}
              <CashFlowChart 
                data={chartDataA} 
                isComparison={false}
                isDisabled={!isSingleModeValid}
              />

              {/* Monthly Breakdown Table */}
              <MonthlyBreakdown 
                data={breakdownDataA}
                isDisabled={!isSingleModeValid}
              />
            </div>
          </main>
        </div>
      ) : (
        /* Normal Mode (Full App) */
        <div className="app-container">
          {/* Dark Sidebar */}
          <aside className="sidebar">
            <h1>ROI Calculator</h1>
            <p>Calculate your return on investment with precision. Enter your business metrics and see real-time results powered by the EPAM Brand theme.</p>
            
            {/* Embed Button */}
            <button 
              className="embed-sidebar-button"
              onClick={() => setShowEmbedModal(true)}
              title="Get embed code for your website"
            >
              📤 Embed Calculator
            </button>
          </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Theme Toggle Button */}
        <button 
          className="theme-toggle"
          onClick={toggleTheme}
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/* Mode Toggle */}
        <div className="mode-toggle">
          <button
            className={`mode-button ${!isComparisonMode ? 'active' : ''}`}
            onClick={() => setIsComparisonMode(false)}
          >
            Single Scenario
          </button>
          <button
            className={`mode-button ${isComparisonMode ? 'active' : ''}`}
            onClick={() => setIsComparisonMode(true)}
          >
            Compare Two Scenarios
          </button>
        </div>

        {!isComparisonMode ? (
          // Single Scenario Mode
          <div className="content-grid">
            {/* Input Form */}
            <InputForm values={formValuesA} onChange={setFormValuesA} />

            {/* Results with Export Button */}
            <div>
              <div className="export-button-container">
                <button 
                  className="export-button"
                  onClick={handleExportSingle}
                  disabled={!isSingleModeValid}
                  title={!isSingleModeValid ? 'Fix form errors to enable export' : 'Export to PDF'}
                >
                  📥 Export to PDF
                </button>
              </div>
              <Results 
                roi={roiA}
                paybackPeriod={paybackPeriodA}
                totalNetProfit={totalNetProfitA}
                isDisabled={!isSingleModeValid}
              />
            </div>

            {/* Cash Flow Chart */}
            <CashFlowChart 
              data={chartDataA} 
              isComparison={false}
              isDisabled={!isSingleModeValid}
            />

            {/* Monthly Breakdown Table */}
            <MonthlyBreakdown 
              data={breakdownDataA}
              isDisabled={!isSingleModeValid}
            />
          </div>
        ) : (
          // Comparison Mode
          <>
            {/* Comparison Forms and Results */}
            <div className="comparison-grid">
              {/* Scenario A */}
              <div className="scenario-section">
                <div className="scenario-header">
                  <h3>Scenario A</h3>
                  <span className="scenario-label scenario-a">Primary</span>
                </div>
                <InputForm values={formValuesA} onChange={setFormValuesA} />
                <button 
                  className="scenario-export-button"
                  onClick={handleExportScenarioA}
                  disabled={!isFormAValid}
                  style={{ marginBottom: '15px', width: '100%' }}
                >
                  📥 Export Scenario A
                </button>
                <Results 
                  roi={roiA}
                  paybackPeriod={paybackPeriodA}
                  totalNetProfit={totalNetProfitA}
                  isDisabled={!isFormAValid}
                />
              </div>

              {/* Scenario B */}
              <div className="scenario-section">
                <div className="scenario-header">
                  <h3>Scenario B</h3>
                  <span className="scenario-label scenario-b">Comparison</span>
                </div>
                <InputForm values={formValuesB} onChange={setFormValuesB} />
                <button 
                  className="scenario-export-button"
                  onClick={handleExportScenarioB}
                  disabled={!isFormBValid}
                  style={{ marginBottom: '15px', width: '100%' }}
                >
                  📥 Export Scenario B
                </button>
                <Results 
                  roi={roiB}
                  paybackPeriod={paybackPeriodB}
                  totalNetProfit={totalNetProfitB}
                  isDisabled={!isFormBValid}
                />
              </div>
            </div>

            {/* Comparison Chart */}
            <CashFlowChart 
              data={chartDataA} 
              comparisonData={chartDataB}
              isComparison={true}
              isDisabled={!isComparisonModeValid}
            />

            {/* Monthly Breakdown Tables */}
            <div style={{ marginTop: '30px' }}>
              <div style={{ marginBottom: '30px' }}>
                <h3 style={{ marginBottom: '15px', color: 'var(--text-primary)' }}>Scenario A Breakdown</h3>
                <MonthlyBreakdown 
                  data={breakdownDataA}
                  isDisabled={!isFormAValid}
                />
              </div>
              <div>
                <h3 style={{ marginBottom: '15px', color: 'var(--text-primary)' }}>Scenario B Breakdown</h3>
                <MonthlyBreakdown 
                  data={breakdownDataB}
                  isDisabled={!isFormBValid}
                />
              </div>
            </div>
          </>
        )}
      </main>
    </div>
      )}
    </>
  );
}

export default App;

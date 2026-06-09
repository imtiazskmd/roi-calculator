import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import MonthlyBreakdown from './components/MonthlyBreakdown';
import {
  calculateMonthlyNetProfit,
  calculatePaybackPeriod,
  calculateTotalNetProfit,
  calculateROI,
  generateCashFlowData,
  generateMonthlyBreakdown
} from './utils/calculations';
import { isFormValid } from './utils/validation';
import './App.css';

function App() {
  // State for comparison mode
  const [isComparisonMode, setIsComparisonMode] = useState(false);

  // State for form inputs - Scenario A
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

  return (
    <div className="app-container">
      {/* Dark Sidebar */}
      <aside className="sidebar">
        <h1>ROI Calculator</h1>
        <p>Calculate your return on investment with precision. Enter your business metrics and see real-time results powered by the EPAM Brand theme.</p>
      </aside>

      {/* Main Content */}
      <main className="main-content">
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

            {/* Results */}
            <Results 
              roi={roiA}
              paybackPeriod={paybackPeriodA}
              totalNetProfit={totalNetProfitA}
              isDisabled={!isSingleModeValid}
            />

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
  );
}

export default App;

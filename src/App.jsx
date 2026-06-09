import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import {
  calculateMonthlyNetProfit,
  calculatePaybackPeriod,
  calculateTotalNetProfit,
  calculateROI,
  generateCashFlowData
} from './utils/calculations';
import './App.css';

function App() {
  // State for form inputs
  const [formValues, setFormValues] = useState({
    initialInvestment: 100000,
    monthlyRevenue: 15000,
    monthlyCosts: 5000,
    period: 12
  });

  // Calculate derived values
  const monthlyNetProfit = calculateMonthlyNetProfit(
    formValues.monthlyRevenue,
    formValues.monthlyCosts
  );

  const totalNetProfit = calculateTotalNetProfit(
    monthlyNetProfit,
    formValues.period,
    formValues.initialInvestment
  );

  const roi = calculateROI(totalNetProfit, formValues.initialInvestment);

  const paybackPeriod = calculatePaybackPeriod(
    formValues.initialInvestment,
    monthlyNetProfit
  );

  const chartData = generateCashFlowData(
    monthlyNetProfit,
    formValues.period,
    formValues.initialInvestment
  );

  return (
    <div className="app-container">
      {/* Dark Sidebar */}
      <aside className="sidebar">
        <h1>ROI Calculator</h1>
        <p>Calculate your return on investment with precision. Enter your business metrics and see real-time results powered by the EPAM Brand theme.</p>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-grid">
          {/* Input Form */}
          <InputForm values={formValues} onChange={setFormValues} />

          {/* Results */}
          <Results 
            roi={roi}
            paybackPeriod={paybackPeriod}
            totalNetProfit={totalNetProfit}
          />

          {/* Cash Flow Chart */}
          <CashFlowChart data={chartData} />
        </div>
      </main>
    </div>
  );
}

export default App;

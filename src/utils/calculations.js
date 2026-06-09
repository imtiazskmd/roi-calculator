// ROI Calculator - Business Logic
// All calculations are pure functions with no side effects

/**
 * Calculate monthly net profit
 * @param {number} monthlyRevenue - Expected monthly revenue
 * @param {monthlyCosts} - Monthly operating costs
 * @returns {number} Monthly net profit
 */
export function calculateMonthlyNetProfit(monthlyRevenue, monthlyCosts) {
  return monthlyRevenue - monthlyCosts;
}

/**
 * Calculate cumulative cash flow for a specific month
 * @param {number} monthlyNetProfit - Monthly net profit
 * @param {number} month - Month number (1-based)
 * @param {number} initialInvestment - Initial investment amount
 * @returns {number} Cumulative cash flow at the end of the month
 */
export function calculateCumulativeCashFlow(monthlyNetProfit, month, initialInvestment) {
  return (monthlyNetProfit * month) - initialInvestment;
}

/**
 * Calculate payback period in months
 * @param {number} initialInvestment - Initial investment amount
 * @param {number} monthlyNetProfit - Monthly net profit
 * @returns {string} Payback period in months or "Never" if not profitable
 */
export function calculatePaybackPeriod(initialInvestment, monthlyNetProfit) {
  if (monthlyNetProfit <= 0) {
    return 'Never';
  }
  return Math.ceil(initialInvestment / monthlyNetProfit);
}

/**
 * Calculate total net profit for the given period
 * @param {number} monthlyNetProfit - Monthly net profit
 * @param {number} period - Calculation period in months
 * @param {number} initialInvestment - Initial investment amount
 * @returns {number} Total net profit after the period
 */
export function calculateTotalNetProfit(monthlyNetProfit, period, initialInvestment) {
  return (monthlyNetProfit * period) - initialInvestment;
}

/**
 * Calculate ROI percentage
 * @param {number} totalNetProfit - Total net profit
 * @param {number} initialInvestment - Initial investment amount
 * @returns {number} ROI percentage
 */
export function calculateROI(totalNetProfit, initialInvestment) {
  return (totalNetProfit / initialInvestment) * 100;
}

/**
 * Generate cumulative cash flow data for chart
 * @param {number} monthlyNetProfit - Monthly net profit
 * @param {number} period - Calculation period in months
 * @param {number} initialInvestment - Initial investment amount
 * @returns {Array} Array of {month, cashFlow} objects for chart
 */
export function generateCashFlowData(monthlyNetProfit, period, initialInvestment) {
  const data = [];
  for (let month = 1; month <= period; month++) {
    data.push({
      month,
      cashFlow: calculateCumulativeCashFlow(monthlyNetProfit, month, initialInvestment)
    });
  }
  return data;
}

/**
 * Format number with commas for display
 * @param {number} num - Number to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted number string
 */
export function formatNumber(num, decimals = 0) {
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

/**
 * Generate monthly breakdown data for table
 * @param {number} monthlyRevenue - Monthly revenue
 * @param {number} monthlyCosts - Monthly costs
 * @param {number} period - Calculation period in months
 * @param {number} initialInvestment - Initial investment amount
 * @returns {Array} Array of monthly breakdown objects with break-even info
 */
export function generateMonthlyBreakdown(monthlyRevenue, monthlyCosts, period, initialInvestment) {
  const monthlyNetProfit = calculateMonthlyNetProfit(monthlyRevenue, monthlyCosts);
  let breakEvenMonth = null;

  const data = [];
  for (let month = 1; month <= period; month++) {
    const cumulativeCashFlow = calculateCumulativeCashFlow(monthlyNetProfit, month, initialInvestment);
    
    // Identify break-even month (first month where cumulative cash flow becomes non-negative)
    if (breakEvenMonth === null && cumulativeCashFlow >= 0) {
      breakEvenMonth = month;
    }

    data.push({
      month,
      revenue: monthlyRevenue,
      costs: monthlyCosts,
      netProfit: monthlyNetProfit,
      cumulativeCashFlow,
      isBreakEven: breakEvenMonth === month
    });
  }

  return data;
}

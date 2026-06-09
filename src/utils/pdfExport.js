import html2pdf from 'html2pdf.js';
import { formatNumber } from './calculations';

/**
 * Generate a formatted date string (e.g., "June 9, 2026")
 * @returns {string} Formatted date
 */
function getCurrentDate() {
  const date = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Generate HTML content for the ROI Report
 * @param {object} params - Report parameters
 * @returns {string} HTML string for the report
 */
function generateReportHTML(params) {
  const {
    title = 'ROI Analysis Report',
    scenarioName = 'Investment Scenario',
    formValues,
    roi,
    paybackPeriod,
    totalNetProfit,
    monthlyBreakdownData,
    chartImage = null
  } = params;

  const date = getCurrentDate();
  const isPositive = totalNetProfit >= 0;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #1a1a2e;
          background: white;
        }
        
        .report-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 40px;
          background: white;
        }
        
        .report-header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 3px solid #39f;
          padding-bottom: 20px;
        }
        
        .report-header h1 {
          font-size: 32px;
          color: #39f;
          margin-bottom: 10px;
        }
        
        .report-header .date {
          font-size: 14px;
          color: #666;
        }
        
        .scenario-title {
          font-size: 20px;
          color: #1a1a2e;
          margin-top: 30px;
          margin-bottom: 20px;
          font-weight: 600;
        }
        
        .section {
          margin-bottom: 30px;
        }
        
        .section-title {
          font-size: 16px;
          color: #1a1a2e;
          font-weight: 600;
          margin-bottom: 15px;
          border-left: 4px solid #39f;
          padding-left: 12px;
        }
        
        .input-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .input-item {
          background: #f5f5f5;
          padding: 12px;
          border-radius: 6px;
        }
        
        .input-label {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 5px;
        }
        
        .input-value {
          font-size: 16px;
          color: #1a1a2e;
          font-weight: 600;
        }
        
        .results-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 15px;
          margin-bottom: 20px;
        }
        
        .result-card {
          background: #f5f5f5;
          padding: 20px;
          border-radius: 6px;
          text-align: center;
        }
        
        .result-label {
          font-size: 12px;
          color: #666;
          text-transform: uppercase;
          font-weight: 600;
          margin-bottom: 8px;
        }
        
        .result-value {
          font-size: 24px;
          color: #1a1a2e;
          font-weight: 700;
        }
        
        .result-value.positive {
          color: #10b981;
        }
        
        .result-value.negative {
          color: #ef4444;
        }
        
        .chart-section {
          margin-bottom: 30px;
          page-break-inside: avoid;
        }
        
        .chart-image {
          width: 100%;
          max-height: 400px;
          border: 1px solid #e0e0e0;
          border-radius: 6px;
          margin-top: 15px;
        }
        
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 12px;
          margin-top: 15px;
        }
        
        table thead {
          background: #39f;
          color: white;
        }
        
        table th {
          padding: 12px;
          text-align: right;
          font-weight: 600;
          text-transform: uppercase;
          font-size: 11px;
          letter-spacing: 0.5px;
        }
        
        table th:first-child {
          text-align: left;
        }
        
        table td {
          padding: 10px 12px;
          text-align: right;
          border-bottom: 1px solid #e0e0e0;
        }
        
        table td:first-child {
          text-align: left;
          font-weight: 600;
        }
        
        table tbody tr:nth-child(even) {
          background: #fafafa;
        }
        
        table tbody tr.break-even {
          background: #ffd966;
          font-weight: 600;
        }
        
        .positive-value {
          color: #10b981;
          font-weight: 600;
        }
        
        .negative-value {
          color: #ef4444;
          font-weight: 600;
        }
        
        .footer {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid #e0e0e0;
          font-size: 12px;
          color: #666;
          text-align: center;
        }
        
        .page-break {
          page-break-after: always;
        }
      </style>
    </head>
    <body>
      <div class="report-container">
        <div class="report-header">
          <h1>📊 ROI Analysis Report</h1>
          <div class="date">Generated on ${date}</div>
        </div>
        
        ${scenarioName ? `<div class="scenario-title">${scenarioName}</div>` : ''}
        
        <div class="section">
          <div class="section-title">Investment Details</div>
          <div class="input-grid">
            <div class="input-item">
              <div class="input-label">Initial Investment</div>
              <div class="input-value">$${formatNumber(formValues.initialInvestment)}</div>
            </div>
            <div class="input-item">
              <div class="input-label">Monthly Revenue</div>
              <div class="input-value">$${formatNumber(formValues.monthlyRevenue)}</div>
            </div>
            <div class="input-item">
              <div class="input-label">Monthly Costs</div>
              <div class="input-value">$${formatNumber(formValues.monthlyCosts)}</div>
            </div>
            <div class="input-item">
              <div class="input-label">Calculation Period</div>
              <div class="input-value">${formValues.period} months</div>
            </div>
          </div>
        </div>
        
        <div class="section">
          <div class="section-title">ROI Results</div>
          <div class="results-grid">
            <div class="result-card">
              <div class="result-label">Return on Investment</div>
              <div class="result-value ${isPositive ? 'positive' : 'negative'}">
                ${formatNumber(roi, 2)}%
              </div>
            </div>
            <div class="result-card">
              <div class="result-label">Payback Period</div>
              <div class="result-value">
                ${typeof paybackPeriod === 'number' ? paybackPeriod + ' months' : paybackPeriod}
              </div>
            </div>
            <div class="result-card">
              <div class="result-label">Total Net Profit</div>
              <div class="result-value ${isPositive ? 'positive' : 'negative'}">
                $${formatNumber(totalNetProfit)}
              </div>
            </div>
          </div>
        </div>
        
        ${chartImage ? `
          <div class="section chart-section">
            <div class="section-title">Cumulative Cash Flow Chart</div>
            <img src="${chartImage}" alt="Cash Flow Chart" class="chart-image">
          </div>
        ` : ''}
        
        ${monthlyBreakdownData && monthlyBreakdownData.length > 0 ? `
          <div class="section page-break">
            <div class="section-title">Monthly Breakdown</div>
            <table>
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Monthly Revenue</th>
                  <th>Monthly Costs</th>
                  <th>Net Profit</th>
                  <th>Cumulative Cash Flow</th>
                </tr>
              </thead>
              <tbody>
                ${monthlyBreakdownData.map(row => `
                  <tr class="${row.isBreakEven ? 'break-even' : ''}">
                    <td>${row.month}</td>
                    <td>$${formatNumber(row.revenue)}</td>
                    <td>$${formatNumber(row.costs)}</td>
                    <td class="${row.netProfit >= 0 ? 'positive-value' : 'negative-value'}">
                      $${formatNumber(row.netProfit)}
                    </td>
                    <td class="${row.cumulativeCashFlow >= 0 ? 'positive-value' : 'negative-value'}">
                      $${formatNumber(row.cumulativeCashFlow)}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : ''}
        
        <div class="footer">
          <p>This report was generated by ROI Calculator | EPAM Brand Theme</p>
          <p style="margin-top: 10px; font-size: 11px;">All calculations are performed client-side and no data is stored or transmitted.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

/**
 * Export report to PDF
 * @param {object} params - Report parameters
 * @param {string} filename - PDF filename (without extension)
 */
export async function exportToPDF(params, filename = 'ROI-Report') {
  try {
    const html = generateReportHTML(params);
    
    const element = document.createElement('div');
    element.innerHTML = html;
    
    const opt = {
      margin: 10,
      filename: `${filename}-${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };
    
    await html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    alert('Failed to export PDF. Please try again.');
  }
}

export default exportToPDF;

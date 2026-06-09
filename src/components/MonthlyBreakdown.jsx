import React, { useState } from 'react';
import { formatNumber } from '../utils/calculations';

function MonthlyBreakdown({ data, isDisabled = false }) {
  const [showTable, setShowTable] = useState(false);

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className={`breakdown-container ${isDisabled ? 'disabled' : ''}`}>
      <button 
        className="toggle-button"
        onClick={() => setShowTable(!showTable)}
        disabled={isDisabled}
      >
        {showTable ? '▼ Hide' : '▶ Show'} Monthly Breakdown
      </button>

      {showTable && (
        <div className="table-wrapper">
          <table className="breakdown-table">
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
              {data.map((row, index) => (
                <tr 
                  key={index} 
                  className={`
                    ${index % 2 === 0 ? 'even-row' : 'odd-row'}
                    ${row.isBreakEven ? 'break-even-row' : ''}
                  `}
                >
                  <td className="month-cell">{row.month}</td>
                  <td>${formatNumber(row.revenue)}</td>
                  <td>${formatNumber(row.costs)}</td>
                  <td className={row.netProfit >= 0 ? 'positive-value' : 'negative-value'}>
                    ${formatNumber(row.netProfit)}
                  </td>
                  <td className={row.cumulativeCashFlow >= 0 ? 'positive-value' : 'negative-value'}>
                    ${formatNumber(row.cumulativeCashFlow)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {data.some(row => row.isBreakEven) && (
            <p className="break-even-note">
              💡 The yellow highlighted row shows when your investment breaks even (cumulative cash flow becomes positive).
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default MonthlyBreakdown;

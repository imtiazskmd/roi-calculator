import React from 'react';
import { formatNumber } from '../utils/calculations';

function Results({ roi, paybackPeriod, totalNetProfit, isDisabled = false }) {
  const isPositive = totalNetProfit >= 0;

  return (
    <div className={`results-card ${isDisabled ? 'disabled' : ''}`}>
      <h2>ROI Results</h2>
      
      <div className={`metric ${isPositive ? 'positive' : 'negative'}`}>
        <label>Return on Investment (ROI)</label>
        <div className="value">{formatNumber(roi, 2)}%</div>
      </div>

      <div className="metric">
        <label>Payback Period</label>
        <div className="value">
          {typeof paybackPeriod === 'number' ? `${paybackPeriod} months` : paybackPeriod}
        </div>
      </div>

      <div className={`metric ${isPositive ? 'positive' : 'negative'}`}>
        <label>Total Net Profit</label>
        <div className="value">${formatNumber(totalNetProfit)}</div>
      </div>
    </div>
  );
}

export default Results;

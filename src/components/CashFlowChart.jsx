import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer
} from 'recharts';
import { formatNumber } from '../utils/calculations';

function CashFlowChart({ data }) {
  const formatCurrency = (value) => {
    return `$${formatNumber(value)}`;
  };

  return (
    <div className="chart-container">
      <h2>Cumulative Cash Flow Analysis</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis 
            dataKey="month" 
            label={{ value: 'Months', position: 'insideBottomRight', offset: -5 }}
          />
          <YAxis 
            label={{ value: 'Cumulative Cash Flow ($)', angle: -90, position: 'insideLeft' }}
            tickFormatter={formatCurrency}
          />
          <Tooltip 
            formatter={(value) => formatCurrency(value)}
            labelFormatter={(label) => `Month ${label}`}
            contentStyle={{
              backgroundColor: '#1a1a2e',
              border: '1px solid #39f',
              borderRadius: '4px',
              color: '#ffffff'
            }}
          />
          <Legend />
          
          {/* Break-even reference line at $0 */}
          <ReferenceLine 
            y={0} 
            stroke="#999999" 
            strokeDasharray="5 5"
            label={{ value: 'Break-even', position: 'insideTopRight', offset: -10, fill: '#666' }}
          />
          
          {/* Cash flow line */}
          <Line 
            type="monotone" 
            dataKey="cashFlow" 
            stroke="#39f" 
            dot={false}
            strokeWidth={2}
            name="Cumulative Cash Flow"
            isAnimationActive={true}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CashFlowChart;

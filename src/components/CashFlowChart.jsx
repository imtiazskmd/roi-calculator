import React, { useMemo } from 'react';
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

function CashFlowChart({ data, comparisonData = null, isComparison = false, isDisabled = false }) {
  const formatCurrency = (value) => {
    return `$${formatNumber(value)}`;
  };

  // Detect dark theme
  const isDarkTheme = useMemo(() => {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }, []);

  // Chart colors based on theme
  const chartColors = {
    gridStroke: isDarkTheme ? '#404060' : '#e0e0e0',
    axisStroke: isDarkTheme ? '#a0a0c0' : '#666',
    textColor: isDarkTheme ? '#e0e0e0' : '#1a1a2e',
    tooltipBg: isDarkTheme ? '#252545' : '#1a1a2e',
    tooltipBorder: '#39f',
  };

  if (isComparison && comparisonData) {
    // Merge both datasets by month for side-by-side comparison
    const mergedData = data.map((item, index) => ({
      month: item.month,
      scenarioA: item.cashFlow,
      scenarioB: comparisonData[index]?.cashFlow || 0
    }));

    return (
      <div className={`comparison-chart-container ${isDisabled ? 'disabled' : ''}`}>
        <h2>Cumulative Cash Flow Comparison</h2>
        <div className="comparison-legend">
          <div className="legend-item">
            <div className="legend-color scenario-a"></div>
            <span>Scenario A</span>
          </div>
          <div className="legend-item">
            <div className="legend-color scenario-b"></div>
            <span>Scenario B</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={mergedData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridStroke} />
            <XAxis 
              dataKey="month" 
              stroke={chartColors.axisStroke}
              label={{ value: 'Months', position: 'insideBottomRight', offset: -5, fill: chartColors.textColor }}
            />
            <YAxis 
              stroke={chartColors.axisStroke}
              label={{ value: 'Cumulative Cash Flow ($)', angle: -90, position: 'insideLeft', fill: chartColors.textColor }}
              tickFormatter={formatCurrency}
            />
            <Tooltip 
              formatter={(value) => formatCurrency(value)}
              labelFormatter={(label) => `Month ${label}`}
              contentStyle={{
                backgroundColor: chartColors.tooltipBg,
                border: `1px solid ${chartColors.tooltipBorder}`,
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
            
            {/* Scenario A line */}
            <Line 
              type="monotone" 
              dataKey="scenarioA" 
              stroke="#39f" 
              dot={false}
              strokeWidth={2}
              name="Scenario A"
              isAnimationActive={true}
            />
            
            {/* Scenario B line */}
            <Line 
              type="monotone" 
              dataKey="scenarioB" 
              stroke="#f59e0b" 
              dot={false}
              strokeWidth={2}
              name="Scenario B"
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  // Single mode (original)
  return (
    <div className={`chart-container ${isDisabled ? 'disabled' : ''}`}>
      <h2>Cumulative Cash Flow Analysis</h2>
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartColors.gridStroke} />
          <XAxis 
            dataKey="month" 
            stroke={chartColors.axisStroke}
            label={{ value: 'Months', position: 'insideBottomRight', offset: -5, fill: chartColors.textColor }}
          />
          <YAxis 
            stroke={chartColors.axisStroke}
            label={{ value: 'Cumulative Cash Flow ($)', angle: -90, position: 'insideLeft', fill: chartColors.textColor }}
            tickFormatter={formatCurrency}
          />
          <Tooltip 
            formatter={(value) => formatCurrency(value)}
            labelFormatter={(label) => `Month ${label}`}
            contentStyle={{
              backgroundColor: chartColors.tooltipBg,
              border: `1px solid ${chartColors.tooltipBorder}`,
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

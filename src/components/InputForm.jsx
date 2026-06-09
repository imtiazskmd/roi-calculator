import React from 'react';

function InputForm({ values, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...values,
      [name]: name === 'period' ? parseInt(value) : parseFloat(value) || 0
    });
  };

  return (
    <div className="form-card">
      <h2>Investment Details</h2>
      
      <div className="form-group">
        <label htmlFor="initialInvestment">Initial Investment ($)</label>
        <input
          id="initialInvestment"
          type="number"
          name="initialInvestment"
          value={values.initialInvestment}
          onChange={handleChange}
          min="0"
          step="1000"
        />
      </div>

      <div className="form-group">
        <label htmlFor="monthlyRevenue">Expected Monthly Revenue ($)</label>
        <input
          id="monthlyRevenue"
          type="number"
          name="monthlyRevenue"
          value={values.monthlyRevenue}
          onChange={handleChange}
          min="0"
          step="500"
        />
      </div>

      <div className="form-group">
        <label htmlFor="monthlyCosts">Monthly Operating Costs ($)</label>
        <input
          id="monthlyCosts"
          type="number"
          name="monthlyCosts"
          value={values.monthlyCosts}
          onChange={handleChange}
          min="0"
          step="500"
        />
      </div>

      <div className="form-group">
        <label htmlFor="period">Calculation Period (months)</label>
        <select
          id="period"
          name="period"
          value={values.period}
          onChange={handleChange}
        >
          <option value={12}>12 months</option>
          <option value={24}>24 months</option>
          <option value={36}>36 months</option>
        </select>
      </div>
    </div>
  );
}

export default InputForm;

import React from 'react';
import { validateFormValues } from '../utils/validation';

function InputForm({ values, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({
      ...values,
      [name]: name === 'period' ? parseInt(value) : parseFloat(value) || 0
    });
  };

  // Get validation errors for this form
  const errors = validateFormValues(values);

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
          className={errors.initialInvestment ? 'input-error' : ''}
        />
        {errors.initialInvestment && (
          <span className="error-message">{errors.initialInvestment}</span>
        )}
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
          className={errors.monthlyRevenue ? 'input-error' : ''}
        />
        {errors.monthlyRevenue && (
          <span className="error-message">{errors.monthlyRevenue}</span>
        )}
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
          className={errors.monthlyCosts ? 'input-error' : ''}
        />
        {errors.monthlyCosts && (
          <span className="error-message">{errors.monthlyCosts}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="period">Calculation Period (months)</label>
        <select
          id="period"
          name="period"
          value={values.period}
          onChange={handleChange}
          className={errors.period ? 'input-error' : ''}
        >
          <option value={12}>12 months</option>
          <option value={24}>24 months</option>
          <option value={36}>36 months</option>
        </select>
        {errors.period && (
          <span className="error-message">{errors.period}</span>
        )}
      </div>
    </div>
  );
}

export default InputForm;

// Validation utility for ROI Calculator inputs

export function validateFormValues(values) {
  const errors = {};

  // Validate Initial Investment
  if (values.initialInvestment === '' || values.initialInvestment === null || values.initialInvestment === undefined) {
    errors.initialInvestment = 'Initial investment is required';
  } else if (isNaN(values.initialInvestment) || values.initialInvestment < 0) {
    errors.initialInvestment = 'Initial investment must be a positive number';
  } else if (values.initialInvestment < 1000) {
    errors.initialInvestment = 'Initial investment must be at least $1,000';
  }

  // Validate Monthly Revenue
  if (values.monthlyRevenue === '' || values.monthlyRevenue === null || values.monthlyRevenue === undefined) {
    errors.monthlyRevenue = 'Monthly revenue is required';
  } else if (isNaN(values.monthlyRevenue) || values.monthlyRevenue < 0) {
    errors.monthlyRevenue = 'Monthly revenue must be a positive number';
  } else if (values.monthlyRevenue === 0) {
    errors.monthlyRevenue = 'Monthly revenue must be greater than zero';
  }

  // Validate Monthly Costs
  if (values.monthlyCosts === '' || values.monthlyCosts === null || values.monthlyCosts === undefined) {
    errors.monthlyCosts = 'Monthly costs are required';
  } else if (isNaN(values.monthlyCosts) || values.monthlyCosts < 0) {
    errors.monthlyCosts = 'Monthly costs must be a positive number';
  }

  // Validate Period
  if (!values.period || values.period <= 0) {
    errors.period = 'Please select a valid period';
  }

  return errors;
}

/**
 * Check if all form values are valid
 * @param {object} values - Form values object
 * @returns {boolean} True if all values are valid
 */
export function isFormValid(values) {
  const errors = validateFormValues(values);
  return Object.keys(errors).length === 0;
}

/**
 * Validators
 * Input validation functions
 */

const { ValidationError } = require('./errorHandler')

const validators = {
  /**
   * Validate email format
   */
  validateEmail: email => {
    const emailRule =
      /^\w+((-\w+)|(\.\w+)|(\+\w+))*@[A-Za-z0-9]+((\.|-)[A-Za-z0-9]+)*\.[A-Za-z]+$/
    if (!emailRule.test(email)) {
      throw new ValidationError('Invalid email format')
    }
    return true
  },

  /**
   * Validate password strength
   */
  validatePassword: password => {
    if (!password || password.length < 6) {
      throw new ValidationError('Password must be at least 6 characters long')
    }
    return true
  },

  /**
   * Validate required fields
   */
  validateRequired: (data, fields) => {
    const missing = fields.filter(field => !data[field])
    if (missing.length > 0) {
      throw new ValidationError(`Missing required fields: ${missing.join(', ')}`)
    }
    return true
  },

  /**
   * Validate amount
   */
  validateAmount: amount => {
    const num = parseFloat(amount)
    if (isNaN(num) || num <= 0) {
      throw new ValidationError('Amount must be a positive number')
    }
    return true
  },

  /**
   * Validate date
   */
  validateDate: date => {
    const dateObj = new Date(date)
    if (isNaN(dateObj.getTime())) {
      throw new ValidationError('Invalid date format')
    }
    return true
  },

  /**
   * Validate record type
   */
  validateRecordType: type => {
    const validTypes = ['expense', 'revenue']
    if (!validTypes.includes(type)) {
      throw new ValidationError('Invalid record type')
    }
    return true
  }
}

module.exports = validators

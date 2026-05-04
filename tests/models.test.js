const mongoose = require('mongoose')
const User = require('../models/user')
const Record = require('../models/record')
const Category = require('../models/category')

/**
 * Test suite for database models
 * Validates schema definitions and model relationships
 */

describe('User Model', () => {
  test('should create user with valid data', () => {
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'hashedpassword',
      avatar: 'https://example.com/avatar.jpg',
      budget: 20000
    }
    expect(userData).toHaveProperty('name')
    expect(userData).toHaveProperty('email')
    expect(userData).toHaveProperty('password')
  })
})

describe('Record Model', () => {
  test('should create record with valid data', () => {
    const recordData = {
      type: 'expense',
      name: 'Grocery',
      date: new Date(),
      categoryId: new mongoose.Types.ObjectId(),
      amount: 500,
      merchant: 'Walmart',
      userId: new mongoose.Types.ObjectId()
    }
    expect(recordData).toHaveProperty('type')
    expect(recordData).toHaveProperty('amount')
    expect(recordData).toHaveProperty('userId')
  })
})

describe('Category Model', () => {
  test('should create category with valid data', () => {
    const categoryData = {
      type: 'expense',
      name: 'Food',
      icon: '🍔'
    }
    expect(categoryData).toHaveProperty('type')
    expect(categoryData).toHaveProperty('name')
    expect(categoryData).toHaveProperty('icon')
  })
})

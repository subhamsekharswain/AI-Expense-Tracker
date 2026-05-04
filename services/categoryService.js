/**
 * Category Service
 * Handles category management
 */

const Category = require('../models/category')

const categoryService = {
  /**
   * Get all categories
   */
  getAllCategories: async () => {
    try {
      return await Category.find()
    } catch (error) {
      throw new Error(`Failed to get categories: ${error.message}`)
    }
  },

  /**
   * Get categories by type
   */
  getCategoriesByType: async type => {
    try {
      return await Category.find({ type })
    } catch (error) {
      throw new Error(`Failed to get categories by type: ${error.message}`)
    }
  },

  /**
   * Get category by ID
   */
  getCategoryById: async id => {
    try {
      return await Category.findById(id)
    } catch (error) {
      throw new Error(`Failed to get category: ${error.message}`)
    }
  },

  /**
   * Create new category
   */
  createCategory: async categoryData => {
    try {
      const newCategory = new Category(categoryData)
      await newCategory.save()
      return newCategory
    } catch (error) {
      throw new Error(`Failed to create category: ${error.message}`)
    }
  }
}

module.exports = categoryService

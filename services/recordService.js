/**
 * Record Service
 * Handles expense record business logic
 */

const Record = require('../models/record')

const recordService = {
  /**
   * Find all records for a user
   */
  findRecordsByUser: async (userId, filter = {}) => {
    try {
      return await Record.find({ userId, ...filter })
        .populate('categoryId')
        .sort({ date: -1 })
    } catch (error) {
      throw new Error(`Failed to find records: ${error.message}`)
    }
  },

  /**
   * Find record by ID
   */
  findRecordById: async id => {
    try {
      return await Record.findById(id).populate('categoryId')
    } catch (error) {
      throw new Error(`Failed to find record: ${error.message}`)
    }
  },

  /**
   * Create new record
   */
  createRecord: async recordData => {
    try {
      const newRecord = new Record(recordData)
      await newRecord.save()
      return await newRecord.populate('categoryId')
    } catch (error) {
      throw new Error(`Failed to create record: ${error.message}`)
    }
  },

  /**
   * Update record
   */
  updateRecord: async (id, updateData) => {
    try {
      return await Record.findByIdAndUpdate(id, updateData, {
        new: true
      }).populate('categoryId')
    } catch (error) {
      throw new Error(`Failed to update record: ${error.message}`)
    }
  },

  /**
   * Delete record
   */
  deleteRecord: async id => {
    try {
      return await Record.findByIdAndDelete(id)
    } catch (error) {
      throw new Error(`Failed to delete record: ${error.message}`)
    }
  },

  /**
   * Get total amount by type
   */
  getTotalByType: async (userId, type) => {
    try {
      const result = await Record.aggregate([
        { $match: { userId: require('mongoose').Types.ObjectId(userId), type } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ])
      return result[0]?.total || 0
    } catch (error) {
      throw new Error(`Failed to get total by type: ${error.message}`)
    }
  },

  /**
   * Get records with pagination
   */
  getRecordsWithPagination: async (userId, page = 1, limit = 15, filter = {}) => {
    try {
      const offset = (page - 1) * limit
      const records = await Record.find({ userId, ...filter })
        .populate('categoryId')
        .sort({ date: -1 })
        .skip(offset)
        .limit(limit)
      const total = await Record.countDocuments({ userId, ...filter })
      return {
        records,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit)
        }
      }
    } catch (error) {
      throw new Error(`Failed to get records with pagination: ${error.message}`)
    }
  }
}

module.exports = recordService

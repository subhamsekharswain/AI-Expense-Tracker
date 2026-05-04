/**
 * User Service
 * Handles user-related business logic
 */

const bcrypt = require('bcryptjs')
const User = require('../models/user')
const imgur = require('imgur-node-api')

const IMGUR_CLIENT_ID = process.env.IMGUR_CLIENT_ID

const uploadImg = path => {
  return new Promise((resolve, reject) => {
    imgur.upload(path, (err, img) => {
      if (err) {
        return reject(err)
      }
      resolve(img)
    })
  })
}

const userService = {
  /**
   * Find user by ID
   */
  findUserById: async id => {
    try {
      return await User.findById(id)
    } catch (error) {
      throw new Error(`Failed to find user: ${error.message}`)
    }
  },

  /**
   * Find user by email
   */
  findUserByEmail: async email => {
    try {
      return await User.findOne({ email })
    } catch (error) {
      throw new Error(`Failed to find user by email: ${error.message}`)
    }
  },

  /**
   * Create new user
   */
  createUser: async userData => {
    try {
      const newUser = new User(userData)
      await newUser.save()
      return newUser
    } catch (error) {
      throw new Error(`Failed to create user: ${error.message}`)
    }
  },

  /**
   * Update user profile
   */
  updateUser: async (id, updateData) => {
    try {
      return await User.findByIdAndUpdate(id, updateData, { new: true })
    } catch (error) {
      throw new Error(`Failed to update user: ${error.message}`)
    }
  },

  /**
   * Delete user account
   */
  deleteUser: async id => {
    try {
      return await User.findByIdAndDelete(id)
    } catch (error) {
      throw new Error(`Failed to delete user: ${error.message}`)
    }
  },

  /**
   * Hash password
   */
  hashPassword: async password => {
    try {
      const salt = await bcrypt.genSalt(10)
      return await bcrypt.hash(password, salt)
    } catch (error) {
      throw new Error(`Failed to hash password: ${error.message}`)
    }
  },

  /**
   * Compare passwords
   */
  comparePassword: async (password, hashedPassword) => {
    try {
      return await bcrypt.compare(password, hashedPassword)
    } catch (error) {
      throw new Error(`Failed to compare passwords: ${error.message}`)
    }
  },

  /**
   * Upload user avatar
   */
  uploadAvatar: async path => {
    try {
      return await uploadImg(path)
    } catch (error) {
      throw new Error(`Failed to upload avatar: ${error.message}`)
    }
  }
}

module.exports = userService

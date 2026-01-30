/**
 * - Supports local authentication.
 * - Supports social authentication.
 * - Membership tiers: 'A' (3 articles/videos), 'B' (10), 'C' (unlimited).
 * - Access counters with safe instance methods.
 * - Email is unique but sparse.
 * - Timestamps for createdAt/updatedAt.
 */

import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    maxlength: 100
  },

  email: {
    type: String,
    unique: true,
    sparse: true,        
    lowercase: true,
    trim: true,
    maxlength: 255
  },

  password: {
    type: String
  },

  // Google OAuth ID 
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },

  // Facebook OAuth ID 
  facebookId: {
    type: String,
    unique: true,
    sparse: true
  },

  // Membership tier: 
  // 'A' (basic), 
  // 'B' (standard), 
  // 'C' (premium/unlimited)
  // New users default to Type A
  membershipType: {
    type: String,
    enum: ['A', 'B', 'C'],
    default: 'A'            
  },

  // Counter for accessed articles
  articleAccessCount: {
    type: Number,
    default: 0,
    min: 0
  },

  // Counter for accessed videos
  videoAccessCount: {
    type: Number,
    default: 0,
    min: 0
  }
}, {
  timestamps: true         
});


// Check if the user can access another article 
userSchema.methods.canAccessArticle = function() {
  const limits = { A: 3, B: 10, C: Infinity };
  const type = this.membershipType || 'A';  // Safe fallback if membershipType missing
  return this.articleAccessCount < limits[type];
};

// Check if the user can access another video 
userSchema.methods.canAccessVideo = function() {
  const limits = { A: 3, B: 10, C: Infinity };
  const type = this.membershipType || 'A';  // Safe fallback
  return this.videoAccessCount < limits[type];
};

// Increment article access counter 
userSchema.methods.incrementArticleAccess = async function() {
  this.articleAccessCount += 1;
  await this.save();
};

// Increment video access counter 
userSchema.methods.incrementVideoAccess = async function() {
  this.videoAccessCount += 1;
  await this.save();
};

// Export the model
export default mongoose.model('User', userSchema);
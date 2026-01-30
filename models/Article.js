/**
* Simple model for dummy articles with title and content.
*/

import mongoose from 'mongoose';

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3
  },
  content: {
    type: String,
    required: true,
    minlength: 10
  }
}, {
  timestamps: true  
});


articleSchema.index({ title: 'text' });

export default mongoose.model('Article', articleSchema);
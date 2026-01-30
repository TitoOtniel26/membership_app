/**
 * This model is used to store and retrieve dummy videos for the membership content access demo.
*/

import mongoose from 'mongoose';

const videoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 3
  },
  url: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^(https?:\/\/)/.test(v); 
      },
      message: props => `${props.value} is not a valid URL!`
    }
  }
}, {
  timestamps: true
});

export default mongoose.model('Video', videoSchema);
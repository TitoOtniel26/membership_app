/**
* Business logic for user registration, etc.
*/

import bcrypt from 'bcrypt';
import User from '../../models/User.js';

export const registerUser = async ({ name, email, password, membershipType }) => {
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ name, email, password: hashedPassword, membershipType });
  await user.save();
  return user;
};
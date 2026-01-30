/**
 * Seeder script for generating dummy Article data using Faker.
 * Used for development and testing purposes only.
 */

import 'dotenv/config';
import { faker } from '@faker-js/faker';
import mongoose from 'mongoose';
import Article from '../models/Article.js';
import connectDB from '../config/db.js';

const seedArticles = async () => {
  
  await connectDB();

  const articles = Array.from({ length: 20 }).map(() => ({
    title: faker.lorem.words(16),
    content: faker.lorem.paragraphs(200)
  }));

  await Article.deleteMany();
  await Article.insertMany(articles);

  console.log('✅ Article dummy inserted');

  await mongoose.disconnect();
  process.exit(0);
};

seedArticles();

/**
* Seeder script for generating dummy Video data using Faker.
*/

import 'dotenv/config';
import mongoose from 'mongoose';
import { faker } from '@faker-js/faker';
import Video from '../models/Video.js';
import connectDB from '../config/db.js';

const seedVideos = async () => {
  await connectDB();

  const videos = Array.from({ length: 20 }).map(() => ({
    title: faker.lorem.words(16),
    url: faker.internet.url() // valid http/https URL
  }));

  await Video.deleteMany();
  await Video.insertMany(videos);

  console.log('✅ Video dummy inserted');

  await mongoose.disconnect();
  process.exit(0);
};

seedVideos();

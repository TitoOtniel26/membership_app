/**
* Business logic for content, like seeding and fetching.
*/

import Article from '../../models/Article.js';
import Video from '../../models/Video.js';

export const seedData = async () => {
  if (await Article.countDocuments() === 0) {
    for (let i = 1; i <= 20; i++) {
      await new Article({ title: `Article ${i}`, content: `Content for article ${i}.` }).save();
    }
  }
  if (await Video.countDocuments() === 0) {
    for (let i = 1; i <= 20; i++) {
      await new Video({ title: `Video ${i}`, url: `https://example.com/video${i}` }).save();
    }
  }
};

export const getAllArticles = async () => await Article.find();

export const getArticleById = async (id) => await Article.findById(id);

export const getAllVideos = async () => await Video.find();

export const getVideoById = async (id) => await Video.findById(id);
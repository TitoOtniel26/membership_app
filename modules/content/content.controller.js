/**
* Handlers for content routes, using services.
*/

import * as contentService from './content.service.js';

export const getDashboard = async (req, res) => {
  await contentService.seedData();

  const membershipType = req.user.membershipType || 'A';

  const limits = { 
    A: { articles: 3, videos: 3 }, 
    B: { articles: 10, videos: 10 }, 
    C: { articles: 'Unlimited', videos: 'Unlimited' } 
  };

  const limit = limits[membershipType] || limits['A'];

  const articleMax = membershipType === 'C' ? Infinity : (membershipType === 'B' ? 10 : 3);
  const articleProgress = membershipType === 'C' ? 100 : (req.user.articleAccessCount / articleMax) * 100;

  const videoMax = membershipType === 'C' ? Infinity : (membershipType === 'B' ? 10 : 3);
  const videoProgress = membershipType === 'C' ? 100 : (req.user.videoAccessCount / videoMax) * 100;

  res.render('dashboard', {
    user: req.user,
    limit,
    articleProgress, 
    videoProgress
  });
};

export const getArticles = async (req, res) => {
  const articles = await contentService.getAllArticles();
  res.render('articles', { articles });
};

export const getArticle = async (req, res) => {
  const article = await contentService.getArticleById(req.params.id);
  if (!article) return res.status(404).send('Article not found');
  
  if (req.user.canAccessArticle()) {
    await req.user.incrementArticleAccess();
    res.render('article', { article });
  } else {
    res.render('access-denied', { type: 'article' });
  }
};

export const getVideos = async (req, res) => {
  const videos = await contentService.getAllVideos();
  res.render('videos', { videos });
};

export const getVideo = async (req, res) => {
  const video = await contentService.getVideoById(req.params.id);
  if (!video) return res.status(404).send('Video not found');
  
  if (req.user.canAccessVideo()) {
    await req.user.incrementVideoAccess();
    res.render('video', { video });
  } else {
    res.render('access-denied', { type: 'video' });
  }
};
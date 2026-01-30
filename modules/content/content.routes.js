/**
* Uses controller and middleware from the module.
*/

import express from 'express';
import { isAuthenticated } from './content.middleware.js';
import * as contentController from './content.controller.js';

const router = express.Router();

router.get('/dashboard', isAuthenticated, contentController.getDashboard);
router.get('/articles', isAuthenticated, contentController.getArticles);
router.get('/articles/:id', isAuthenticated, contentController.getArticle);
router.get('/videos', isAuthenticated, contentController.getVideos);
router.get('/videos/:id', isAuthenticated, contentController.getVideo);

export default router;
import { Router } from 'express';
import { AIService } from '../src/application/aiService';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const aiRouter = Router();

// In a real app, you'd use dependency injection here
const repository = new InMemoryRepository();
const aiService = new AIService(repository);


aiRouter.post('/estimate-calories', async (req, res) => {
    try {
        const result = await aiService.estimateCalories(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

aiRouter.post('/generate-recipes', async (req, res) => {
    try {
        const result = await aiService.generateRecipes(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

aiRouter.post('/recommend-challenges', async (req, res) => {
    try {
        const challenges = await aiService.recommendChallengesForUser();
        res.json({ challenges });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

aiRouter.post('/generate-shopping-list', async (req, res) => {
     try {
        const items = await aiService.generateShoppingListForUser();
        res.json({ items });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

aiRouter.post('/analyze-label', async (req, res) => {
    try {
        const result = await aiService.analyzeProductLabel(req.body);
        res.json(result);
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

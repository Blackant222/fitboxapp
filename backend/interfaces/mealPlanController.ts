import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const mealPlansRouter = Router();
const repository = new InMemoryRepository();

mealPlansRouter.post('/:id/add-recipe', async (req, res) => {
    try {
        const { recipeId } = req.body;
        const mealPlans = await repository.addRecipeToPlan(req.params.id, recipeId);
        res.json({ mealPlans });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

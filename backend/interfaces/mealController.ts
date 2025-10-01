import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const mealsRouter = Router();
const repository = new InMemoryRepository();

mealsRouter.post('/', async (req, res) => {
    try {
        const meals = await repository.addMeal(req.body);
        res.json({ meals });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

mealsRouter.delete('/:id', async (req, res) => {
    try {
        const meals = await repository.removeMeal(req.params.id);
        res.json({ meals });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

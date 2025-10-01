import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const recipesRouter = Router();
const repository = new InMemoryRepository();

recipesRouter.post('/', async (req, res) => {
    try {
        const recipes = await repository.addRecipe(req.body);
        res.json({ recipes });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

recipesRouter.delete('/:id', async (req, res) => {
    try {
        const recipes = await repository.removeRecipe(req.params.id);
        res.json({ recipes });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

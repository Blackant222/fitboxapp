import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const challengesRouter = Router();
const repository = new InMemoryRepository();

challengesRouter.post('/', async (req, res) => {
    try {
        const challenges = await repository.addChallenge(req.body);
        res.json({ challenges });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

challengesRouter.put('/:id', async (req, res) => {
    try {
        const challenges = await repository.updateChallenge(req.params.id, req.body);
        res.json({ challenges });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

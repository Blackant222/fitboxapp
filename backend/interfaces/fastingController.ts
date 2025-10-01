import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const fastingRouter = Router();
const repository = new InMemoryRepository();

fastingRouter.post('/state', async (req, res) => {
    try {
        const { state } = req.body;
        const fastingInfo = await repository.setFastingState(state);
        res.json(fastingInfo);
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

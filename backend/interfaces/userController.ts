import { Router } from 'express';
import { InMemoryRepository } from '../src/infrastructure/inMemoryRepository';

export const userRouter = Router();
const repository = new InMemoryRepository();

userRouter.post('/complete-onboarding', async (req, res) => {
    try {
        const user = await repository.completeOnboarding(req.body);
        res.json({ user });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

userRouter.put('/', async (req, res) => {
    try {
        const user = await repository.updateUser(req.body);
        res.json({ user });
    } catch (e: any) {
        res.status(500).json({ message: e.message });
    }
});

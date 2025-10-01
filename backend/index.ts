import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import { aiRouter } from './interfaces/aiController';
import { dataRouter } from './interfaces/dataController';
import { userRouter } from './interfaces/userController';
import { challengesRouter } from './interfaces/challengeController';
import { mealsRouter } from './interfaces/mealController';
import { recipesRouter } from './interfaces/recipeController';
import { mealPlansRouter } from './interfaces/mealPlanController';
import { fastingRouter } from './interfaces/fastingController';

config();

const app = express();
const port = process.env.PORT || 4000;

// Configure CORS for production
const allowedOrigins = [process.env.FRONTEND_URL || 'http://localhost:9002'];
const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' })); // Allow larger payloads for images

app.get('/api', (req, res) => {
  res.send('Backend is running!');
});

// Mount routers
app.use('/api/ai', aiRouter);
app.use('/api/data', dataRouter);
app.use('/api/user', userRouter);
app.use('/api/challenges', challengesRouter);
app.use('/api/meals', mealsRouter);
app.use('/api/recipes', recipesRouter);
app.use('/api/meal-plans', mealPlansRouter);
app.use('/api/fasting', fastingRouter);


app.listen(port, () => {
  console.log(`Backend server listening on http://localhost:${port}`);
});

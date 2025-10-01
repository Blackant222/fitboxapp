import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {next} from '@genkit-ai/next';

export const ai = genkit({
  plugins: [
    googleAI(),
    next({
      // We are mounting the Genkit API and UI at /api/genkit.
      // You can change this to whatever you want.
      // Open http://localhost:9002/api/genkit/ui to view the developer UI.
    }),
  ],
  model: 'googleai/gemini-2.5-flash',
  enableTracing: true,
});

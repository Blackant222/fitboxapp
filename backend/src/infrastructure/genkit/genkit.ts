import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

// Note: In a real backend, the plugin list might be more complex,
// but for this structure, we don't need the `next()` plugin anymore.
export const ai = genkit({
  plugins: [
    googleAI(),
  ],
  model: 'googleai/gemini-2.5-flash',
  enableTracing: true,
});

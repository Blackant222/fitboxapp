import {genkit, type GenkitErrorCode} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {next} from '@genkit-ai/next';

export class GenkitError extends Error {
  constructor(message: string, public code: GenkitErrorCode) {
    super(message);
  }
}

export const ai = genkit({
  plugins: [
    next(),
    googleAI({
      apiVersion: 'v1beta',
    }),
  ],
  logLevel: 'debug',
  enableTracingAndMetrics: true,
});

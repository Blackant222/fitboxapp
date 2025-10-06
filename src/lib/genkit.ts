
import { configureGenkit } from '@genkit-ai/core';
import { googleAI } from '@genkit-ai/google-ai';

export function configureGenkitOnce() {
  configureGenkit({
    plugins: [
      googleAI(),
    ],
    logLevel: 'debug',
    enableTracingAndMetrics: true,
  });
}

# Data Usage for FitBox AI Features

This document outlines the user data required for the application's core business logic and AI-powered features. This information will inform the design of a future database schema.

## User Profile Data

The following user attributes are used for personalization and calculations during a single-user session:

- **`name`**: Used in personalized greetings and motivational messages.
- **`age`**, **`gender`**, **`weight`**, **`height`**: Critical inputs for calculating Basal Metabolic Rate (BMR) and Body Mass Index (BMI).
- **`fitnessLevel`**: (`beginner`, `intermediate`, `advanced`) Informs the difficulty and type of recommended challenges and workouts.
- **`goals`**: (e.g., `weight_loss`, `muscle_gain`) Directly influences the type of challenges recommended and the suggested calorie goal.
- **`diet`**: (`omnivore`, `vegetarian`, `vegan`, `keto`) Used by the AI to filter recipe suggestions and generate appropriate meal plans.
- **`fasting`**: A boolean flag to indicate interest in fasting features.

### Calculated User Data

- **`bmi`**: Calculated from `weight` and `height`. Used to recommend challenges.
- **`bmr`**: Calculated from `age`, `gender`, `weight`, and `height`. Used to recommend a calorie goal.
- **`calorieGoal`**: Calculated based on `bmr`, `bmi`, and `goals`. Provides a daily target for the user.

## AI Flow Inputs

The AI features rely on specific pieces of data to function:

1.  **Calorie Estimation (`/api/calorie-estimation-from-photo`)**:
    -   **Input**: A photo of a meal (`photoDataUri`).
    -   **Usage**: The image is sent to the AI to visually estimate calorie count and nutrient content.

2.  **Recipe Generation (`/api/generate-recipes-from-ingredients`)**:
    -   **Input**: A string of `ingredients` and `dietaryPreferences`.
    -   **Usage**: The AI uses this list to suggest recipes the user can make.

3.  **Challenge Recommendations (`/api/recommend-challenges`)**:
    -   **Input**: User's `bmi`, `fitnessLevel`, and `goals`.
    -   **Usage**: The AI tailors fitness challenge recommendations based on the user's current fitness profile and objectives.

4.  **Shopping List Generation (`/api/generate-shopping-list`)**:
    -   **Input**: A list of `recipes` (including their ingredients) and the user's `dietaryPreferences`.
    -   **Usage**: The AI consolidates ingredients from multiple recipes into a single, organized shopping list.

5.  **Product Label Analysis (`/api/analyze-product-label`)**:
    -   **Input**: A photo of a product's nutrition label (`photoDataUri`).
    -   **Usage**: The image is sent to the AI for OCR and analysis to extract nutritional information and identify potential health warnings.

6.  **Motivational Tip Generation (`/api/generate-motivational-tip`)**:
    -   **Input**: User's `name`, `goals`, and `fitnessLevel`.
    -   **Usage**: The AI generates a personalized and timely motivational message to encourage the user.

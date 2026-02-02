import { body } from 'express-validator';

const genres = ['action', 'adventure', 'puzzle', 'rpg', 'sports', 'strategy', 'racing', 'shooter'];
const difficulties = ['easy', 'medium', 'hard', 'extreme'];

export const createGameValidator = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required'),
    body('description')
        .trim()
        .isLength({ max: 500 })
        .withMessage('Description max 500 chars'),
    body('genre')
        .isIn(genres)
        .withMessage(`Genre must be one of: ${genres.join(', ')}`),
    body('difficulty')
        .isIn(difficulties)
        .withMessage(`Difficulty must be one of: ${difficulties.join(', ')}`),
    body('maxScore')
        .isInt({ min: 1 })
        .withMessage('Max score must be positive')
];

export const updateGameValidator = [
    body('name')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('Name cannot be empty'),
    body('description')
        .optional()
        .isLength({ max: 500 }),
    body('genre')
        .optional()
        .isIn(genres),
    body('difficulty')
        .optional()
        .isIn(difficulties),
    body('isActive')
        .optional()
        .isBoolean()
];

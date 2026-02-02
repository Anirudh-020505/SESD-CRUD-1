import { body } from 'express-validator';

export const createScoreValidator = [
    body('player')
        .isMongoId()
        .withMessage('Valid player ID required'),
    body('game')
        .isMongoId()
        .withMessage('Valid game ID required'),
    body('score')
        .isInt({ min: 0 })
        .withMessage('Score must be non-negative'),
    body('playTime')
        .isInt({ min: 0 })
        .withMessage('Play time must be non-negative')
];

export const updateScoreValidator = [
    body('score')
        .optional()
        .isInt({ min: 0 }),
    body('playTime')
        .optional()
        .isInt({ min: 0 }),
    body('metadata')
        .optional()
        .isObject()
];

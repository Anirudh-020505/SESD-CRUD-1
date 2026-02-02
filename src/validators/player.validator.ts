import { body } from 'express-validator';

export const createPlayerValidator = [
    body('username')
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage('Username must be 3-30 characters'),
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email required'),
    body('avatar')
        .optional()
        .isURL()
        .withMessage('Avatar must be a valid URL')
];

export const updatePlayerValidator = [
    body('username')
        .optional()
        .trim()
        .isLength({ min: 3, max: 30 })
        .withMessage('Username must be 3-30 characters'),
    body('email')
        .optional()
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email required'),
    body('level')
        .optional()
        .isInt({ min: 1 })
        .withMessage('Level must be at least 1')
];

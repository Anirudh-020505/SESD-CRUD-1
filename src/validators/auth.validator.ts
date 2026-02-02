import { body } from 'express-validator';

export const registerValidator = [
    body('email')
        .isEmail()
        .normalizeEmail()
        .withMessage('Valid email required'),
    body('password')
        .isLength({ min: 6 })
        .withMessage('Password min 6 characters'),
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required')
];

export const loginValidator = [
    body('email')
        .isEmail()
        .withMessage('Valid email required'),
    body('password')
        .notEmpty()
        .withMessage('Password is required')
];

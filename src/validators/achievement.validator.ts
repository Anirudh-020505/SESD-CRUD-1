import { body } from 'express-validator';

const rarities = ['common', 'rare', 'epic', 'legendary'];

export const createAchievementValidator = [
    body('name')
        .trim()
        .notEmpty()
        .withMessage('Name is required'),
    body('description')
        .trim()
        .isLength({ max: 300 })
        .withMessage('Description max 300 chars'),
    body('points')
        .isInt({ min: 1 })
        .withMessage('Points must be positive'),
    body('rarity')
        .isIn(rarities)
        .withMessage(`Rarity must be one of: ${rarities.join(', ')}`),
    body('game')
        .optional()
        .isMongoId()
        .withMessage('Valid game ID required')
];

export const updateAchievementValidator = [
    body('name')
        .optional()
        .trim()
        .notEmpty(),
    body('description')
        .optional()
        .isLength({ max: 300 }),
    body('points')
        .optional()
        .isInt({ min: 1 }),
    body('rarity')
        .optional()
        .isIn(rarities)
];

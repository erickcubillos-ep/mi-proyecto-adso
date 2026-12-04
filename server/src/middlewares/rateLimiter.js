import rateLimit from 'express-rate-limit';
import { buildErrorPayload } from './errorHandler.js';

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export const registerLimiter = rateLimit({
  windowMs: FIFTEEN_MINUTES_MS,
 
  limit: 10,
  
  standardHeaders: 'draft-7', 
  legacyHeaders: false,      
  handler: (req, res) => {
    res.status(429).json(
      buildErrorPayload(req, 429, 'TOO_MANY_REQUESTS', 'Demasiados intentos. Espere unos minutos e intente de nuevo.')
    );
  }
});
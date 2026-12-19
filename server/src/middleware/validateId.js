import AppError from '../utils/AppError.js';

/**
 * router.param handler: rejects any :id that is not a positive 32-bit integer
 * (stops NaN / SQL-cast errors from surfacing as 500s) and stores it as a number.
 */
export function validateIdParam(req, res, next, value) {
  if (!/^\d{1,10}$/.test(value) || Number(value) < 1 || Number(value) > 2147483647) {
    return next(new AppError('Invalid id.', 400));
  }
  req.params.id = Number(value);
  next();
}

export default validateIdParam;

// import {
//   NextFunction,
//   Request,
//   Response,
// } from 'express';

// import { AppError } from './appError';

// export const errorHandler = (
//   err: Error | AppError,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) => {
//   if (err instanceof AppError) {
//     return res.status(err.statusCode).json({
//       status: 'error',
//       message: err.message,
//     });
//   }

//   // Handle unexpected errors
//   console.error('Error:', err);
//   return res.status(500).json({
//     status: 'error',
//     message: 'Internal server error',
//   });
// }; 


// import { Request, Response, NextFunction } from 'express';
// import { AppError } from './appError';

// export function errorHandler(
//   err: Error | AppError,
//   req: Request,
//   res: Response,
//   next: NextFunction
// ) {
//   if (err instanceof AppError) {
//     return res.status(err.statusCode).json({
//       status: 'error',
//       message: err.message,
//     });
//   }

//   console.error('Error:', err);
//   return res.status(500).json({
//     status: 'error',
//     message: 'Internal server error',
//   });
// }




import { AppError } from './appError';

/**
 * Framework-agnostic error formatter.
 * Does NOT depend on Express.
 */
export function errorHandler(err: unknown) {
  if (err instanceof AppError) {
    return {
      statusCode: err.statusCode,
      status: 'error',
      message: err.message,
    };
  }

  return {
    statusCode: 500,
    status: 'error',
    message: 'Internal server error',
  };
}

// src/common/middleware/logger.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {


    use(req: Request, res: Response, next: NextFunction) {
        console.log(`[${req.method}] ${req.originalUrl}`);
      
        res.on('finish', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            console.log(`✅ Success: ${res.statusCode} - ${req.method} ${req.originalUrl}`);
          } else {
            console.error(`❌ Error: ${res.statusCode} - ${req.method} ${req.originalUrl}`);
          }
        });
      
        next();
      }
      



}

import * as express from 'express';
export declare function basicAuthMiddleware(username: string, password: string): (req: express.Request, res: express.Response, next: express.NextFunction) => void | express.Response<any, Record<string, any>>;

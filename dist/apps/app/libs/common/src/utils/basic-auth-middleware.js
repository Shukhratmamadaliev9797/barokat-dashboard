"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.basicAuthMiddleware = basicAuthMiddleware;
const buffer_1 = require("buffer");
const crypto_1 = require("crypto");
function basicAuthMiddleware(username, password) {
    const realm = 'Swagger Docs';
    const expected = buffer_1.Buffer.from(`${username}:${password}`);
    return (req, res, next) => {
        const header = req.headers.authorization || '';
        if (!header.startsWith('Basic ')) {
            res.setHeader('WWW-Authenticate', `Basic realm="${realm}"`);
            return res.status(401).send('Authentication required');
        }
        try {
            const encoded = header.slice('Basic '.length);
            const decoded = buffer_1.Buffer.from(encoded, 'base64').toString('utf8');
            const candidate = buffer_1.Buffer.from(decoded);
            if (candidate.length !== expected.length) {
                res.setHeader('WWW-Authenticate', `Basic realm="${realm}"`);
                return res.status(401).send('Invalid credentials');
            }
            if (!(0, crypto_1.timingSafeEqual)(candidate, expected)) {
                res.setHeader('WWW-Authenticate', `Basic realm="${realm}"`);
                return res.status(401).send('Invalid credentials');
            }
            return next();
        }
        catch {
            res.setHeader('WWW-Authenticate', `Basic realm="${realm}"`);
            return res.status(401).send('Invalid credentials');
        }
    };
}
//# sourceMappingURL=basic-auth-middleware.js.map
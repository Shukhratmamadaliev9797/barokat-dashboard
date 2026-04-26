"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.safeErrorMessage = safeErrorMessage;
function safeErrorMessage(err) {
    if (err instanceof Error)
        return err.message;
    if (typeof err === 'string')
        return err;
    try {
        return JSON.stringify(err);
    }
    catch {
        return String(err);
    }
}
//# sourceMappingURL=error.util.js.map
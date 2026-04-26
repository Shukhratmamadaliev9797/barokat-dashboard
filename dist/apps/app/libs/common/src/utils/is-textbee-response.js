"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isTextBeeSendResponse = isTextBeeSendResponse;
function isTextBeeSendResponse(x) {
    if (typeof x !== 'object' || x === null)
        return false;
    const o = x;
    return (o.id === undefined ||
        typeof o.id === 'string' ||
        o.messageId === undefined ||
        typeof o.messageId === 'string');
}
//# sourceMappingURL=is-textbee-response.js.map
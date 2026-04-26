# WAF/CDN + DDoS Protection (Gateway Front Door)

Goal: keep the Nest gateway private and expose only a CDN/WAF front door.

## Recommended setup (provider-agnostic)
1. Put the public DNS record behind a CDN/WAF (Cloudflare, Fastly, AWS CloudFront + WAF, Azure Front Door).
2. Allow only the CDN/WAF egress IPs to reach the gateway service.
3. Enforce TLS at the edge and origin (origin certs or mTLS).
4. Enable layer-7 protections:
   - Rate limiting per IP and per token
   - Bot protection and basic challenge rules
   - Request body size limits
   - Geo/IP allow/deny if needed
5. Keep gateway as the only public entrypoint. Microservices remain cluster-only.

## Minimum rules to enable
- Block requests with large bodies (example: >1MB for JSON).
- Block unexpected methods (allow GET/POST/PATCH/DELETE/OPTIONS).
- Require `Host` header to match known domains.
- Rate limit: 100 req/min per IP baseline (adjust by environment).

## Local dev
- WAF/CDN disabled.
- Keep gateway rate limits and body size limits enabled to match production.

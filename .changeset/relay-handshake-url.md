---
"@evolu/common": patch
"@evolu/nodejs": patch
---

`RelayConfig.isOwnerAllowed` receives the WebSocket handshake's request target as `url`. A relay that admits a connection by a credential beyond the OwnerId, such as a token that a reverse proxy checks, takes it in the path and reads it from there.

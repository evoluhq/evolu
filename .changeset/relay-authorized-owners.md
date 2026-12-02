---
"@evolu/common": minor
"@evolu/nodejs": minor
---

`RelayConfig.authorizedOwners` returns the owners a connection may sync. A relay calls it after admission and before each request, rejects a request that names another owner and closes the connection, so a relay can revoke access that changes while a connection lives. `null` keeps the previous behavior, which syncs any owner.

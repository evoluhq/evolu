---
"@evolu/common": minor
"@evolu/nodejs": minor
---

`RelayConfig.authorizedOwners` returns the owners a connection may sync, captured once when the relay admits it. The relay rejects a request whose protocol header names another owner before it dispatches by version or applies it, and closes the connection without subscribing anything new. `RelayConfig.revalidateConnection` is called before every request and on every heartbeat for each connection subscribed to an owner; a `false`, a throw, or a check that takes longer than five seconds unsubscribes it from every owner and closes it, so revocation reaches an idle subscriber. Both callbacks default to today's behavior: any owner, no revalidation.

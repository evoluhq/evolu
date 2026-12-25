---
"@evolu/common": patch
---

Fixed a fetch aborted before its response stopping the whole app on Node.js

On Node.js, when a `fetch` Task was aborted before the server responded, for example by `timeout`, `race`, or disposal of its Run, the abort was treated as a defect. It aborted every running Task and was reported as an uncaught error, which ends the process by default. `timeout(fetch(url, "json"), "30s")` now returns `TimeoutError` and the app keeps running.



| Method | URL | Sent | Status | Came Back | Learned |
|---|---|---|---|---|---|
| GET | httpbin.org/status/404 | curl -i | 404 Not Found | Empty body | 4xx client error: resource missing |
| GET | httpbin.org/status/500 | curl -i | 500 Internal Server Error | Empty body | 5xx server error: server failed on a valid request |
| GET | httpbin.org/status/418 | curl -i | 418 I'm a teapot | ASCII teapot art | April Fools' code from RFC 2324 |
| POST | httpbin.org/post | JSON body | 200 OK | JSON echo | Creates a resource, not idempotent |
| PUT | httpbin.org/put | Full JSON body | 200 OK | JSON echo | Replaces everything, idempotent |
| PATCH | httpbin.org/patch | Partial JSON body | 200 OK | JSON echo | Changes only the fields sent |



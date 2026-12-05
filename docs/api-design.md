

| Method | Path         | Body                       | Success | Errors        |
| ------ | ------------ | -------------------------- | ------- | ------------- |
| GET    | `/health`    | none                       | 200     | none          |
| GET    | `/tasks`     | none                       | 200     | none          |
| GET    | `/tasks/:id` | none                       | 200     | 404           |
| POST   | `/tasks`     | `{ "title", "done"? }`     | 201     | 400, 422      |
| PUT    | `/tasks/:id` | `{ "title", "done" }`      | 200     | 400, 404, 422 |
| PATCH  | `/tasks/:id` | any of `title`, `done`     | 200     | 400, 404, 422 |
| DELETE | `/tasks/:id` | none                       | 204     | 404           |

## Error format

Every error uses the same shape:

```json
{ "error": { "code": "...", "message": "..." } }
```

Validation errors also include a `details` array with one entry per failed field.

## Error status codes

| Status | Code                | When                                                              |
| ------ | ------------------- | ----------------------------------------------------------------- |
| 400    | `invalid_json`      | The request body is not valid JSON (for example, a missing quote or brace). |
| 422    | `validation_failed` | The body is valid JSON but breaks a rule (see below).             |
| 404    | `NOT_FOUND`         | The task or route does not exist.                                 |

A malformed body is a `400`. A well-formed body with wrong content is a `422`.

### Validation rules

- `title` is a string, trimmed, 1 to 120 characters.
- `done` is a boolean.
- Unknown fields are rejected.
- `POST`: `title` required, `done` optional.
- `PUT`: `title` and `done` both required.
- `PATCH`: at least one of `title` or `done`.


  | Method | Path         | Body                       | Success | Errors        |
| ------ | ------------ | -------------------------- | ------- | ------------- |
| GET    | `/health`    | none                       | 200     | none          |
| GET    | `/tasks`     | none (uses query params)   | 200     | 422           |
| GET    | `/tasks/:id` | none                       | 200     | 404           |
| POST   | `/tasks`     | `{ "title", "done"? }`     | 201     | 400, 422      |
| PUT    | `/tasks/:id` | `{ "title", "done" }`      | 200     | 400, 404, 422 |
| PATCH  | `/tasks/:id` | any of `title`, `done`     | 200     | 400, 404, 422 |
| DELETE | `/tasks/:id` | none                       | 204     | 404           |

## Error format

Every error uses the same shape:

```json
{ "error": { "code": "...", "message": "..." } }
```

Validation errors also include a `details` array with one entry per failed field.

## Error status codes

| Status | Code                | When                                                              |
| ------ | ------------------- | ----------------------------------------------------------------- |
| 400    | `invalid_json`      | The request body is not valid JSON (for example, a missing quote or brace). |
| 422    | `validation_failed` | The body is valid JSON but breaks a rule (see below).             |
| 404    | `NOT_FOUND`         | The task or route does not exist.                                 |

A malformed body is a `400`. A well-formed body with wrong content is a `422`.

### Validation rules

- `title` is a string, trimmed, 1 to 120 characters.
- `done` is a boolean.
- Unknown fields are rejected.
- `POST`: `title` required, `done` optional.
- `PUT`: `title` and `done` both required.
- `PATCH`: at least one of `title` or `done`.

### Examples

Malformed JSON (`400`):

```json
{ "error": { "code": "invalid_json", "message": "Request body is not valid JSON" } }
```

Failed validation (`422`):

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Invalid request body",
    "details": [
      { "code": "too_small", "path": ["title"], "message": "Too small: expected string to have >=1 characters" }
    ]
  }
}
```

## GET /tasks: pagination, filtering and sorting

```
GET /tasks?page=1&limit=10&sort=-created&done=false&q=http
```

| Param   | Default   | Rules                                                                 |
| ------- | --------- | --------------------------------------------------------------------- |
| `page`  | `1`       | Whole number, 1 or more.                                              |
| `limit` | `10`      | Whole number from 1 to 100.                                           |
| `sort`  | `created` | `created` or `title`. A leading `-` sorts descending (`-created`).    |
| `done`  | none      | `true` or `false`. Only tasks with that status are returned.          |
| `q`     | none      | Text to look for in the title. Ignores upper/lower case.              |

Filters (`done`, `q`) are applied first, then sorting, then paging. Ties are broken by `id`.
Query values are validated with Zod and converted from text safely. Anything invalid returns
`422` with code `validation_failed` and a `details` list (for example `limit=101` or `sort=price`).
Unknown query parameters are ignored.

### Response

```json
{
  "data": [],
  "meta": { "page": 1, "limit": 10, "total": 0, "pages": 0 }
}
```

- `total` is the number of tasks that match the filters, across all pages.
- `pages` is `ceil(total / limit)`, and `0` when nothing matches.
- A page past the end returns `"data": []` with the normal `meta` (not an error).
- The `X-Total-Count` header is still sent and equals `meta.total`.

### Breaking change

**This is a breaking change to the `GET /tasks` response.** It used to return a bare array
(`[ { ... }, { ... } ]`). It now returns an object (`{ "data": [...], "meta": {...} }`).
Any client that reads the response as an array will break and must read `response.data` instead.
Because the default `limit` is 10, clients that expected every task will now only get the first 10.

### How a real API avoids breaking existing users

- **Version the API.** Keep `/v1/tasks` returning the old array and put the new shape on `/v2/tasks`
  (or select it with a header such as `Accept: application/vnd.taskapi.v2+json`).
- **Make the change opt-in first.** Only return the new shape when the client asks for paging
  (for example `?page=1`), so old calls behave exactly as before.
- **Prefer additive changes.** Adding fields is safe, but changing a response from an array to an
  object is not. Metadata can go in headers (`X-Total-Count`, `Link`) so the body stays an array.
- **Announce and deprecate.** Publish a changelog, add `Deprecation` and `Sunset` headers to the old
  version, give clients a clear date, and watch usage logs before switching it off.
- **Test the contract.** Keep tests for the documented response shape so accidental breaks are caught.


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


  
# apps.json

`launcher/apps.json` defines the rows on screen, top to bottom. Each row holds tiles, left to right.

## Row fields

| Field   | Required | Description |
|---------|----------|-------------|
| `id`    | yes      | Unique, lowercase, hyphenated (`live-sports`) |
| `title` | yes      | Heading shown above the row |
| `apps`  | yes      | Array of tiles. May be empty |

## Tile fields

| Field        | Required | Description |
|--------------|----------|-------------|
| `id`         | yes      | Lowercase, hyphenated. Must be unique across **all** rows |
| `name`       | yes      | Label shown on the tile |
| `url`        | yes      | `http(s)` page opened on launch |
| `icon`       | yes      | Image path relative to `launcher/` |
| `background` | no       | Backdrop image path; falls back to `accent` color |
| `accent`     | yes      | `#RRGGBB` focus glow / backdrop color |

## Default rows

- **Streaming**: Netflix, Prime Video, Disney+, HBO Max, Hulu, Apple TV
- **Free**: YouTube, Pluto TV, Tubi, The Roku Channel, Plex, Web Browser
- **Live Sports**: empty by default. Add your own sites through the launcher (planned feature).

## Notes

- The "+" tile at the end of every row is added by the launcher UI. It is not stored in `apps.json`.
- Sites added by the user through the UI will be stored separately from `apps.json` and merged on top at load (planned).
- Icons and backgrounds shipped here are generic placeholders (letter on accent color), not official logos. Replace them with your own artwork under the same filenames, or update the paths.
- Service URLs change occasionally (for example HBO Max / Max rebranding). Verify them when you test.
- The "Web Browser" tile points at DuckDuckGo because web pages can't link to `about:` pages.
- The schema is in `launcher/apps.schema.json`. It cannot enforce that tile ids are unique across rows, so keep them unique.

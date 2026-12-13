# Cultural Events Platform Prototype

[![CI](https://github.com/matheusmartinez776/cultural-events-prototype/actions/workflows/ci.yml/badge.svg)](https://github.com/matheusmartinez776/cultural-events-prototype/actions/workflows/ci.yml)

A responsive web prototype reconstructed with AI assistance from the academic Extension Project II report in Systems Analysis and Development at Anhanguera University. The original source code was not available.

## Features

- Register, edit and remove cultural events.
- Chronological agenda with descriptions, locations and public contact information.
- Search by event name, location or description.
- Browser-local persistence using localStorage.
- Responsive interface with labeled fields and input validation.

## Run locally

No external dependencies. With Python 3:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://localhost:8000. Use fictional event and contact data.

Run logic tests with Node.js 22+:

```sh
node --test tests/app.test.js
```

Manual checks: create two events with different dates, verify ordering, search, edit, reload and delete an event. Check the layout on mobile. Tests are provided but have not been executed in the publication environment.

## Academic context and scope

The original report describes requirements gathering, a functional prototype for cultural event registration and promotion, an agenda, descriptions, contact information and user guidance. The scope was intentionally simplified to suit the community association's resources and usability needs.

HTML, CSS, JavaScript, localStorage, search and the exact interface are reconstruction choices. This demo has no authentication, server database, public publishing or cross-device synchronization. Clearing browser storage removes records. No personal information from the report is included.

## Continuous integration

GitHub Actions runs the project checks on pushes and pull requests. See the linked workflow for actual results. A configured workflow does not imply passing tests.

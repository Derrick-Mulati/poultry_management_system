# Fieldnest

Fieldnest is a responsive poultry-farm management dashboard prototype. It runs in a browser without a build step or external JavaScript dependencies.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. For example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Included

- Farm overview with flock, egg-production, and mortality metrics
- Flock, feed inventory, health schedule, egg collection, team, and analytics views
- Search across farm records, reporting-period chart controls, CSV export, and guided add-record forms
- An in-app notification center for feed, health, and flock reminders, with unread filters and direct links to the relevant pages
- A farm copilot with explainable, rule-based answers and sample insights

## Prototype data

All records and notifications are illustrative demo data. Changes made through the forms and notification read states last only until the page is refreshed; they are not saved to a database. There is no account system, live sensor connection, push notification service, external AI service, or medical/veterinary diagnostic capability. Verify operational and animal-care decisions with your farm team.

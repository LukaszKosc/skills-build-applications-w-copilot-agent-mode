# OctoFit Tracker — architektura

OctoFit Tracker dzieli odpowiedzialności na warstwy:

- **Prezentacja:** Vite i React na porcie `5173`
- **Logika:** Express API na porcie `8000`
- **Dane:** MongoDB na porcie `27017`

Komunikacja frontend–backend odbywa się przez REST API. Prezentacja nie powinna bezpośrednio obsługiwać danych MongoDB, a logika API powinna być oddzielona od komponentów interfejsu.

## Presentation tier

- Presentation tier decision: React 19 components use React Router for four capability pages and the shared API client for every backend request.

## Logic tier

- Logic tier decision: Express routes under `/api/` delegate validation and aggregation behavior to explicit service functions, while Mongoose schemas own field validation.

## Data tier

- Data tier decision: Mongoose stores users, teams, activities, and workout suggestions in MongoDB on port `27017`; seed operations use stable upserts and preserve unrelated records.

## Komponenty

- `octofit-tracker/frontend` — aplikacja Vite/React
- `octofit-tracker/backend` — serwer Express
- MongoDB — magazyn danych aplikacji

## Activity tracking

- Activity tracking approach: Add required user, team, type, minutes, points, and timestamp fields through a Mongoose schema, then expose create/list routes and calculate activity points in a service.

## Team management

- Team management approach: Add teams with required names and mascots plus a default empty members array, expose create/list routes, and validate referenced user IDs and memberships.

## Leaderboard

- Leaderboard approach: Aggregate activity points by team in the data layer or an explicit service, sort descending, and assign ranks before returning the leaderboard.

## Workout suggestions

- Workout suggestions approach: Match an existing user by email to the user's fitness goal or recent activity pattern, filter the Workout collection by focus, and return a clear reason for each suggestion.

## Zasady

- Brak uwierzytelniania w bieżącym zakresie
- Oddzielone odpowiedzialności prezentacji, logiki i danych
- Małe zmiany tworzone z testami
- Brak commitów i pushy w toku wdrażania funkcji

## Test plan

1. Establish the data baseline:
   ```bash
   npm run test:data --prefix octofit-tracker/backend
   ```
2. Establish and implement the API contract baseline:
   ```bash
   npm run test:api --prefix octofit-tracker/backend
   ```
3. Implement presentation behavior and validate accessible loading, empty, success, and error states:
   ```bash
   npm test --prefix octofit-tracker/frontend
   ```
4. Build and run the complete contract suite only after the smaller tiers pass.

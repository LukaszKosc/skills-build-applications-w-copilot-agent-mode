# OctoFit Tracker — architektura

OctoFit Tracker dzieli odpowiedzialności na warstwy:

- **Prezentacja:** Vite i React na porcie `5173`
- **Logika:** Express API na porcie `8000`
- **Dane:** MongoDB na porcie `27017`

Komunikacja frontend–backend odbywa się przez REST API. Prezentacja nie powinna bezpośrednio obsługiwać danych MongoDB, a logika API powinna być oddzielona od komponentów interfejsu.

## Komponenty

- `octofit-tracker/frontend` — aplikacja Vite/React
- `octofit-tracker/backend` — serwer Express
- MongoDB — magazyn danych aplikacji

## Zasady

- Brak uwierzytelniania w bieżącym zakresie
- Oddzielone odpowiedzialności prezentacji, logiki i danych
- Małe zmiany tworzone z testami
- Brak commitów i pushy w toku wdrażania funkcji

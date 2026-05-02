# PHP + MySQL Backend Setup (XAMPP)

## 1) Put project in XAMPP htdocs
- Copy this folder to: `C:\xampp\htdocs\web project`

## 2) Create database
- Open phpMyAdmin: `http://localhost/phpmyadmin`
- Import `database.sql`

## 3) Verify DB config
- Open `api/db.php`
- Default XAMPP values are already used:
  - host: `localhost`
  - user: `root`
  - password: *(empty)*
  - database: `smart_exam_db`

## 4) Run app
- Open in browser: `http://localhost/web%20project/index.html`

## API Endpoints
- `GET /web project/api/get_stats.php`
- `GET /web project/api/get_stats.php?username=yourname`
- `POST /web project/api/save_user.php` with JSON: `{"username":"Yasir"}`
- `POST /web project/api/save_attempt.php` with JSON:
  `{"username":"Yasir","subject":"html","score":12,"time_taken":240,"mistakes":["forms","table"]}`

## Notes
- Frontend now uses MySQL-backed APIs.
- If backend is unavailable, it automatically falls back to localStorage so your app still works.

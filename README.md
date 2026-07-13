# Todo Minimal

A simple Todo application built with React.

## Features

- Add new tasks
- Delete tasks
- Mark tasks as completed

## Technologies

- React
- Vite
- JavaScript
- CSS
- JSON Server

## Installation & Running

1. Install the project dependencies:

```bash
npm install
```

2. Start the JSON Server:

```bash
json-server --watch db.json --port 3000
```

3. In a new terminal, start the development server:

```bash
npm run dev
```

4. Open your browser and visit:

```
http://localhost:5173/
```

## Notes

Make sure the JSON Server is running before starting the React development server, as the application depends on the API provided by `db.json`.

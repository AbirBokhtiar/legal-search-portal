# Legal Document Search Portal (FastAPI backend + React + Vite frontend)

Small demo app that simulates searching legal documents. Backend is a mocked FastAPI service (simulated delay and injected errors). Frontend is a Vite + React app with a modern UI.

---

## Prerequisites

- Python 3.9+ (3.10 recommended)
- Node.js 18+ and npm
- Git (optional)
- Recommended: Windows PowerShell or cmd.exe for the commands below

Repository layout (relevant):
- backend/
  - main.py
  - requirements.txt
  - start.cmd / start.sh
- frontend/
  - package.json
  - src/
    - App.tsx
    - App.css
    - index.css
    - main.tsx

---

## If cloning the repository
# Legal Document Search Portal

Full-stack demo application for searching legal documents, built with:
- Frontend: React + TypeScript + Vite
- Backend: FastAPI + Python
- Modern UI/UX with glass-morphism design

## Quick Start

```bash
# Clone the repository
git clone https://github.com/USERNAME/legal-search-portal.git
cd legal-search-portal

# Backend setup (requires Python 3.9+)
cd backend
python -m venv .venv
.venv\Scripts\activate  # Windows
pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload

# Frontend setup (requires Node.js 18+)
# Open a new terminal
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173 in your browser.

## Backend — Setup & Run (Windows)

1. Open a terminal and change to the backend folder:
   ```
   cd c:\Users\USER\Desktop\AcmeAI\legal-search-portal\backend
   ```

2. Create and activate a virtual environment:
   - PowerShell:
     ```
     python -m venv .venv
     .venv\Scripts\Activate.ps1
     ```
   - cmd.exe:
     ```
     python -m venv .venv
     .venv\Scripts\activate.bat
     ```

3. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

4. Start the server:
   - Direct (development + auto-reload):
     ```
     python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
     ```
   - Or run the bundled script:
     ```
     .\start.cmd
     ```

5. Backend API:
   - POST http://localhost:8000/generate
   - Body: `{ "query": "your search text" }`
   - Behavior: ~2s simulated delay; occasional HTTP 500 responses are injected for testing.

---

## Frontend — Setup & Run (Windows)

1. Open a separate terminal and change to the frontend folder:
   ```
   cd c:\Users\USER\Desktop\AcmeAI\legal-search-portal\frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the dev server:
   - Common commands (project may use either):
     ```
     npm run start
     ```
     or
     ```
     npm run dev
     ```
   - Vite default port is 5173. The terminal will show the exact URL (e.g. http://localhost:5173).

4. Open the frontend in your browser (the dev server prints the URL). The UI will POST to the backend at http://localhost:8000/generate — ensure the backend is running.

---

## Build / Production

- Create a production build of the frontend:
  ```
  cd frontend
  npm run build
  ```
- Serve the `dist/` folder with any static server or integrate into a backend for deployment.

---

## Configuration & Notes

- To change backend port, pass `--port` to `uvicorn` (example above).
- To run the frontend on a different port:
  - PowerShell: `$env:PORT=3000; npm run dev`
  - cmd.exe: `set PORT=3000 && npm run dev`
- If you see network/CORS errors in the browser:
  - Confirm backend is running on port 8000.
  - Check the backend console for errors.
- To adjust error frequency or simulated delay, edit `backend/main.py` (random chance and sleep are implemented there).
- Use two terminals (one for backend, one for frontend) during development.

---

## Troubleshooting

- "Fetch failed" / network error:
  - Backend isn't running or listening on a different port; start backend and retry.
  - Windows firewall may block local ports — allow or disable for development if necessary.
- Dependency install failures:
  - Ensure Python and Node versions meet prerequisites.
  - Recreate the Python virtual environment and reinstall (sometimes fixes pip issues).

---

## Testing & Development Tips

- Use the browser devtools network tab to inspect POST /generate requests and responses.
- Backend prints request and simulated error information to the console for easier debugging.
- Consider extracting `DocumentCard` from `App.tsx` into a component for easier styling and unit testing.

---

## License & Notes

- Demo project for educational purposes.
- See `backend/main.py` and `frontend/src` for implementation details.



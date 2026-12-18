# Phase 02 — Project Setup and First Run

This guide creates the first runnable Campus360 frontend and API. The source files are already present in this repository; these commands install dependencies and start them.

## 1. Prerequisites
Install:
- Node.js LTS (use a currently supported LTS release).
- Git.
- VS Code.
- MongoDB Community Server locally, or prepare a MongoDB Atlas connection for later use.

Verify:
```powershell
node --version
npm --version
git --version
```

## 2. Clone the repository
```powershell
cd $HOME\Projects
git clone https://github.com/verma116/College-ERP.git
cd College-ERP
code .
```

If the Projects directory does not exist:
```powershell
New-Item -ItemType Directory -Force -Path "$HOME\Projects"
cd "$HOME\Projects"
```

## 3. Install frontend dependencies
```powershell
cd "$HOME\Projects\College-ERP\client"
npm install
```

## 4. Configure backend environment
```powershell
cd "$HOME\Projects\College-ERP\server"
Copy-Item .env.example .env
```

Open `server/.env` and confirm local MongoDB URI:
```dotenv
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/campus360_erp
```

MongoDB must be running for database connectivity. The API can start without a database during the initial UI/API scaffold, but persistence is not available until MongoDB is connected.

## 5. Install backend dependencies
```powershell
cd "$HOME\Projects\College-ERP\server"
npm install
```

## 6. Start the backend
Open PowerShell terminal 1:
```powershell
cd "$HOME\Projects\College-ERP\server"
npm run dev
```
Expected log includes:
```text
Campus360 API listening on http://localhost:5000
```

Verify API in browser:
- http://localhost:5000/
- http://localhost:5000/api/v1/health

## 7. Start the frontend
Open PowerShell terminal 2:
```powershell
cd "$HOME\Projects\College-ERP\client"
npm run dev
```
Open http://localhost:5173.

The dashboard should show API status as Online when the backend is running.

## 8. Build check
```powershell
cd "$HOME\Projects\College-ERP\client"
npm run build
```

## 9. Git checkpoint
```powershell
cd "$HOME\Projects\College-ERP"
git status
git add .
git commit -m "feat: add Campus360 runnable application foundation"
git push
```

## 10. Troubleshooting

| Symptom | Check |
|---|---|
| `node` not recognized | Install Node.js LTS and reopen terminal |
| Port 5173 already in use | Stop the other Vite process or change Vite port |
| Port 5000 already in use | Stop the other process or change PORT in server/.env |
| Frontend says API Offline | Confirm backend terminal is running and health URL responds |
| MongoDB connection error | Start MongoDB service and verify MONGODB_URI |
| npm install fails | Check network, Node/npm versions and package registry access |

## 11. Phase 02 acceptance checklist
- [ ] Git repository cloned.
- [ ] Frontend dependencies installed.
- [ ] Backend dependencies installed.
- [ ] Backend starts without fatal error.
- [ ] Health endpoint returns JSON with `success: true`.
- [ ] Frontend opens at port 5173.
- [ ] Dashboard reports API Online.
- [ ] Frontend production build succeeds.

## Scope boundary
This milestone is only the application foundation. Authentication, roles, student records, fee processing and other ERP modules are not implemented by this phase.

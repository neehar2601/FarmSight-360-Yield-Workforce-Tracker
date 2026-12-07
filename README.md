# FarmSight 360 — Farmer, Workforce & Marketplace Frontend (`farm360_frontend`)

The `farm360_frontend` application (`:5173` dev / `:80` via Caddy) is the primary React 18 + Vite + Tailwind CSS web application for farmers, farm managers, and service providers.

---

## 🌟 Key Capabilities

1. **Multi-Farm Context & Identity**:
   - Switch between multiple farms seamlessly from the header selector; all crops, inventory, workers, bookings, and finances automatically scope to `(user_id, farm_id)`.
2. **Crops, Duplicate Crop Detection & Unified Segregation / Unit Conversion (`CropsPage.jsx`)**:
   - **Case-Insensitive Duplicate Crop Prompt**: Planting a crop that already exists on the active farm (e.g., `Tomato` vs `tomato`) triggers a modal offering to either **Discard** or **Append to Existing Crop** (automatically adding the new acreage and logging planting material usage against the existing crop).
   - **Unified Segregate Modal & `(grade, unit)` Stock Buckets**: Supports seasonal & perennial crops, weight (`kg`, `quintal`, `ton`) and count (`pieces`, `count`) harvest units, plain grade sorting (`Grade A/B`), and cross-unit or weight-shrinking processing (e.g., Coconut dehusking `600 pieces → 250 kg`, Coffee drying `400 kg → 120 kg`) with bucket-locked sales.
3. **Per-Farm Workforce, Piece-Rate Wages & Settle-and-Lock Payroll (`WorkersPage.jsx`)**:
   - **Isolated Per-Farm Workers**: Each farm manages its own private worker roster (name, role, phone, daily wage, location, skills) without cross-farm blocking or data exposure.
   - **Daily vs. Piece-Rate Attendance**: Any day can be priced either at the worker's daily wage or by piece-rate (`quantity × rate`, e.g., Arecanut dehusking `kg × ₹/kg` or Coconut plucking `trees × ₹/tree`) directly from the worker card or monthly attendance calendar.
   - **Wage Change Notice & Settle-and-Lock Payouts**: Editing a worker's daily wage applies going forward from today without repricing past days; payouts advance `settled_through`, locking prior attendance cells and carrying unpaid balances forward.
4. **Inventory, Machine Rentals & Unified Finance (`InventoryPage.jsx`, `FinancePage.jsx`)**:
   - Stock purchases, crop care applications, low-stock alerts, and **Log Machine Rental / Expense** modal (for hired harvesters, tractors, dehuskers, or a friend's machine, flat or `qty × rate`, optionally crop-tagged).
   - **Clean Cash-Flow vs. Crop-Cost Ledger**: Farm Overview (`All Crops`) shows actual cash inflows/outflows (sales, purchases, machine rentals, SP bills, worker payouts) with zero double entries; selecting a specific crop shows crop-level cost allocation (direct labor days/piece-rate rows, material usage, and crop-tagged rentals).
5. **Service Provider Marketplace & Portal (`/sp/*`)**:
   - Browse providers, book teams/individuals for a specific farm, review itemized invoices, and pay via Cash or Razorpay/UPI.

---

## ⚙️ Environment Variables (`.env`)

When served behind Caddy (`http://localhost`), leave the `VITE_*_URL` variables empty (`""`) so all API calls use relative paths on the same origin. When running Vite standalone without Caddy, point them to localhost ports:

```env
VITE_AUTH_SERVICE_URL=http://localhost:4000
VITE_FARM_SERVICE_URL=http://localhost:4001
VITE_WORKER_SERVICE_URL=http://localhost:4002
VITE_SP_SERVICE_URL=http://localhost:4003
```

---

## 🚀 Setup & Running Guide (Standalone vs. Docker)

### Option A: Standalone (Native Local / EC2)
```bash
cd farm360_frontend
npm install
npm run dev
```
- **Direct Vite URL**: `http://localhost:5173`
- **Via Caddy Reverse Proxy**: `http://localhost` (`:80`)

### Option B: Docker Environment
`farm360_frontend/Dockerfile` uses a multi-stage build (`node:20-alpine` build stage → `nginx:1.27-alpine` static SPA server on port `80`, proxied by Caddy).
```bash
# From workspace root
docker compose up -d --build frontend caddy
```

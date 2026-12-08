# MediSlot – Clinic Appointment Booking System (ITUE301 Set B)

MediSlot lets patients book and track doctor appointments, lets doctors move patients through a visit, and serves the doctor list from an in-memory cache.

**Stack:** React 18 + Vite + React Router (frontend) · Express 5 + JWT + bcrypt (bcryptjs) (backend) · MongoDB + Mongoose (database) · node-cache · Node.js EventEmitter

```
/backend   Express REST API (server.js, routes/, middleware/, models/, events/, listeners/, utils/)
/frontend  React app (src/pages, src/components, src/context)
```

---

## 1. MongoDB setup

Use either option:

- **Local:** install MongoDB Community Server and start it. The URI is `mongodb://127.0.0.1:27017/medislot`.
- **Atlas:** create a free cluster, add a database user, allow your IP, and copy the connection string, for example `mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/medislot`.

Collections are created automatically: `users`, `doctors`, `appointments`.

## 2. Backend: run instructions

```bash
cd backend
cp .env.example .env        # then edit MONGO_URI / JWT_SECRET / PORT
npm install
npm run seed                # 3 doctors (Dr. Neha Patel isAvailable:false) + doctor login account
npm start                   # same as: node server.js
```

The API runs at `http://localhost:5000/api/v1`.

**Seeded doctor login:** `doctor@medislot.com` / `doctor123`. Its role is set to `doctor` directly in the database, because the register endpoint always creates patients.

## 3. Frontend: run instructions

```bash
cd frontend
cp .env.example .env        # VITE_API_URL=http://localhost:5000/api/v1
npm install
npm run dev                 # http://localhost:5173
npm run build               # production build in dist/
```

## 4. REST endpoints (`/api/v1`)

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | /auth/register | Public | Register a patient (bcrypt hash, role always `patient`) |
| POST | /auth/login | Public | Verify password, return JWT `{id, role}`, expires in 1h |
| GET | /doctors | Public | List doctors with fees (node-cache 60s, `X-Cache` header) |
| PATCH | /doctors/:id | Doctor | Toggle `isAvailable` and invalidate the cache |
| POST | /appointments | Patient | Book: validation, 400 if doctor unavailable, 409 on slot clash, server-side fee |
| GET | /appointments/my | Patient | My appointments, newest first, populated doctor name and specialization |
| PATCH | /appointments/:id/cancel | Owner only | Cancel your own `booked` appointment (403 if not the owner, 400 if not booked) |
| PATCH | /appointments/:id/status | Doctor | Forward only: booked → checked-in → in-consultation → completed |

Body for `/status` is `{ "status": "checked-in" }`, which must be the next status. If you leave the body empty, the appointment moves to the next status.

**Middleware pipeline:**
- `requestLogger`, global, logs `[METHOD] [PATH] [STATUS] [ms]` on `res.on('finish')`
- `authGuard`, verifies the JWT and sets `req.user = {id, role}`, otherwise returns 401
- `authorize(...roles)`, returns 403
- `validateAppointment`, returns 400 before any database call
- `notFound`, returns 404
- `errorHandler`, registered last: ValidationError → 400 with a list, duplicate key 11000 → 409, CastError → 400, otherwise 500 with no stack trace

**Example: book an appointment** (`Authorization: Bearer <patient token>`)
```json
POST /api/v1/appointments
{ "doctorId": "<id from GET /doctors>", "date": "2026-12-10", "timeSlot": "09:30", "visitType": "video" }
```

## 5. Richardson Maturity Model

**Level 2.** The API exposes separate resources (`/doctors`, `/appointments/:id`) and uses HTTP verbs (GET/POST/PATCH) with meaningful status codes (200, 201, 400, 401, 403, 404, 409, 500). It does not return hypermedia links (HATEOAS), so it does not reach Level 3.

## 6. Bundle size before and after lazy loading (Task 2)

To get the "before" number, temporarily change the `lazy(...)` line in `frontend/src/App.jsx` to `import DoctorPanel from './pages/DoctorPanel.jsx';`, run `npm run build`, then revert the change and build again.

| Build | Main JS bundle (`index-*.js`) | Separate DoctorPanel chunk |
|---|---|---|
| Before lazy loading | 182.03 kB (gzip 58.60 kB) | none (DoctorPanel inside the main bundle) |
| After lazy loading | 182.50 kB (gzip 59.02 kB) | `DoctorPanel-MEd_OXyM.js` 0.70 kB (gzip 0.37 kB) |

Network tab under Slow 3G: `DoctorPanel-*.js` downloads only when `/doctor` is opened.

Analysis: lazy loading moved DoctorPanel into its own 0.70 kB chunk that patients never download. The main bundle grew slightly (+0.47 kB) because React.lazy, Suspense and Vite's dynamic-import loader are added to it, and DoctorPanel is still a small placeholder. The saving grows as the doctor tools grow, because every byte added to DoctorPanel stays out of the bundle patients load.

## 7. Cache timings: GET /api/v1/doctors (Task 5b)

| Request | X-Cache | Response time (ms) |
|---|---|---|
| 1 | MISS | 8 |
| 2 | MISS | 4 |
| 3 | MISS | 8 |
| 1 | HIT | 5 |
| 2 | HIT | 5 |
| 3 | HIT | 5 |
| **Average MISS** | | 6.67 |
| **Average HIT** | | 5.00 |

To get a MISS, call `PATCH /doctors/:id` as the doctor, or wait 60 s.

Interpretation: a HIT skips the MongoDB query and is served from process memory, so it averaged 5.00 ms against 6.67 ms for a MISS (about 25% faster, 1.33×); the gap is small here because MongoDB runs locally with only 3 doctors, and it grows with a remote database or a larger collection.

## 8. Event-driven reminder (Task 5c)

`events/appointmentEvents.js` exports one shared `AppointmentEvents extends EventEmitter`. `POST /appointments` sends the 201 response and then emits `appointment-booked`. `listeners/reminderListener.js` is registered once in `server.js`. It logs `[REMINDER] start`, waits 2 s, then logs `[REMINDER] done`, and it is wrapped in try/catch so a failure never crashes the server. The requestLogger line for `POST /api/v1/appointments [201]` appears about 2 s **before** `[REMINDER] done`.

## 9. Scaling analysis: 3 instances behind a load balancer (Task 5d)

- **node-cache** lives inside each process. A `PATCH /doctors/:id` on instance A clears only A's cache, so B and C keep serving stale availability for up to 60 s. The fix is a shared cache such as Redis, so one `DEL` invalidates it for everyone.
- **The in-process EventEmitter** only reaches listeners in the same process. If an instance crashes, its queued reminders are lost, and nothing balances the work across instances. The fix is a message queue or broker (BullMQ on Redis, RabbitMQ) with separate worker processes.
- **The slot-clash check** is a separate `findOne` followed by `create`. Two instances can both find no clash at the same moment and both insert, which double-books the slot. The fix is a unique partial index on `{doctorId, date, timeSlot}` for non-cancelled appointments, so MongoDB rejects the second insert with code 11000 and the API maps that to 409. A transaction is another option.
- **Stateless service design:** keep no shared state in instance memory. Put the cache, events and consistency rules in shared infrastructure (Redis, a queue, database constraints). Any instance can then serve any request, and instances can be added or removed freely.

## 10. Test accounts

| Role | Email | Password |
|---|---|---|
| Doctor | doctor@medislot.com | doctor123 |
| Patient | register on the Login page or with `POST /auth/register` | |

# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Patients of MediSlot, a multi-speciality clinic, are the primary users. They book a visit with a doctor for a date and time slot, choose in-person or video, and track or cancel their bookings. Doctors are secondary users: they log in to a Doctor Panel to move patients through the visit. Its UI is a placeholder for now.

## Product Purpose

MediSlot replaces the phone-and-paper appointment register. Success means no two patients can hold the same doctor, date and slot, patients can see their own bookings, and the doctor list loads quickly during the morning rush.

## Positioning

A slot belongs to exactly one patient. The server rejects a clash with a 409 and frees a cancelled slot for rebooking, so the screen shows what is actually held rather than what someone wrote in a register.

## Operating Context

This is a college open-book practical exam project (ITUE301 AWDF, Set B, CHARUSAT). The examiner checks functionality in a viva and from report screenshots. The app runs locally with a Vite React frontend on port 5173, an Express API on port 5000 and MongoDB.

## Capabilities and Constraints

- Allowed time slots: 09:00–12:30, every 30 minutes (8 slots).
- Fee: the doctor's consultationFee, or 80% of it, rounded, for a video visit. The server is the authority; the UI shows a live preview.
- Statuses: booked → checked-in → in-consultation → completed, plus cancelled. Only a booked appointment can be cancelled.
- Fixed exam requirements must not change:
  - pages: Login, BookAppointment, MyAppointments, and a lazy-loaded DoctorPanel
  - routes: `/`, `/book`, `/my-appointments`, `/doctor`
  - NavBar uses `Link`
  - AppointmentCard props, a status colour-map pill, a VIDEO tag, and a Cancel button shown only when status is booked
  - the payable fee is derived during render
  - status and visit-type filters run on the fetched array
  - the loading and error states and their exact error message
- React 18, React Router 6 and plain CSS. No UI library.

## Brand Commitments

The name is MediSlot. The user asked for a professional, clinic-grade look that is neither a generic AI aesthetic nor a plain admin template. The user's own reference board shows clean doctor-appointment apps.

## Evidence on Hand

Three seeded doctors: Dr. Asha Mehta (General Physician, ₹500), Dr. Rohan Shah (Cardiologist, ₹1200) and Dr. Neha Patel (Dermatologist, ₹800, unavailable). There are no doctor photos, testimonials or clinic address, and none may be invented.

## Product Principles

1. Clinic-grade trust: the screen reads like a real clinic system an examiner believes.
2. A held slot is unambiguous: availability, clashes and status are always explicit.
3. Patient first: booking and tracking are the fastest paths.
4. Exam requirements are untouchable, and styling never hides a required element.

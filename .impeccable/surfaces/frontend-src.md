---
version: 1
slug: "frontend-src"
primary_target: "frontend/src"
related_targets: []
---

# MediSlot patient app (Login, Book Appointment, My Appointments, Doctor Panel)

Scope: the whole authenticated patient app plus login. Mode: Operate. Build: code-led (operate). Roll degraded (no challengers); user chose the assigned direction "Token Board" over the pick (OPD Case Paper) and the category standard.

Audience/job: patients book a doctor + date + slot and track it; doctors reach a placeholder panel. Constraints: every exam requirement listed in PRODUCT.md stays intact (routes, Link nav, AppointmentCard props/colour-map pill/VIDEO tag/Cancel-only-when-booked, derived fee text "Payable fee: ₹", filters on fetched array, exact error copy).

## Direction contract

THESIS: A booking is a clinic token you hold: the slot time is the number on it. Refuses the category default of rounded white doctor cards with stock photos and a soft-blue gradient hero.

OWN-WORLD: Waiting-room token board. Ink-navy shell (#0F2436) for the top bar and token chips; cool blue-grey ground (#EDF2F6); white work surfaces with hairline borders; clinical blue (#1559A8) only for primary actions and selection; token amber (#F4B23E) only for slot numerals on ink. System sans, tabular numerals everywhere data appears. Authored stroke SVG icons, one weight.

STORY: The patient picks a doctor, a date and a slot tile, sees the token they will hold with its fee, books it, and later finds every token in a dense list where status and the one available action (Cancel) are unmistakable.

FIRST VIEWPORT: Book page: ink top bar with wordmark and nav; page title and one-line purpose; left column the form (doctor radio list with initials, speciality and fee; date; 4x2 slot token tiles; In-person/Video segmented control); right column a sticky ink token summary showing the chosen slot as a large amber numeral, doctor, date, visit type, "Payable fee: ₹X" and the primary Book button.

FORM: Token-board shell over standard web controls; signature move = slot times and appointment tokens set as amber tabular numerals on ink chips (slot picker tiles, summary token, each appointment row's leading chip). Own list position 7. seed:d98bcdc5c4ab9dda

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

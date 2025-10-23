# **App Name**: HospitalFlow

## Core Features:

- Referral Creation: Allows участковый врач to create referrals with patient details, diagnosis (ICD-10), priority, and desired date.
- Patient Admission Management: Enables врач приёмного to manage patient admissions, including medical examination, consent, and bed allocation.
- Bed Management: Provides старшая медсестра with tools to manage bed statuses (ready, occupied, reserved, repair), plan discharges, and initiate transfers.
- Queue Management: Manages queues based on priority, desired date, and time of queuing; supports a waiting list and overbooking (configurable).
- Public Display: Displays a queue of patients with masked names, time, and consulting room, with audio alerts; supports RU/KZ localization.
- Analytics Dashboard: Presents key performance indicators (KPIs) related to bed occupancy, patient turnover, and hospitalization data for managers and administrators.
- REST API: Provides a REST API (/api/v1) for future integrations, including endpoints for referrals, admissions, and bed management.

## Style Guidelines:

- Primary color: Deep blue (#1A237E) to convey trust and professionalism, drawing from the reliable and critical nature of hospital administration.
- Background color: Very light gray (#F5F5F5), close in hue to the primary, for a clean and modern look.
- Accent color: Purple (#7B1FA2) to highlight interactive elements and key information.
- Body and headline font: 'Inter', a sans-serif font, for a modern and neutral look; well-suited to both headlines and body text.
- Use consistent and clear icons for patient statuses, bed availability, and department functions.
- Employ a clean and structured layout to ensure clarity and ease of use across all roles.
- Subtle transitions and animations to guide users through workflows, such as patient admission or bed transfers.
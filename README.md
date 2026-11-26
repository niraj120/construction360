# Quality 360 (Lodha)

Brand name, logo and banner photo are configured in `frontend/src/lib/brand.ts` and `frontend/public/brand/`.

Configurable platform for a department's field team: site inspection checklists, reference library, formats, training media and a project-wise expert directory, with role-based approvals.

## Structure

- `docs/business-plan.html` – business requirements and flow diagrams (for approval)
- `frontend/` – React + TypeScript web app (mobile-first, glassmorphism UI) running on sample data
- `backend/` – API, to be built in phase 3

## Run the frontend

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

## Demo tips

- Use **Demo · view as** (bottom of the sidebar) to switch between Department Head, Admin, Approver, Field User and Viewer. The menu and actions change with the role's permissions.
- `Ctrl + K` opens global search.
- The theme toggle in the top bar switches light and dark.
- Data is stored in the browser (localStorage). The reset button next to the role switcher restores the sample data.

## Frontend map

| Area | Path | Notes |
|---|---|---|
| Dashboard | `src/pages/Dashboard.tsx` | Head KPIs and charts; field users get a "today" view |
| M1 Inspections | `src/pages/Inspections.tsx`, `VisitRunner.tsx` | Schedule, check-in with GPS, fill, photos, signature, submit, approve |
| Form Builder | `src/pages/Forms.tsx`, `FormBuilder.tsx` | Drag-and-drop fields, scoring weights, conditional logic, preview, versioned publish |
| Approvals | `src/pages/Approvals.tsx` | Visits, documents, media awaiting the current role |
| M2 + M4 Documents | `src/pages/Documents.tsx` | One engine; Methodology and Formats are configured modules |
| M3 Training | `src/pages/Training.tsx` | Video/photo library, mandatory items, upload + review |
| M5 Experts | `src/pages/Experts.tsx` | Project-wise, Call (`tel:`) and WhatsApp (`wa.me`) with prefilled message |
| Settings | `src/pages/Admin.tsx` | Users, role permission matrix, approval flows, document modules, projects/sites |
| State & rules | `src/lib/store.ts` | Zustand store: approval engine, scoring, escalation |

## Known limits of the sample-data build

- Uploaded files and videos are kept only for the browser session; the backend will store them.
- Earlier template versions are not kept separately yet; visits show the current fields.
- No real login; roles are switched from the sidebar for the demo.

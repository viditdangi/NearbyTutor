# CampusTutor

CampusTutor is a React + Vite prototype with role-based Tutor, Parent, Student, and Admin workspaces. Shared prototype records and sessions are stored in LocalStorage.

## Run locally

```sh
npm install
npm run dev
```

## Demo accounts

| Role | Email | Password |
| --- | --- | --- |
| Tutor | `tutor@campustutor.app` | `Tutor123!` |
| Parent | `parent@campustutor.app` | `Parent123!` |
| Student | `student@campustutor.app` | `Student123!` |
| Admin | `admin@campustutor.app` | `Admin123!` |

Admin accounts cannot be registered from the public sign-up form. Student sign-up requires a parent account email (a registered parent or the demo parent).

## Prototype workflows

- A tutor sign-up adds an unverified profile. Admins can approve it in **Tutor Verification**; only approved tutors appear in the parent's tutor finder.
- Parents can add children and request tutor demos. Tutors accept or decline requests; accepted requests create a shared booking.
- Tutors can assign homework, which students submit from their Homework page. Parent and student views use the same LocalStorage collections.
- Refreshing preserves both the signed-in role and shared records. Use the user menu to log out.

This is a front-end prototype. Authentication, payments, verification documents, and user data are simulated in the browser and are not suitable for production use.

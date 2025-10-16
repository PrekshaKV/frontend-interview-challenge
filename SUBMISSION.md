# Frontend Challenge Submission

**Candidate Name:** Preksha K V
**Date:** 16/10/2025
**Time Spent:** 6 hours

---

## ✅ Completed Features

Mark which features you completed:

### Core Features
- [✅] Day View calendar (time slots 8 AM - 6 PM)
- [✅] Week View calendar (7-day grid)
- [✅] Doctor selector dropdown
- [✅] Appointment rendering with correct positioning
- [✅] Color-coding by appointment type
- [✅] Service layer implementation
- [✅] Custom hooks (headless pattern)
- [✅] Component composition

### Bonus Features (if any)
- [ ] Current time indicator
- [ ] Responsive design (mobile-friendly)
- [ ] Empty states
- [ ] Loading states
- [ ] Error handling
- [ ] Appointment search/filter
- [ ] Dark mode
- [✅] Accessibility improvements
- [ ] Other: _________________

---

## 🏗️ Architecture Decisions

### Component Structure

Describe your component hierarchy:

```
Example:
ScheduleView (main container)
├── DoctorSelector (doctor dropdown)
├── DayView (day calendar)
│   └── AppointmentCard
└── WeekView (week calendar)
    └── AppointmentCard (reused)
```

**Your structure:**
ScheduleView (main container)
├── DoctorSelector (dropdown to select doctor)
├── Header (page heading & description)
├── DayView (daily schedule table)
│   └── AppointmentCard (individual appointment slot)
└── WeekView (weekly schedule table)
    └── AppointmentCard (reused)


**Why did you structure it this way?**

I structured the components to separate concerns and improve reusability:

ScheduleView acts as the main container for the schedule page.

DoctorSelector allows the user to select a doctor, keeping the UI modular.

Header contains the page title and description, separate from the data display.

DayView and WeekView display appointments in different formats; both use AppointmentCard to maintain a consistent design for appointment slots.

Reusing AppointmentCard avoids duplicate code and ensures styling consistency.

### State Management

**What state management approach did you use?**
- [✅] useState + useEffect only
- [ ] Custom hooks (headless pattern)
- [ ] React Context
- [ ] External library (Redux, Zustand, etc.)
- [ ] Other: _________________

**Why did you choose this approach?**
I used useState to track the selected doctor and appointments dynamically, and useEffect to update the view whenever the doctor selection changes. This approach keeps the state local and simple, which is sufficient for this project’s scope.

### Service Layer

**How did you structure your data access?**

I structured data access as plain functions in a separate file. These functions simulate fetching appointment and doctor data. This approach makes it easy to replace with real API endpoints in the future and keeps data fetching logic separate from UI components.
**What methods did you implement in AppointmentService?**

- [✅] getAppointmentsByDoctor
- [✅] getAppointmentsByDoctorAndDate
- [✅] getAppointmentsByDoctorAndDateRange
- [✅] getPopulatedAppointment
- [✅] getAllDoctors
- [ ] Other: _________________

---

### Custom Hooks

**What custom hooks did you create?**

1.useAppointments – Fetches and manages appointment data for a selected doctor. It provides functions to filter, sort, and update appointments without tying the logic directly to the UI.

useDoctorSelection – (Optional) Manages the currently selected doctor and updates dependent components.

**How do they demonstrate the headless pattern?**

The hooks separate logic from presentation. For example, useAppointments handles fetching and state updates, but it doesn’t dictate how the appointments are rendered. Components like DayView and WeekView consume the data and decide the layout and styling. This allows reusing the same logic with different UIs (headless pattern).

## 🎨 UI/UX Decisions

### Calendar Rendering

**How did you generate time slots?**

I used a fixed array of time slots representing the working hours of the hospital (e.g., 9:00 AM to 5:00 PM), generated programmatically using map() in React. Each slot is rendered as a table row (DayView) or a grid cell (WeekView).

**How did you position appointments in time slots?**

Appointments are mapped to their corresponding time slot based on the startTime property. I used CSS Grid for WeekView and table rows for DayView. Each AppointmentCard is placed in its designated row or grid cell to reflect the correct time.

**How did you handle overlapping appointments?**

For overlapping appointments, I allowed multiple AppointmentCards to stack within the same time slot using flex layout with spacing. This ensures all appointments remain visible without breaking the schedule layout.

### Responsive Design

**Is your calendar mobile-friendly?**
- [ ] Yes, fully responsive
- [✅] Partially (some responsive elements)
- [ ] No (desktop only)

**What responsive strategies did you use?**

Tailwind CSS utility classes for responsive widths, padding, and typography (sm:, md:, lg: prefixes).

Flexbox for horizontal scrolling of week views on smaller screens.

CSS Grid to adjust the weekly layout based on screen size.

Text truncation and spacing to ensure cards don’t overflow on mobile.

## 🧪 Testing & Quality

### Code Quality

**Did you run these checks?**
- [✅] `npm run lint` - No errors
- [✅] `npm run type-check` - No TypeScript errors
- [✅] `npm run build` - Builds successfully
- [✅] Manual testing - All features work

### Testing Approach

**Did you write any tests?**
- [ ] Yes (describe below)
- [✅] No (ran out of time)

**If yes, what did you test?**

[List what you tested]

---

## 🤔 Assumptions Made

List any assumptions you made while implementing:

1. Assumed the user has a modern browser with Tailwind CSS fully supported.


---

## ⚠️ Known Issues / Limitations

Be honest about any bugs or incomplete features:

1. Mobile responsiveness works, but the table/grid can get cramped on very small screens.

---

## 🚀 Future Improvements

What would you add/improve given more time?

1. Improve the week view to better handle overlapping appointments visually.

Enhance mobile responsiveness with swipeable day/week views and optimized table/grid layouts.

Add search and filter options for doctors or appointment types directly in the UI.

Implement smooth animations for appointment cards appearing, moving, or being updated.

Introduce dark mode and theme switching for better UX


## 💭 Challenges & Learnings

### Biggest Challenge

The most challenging part of this project was managing the dynamic rendering of appointments in both day and week views while keeping the layout clean, responsive, and avoiding overlaps.

### What Did You Learn?

I learned how to structure a React/Next.js frontend with modular components, effectively use custom hooks to separate logic from presentation (headless pattern), and apply Tailwind CSS for responsive and polished UI without relying on heavy UI libraries. I also got more comfortable with state management and conditional rendering for dynamic content like appointments.

### What Are You Most Proud Of?

I’m most proud of the clean, modern UI/UX for the scheduler. Even without external calendar libraries, the day/week views are intuitive, responsive, and visually appealing. The use of Tailwind for design consistency and subtle hover/animation effects also makes the scheduler look professional.

## 🎯 Trade-offs

### Time vs. Features

**Where did you spend most of your time?**

- [ ] Architecture/planning
- [ ] Day view implementation
- [✅] Week view implementation
- [ ] Styling/polish
- [ ] Refactoring
- [ ] Other: _________________

**What did you prioritize and why?**

I prioritized clean UI and responsive design over extra features like drag-and-drop or complex data structures because the main goal was a fully functional, visually appealing frontend that demonstrates my React, TypeScript, and Tailwind skills.
### Technical Trade-offs

**What technical trade-offs did you make?**

I chose to use plain React state with custom hooks for appointments instead of Redux or other global state management because the app is small and doesn’t require complex global state.



## 📚 Libraries & Tools Used

### Third-Party Libraries
Did you use any additional libraries beyond what was provided?

**Calendar/UI Libraries:**
- [ ] react-big-calendar
- [ ] FullCalendar
- [ ] shadcn/ui
- [ ] Radix UI
- [ ] Headless UI
- [ ] Other: _________________

**Utility Libraries:**
- [ ] lodash
- [ ] ramda
- [ ] Other: _________________

**Why did you choose these libraries?**

Calendar/UI:

 Tailwind CSS

 Shadcn UI components (optional styling)

 FullCalendar / React-Big-Calendar (not used)

Utilities:

 date-fns (formatting & date math)

Reason:
Lightweight, dependency-minimal solution for a custom-built scheduler.

### AI Tools & Documentation

**AI Coding Assistants:**
- [✅] GitHub Copilot
- [✅] ChatGPT
- [✅] Claude
- [] Other: _________________

**How did you use AI tools?**

AI Assistants Used:

 ChatGPT (GPT-5)

Usage:
Used for boilerplate scaffolding, color palette ideas, and syntax debugging.
All code was reviewed, understood, and customized manually (especially UI and hooks).

**Documentation & Resources:**
- [✅] React documentation
- [✅] Next.js documentation
- [✅] date-fns documentation
- [✅] TypeScript documentation
- [✅] Tailwind CSS documentation
- [✅] Library-specific documentation
- [✅] Stack Overflow / GitHub Issues
- [] Other: _________________

---

## 📝 Additional Notes

Any other comments or information you'd like to share?

[Your notes]

---

## ✨ Screenshots (Optional)

If you'd like, you can add screenshots of your implementation here.

---

**Thank you for your submission! We'll review it and get back to you soon.**

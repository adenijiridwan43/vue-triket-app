# Triket - Vue.js Implementation 🎫

A modern, responsive ticket management system built with **Vue 3**, **Pinia**, **Vue Router**, and **Tailwind CSS**.

## 🚀 Features

✅ **Authentication** - Login/Signup with form validation and mock auth  
✅ **Protected Routes** - Dashboard and Tickets pages require authentication  
✅ **Dashboard** - Overview statistics and quick actions  
✅ **Full CRUD Operations** - Create, Read, Update, Delete tickets  
✅ **Real-time Validation** - Inline error messages and toast notifications  
✅ **Responsive Design** - Mobile-first, works on all devices  
✅ **Status Management** - Color-coded status badges (Open, In Progress, Closed)  
✅ **Persistent State** - Data saved to localStorage via Pinia  

## 🛠️ Tech Stack

- **Vue 3.5** - Composition API with `<script setup>`
- **Vite 7** - Lightning-fast build tool
- **Pinia 2.2** - State management with persistence
- **Vue Router 4** - Client-side routing with guards
- **Tailwind CSS 4** - Utility-first CSS framework
- **Lucide Vue Next** - Beautiful icon library
- **LocalStorage** - Session and data persistence

## 📁 Project Structure

```
vue-app/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppHeader.vue
│   │   │   ├── AppFooter.vue
│   │   │   └── Container.vue
│   │   ├── ui/
│   │   │   ├── BaseButton.vue
│   │   │   ├── BaseInput.vue
│   │   │   ├── BaseSelect.vue
│   │   │   ├── TextArea.vue
│   │   │   ├── Modal.vue
│   │   │   └── ToastNotification.vue
│   │   ├── dashboard/
│   │   │   ├── StatCard.vue
│   │   │   └── QuickActions.vue
│   │   └── tickets/
│   │       ├── TicketCard.vue
│   │       ├── TicketForm.vue
│   │       └── StatusBadge.vue
│   ├── views/
│   │   ├── LandingPage.vue
│   │   ├── LoginPage.vue
│   │   ├── SignupPage.vue
│   │   ├── Dashboard.vue
│   │   ├── TicketsPage.vue
│   │   └── NotFound.vue
│   ├── router/
│   │   └── index.js
│   ├── store/
│   │   └── index.js (Pinia store)
│   ├── styles/
│   │   └── main.css
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎯 Setup Instructions

### Prerequisites

- **Node.js** 18+ and npm/yarn
- Modern browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Navigate to the Vue app directory:**
   ```bash
   cd vue-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser:**
   ```
   http://localhost:5174
   ```

### Build for Production

```bash
npm run build
# or
yarn build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 🎨 Design System

### Max Width Container
All content is centered with a `max-width: 1440px` on large screens.

### Color Scheme

**Status Colors:**
- 🟢 Open → Green (`#10B981`)
- 🟡 In Progress → Amber (`#F59E0B`)
- ⚪ Closed → Gray (`#6B7280`)

**Brand Colors:**
- Primary → Indigo (`#4F46E5`)
- Secondary → Cyan (`#06B6D4`)

### Typography
- Font Family: System fonts (Apple, Segoe UI, Roboto)
- Headings: Bold, extrabold weights
- Body: Regular, medium weights

### Components

**Hero Section:**
- Wavy SVG background at bottom
- Decorative blur circles
- Gradient background

**Card Layouts:**
- Rounded corners (`rounded-xl`, `rounded-2xl`)
- Soft shadows with hover effects
- Border hover states

## 🔐 Authentication

### Mock Authentication System

This app uses **mock authentication** for demonstration purposes.

**Session Storage:**
- Key: `ticketapp_session`
- Stored in: `localStorage`
- Contains: `{ token, user }`

**Login:**
- Any email/password combination works
- Session persists across page refreshes

**Protected Routes:**
- `/dashboard` - Requires authentication
- `/tickets` - Requires authentication

**Public Routes:**
- `/` - Landing page
- `/auth/login` - Login page
- `/auth/signup` - Signup page

### Test Credentials

Use **any email and password** to login:
```
Email: test@triket.com
Password: password123
```

## 📝 Validation Rules

### Ticket Validation

**Required Fields:**
- `title` (max 100 characters)
- `status` (must be: `open`, `in_progress`, `closed`)

**Optional Fields:**
- `description` (max 500 characters)
- `priority` (must be: `low`, `medium`, `high`)

**Error Display:**
- Inline errors below form fields
- Toast notifications for success/failure
- Real-time validation on form submission

### Auth Validation

**Login:**
- Email: Must be valid email format
- Password: Required

**Signup:**
- Email: Must be valid email format
- Password: Minimum 6 characters
- Name: Optional

## 🧪 Key Vue Features Used

### Composition API
All components use `<script setup>` syntax for cleaner, more concise code.

### Reactive State
```vue
<script setup>
import { ref, computed, watch } from 'vue'

const count = ref(0)
const doubled = computed(() => count.value * 2)

watch(count, (newVal) => {
  console.log(`Count changed to ${newVal}`)
})
</script>
```

### Pinia Store
Centralized state management with actions and getters:
```javascript
const store = useTicketStore()
store.createTicket(data)
store.login(email, password)
```

### Vue Router
Navigation guards for protected routes:
```javascript
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !store.isAuthenticated) {
    next('/auth/login')
  } else {
    next()
  }
})
```

### Component Communication
- **Props** - Parent to child data flow
- **Emits** - Child to parent events
- **Provide/Inject** - Deep component communication (not used here, but available)

## 🎭 Component Patterns

### Reusable UI Components

**BaseButton.vue:**
- Multiple variants (primary, secondary, danger, ghost, outline)
- Loading states
- Icon support
- Size options (sm, md, lg, xl)

**BaseInput.vue:**
- Two-way binding with `v-model`
- Error state styling
- Label and placeholder support

**Modal.vue:**
- Teleport to body
- Backdrop click to close
- Smooth animations

### Conditional Rendering

```vue
<template>
  <div v-if="loading">Loading...</div>
  <div v-else-if="error">Error: {{ error }}</div>
  <div v-else>{{ data }}</div>
</template>
```

### List Rendering

```vue
<template>
  <div v-for="ticket in tickets" :key="ticket.id">
    <TicketCard :ticket="ticket" />
  </div>
</template>
```

## 🚨 Error Handling

### Form Errors
Displayed inline below form fields and in toast notifications.

### Network Errors
Simulated with delays. Real API calls would use `try/catch` blocks.

### Unauthorized Access
Redirects to `/auth/login` with router navigation guards.

### Session Expiry
Handled by checking `localStorage` on app mount and route changes.

## ♿ Accessibility Features

- ✅ Semantic HTML elements (`<header>`, `<main>`, `<footer>`, `<nav>`)
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Focus states on buttons and inputs
- ✅ Color contrast ratios meet WCAG AA standards
- ✅ Alt text for decorative elements (aria-hidden)

## 📱 Responsive Breakpoints

```css
sm: 640px   /* Small devices */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (desktops) */
xl: 1280px  /* Extra large devices */
2xl: 1536px /* 2X large devices */
```

## 🐛 Known Issues

- None currently! 🎉

## 🔄 Differences from React Version

| Feature | React | Vue |
|---------|-------|-----|
| State Management | Zustand | Pinia |
| Routing | React Router | Vue Router |
| Component Syntax | JSX | SFC (Single File Components) |
| Reactivity | useState/useEffect | ref/reactive/watch |
| Icons | lucide-react | lucide-vue-next |

## 📚 Learning Resources

- [Vue 3 Docs](https://vuejs.org/)
- [Pinia Docs](https://pinia.vuejs.org/)
- [Vue Router Docs](https://router.vuejs.org/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Vite Docs](https://vitejs.dev/)

## 🤝 Contributing

This is a demo project for a stage 2 frontend challenge. Feel free to fork and improve!

## 📄 License

MIT License - feel free to use this project for learning purposes.

---

**Built Vue 3 + Vite**


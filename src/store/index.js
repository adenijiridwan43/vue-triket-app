import { defineStore } from 'pinia'

// Mock initial tickets data
const mockTickets = [
  {
    id: '1',
    title: 'Fix login bug',
    description: 'Users cannot log in with correct credentials',
    status: 'open',
    priority: 'high',
    createdAt: new Date('2025-10-20').toISOString(),
    updatedAt: new Date('2025-10-20').toISOString(),
  },
  {
    id: '2',
    title: 'Update dashboard UI',
    description: 'Redesign dashboard with modern components',
    status: 'in_progress',
    priority: 'medium',
    createdAt: new Date('2025-10-21').toISOString(),
    updatedAt: new Date('2025-10-22').toISOString(),
  },
  {
    id: '3',
    title: 'Add email notifications',
    description: 'Send email when ticket status changes',
    status: 'closed',
    priority: 'low',
    createdAt: new Date('2025-10-18').toISOString(),
    updatedAt: new Date('2025-10-23').toISOString(),
  },
]

// Utility function to generate unique IDs
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// Validation utilities
const validateTicket = (ticket) => {
  const errors = {}

  if (!ticket.title || ticket.title.trim() === '') {
    errors.title = 'Title is required'
  } else if (ticket.title.length > 100) {
    errors.title = 'Title must be less than 100 characters'
  }

  const validStatuses = ['open', 'in_progress', 'closed']
  if (!ticket.status) {
    errors.status = 'Status is required'
  } else if (!validStatuses.includes(ticket.status)) {
    errors.status = 'Status must be one of: open, in_progress, closed'
  }

  if (ticket.description && ticket.description.length > 500) {
    errors.description = 'Description must be less than 500 characters'
  }

  if (ticket.priority && !['low', 'medium', 'high'].includes(ticket.priority)) {
    errors.priority = 'Priority must be one of: low, medium, high'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

const validateAuth = (email, password, isSignup = false) => {
  const errors = {}

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email || email.trim() === '') {
    errors.email = 'Email is required'
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address'
  }

  if (!password || password.trim() === '') {
    errors.password = 'Password is required'
  } else if (isSignup && password.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const useTicketStore = defineStore('ticket', {
  state: () => ({
    // Auth state
    user: null,
    isAuthenticated: false,
    authToken: null,

    // Tickets state
    tickets: mockTickets,
    currentTicket: null,

    // UI state
    loading: false,
    error: null,
    toast: null,
    formErrors: {},
  }),

  getters: {
    getStats: (state) => {
      return {
        total: state.tickets.length,
        open: state.tickets.filter((t) => t.status === 'open').length,
        inProgress: state.tickets.filter((t) => t.status === 'in_progress').length,
        closed: state.tickets.filter((t) => t.status === 'closed').length,
      }
    },
  },

  actions: {
    // Auth actions
    async login(email, password) {
      this.loading = true
      this.error = null
      this.formErrors = {}

      const validation = validateAuth(email, password)
      if (!validation.isValid) {
        this.loading = false
        this.formErrors = validation.errors
        this.toast = {
          type: 'error',
          message: 'Please fix the errors in the form',
        }
        return false
      }

      await new Promise((resolve) => setTimeout(resolve, 800))

      const mockUser = {
        id: generateId(),
        email: email,
        name: email.split('@')[0],
      }

      const mockToken = `token_${generateId()}`

      localStorage.setItem(
        'ticketapp_session',
        JSON.stringify({
          token: mockToken,
          user: mockUser,
        })
      )

      this.user = mockUser
      this.isAuthenticated = true
      this.authToken = mockToken
      this.loading = false
      this.toast = {
        type: 'success',
        message: `Welcome back, ${mockUser.name}!`,
      }

      return true
    },

    async signup(email, password, name) {
      this.loading = true
      this.error = null
      this.formErrors = {}

      const validation = validateAuth(email, password, true)
      if (!validation.isValid) {
        this.loading = false
        this.formErrors = validation.errors
        this.toast = {
          type: 'error',
          message: 'Please fix the errors in the form',
        }
        return false
      }

      await new Promise((resolve) => setTimeout(resolve, 800))

      const mockUser = {
        id: generateId(),
        email: email,
        name: name || email.split('@')[0],
      }

      const mockToken = `token_${generateId()}`

      localStorage.setItem(
        'ticketapp_session',
        JSON.stringify({
          token: mockToken,
          user: mockUser,
        })
      )

      this.user = mockUser
      this.isAuthenticated = true
      this.authToken = mockToken
      this.loading = false
      this.toast = {
        type: 'success',
        message: `Account created successfully! Welcome, ${mockUser.name}!`,
      }

      return true
    },

    logout() {
      localStorage.removeItem('ticketapp_session')
      this.user = null
      this.isAuthenticated = false
      this.authToken = null
      this.tickets = mockTickets
      this.currentTicket = null
      this.toast = {
        type: 'info',
        message: 'You have been logged out',
      }
    },

    restoreSession() {
      try {
        const session = localStorage.getItem('ticketapp_session')
        if (session) {
          const { token, user } = JSON.parse(session)
          this.user = user
          this.isAuthenticated = true
          this.authToken = token
          return true
        }
      } catch (error) {
        console.error('Failed to restore session:', error)
        localStorage.removeItem('ticketapp_session')
      }
      return false
    },

    // Ticket CRUD actions
    async createTicket(ticketData) {
      this.loading = true
      this.error = null
      this.formErrors = {}

      const validation = validateTicket(ticketData)
      if (!validation.isValid) {
        this.loading = false
        this.formErrors = validation.errors
        this.toast = {
          type: 'error',
          message: 'Please fix the errors in the form',
        }
        return false
      }

      await new Promise((resolve) => setTimeout(resolve, 500))

      const newTicket = {
        ...ticketData,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      this.tickets = [newTicket, ...this.tickets]
      this.loading = false
      this.formErrors = {}
      this.toast = {
        type: 'success',
        message: 'Ticket created successfully!',
      }

      return newTicket
    },

    async updateTicket(ticketId, updatedData) {
      this.loading = true
      this.error = null
      this.formErrors = {}

      const validation = validateTicket(updatedData)
      if (!validation.isValid) {
        this.loading = false
        this.formErrors = validation.errors
        this.toast = {
          type: 'error',
          message: 'Please fix the errors in the form',
        }
        return false
      }

      await new Promise((resolve) => setTimeout(resolve, 500))

      let updatedTicket = null
      this.tickets = this.tickets.map((ticket) =>
        ticket.id === ticketId
          ? (updatedTicket = { ...ticket, ...updatedData, updatedAt: new Date().toISOString() })
          : ticket
      )

      this.loading = false
      this.formErrors = {}
      this.currentTicket = null
      this.toast = {
        type: 'success',
        message: 'Ticket updated successfully!',
      }

      return updatedTicket
    },

    async deleteTicket(ticketId) {
      this.loading = true
      this.error = null

      await new Promise((resolve) => setTimeout(resolve, 500))

      this.tickets = this.tickets.filter((ticket) => ticket.id !== ticketId)
      this.loading = false
      this.toast = {
        type: 'success',
        message: 'Ticket deleted successfully!',
      }

      return true
    },

    setCurrentTicket(ticket) {
      this.currentTicket = ticket
      this.formErrors = {}
    },

    // UI actions
    clearToast() {
      this.toast = null
    },

    clearFormErrors() {
      this.formErrors = {}
    },

    setError(error) {
      this.error = error
      this.toast = {
        type: 'error',
        message: error,
      }
    },

    clearError() {
      this.error = null
    },
  },

  persist: {
    paths: ['tickets', 'user', 'isAuthenticated', 'authToken'],
  },
})
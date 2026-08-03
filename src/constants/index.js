export const STORAGE_KEYS = {
  EVENTS: 'chronoflow_events',
  THEME: 'chronoflow_theme',
  SETTINGS: 'chronoflow_settings',
  CALC_HISTORY: 'chronoflow_calc_history',
  VIEW: 'chronoflow_view',
  SIDEBAR: 'chronoflow_sidebar',
  NOTIFICATIONS: 'chronoflow_notifications',
}

export const VIEWS = {
  MONTH: 'month',
  WEEK: 'week',
  DAY: 'day',
}

export const EVENT_COLORS = [
  { id: 'violet', label: 'Violet', value: '#8B5CF6' },
  { id: 'blue', label: 'Blue', value: '#3B82F6' },
  { id: 'cyan', label: 'Cyan', value: '#06B6D4' },
  { id: 'emerald', label: 'Emerald', value: '#10B981' },
  { id: 'amber', label: 'Amber', value: '#F59E0B' },
  { id: 'rose', label: 'Rose', value: '#F43F5E' },
  { id: 'pink', label: 'Pink', value: '#EC4899' },
  { id: 'indigo', label: 'Indigo', value: '#6366F1' },
]

export const EVENT_CATEGORIES = [
  { id: 'work', label: 'Work', icon: '💼' },
  { id: 'personal', label: 'Personal', icon: '🏠' },
  { id: 'health', label: 'Health', icon: '💪' },
  { id: 'social', label: 'Social', icon: '🎉' },
  { id: 'travel', label: 'Travel', icon: '✈️' },
  { id: 'education', label: 'Education', icon: '📚' },
  { id: 'finance', label: 'Finance', icon: '💰' },
  { id: 'other', label: 'Other', icon: '📌' },
]

export const ACCENT_COLORS = [
  { id: 'violet', value: '#8B5CF6' },
  { id: 'blue', value: '#3B82F6' },
  { id: 'cyan', value: '#06B6D4' },
  { id: 'emerald', value: '#10B981' },
  { id: 'rose', value: '#F43F5E' },
  { id: 'amber', value: '#F59E0B' },
]

export const FONT_SIZES = {
  sm: { id: 'sm', label: 'Small', value: '14px' },
  md: { id: 'md', label: 'Medium', value: '16px' },
  lg: { id: 'lg', label: 'Large', value: '18px' },
}

export const LANGUAGES = [
  { id: 'en', label: 'English' },
  { id: 'ru', label: 'Русский' },
  { id: 'es', label: 'Español' },
  { id: 'de', label: 'Deutsch' },
]

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const WEEKDAYS_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export const HOLIDAYS = {
  '01-01': 'New Year\'s Day',
  '02-14': 'Valentine\'s Day',
  '03-08': 'International Women\'s Day',
  '05-01': 'Labor Day',
  '10-31': 'Halloween',
  '12-25': 'Christmas',
  '12-31': 'New Year\'s Eve',
}

export const DEFAULT_SETTINGS = {
  theme: 'light',
  defaultView: VIEWS.MONTH,
  accentColor: ACCENT_COLORS[0].value,
  fontSize: 'md',
  language: 'en',
  sidebarCollapsed: false,
  showWeekends: true,
  weekStartsOn: 0,
}

export const KEYBOARD_SHORTCUTS = [
  { keys: 'Ctrl + K', action: 'Open search' },
  { keys: 'Ctrl + N', action: 'New event' },
  { keys: 'Ctrl + T', action: 'Go to today' },
  { keys: 'Ctrl + B', action: 'Toggle sidebar' },
  { keys: 'Ctrl + D', action: 'Toggle theme' },
  { keys: 'M', action: 'Month view' },
  { keys: 'W', action: 'Week view' },
  { keys: 'D', action: 'Day view' },
  { keys: 'Esc', action: 'Close modal' },
]

export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'dashboard' },
  { path: '/calendar', label: 'Calendar', icon: 'calendar' },
  { path: '/calculator', label: 'Calculator', icon: 'calculator' },
  { path: '/settings', label: 'Settings', icon: 'settings' },
  { path: '/about', label: 'About', icon: 'about' },
]

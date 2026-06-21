// ==================== Seed Data ====================

const SEED_DATA = {
  stats: {
    todayAppointments: 24,
    revenueToday: 3240,
    totalCustomers: 1847,
    conversionRate: 87,
    missedAppointments: 3,
    upcomingThisWeek: 68,
  },

  revenueChart: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [2100, 2800, 2400, 3200, 3600, 4800, 2200],
  },

  bookingsChart: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    data: [120, 145, 180, 210, 245, 280, 320, 360, 400, 380, 420, 480],
  },

  appointmentStatus: {
    labels: ['Completed', 'Confirmed', 'Pending', 'Cancelled', 'No Show'],
    data: [450, 120, 80, 45, 25],
    colors: ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'],
  },

  appointments: [
    { id: 'apt-001', customer: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1 555-0101', service: 'Haircut & Style', employee: 'Emma Wilson', date: '2025-01-20', time: '10:00', duration: 60, status: 'confirmed', price: 85 },
    { id: 'apt-002', customer: 'Mike Chen', email: 'mike@email.com', phone: '+1 555-0102', service: 'Legal Consultation', employee: 'David Park', date: '2025-01-20', time: '11:30', duration: 45, status: 'pending', price: 200 },
    { id: 'apt-003', customer: 'Emma Wilson', email: 'emma@email.com', phone: '+1 555-0103', service: 'Spa Package Deluxe', employee: 'Lisa Brown', date: '2025-01-20', time: '14:00', duration: 120, status: 'confirmed', price: 250 },
    { id: 'apt-004', customer: 'James Rodriguez', email: 'james@email.com', phone: '+1 555-0104', service: 'Dental Cleaning', employee: 'Dr. Smith', date: '2025-01-20', time: '15:30', duration: 30, status: 'completed', price: 120 },
    { id: 'apt-005', customer: 'Olivia Martinez', email: 'olivia@email.com', phone: '+1 555-0105', service: 'Hair Color & Highlights', employee: 'Emma Wilson', date: '2025-01-20', time: '16:00', duration: 90, status: 'confirmed', price: 180 },
    { id: 'apt-006', customer: 'William Taylor', email: 'will@email.com', phone: '+1 555-0106', service: 'Vehicle Inspection', employee: 'Carlos Reyes', date: '2025-01-21', time: '09:00', duration: 60, status: 'pending', price: 95 },
    { id: 'apt-007', customer: 'Sophia Lee', email: 'sophia@email.com', phone: '+1 555-0107', service: 'Accounting Consultation', employee: 'David Park', date: '2025-01-21', time: '10:30', duration: 60, status: 'confirmed', price: 150 },
    { id: 'apt-008', customer: 'Daniel Kim', email: 'daniel@email.com', phone: '+1 555-0108', service: 'Massage Therapy', employee: 'Lisa Brown', date: '2025-01-21', time: '13:00', duration: 60, status: 'cancelled', price: 90 },
  ],

  customers: [
    { id: 'cus-001', name: 'Sarah Johnson', email: 'sarah@email.com', phone: '+1 555-0101', tags: ['VIP', 'Frequent'], totalBookings: 24, lifetimeValue: 2040, lastVisit: '2025-01-15', createdAt: '2024-03-10' },
    { id: 'cus-002', name: 'Mike Chen', email: 'mike@email.com', phone: '+1 555-0102', tags: ['New'], totalBookings: 1, lifetimeValue: 200, lastVisit: '2025-01-20', createdAt: '2025-01-18' },
    { id: 'cus-003', name: 'Emma Wilson', email: 'emma@email.com', phone: '+1 555-0103', tags: ['VIP'], totalBookings: 38, lifetimeValue: 4500, lastVisit: '2025-01-12', createdAt: '2023-11-05' },
    { id: 'cus-004', name: 'James Rodriguez', email: 'james@email.com', phone: '+1 555-0104', tags: ['Regular'], totalBookings: 12, lifetimeValue: 1440, lastVisit: '2025-01-20', createdAt: '2024-06-15' },
    { id: 'cus-005', name: 'Olivia Martinez', email: 'olivia@email.com', phone: '+1 555-0105', tags: ['Frequent'], totalBookings: 18, lifetimeValue: 2880, lastVisit: '2025-01-08', createdAt: '2024-01-22' },
    { id: 'cus-006', name: 'William Taylor', email: 'will@email.com', phone: '+1 555-0106', tags: ['New'], totalBookings: 2, lifetimeValue: 190, lastVisit: '2025-01-14', createdAt: '2024-12-20' },
    { id: 'cus-007', name: 'Sophia Lee', email: 'sophia@email.com', phone: '+1 555-0107', tags: ['Regular'], totalBookings: 8, lifetimeValue: 1200, lastVisit: '2025-01-05', createdAt: '2024-08-10' },
    { id: 'cus-008', name: 'Daniel Kim', email: 'daniel@email.com', phone: '+1 555-0108', tags: ['Frequent'], totalBookings: 15, lifetimeValue: 1800, lastVisit: '2024-12-28', createdAt: '2024-02-14' },
  ],

  services: [
    { id: 'srv-001', name: 'Haircut & Style', category: 'Hair', duration: 60, price: 85, description: 'Professional haircut with wash and styling', active: true },
    { id: 'srv-002', name: 'Hair Color & Highlights', category: 'Hair', duration: 90, price: 180, description: 'Full color service with highlights', active: true },
    { id: 'srv-003', name: 'Spa Package Deluxe', category: 'Spa', duration: 120, price: 250, description: 'Full spa treatment including massage, facial, and body wrap', active: true },
    { id: 'srv-004', name: 'Massage Therapy', category: 'Wellness', duration: 60, price: 90, description: 'Deep tissue or relaxation massage', active: true },
    { id: 'srv-005', name: 'Legal Consultation', category: 'Legal', duration: 45, price: 200, description: '30-minute legal advice session', active: true },
    { id: 'srv-006', name: 'Accounting Consultation', category: 'Finance', duration: 60, price: 150, description: 'Financial planning and tax advice', active: true },
    { id: 'srv-007', name: 'Dental Cleaning', category: 'Medical', duration: 30, price: 120, description: 'Professional dental cleaning and checkup', active: true },
    { id: 'srv-008', name: 'Vehicle Inspection', category: 'Automotive', duration: 60, price: 95, description: 'Complete vehicle safety inspection', active: false },
  ],

  employees: [
    { id: 'emp-001', name: 'Emma Wilson', position: 'Senior Stylist', skills: ['Haircut', 'Color', 'Highlights'], services: ['srv-001', 'srv-002'], schedule: 'Mon-Fri 9:00-17:00', status: 'active', rating: 4.9, totalAppointments: 320 },
    { id: 'emp-002', name: 'David Park', position: 'Legal Consultant', skills: ['Contract Law', 'Business Law'], services: ['srv-005'], schedule: 'Mon-Thu 10:00-16:00', status: 'active', rating: 4.8, totalAppointments: 145 },
    { id: 'emp-003', name: 'Lisa Brown', position: 'Spa Therapist', skills: ['Massage', 'Facial', 'Body Wrap'], services: ['srv-003', 'srv-004'], schedule: 'Tue-Sat 11:00-19:00', status: 'active', rating: 5.0, totalAppointments: 210 },
    { id: 'emp-004', name: 'Dr. James Smith', position: 'Dentist', skills: ['Cleaning', 'Filling', 'Root Canal'], services: ['srv-007'], schedule: 'Mon-Fri 8:00-16:00', status: 'active', rating: 4.7, totalAppointments: 180 },
    { id: 'emp-005', name: 'Carlos Reyes', position: 'Mechanic', skills: ['Inspection', 'Repair', 'Diagnostics'], services: ['srv-008'], schedule: 'Mon-Sat 8:00-18:00', status: 'on_leave', rating: 4.6, totalAppointments: 95 },
  ],

  notifications: [
    { id: 'n1', type: 'booking', title: 'New booking from Sarah Johnson', message: 'Haircut & Style · Today 10:00 AM', time: '5 min ago', read: false, icon: 'calendar-plus' },
    { id: 'n2', type: 'reminder', title: 'Reminder sent to Mike Chen', message: 'WhatsApp reminder for 11:30 AM consultation', time: '20 min ago', read: false, icon: 'message-circle' },
    { id: 'n3', type: 'payment', title: 'Payment received $250', message: 'Spa Package Deluxe — Emma Wilson', time: '1 hour ago', read: false, icon: 'dollar-sign' },
    { id: 'n4', type: 'cancel', title: 'Appointment cancelled', message: 'Daniel Kim cancelled 1:00 PM massage', time: '2 hours ago', read: true, icon: 'x-circle' },
  ],
};

const FEATURES = [
  { icon: 'calendar-check', color: 'brand', titleKey: 'features.f1.title', descKey: 'features.f1.desc' },
  { icon: 'message-circle', color: 'green', titleKey: 'features.f2.title', descKey: 'features.f2.desc' },
  { icon: 'bot', color: 'violet', titleKey: 'features.f3.title', descKey: 'features.f3.desc' },
  { icon: 'credit-card', color: 'amber', titleKey: 'features.f4.title', descKey: 'features.f4.desc' },
  { icon: 'bar-chart-3', color: 'blue', titleKey: 'features.f5.title', descKey: 'features.f5.desc' },
  { icon: 'users', color: 'rose', titleKey: 'features.f6.title', descKey: 'features.f6.desc' },
  { icon: 'bell', color: 'cyan', titleKey: 'features.f7.title', descKey: 'features.f7.desc' },
  { icon: 'shield-check', color: 'emerald', titleKey: 'features.f8.title', descKey: 'features.f8.desc' },
  { icon: 'globe', color: 'orange', titleKey: 'features.f9.title', descKey: 'features.f9.desc' },
];

const PRICING_PLANS = [
  {
    id: 'starter',
    nameKey: 'pricing.starter.name',
    descKey: 'pricing.starter.desc',
    monthly: 29,
    yearly: 23,
    popular: false,
    features: [
      '1 employee',
      '100 appointments/month',
      'Customer management',
      'Basic booking page',
      'Email notifications',
      '7-day support',
    ],
  },
  {
    id: 'professional',
    nameKey: 'pricing.professional.name',
    descKey: 'pricing.professional.desc',
    monthly: 79,
    yearly: 63,
    popular: true,
    features: [
      '10 employees',
      'Unlimited appointments',
      'WhatsApp AI Assistant',
      'Custom booking page',
      'WhatsApp & SMS reminders',
      'Google Calendar sync',
      'Stripe payments',
      'Advanced reports',
      'Priority support',
    ],
  },
  {
    id: 'enterprise',
    nameKey: 'pricing.enterprise.name',
    descKey: 'pricing.enterprise.desc',
    monthly: null,
    yearly: null,
    customPrice: true,
    popular: false,
    features: [
      'Unlimited employees',
      'Unlimited appointments',
      'Custom AI training',
      'Multi-location',
      'API access',
      'SSO & SAML',
      'Custom integrations',
      'Dedicated manager',
      '99.9% SLA',
    ],
  },
];

const TESTIMONIALS = [
  { name: 'Maria Gonzalez', role: 'Owner, Glow Salon & Spa', avatar: 'http://static.photos/people/200x200/101', rating: 5, text: 'BookFlow AI transformed our salon. We reduced no-shows by 60% with WhatsApp reminders. The AI assistant books appointments while we sleep!' },
  { name: 'Robert Chen', role: 'Partner, Legal Partners LLC', avatar: 'http://static.photos/people/200x200/102', rating: 5, text: 'As a law firm, scheduling was chaotic. Now clients book directly, get reminders, and we never miss a consultation. Game changer.' },
  { name: 'Amelia Foster', role: 'Manager, BrightSmile Dental', avatar: 'http://static.photos/people/200x200/103', rating: 5, text: 'The AI WhatsApp assistant handles 80% of our patient inquiries automatically. Our front desk staff can focus on in-office patients.' },
];

const INTEGRATIONS = [
  { name: 'WhatsApp', icon: 'message-circle', color: 'text-green-500' },
  { name: 'Stripe', icon: 'credit-card', color: 'text-indigo-500' },
  { name: 'Google Calendar', icon: 'calendar', color: 'text-blue-500' },
  { name: 'Outlook', icon: 'mail', color: 'text-blue-600' },
  { name: 'OpenAI', icon: 'sparkles', color: 'text-violet-500' },
  { name: 'Slack', icon: 'hash', color: 'text-purple-500' },
];

const FAQS = [
  { qKey: 'faq.q1', aKey: 'faq.a1' },
  { qKey: 'faq.q2', aKey: 'faq.a2' },
  { qKey: 'faq.q3', aKey: 'faq.a3' },
  { qKey: 'faq.q4', aKey: 'faq.a4' },
  { qKey: 'faq.q5', aKey: 'faq.a5' },
  { qKey: 'faq.q6', aKey: 'faq.a6' },
];
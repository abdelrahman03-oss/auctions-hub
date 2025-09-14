# AuctionsHub Design System Guidelines

## Brand Identity
- **Primary Colors**: Blue (#3b82f6) and Purple (#8b5cf6)
- **Theme**: Professional, trustworthy, modern
- **Logo**: AuctionsHub logo should be present on all pages
- **Navigation**: Consistent navigation with role-based dashboards

## Typography
- **Base Font Size**: 16px
- **Headings**: Use medium weight (500) with proper hierarchy
- **Body Text**: Use normal weight (400) with good line height (1.5)
- **Never override default typography** unless specifically requested

## Button Design Standards

### Primary Actions
- Use `variant="default"` for main actions (Place Bid, Submit, Purchase)
- High contrast blue background with white text
- Focus states with ring outline for accessibility
- Hover effects with shadow elevation

### Secondary Actions  
- Use `variant="outline"` for alternative actions (Cancel, Back)
- Border with primary color, transparent background
- Hover states change to filled button style

### Destructive Actions
- Use `variant="destructive"` for dangerous actions (Delete, Remove)
- Red background with high contrast
- Clear visual distinction from other buttons

### Navigation
- Use `variant="ghost"` for navigation items
- Subtle hover states
- No shadows or heavy styling

### Gradient Buttons (Special Actions)
- Use `variant="gradient"` for premium features
- Blue to purple gradient
- Enhanced shadow effects
- Used for subscription, payment, premium features

## Accessibility Requirements

### Color Contrast
- **Minimum contrast ratio**: 4.5:1 for normal text
- **Enhanced contrast ratio**: 7:1 for important actions
- **Focus indicators**: Always visible with 2px ring offset

### Interactive Elements
- All buttons must have focus states
- Hover states should be subtle but noticeable
- Loading states for async actions
- Disabled states with reduced opacity (50%)

### Keyboard Navigation
- Tab order should follow logical flow
- Focus should be clearly visible
- Enter/Space should activate buttons

## Layout Patterns

### Page Structure
```
Navigation (fixed top)
├── Logo (links to appropriate dashboard)
├── User menu/auth actions
└── Role-specific navigation

Main Content
├── Page header with title and description
├── Back button (where applicable)
├── Content sections with proper spacing
└── Action buttons (bottom-right aligned)
```

### Card Design
- White background with subtle border
- 8px border radius
- 4px padding increments (16px, 24px, 32px)
- Drop shadows for elevation (subtle)

### Form Layout
- Labels above inputs
- Consistent spacing between form elements
- Validation states with clear messaging
- Submit buttons full-width on mobile

## Component-Specific Guidelines

### Payment Forms
- Two-column layout on desktop
- Payment method selection with radio buttons
- Clear pricing breakdown
- Security badges and trust indicators
- Progress indicators for multi-step flows

### Auction/Tender Cards
- Consistent image aspect ratios
- Status badges in top-right
- Price/value prominently displayed
- Clear action buttons
- Deadline/timing information

### Dashboard Grids
- Responsive grid layout (1-2-3-4 columns)
- Consistent card heights where possible
- Loading states with skeletons
- Empty states with helpful messaging

### Navigation
- Role-based menu items
- Active state indicators
- Breadcrumb navigation for deep pages
- Mobile-responsive hamburger menu

## Responsive Design

### Breakpoints
- **Mobile**: < 768px (single column)
- **Tablet**: 768px - 1024px (two columns)
- **Desktop**: > 1024px (full layout)

### Mobile Considerations
- Touch-friendly button sizes (minimum 44px)
- Simplified navigation
- Stack form layouts vertically
- Optimize text sizes for readability

## Animation Guidelines

### Page Transitions
- Subtle fade/slide animations
- 300-400ms duration
- Easing functions for natural feel
- Respect user's motion preferences

### Micro-interactions
- Button hover/focus states
- Loading spinners
- Form validation feedback
- Success/error notifications

### Performance
- Use CSS transforms for animations
- Avoid animating layout properties
- Provide reduced motion alternatives

## Content Guidelines

### Writing Style
- **Tone**: Professional but approachable
- **Voice**: Confident and helpful
- **Language**: Clear, concise, jargon-free

### Error Messages
- Specific and actionable
- Suggest solutions when possible
- Avoid technical jargon
- Use friendly but professional tone

### Success Messages
- Celebrate user achievements
- Provide next steps
- Include relevant details (transaction IDs, etc.)

## Technical Standards

### Code Quality
- Consistent component structure
- Proper TypeScript typing
- Accessible HTML semantics
- Performance optimization

### State Management
- Consistent prop naming
- Clear component interfaces
- Proper error handling
- Loading state management

### Testing Considerations
- Components should handle edge cases
- Form validation should be comprehensive
- Error states should be handled gracefully
- Loading states should be visible

## Quality Checklist

Before completing any component:

- [ ] Proper color contrast ratios
- [ ] Focus states visible and accessible
- [ ] Responsive design tested
- [ ] Loading states implemented
- [ ] Error handling in place
- [ ] Consistent with design system
- [ ] Typography follows guidelines
- [ ] Navigation works correctly
- [ ] Back buttons lead to logical destinations
- [ ] Success flows complete properly
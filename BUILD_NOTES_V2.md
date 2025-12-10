# AV Fellows Dashboard - Build Notes v2

## Next Build Requirements

### 1. Role Naming Changes
- **iTeam View** → **AV View** (throughout navigation, labels, and code)
- **Captain view** → **Captains** (plural, throughout)
- Update role switcher buttons accordingly

### 2. Password Protection

**Implement login gate for AV View and Captains panels**

Password: `AVFellows2026!`

Implementation approach:
- Add password modal when switching to AV or Captains role
- Store authenticated state in localStorage for persistence across sessions
- "Remember me" checked by default
- Fellow view remains open/unprotected
- Single password for both admin roles

```jsx
// Example flow with persistence
const [isAuthenticated, setIsAuthenticated] = useState(() => {
  return localStorage.getItem('av_fellows_auth') === 'true';
});
const [passwordInput, setPasswordInput] = useState('');

const handleRoleSwitch = (role) => {
  if (role === 'fellow') {
    setUserRole('fellow');
  } else if (isAuthenticated) {
    setUserRole(role);
  } else {
    // Show password modal for AV or Captains
    setShowPasswordModal(role);
  }
};

const verifyPassword = () => {
  if (passwordInput === 'AVFellows2026!') {
    setIsAuthenticated(true);
    localStorage.setItem('av_fellows_auth', 'true');
    setUserRole(pendingRole);
    setShowPasswordModal(null);
  } else {
    setPasswordError('Incorrect password');
  }
};

const logout = () => {
  localStorage.removeItem('av_fellows_auth');
  setIsAuthenticated(false);
  setUserRole('fellow');
};
```

### 3. Fellow Profile Section

**New "My Profile" nav item for Fellows**

#### Admin-Uploaded Fields (read-only for Fellows):
- Name (required)
- Email (required)
- Location (city, state)
- School / University
- Program Year (e.g., "2026")
- Cohort assignment
- Start date
- Expected end date

#### Fellow-Editable Fields:
- Profile picture (upload, max 5MB, jpg/png/gif/webp)
- Bio / About me (textarea, 500 char max)
- Interests (multi-select or tags)
  - Climate Tech, AI/ML, Healthcare, Fintech, Consumer, Enterprise, Crypto/Web3, etc.
- Skills (multi-select or tags)
  - Research, Financial Modeling, Market Analysis, Python, Excel, Writing, etc.
- LinkedIn URL
- Personal website/portfolio URL
- Preferred contact method
- Availability status (dropdown: Full capacity, Some availability, Limited availability)
- Time zone
- Fun fact / Icebreaker

#### Profile Completion Indicator:
- Show % complete on dashboard
- Encourage Fellows to complete profile
- Required vs optional field distinction

### 4. Admin Communication Tools (Captains Panel)

**New "Communications" section in Admin view**

Features:
- **Message All Fellows** - Send announcement to entire cohort
- **Message Group** - Select specific Fellows to message
- **Message Templates** - Save common messages
- **Message History** - View sent communications

Message Composer:
```
To: [All Fellows] / [Select Fellows...]
Subject: _______________
Message: _______________
[  ] Send via email
[  ] Show in dashboard notifications
[Send] [Save Draft] [Cancel]
```

Fellow Selection for Group Messages:
- Checkboxes next to each Fellow
- Filter by: School, Skills, Availability, Active projects count
- "Select All" / "Deselect All"

### 5. Enhanced Project Submission Form

**Required Fields:**
- Project Title *
- Description * (min 50 characters)
- Project Type * (dropdown)
- Effort Level * (Light/Medium/Heavy)
- Estimated Hours * (number input)
- **Assignment Date** * (when Fellow should start)
- **Due Date** * (final deadline)
- Submitter Name * (auto-filled from logged-in user)
- Submitter Team * (free text input - user types their team name)

**Optional Fields:**
- Required Skills (multi-select)
- Preferred Fellow(s) (searchable dropdown)
- Good for New Fellows (checkbox)
- Priority Level (Normal / High / Urgent)
- Attachments / Reference Materials (file upload, max 5MB each)
- Additional Context / Notes
- Related Projects (link to previous work)

**Validation Rules:**
- Due Date must be after Assignment Date
- Assignment Date must be today or future
- Estimated Hours must match Effort Level ranges:
  - Light: 1-5 hrs
  - Medium: 5-15 hrs
  - Heavy: 15+ hrs
- Description minimum length enforced

**Auto-Generated Fields:**
- Project ID (auto-increment)
- Submission Date (timestamp)
- Status (defaults to "Draft" or "Open")
- Last Updated (timestamp)

### 6. Unassigned Projects Compilation

**New view: "Open Projects" or "Unassigned Work"**

Available in both Captains and AV View with different capabilities:

#### For Captains:
- Full list of all unassigned projects
- Sort by: Due Date, Assignment Date, Submission Date, Priority
- Filter by: Project Type, Effort Level, Submitter Team, Skills Required
- Bulk actions: Assign to Fellow, Change status, Delete
- Quick assign button on each card
- Aging indicator (days since submitted)
- Priority flags for urgent items

#### For AV View:
- List of their own submitted projects that are unassigned
- Status indicators
- Edit capability for unassigned projects
- Cancel/withdraw option

#### Dashboard Widget:
- "X projects awaiting assignment" alert card
- Shows on Captains dashboard prominently
- Click to view full list

#### Project Card Display:
```
┌─────────────────────────────────────────┐
│ [Type Badge]  Project Title      [!Pri] │
│ Submitted by: Name, Team                │
│ ─────────────────────────────────────── │
│ Assignment Date: Jan 15, 2026           │
│ Due Date: Jan 30, 2026                  │
│ Effort: Medium (8 hrs est.)             │
│ ─────────────────────────────────────── │
│ Skills: Research, Market Analysis       │
│ [Good for New Fellows]                  │
│ ─────────────────────────────────────── │
│ Submitted: 3 days ago                   │
│                                         │
│ [View Details]  [Assign Fellow ▼]       │
└─────────────────────────────────────────┘
```

---

## Data Model Updates

### Fellow Profile Schema:
```javascript
{
  id: string,
  // Admin-set fields
  name: string,
  email: string,
  location: string,
  school: string,
  programYear: string,
  cohort: string,
  startDate: date,
  endDate: date,
  
  // Fellow-editable fields
  profilePicture: url,
  bio: string,
  interests: string[],
  skills: string[],
  linkedIn: url,
  website: url,
  preferredContact: 'email' | 'slack' | 'phone',
  availability: 'full' | 'some' | 'limited',
  timezone: string,
  funFact: string,
  
  // System fields
  profileComplete: number, // percentage
  lastUpdated: timestamp,
  
  // Performance (existing)
  activeProjects: number,
  completedProjects: number,
  avgRating: number,
  raiseHand: boolean
}
```

### Project Schema Updates:
```javascript
{
  id: string,
  title: string,
  description: string,
  type: string,
  status: 'draft' | 'open' | 'assigned' | 'in-progress' | 'at-risk' | 'completed',
  
  // Dates
  submissionDate: timestamp,
  assignmentDate: date,      // NEW - when work should start
  dueDate: date,
  completedDate: date,
  lastUpdated: timestamp,
  
  // Effort
  effort: 'Light' | 'Medium' | 'Heavy',
  estimatedHours: number,
  hoursLogged: number,
  
  // People
  sponsor: string,
  sponsorTeam: string,
  assignedTo: string[],
  assignedIds: string[],
  preferredFellows: string[],  // NEW
  
  // Metadata
  skills: string[],
  goodForNew: boolean,
  priority: 'normal' | 'high' | 'urgent',  // NEW
  attachments: url[],          // NEW
  relatedProjects: string[],   // NEW
  
  // Feedback (existing)
  feedback: {
    quality: number,
    timeliness: number,
    communication: number,
    requestAgain: boolean,
    comments: string
  }
}
```

### Communication Schema:
```javascript
{
  id: string,
  from: string,              // Captain name
  to: string[] | 'all',      // Fellow IDs or 'all'
  subject: string,
  message: string,
  sentAt: timestamp,
  deliveryMethod: ('email' | 'dashboard')[],
  readBy: string[],          // Fellow IDs who have read
  status: 'sent' | 'draft'
}
```

---

## UI/UX Notes

### Password Modal Design:
- Clean, centered modal
- AV branding (teal/gold)
- Single password field with show/hide toggle
- "Access AV Dashboard" or "Access Captains Panel" title
- Error state for wrong password
- No "forgot password" (admin manages access)

### Profile Page Layout:
- Header with large profile pic, name, school
- Two-column layout below
- Left: Admin fields (read-only with lock icon)
- Right: Editable fields with edit button
- Save/Cancel buttons when editing
- Profile completion progress bar

### Unassigned Projects View:
- Table or card view toggle
- Prominent count badge in nav
- Color coding for aging (green < 3 days, yellow 3-7, red > 7)
- Empty state: "All projects assigned! 🎉"

### Fellows Directory (visible to all Fellows):
- Grid of Fellow profile cards
- Click to view full profile
- Search by name, school, skills
- Filter by interests, availability
- Shows: Photo, name, school, bio snippet, skills tags
- Encourages networking among cohort

---

## Implementation Priority

1. **High Priority:**
   - Password protection (security)
   - Unassigned projects view (operational need)
   - Enhanced project submission form (data completeness)
   - Role naming changes (AV View, Captains)

2. **Medium Priority:**
   - Fellow profile section (with editable fields)
   - Fellows Directory (full profile visibility)
   - Email integration setup (SendGrid recommended)

3. **Lower Priority:**
   - Admin communication tools (bulk messaging)
   - Message templates/history
   - Email notification preferences

---

## Decisions Confirmed

1. **Password:** Single password `AVFellows2026!` for both AV View and Captains
2. **Fellow Visibility:** Fellows CAN see other Fellows' full profiles (enables networking)
3. **Team Name:** Free text input (teams type their own name, no preset dropdown)
4. **Communications:** Email integration required (not just in-app)
5. **File Upload Limit:** 5MB for profile pictures and attachments
6. **Password Persistence:** Yes - "Remember me" across browser sessions (localStorage)
7. **From Email:** `fellows@av.vc`

---

## Email Integration Requirements

### Technical Approach Options:

**Option A: SendGrid (Recommended)**
- Easy API integration
- Free tier: 100 emails/day
- Reliable delivery, good analytics

**Option B: AWS SES**
- Very cost-effective at scale
- More setup required
- Good for high volume

**Option C: Resend**
- Developer-friendly
- React email templates
- Modern API

### Email Features Needed:

1. **Transactional Emails:**
   - Project assigned notification (to Fellow)
   - Project submitted confirmation (to AV submitter)
   - Feedback received notification (to Fellow)
   - Profile incomplete reminder (to Fellow)

2. **Bulk Communications:**
   - Announcements to all Fellows
   - Group messages to selected Fellows
   - Weekly digest option

3. **Email Templates:**
   - AV branded header/footer
   - Consistent styling
   - Unsubscribe link (for non-critical)

### Environment Variables Needed:
```
SENDGRID_API_KEY=xxx
FROM_EMAIL=fellows@av.vc
REPLY_TO_EMAIL=fellows@av.vc
```

### File Upload Configuration:
```
MAX_FILE_SIZE=5242880  # 5MB in bytes
ALLOWED_IMAGE_TYPES=jpg,jpeg,png,gif,webp
ALLOWED_DOC_TYPES=pdf,docx,pptx,xlsx,csv
```

---

*Last Updated: December 2024*
*Next Build Target: v2.0*

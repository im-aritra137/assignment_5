# GitHub Issues Tracker - Architecture Documentation

## Project Structure

```
index.html      - Main HTML file with login and dashboard UI
script.js       - Application logic and event handlers
style.css       - Styling and responsive design
README.md       - Comprehensive documentation
FEATURES.md     - Features overview
```

## Application Architecture

### Module: Authentication
- Handles user login validation
- Manages session state (login/logout)
- Displays error messages

### Module: Data Fetching
- Fetches issues from REST API
- Handles API errors with retry mechanism
- Normalizes API response formats

### Module: Issue Management
- Filters issues by status
- Searches issues across multiple fields
- Renders issue cards dynamically

### Module: UI Management
- Renders dashboard and issue cards
- Manages modal display/hide
- Updates active tab indicators
- Displays loading states

### Module: DOM Utilities
- HTML escaping for security
- Safe element creation and manipulation
- Event handler attachment

## Data Flow

1. User logs in with credentials
2. Dashboard is displayed
3. Issues are fetched from API
4. Issues are rendered in grid
5. User can filter by tabs or search
6. User can click card to open modal
7. Modal displays full issue details
8. User can close modal or logout

## State Management

### Application State
```javascript
allIssues[]      - All fetched issues
activeTab        - Current selected tab (all/open/closed)
searchTerm       - Current search query
```

## Component Interaction

### Login Form → Dashboard
- Validates credentials
- Shows/hides sections
- Triggers issue fetch

### Tab Buttons → Issue Grid
- Updates activeTab
- Re-renders visible issues

### Search Input → Issue Grid
- Updates searchTerm
- Re-renders visible issues

### Issue Card → Modal
- Opens modal with issue details
- Displays full information

## Error Handling

- Try-catch blocks for API calls
- Validation errors with user feedback
- Retry mechanism for failed loads
- Graceful fallbacks for missing data

## Performance Considerations

- Document fragments for batch DOM updates
- Event delegation for efficiency
- Shallow DOM updates only when necessary
- CSS Grid for optimal layout performance

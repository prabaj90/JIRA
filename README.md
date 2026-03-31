# JIRA Dashboard - React Application

A modern, feature-rich JIRA-like dashboard built with React, TypeScript, and Vite. This application provides a complete task/issue management system with a Kanban board interface.

## Features

### Core Features
- **Kanban Board**: Visual board with 4 columns (To Do, In Progress, In Review, Done)
- **Drag and Drop**: Easily drag issues between columns to change their status
- **Issue Management**: Create, view, update, and manage issues
- **Search Functionality**: Search issues by title, description, or labels
- **Issue Details**: Comprehensive detail view for each issue with comments section
- **Priority Levels**: Track issues with low, medium, high, and critical priorities
- **Assignee Management**: Assign issues to team members
- **Comments System**: Add and view comments on issues
- **Labels/Tags**: Categorize issues with labels
- **Due Dates**: Track issue deadlines
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 18**: UI library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and development server
- **Zustand**: Lightweight state management
- **Lucide React**: Modern icon library
- **CSS3**: Custom styling with responsive design

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx   # Main dashboard component
│   ├── Header.tsx      # Header with search and create button
│   ├── Board.tsx       # Kanban board container
│   ├── Column.tsx      # Individual Kanban column
│   ├── IssueCard.tsx   # Issue card component
│   ├── IssueDetail.tsx # Issue detail modal
│   ├── IssueModal.tsx  # Create issue modal
│   └── *.css           # Component styles
├── store/
│   └── issueStore.ts   # Zustand store for state management
├── App.tsx             # Root app component
├── main.tsx            # React DOM render
└── index.css           # Global styles
```

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   The application will open at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## Usage

### Creating Issues
1. Click the "Create Issue" button in the header
2. Fill in the issue title, description, priority, and assignee
3. Click "Create Issue" to add it to the board

### Managing Issues
- **Drag and Drop**: Click and drag an issue card to move it between columns
- **View Details**: Click on an issue card to view full details
- **Add Comments**: In the issue detail view, add comments to the issue
- **Update Priority**: Click on the priority in the sidebar to change it
- **Change Assignee**: Click on the assignee to assign to another team member

### Searching
- Use the search bar in the header to filter issues by title, description, or labels
- Search results update in real-time across all columns

## Issue Structure

Each issue contains:
- **ID**: Unique identifier
- **Title**: Issue title
- **Description**: Detailed description
- **Status**: Current status (To Do, In Progress, In Review, Done)
- **Priority**: Issue priority (Low, Medium, High, Critical)
- **Assignee**: Team member assigned to the issue
- **Due Date**: Deadline for the issue
- **Labels**: Tags for categorization
- **Comments**: Discussion thread for the issue
- **Created At**: Issue creation date
- **Updated At**: Last modification date

## Available Team Members

- John Doe
- Jane Smith
- Mike Johnson
- Sarah Wilson

## Keyboard Shortcuts

Currently, the application supports standard browser interactions. Additional keyboard shortcuts can be added in future versions.

## Sample Data

The application comes with sample issues to demonstrate functionality. You can:
- Drag issues between columns
- Add new issues
- Search existing issues
- View and edit issue details

## Future Enhancements

- [ ] Filters by priority and assignee
- [ ] Issue templates
- [ ] Custom workflows
- [ ] Analytics and reporting
- [ ] User authentication
- [ ] Real-time collaboration
- [ ] Backend integration
- [ ] Sprint planning features
- [ ] Time tracking
- [ ] Notifications

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- State management is handled via Zustand for simplicity
- Drag and drop functionality uses native HTML5 Drag and Drop API
- Styling is done with vanilla CSS for minimal dependencies
- TypeScript is used for type safety throughout the application

## License

MIT

## Author

Created as a JIRA-like dashboard application demo.

---

**Enjoy managing your issues! 🚀**

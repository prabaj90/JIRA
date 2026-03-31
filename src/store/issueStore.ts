import { create } from 'zustand'

export type IssueStatus = 'todo' | 'in-progress' | 'in-review' | 'done'
export type IssuePriority = 'low' | 'medium' | 'high' | 'critical'

export interface Issue {
  id: string
  title: string
  description: string
  status: IssueStatus
  priority: IssuePriority
  assignee?: string
  dueDate?: string
  labels: string[]
  comments: Comment[]
  createdAt: string
  updatedAt: string
}

export interface Comment {
  id: string
  author: string
  text: string
  createdAt: string
}

interface IssueStore {
  issues: Issue[]
  addIssue: (issue: Issue) => void
  updateIssue: (id: string, issue: Partial<Issue>) => void
  deleteIssue: (id: string) => void
  moveIssue: (id: string, status: IssueStatus) => void
  addComment: (issueId: string, comment: Comment) => void
  getIssuesByStatus: (status: IssueStatus) => Issue[]
  getIssuesByPriority: (priority: IssuePriority) => Issue[]
  searchIssues: (query: string) => Issue[]
}

export const useIssueStore = create<IssueStore>((set, get) => ({
  issues: [
    {
      id: '1',
      title: 'Fix login bug',
      description: 'Users unable to login with special characters in password',
      status: 'in-progress',
      priority: 'high',
      assignee: 'John Doe',
      dueDate: '2024-04-15',
      labels: ['bug', 'authentication'],
      comments: [],
      createdAt: '2024-03-20',
      updatedAt: '2024-03-28',
    },
    {
      id: '2',
      title: 'Implement dark mode',
      description: 'Add dark mode theme to the application',
      status: 'todo',
      priority: 'medium',
      assignee: 'Jane Smith',
      labels: ['feature', 'ui'],
      comments: [],
      createdAt: '2024-03-25',
      updatedAt: '2024-03-25',
    },
    {
      id: '3',
      title: 'Optimize database queries',
      description: 'Improve query performance for report generation',
      status: 'in-review',
      priority: 'high',
      assignee: 'Mike Johnson',
      labels: ['performance', 'backend'],
      comments: [],
      createdAt: '2024-03-22',
      updatedAt: '2024-03-27',
    },
    {
      id: '4',
      title: 'Design new dashboard',
      description: 'Create mockups for new analytics dashboard',
      status: 'done',
      priority: 'medium',
      assignee: 'Sarah Wilson',
      labels: ['design', 'ui'],
      comments: [],
      createdAt: '2024-03-15',
      updatedAt: '2024-03-29',
    },
  ],

  addIssue: (issue) => {
    set((state) => ({
      issues: [...state.issues, issue],
    }))
  },

  updateIssue: (id, updatedIssue) => {
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === id ? { ...issue, ...updatedIssue, updatedAt: new Date().toISOString() } : issue
      ),
    }))
  },

  deleteIssue: (id) => {
    set((state) => ({
      issues: state.issues.filter((issue) => issue.id !== id),
    }))
  },

  moveIssue: (id, status) => {
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === id ? { ...issue, status, updatedAt: new Date().toISOString() } : issue
      ),
    }))
  },

  addComment: (issueId, comment) => {
    set((state) => ({
      issues: state.issues.map((issue) =>
        issue.id === issueId
          ? { ...issue, comments: [...issue.comments, comment], updatedAt: new Date().toISOString() }
          : issue
      ),
    }))
  },

  getIssuesByStatus: (status) => {
    const { issues } = get()
    return issues.filter((issue) => issue.status === status)
  },

  getIssuesByPriority: (priority) => {
    const { issues } = get()
    return issues.filter((issue) => issue.priority === priority)
  },

  searchIssues: (query) => {
    const { issues } = get()
    const lowercaseQuery = query.toLowerCase()
    return issues.filter(
      (issue) =>
        issue.title.toLowerCase().includes(lowercaseQuery) ||
        issue.description.toLowerCase().includes(lowercaseQuery) ||
        issue.labels.some((label) => label.toLowerCase().includes(lowercaseQuery))
    )
  },
}))

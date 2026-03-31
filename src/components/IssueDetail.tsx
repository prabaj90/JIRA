import React, { useState } from 'react'
import { useIssueStore, IssuePriority } from '../store/issueStore'
import { X, User, Calendar, Tag } from 'lucide-react'
import './IssueDetail.css'

interface IssueDetailProps {
  issueId: string
  onClose: () => void
}

const IssueDetail: React.FC<IssueDetailProps> = ({ issueId, onClose }) => {
  const { issues, updateIssue, addComment } = useIssueStore()
  const issue = issues.find((i) => i.id === issueId)
  const [newComment, setNewComment] = useState('')
  const [editingField, setEditingField] = useState<string | null>(null)

  if (!issue) return null

  const priorityColors: Record<IssuePriority, string> = {
    low: '#4caf50',
    medium: '#ff9800',
    high: '#f44336',
    critical: '#9c27b0',
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      addComment(issue.id, {
        id: Date.now().toString(),
        author: 'You',
        text: newComment,
        createdAt: new Date().toISOString(),
      })
      setNewComment('')
    }
  }

  const handleUpdatePriority = (newPriority: IssuePriority) => {
    updateIssue(issue.id, { priority: newPriority })
    setEditingField(null)
  }

  const handleUpdateAssignee = (newAssignee: string) => {
    updateIssue(issue.id, { assignee: newAssignee })
    setEditingField(null)
  }

  return (
    <div className="issue-detail-overlay" onClick={onClose}>
      <div className="issue-detail" onClick={(e) => e.stopPropagation()}>
        <div className="detail-header">
          <div>
            <h1 className="detail-title">{issue.title}</h1>
            <p className="detail-id">Issue #{issue.id}</p>
          </div>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="detail-content">
          <div className="detail-main">
            <div className="detail-section">
              <h3>Description</h3>
              <p className="description-text">{issue.description}</p>
            </div>

            <div className="detail-section">
              <h3>Comments</h3>
              <div className="comments-list">
                {issue.comments.map((comment) => (
                  <div key={comment.id} className="comment">
                    <div className="comment-author">{comment.author}</div>
                    <div className="comment-text">{comment.text}</div>
                    <div className="comment-date">{new Date(comment.createdAt).toLocaleDateString()}</div>
                  </div>
                ))}
              </div>
              <div className="comment-input-box">
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..."
                  className="comment-input"
                />
                <button
                  onClick={handleAddComment}
                  className="btn-add-comment"
                  disabled={!newComment.trim()}
                >
                  Comment
                </button>
              </div>
            </div>
          </div>

          <div className="detail-sidebar">
            <div className="sidebar-section">
              <label>
                <Tag size={16} />
                Priority
              </label>
              {editingField === 'priority' ? (
                <div className="edit-options">
                  {(['low', 'medium', 'high', 'critical'] as IssuePriority[]).map((p) => (
                    <button key={p} onClick={() => handleUpdatePriority(p)} className="edit-option">
                      {p}
                    </button>
                  ))}
                </div>
              ) : (
                <span
                  className="priority-value"
                  onClick={() => setEditingField('priority')}
                  style={{ backgroundColor: priorityColors[issue.priority] }}
                >
                  {issue.priority}
                </span>
              )}
            </div>

            <div className="sidebar-section">
              <label>
                <User size={16} />
                Assignee
              </label>
              {editingField === 'assignee' ? (
                <div className="edit-options">
                  {['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Unassigned'].map((name) => (
                    <button
                      key={name}
                      onClick={() => handleUpdateAssignee(name === 'Unassigned' ? '' : name)}
                      className="edit-option"
                    >
                      {name}
                    </button>
                  ))}
                </div>
              ) : (
                <span className="assignee-value" onClick={() => setEditingField('assignee')}>
                  {issue.assignee || 'Unassigned'}
                </span>
              )}
            </div>

            <div className="sidebar-section">
              <label>
                <Calendar size={16} />
                Due Date
              </label>
              <span className="due-date-value">{issue.dueDate || 'No date'}</span>
            </div>

            <div className="sidebar-section">
              <label>Status</label>
              <span className="status-value" style={{ textTransform: 'capitalize' }}>
                {issue.status.replace('-', ' ')}
              </span>
            </div>

            <div className="sidebar-section">
              <label>Created</label>
              <span className="created-value">{new Date(issue.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default IssueDetail

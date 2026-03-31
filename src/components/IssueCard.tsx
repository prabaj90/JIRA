import React, { useState } from 'react'
import { Issue, IssuePriority } from '../store/issueStore'
import { MoreVertical } from 'lucide-react'
import './IssueCard.css'

interface IssueCardProps {
  issue: Issue
  onClick: () => void
}

const IssueCard: React.FC<IssueCardProps> = ({ issue, onClick }) => {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('issueId', issue.id)
    setIsDragging(true)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  const priorityColors: Record<IssuePriority, string> = {
    low: '#4caf50',
    medium: '#ff9800',
    high: '#f44336',
    critical: '#9c27b0',
  }

  return (
    <div
      className={`issue-card ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onClick={onClick}
    >
      <div className="issue-header">
        <span className="issue-id">{issue.id}</span>
        <div className="issue-menu">
          <MoreVertical size={16} />
        </div>
      </div>
      <h3 className="issue-title">{issue.title}</h3>
      <div className="issue-footer">
        <span
          className="priority-badge"
          style={{ backgroundColor: priorityColors[issue.priority] }}
        >
          {issue.priority}
        </span>
        {issue.assignee && <span className="assignee-badge">{issue.assignee.charAt(0)}</span>}
      </div>
      {issue.labels.length > 0 && (
        <div className="issue-labels">
          {issue.labels.slice(0, 2).map((label) => (
            <span key={label} className="label">
              {label}
            </span>
          ))}
          {issue.labels.length > 2 && <span className="label-overflow">+{issue.labels.length - 2}</span>}
        </div>
      )}
    </div>
  )
}

export default IssueCard

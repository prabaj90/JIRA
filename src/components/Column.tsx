import React, { useState } from 'react'
import { useIssueStore, Issue, IssueStatus } from '../store/issueStore'
import IssueCard from './IssueCard'
import './Column.css'

interface ColumnProps {
  status: IssueStatus
  title: string
  issues: Issue[]
  onIssueClick: (issueId: string) => void
}

const Column: React.FC<ColumnProps> = ({ status, title, issues, onIssueClick }) => {
  const [draggedOver, setDraggedOver] = useState(false)
  const { moveIssue } = useIssueStore()

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDraggedOver(true)
  }

  const handleDragLeave = () => {
    setDraggedOver(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDraggedOver(false)
    const issueId = e.dataTransfer.getData('issueId')
    if (issueId) {
      moveIssue(issueId, status)
    }
  }

  return (
    <div
      className={`column ${draggedOver ? 'dragged-over' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-header">
        <h2 className="column-title">{title}</h2>
        <span className="column-count">{issues.length}</span>
      </div>
      <div className="column-content">
        {issues.map((issue) => (
          <IssueCard key={issue.id} issue={issue} onClick={() => onIssueClick(issue.id)} />
        ))}
        {issues.length === 0 && (
          <div className="empty-state">
            <p>No issues</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Column

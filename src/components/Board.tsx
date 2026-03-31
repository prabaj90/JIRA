import React, { useState } from 'react'
import { useIssueStore, IssueStatus } from '../store/issueStore'
import Column from './Column'
import IssueDetail from './IssueDetail'
import './Board.css'

interface BoardProps {
  searchQuery: string
}

const Board: React.FC<BoardProps> = ({ searchQuery }) => {
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null)
  const { issues } = useIssueStore()

  const statuses: IssueStatus[] = ['todo', 'in-progress', 'in-review', 'done']

  const statusLabels: Record<IssueStatus, string> = {
    'todo': 'To Do',
    'in-progress': 'In Progress',
    'in-review': 'In Review',
    'done': 'Done',
  }

  const getFilteredIssues = (status: IssueStatus) => {
    const statusIssues = issues.filter((issue) => issue.status === status)
    if (!searchQuery) return statusIssues
    return statusIssues.filter(
      (issue) =>
        issue.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  return (
    <div className="board">
      <div className="board-container">
        {statuses.map((status) => (
          <Column
            key={status}
            status={status}
            title={statusLabels[status]}
            issues={getFilteredIssues(status)}
            onIssueClick={setSelectedIssueId}
          />
        ))}
      </div>
      {selectedIssueId && (
        <IssueDetail issueId={selectedIssueId} onClose={() => setSelectedIssueId(null)} />
      )}
    </div>
  )
}

export default Board

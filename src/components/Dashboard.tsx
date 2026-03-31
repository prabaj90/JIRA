import React, { useState } from 'react'
import Header from './Header'
import Board from './Board'
import IssueModal from './IssueModal'
import './Dashboard.css'

const Dashboard: React.FC = () => {
  const [showModal, setShowModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleCreateIssue = () => {
    setShowModal(true)
  }

  return (
    <div className="dashboard">
      <Header onCreateIssue={handleCreateIssue} searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Board searchQuery={searchQuery} />
      {showModal && <IssueModal onClose={() => setShowModal(false)} />}
    </div>
  )
}

export default Dashboard

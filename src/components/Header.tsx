import React from 'react'
import { Search, Plus } from 'lucide-react'
import './Header.css'

interface HeaderProps {
  onCreateIssue: () => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

const Header: React.FC<HeaderProps> = ({ onCreateIssue, searchQuery, onSearchChange }) => {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <h1 className="header-title">JIRA Dashboard</h1>
        </div>
        <div className="header-right">
          <div className="search-box">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search issues..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
          </div>
          <button className="btn-create" onClick={onCreateIssue}>
            <Plus size={20} />
            Create Issue
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

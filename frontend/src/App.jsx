/* useState allows a component to store real information 
that changes overtime */

import { useState } from 'react'
import './App.css'

function App() {
  const [sessions, setSessions] = useState(0)
  return (
    <div className="app">
      <header className="header">
        <h1>Combat-Training-Tracker</h1>
        <p>Your training. Your hard work. All tracked here.</p>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <h2>Training Dashboard</h2>
          <p>This is where you can check your training progress.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Sessions</h3>
            <p>{sessions}</p>
          </div>

          <div className="stat-card">
            <h3>Training Time</h3>
            <p>0 minutes</p>
          </div>
        </section>

        <section className="training">
          <div className="section-heading">
            <h2>Recent Training</h2>
            <button type="button" onClick={() => setSessions(sessions +1)}> + New training session </button>
          </div>

          <div className="empty-state">
            <h3>No training sessions yet</h3>
            <p>Your training sessions will appear here.</p>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App

/* useState allows a component to store real information 
that changes overtime */

import { useState } from 'react'
import './App.css'

function App() {
  const [sessions, setSessions] = useState(0)
  const [showForm, setShowForm] = useState(false)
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

  {/* Training Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Training</h3>
      <span>↗</span>
    </div>

    <div className="widget-content">
      <p className="widget-value">185 <span>min</span></p>
      <p className="widget-description">3 disciplines this week</p>

      /* Progress bar for the widget for user to see current progress. */
      <div ClassName ="Progress-section">
        <div ClassName = "Progress-Label">
          <span>Weekly Goal</span>
          <span>185 / 300 min</span>
      </div>



    </div>
  </div>

  {/* Lifting Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Lifting</h3>
      <span>↗</span>
    </div>

    <div className="widget-content">
      <p className="widget-value">225 <span>lb</span></p>
      <p className="widget-description">Deadlift PR</p>
    </div>
  </div>

  {/* Nutrition Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Nutrition</h3>
      <span>↗</span>
    </div>

    <div className="widget-content">
      <p className="widget-value">1,840 <span>kcal</span></p>
      <p className="widget-description">of 2,300 kcal today</p>
    </div>
  </div>

  {/* Body Weight Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Body Weight</h3>
      <span>↗</span>
    </div>

    <div className="widget-content">
      <p className="widget-value">168.4 <span>lb</span></p>
      <p className="widget-description">Current weight</p>
    </div>
  </div>

</section>

        <section className="training">
          <div className="section-heading">
            <h2>Recent Training</h2>
            <button type="button" onClick={() => setShowForm(true)}> + New training session </button>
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

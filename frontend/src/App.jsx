/* useState allows a component to store real information 
that changes overtime */

import { useState } from 'react'
import './App.css'

function App() {
  const [sessions, setSessions] = useState(0)
  const [showForm, setShowForm] = useState(false)
  /*Sets the training minutes and training goal instead of displaying text. */
  /*This will instead be used for the calorie data. */
  /*const [currentNutrition, setTrainingMinutes] = useState(1000)*/
  /*const [nutritionGoal, setTrainingGoal] = useState(3000)*/
  /*Instead of a progress bar, will use a bar chart of the daily progress on the training widget */ 
  /* Calculates the training so it can update without changing the goal. */
  /*const trainingProgress = Math.min(
    (trainingMinutes / trainingGoal) * 100, 
    100
  )*/
  /*Instead of progress bar, I'll instead use a bar chart. */
    const trainingData = [
  { day: 'Mon', minutes: 30 },
  { day: 'Tue', minutes: 45 },
  { day: 'Wed', minutes: 20 },
  { day: 'Thu', minutes: 60 },
  { day: 'Fri', minutes: 30 },
  { day: 'Sat', minutes: 0 },
  { day: 'Sun', minutes: 0 }
]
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

  {/* Progress bar for the widget for user to see current progress*/}
  {/* Training Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Training</h3>
      <span>↗</span>
    </div>

    <div className="widget-layout">

  {/* Left side: Training information */}
  <div className="widget-content">
    <p className="widget-value">
      {trainingMinutes} <span>min</span>
    </p>

    <p className="widget-description">
      3 disciplines this week
    </p>
  </div>

  {/* Right side: bar chart section*/}
  <div className="chart-section">

  <p className="chart-title">Daily Activity</p>

  <div className="bar-chart">

    {trainingData.map((item, index) => (
      <div className="bar-column" key={index}>

        <div className="bar-container">
          <div
            className="bar"
            style={{
              height: `${(item.minutes / 60) * 100}%`
            }}
          ></div>
        </div>

        <span>{item.day}</span>

      </div>
    ))}

  </div>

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

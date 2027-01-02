/* useState allows a component to store real information 
that changes overtime */

import { useState } from 'react'
import './App.css'

/* Imports the Recharts features for the line charts */
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from 'recharts'

function App() {
  const [sessions, setSessions] = useState(0)
  const [showForm, setShowForm] = useState(false)
  /*These two const's are used to store the react variables for the nutrition current progress and overall goal.*/
  const [caloriesConsumed, setCaloriesConsumed] = useState(1500)
  const [calorieGoal, setCalorieGoal] = useState(2500)
  /*Used to track the progress of the training to the overall goal. */
  const [trainingMinutes, setTrainingMinutes] = useState(185)
  const [trainingGoal, setTrainingGoal] = useState(300)
  /* Calculates the progres of the nutrition so it can update without changing the goal. */
  const nutritionProgress = calorieGoal > 0
  ? Math.min((caloriesConsumed / calorieGoal) * 100, 100)
  : 0
  /*Will be used to calculate the training progress. */
  const trainingProgress = trainingGoal > 0
  ? Math.min((trainingMinutes / trainingGoal) * 100, 100)
  : 0
  /*Instead of progress bar, I'll instead use a bar chart. */
  /* Fake data that will be replace for the users data from MySQL */
  const trainingData = [
  { day: 'M', minutes: 30 },
  { day: 'Tu', minutes: 45 },
  { day: 'W', minutes: 20 },
  { day: 'Th', minutes: 60 },
  { day: 'F', minutes: 30 },
  { day: 'S', minutes: 100},
  { day: 'S', minutes: 0 }
]

/*Fake data for the training line graph*/
const liftingData = [
  { week: 'W1', weight: 185 },
  { week: 'W2', weight: 195 },
  { week: 'W3', weight: 200 },
  { week: 'W4', weight: 205 },
  { week: 'W5', weight: 215 },
  { week: 'W6', weight: 225 }
]

/* Fake data for the bodyweight graph */
const bodyWeightData = [
  { day: 'Mon', weight: 171 },
  { day: 'Tue', weight: 170.5 },
  { day: 'Wed', weight: 170.8 },
  { day: 'Thu', weight: 169.9 },
  { day: 'Fri', weight: 169.2 },
  { day: 'Sat', weight: 168.8 },
  { day: 'Sun', weight: 168.4 }
]

/*This gets the current day and month*/
const today = new Date()

const currentDay = today.toLocaleDateString('en-US', {weekday: 'long'})
const currentDate = today.toLocaleDateString('en-US', {month: 'short', day:'numeric'})

  return (
    <div className="app">
      <header className="header">
        <h1>Combat-Training-Tracker</h1>

        <p>
          {currentDay} / {currentDate}
        </p>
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

  <div className="widget-layout">

    {/* Left side: Lifting information */}
    <div className="widget-content">
      <p className="widget-value">225 <span>lb</span></p>
      <p className="widget-description">Deadlift PR</p>
    </div>

    {/* Right side: Lifting graph */}
    <div className="lifting-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={liftingData}>
          <XAxis dataKey="week" tick={{ fontSize: 10 }} />
          <YAxis domain={['dataMin - 10', 'dataMax + 10']} hide />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#174D38"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

  </div>
</div>

  {/* Nutrition Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Nutrition</h3>
      <span>↗</span>
    </div>

    <div className ="widget-layout">
      {/* Left side of the nutrition widget*/}
      <div className="widget-content">
        <p className="widget-value">
          {caloriesConsumed.toLocaleString()} <span>kcal</span>
        </p>

      <p className="widget-description">
        of {calorieGoal.toLocaleString()} kcal today
      </p>
    </div>

    {/*Right side of the widget */}
    <div className = "progress-section">
      
      <div className="progress-label">
        <span>Daily goal</span>
        <span>{nutritionProgress.toFixed(0)}%</span>
      </div>
      
      <div className="progress-bar">
        <div
        className="progress-fill"
        style={{ width: `${nutritionProgress}%` }}
      ></div>
    </div>
  </div>
</div>
</div>

  {/* Body Weight Widget */}
  <div className="stat-card">
    <div className="widget-header">
      <h3>Body Weight</h3>
      <span>↗</span>
    </div>

    <div className="widget-layout">

    <div className="widget-content">
      <p className="widget-value">168.4 <span>lb</span></p>
      <p className="widget-description">Current weight</p>
    </div>


    {/* Right side: Body weight graph */}
    <div className="body-weight-chart">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={bodyWeightData}>
          <XAxis dataKey="day" tick={{ fontSize: 10 }} />
          <YAxis domain={['dataMin - 1', 'dataMax + 1']} hide />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="weight"
            stroke="#174D38"
            strokeWidth={2}
            dot={{ r: 3 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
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

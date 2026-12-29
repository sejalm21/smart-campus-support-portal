import { useState } from 'react'
import { supabase } from './supabaseClient'

export default function GetHelp() {
  const [request, setRequest] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const details = Object.fromEntries(formData.entries())

    setLoading(true)
    setError('')

    const { error } = await supabase
      .from('help_requests')
      .insert({
        student_name: details.student_name,
        student_email: details.student_email,
        issue_type: details.issue_type,
        description: details.description
      })

    setLoading(false)

    if (error) {
      setError('Your request could not be saved. Please try again.')
      return
    }

    setRequest(details)
    window.scrollTo(0, 0)
  }

  return (
    <main className="help-page">
      <p>STUDENT SUPPORT</p>
      <h1>Get IT Help</h1>
      <p>Tell us what’s wrong and the IT team will help you.</p>

      {request ? (
        <div className="help-form">
          <h2>Request saved successfully!</h2>
          <p>Name: {request.student_name}</p>
          <p>Email: {request.student_email}</p>
          <p>Issue: {request.issue_type}</p>
          <p>Problem: {request.description}</p>

          <button onClick={() => setRequest(null)}>
            Fill out another request
          </button>
        </div>
      ) : (
        <form className="help-form" onSubmit={handleSubmit}>
          <h2>Send a support request</h2>

          <label>
            Student name
            <input
              name="student_name"
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Student email
            <input
              name="student_email"
              type="email"
              placeholder="student@college.edu"
              required
            />
          </label>

          <label>
            Issue type
            <select name="issue_type" defaultValue="" required>
              <option value="" disabled>Choose a topic</option>
              <option>Wi-Fi</option>
              <option>Account</option>
              <option>Printing</option>
              <option>Other</option>
            </select>
          </label>

          <label>
            Describe the problem
            <textarea
              name="description"
              rows="4"
              placeholder="Explain what happened"
              required
            />
          </label>

          {error && <p>{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? 'Saving...' : 'Send request →'}
          </button>
        </form>
      )}
    </main>
  )
}
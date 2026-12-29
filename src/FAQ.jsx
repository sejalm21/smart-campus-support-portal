import { useState } from 'react'

export default function FAQ() {
  const [search, setSearch] = useState('')

  const questions = [
    {
      question: 'How do I connect to campus Wi-Fi?',
      answer: 'Select the campus network and contact the IT office for connection details.'
    },
    {
      question: 'How can I reset my college password?',
      answer: 'Use the Forgot Password option on your student portal.'
    },
    {
      question: 'What should I do if my document won’t print?',
      answer: 'Check the printer selection and contact IT if the problem continues.'
    }
  ]

  const results = questions.filter((item) =>
    item.question.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="faq-page">
      <p>STUDENT SUPPORT</p>
      <h1>Frequently Asked Questions</h1>
      <p>Find answers to common campus technology questions.</p>

      <input
        className="faq-search"
        placeholder="Search Wi-Fi, passwords, printing..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      {results.length === 0 && <p>No matching questions found.</p>}

      {results.map((item) => (
        <details className="faq-card" key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </main>
  )
}
'use client'

import { useState } from 'react'

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    const trimmed = text.trim()

    if (trimmed === '') {
      setError('やることを入力してください')
      return
    }

    onAdd(trimmed, priority)
    setText('')
    setPriority('medium')
    setError('')
  }

  function handleChange(e) {
    setText(e.target.value)
    setError('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={handleChange}
        placeholder="やることを入力"
        aria-label="やること"
      />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        aria-label="優先度"
      >
        <option value="high">🔴 High（高）</option>
        <option value="medium">🟡 Medium（中）</option>
        <option value="low">🟢 Low（低）</option>
      </select>

      <button type="submit">追加</button>

      {error && (
        <p role="alert" style={{ color: 'red' }}>
          {error}
        </p>
      )}
    </form>
  )
}
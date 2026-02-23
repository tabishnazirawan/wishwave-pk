// ============================================================
// WishWave.pk — GroupMessages Component
// Friends ka message add karo + real-time display
// ============================================================

'use client'

import { useState } from 'react'
import type { WishMessage } from '../../lib/types'
import { useGroupWish } from '../../hooks/useGroupWish'

interface Props {
  wishId: string
  initialMessages: WishMessage[]
}

export default function GroupMessages({ wishId, initialMessages }: Props) {
  const { messages, isSending, error, sendMessage, setInitialMessages } = useGroupWish(wishId)
  const [senderName, setSenderName] = useState('')
  const [messageText, setMessageText] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [sent, setSent] = useState(false)

  // Initial messages set karo
  useState(() => {
    if (initialMessages.length > 0) {
      setInitialMessages(initialMessages)
    }
  })

  // Displayed messages: hook messages ya initial messages
  const displayMessages = messages.length > 0 ? messages : initialMessages

  const handleSend = async () => {
    const success = await sendMessage(senderName, messageText)
    if (success) {
      setSenderName('')
      setMessageText('')
      setShowForm(false)
      setSent(true)
    }
  }

  return (
    <section className="messages-section">
      <div className="messages-container">
        {/* Header */}
        <div className="messages-header">
          <h2 className="messages-title">
            💌 Messages from Everyone
          </h2>
          <p className="messages-sub">
            {displayMessages.length > 0
              ? `${displayMessages.length} dil se messages`
              : 'Pehle message likhne wale bano!'
            }
          </p>
        </div>

        {/* Messages list */}
        {displayMessages.length > 0 && (
          <div className="messages-list">
            {displayMessages.map((msg, i) => (
              <div
                key={msg.id}
                className="message-card"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="message-avatar">
                  {msg.sender_name.charAt(0).toUpperCase()}
                </div>
                <div className="message-content">
                  <div className="message-sender">{msg.sender_name}</div>
                  <div className="message-text">{msg.message_text}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add message section */}
        {!sent ? (
          <>
            {!showForm ? (
              <button
                className="btn-add-message"
                onClick={() => setShowForm(true)}
                type="button"
              >
                ✍️ Apna message add karo
              </button>
            ) : (
              <div className="message-form">
                <h3 className="form-title">Apna wish likho 💌</h3>

                <div className="form-group">
                  <label className="form-label">Tumhara naam</label>
                  <input
                    className="form-input"
                    type="text"
                    placeholder="e.g. Ahmed, Sara..."
                    value={senderName}
                    onChange={e => setSenderName(e.target.value)}
                    maxLength={50}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Birthday message</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Apna heartfelt message yahan likho..."
                    value={messageText}
                    onChange={e => setMessageText(e.target.value)}
                    maxLength={300}
                    rows={3}
                  />
                  <span className="char-count">{messageText.length}/300</span>
                </div>

                {error && <p className="form-error">❌ {error}</p>}

                <div className="form-nav">
                  <button
                    className="btn-back"
                    onClick={() => setShowForm(false)}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="btn-next"
                    onClick={handleSend}
                    disabled={isSending || !senderName.trim() || !messageText.trim()}
                    type="button"
                  >
                    {isSending ? 'Bhej raha hun...' : '💌 Message Bhejo'}
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="message-sent">
            ✅ Tumhara message add ho gaya! 💜
          </div>
        )}
      </div>
    </section>
  )
}

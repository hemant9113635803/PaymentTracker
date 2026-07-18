import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! 👋 I'm your Payment Exception Assistant. How can I help you resolve payment issues today?",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const botResponses = {
    duplicate: "I can help resolve duplicate payment issues. Which trade ID would you like to investigate? Common solutions include: 1) Verify payment records, 2) Request reversal if confirmed duplicate, 3) Update status to 'Resolved'.",
    missed: "For missed payments, I recommend: 1) Check payment schedule, 2) Verify counterparty details, 3) Process late payment if applicable, 4) Document reason for missed payment.",
    wrong: "To resolve wrong payment amounts: 1) Confirm correct amount with counterparty, 2) Calculate difference, 3) Process correction payment, 4) Update trade records.",
    status: "Current exception summary: Duplicate: 145, Missed: 23, Wrong: 58. Most critical duplicates are in USD (76 cases). Would you like detailed breakdown by currency or trade type?",
    process: "Payment resolution process: 1) Identify exception type 2) Investigate root cause 3) Coordinate with operations/finance 4) Execute correction 5) Document resolution. Which step can I assist with?",
    help: "I can help with: • Resolving duplicate payments • Investigating missed payments • Correcting wrong amounts • Analyzing exception trends • Guiding resolution process • Finding specific trades. What would you like to address?",
    default: "I understand. Let me help you with that. Could you provide more details? For example: exception type (duplicate/missed/wrong), trade ID, currency, or date range?"
  };

  const identifyIntent = (message) => {
    const msg = message.toLowerCase();
    if (msg.includes('duplicate')) return 'duplicate';
    if (msg.includes('missed')) return 'missed';
    if (msg.includes('wrong') || msg.includes('incorrect')) return 'wrong';
    if (msg.includes('status') || msg.includes('summary')) return 'status';
    if (msg.includes('process') || msg.includes('how to')) return 'process';
    if (msg.includes('help') || msg.includes('what can')) return 'help';
    return 'default';
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim() === '') return;

    const userMessage = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const intent = identifyIntent(inputValue);
      const botReply = {
        id: messages.length + 2,
        text: botResponses[intent],
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action) => {
    const quickMessages = {
      duplicate: "I need help with duplicate payments",
      missed: "How do I resolve missed payments?",
      wrong: "Can you help with wrong payment amounts?",
      status: "What's the current exception status?",
    };
    
    setInputValue('');
    const userMessage = {
      id: messages.length + 1,
      text: quickMessages[action],
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const botReply = {
        id: messages.length + 2,
        text: botResponses[action],
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botReply]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 1,
        text: "Hi! 👋 I'm your Payment Exception Assistant. How can I help you resolve payment issues today?",
        sender: 'bot',
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <>
      {/* Chat Button */}
      <button
        className="chat-button"
        onClick={() => setIsOpen(!isOpen)}
        title={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-container">
          {/* Header */}
          <div className="chat-header">
            <div className="header-content">
              <div className="bot-avatar">🤖</div>
              <div className="header-info">
                <h3>Payment Exception Assistant</h3>
                <p>Online • Always ready to help</p>
              </div>
            </div>
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="messages-container">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-wrapper ${message.sender}`}
              >
                {message.sender === 'bot' && (
                  <div className="bot-icon">🤖</div>
                )}
                <div className={`message ${message.sender}`}>
                  <p>{message.text}</p>
                  <span className="timestamp">
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message-wrapper bot">
                <div className="bot-icon">🤖</div>
                <div className="message bot typing">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="quick-actions">
              <button
                className="quick-btn"
                onClick={() => handleQuickAction('duplicate')}
              >
                🔄 Duplicate Payments
              </button>
              <button
                className="quick-btn"
                onClick={() => handleQuickAction('missed')}
              >
                ⚠️ Missed Payments
              </button>
              <button
                className="quick-btn"
                onClick={() => handleQuickAction('wrong')}
              >
                ❌ Wrong Amounts
              </button>
              <button
                className="quick-btn"
                onClick={() => handleQuickAction('status')}
              >
                📊 Exception Status
              </button>
            </div>
          )}

          {/* Input Area */}
          <div className="input-area">
            <textarea
              className="chat-input"
              placeholder="Type your question here... (Shift+Enter for new line)"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              rows="3"
            />
            <div className="input-actions">
              <button
                className="clear-btn"
                onClick={clearChat}
                title="Clear chat history"
              >
                🗑️
              </button>
              <button
                className="send-btn"
                onClick={handleSendMessage}
                disabled={inputValue.trim() === ''}
              >
                Send ➤
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;

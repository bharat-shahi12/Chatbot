import { useState } from 'react'
import './ChatInput.css';

function getBotResponse(input) {
  const text = input.toLowerCase().trim();

  if (text.includes('hello') || text.includes('hi') || text.includes('hey')) {
    return 'Hello! How can I help you?';
  } else if (text.includes('date') || text.includes('today')) {
    return 'Today is ' + new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  } else if (text.includes('time')) {
    return 'The current time is ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  } else if (text.includes('name')) {
    return 'I am your friendly Chatbot!';
  } else if (text.includes('bye') || text.includes('goodbye')) {
    return 'Goodbye! Have a great day!';
  } else if (text.includes('how are you')) {
    return 'I am doing great, thank you for asking!';
  } else {
    return "I'm not sure how to answer that. Can you rephrase?";
  }
}

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('');

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        id: crypto.randomUUID()
      }
    ];

    setChatMessages(newChatMessages);

    const response = getBotResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'robot',
        id: crypto.randomUUID()
      }
    ]);

    setInputText('');
  }

  return (
    <div className="chat-input-container">
      <input
        placeholder="Send a message to Chatbot"
        size="30"
        onChange={saveInputText}
        value={inputText}
        className="chat-input"
      />
      <button
        onClick={sendMessage}
        className="send-button"
      >Send</button>
    </div>
  );
}
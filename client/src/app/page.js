"use client"
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [recipients, setRecipients] = useState('');
  const [prompt, setPrompt] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [subject, setSubject] = useState('');

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/generate-email', { prompt });
      setGeneratedEmail(res.data.email);
      setMessage('');
    } catch (err) {
      console.error(err);
      setMessage('Error generating email');
    }
    setIsLoading(false);
  };

  const handleSend = async () => {
    try {
      await axios.post('http://localhost:5000/send-email', {
        recipients: recipients.split(',').map(r => r.trim()),
        subject,
        content: generatedEmail,
      });
       alert('Email sent successfully!');
      // setMessage('Email sent successfully!');
    } catch (err) {
      console.error(err);
      alert('Error sending email');
    }
  };

  return (
    <div className='border rounded max-w-3xl mx-auto p-5 my-1'>
      <h2>AI Email Generator</h2>

      <label>Recipients Email:</label>
      <input
        type="text"
        value={recipients}
        onChange={(e) => setRecipients(e.target.value)}
   className='border rounded p-2 w-[100%] mb-5'
      />


      <label>subject:</label>
      <input
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
   className='border rounded p-2 w-[100%] mb-5'
      />

      <label>Prompt for Email:</label>
      <textarea
     type="text"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        rows={3}
        className='border rounded p-2 w-[100%] mb-10'
      />

      <button className='border rounded p-2 cursor-pointer' onClick={handleGenerate} disabled={isLoading}>
        {isLoading ? 'Generating...' : 'Generate Email'}
      </button>

      {generatedEmail && (
        <>
          <h4 class="mt-5">Editable Email Content:</h4>
          <textarea
            value={generatedEmail}
            onChange={(e) => setGeneratedEmail(e.target.value)}
             className='border rounded p-2 w-[100%] mb-10'
            rows={10}
           
          />

          <button className='cursor-pointer border rounded p-2' onClick={handleSend}>Send Email</button>
        </>
      )}

      {message && <p className='mt-2.5' >{message}</p>}
    </div>
  );
}

export default App;

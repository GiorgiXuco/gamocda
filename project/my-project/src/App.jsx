import { useState } from 'react'
import "./App.css"

export default function App() {
  return(
    <div className='main'>
      <div className='card'>
        <div className='inputs'>
          <div className='input-box'>
            <label>DAY</label>
            <input
              type='number'
              value={day}
              placeholder='DD'
            />
          </div>
        </div>
      </div>
    </div>
  )
}
import { useState } from 'react'
import './App.css'

function App() {

  const cars = ['Ertiga','Verna','Scorpio','Bolero','Safari','Baleno','Rangerover'];

    const bikes = [
    {id: 1001, brand: 'FZ'},
    {id: 1002, brand: 'Platina'},
    {id: 1003, brand: 'Plusar'},
    {id: 1003, brand: 'R1 Five'}
  ];


  return (
    <>
    <h1>My Cars:</h1>
    <ul style={{ color: "red", backgroundColor: "green" }}>
      {cars.map((x)=> <li>I am  {x}</li>)}
    </ul>

    <h1>My Bikes:</h1>
    <ul style={{ color: "white", backgroundColor: "black" }}>
      {bikes.map((y)=> <li key={y.id}>I am {y.brand}</li>)}
    </ul>
    </>
  )
}

export default App

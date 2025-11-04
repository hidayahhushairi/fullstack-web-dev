import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Hello from './components/Hello'
import Welcome from './components/Welcome'
import MyInfo from './components/MyInfo'
import ProfileCard from './components/ProfileCard'
import InfoCard from './components/InfoCard'
import Counter from './components/Counter'
import TeamMember from './components/TeamMember'
import LikedButton from './components/LikedButton'

function App() {
  return (
    <>
       <Welcome firstName="Hidayah" lastName="Hushairi" />
       <Counter />
      <LikedButton />
      <MyInfo />
      <h1>Our Team</h1>
      <TeamMember name="Ali" role="Designer" image="https://placeholder.co/600x400" />
      <TeamMember name="Siti" role="Engineer" image="https://placeholder.co/600x400" />
      <TeamMember name="Raj" role="Product Manager" image="https://placeholder.co/600x400" />

       <ProfileCard />
       <ProfileCard />
       <ProfileCard />
       <InfoCard />
    </> 
  )
} 

export default App

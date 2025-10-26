import { HomePage } from './pages/HomePage'
import {Menu} from "./pages/menu"
import { Offer } from './pages/offerPage'
import {Specials} from "./pages/our_Specials"
import { MonthlyHighlights } from './pages/monthly_Highlights'
import { Booking } from './pages/Booking'
import { Reviews } from './pages/Reviews'

import {Contact} from "./pages/contact"




function App() {
 

  return (
    <>
   
      <HomePage/>
    
      <Menu/>
      <Offer/>
      <Specials/>
      <MonthlyHighlights/>
      <Booking/>
      <Reviews/>
      <Contact/>
    
    
     
    </>
  )
}

export default App

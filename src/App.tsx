import './App.css'
import PizzaMenu from './components/PizzaMenu'
import { pizzas } from './data/pizzas'

function App() {
  return (
    <div className="app w-full flex justify-center items-center bg-emerald-200">
      <PizzaMenu 
        pizzas={pizzas} 
        restaurantName="Mama Mia Pizzeria" 
      />
    </div>
  )
}

export default App

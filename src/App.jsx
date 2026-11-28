
import './App.css';
import  CreateCounter from './CreateCounter.jsx'
import {useState} from 'react'

function App() {
  const [showCounterTemplate, setShowCounterTemplate] = useState(false)

   return (
     <>
       <h1>Dalton's Fantastical Counter of counters!</h1>

       {!showCounterTemplate && (
         <button
           type="button"
           className="Add-a-counter"
           onClick={() => setShowCounterTemplate(true)}
         >
           Add a New Counter!
         </button>
       )}

       <CreateCounter 
        showForm={showCounterTemplate}
        onCounterCreated={() => setShowCounterTemplate(false)}/>
     </>);
    };

export default App
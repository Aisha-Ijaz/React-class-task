import { useState } from 'react';
import './App.css';
import Footer from './components/Footer';
import Greeting from './components/Greeting';
import Header from './components/Header';
import WelcomeMessage from './components/WelcomeMessage';
import LoginForm from './components/LoginForm';
import AddItemList from './components/AddItemList';
import LiveInput from './components/LiveInput';


function App() {
  const[count, setcount] = useState(0);
  const [show, setShow] = useState(true);
  const fruits= ["Apple", "Mango", "Banana", "Orange", "Grapes"];
  return (
    <div>
      <Header/>
      <WelcomeMessage/>
      <Greeting name="Aisha" age= "20"/>
      <div className='cont1'>
      <div className='counter'>
        <h1>Counter</h1>
        <h2>Count: {count}</h2>
        <button onClick={() => setcount(count +1)}>Increase</button>
      </div>

      <div className='show-hidetext'>
        <h2>Show & Hide Text</h2>
        <button onClick={()=> setShow(!show)}>
          {show? "Hide Text": "Show Text"}
        </button>

        {show && <p>This is a toggle paragraph.</p>}

      </div>

      </div>

      <div className='fruits'>
        <h2>Fruits Name:</h2>
        <ul>
          {fruits.map((fruit, index) => (
            <li key={index}>{fruit}</li>)
    )}
        </ul>

      </div>

      <LoginForm />
      <AddItemList/>
      <LiveInput/>
      <Footer/>
    </div>
  );
}

export default App;


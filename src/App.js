import logo from './logo.svg';
import './App.css';
import dayjs from 'dayjs';
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Button from './components/Button';
//import Input from './components/Input';
import Timer from './components/Timer';
import Counter from './components/Counter';

function App() {
  const currentDate = dayjs().format('YYYY-MM-DD HH:mm:ss');
  const [data, setData] = useState(null);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => setData(response.data))
      .catch(error => console.error(error));
  }, []);

  //const inputRef = useRef(null);

  // const handleClear = () => {
  //   if (inputRef.current) {
  //     inputRef.current.value = '';
  //   }
  // };

  const handleButtonClick = () => {
    setClickCount(clickCount + 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <div>
          <h1>Текущая дата и время:</h1>
          <p>{currentDate}</p>
        </div>
        <div>
          <h1>Данные из API:</h1>
          {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Загрузка...</p>}
        </div>
        <div className="app-container"  style={{backgroundColor: clickCount % 2 === 0 ? '#f4f4f4' : '#ffebcd'}}>
          {/* <Input ref={inputRef} placeholder="Введите текст..." /> */}
          <Button onClick={handleButtonClick} />
        </div>
        <div>
          < Counter />
        </div>
        <div>
          < Timer />
        </div>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;

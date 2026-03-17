import logo from './logo.svg';
import './App.css';
import dayjs from 'dayjs';
import axios from 'axios';
import React, {useRef, useEffect, useState } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Timer from './components/Timer';
import Counter from './components/Counter';

function App() {
  const currentDate = dayjs().format('YYYY-MM-DD HH:mm:ss');
  const [data, setData] = useState(null);
  useEffect(() => {
    axios.get('https://jsonplaceholder.typicode.com/posts/1')
      .then(response => setData(response.data))
      .catch(error => console.error(error));
  }, []);

  const inputRef = useRef(null);

    const handleClear = () => {
        if (inputRef.current) {
            inputRef.current.value = '';
        }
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
          {data ? <pre>{JSON.stringify(data, null, 2)}</pre> :  <p>Загрузка...</p>}
        </div>
        <div className="app-container">
            <Input ref={inputRef} placeholder="Введите текст..." />
            <Button onClick={handleClear} />
        </div>
        <div>
          < Counter/>
        </div>
        <div>
          < Timer/>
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

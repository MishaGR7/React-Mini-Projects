import React from 'react';
import { Block } from './Block';
import './index.scss';

function App() {
  const [fromCurrency, setFromCurrency] = React.useState('JPY');
  const [toCurrency, setToCurrency] = React.useState('USD');
  const [fromPrice, setFromPrice] = React.useState(0);
  const [toPrice, setToPrice] = React.useState(1);
  const ratesRef = React.useRef({});
  
  React.useEffect(() => {
    fetch('https://api.exchangerate-api.com/v4/latest/USD')
    .then(res => res.json())
    .then(json => {
      ratesRef.current = json.rates;
      onChangeToPrice(1);
    }).catch(err => {
      console.log(err);
      alert('Cant\'t load rates')
    });
    }, []);

    const onChangeFromPrice = (value) => {
      const price = value / ratesRef.current[fromCurrency];
      const result = price * ratesRef.current[toCurrency];
      setToPrice(result.toFixed(2));
      setFromPrice(value);
    }

    const onChangeToPrice = (value) => {
      const result = (ratesRef.current[fromCurrency] / ratesRef.current[toCurrency]) * value;
      setFromPrice(result.toFixed(2));
      setToPrice(value);
    }

    React.useEffect(() => {
      onChangeFromPrice(fromPrice);
    }, [fromCurrency]);

    React.useEffect(() => {
      onChangeToPrice(toPrice);
    }, [toCurrency]);


  return (
    <div className="App">
      <Block value={fromPrice} currency={fromCurrency} 
      onChangeCurrency={setFromCurrency}  
      onChangeValue={onChangeFromPrice}/>
      <Block value={toPrice} currency={toCurrency} 
      onChangeCurrency={setToCurrency} 
      onChangeValue={onChangeToPrice}/>
    </div>
  );
}

export default App;

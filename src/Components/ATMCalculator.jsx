import React, { useState } from 'react';

function ATMCalculator() {
  const [balance, setBalance] = useState('');
  const [result, setResult] = useState({});
  const [remaining, setRemaining] = useState(0);

  const denominations = [500, 400, 300, 200, 100, 50, 20, 10];

  const calculateBills = () => {
    let amount = parseInt(balance);
    const bills = {};
    let leftover = amount;

    for (let bill of denominations) {
      const count = Math.floor(leftover / bill);
      if (count > 0) {
        bills[bill] = count;
        leftover -= count * bill;
      }
    }

    setResult(bills);
    setRemaining(leftover);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px' }}>
      <h2> ATM</h2>
      <input
        type="number"
        value={balance}
        onChange={(e) => setBalance(e.target.value)}
        placeholder="Enter amount"
        style={{ padding: '8px', width: '100%', marginBottom: '10px' }}
      />
      <button onClick={calculateBills} style={{ padding: '10px', width: '100%' }}>
        Calculate
      </button>

      {Object.keys(result).length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3> Breakdown:</h3>
          <ul>
            {Object.entries(result).map(([bill, count]) => (
              <li key={bill}>
                {count} x ${bill}
              </li>
            ))}
          </ul>
          {remaining > 0 && <p> Remaining balance: ${remaining}</p>}
        </div>
      )}
    </div>
  );
}

export default ATMCalculator;

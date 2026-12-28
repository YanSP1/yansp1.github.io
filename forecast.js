"use strict";

// Taxas anuais efetivas em percentual. Aporte ao fim do mês.
function forecast(initial, contribution, months, annual, inflation) {
  if (![initial, contribution, months, annual, inflation].every(Number.isFinite)
      || initial < 0 || contribution < 0 || Math.max(initial, contribution)>1e9
      || !Number.isInteger(months) || months<1 || months>600
      || Math.min(annual, inflation)<-25 || Math.max(annual,inflation)>60) {
    throw RangeError('Confira os valores e os limites dos campos.');
  }
  const monthly = Math.pow(1+annual/100, 1/12);
  let balance = initial;
  return Array.from({length:months+1}, (_,month)=>{
    if(month) balance=balance*monthly+contribution;
    const paid=initial+month*contribution;
    return {month,paid,balance,interest:balance-paid,
            real:balance/Math.pow(1+inflation/100,month/12)};
  });
}
if (typeof module!=='undefined') module.exports=forecast;

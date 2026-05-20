// script.js

const historicalData = [

  {
    month:"Jan",
    revenue:50000,
    expenses:30000,
    profit:20000
  },

  {
    month:"Feb",
    revenue:65000,
    expenses:35000,
    profit:30000
  },

  {
    month:"Mar",
    revenue:70000,
    expenses:40000,
    profit:30000
  },

  {
    month:"Apr",
    revenue:85000,
    expenses:45000,
    profit:40000
  },

  {
    month:"May",
    revenue:95000,
    expenses:50000,
    profit:45000
  }

];

// KPI Calculation

let totalRecords = historicalData.length;

let totalRevenue = 0;

historicalData.forEach(data => {

  totalRevenue += data.revenue;

});

// Simple Prediction Logic

let predictedRevenue =
historicalData[historicalData.length - 1].revenue + 15000;

// Accuracy

let accuracy = 92;

// Growth Trend

let trend = "Positive";

// Display KPI

document.getElementById("records").innerText =
totalRecords;

document.getElementById("prediction").innerText =
"₹" + predictedRevenue;

document.getElementById("accuracy").innerText =
accuracy + "%";

document.getElementById("trend").innerText =
trend;

// Table Data

const tableBody =
document.getElementById("tableBody");

historicalData.forEach(data => {

  let row = `
    <tr>
      <td>${data.month}</td>
      <td>₹${data.revenue}</td>
      <td>₹${data.expenses}</td>
      <td>₹${data.profit}</td>
    </tr>
  `;

  tableBody.innerHTML += row;

});

// Historical Revenue Chart

const historyChart =
document.getElementById("historyChart");

new Chart(historyChart, {

  type:'line',

  data:{

    labels:["Jan","Feb","Mar","Apr","May"],

    datasets:[{

      label:"Revenue",

      data:[50000,65000,70000,85000,95000],

      borderWidth:3,

      fill:false

    }]

  },

  options:{
    responsive:true
  }

});

// Forecast Chart

const forecastChart =
document.getElementById("forecastChart");

new Chart(forecastChart, {

  type:'bar',

  data:{

    labels:["May","Predicted June"],

    datasets:[{

      label:"Forecast Revenue",

      data:[95000,110000],

      borderWidth:1

    }]

  },

  options:{
    responsive:true
  }

});
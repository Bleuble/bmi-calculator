const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));


app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>BMI Calculator</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>BMI Calculator</h1>
            <form action="/calculate-bmi" method="POST">
                <div class="input-group">
                    <label>Weight (kg):</label>
                    <input type="number" name="weight" step="0.1" min="1" required>
                </div>
                <div class="input-group">
                    <label>Height (m):</label>
                    <input type="number" name="height" step="0.01" min="0.5" required>
                </div>
                <button type="submit">Calculate BMI</button>
            </form>
        </div>
    </body>
    </html>
  `);
});


app.post("/calculate-bmi", (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  
  if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
    return res.send(`
      <div class="container">
        <h2>Error: Invalid input!</h2>
        <p>Please enter positive numbers only.</p>
        <a href="/">Back to Calculator</a>
      </div>
    `);
  }

  
  const bmi = (weight / (height * height)).toFixed(1);
  
  
  let category = '';
  let colorClass = '';
  
  if (bmi < 18.5) {
    category = 'Underweight';
    colorClass = 'blue';
  } else if (bmi < 25) {
    category = 'Normal weight';
    colorClass = 'green';
  } else if (bmi < 30) {
    category = 'Overweight';
    colorClass = 'orange';
  } else {
    category = 'Obese';
    colorClass = 'red';
  }

  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <div class="container">
            <h1>Your BMI Result</h1>
            <div class="result" style="border: 2px solid ${colorClass};">
                <h2 class="${colorClass}">${bmi}</h2>
                <h3 class="${colorClass}">${category}</h3>
            </div>
            
            <div class="categories">
                <h3>BMI Categories:</h3>
                <ul>
                    <li><span class="blue">Underweight</span>: less than 18.5</li>
                    <li><span class="green">Normal weight</span>: 18.5 to 24.9</li>
                    <li><span class="orange">Overweight</span>: 25 to 29.9</li>
                    <li><span class="red">Obese</span>: 30 or more</li>
                </ul>
            </div>
            
            <a href="/">Calculate Again</a>
        </div>
    </body>
    </html>
  `);
});


app.use((req, res) => {
  res.status(404).send(`
    <div class="container">
        <h1>404 - Page Not Found</h1>
        <p>Sorry, this page doesn't exist.</p>
        <a href="/">Go back to BMI Calculator</a>
    </div>
  `);
});


app.listen(3000, () => {
  console.log("Server started at http://localhost:3000");
});
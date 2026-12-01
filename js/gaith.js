

// 1. Personalized Greeting
{
  const name = "Ahmed", age = 26;
  console.log(`Hello ${name}! You are ${age} years old and you were born around ${2026 - age}`);
}

// 2. Currency Converter (الأسعار من التمرين: USD=47.22, EUR=54.35, GBP=65.95)
{
  const egp = 1000;
  console.log(`${egp} EGP = $${(egp / 47.22).toFixed(2)}, €${(egp / 54.35).toFixed(2)}, £${(egp / 65.95).toFixed(2)}`);
}

// 3. Even or Odd Checker
{
  const n = 24;
  console.log(`${n} is an ${n % 2 === 0 ? "even" : "odd"} number`);
}

// 4. Time of Day Greeting
{
  const hour = 14;
  let msg;
  if (hour <= 11) msg = "Good morning!";
  else if (hour <= 17) msg = "Good afternoon!";
  else msg = "Good evening!";
  console.log(msg);
}

// 5. Average Score Calculator (النجاح من 50)
{
  const [s1, s2, s3] = [60, 70, 55];
  const avg = (s1 + s2 + s3) / 3;
  console.log(`Average: ${avg.toFixed(2)}, Status: ${avg >= 50 ? "Pass" : "Fail"}`);
}

// 6. Simple Calculator
{
  const num1 = 10, num2 = 5, operator = "+";
  let result;
  switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/": result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero"; break;
    default: result = "Invalid operator";
  }
  console.log(`${num1} ${operator} ${num2} = ${result}`);
}

// 7. Multiplication Table
{
  const num = 7;
  for (let i = 1; i <= 10; i++) console.log(`${num} x ${i} = ${num * i}`);
}

// 8. Even Numbers Printer (من 2 إلى 10)
{
  let out = "";
  for (let i = 2; i <= 10; i += 2) out += i;
  console.log(out); // 246810
}

// 9. Factorial Calculator (5!)
{
  let f = 1;
  for (let i = 2; i <= 5; i++) f *= i;
  console.log(f); // 120
}

// 10. Smallest Integer Finder (أصغر n بحيث n*n > 50)
{
  let n = 1;
  while (n * n <= 50) n++;
  console.log(n); // 8
}

// 11. Value Swapper (بدون متغير ثالث)
{
  let num1 = 5, num2 = 10;
  num1 = num1 + num2;
  num2 = num1 - num2;
  num1 = num1 - num2;
  console.log(`After Swapping: num1=${num1}, num2=${num2}`);
}

// 12. Movie Access Checker
{
  const age = 16, hasTicket = "yes";
  console.log(`Access granted: ${age >= 18 || hasTicket === "yes"}`);
}

// 13. Largest Number Finder (بدون دوال جاهزة)
{
  const a = 45, b = 67, c = 23;
  let largest;
  if (a >= b) largest = a >= c ? a : c;
  else largest = b >= c ? b : c;
  console.log(`Largest number is: ${largest}`);
}

// 14. Salary Calculator (أوفرتايم بعد 40 ساعة بمعدل 1.5)
{
  const hours = 45, rate = 20;
  const regular = Math.min(hours, 40) * rate;
  const overtime = Math.max(hours - 40, 0) * rate * 1.5;
  console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${regular + overtime}`);
}

// 15. BMI Calculator
{
  const weight = 70, height = 1.75;
  const bmi = weight / (height * height);
  let cat;
  if (bmi < 18.5) cat = "Underweight";
  else if (bmi < 25) cat = "Normal weight";
  else if (bmi < 30) cat = "Overweight";
  else cat = "Obese";
  console.log(`BMI: ${bmi.toFixed(2)} - ${cat}`);
}

// 16. Shopping Cart Total (ضريبة 10%، وخصم 5% إذا المبلغ >= 100)
{
  const amount = 120;
  const tax = amount * 0.10;
  const discount = amount >= 100 ? amount * 0.05 : 0;
  console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${amount + tax - discount}`);
}

// 17. ATM Simulator (1: رصيد، 2: سحب، 3: إيداع)
{
  const operation = 2, amount = 100;
  let currentBalance = 500;
  switch (operation) {
    case 1:
      console.log(`Your balance is: $${currentBalance}`);
      break;
    case 2:
      if (amount <= currentBalance) {
        currentBalance -= amount;
        console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
      } else console.log("Insufficient funds");
      break;
    case 3:
      currentBalance += amount;
      console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
      break;
    default:
      console.log("Invalid operation");
  }
}

// 18. FizzBuzz
{
  let out = [];
  for (let i = 1; i <= 100; i++) {
    if (i % 15 === 0) out.push("FizzBuzz");
    else if (i % 3 === 0) out.push("Fizz");
    else if (i % 5 === 0) out.push("Buzz");
    else out.push(i);
  }
  console.log(out.join(" "));
}

// 19. Star Pattern Printer
{
  const rows = 5;
  for (let i = 1; i <= rows; i++) console.log("*".repeat(i));
}

// 20. Sum of Digits
{
  const num = "123";
  let sum = 0;
  for (const ch of num) sum += Number(ch);
  console.log(`Sum of digits: ${sum}`);
}
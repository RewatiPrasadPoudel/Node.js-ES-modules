// 1) Prints a welcome message for any user
export function greetUser(firstName, lastName) {
    console.log(`Welcome ${firstName} ${lastName} to Georgian College`);
  }
  
  // 2) Converts minutes to hours
  export function minutesToHours(minutes) {
    return minutes / 60;
  }
  
  // 3) Returns factorial of a number
  export function factorial(n) {
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }
  
  // 4) Calculates basic stats of an array
  export function calculateStats(numbers) {
    const count = numbers.length;
    const sum = numbers.reduce((a, b) => a + b, 0);
    const avg = sum / count;
    const min = Math.min(...numbers);
    const max = Math.max(...numbers);
    const sorted = [...numbers].sort((a, b) => a - b);
    const median =
      count % 2 ? sorted[Math.floor(count / 2)] : (sorted[count / 2 - 1] + sorted[count / 2]) / 2;
  
    return { count, sum, avg, min, max, median };
  }
  
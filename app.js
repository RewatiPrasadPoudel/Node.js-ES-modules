import { greetUser, minutesToHours, factorial, calculateStats } from "./utils.js";

// Welcome both team members
greetUser("Rewati", "Poudel");
greetUser("Ritika", "Devi");

// Example calls
console.log("90 minutes =", minutesToHours(90), "hours");
console.log("factorial(5) =", factorial(5));
console.log("Stats:", calculateStats([10, 2, 33, 21, 7, 5]));

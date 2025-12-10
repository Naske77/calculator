// // select all necessary DOM elements
// const calcButtons = document.getElementsByClassName("calc-btn");
// const calcOutput = document.querySelector(".output");

// calcOutput.value = "0";

// /**
//  * display the calcuvalue on th output screen
//  */

// const displayCalcvalue = (event) => {
//   if (calcOutput.value === "Syntax Error") {
//     return;
//   }

//   /**
//    * if the output screen value is o and the button clikked is not also a decimal point,
//    * replace the o with the button value
//    * if the button clicked is also a decimal point, append it to the o
//    */

//   if (calcOutput.value.length === 0 && calcOutput.value[0] === "0") {
//     if (event.target.value === ".") {
//       return (calcOutput.value += event.target.value);
//     }

//     return (calcOutput.value += event.target.value);
//   }
// };

// /**
//  * delete the last character from the output screen
//  */

// const deleteSingleCharacter = () => {
//   const result = calcOutput.value.toString().slice(0, -1);

//   /**
//    * if the output screen value is 0 or Syntax Error, do nothing
//    * if the output screen value length is 1 and the first character is not 0,
//    * replace the output screen value with 0
//    * else, replace the output screen value with the result
//    */

//   if (calcOutput.value === "0") {
//     return;
//   }

//   if (calcOutput.value === "Syntax Error") {
//     return (calcOutput.value = "0");
//   }

//   if (calcOutput.value.length === 1 && calcOutput.value[0] !== "0") {
//     return (calcOutput.value = "0");
//   }

//   return (calcOutput.value = result);
// };

// /**
//  * evaluate the output screen value
//  */

// const evaluateOutputScreen = () => {
//   try {
//     if (calcOutput.value === "0" || calcOutput.value === "Syntax Error") {
//       return;
//     }

//     const result = eval(calcOutput.value);

//     return (calcOutput.value = result);
//   } catch (error) {
//     calcOutput.value = "Syntax Error";
//   }
// };

// /**
//  * clear the output screen
//  */
// const clearOutputScreen = () => {
//   return (calcOutput.value = "");
// };

// // loop through all the calc buttons
// for (let btn of calcButtons) {
//   if (btn.value === "DE") {
//     // delete the last character from the output screen
//     btn.addEventListener("click", deleteSingleCharacter);
//   } else if (btn.value === "AC") {
//     // clear th output screen
//     btn.addEventListener("click", clearOutputScreen);
//   } else if (btn.value === "=") {
//     // evaluate the output screen value
//     btn.addEventListener("click", evaluateOutputScreen);
//   } else {
//     btn.addEventListener("click", displayCalcvalue);
//   }
// }

// select all necessary DOM elements
const calcButtons = document.getElementsByClassName("calc-btn");
const calcOutput = document.querySelector(".output");

// initialize display
calcOutput.value = "0";

/**
 * display the calc value on the output screen
 */
const displayCalcvalue = (event) => {
  if (calcOutput.value === "Syntax Error") {
    return;
  }

  // If output is "0", replace it (except when adding a dot)
  if (calcOutput.value === "0") {
    if (event.target.value === ".") {
      return (calcOutput.value += event.target.value);
    }
    return (calcOutput.value = event.target.value);
  }

  // Prevent multiple dots in the same number
  if (event.target.value === ".") {
    const parts = calcOutput.value.split(/[\+\-\*\/]/); // split by operators
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes(".")) {
      return; // stop if last number already has a dot
    }
  }

  // Otherwise just append
  calcOutput.value += event.target.value;
};

/**
 * delete the last character from the output screen
 */
const deleteSingleCharacter = () => {
  const result = calcOutput.value.toString().slice(0, -1);

  if (calcOutput.value === "0") {
    return;
  }

  if (calcOutput.value === "Syntax Error") {
    return (calcOutput.value = "0");
  }

  if (calcOutput.value.length === 1 && calcOutput.value[0] !== "0") {
    return (calcOutput.value = "0");
  }

  return (calcOutput.value = result || "0");
};

/**
 * evaluate the output screen value
 */
const evaluateOutputScreen = () => {
  try {
    if (calcOutput.value === "0" || calcOutput.value === "Syntax Error") {
      return;
    }

    const result = eval(calcOutput.value); // ⚠️ simple but risky, safe for learning only
    return (calcOutput.value = result);
  } catch (error) {
    calcOutput.value = "Syntax Error";
  }
};

/**
 * clear the output screen
 */
const clearOutputScreen = () => {
  return (calcOutput.value = "0");
};

// loop through all the calc buttons
for (let btn of calcButtons) {
  if (btn.value === "DE") {
    btn.addEventListener("click", deleteSingleCharacter);
  } else if (btn.value === "AC") {
    btn.addEventListener("click", clearOutputScreen);
  } else if (btn.value === "=") {
    btn.addEventListener("click", evaluateOutputScreen);
  } else {
    btn.addEventListener("click", displayCalcvalue);
  }
}

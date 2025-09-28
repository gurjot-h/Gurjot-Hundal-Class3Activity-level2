
// Import the readline module and create an interface for reading input/output from the console
const readline = require('readline').createInterface({
  input: process.stdin,   // Take input from the standard input (keyboard)
  output: process.stdout  // Output text to the console
});

// Title for the bot
const title = "THE CHATTER BOT";

// Initialize variables
let myName = "Guest12345";  // Default name if user doesn't provide one
let chatCount = 0;          // Counter to track how many times the user has chatted

/**
 * Function that repeatedly asks the user for input (chatting loop)
 */
function AskFunction() {
  // Prompt the user to say something (or type "exit" to quit)
  readline.question('Hello ' + myName + '! Tell me something about you. (type "exit" to quit): ', input => {

    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for chatting with me, " + myName + ". BYE!"); // Farewell message
      console.log("You owe me " + chatCount + " dollars."); // Show how many times they've chatted
      readline.close(); // Close the input stream to end the program
      return;
    }

    // If the user didn't type "exit", keep chatting
    console.log("You said: " + input);
    console.log("That's great", myName, "! Tell me more."); // Acknowledge the user's input

    // Increment chatCount by 1 each time the user chats
    chatCount = chatCount + 1;
    console.log("We've spoken to each other " + chatCount + " times"); // Show how many chats have happened

    // If the user has chatted 5 times, end the conversation and prompt for payment
    if (chatCount === 5) {
      console.log("You've already exceeded the maximum amount. " + chatCount); // Alert user they've hit the limit
      console.log("Please pay for the premium service before you continue."); // Prompt for payment
      readline.close(); // End the chat
      return;
    }

    // Recursively call the AskFunction() to keep the chat going

  });
}

function tellStory(name) {
  // 1. tell the story using console.log statements
  console.log("Once upon a time, " + name + " was saving earth from extinction.");
  console.log("They fought for several days and never rested.");
  console.log("although one day they dissapeared, and nobody could find " + name + ".");
  console.log("after 10 years " + name + " came back and was evil this time.");
  console.log("no one knew why, but " + name + " tricked the aliens into thinking he gave up.");
  console.log("In the end, " + name + " defeated the aliens, amd died a hero. the people chanted his name forever.");
  console.log("The end.");
  readline.close();
}

/**
 * Function to ask for the user's name before starting the conversation
 */
function AskName() {
  console.log("WELCOME TO THE " + title); // Display the bot title
  // Ask the user for their hero name (or to type "exit" to quit)
  readline.question('Hello, what is your hero name? (type "exit" to quit): ', input => {

    // If user types "exit", end the program
    if (input.toLowerCase() === 'exit') {
      console.log("Thanks for chatting with me, BYE!"); // Farewell message
      readline.close(); // Close the input stream to end the program
      return;
    }

    // Assign the input string (user's name) to the myName variable
    myName = input;

    // After getting the name, tell the story instead of starting the chat
    tellStory(input);

  });
}

// Start the program by asking for the user's name
AskName();


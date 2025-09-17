window.onload = function() {
  
  if (window.location.pathname.includes("BSCS25110_Home.HTML")) {
    alert("Welcome to The Crochet Cabin Co. !!");
  }


  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
};


function checkStock(productId) 
{
  const stock = 
  {
    p1: true,   
    p2: false,  
    p3: true,
    p4: true, 
    p5: false, 
  };

  if (stock[productId]) 
  {
    alert("This product is in stock!");
  } 
  else 
    {
        alert("Sorry, this product is out of stock.");
    }
}


document.getElementById("contactForm").addEventListener("submit"), function(event) 
  {

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;

    if (name === "" || email === "" || message === "") 
      {
        alert("Please fill in all fields.");
        return;
      }

    if (!emailPattern.test(email)) 
      {
       alert("Please enter a valid email address.");
        return;
      }
      else 
      {
        alert("Form submitted successfully!");
      }
  }


  function sendMessage() {
    let inputField = document.getElementById("user-input");
    let input = inputField.value.trim().toLowerCase();
    let chatLog = document.getElementById("chat-log");

    if (input === "") return; 

  
    let userMsg = document.createElement("p");
    userMsg.textContent = "You: " + input;
    userMsg.className = "user-message";
    chatLog.appendChild(userMsg);

 
    let botReply = getBotResponse(input);

    let botMsg = document.createElement("p");
    botMsg.textContent = "Bot: " + botReply;
    botMsg.className = "bot-message";
    chatLog.appendChild(botMsg);

    inputField.value = "";

    chatLog.scrollTop = chatLog.scrollHeight;
}

function getBotResponse(input) {
    if (input.includes("hello") || input.includes("hi")) {
        return "Hello there! How can I help you today?";
    } else if (input.includes("how are you")) {
        return "I'm just a bot, but I'm doing great! Thanks for asking.";
    } else if (input.includes("bye")) {
        return "Goodbye! Have a great day!";
    } else if (input.includes("name")) {
        return "I'm ChatBot 23099, your virtual assistant.";
    } else {
        return "Sorry, I didn't understand that. Can you rephrase?";
    }
}

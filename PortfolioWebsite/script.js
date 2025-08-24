function talk() {
  let user = document.getElementById("userInput").value.toLowerCase();
  let reply = "";

  if(user.includes("hello") || user.includes("hi")) {
    reply = "Hey! I am Yash's personal chatbot. Want to know about my projects?";
  }
  else if(user.includes("yash") || user.includes("who are you")) {
    reply = "Yash Singh Rajput: Inventor, Dreamer, Future Billionaire.";
  }
  else if(user.includes("hobby") || user.includes("interest")) {
    reply = "Yash loves Coding, VFX, CGI, Gaming, and Exploring future tech.";
  }
  else if(user.includes("project") || user.includes("invention")) {
    reply = "Check the Projects page – AI Chatbot, VFX Demos, and future inventions.";
  }
  else if(user.includes("contact") || user.includes("email")) {
    reply = "You can contact Yash via the Contact page. Email & socials are listed there.";
  }
  else if(user.includes("quote") || user.includes("vision")) {
    reply = "“Greatness is built step by step, invention by invention.”";
  }
  else {
    reply = "Sorry, I didn't get that. Try asking about Yash, hobbies, projects, or contact info!";
  }

  document.getElementById("botReply").innerText = reply;
  document.getElementById("userInput").value = "";
}



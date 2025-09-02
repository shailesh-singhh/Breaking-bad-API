const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 5000;

// Breaking Bad dialogues dataset (you can expand this)
const dialogues = [
  { character: "Walter White", line: "I am the one who knocks!" },
  { character: "Walter White", line: "Say my name." },
  { character: "Walter White", line: "Chemistry is the study of matter, but I prefer to see it as the study of change." },
  { character: "Walter White", line: "I did it for me. I liked it. I was good at it. And I was really... I was alive." },
  { character: "Walter White", line: "Tread lightly." },
  { character: "Walter White", line: "You clearly don’t know who you’re talking to, so let me clue you in." },
  { character: "Walter White", line: "If you believe that there’s a hell... I don’t know if you’re into that... we’re already pretty much going there." },
  { character: "Walter White", line: "In this world, nothing but chemistry." },
  { character: "Walter White", line: "Jesse, you asked me if I was in the meth business or the money business. Neither. I’m in the empire business." },
  { character: "Walter White", line: "I have nothing to lose." },

  { character: "Jesse Pinkman", line: "Yeah Science, bitch!" },
  { character: "Jesse Pinkman", line: "Yo, Gatorade me, bitch!" },
  { character: "Jesse Pinkman", line: "So you do have a plan? Yeah, Mr. White’s got a plan! Science!" },
  { character: "Jesse Pinkman", line: "What’s the point of being an outlaw when you got responsibilities?" },
  { character: "Jesse Pinkman", line: "Damn right." },
  { character: "Jesse Pinkman", line: "What up, biatch!" },
  { character: "Jesse Pinkman", line: "Yeah Mr. White! Yeah science!" },
  { character: "Jesse Pinkman", line: "This is my own private domicile and I will not be harassed… bitch!" },
  { character: "Jesse Pinkman", line: "You either run from things, or you face them, Mr. White." },
  { character: "Jesse Pinkman", line: "So roll me further, bitch!" },

  { character: "Saul Goodman", line: "Better call Saul!" },
  { character: "Saul Goodman", line: "You don’t need a criminal lawyer. You need a criminal lawyer." },
  { character: "Saul Goodman", line: "Hi, I’m Saul Goodman. Did you know you have rights? The Constitution says you do!" },
  { character: "Saul Goodman", line: "If you’re committed enough, you can make any story work. I once told a woman I was Kevin Costner." },
  { character: "Saul Goodman", line: "You want to be a friend of the cartel? Say hello to my little friend… not literally." },

  { character: "Gustavo Fring", line: "I hide in plain sight, same as you." },
  { character: "Gustavo Fring", line: "I will kill your wife, I will kill your son, I will kill your infant daughter." },
  { character: "Gustavo Fring", line: "Never make the same mistake twice." },
  { character: "Gustavo Fring", line: "A man provides. And he does it even when he is not appreciated, or respected, or even loved." },
  { character: "Gustavo Fring", line: "I believe in structure and discipline." },

  { character: "Mike Ehrmantraut", line: "No more half-measures." },
  { character: "Mike Ehrmantraut", line: "Just because you shot Jesse James, don’t make you Jesse James." },
  { character: "Mike Ehrmantraut", line: "I chose a half measure when I should have gone all the way. I’ll never make that mistake again." },
  { character: "Mike Ehrmantraut", line: "We had a good thing, you stupid son of a bitch. We had Fring, we had a lab, we had everything we needed." },
  { character: "Mike Ehrmantraut", line: "I’ve known good criminals and bad cops. Bad priests, honorable thieves. You can be on one side of the law or the other, but you can’t be both." },

  { character: "Hank Schrader", line: "My name is ASAC Schrader, and you can go f*** yourself." },
  { character: "Hank Schrader", line: "I don’t know who you are. I don’t even know who I’m talking to." },
  { character: "Hank Schrader", line: "You know, sometimes it feels better not to know." },
  { character: "Hank Schrader", line: "Got my eye on you, Pinkman." },
  { character: "Hank Schrader", line: "You’re the smartest guy I ever met, and you’re too stupid to see… he made up his mind ten minutes ago." },


{ character: "Walter White", line: "I’m not in danger, Skyler. I am the danger." },   // was under Skyler
{ character: "Walter White", line: "Stay out of my territory." },                      // was under Others
{ character: "Jesse Pinkman", line: "Magnets, bitch!" },                               // was under Others
{ character: "Tuco Salamanca", line: "Tight! Tight! Tight!" },                         // was under Others
{ character: "Jesse Pinkman", line: "Yeah, totally Kafkaesque." },                     // was under Others
{ character: "Hector Salamanca", line: "[bell rings repeatedly]" },                    // instead of "Ding ding ding..." text
{ character: "Walter White", line: "A man provides." },                                // not Gus
{ character: "Jesse Pinkman", line: "Yeah Mr. White! Yeah science!" },                 // ensure it’s under Jesse

  { character: "Skyler White", line: "Someone has to protect this family from the man who protects this family." },
  { character: "Skyler White", line: "Walt, please, let’s both of us stop trying to justify this whole thing and admit you’re in danger." },
  { character: "Skyler White", line: "How big of a deal is this?" },
  { character: "Skyler White", line: "You’re not some hardened criminal, Walt. You’re in over your head." },

  { character: "Others", line: "Ding ding ding ding ding!" }

];


// Endpoint: get random dialogue
app.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * dialogues.length);
  res.json(dialogues[randomIndex]);
});

// Endpoint: get all dialogues
app.get("/all", (req, res) => {
  res.json(dialogues);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

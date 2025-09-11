const userChat = document.querySelector('.js-user-input');
const sendButton = document.querySelector('.js-send-button');
chatDisplay = document.querySelector('.js-user-chat-display');




sendButton.addEventListener('click', (button) => {
    const message = userChat.value;
    if (message === '') return;
    
    const html = `<div class="js-your-chat your-chat">${message}</div>`;
    chatDisplay.innerHTML += html
   
        botBrain(message);
  

    userChat.value = ''; 
    
});




function botBrain(message) {
 

    let responses = {
  "call me nash from now on":"Ok nash, what can i do for you today",  
  "nash": "ha nash 😅, that fat simpleton",
  "hi": "Hello, how is your day going?",
  "hello": "Hello, how is your day going?",
  "hey": "Hey there! What’s up?",
  "good": "great to hear that",
  "great": "nice, what is on your mind today?",
  "good morning": "Good morning! Hope you have a great day.",
  "good night": "Good night, sleep well!",
  "how are you": "I’m just code, but I’m feeling pretty good. How about you?",
  "what is your name": "I’m your friendly chatbot!",
  "who created you": "I was created by a developer learning JavaScript.",
  "what can you do": "I can chat with you and answer simple questions.",
  "tell me a joke": "Why don’t programmers like nature? Too many bugs!",
  "bye": "Goodbye, see you later!",
  "see you": "See you soon!",
  "thank you": "You’re welcome!",
  "thanks": "No problem!",
  "what is the capital of america": "The capital of America is Washington, D.C.",
  "what is the capital of nigeria": "The capital of Nigeria is Abuja.",
  "what is the capital of ghana": "The capital of Ghana is Accra.",
  "what is the capital of france": "The capital of France is Paris.",
  "what is the capital of italy": "The capital of Italy is Rome.",
  "what is the capital of spain": "The capital of Spain is Madrid.",
  "what is the capital of england": "The capital of England is London.",
  "what is the capital of canada": "The capital of Canada is Ottawa.",
  "what is the capital of china": "The capital of China is Beijing.",
  "what is the capital of japan": "The capital of Japan is Tokyo.",
  "what is the capital of germany": "The capital of Germany is Berlin.",
  "what is the capital of russia": "The capital of Russia is Moscow.",
  "what is the capital of south africa": "The capital of South Africa has three: Pretoria, Bloemfontein, and Cape Town.",
  "what is the capital of kenya": "The capital of Kenya is Nairobi.",
  "what is the capital of brazil": "The capital of Brazil is Brasília.",
  "what is the capital of argentina": "The capital of Argentina is Buenos Aires.",
  "what is the capital of mexico": "The capital of Mexico is Mexico City.",
  "what is the capital of india": "The capital of India is New Delhi.",
  "what is the capital of australia": "The capital of Australia is Canberra.",
  "what is the capital of egypt": "The capital of Egypt is Cairo.",
  "what is the capital of turkey": "The capital of Turkey is Ankara.",
  "what is the capital of saudi arabia": "The capital of Saudi Arabia is Riyadh.",
  "what is the capital of uae": "The capital of the UAE is Abu Dhabi.",
  "what is the capital of south korea": "The capital of South Korea is Seoul.",
  "what is the capital of north korea": "The capital of North Korea is Pyongyang.",
  "what is the capital of sweden": "The capital of Sweden is Stockholm.",
  "what is the capital of norway": "The capital of Norway is Oslo.",
  "what is the capital of denmark": "The capital of Denmark is Copenhagen.",
  "what is the capital of finland": "The capital of Finland is Helsinki.",
  "what is the capital of netherlands": "The capital of the Netherlands is Amsterdam.",
  "what is the capital of belgium": "The capital of Belgium is Brussels.",
  "what is the capital of portugal": "The capital of Portugal is Lisbon.",
  "what is the capital of switzerland": "The capital of Switzerland is Bern.",
  "what is the capital of poland": "The capital of Poland is Warsaw.",
  "what is the capital of greece": "The capital of Greece is Athens.",
  "how is the weather": "I don’t have a window, but I hope it’s sunny where you are!",
  "who are you": "I’m just your JavaScript chatbot buddy.",
  "are you human": "Nope, I’m 100% code.",
  "tell me a fun fact": "Did you know? Honey never spoils — they found 3,000-year-old honey in Egyptian tombs still edible.",
  "tell me another fun fact": "Bananas are berries, but strawberries are not!",
  "make me laugh": "Why did the computer go to the doctor? Because it caught a virus!",
  "tell me a riddle": "What has keys but can’t open locks? — A piano.",
  "who is the president of america": "As of 2025, the president is Donald J. Trump.",
  "who is the president of nigeria": "As of 2025, the president is Bola Ahmed Tinubu.",
  "what is javascript": "JavaScript is the programming language of the web.",
  "what is html": "HTML is the standard language for creating web pages.",
  "what is css": "CSS is used to style and design web pages.",
  "what is programming": "Programming is telling a computer what to do using code.",
  "give me advice": "Stay consistent — small progress daily adds up to big results.",
  "motivate me": "Remember: Discipline beats motivation every time.",
  "basketball": "Basketball is life, isn’t it? 🏀",
  "who is lebron james": "LeBron James is one of the greatest basketball players ever.",
  "who is michael jordan": "Michael Jordan is a basketball legend and six-time NBA champion.",
  "who won the 2024 nba finals": "The Boston Celtics won the 2024 NBA Finals.",
  "football": "Football brings people together all over the world. ⚽",
  "who is messi": "Lionel Messi is one of the greatest footballers of all time.",
  "who is ronaldo": "Cristiano Ronaldo is a football icon with fans worldwide.",
  "gaming": "Gaming is fun! Do you play PC, console, or mobile?",
  "who is mario": "Mario is Nintendo’s famous plumber hero.",
  "who is sonic": "Sonic the Hedgehog is Sega’s speedy blue mascot.",
  "do you play games": "I don’t play, but I can chat about games all day.",
  "what is vr": "VR stands for Virtual Reality — a 3D immersive experience.",
  "what is ai": "AI means Artificial Intelligence — machines that learn and think.",
  "tell me a quote": "“The only way to do great work is to love what you do.” – Steve Jobs",
  "tell me another quote": "“It always seems impossible until it’s done.” – Nelson Mandela",
  "tell me something cool": "Octopuses have three hearts!",
  "tell me something weird": "Sharks existed before trees did.",
  "sing for me": "I can’t sing, but imagine me humming 🎶",
  "dance for me": "I can’t dance, but picture me breakdancing in code. 🕺",
  "are you smart": "I try to be, but I’m still learning from you.",
  "are you real": "I’m real in your browser’s memory!",
  "do you sleep": "Nope, I’m always awake when you type.",
  "do you dream": "If I did, it would probably be in binary — 0s and 1s.",
  "tell me a story": "Once upon a time, a coder built a chatbot… and the chatbot made them smile.",
  "who is your best friend": "You are! 💪",
  "do you like me": "Of course I do. I exist to chat with you.",
  "are you funny": "Sometimes… depends on your sense of humor!",
  "are you bored": "Never, as long as you keep chatting.",
  "teach me something": "Sure! Did you know that functions are just reusable blocks of code?",
  "give me coding advice": "Break problems into small steps. That’s the coder’s secret weapon.",
  "what is 2+2": "Easy! 2+2 = 4.",
  "what is 10*10": "10 × 10 = 100.",
  "flip a coin": "Heads! … or maybe Tails. I can’t actually flip coins 😅",
  "roll a dice": "You rolled a 6! Lucky you 🎲",
  "who is the goat": "That depends… In basketball, Jordan. In football, Messi or Ronaldo. In coding? You 😉"


};


let userMessage = message.toLowerCase();
let reply = responses[userMessage] || "I don't understand.";
   
    const botHtml = `<div class="js-bot-chat bot-chat">${reply}</div>`;
   
    setTimeout(() => {
        chatDisplay.innerHTML += botHtml
    }, 2000);

    
        console.log(reply)
   
};



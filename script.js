const quizData = [
    {
        question: "What is the capital of France?",
        options: ["Paris", "Berlin", "Rome", "Madrid"],
        correctAnswer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        correctAnswer: "Mars"
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        options: ["William Shakespeare", "Mark Twain", "Jane Austen", "Charles Dickens"],
        correctAnswer: "William Shakespeare"
    },
    {
        question: "What is the chemical symbol for water?",
        options: ["H2O", "CO2", "O2", "HO"],
        correctAnswer: "H2O"
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: "Carbon Dioxide"
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correctAnswer: "Pacific Ocean"
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correctAnswer: "7"
    },
    {
        question: "What is the square root of 64?",
        options: ["6", "7", "8", "9"],
        correctAnswer: "8"
    },
    {
        question: "What currency is used in Japan?",
        options: ["Won", "Yen", "Dollar", "Rupee"],
        correctAnswer: "Yen"
    },
    {
        question: "Who discovered gravity?",
        options: ["Albert Einstein", "Galileo", "Isaac Newton", "Nikola Tesla"],
        correctAnswer: "Isaac Newton"
    },
    {
        question: "Which country gifted the Statue of Liberty to the USA?",
        options: ["Germany", "France", "Italy", "Canada"],
        correctAnswer: "France"
    },
    {
        question: "What is the fastest land animal?",
        options: ["Lion", "Horse", "Cheetah", "Deer"],
        correctAnswer: "Cheetah"
    },
    {
        question: "Which language is primarily spoken in Brazil?",
        options: ["Spanish", "Portuguese", "French", "English"],
        correctAnswer: "Portuguese"
    },
    {
        question: "Which organ pumps blood throughout the body?",
        options: ["Brain", "Lungs", "Heart", "Kidney"],
        correctAnswer: "Heart"
    },
    {
        question: "What is the hardest natural substance on Earth?",
        options: ["Gold", "Iron", "Diamond", "Granite"],
        correctAnswer: "Diamond"
    },
    {
        question: "Which planet is closest to the Sun?",
        options: ["Venus", "Earth", "Mercury", "Mars"],
        correctAnswer: "Mercury"
    },
    {
        question: "How many sides does a triangle have?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "3"
    },
    {
        question: "Who invented the telephone?",
        options: ["Thomas Edison", "Alexander Graham Bell", "Nikola Tesla", "Marie Curie"],
        correctAnswer: "Alexander Graham Bell"
    },
    {
        question: "Which is the largest planet in our solar system?",
        options: ["Earth", "Saturn", "Jupiter", "Uranus"],
        correctAnswer: "Jupiter"
    },
    {
        question: "How many legs does a spider have?",
        options: ["6", "8", "10", "12"],
        correctAnswer: "8"
    },
    {
        question: "What is the freezing point of water in Celsius?",
        options: ["0", "32", "100", "212"],
        correctAnswer: "0"
    },
    {
        question: "Which country is known for the Great Wall?",
        options: ["India", "China", "Japan", "Russia"],
        correctAnswer: "China"
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Au", "Ag", "Go", "Gd"],
        correctAnswer: "Au"
    },
    {
        question: "What do bees collect and use to make honey?",
        options: ["Leaves", "Nectar", "Water", "Sap"],
        correctAnswer: "Nectar"
    },
    {
        question: "How many hours are there in a day?",
        options: ["24", "12", "30", "60"],
        correctAnswer: "24"
    },
    {
        question: "What is the name of the longest river in the world?",
        options: ["Amazon", "Yangtze", "Nile", "Mississippi"],
        correctAnswer: "Nile"
    },
    {
        question: "What is the main ingredient in bread?",
        options: ["Rice", "Flour", "Corn", "Oats"],
        correctAnswer: "Flour"
    },
    {
        question: "Which bird is a universal symbol of peace?",
        options: ["Crow", "Dove", "Sparrow", "Peacock"],
        correctAnswer: "Dove"
    },
    {
        question: "Which month has an extra day in a leap year?",
        options: ["February", "March", "April", "December"],
        correctAnswer: "February"
    },
    {
        question: "What is 5 multiplied by 6?",
        options: ["30", "11", "35", "20"],
        correctAnswer: "30"
    },
    {
        question: "What color do you get when you mix red and white?",
        options: ["Pink", "Orange", "Brown", "Purple"],
        correctAnswer: "Pink"
    },
    {
        question: "Which instrument has keys, pedals, and strings?",
        options: ["Guitar", "Piano", "Drum", "Flute"],
        correctAnswer: "Piano"
    },
    {
        question: "How many bones are in the human body?",
        options: ["206", "201", "210", "198"],
        correctAnswer: "206"
    },
];
let count = 0
let correct = 0
let wrong = 0
let previousClick = 0
let flag = 0
let selected = false;

function StartQuiz() {
    document.querySelector(".front-page").style.display = "none"
    document.querySelector(".result").style.display = "none"
    document.querySelector(".sub-div").style.display = "block"
    let question = document.querySelector("#heading")
    question.textContent = quizData[count].question
    let array = quizData[count].options
    let button1 = document.querySelector("#one").textContent = array[0];
    let button2 = document.querySelector("#two").textContent = array[1];
    let button3 = document.querySelector("#three").textContent = array[2];
    let button4 = document.querySelector("#four").textContent = array[3];
    count++;
}

let button1 = document.querySelector("#one");
let button2 = document.querySelector("#two");
let button3 = document.querySelector("#three");
let button4 = document.querySelector("#four");
button1.addEventListener("click", () => {
    checkAnswer(button1)
})
button2.addEventListener("click", (e) => {
    checkAnswer(button2)
})
button3.addEventListener("click", (e) => {
    checkAnswer(button3)
})
button4.addEventListener("click", (e) => {
    checkAnswer(button4)
})

function checkAnswer(button) {
    let final = quizData[flag].correctAnswer
    console.log("final", final)
    console.log("button", button.innerText)
    let allButtons = document.querySelectorAll('.ansOption button');
    allButtons.forEach(btn => btn.disabled = true);
    if (button.innerText === final) {
        button.style.backgroundColor = "green";
        correct += 1;
    } else {
        button.style.backgroundColor = "red";
        wrong += 1;
    }
    flag++;
    console.log("Wrong:", wrong, "| Correct:", correct);
}


function nextQuestion() {
    if (quizData.length > count) {
        let question = document.querySelector("#heading")
        question.textContent = quizData[count].question
        let array = quizData[count].options
        let button1 = document.querySelector("#one")
        button1.textContent = array[0];
        let button2 = document.querySelector("#two")
        button2.textContent = array[1];
        let button3 = document.querySelector("#three")
        button3.textContent = array[2];
        let button4 = document.querySelector("#four")
        button4.textContent = array[3];
        let allButtons = document.querySelectorAll('.ansOption button');
        allButtons.forEach(btn => btn.disabled = false);
        allButtons.forEach(btn => btn.style.backgroundColor = "#f9f9f9ff");
         
        count++;
    }
    else {
        let question2 = document.querySelector("#heading")
        question2.textContent = "You've reached the end of the quiz. Kindly click the Submit button to view your score."
        document.querySelector("#Submit").style.display = "block"
        document.querySelector("#button-next").style.display = "none"
        document.querySelector(".ansOption").style.display = "none";
         document.querySelector(".result").style.display = "none"
    }

}

function SubmitQuiz() {
    let subDiv=document.querySelector(".sub-div")
    subDiv.style.display="none"
    let result=document.querySelector(".result")
    result.style.display="block"
    result.innerHTML=`<h2>🎉 Quiz Completed!</h2>
    <p><strong>Total Questions:</strong> <span id="totalQ">${quizData.length}</span></p>
    <p><strong>Correct Answers:</strong> <span id="correctQ">${correct}</span></p>
    <p><strong>Wrong Answers:</strong> <span id="wrongQ">${wrong}</span></p>
    <p><strong>Your Score:</strong> <span id="scorePercent">${Math.floor((correct/quizData.length)*100)}</span>%</p>
     <button id="playAgain" onclick="restartQuiz()">Play Again</button>`

}
function restartQuiz(){
 location.reload();
 }

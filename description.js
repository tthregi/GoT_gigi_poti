
let questions = [
   
];

document.addEventListener('DOMContentLoaded', function () {
    const image = document.getElementById('questionImage');

    image.addEventListener('click', function () {
        image.classList.toggle('enlarged');
    });
});


questions = removeDuplicates(questions);

let currentQuestionIndex = 0;
let lives = 3;
const maxLives = 5;
let usedExtraLife = false;
// Removed unnecessary variables: usedFelezes, usedTipp, usedTelefon
let felezesCount = 0;
let telefonCount = 0;
let tippCount = 0;
const maxLifelineUses = 1;
const maxNormalQuestions = 20;
let extraFelezes = 0;
let extraTelefon = 0;
let extraTipp = 0;

// Special question indices for life/help rewards
const specialQuestionIndices = [9, 19, 29, 39, 49, 59, 69];

function startGame() {
    currentQuestionIndex = 0;
    lives = 3;  // Kezdő élet
    usedExtraLife = false;  // Az extra élet kezdetben nem használt
    felezesCount = 0;
    telefonCount = 0;
    tippCount = 0;
    extraFelezes = 0;
    extraTelefon = 0;
    extraTipp = 0;
    shuffleQuestions(questions); 
    updateLives(); // Frissíti az életeket
    updateLifelineButtons(); // Frissíti a segítség gombokat
    kerdesekmegjelen(); // Megjeleníti az első kérdést
}

function updateLifelineButtons() {
    document.getElementById("felezesButton").innerText = `50-50 (${felezesCount < maxLifelineUses ? 1 : 0} +${extraFelezes})`;
    document.getElementById("telefonButton").innerText = `Telefon (${telefonCount < maxLifelineUses ? 1 : 0} +${extraTelefon})`;
    document.getElementById("tippButton").innerText = `Tipp (${tippCount < maxLifelineUses ? 1 : 0} +${extraTipp})`;
    
    // Update button disabled states
    document.getElementById("felezesButton").disabled = (felezesCount >= maxLifelineUses && extraFelezes === 0);
    document.getElementById("telefonButton").disabled = (telefonCount >= maxLifelineUses && extraTelefon === 0);
    document.getElementById("tippButton").disabled = (tippCount >= maxLifelineUses && extraTipp === 0);
}

function removeDuplicates(array) {
    const uniqueQuestions = [];
    const seenQuestions = new Set();

    array.forEach(questionObj => {
        if (!seenQuestions.has(questionObj.question)) {
            uniqueQuestions.push(questionObj);
            seenQuestions.add(questionObj.question);
        }
    });

    return uniqueQuestions;
}

function shuffleQuestions(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]]; 
    }
}

function kerdesekmegjelen() {
    if (currentQuestionIndex >= questions.length) {
        ujjatek();
        return;
    }

    const questionElement = document.getElementById("question");
    const questionNumberElement = document.getElementById("questionNumber");
    const answerElements = [
        document.getElementById("answer0"),
        document.getElementById("answer1"),
        document.getElementById("answer2"),
        document.getElementById("answer3"),
    ];
    const imageElement = document.getElementById("questionImage");

    const currentQuestion = questions[currentQuestionIndex];

    // Ha nem találjuk a kérdést, ne próbáljuk meg renderelni
    if (!currentQuestion) {
        console.error("Nem található kérdés a currentQuestionIndex alapján!");
        return;
    }

    questionElement.innerText = currentQuestion.question;
    questionNumberElement.innerText = `Kérdés ${currentQuestionIndex + 1} / ${questions.length}`;

    if (currentQuestion.image) {
        imageElement.src = currentQuestion.image;
        imageElement.style.display = "block";
    } else {
        imageElement.style.display = "none";
    }

    currentQuestion.answers.forEach((answer, index) => {
        const element = answerElements[index];
        element.innerText = answer;
        element.classList.remove("correct", "incorrect");
        element.style.pointerEvents = "auto";
        element.style.backgroundColor = "rgba(0, 0, 0, 0.65)";
        element.style.border = "5px ridge rgb(121, 55, 31)";
        element.style.color = "rgb(159, 159, 159)";
        element.style.display = "block";

        element.onclick = () => {
            checkAnswer(index);
        };
    });
}

function checkAnswer(selectedAnswerIndex) {
    const correctAnswer = questions[currentQuestionIndex].correctAnswer;
    const answerElements = [
        document.getElementById("answer0"),
        document.getElementById("answer1"),
        document.getElementById("answer2"),
        document.getElementById("answer3"),
    ];

    answerElements.forEach(element => {
        element.style.pointerEvents = "none";
    });

    if (selectedAnswerIndex === correctAnswer) {
        document.getElementById(`answer${selectedAnswerIndex}`).style.backgroundColor = "limegreen";

        // Check if this is a special question (9, 19, 29, etc.)
        if (specialQuestionIndices.includes(currentQuestionIndex)) {
            const choice = confirm("Szeretnél inkább egy extra életet (OK) vagy egy véletlenszerű segítséget (Mégse)?");

            if (choice) {
                // User chose extra life
                if (lives < maxLives) {
                    lives++;
                    updateLives();
                    alert("Kaptál egy extra életet!");
                } else {
                    alert("Már maximum életed van, nem tudsz több életet kapni.");
                }
            } else {
                // User chose random help - UPDATED LOGIC HERE
                const allHelps = ["felezes", "telefon", "tipp"];
                const randomHelp = allHelps[Math.floor(Math.random() * allHelps.length)];
                
                // Implement the new logic for handling random help
                if (randomHelp === "felezes") {
                    if (felezesCount < maxLifelineUses) {
                        // If the base help is not used up, add an extra one
                        extraFelezes++;
                        alert("Kaptál egy elraktározott 50-50 segítséget! Most már kettőt használhatsz.");
                    } else {
                        // If base help is used, just refill one
                        extraFelezes++;
                        alert("Kaptál egy 50-50 segítséget!");
                    }
                } 
                else if (randomHelp === "telefon") {
                    if (telefonCount < maxLifelineUses) {
                        // If the base help is not used up, add an extra one
                        extraTelefon++;
                        alert("Kaptál egy elraktározott Telefon segítséget! Most már kettőt használhatsz.");
                    } else {
                        // If base help is used, just refill one
                        extraTelefon++;
                        alert("Kaptál egy Telefon segítséget!");
                    }
                } 
                else if (randomHelp === "tipp") {
                    if (tippCount < maxLifelineUses) {
                        // If the base help is not used up, add an extra one
                        extraTipp++;
                        alert("Kaptál egy elraktározott Tipp segítséget! Most már kettőt használhatsz.");
                    } else {
                        // If base help is used, just refill one
                        extraTipp++;
                        alert("Kaptál egy Tipp segítséget!");
                    }
                }

                updateLifelineButtons();
            }
        }

        if (currentQuestionIndex === questions.length - 1) {
            endGame(true); 
        } else {
            setTimeout(() => {
                currentQuestionIndex++;
                kerdesekmegjelen();
            }, 1000);
        }
    } else {
        document.getElementById(`answer${selectedAnswerIndex}`).style.backgroundColor = "red";
        document.getElementById(`answer${correctAnswer}`).style.backgroundColor = "limegreen";

        if (currentQuestionIndex === questions.length - 1) {
            setTimeout(() => endGame(false), 1000);
        } else {
            setTimeout(() => {
                lives--;
                updateLives();

                if (lives <= 0) {
                    endGame(false); 
                } else {
                    currentQuestionIndex++;
                    kerdesekmegjelen();
                }
            }, 1200);
        }
    }
}

function updateLives() {
    for (let i = 1; i <= maxLives; i++) {
        const lifeElement = document.getElementById(`life${i}`);
        lifeElement.style.visibility = i <= lives ? "visible" : "hidden";
    }
}

function useLifeline(type) {
    const correctAnswerIndex = questions[currentQuestionIndex].correctAnswer;
    const answerElements = [
        document.getElementById("answer0"),
        document.getElementById("answer1"),
        document.getElementById("answer2"),
        document.getElementById("answer3"),
    ];

    if (type === "felezes" && (felezesCount < maxLifelineUses || extraFelezes > 0)) {
        // Use stored extra help first, then use the base help
        if (felezesCount >= maxLifelineUses) {
            extraFelezes--;
        } else {
            felezesCount++;
        }

        const incorrectAnswers = [0, 1, 2, 3].filter(i => i !== correctAnswerIndex);
        const answersToRemove = incorrectAnswers.sort(() => Math.random() - 0.5).slice(0, 2);
        answersToRemove.forEach(index => {
            document.getElementById(`answer${index}`).style.display = "none";
        });
    }

    if (type === "telefon" && (telefonCount < maxLifelineUses || extraTelefon > 0)) {
        // Use stored extra help first, then use the base help
        if (telefonCount >= maxLifelineUses) {
            extraTelefon--;
        } else {
            telefonCount++;
        }

        document.getElementById(`answer${correctAnswerIndex}`).style.backgroundColor = "green";
    }

    if (type === "tipp" && (tippCount < maxLifelineUses || extraTipp > 0)) {
        // Use stored extra help first, then use the base help
        if (tippCount >= maxLifelineUses) {
            extraTipp--;
        } else {
            tippCount++;
        }

        let userTip = prompt("Adj meg egy számot: (1-4)!");
        let userIndex = parseInt(userTip) - 1;
        if (userIndex >= 0 && userIndex < 4) {
            document.getElementById(`answer${userIndex}`).style.backgroundColor = 
                userIndex === correctAnswerIndex ? "green" : "red";
        }
    }

    updateLifelineButtons();
}

function useExtraLife() {
    if (!usedExtraLife && lives < maxLives) { // Csak akkor adjunk extra életet, ha még nem használták és kevesebb mint 5 életük van
        lives++; // Hozzáadunk egy életet
        updateLives(); // Frissítjük az élet mutatót
        usedExtraLife = true; // Jelöljük, hogy használták
        document.getElementById("extraLifeButton").disabled = true; // Letiltjuk az extra élet gombot
    }

    updateLifelineButtons(); // Frissíti a gombok feliratát
}
    
function endGame(won) {
    if (won) {
        window.location.href = "gratulation.html";
    } else {
        window.location.href = "loser.html"; 
    }
}

function ujjatek() {
    startGame();
}

window.onload = function () {
    updateLives();
    updateLifelineButtons(); 
    startGame(); 
};
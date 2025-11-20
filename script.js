const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const width = canvas.width;
const height = canvas.height;

const boxSize = 20;

let gameSpeed = 200; // valeur par défaut

let snake = [
    {x: 9 * boxSize, y: 10 * boxSize}
];

let direction = "RIGHT";

let score = 0;

const scoreDisplay = document.getElementById("score");

let game = null;

// Dessine un carré
function drawBox(x, y, color){
    ctx.fillStyle = color;
    ctx.fillRect(x, y, boxSize, boxSize);
}

// Génère la nourriture
function SpawnFood(){
    return {
        x: Math.floor(Math.random() * (width / boxSize)) * boxSize,
        y: Math.floor(Math.random() * (height / boxSize)) * boxSize
    }
}

let food = SpawnFood();

// Gestion des touches
document.addEventListener("keydown", changeDirection);
function changeDirection(e){
    if(e.key === "ArrowLeft" && direction !== "RIGHT"){
        direction = "LEFT";
    } else if(e.key === "ArrowUp" && direction !== "DOWN"){
        direction = "UP";
    } else if(e.key === "ArrowRight" && direction !== "LEFT"){
        direction = "RIGHT";
    } else if(e.key === "ArrowDown" && direction !== "UP"){
        direction = "DOWN";
    }
}

// Collision avec le corps
function collisionWithBody(head, body){
    for(let i = 0; i < body.length; i++){
        if(head.x === body[i].x && head.y === body[i].y){
            return true;
        }
    }
    return false;
}

// Boucle principale du jeu
function drawGame(){
    ctx.clearRect(0, 0, width, height);

    drawBox(food.x, food.y, "yellow");

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if(direction === "LEFT") snakeX -= boxSize;
    if(direction === "RIGHT") snakeX += boxSize;
    if(direction === "UP") snakeY -= boxSize;
    if(direction === "DOWN") snakeY += boxSize;

    // Serpent mange la nourriture
    if(snakeX === food.x && snakeY === food.y){
        score++;
        scoreDisplay.textContent = `Score : ${score}`;
        food = SpawnFood();
    } else {
        snake.pop();
    }

    let newHead = {x: snakeX, y: snakeY};

    // Collision mur
    if(snakeX < 0 || snakeX >= width || snakeY < 0 || snakeY >= height){
        clearInterval(game);
        alert(`Game Over! Votre score est de : ${score}`);
        return;
    }

    // Collision corps
    if(collisionWithBody(newHead, snake)){
        clearInterval(game);
        alert(`Game Over! Votre score est de : ${score}`);
        return;
    }

    snake.unshift(newHead);

    // Dessin du serpent
    for(let i = 0; i < snake.length; i++){
        drawBox(snake[i].x, snake[i].y, i === 0 ? "lime" : "green");
    }
}

// Démarrage du jeu (sera mis à jour par le niveau)
function startGameLoop() {
    if (game) clearInterval(game);
    game = setInterval(drawGame, gameSpeed);
}
startGameLoop();

////////////////////////////////////////////////////////////
//                   MODE SOMBRE / CLAIR
////////////////////////////////////////////////////////////

const btnTheme = document.querySelector("button");

// Applique le thème sauvegardé
function loadTheme(){
    const theme = localStorage.getItem("theme");

    if(theme === "clair"){
        document.body.classList.add("clair");
        btnTheme.textContent = "mode sombre";
    } else {
        document.body.classList.remove("clair");
        btnTheme.textContent = "mode clair";
    }
}

// Bascule de thème
function toggleTheme(){
    const corps = document.body;

    corps.classList.toggle("clair");

    if(corps.classList.contains("clair")){
        localStorage.setItem("theme", "clair");
        btnTheme.textContent = "mode sombre";
    } else {
        localStorage.setItem("theme", "sombre");
        btnTheme.textContent = "mode clair";
    }
}

// Événement du bouton
btnTheme.addEventListener("click", toggleTheme);

// Restaurer le thème au chargement
loadTheme();

////////////////////////////////////////////////////////////
//         AJOUT : GESTION DU NIVEAU DE DIFFICULTÉ
////////////////////////////////////////////////////////////

// Sélecteur dans ton HTML : <select id="levelSelect">
const levelSelect = document.getElementById("levelSelect");

// Applique le niveau choisi
function updateGameLevel(level) {
    switch(level) {
        case "easy":
            gameSpeed = 300;
            break;
        case "medium":
            gameSpeed = 200;
            break;
        case "hard":
            gameSpeed = 100;
            break;
        default:
            gameSpeed = 200;
    }

    // Sauvegarde du niveau choisi
    localStorage.setItem("snakeGameLevel", level);

    // Redémarre la boucle avec la nouvelle vitesse
    startGameLoop();
}

// Restaurer niveau au chargement
function loadSavedGameLevel() {
    const savedLevel = localStorage.getItem("snakeGameLevel");

    if (savedLevel) {
        levelSelect.value = savedLevel;
        updateGameLevel(savedLevel);
    }
}

// Quand l’utilisateur change le niveau
levelSelect.addEventListener("change", (e) => {
    updateGameLevel(e.target.value);
});

// Chargement initial
loadSavedGameLevel();


let player;

// Stores all collectible crystals.
let crystals = [];

// Tracks the player's collected crystals.
let score = 0;

// Tracks whether the R key is currently being held.
let rKeyHeld = false;

// Player movement speed.
const PLAYER_SPEED = 3;

/*
Original starter example:
Author: Quinton Ashley
Source: https://p5play.org/learn/sprite.html
Section: Sprite tutorial - Box example

The following movement and boundary code was developed
with assistance from OpenAI ChatGPT.
Source: https://chatgpt.com/
Date: November 16, 2026
*/

// Player class.
class Player {
    // Constructor sets up the player's starting properties.
    constructor(x, y) {
        this.sprite = new Sprite(x, y, 40, 40);

        this.sprite.color = '#58d68d';
        this.sprite.stroke = '#145a32';
        this.sprite.physics = 'none';

        this.speed = PLAYER_SPEED;
    }

    // Handle player movement using keyboard input.
    move() {
        // Reset movement before checking keyboard input.
        this.sprite.vel.x = 0;
        this.sprite.vel.y = 0;

        // Horizontal movement.
        if (kb.pressing('left')) {
            this.sprite.vel.x = -this.speed;
        } else if (kb.pressing('right')) {
            this.sprite.vel.x = this.speed;
        }

        // Vertical movement.
        if (kb.pressing('up')) {
            this.sprite.vel.y = -this.speed;
        } else if (kb.pressing('down')) {
            this.sprite.vel.y = this.speed;
        }
    }

    // Keep the player inside the canvas.
    stayInsideCanvas() {
        this.sprite.x = constrain(this.sprite.x, 20, 480);
        this.sprite.y = constrain(this.sprite.y, 20, 330);
    }
}

/*
AI assistance:
Author: OpenAI ChatGPT
Source: https://chatgpt.com/
Section: Crystal class
BEGINNING of AI-assisted code
*/

// Crystal class.
class Crystal {
    constructor(x, y) {
        this.sprite = new Sprite(x, y, 18, 18);

        this.sprite.color = '#a569bd';
        this.sprite.stroke = '#6c3483';
        this.sprite.rotation = 45;

        this.sprite.physics = 'none';
    }
}

/* END of AI-assisted code */

function setup() {
    // Create the game canvas.
    new Canvas(500, 350);

    // Create the player.
    player = new Player(250, 175);

    // Create four collectible crystals.
    crystals.push(new Crystal(100, 100));
    crystals.push(new Crystal(400, 100));
    crystals.push(new Crystal(100, 280));
    crystals.push(new Crystal(400, 280));
}

/*
AI assistance:
Author: OpenAI ChatGPT
Source: https://chatgpt.com/
Section: Crystal collection and collision functions
BEGINNING of AI-assisted code
*/

// Check whether the player touches a crystal.
function isTouchingCrystal(crystal) {
    return player.sprite.overlaps(crystal.sprite);
}

// Collect crystals when the player touches them.
function collectCrystals() {
    // Loop backward through the crystal array.
    for (let i = crystals.length - 1; i >= 0; i--) {

        // Check whether the player touches a crystal.
        if (isTouchingCrystal(crystals[i])) {

            // Remove the crystal sprite.
            crystals[i].sprite.delete();

            // Remove the crystal from the array.
            crystals.splice(i, 1);

            // Increase the player's score.
            score++;
        }
    }
}

/* END of AI-assisted code */

/*
AI assistance:
Author: OpenAI ChatGPT
Source: https://chatgpt.com/
Section: Removing the last crystal
BEGINNING of AI-assisted code
*/

// Remove the most recently added crystal.
function removeLastCrystal() {

    // Check whether any crystals remain.
    if (crystals.length > 0) {

        // Remove the last crystal from the array.
        let removedCrystal = crystals.pop();

        // Remove its sprite from the game.
        removedCrystal.sprite.delete();
    }
}

/* END of AI-assisted code */

function update() {
    clear();

    // Handle player movement.
    player.move();

    // Keep the player inside the canvas.
    player.stayInsideCanvas();

    // Check for collected crystals.
    collectCrystals();

    // Remove only one crystal per R key press.
    if (kb.pressing('r') && !rKeyHeld) {
        removeLastCrystal();
        rKeyHeld = true;
    }

    // Reset the key tracker after releasing R.
    if (!kb.pressing('r')) {
        rKeyHeld = false;
    }

    // Display the current score.
    fill('white');
    textSize(16);
    text('Crystals: ' + score, 15, 25);

    // Display the crystal removal instructions.
    text('Press R to remove a crystal', 15, 45);
}

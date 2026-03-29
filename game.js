const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

const game = new Phaser.Game(config);

function preload() {
    this.load.image('background', "C:\Users\Mayank thakur\Desktop\Storage legends\Image\Backgroungimage.png.png"); // yahan image ka path dena// Assets load karne ke liye yahan code aayega, jaise images, sounds
}

function create() {
    this.add.image(400, 300, 'background'); // 400x300 center coordinates hain// Game objects banane ke liye yahan code aayega, jaise background, player
}

function update() {
    // Game logic update karne ke liye yahan code aayega, jo har frame chalta hai
}


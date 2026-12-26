const firebaseConfig = {
    apiKey: "AIzaSyBpsHdeAYhY9JAfsWout-k1FAJsxi5HzX8",
    authDomain: "advent10-5b613.firebaseapp.com",
    databaseURL: "https://advent10-5b613-default-rtdb.firebaseio.com",
    projectId: "advent10-5b613",
    storageBucket: "advent10-5b613.firebasestorage.app",
    messagingSenderId: "625935421963",
    appId: "1:625935421963:web:0e21779146f9febe23ed0e"
};

firebase.initializeApp(firebaseConfig);
console.log("firebase init")
const notebook = firebase.database().ref("messages");

const tree = document.getElementById("tree");
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");


let tapX = 0;
let tapY = 0;
let placing = false;


function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.emoji_url;
    image.className = "gift";
    const p = randomPointInTree()
    image.style.left = p.x * 100 + "%";
    image.style.top = p.y * 100 + "%";

    image.addEventListener("click", function () {
        readGift.src = gift.emoji_url;
        readMessage.textContent = gift.message;
        if (gift.name) {
            readName.textContent = "from " + gift.name;
        }
        readBox.showModal();
    });

    tree.appendChild(image);
}


notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

closeButton.addEventListener("click", function () {
    readBox.close();
});

const inTrunk = (x, y) => Math.abs(x) <= 1 && y >= -3 && y <= 0;

const inLower = (x, y) =>
    y >= -Math.abs(Math.sin(Math.PI * x / 3)) &&
    y <= 10 - 2 * Math.abs(x);

const inUpper = (x, y) =>
    y >= 5 - Math.abs(Math.sin(Math.PI * x / 2.5)) &&
    y <= 15 - 3 * Math.abs(x);
function randomPointInTree() {
    while (true) {
        const x = Math.random() * 10.74 - 5.37; // -5.37 to 5.37
        const y = Math.random() * 18.04 - 3.04; // -3.04 to 15
        if (inTrunk(x, y) || inLower(x, y) || inUpper(x, y)) {
            return {
                x: (x + 5.37) / 10.74, // fraction of image width
                y: (15 - y) / 18.04    // fraction of image height
            };
        }
    }
}
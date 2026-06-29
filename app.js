import { db } from "./firebase.js";
import { ref, set, get, onValue, update, remove } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const cells = document.querySelectorAll(".cell");
const status = document.getElementById("status");
const roomInput = document.getElementById("roomInput");

const createBtn = document.getElementById("createBtn");
const joinBtn = document.getElementById("joinBtn");
const restartBtn = document.getElementById("restartBtn");

let roomId = "";
let symbol = "";
let myTurn = false;

const winCombos = [
[0,1,2],[3,4,5],[6,7,8],
[0,3,6],[1,4,7],[2,5,8],
[0,4,8],[2,4,6]
];

// 🎮 Create Room
createBtn.onclick = async () => {
roomId = Math.random().toString(36).substr(2,5);
symbol = "X";
myTurn = true;

await set(ref(db, "rooms/" + roomId), {
board: ["","","","","","","","",""],
turn: "X",
players: 1,
status: "waiting"
});

status.innerText = "Room Created: " + roomId;
roomInput.value = roomId;

listenRoom();
};

// 🎮 Join Room
joinBtn.onclick = async () => {
roomId = roomInput.value;
symbol = "O";
myTurn = false;

const snap = await get(ref(db, "rooms/" + roomId));

if (!snap.exists()) {
alert("Room not found");
return;
}

await update(ref(db, "rooms/" + roomId), {
players: 2,
status: "playing"
});

status.innerText = "Joined Room: " + roomId;

listenRoom();
};

// 🎯 Listen Room
function listenRoom(){
onValue(ref(db, "rooms/" + roomId), (snap) => {
const data = snap.val();
if (!data) return;

updateBoardUI(data.board);

status.innerText = `You: ${symbol} | Turn: ${data.turn}`;

checkWin(data.board, data.turn);
});
}

// 🎯 Play Move
cells.forEach(cell => {
cell.onclick = async () => {

const snap = await get(ref(db, "rooms/" + roomId));
const data = snap.val();

if (!data || data.turn !== symbol) return;

const i = cell.dataset.i;

if (data.board[i] !== "") return;

data.board[i] = symbol;

const nextTurn = symbol === "X" ? "O" : "X";

await update(ref(db, "rooms/" + roomId), {
board: data.board,
turn: nextTurn
});
};
});

// 🔄 Update UI
function updateBoardUI(board){
cells.forEach((c,i) => {
c.innerText = board[i];
});
}

// 🏆 Check Win
function checkWin(board, turn){
for (let combo of winCombos){
const [a,b,c] = combo;

if(board[a] && board[a] === board[b] && board[a] === board[c]){
status.innerText = board[a] + " Wins! 🎉";
}
}
}

// 🔁 Restart
restartBtn.onclick = async () => {
await set(ref(db, "rooms/" + roomId), {
board: ["","","","","","","","",""],
turn: "X",
players: 2,
status: "playing"
});
};
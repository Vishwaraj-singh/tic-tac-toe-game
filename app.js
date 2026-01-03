let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgame = document.querySelector("#newgame");
let msgContainer = document.querySelector(".msg-cnt");
let msg = document.querySelector("#msg")

let turnO = true;

const winPattern = [
	[0, 1, 2],
	[0, 3, 6],
	[0, 4, 8],
	[1, 4, 7],
	[2, 5, 8],
	[2, 4, 6],
	[3, 4, 5],
	[6, 7, 8],
]
boxes.forEach((box) => {
	box.addEventListener("click", () => {

		if (turnO) {
			box.innerText = "O";
			turnO = false
		} else {
			box.innerText = "X";
			box.style.color="black"
			turnO = true
		}
		box.disabled = true;

		checkWinner();
	})
})
const displayBox = () => {
	for (let box of boxes) {
		box.disabled = true
	}
}
const enabelBox = () => {
	for (let box of boxes) {
		box.disabled = false
		box.innerText = ""
	}
}

const resetGame = () => {
	turnO = true;
	enabelBox()
	msgContainer.classList.add("hide")
}

let showWinner = (winner) => {
	msg.innerText = `🎉Congratulation Winner is ${winner}🎉`;
	msgContainer.classList.remove("hide")
	displayBox()
}


const checkWinner = () => {
	for (let pattern of winPattern) {
		let postion1 = boxes[pattern[0]].innerText;
		let postion2 = boxes[pattern[1]].innerText;
		let postion3 = boxes[pattern[2]].innerText;

		if (postion1 != "" && postion2 != "" && postion3 != "") {
			if (postion1 === postion2 && postion2 === postion3) {
				console.log(`winner is ${postion1}`);
				showWinner(postion1)


			}
		}

	}
}
newgame.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);


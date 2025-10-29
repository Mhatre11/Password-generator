let passwordDisplay = document.getElementById("password-display");
let generateButton = document.getElementById("generate-button");
const characterSet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$";

const randomPassword = () => {
	passwordDisplay.textContent = "";
	for (let i = 0; i < 12; i++) {
		const randomIndex = Math.floor(Math.random() * characterSet.length);
		const randomChar = characterSet.charAt(randomIndex);
		passwordDisplay.textContent += randomChar;
	}
};

generateButton.addEventListener("click", randomPassword);

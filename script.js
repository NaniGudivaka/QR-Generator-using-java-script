const input = document.querySelector(".qr-input");
const generateBtn = document.querySelector(".generate-btn");
const downloadBtn = document.querySelector(".download-btn");
const qrBox = document.querySelector(".qr-box");

downloadBtn.disabled = true;

generateBtn.addEventListener("click", () => {

let data = input.value.trim();

if(data === ""){
alert("Please enter path to generate QR");
return;
}

qrBox.innerHTML = "";

new QRCode(qrBox,{
text: data,
width:200,
height:200
});

downloadBtn.disabled = false;

});


downloadBtn.addEventListener("click", () => {

let img = qrBox.querySelector("img");

let link = document.createElement("a");
link.href = img.src;
link.download = "qr-code.png";
link.click();

});
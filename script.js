const input = document.querySelector(".qr-input");
const qrBox = document.querySelector(".qr-box");
const generateBtn = document.querySelector(".generate-btn");
const downloadBtn = document.querySelector(".download-btn");

let qrCode;

generateBtn.addEventListener("click", () => {

qrBox.innerHTML = "";

qrCode = new QRCode(qrBox,{
text: input.value,
width:200,
height:200
});

});

downloadBtn.addEventListener("click", () => {

const img = qrBox.querySelector("img");

if(img){
const link = document.createElement("a");
link.href = img.src;
link.download = "qr-code.png";
link.click();
}

});
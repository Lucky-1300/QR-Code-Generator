console.log("Script loaded successfully!");

let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");

function generateQR(){
    console.log("Generate QR function called");

    if(qrText.value.length > 0){
        console.log("Text entered:", qrText.value);

        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(qrText.value);
        
        imgBox.classList.add("show-img");
        console.log("QR code generated!");
    } else {
        console.log("No text entered!");
        qrText.classList.add('error');
        setTimeout(() => {
            qrText.classList.remove('error');
        }, 1000);
    }
}


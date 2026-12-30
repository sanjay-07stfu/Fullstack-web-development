const buttons = document.querySelectorAll(".button");
const body = document.querySelector("body")
// body.style.backgroundColor = "black"

buttons.forEach((button) => {
    // console.log(button);
    button.addEventListener("click", (e) => {
        // console.log(e.target.id);
        const idSave = e.target.id;
        console.log(idSave);

        switch (idSave) {
            case "grey":
                body.style.backgroundColor = e.target.id;
                break;

            case "white":
                body.style.backgroundColor = e.target.id;
                break;

            case "blue":
                body.style.backgroundColor = e.target.id;
                break;

            case "yellow":
                body.style.backgroundColor = e.target.id;
                break;


            default:
                console.log("please click any block to see magic");

                break;
        }


    })


})







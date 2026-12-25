        // Class way
        // let main_text_h1 = document.getElementsByClassName("h1_text")[0]
        // console.log(main_text_h1)
        // main_text_h1.innerText = "Hello"


        // let main_text_h1 = document.querySelector(".main_text")
        // main_text_h1.innerText = "Hello"
        // main_text_h1.style.color = "blue"
        

        //id
        // let main_text_p1 = document.querySelector("#text")
        // main_text_p1.innerText = "Hello"
        // main_text_p1.style.color = "blue";




// // // element heading
let element = document.createElement("h1")
element.className = "title"
element.appendChild(document.createTextNode("Hello"))
document.querySelector(".main").appendChild(element)


// // //create the empty div container classes

let elementContainerDiv =  document.createElement("div")
elementContainerDiv.className = "container"
document.querySelector(".main").appendChild(elementContainerDiv)



// // //create the heading h2 in container classes 

let elementHeadingH2 =  document.createElement("h2")
elementHeadingH2.className = "h2_heading"
elementHeadingH2.appendChild(document.createTextNode("login Page"))
document.querySelector(".container").appendChild(elementHeadingH2)

// // // create input text and label for the username

let label_user = document.createElement("label")
label_user.appendChild(document.createTextNode("UserName"))
document.querySelector(".container").appendChild(label_user)

// // // break
document.querySelector(".container").appendChild(document.createElement("br"))


// // // input

let input_user = document.createElement("input")
input_user.type = "text"
document.querySelector(".container").appendChild(input_user)


document.querySelector(".container").appendChild(document.createElement("br"))



// // create input text and label for the username

let label_pass = document.createElement("label")
label_pass.appendChild(document.createTextNode("Password"))
document.querySelector(".container").appendChild(label_pass)

// // break
document.querySelector(".container").appendChild(document.createElement("br"))
// // input

let input_pass = document.createElement("input")
input_pass.type = "password"
document.querySelector(".container").appendChild(input_pass)

// // break
document.querySelector(".container").appendChild(document.createElement("br"))

// // button

let element_btn = document.createElement("button")
element_btn.className = "btn_login"
element_btn.type = "submit"
element_btn.appendChild(document.createTextNode("login"))

document.querySelector(".container").appendChild(element_btn)


// change context
let test = document.querySelector(".test")
test.innerText = "hehe"

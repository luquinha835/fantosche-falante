function speak(){

let text = document.getElementById("text").value
let speechBox = document.getElementById("speech")
let puppet = document.getElementById("fantoche")

if(text==="") return

speechBox.innerText = text

let msg = new SpeechSynthesisUtterance(text)

msg.lang="pt-BR"

puppet.classList.add("talk")

msg.onend=()=>{
puppet.classList.remove("talk")
}

speechSynthesis.speak(msg)

}

function random(){

let frases=[
"Não esquece do like!",
"Se inscreve no canal!",
"Esse fantoche é famoso!",
"Hoje tem vídeo novo!",
"Fantoche gamer ativado!"
]

let frase=frases[Math.floor(Math.random()*frases.length)]

document.getElementById("text").value=frase

speak()

}

/* microfone */

function mic(){

let rec = new webkitSpeechRecognition()

rec.lang="pt-BR"

rec.onresult=function(e){

let texto=e.results[0][0].transcript

document.getElementById("text").value=texto

speak()

}

rec.start()

}

/* olhos seguem mouse */

document.addEventListener("mousemove",e=>{

let x=e.clientX/window.innerWidth
let y=e.clientY/window.innerHeight

document.getElementById("p1").style.left=10+x*10+"px"
document.getElementById("p1").style.top=10+y*10+"px"

document.getElementById("p2").style.left=10+x*10+"px"
document.getElementById("p2").style.top=10+y*10+"px"

})

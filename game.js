
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
x:280,
y:340,
width:40,
height:40,
speed:6
}

let obstacles=[]
let coins=[]

let score=0
let gameSpeed=3
let gameRunning=false

function startGame(){

obstacles=[]
coins=[]
score=0
gameSpeed=3
gameRunning=true

gameLoop()

setInterval(generateLevel,1500)

}

function generateLevel(){

if(!gameRunning) return

let lane=Math.floor(Math.random()*6)

obstacles.push({
x:lane*100+30,
y:-40,
width:40,
height:40
})

if(Math.random()>0.5){

coins.push({
x:lane*100+35,
y:-40,
radius:10
})

}

}

function update(){

obstacles.forEach(o=>{
o.y+=gameSpeed
})

coins.forEach(c=>{
c.y+=gameSpeed
})

obstacles=obstacles.filter(o=>o.y<400)
coins=coins.filter(c=>c.y<400)

checkCollision()

score++

if(score%200==0){
gameSpeed+=0.5
}

document.getElementById("score").innerText=score

}

function checkCollision(){

obstacles.forEach(o=>{
if(player.x < o.x + o.width &&
player.x + player.width > o.x &&
player.y < o.y + o.height &&
player.y + player.height > o.y){

alert("Game Over Score: "+score)
gameRunning=false
location.reload()

}
})

coins.forEach((c,i)=>{
let dx = player.x+20 - c.x
let dy = player.y+20 - c.y
let distance = Math.sqrt(dx*dx + dy*dy)

if(distance < 25){

coins.splice(i,1)
score += 50

}

})

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height)

ctx.fillStyle="cyan"
ctx.fillRect(player.x,player.y,player.width,player.height)

ctx.fillStyle="red"
obstacles.forEach(o=>{
ctx.fillRect(o.x,o.y,o.width,o.height)
})

ctx.fillStyle="yellow"
coins.forEach(c=>{
ctx.beginPath()
ctx.arc(c.x,c.y,c.radius,0,Math.PI*2)
ctx.fill()
})

}

function gameLoop(){

if(!gameRunning) return

update()
draw()

requestAnimationFrame(gameLoop)

}

document.addEventListener("keydown",(e)=>{

if(e.key=="ArrowLeft" && player.x>0){
player.x-=player.speed
}

if(e.key=="ArrowRight" && player.x<560){
player.x+=player.speed
}

})

// ===============================
// HOW MUCH DO YOU KNOW ME
// SCRIPT.JS
// PART 1
// ===============================

const content = document.getElementById("content");
const progress = document.getElementById("bar");

let question = 1;

function playSound(id){
    let sound=document.getElementById(id);
    if(sound){
        sound.currentTime=0;
        sound.play();
    }
}

function updateProgress(){
    progress.style.width=(question/5)*100+"%";
}

function startQuiz(){

    playSound("clickSound");

    question=1;

    updateProgress();

    content.innerHTML=`

<h2>Question 1 of 5</h2>

<h3>What am I likely to eat?</h3>

<div class="options">

<div class="option" onclick="foodChoice('ugali')">

<img src="images/ugali.jpg">

<h3>Ugali</h3>

</div>

<div class="option" onclick="foodChoice('watermelon')">

<img src="images/watermelon.jpg">

<h3>Watermelon</h3>

</div>

<div class="option" onclick="foodChoice('chicken')">

<img src="images/chicken.jpg">

<h3>Chicken & Rice</h3>

</div>

</div>

`;

}

function foodChoice(choice){

playSound("clickSound");

if(choice==="watermelon"){

alert("😂 Racist mf");

}

question=2;

updateProgress();

showFitness();

}

function showFitness(){

content.innerHTML=`

<h2>Question 2 of 5</h2>

<h3>Rate how fit I am 😂</h3>

<div class="options">

<div class="option" onclick="fitness('slim')">

<img src="images/slim.jpg">

<h3>Slim</h3>

</div>

<div class="option" onclick="fitness('fat')">

<img src="images/fat.jpg">

<h3>Fat</h3>

</div>

<div class="option" onclick="fitness('muscular')">

<img src="images/muscular.jpg">

<h3>Muscular</h3>

</div>

</div>

`;

}

function fitness(type){

if(type==="fat"){

playSound("wrongSound");

alert("😤 WHAT?! You think I'm fat? Friendship is over!");

}

if(type==="muscular"){

playSound("airhornSound");

alert("💪 YES DADDY!");

}

if(type==="slim"){

playSound("laughSound");

alert("😂 Bro... rude.");

}

question=3;

updateProgress();

showFood();

}
// ===============================
// PART 2
// ===============================

function showFood(){

content.innerHTML=`

<h2>Question 3 of 5</h2>

<h3>What's my favorite food? 🍦</h3>

<div class="options">

<div class="option" onclick="favoriteFood('chocolate')">

<img src="images/chocolate.jpg">

<h3>Chocolate 🍫</h3>

</div>

<div class="option" onclick="favoriteFood('icecream')">

<img src="images/icecream.jpg">

<h3>Ice Cream 🍦</h3>

</div>

</div>

`;

}

function favoriteFood(choice){

playSound("clickSound");

if(choice==="icecream"){

playSound("loveSound");

alert("❤️ I LOVE YOU ❤️");

}else{

playSound("wrongSound");

alert("😭😭😭");

}

question=4;

updateProgress();

buyIceCream();

}

function buyIceCream(){

content.innerHTML=`

<h2>Question 4 of 5</h2>

<h3>Will you buy me ice cream? 🍦</h3>

<br>

<button onclick="yesAnswer()">YES ❤️</button>

<button id="noBtn">NO 😒</button>

`;

let no=document.getElementById("noBtn");

no.addEventListener("mouseover",moveNoButton);

no.addEventListener("click",moveNoButton);

}

function moveNoButton(){

playSound("boingSound");

let btn=document.getElementById("noBtn");

btn.style.position="absolute";

btn.style.left=Math.random()*70+"%";

btn.style.top=Math.random()*70+"%";

}

function yesAnswer(){

playSound("correctSound");

question=5;

updateProgress();

if(typeof confetti==="function"){

confetti({

particleCount:250,

spread:120,

origin:{y:0.6}

});

}

content.innerHTML=`

<h1>🎉😂🎉</h1>

<h2>Okay!! Send me money for ice cream 🍦</h2>

<p>You're officially my best friend ❤️</p>

<br>

<button onclick="finalPage()">

Continue ➜

</button>

`;

}
// ===============================
// PART 3 (FINAL)
// ===============================

function finalPage(){

playSound("byeSound");

for(let i=0;i<30;i++){

setTimeout(createEmoji,i*150);

}

content.innerHTML=`

<h1>🍦😂❤️</h1>

<img src="images/bye.jpg" class="bigImage">

<h2>Byeeee!! 👋</h2>

<p>

You survived the quiz 😂

</p>

<h2>

Now keep your promise 😎

</h2>

<p>

Buy me some Ice Cream 🍦

</p>

<button onclick="buyIceCreamNow()">

🍦 Buy Me Ice Cream

</button>

<br><br>

<button onclick="restartQuiz()">

🔄 Play Again

</button>

`;

}

function buyIceCreamNow(){

playSound("loveSound");

alert("😂 Nice! Send me money for ice cream.");

window.open("https://wa.me/254114924922","_blank");

/*

Replace

254XXXXXXXXX

with your WhatsApp number.

Example

254114924922

Do NOT include +

*/

}

function restartQuiz(){

question=1;

updateProgress();

content.innerHTML=`

<h2>

Ready Again?

</h2>

<p>

Let's see if you've learned anything 😂

</p>

<button onclick="startQuiz()">

START AGAIN

</button>

`;

}

function createEmoji(){

const emojis=["😂","❤️","🍦","💸","🎉","🤣"];

const emoji=document.createElement("div");

emoji.className="emojiRain";

emoji.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

emoji.style.left=Math.random()*100+"vw";

emoji.style.fontSize=(20+Math.random()*25)+"px";

document.body.appendChild(emoji);

setTimeout(()=>{

emoji.remove();

},4000);

}

updateProgress();
let c1 = 20;
let c2 = 5;
let c=[];
let s = 0;
let s1 = document.getElementById("sum");
let card1 = document.getElementById("card1");
let card2 = document.getElementById("card2");
let card3 = document.getElementById("card3");
let q = document.getElementById("q");
let star=document.getElementById("start");
let alive=true;

function getrandomnumb()
{
    let x=Math.floor(Math.random() * 13) + 1;
    if(x==1)
    {
        return 11
    }
    else if (x>10  )
    {
        return 10
    }
    else return x
}

function start(){
    document.getElementById("next").style.visibility="visible"
    c[0]=getrandomnumb()
    c[1]=getrandomnumb()
    calculate();
    star.style.visibility="hidden"
    
}

function calculate() {
    card1.textContent = "card1: " + c[0];
    card2.textContent = " card2: " + c[1];

    s = c[0] + c[1];
    s1.textContent = " sum: " + s;
    check();
    
}

function check()
{
    if (s < 21) {
        q.textContent = "Do you want to draw a new card? 🃏";
    } else if (s === 21) {
        q.textContent = "Wohooo, you won! You've got blackjack! 🎉🃏✨";
        end();
    } else {
        q.textContent = "You've lost. 😔🃏";
        alive=false;
        document.getElementById("next").style.visibility="hidden"
    }
}
function draw()
{
    if(alive)
    {
        let x=getrandomnumb()
        c.push(x)
        s+=x;
        card3.textContent += " " + x;
        s1.textContent = " sum: " + s;

        check();

    }


    

}

function end()
{

    card1.textContent = " ";
    card2.textContent = " ";
    s1.textContent = " ";
    card3.textContent ="start new game?";
    if(alive)
    {
        q.textContent=" cashed out"
        star.style.visibility="visible"
        alive=true
        c.length=0

    }
    else{
        q.textContent=" uve lost the game"
        star.style.visibility="visible"
        alive=true
        c.length=0
    }

}

const accessBtn = document.getElementById("accessBtn");
const leaderboardDiv = document.getElementById("leaderboard");

accessBtn.addEventListener("click", () => {

    const data = [
        { name: "PrimeG", points: 340 },
        { name: "DistortedDragon1o4 | Mentor", points: 280 },
        { name: "∰", points: 410 },
        { name: "Xreej4n", points: 375 },
        { name: "Parthiv Pal | Mentor", points: 299 }
    ];

  
    data.sort((a, b) => b.points - a.points);

    leaderboardDiv.innerHTML = '<span style="font-size:30px","text-align:center">LEADRERBOARDS:</span>';

    data.forEach((player, index) => {
        const item = document.createElement("div");
        item.classList.add("leaderboard-item");
        item.innerHTML = `<span>#${index + 1} ${player.name}</span><span>${player.points} pts</span>`;
        leaderboardDiv.appendChild(item);
    });

    leaderboardDiv.classList.remove("hidden");

   
    accessBtn.style.display = "none";
});

const lightmode = document.getElementById("lightmode");

function headchange() {
    const head = document.getElementById("head")
    const container = document.getElementById("container")
    const but =document.getElementById("accessBtn")
    const ld=document.getElementById("leaderboard");
   
  head.style.color='black';
  head.style.background='rgba(222, 200, 0, 1)';
  head.style.border='2px solid black';
  container.style.background='rgba(222, 200, 0, 1)';
  but.style.background='black';
  but.style.border='2px solid rgba(255, 215, 0, 0.1)'
  ld.style.color='black'
   //const el=document.getElementsByClassName("leaderboard-item")
  //for (let i = 0; i < el.length; i++) {
  //el[i].style.color = "black"; (testing)
}
  
  

var Button=document.getElementById('accessBtn');

Button.classList.remove('HoverClass1','HoverClass2');

Button.classList.add('HoverClass1');
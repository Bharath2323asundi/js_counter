var countdownelement = document.getElementById('countdown');
var bgimgelement = document.getElementById('bg-image');

 console.log(bgimgelement.src);

var initialcountdown = countdownelement.innerHTML;

var interval = setInterval(function() {
    initialcountdown = initialcountdown -1;

    countdownelement.innerHTML = initialcountdown;

    countdownelement.style.fontSize = initialcountdown * 100 + "px";

    var widthPercent = initialcountdown * 10;

    //INITIAL COUNT DOWN 10 THEN THE IMAGE SIZE IS 100%
    //it will display the img upto 1 (25TH LINE)
    // after 1 the screen will be empty(30TH LINE)

    if(initialcountdown > 0)
        {
    bgimgelement.style.width = widthPercent + "%";  
    bgimgelement.style.marginLeft = ((100 - widthPercent) / 2) + "%";
    bgimgelement.style.display = "block";   
       } 
   else
     {
    bgimgelement.style.width = "0%";
    bgimgelement.style.display = "none"; 
     }

    var backimgpath = initialcountdown % 2 === 0 ? './images/bg1.jpg' : './images/bg2.jpg';

    bgimgelement.src = backimgpath;

     console.log('Interval is Runinng');

    if(initialcountdown <= 0){
        clearInterval(interval);
    }
}, 1000);
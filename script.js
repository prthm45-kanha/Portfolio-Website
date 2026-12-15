function valueSetters(){
    gsap.set("#nav a", { y:"-100%", opacity: 0});
    gsap.set("#home .parent .child", { y:"100%"})
    gsap.set("#home .row img", { opacity: 0})

    document.querySelectorAll("#Software>g>g>path").forEach(function(character){
        var length = character.getTotalLength();

        gsap.set(character, {
            strokeDasharray: length,
            strokeDashoffset: length
        });
    });
}
function revealToSpan(){

document.querySelectorAll(".reveal")
.forEach(function(elem){
    // create two spans
    var parent=document.createElement("span");
    var child=document.createElement("span");
    
    // parent and child both sets their respective classes
    parent.classList.add("parent");
    child.classList.add("child");
    
    child.innerHTML=elem.innerHTML;
    parent.appendChild(child);

    elem.innerHTML="";
    elem.appendChild(parent);

});
}

function loaderAnimation(){
var tl=gsap.timeline();
tl
    .from("#loader .child span",{
        x:100,
        stagger:.2,
        duration:1.4,
        ease:Power3.easeInOut
    })
    .to("#loader .parent .child",{
        y:"-100%",
        duration:1,
        ease:Circ.easeInOut
    })
    .to("#loader",{
        height:0,
        duration:1,
        ease:Circ.easeInOut
    })
    .to("#green",{
        height:"100%",
        top:0,
        duration:1,
        delay:-.8,
        ease:Circ.easeInOut
    })
     .to("#green",{
        height:0,
        duration:1,
        delay:-.5,
        ease:Circ.easeInOut,
        onComplete:function(){
            animateHomePage(); 
        }
    })

    
}
function animateSvg(){
    

    gsap.to("#Software>g>g>path, #Software>g>g>polyline", {
        strokeDashoffset: 0,
        duration: 2,
        ease: Expo.easeInOut,
    
       
    });
}

function animateHomePage(){
   

    var t1=gsap.timeline();
    t1
    .to("#nav a",{
        y:0,
        opacity:1,
        stagger:.05,
        ease:Expo.easeInOut
    })
     .to("#home .parent .child",{
        y:0,
        stagger:.1,
        duration:2, 
        ease:Expo.easeInOut
    })
    .to("#home .row img",{
        opacity:1, 
        ease:Expo.easeInOut,
        onComplete:function(){
            animateSvg();
        }
    })
}

revealToSpan();
valueSetters();
loaderAnimation();

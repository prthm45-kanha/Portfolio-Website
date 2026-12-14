// var t1=gsap.timeline();

// t1
//   .to("#fs",{
//     height:0,
//     duration:1,
//     ease:Expo.easeInOut
//   })  
//   .to("#elem",{
//    height: "100%",
//     duration:2,
//     delay:-2,
//     ease:Expo.easeInOut
//   }) 
//    .to("#white",{
//    height: "100%",
//     duration:2,
//     delay:-1.8,
//     ease:Expo.easeInOut
//   }) 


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
revealToSpan();

var tl=gsap.timeline();
tl
    .from(".child span",{
        x:100,
        stagger:.2,
        duration:1.4,
        ease:Power3.easeInOut
    })
    .to(".parent .child",{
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
        ease:Circ.easeInOut
    })

    
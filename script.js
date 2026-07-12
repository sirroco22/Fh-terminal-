alert("welcome to the vk.30@587 terminal ")
let container11 = document.querySelector(".container")
let button = document.querySelector(".button")
let para = document.querySelector(".para")


function returnlines(time){
    if( time > 1 && time < 2 ){
        return "initi//.@#$qrwealizing hack@@@34ing "
    }
    else if( time > 2 && time < 3 ){
        return "rea##ding your fi///???~~les"
    }
    else if( time > 3 && time < 4 ){
        return "pas@@!!sword de$%^tected @#@$r "
    }
    else if( time > 4 && time < 6 ){
        return "cleaning up dtx.vjsfile.input__ "
    }
    else{
        return "loading @#$45.uefnk.link.href.incya///code33 "
    }
}
function adddots(count){
    if(count == 10){ return "......."}
    if(count == 9){ return "...."}
    if(count == 8){ return "....."}
    if(count == 7){ return ".........."}
    if(count == 6){ return "...."}
    if(count == 5){ return "...."}
    if(count == 4){ return "..."}
    if(count == 3){ return "......"}
    if(count == 2){ return "........"}
    if(count == 1){ return "....."}
    if(count == 0 ){return "...."}
}
function color(){
    let r = Math.random()*255 ; 
    let g = Math.random()*255 ; 
    let b = Math.random()*255 ; 
    return `rgb(${r} , ${g} , ${b})`
}



button.addEventListener( "click" , async() =>{
    container11.innerHTML = ""
    await new Promise((resolve, reject) => {
        setInterval(async() =>{
           let z =  para.innerHTML = returnlines(1+Math.random()*6)
            let count = 10 
           await new Promise((resolve, reject) => {
               setInterval(() =>{
                if( count >= 0 ){
                para.innerHTML = z + adddots(count) ; 
                count -- ; 
               }
               if(count < 0 ){
                resolve() ; 
                }
               },100+ Math.random()*200)
              
           })
           document.body.style.backgroundColor = color() ; 

        },300 + Math.random()*600)
        
    })
    
})































// let para = document.querySelector(".para")
//  new Promise((resolve, reject) => {
//     setInterval(() =>{
//         para.innerHTML = returnlines(1+Math.random()*6) ; 
//         // if(para.innerHTML = "we are done "){
//         //     resolve() ; 
//         // }
//     },1000+Math.random()*6000)  
// })



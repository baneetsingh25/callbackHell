const order = document.getElementById("order");
let box2 = document.querySelector(".box2");

order.addEventListener("click",(e)=>{
    e.preventDefault();
    placeOrder(()=>{
         preparedOrder(()=>{
            orderDelivered();
         })
    })
    order.reset();
})




function placeOrder(callback) {
   box2.textContent += "Order Placed...\n";

    setTimeout(()=>{
        callback();
    },3000)
}

function preparedOrder(callback){
    box2.textContent += "order start preparing by restaurant\n";
    box2.textContent += "order prepared\n";
    setTimeout(()=>{
        callback();
    },3000)
    
}

function orderDelivered(){
    box2.textContent += "order on it's way\n";
    setTimeout(()=>{
       box2.textContent += "order Delivered, Happy Ordering :)";
        
    },5000)
    
}
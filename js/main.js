const productContainer=document.getElementById("productContainer");
products.forEach(product=>{
    console.log(`${product.name} ${product.price}`);
    const productCard=document.createElement("div");
    productCard.className="product";
    const productImage=document.createElement("img");
    productImage.src=product.image;
    productImage.alt=product.name;
    productImage.className="product-image";
    productCard.appendChild(productImage);
    const productName=document.createElement("p");
    productName.className="productName";
    productName.textContent=product.name;
    productCard.appendChild(productName);
    const productPrice=document.createElement("p");
    productPrice.className="productPrice";
    productPrice.textContent=`₹${product.price}`;
    productCard.appendChild(productPrice);
    const cartBtn=document.createElement("button");
    cartBtn.className="cartBtn";
    cartBtn.textContent="Add to Cart";
    productCard.appendChild(cartBtn);
    productContainer.appendChild(productCard);

    cartBtn.addEventListener("click", function(){
        const existingProduct=cart.find(pro=>pro.id===product.id);
        if(existingProduct){
            existingProduct.quantity+=1;
            console.log("Already existed");
            console.log(existingProduct.quantity);
        }
        else{
            product.quantity=1;
            cart.push(product);
            console.log("Added");
        }
        displayCart();
    });
});
const checkoutSection=document.getElementById("checkoutSection");
const checkoutBtn=document.querySelector(".checkoutBtn");
checkoutBtn.addEventListener("click", function(){
    if(cart.length===0){
        alert("Your cart is empty. Please add products.");
    }
    else{
        checkoutBtn.textContent="Proceeding to checkout...";
        checkoutSection.style.display="flex";
        displayOrderSummary();
    }
});

const customerInformation=document.getElementById("customerInformation");
function validateCheckoutForm(){
    const checkoutMsg=document.getElementById("checkoutMsg");
    const name=document.getElementById("name").value.trim();
    const email=document.getElementById("email").value.trim();
    const phoneNumber=document.getElementById("phoneNumber").value.trim();
    const address=document.getElementById("address").value.trim();
    const nameDisplay=document.getElementById("nameDisplay");
    const orderTotal=document.getElementById("orderTotal");
    if(name===""){
        checkoutMsg.textContent="Enter your name";
    }
    else if(email==="" || !email.includes("@")){
        checkoutMsg.textContent=`Your email must contain "@"`;
    }
    else if(phoneNumber==="" || phoneNumber.length<10){
        checkoutMsg.textContent="Check your phone number field";
    }
    else if(address===""){
        checkoutMsg.textContent="Enter your address";
    }
    else{
        const orderConfirmSection=document.getElementById("orderConfirmSection");
        orderConfirmSection.style.display="block";
        const checkoutSection=document.getElementById("checkoutSection");
        checkoutSection.style.display="none";
        nameDisplay.textContent=name;
        orderTotal.textContent=`₹${calculateFinalTotal()}`;
    }
}
customerInformation.addEventListener("submit", function(event){
    event.preventDefault();
    validateCheckoutForm();
});

const cart=[];
function displayCart(){
    const cartContainer=document.getElementById("cartContainer");
    cartContainer.innerHTML="";
    const msg=document.querySelector(".msg");
    if(cart.length===0){
        msg.textContent="Your Cart Empty Now! Start shopping";
    }
    else{
        msg.textContent="";
        cart.forEach(item=>{
            const cartProduct=document.createElement("div");
            cartProduct.className="cart-product";
            const cartProductSide = document.createElement("div");
            cartProductSide.className = "cart-product-side";
            const cartProductImage=document.createElement("img");
            cartProductImage.src=item.image;
            cartProductImage.alt=item.name;
            cartProductImage.className="cart-image";
            cartProduct.appendChild(cartProductImage);

            const cartProductName=document.createElement("p");
            cartProductName.className="cart-product-name";
            cartProductName.textContent=item.name;
            cartProductSide.appendChild(cartProductName);

            const cartProductPrice=document.createElement("p");
            cartProductPrice.className="cart-product-price";
            cartProductPrice.textContent=`₹${item.price}`;
            cartProductSide.appendChild(cartProductPrice);

            const cartProductQuantity=document.createElement("p");
            cartProductQuantity.className="product-quantity";
            cartProductQuantity.textContent=`Quantity: ${item.quantity}`;
            cartProductSide.appendChild(cartProductQuantity);

            const inDecBtn = document.createElement("div");
            inDecBtn.className = "inDecBtn";

            const cartProductIncreaseButton=document.createElement("button");
            cartProductIncreaseButton.className="increaseBtn";
            cartProductIncreaseButton.textContent="➕";
            inDecBtn.appendChild(cartProductIncreaseButton);
            cartProductIncreaseButton.addEventListener("click", function(){
                item.quantity+=1;
                displayCart();
            });

            const cartProductDecreaseButton=document.createElement("button");
            cartProductDecreaseButton.className="decreaseBtn";
            cartProductDecreaseButton.textContent="➖";
            inDecBtn.appendChild(cartProductDecreaseButton);
            cartProductDecreaseButton.addEventListener("click", function(){
                if(item.quantity>0){
                    item.quantity-=1;
                }
                if(item.quantity===0){
                    const removeProduct=cart.findIndex(pro=>pro.id===item.id);
                    if(removeProduct!==-1){
                        cart.splice(removeProduct,1);
                    }
                }
                displayCart();
            });

            const cartProductRemoveButton=document.createElement("button");
            cartProductRemoveButton.className="removeBtn";
            cartProductRemoveButton.textContent="❌";
            inDecBtn.appendChild(cartProductRemoveButton);
            cartProductRemoveButton.addEventListener("click", function(){
                const removeProduct=cart.findIndex(pro=>pro.id===item.id);
                if(removeProduct!==-1){
                    cart.splice(removeProduct,1);
                }
                displayCart();
            });
            cartProductSide.appendChild(inDecBtn);
            cartProduct.appendChild(cartProductSide);
            
            cartContainer.appendChild(cartProduct);
        });
    }
    displaySubtotal();
    displayDiscount();
    displayTotal();
}

function calculateSubtotal(){
    const subtotal=cart.reduce((acc, item)=>{
        return acc+(item.quantity*item.price);
    },0);
    return subtotal;
}
function displaySubtotal(){
    const subTotal=document.querySelector(".subtotal");
    const total=calculateSubtotal();
    subTotal.textContent=`₹${total}`;
}

function calculateDiscount(){
    const subtotal=calculateSubtotal();
    if(subtotal>=1000){
        return Number((subtotal*0.10).toFixed(2));
    }
    else{
        return 0;
    }
}
function displayDiscount(){
    const discount=document.querySelector(".discount");
    discount.textContent=`₹${calculateDiscount()}`;
}

function calculateFinalTotal(){
    const subtotal=calculateSubtotal();
    const discount=calculateDiscount();
    const total=subtotal-discount;
    return Number(total.toFixed(2));
}
function displayTotal(){
    const total=document.querySelector(".total");
    total.textContent=`₹${calculateFinalTotal()}`;
}
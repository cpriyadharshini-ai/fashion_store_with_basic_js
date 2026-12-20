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
const checkoutBtn=document.querySelector(".checkoutBtn");
checkoutBtn.addEventListener("click", function(){
    if(cart.length===0){
        alert("Your cart is empty. Please add products.");
    }
    else{
        checkoutBtn.textContent="Proceeding to checkout...";
    }
});
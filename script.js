// this waits for the DOM content to laod before allowing script to run
document.addEventListener("DOMContentLoaded", () => {
    
    const updateCartTotal = () => {
        let total = 0;
        // this is to initialise
        const itemElements = document.querySelectorAll(".list-products > .card-body");
        
        itemElements.forEach((item) => {
            // finding elements needed for calculation
            const priceElement = item.querySelector(".unit-price");
            const quantitySpan = item.querySelector(".quantity");
            
            if (priceElement && quantitySpan) {
                const priceText = priceElement.textContent.replace("$", "").trim();
                const price = parseFloat(priceText);
                
                // now we extract quantity a customer wills to purchase
                const quantity = parseInt(quantitySpan.textContent, 10);
                
                // adding totals ensuring quantity is >=1
                if (!isNaN(price) && !isNaN(quantity) && quantity >= 1) {
                    total += price * quantity;
                }
            }
        });

        // updating the total section by using its class selector
        const totalPriceElement = document.querySelector(".total");
        if (totalPriceElement) {
            // making the total rounded to 2 decimal points and $ prceeding the value
            totalPriceElement.textContent = "$" + total.toFixed(2);
        }
    };
    
    updateCartTotal();
    
    // to calculate the correct initial total
    const cartContainer = document.querySelector(".shopping-card-container");
    
    if (cartContainer) {
        cartContainer.addEventListener("click", (event) => {
            const target = event.target;
            
            // adjusting quantity based off of what button a user clicked
            if (target.classList.contains("fa-plus-circle") || target.classList.contains("fa-minus-circle")) {
                const isIncrement = target.classList.contains("fa-plus-circle");
                
                // this is on order to find the closest parent item container
                const itemContainer = target.closest(".card-body");
                
                const quantityInput = itemContainer
                    ? itemContainer.querySelector(".quantity")
                    : null;
                    
                if (quantityInput) {
                    // Reading current quantity from quantityInput
                    let currentQuantity = parseInt(quantityInput.textContent, 10);
                    
                    if (isIncrement) {
                        currentQuantity += 1; // increment
                    } else if (currentQuantity > 1) {
                        currentQuantity -= 1; // decrement
                    }
                    
                    // Writing updated quantity back to quantityInput
                    quantityInput.textContent = currentQuantity;
                    updateCartTotal();
                    // recalculate the cart total
                }
            }

            // the like item
            else if (target.classList.contains("fa-heart")) {
                target.classList.toggle("liked");
                // responsible for the color change
            }
            
            // the delete button
            else if (target.classList.contains('fa-trash-alt')) {
                const itemToDelete = target.closest('.card-body');
                if (itemToDelete) {
                    itemToDelete.remove();
                    // remove the item immediately
                    updateCartTotal();
                    // new total is counted and displayed
                }
            }
        });

    } else {
        console.error("The shopping cart container (class '.shopping-cart') was not found. Check your HTML.");
    }
});
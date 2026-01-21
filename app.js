var productNameInput=document.getElementById('pname');
var productPriceInput=document.getElementById('pprice');
var productCategoryInput=document.getElementById('pcategory');
var producDescriptionInput=document.getElementById('pdesc');
var productContainer=[];
var updateIndex = null;

if(localStorage.getItem("products") != null)
{
   productContainer= JSON.parse(localStorage.getItem("products"));
displayProducts();
}
function addProduct(){
    var product = {
        name: productNameInput.value,
        price: productPriceInput.value,
        category: productCategoryInput.value,
        desc: producDescriptionInput.value
    };
       if (
        productNameInput.value=== "" ||
        productPriceInput.value=== "" ||
        productCategoryInput.value === "" 
        ){
        alert("please enter all data");
        return;
    }
    if(validatePrice()==false)
    {
                alert("please enter correct price");
return;
    }

    if (updateIndex === null) {
        productContainer.push(product);
    } else {
        productContainer[updateIndex] = product;
        updateIndex = null;
    }

    localStorage.setItem("products", JSON.stringify(productContainer));
    clearform();
    displayProducts();
}

function clearform(){
productNameInput.value="";
productPriceInput.value="";
productCategoryInput.value="";
producDescriptionInput.value="";
}

function displayProducts(){
    var x="";
    for(var i=0;i<productContainer.length;i++){
x+=  `<tr> 

  <td>${i+1}</td>
  <td>${productContainer[i].name}</td>
   <td>${productContainer[i].price}</td> 
   <td>${productContainer[i].category}</td>
    <td>${productContainer[i].desc}</td>
    <td><button onclick="deleteProduct(${i})" class="D"> delete</button></td>
    <td><button onclick="UpdateProduct(${i})" class="U" > Update</button></td>
     </tr> `;
    }
    document.getElementById("tableBody").innerHTML=x;
}
function deleteProduct(deleteIndex){
    productContainer.splice(deleteIndex,1);
    localStorage.setItem("products",JSON.stringify(productContainer))
    displayProducts();
}
function searchProduct(term){
    var x=``;
  
    for(var i=0;i<productContainer.length;i++)
    {
        if(productContainer[i].name.toLowerCase().includes(term.toLowerCase())==true)
        {
x+=  `<tr> 

  <td>${i+1}</td>
  <td>${productContainer[i].name}</td>
   <td>${productContainer[i].price}</td> 
   <td>${productContainer[i].category}</td>
    <td>${productContainer[i].desc}</td>
    <td><button onclick="deleteProduct(${i})" class="D"> delete</button></td>
<td><button onclick="UpdateProduct(${i})" class="U">Update</button></td>
     </tr> `;        }
             document.getElementById("tableBody").innerHTML=x;

    }

}
function UpdateProduct(index){
    updateIndex = index;

    productNameInput.value = productContainer[index].name;
    productPriceInput.value = productContainer[index].price;
    productCategoryInput.value = productContainer[index].category;
    producDescriptionInput.value = productContainer[index].desc;
   
}
function validatePrice(){
    var regex=/^[1-9][0-9]{0,4}$/
    if(regex.test(productPriceInput.value)==true)
    {
        return true;
    }else{
        return false;
    }
}

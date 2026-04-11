let items = JSON.parse(localStorage.getItem("items")) || [];

function addItem(){

const name = document.getElementById("itemName").value;
const category = document.getElementById("category").value;
const price = document.getElementById("price").value;
const location = document.getElementById("location").value;

const item = {
id: Date.now(),
name,
category,
price,
location,
rating: 4.5,
trust: 92
};

items.push(item);

localStorage.setItem("items", JSON.stringify(items));

renderItems();

}

function renderItems(){

const list = document.getElementById("itemsList");

list.innerHTML = "";

items.forEach(item => {

list.innerHTML += `
<div class="border p-3 rounded mb-3">
<h3 class="font-semibold">${item.name}</h3>
<p>Category: ${item.category}</p>
<p>Price: ₹${item.price}</p>
<p>Location: ${item.location}</p>
<p>Trust Score: ${item.trust}%</p>
</div>
`;

});

}

renderItems();
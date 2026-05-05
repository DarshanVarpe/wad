const products = [
    {img:"https://via.placeholder.com/60", name:"Headphones", price:7999, desc:"Noise cancelling"},
    {img:"https://via.placeholder.com/60", name:"Smartwatch", price:12999, desc:"Fitness watch"},
    {img:"https://via.placeholder.com/60", name:"Mouse", price:2499, desc:"Gaming mouse"},
    {img:"https://via.placeholder.com/60", name:"Laptop Stand", price:1999, desc:"Adjustable stand"},
    {img:"https://via.placeholder.com/60", name:"Keyboard", price:2999, desc:"Mechanical keyboard"},
    {img:"https://via.placeholder.com/60", name:"Speaker", price:4999, desc:"Bluetooth speaker"},
    {img:"https://via.placeholder.com/60", name:"Tablet", price:15999, desc:"Android tablet"},
    {img:"https://via.placeholder.com/60", name:"Camera", price:25999, desc:"DSLR camera"},
    {img:"https://via.placeholder.com/60", name:"Charger", price:999, desc:"Fast charger"},
    {img:"https://via.placeholder.com/60", name:"Power Bank", price:1499, desc:"10000mAh"},
    {img:"https://via.placeholder.com/60", name:"Monitor", price:8999, desc:"HD monitor"}
];

let currentPage = 1;
const itemsPerPage = 10;

function displayData() {
    let start = (currentPage - 1) * itemsPerPage;
    let end = start + itemsPerPage;
    let pageData = products.slice(start, end);

    let table = "";
    pageData.forEach(p => {
        table += `
        <tr>
            <td><img src="${p.img}"></td>
            <td>${p.name}</td>
            <td>₹${p.price}</td>
            <td>${p.desc}</td>
        </tr>`;
    });

    document.getElementById("tableBody").innerHTML = table;
    document.getElementById("pageInfo").innerText =
        `Page ${currentPage} of ${Math.ceil(products.length / itemsPerPage)}`;
}

function nextPage() {
    if (currentPage < Math.ceil(products.length / itemsPerPage)) {
        currentPage++;
        displayData();
    }
}

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        displayData();
    }
}

displayData();
let tableName="";
let columns=[];
let pk="";
let data=[];
let deletedRow=null;

function addColumn(){

let col=document.getElementById("columnInput").value.trim();

if(!col) return;

columns.push(col);

document.getElementById("columns").innerHTML+=`<span>${col}</span>`;

let option=document.createElement("option");
option.value=col;
option.text=col;

document.getElementById("pkSelect").appendChild(option);

document.getElementById("columnInput").value="";
}

function createTable(){

tableName=document.getElementById("tableName").value;
pk=document.getElementById("pkSelect").value;

if(!tableName || columns.length===0){
alert("Define schema first");
return;
}

let sql="CREATE TABLE "+tableName+"(";

columns.forEach(c=>{
if(c===pk) sql+=c+" INT PRIMARY KEY, ";
else sql+=c+" VARCHAR(50), ";
});

sql=sql.slice(0,-2)+");";

document.getElementById("sqlConsole").textContent=sql;

generateInputs();
generateTable();

document.getElementById("crudSection").style.display="block";
}

function generateInputs(){

let div=document.getElementById("recordInputs");
div.innerHTML="";

columns.forEach(c=>{
div.innerHTML+=`<input id="${c}" placeholder="${c}">`;
});
}

function generateTable(){

let header="<tr>";

columns.forEach(c=>{
header+=`<th>${c}</th>`;
});

header+="<th>Actions</th></tr>";

document.querySelector("#dataTable thead").innerHTML=header;
}

function insertRecord(){

let row={};

for(let c of columns){

let val=document.getElementById(c).value;

if(c===pk && isNaN(val)){
alert("Primary key must be integer");
return;
}

row[c]=val;
}

for(let r of data){
if(r[pk]===row[pk]){
alert("Primary key must be unique");
return;
}
}

data.push(row);

renderTable();

let values=columns.map(c=>`'${row[c]}'`).join(",");

document.getElementById("sqlConsole").textContent=
`INSERT INTO ${tableName} VALUES(${values});`;
}

function renderTable(){

let tbody=document.querySelector("#dataTable tbody");
tbody.innerHTML="";

data.forEach(r=>{

let row="<tr>";

columns.forEach(c=>{
row+=`<td>${r[c]}</td>`;
});

row+=`<td>
<button onclick="editRecord('${r[pk]}')">Edit</button>
<button onclick="deleteRecord('${r[pk]}')">Delete</button>
</td>`;

row+="</tr>";

tbody.innerHTML+=row;

});
}

function deleteRecord(id){

deletedRow=data.find(r=>r[pk]==id);

data=data.filter(r=>r[pk]!=id);

renderTable();

document.getElementById("sqlConsole").textContent=
`DELETE FROM ${tableName} WHERE ${pk}=${id};`;

showToast();
}

function showToast(){

let toast=document.getElementById("toast");
toast.style.display="block";

setTimeout(()=>toast.style.display="none",3000);
}

function editRecord(id){

let row=data.find(r=>r[pk]==id);

let newValue=prompt("Enter new value for update:");

if(!newValue) return;

row[columns[1]]=newValue;

renderTable();

document.getElementById("sqlConsole").textContent=
`UPDATE ${tableName} SET ${columns[1]}='${newValue}' WHERE ${pk}=${id};`;
}

function searchRecord(){

let val=document.getElementById("searchBox").value;

let rows=document.querySelectorAll("#dataTable tbody tr");

rows.forEach(r=>{
if(r.innerText.includes(val)) r.style.display="";
else r.style.display="none";
});

if(val)
document.getElementById("sqlConsole").textContent=
`SELECT * FROM ${tableName} WHERE ${pk}=${val};`;
}
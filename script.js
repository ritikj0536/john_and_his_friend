/** @format */

let arr = [
  { id: 1, name: "john", age: "18", profession: "developer" },
  { id: 2, name: "jack", age: "20", profession: "developer" },
  { id: 3, name: "karen", age: "19", profession: "admin" },
];

function PrintDeveloperbyMap() {
  // Print developers using map
  arr.filter(user => user.profession === "developer")
     .map(user => console.log(`ID: ${user.id}, Name: ${user.name}, Age: ${user.age}, Profession: ${user.profession}`));
}

function PrintDeveloperbyForEach() {
  // Print developers using forEach
  arr.forEach(user => {
    if (user.profession === "developer") {
      console.log(`ID: ${user.id}, Name: ${user.name}, Age: ${user.age}, Profession: ${user.profession}`);
    }
  });
}

function addData() {
  // Add new employee
  const newEmployee = { id: 4, name: "susan", age: "28", profession: "doctor" };
  arr.push(newEmployee);

  arr.forEach(user => {
    console.log(`ID: ${user.id}, Name: ${user.name}, Age: ${user.age}, Profession: ${user.profession}`);
  });
}

function removeAdmin() {
  // Remove admins
  const filterarr = arr.filter(user => user.profession !== "admin");
  filterarr.forEach(user =>
    console.log(`ID: ${user.id}, Name: ${user.name}, Age: ${user.age}, Profession: ${user.profession}`)
  );
}

function concatenateArray() {
  // Concatenate arrays
  const newWorker = [
    { id: 5, name: "shivam", age: "29", profession: "CRM" },
    { id: 6, name: "sonu", age: "39", profession: "Police" },
    { id: 7, name: "bhumo", age: "25", profession: "Backend developer" },
  ];

  const combinedArr = arr.concat(newWorker);
  combinedArr.forEach(user =>
    console.log(`ID: ${user.id}, Name: ${user.name}, Age: ${user.age}, Profession: ${user.profession}`)
  );
}

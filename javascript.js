let contactBook = [];

function addContact(name, phone, email) {
  let newContact = {
    name: name,
    phone: phone,
    email: email
  };
  contactBook.push(newContact);
  console.log(name + " has been added to the contact book.");
}

function searchContact(name) {
  let result = contactBook.find(function(contact) {
    return contact.name === name;
  });

  if (result) {
    console.log("Contact Found:");
    console.log("Name:  " + result.name);
    console.log("Phone: " + result.phone);
    console.log("Email: " + result.email);
  } else {
    console.log("No contact found with the name: " + name);
  }
}

function listContacts() {
  let sorted = [...contactBook].sort(function(a, b) {
    if (a.name < b.name) return -1;
    if (a.name > b.name) return 1;
    return 0;
  });

  console.log("ALL CONTACTS (A - Z)");
  sorted.forEach(function(contact) {
    console.log("Name:  " + contact.name);
    console.log("Phone: " + contact.phone);
    console.log("Email: " + contact.email);
    console.log("===============================");
  });
}


addContact("Chibueze Ibodinma", "08012345678", "christianibodinma95@gmail.com");
addContact("David Peter", "08023456789", "david.peter@gmail.com");
addContact("Amaka Johnson", "08034567890", "amaka.johnson@gmail.com");
addContact("Tunde Balogun", "08045678901", "tunde.balogun@gmail.com");
addContact("Ngozi Obi", "08056789012", "ngozi.obi@gmail.com");
addContact("Emeka Chukwu", "08067890123", "emeka.chukwu@gmail.com");


console.log(" ");
console.log("LISTING ALL CONTACTS");
listContacts();

console.log(" ");
console.log("SEARCHING FOR A CONTACT");
searchContact("Ngozi Obi");

console.log(" ");
console.log("SEARCHING FOR SOMEONE NOT IN THE BOOK");
searchContact("John Doe");
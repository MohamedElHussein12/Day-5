let items = [];

function createItem(item) {
  items.push(item);
  console.log(`item is:, ${item}`);
}

function readItems() {
  console.log("item is:");
  items.forEach((item, index) => {
    console.log(`${index}: ${item}`);
  });
}

function updateItem(index, newItem) {
  if (index >= 0 && index < items.length) {
    console.log(`Udate ${items[index]} to  ${newItem}`);
    items[index] = newItem;
  } else {
    console.log("Empty array");
  }
}

function deleteItem(index) {
  if (index >= 0 && index < items.length) {
    console.log(`delete done : ${items[index]}`);
    items.splice(index, 1);
  } else {
    console.log(" Empty array ");
  }
}

createItem("ali");
createItem("mohamed");
createItem("sara");

readItems();

updateItem(1, "abdo");

deleteItem(0);

readItems();


// This function runs every time your data changes
function drawViz(data) {
  // 1. Clear the screen
  document.body.innerHTML = "";

  // 2. Get the data from your Google Sheet
  const rows = data.tables.DEFAULT;

  // 3. Create a simple list to show the data
  const list = document.createElement('ul');
  
  rows.forEach(row => {
    const item = document.createElement('li');
    item.innerText = row.main_column[0]; // Access the dimension
    list.appendChild(item);
  });

  document.body.appendChild(list);
}

// Subscribe to the data from Looker Studio
dscc.subscribeToData(drawViz, {transform: dscc.tableTransform});
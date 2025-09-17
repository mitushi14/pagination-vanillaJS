import "./style.css";

document.getElementById("app").innerHTML = `
<h1>Country Data Table</h1>
`;
const PAGE_SIZE = 10;
let currentPage = 1;
let data = [];

const destructureCurrencies = (currencies) => {
  for (const [_, { name, _symbol }] of Object.entries(currencies)) {
    return name;
  }
};

const fetchData = async () => {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,capital,currencies,region,subregion"
    );
    const jsonData = await response.json();
    console.log(jsonData);
    data = jsonData.map((country) => ({
      name: country.name.official,
      currency: destructureCurrencies(country.currencies),
      capital: country.capital[0],
      region: country.region,
      subregion: country.subregion,
    }));
    renderTable();
    changePage(1);
  } catch {
    console.error("error while fetching data");
  }
};

const renderTable = () => {
  const app = document.getElementById("app");
  const table = document.createElement("table");
  table.id = "paginated-table";
  app.appendChild(table);

  table.style.border = "1px solid black";
  const thead = document.createElement("thead");
  thead.innerHTML = `
  <tr>
    <th> Name </th>
    <th> Currency </th>
    <th> Capital </th>
    <th> Region </th>
    <th> Subregion </th>
  </tr>`;
  table.appendChild(thead);
  const tbody = document.createElement("tbody");
  tbody.id = "body-id";
  table.appendChild(tbody);
};

const renderRows = (data) => {
  console.log("render rows", data);
  const tbody = document.getElementById("body-id");
  tbody.innerHTML = "";
  data.map((country) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
    <td>${country.name}</td>
    <td>${country.currency}</td>
    <td>${country.capital}</td>
    <td>${country.region}</td>
    <td>${country.subregion}</td>`;
    tbody.appendChild(tr);
  });
};

const renderPagination = (totalRows) => {
  console.log("rows", totalRows);
  const totalPages = Math.ceil(totalRows / PAGE_SIZE);
  const app = document.getElementById("app");

  const oldPagination = document.getElementById("pagination-buttons");
  if (oldPagination) {
    oldPagination.remove();
  }

  const pagination = document.createElement("div");
  pagination.id = "pagination-buttons";
  app.appendChild(pagination);
  pagination.innerHTML = "";

  const prevBtn = document.createElement("button");
  prevBtn.innerText = "Previous";
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => changePage(currentPage - 1);
  pagination.appendChild(prevBtn);

  const nextBtn = document.createElement("button");
  nextBtn.innerText = "Next";
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => changePage(currentPage + 1);
  pagination.appendChild(nextBtn);
};

function changePage(page) {
  currentPage = page;
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  renderRows(data.slice(start, end));
  renderPagination(data.length);
}

fetchData();

let products = JSON.parse(localStorage.getItem("products"));

if (!products) {
  products = [
    { id: 1, name: "Laptop Dell XPS 13", price: 28500000, stock: 12, status: "active" },
    { id: 2, name: "Laptop Dell XPS 13 2", price: 28500000, stock: 12, status: "active" },
    { id: 3, name: "Laptop Dell XPS 13 3", price: 28500000, stock: 12, status: "active" }
  ];
  localStorage.setItem("products", JSON.stringify(products));
}
// hàm thêm mới sản phẩm
function submitForm() {
  let productName = document.getElementById("iName").value.trim();
  if (productName.length == 0) {
    document.querySelector(".errorName").style.display = "block";
    return;
  }
  document.querySelector(".errorName").style.display = "none";

  let isExit = products.find((n) => n.name == productName);
  if (isExit) {
    document.querySelector(".errorName").style.display = "block";
    document.querySelector(".errorName").innerHTML = "Tên sản phẩm đã tồn tại";
    return;
  }

  let productPrice = Number(document.getElementById("iPrice").value);
  if (productPrice <= 0) {
    document.querySelector(".errorPrice").style.display = "block";
    document.querySelector(".errorPrice").innerHTML =
      "Giá phải là số dương lớn hơn 0";
    return;
  }
  document.querySelector(".errorPrice").style.display = "none";

  let productStock = Number(document.getElementById("iStock").value);
  if (productStock < 0 || productStock == "") {
    document.querySelector(".errorStock").style.display = "block";
    document.querySelector(".errorStock").innerHTML =
      "Tồn kho phải là số nguyên lớn hơn hoặc bằng 0";
    return;
  }
  document.querySelector(".errorStock").style.display = "none";

  let product = {
    id: products.length + 1,
    name: productName,
    price: productPrice,
    stock: productStock,
    status: " active ",
  };

  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));

  renderProducts(products);
  alert("Thêm sản phẩm thành công !");
}
// hàm làm mới
function resetForm() {
  document.getElementById("iName").value = "";
  document.getElementById("iPrice").value = "";
  document.getElementById("iStock").value = "";
}

// hàm xóa
function deleteProduct(id) {
  products = products.filter((p) => p.id != id);
  localStorage.setItem("products", JSON.stringify(products));
  renderProducts(products);
}

function editProduct(id) {
  let product = products.find(p => p.id == id);

  document.getElementById("iName").value = product.name;
  document.getElementById("iPrice").value = product.price;
  document.getElementById("iStock").value = product.stock;

  document.getElementById("btnSubmit").innerText = "Cập nhật sản phẩm";
}
// hàm hiển thị
function renderProducts(p) {
  let str = "";
  for (let i = 0; i < p.length; i++) {
    str += `<tr>
                <td>${i + 1}</td>
                <td class="td-name">${p[i].name}</td>
                <td class="td-price">${p[i].price.toLocaleString()} ₫</td>
                <td class="center" style="font-weight: 700">${p[i].stock}</td>
                <td>${p[i].status}</td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="editProduct(${p[i].id})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${p[i].id})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`;
  }
  document.querySelector("#tbody").innerHTML = str;
}

renderProducts(products);

// hàm tìm kiếm
function searchProduct() {
  let keyword = document
    .getElementById("searchInput")
    .value.toLowerCase()
    .trim();

  let result;

  if (keyword === "") {
    result = products;
  } else {
    result = products.filter(function (product) {
      return product.name.toLowerCase().includes(keyword);
    });
  }
  if (result.length === 0) {
    document.querySelector("#tbody").innerHTML = `<tr>
            <td colspan="6" style="text-align:center; padding:20px;">
                Không tìm thấy sản phẩm phù hợp.
            </td>
        </tr>`;
    return;
  }

  renderProducts(result);
}
document.getElementById("searchInput").addEventListener("input", searchProduct);
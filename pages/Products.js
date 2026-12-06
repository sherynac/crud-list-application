import { Header } from "../components/Header.js";
import { ProductRow } from "../components/ProductRow.js";
import { ConfirmModal } from "../components/ConfirmModal.js";
import { AddProductModal } from "../components/AddProductModal.js";
import { Toast } from "../components/Toast.js";
import { productService } from "../services/dummyJson.js";
import { EditProductModal } from "../components/EditProductModal.js";

const PRODUCT_PER_PAGE = 10;

export class Products {
  constructor({ username, onLogout, onAddProduct } = {}) {
    this.username = username;
    this.onLogout = onLogout;
    this.onAddProduct = onAddProduct;
    this.deletedIds = new Set();

    this.page = 0;
    this.total = 0;
    this.shown = 0;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
    this.load();
  }

  // Step 1: Create elements
  initializeElements() {
    this.container = document.createElement("div");

    this.header = new Header({ username: this.username, onLogout: this.onLogout });

    this.main = document.createElement("main");
    this.topRow = document.createElement("div");
    this.titleBox = document.createElement("div");
    this.title = document.createElement("h1");
    this.count = document.createElement("p");
    this.addBtn = document.createElement("button");
    this.addIcon = document.createElement("span");
    this.addText = document.createElement("span");

    this.status = document.createElement("p");
    this.list = document.createElement("div");

    this.pagination = document.createElement("div");
    this.prevBtn = document.createElement("button");
    this.pageText = document.createElement("span");
    this.nextBtn = document.createElement("button");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "shop-page";
    this.main.className = "products-main";

    this.topRow.className = "products-top";
    this.title.textContent = "Products";
    this.count.className = "products-count";

    this.addBtn.className = "add-product-btn";
    this.addBtn.type = "button";
    this.addIcon.className = "add-product-icon";
    this.addIcon.textContent = "+";
    this.addIcon.setAttribute("aria-hidden", "true");
    this.addText.textContent = "Add Product";

    this.status.className = "products-status";
    this.status.setAttribute("role", "status");

    this.list.className = "products-list";

    this.pagination.className = "products-pagination";
    this.prevBtn.type = "button";
    this.prevBtn.textContent = "Previous";
    this.nextBtn.type = "button";
    this.nextBtn.textContent = "Next";
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.header.container);
    this.container.append(this.main);

    this.main.append(this.topRow);
    this.topRow.append(this.titleBox);
    this.titleBox.append(this.title);
    this.titleBox.append(this.count);
    this.topRow.append(this.addBtn);
    this.addBtn.append(this.addIcon);
    this.addBtn.append(this.addText);

    this.main.append(this.status);
    this.main.append(this.list);

    this.main.append(this.pagination);
    this.pagination.append(this.prevBtn);
    this.pagination.append(this.pageText);
    this.pagination.append(this.nextBtn);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.addBtn.addEventListener("click", () => this.openAddForm());
    this.prevBtn.addEventListener("click", () => this.goTo(this.page - 1));
    this.nextBtn.addEventListener("click", () => this.goTo(this.page + 1));
  }

  goTo(page) {
    this.page = page;
    this.load();
  }

  async load() {
    this.status.textContent = "Loading products...";
    this.list.replaceChildren();
  
    try {
      const skip = this.page * PRODUCT_PER_PAGE;
      const data = await productService.getAll(PRODUCT_PER_PAGE, skip);
  
      // A delete emptied the last page: step back one page
      if (data.products.length === 0 && this.page > 0) {
        this.page -= 1;
        return this.load();
      }
  
      this.total = data.total;
      this.shown = data.products.length;
      this.list.replaceChildren(...data.products.map((p) => this.createRow(p).container));
      this.status.textContent = "";
    } catch (err) {
      console.error("load() failed:", err);
      this.status.textContent = "Could not load products. Please try again.";
    }
  
    this.updateCounts();
  }

  createRow(product) {
    return new ProductRow(product, {
      onDelete: (p) => this.delete(p),
      onOpen: (p, row) => this.openDetail(p, row),
    });
  }
  
  delete(product) {
    new ConfirmModal({
      message: `Delete ${product.title}?`,
      icon: "assets/delete-pic.png",
      confirmText: "Delete",
      onConfirm: async () => {
        await productService.remove(product.id);
        await this.load();
        Toast.show("Product deleted successfully");
      },
    }).open();
  }

  updateCounts() {
    this.count.textContent = `Displaying ${this.shown} of ${this.total}`;

    const pages = Math.max(1, Math.ceil(this.total / PRODUCT_PER_PAGE));
    this.pageText.textContent = `Page ${this.page + 1} of ${pages}`;
    this.prevBtn.disabled = this.page === 0;
    this.nextBtn.disabled = this.page + 1 >= pages;
  }

  openAddForm() {
    new AddProductModal({
      onSubmit: async (data) => {
        await productService.add(data);
        this.page = 0;               // new products go to the start of the list
        await this.load();
        Toast.show("Product added successfully");
      },
    }).open();
  }

  openDetail(product, row) {
    new EditProductModal({
      product,
      onSave: async (changes) => {
        await productService.update(row.product.id, changes);   // errors show inside the modal
        row.update({ ...row.product, ...changes });             // refresh the list row
        Toast.show("Successfully edited the product");
      },
    }).open();
  }
}
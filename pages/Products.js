import { Header } from "../components/Header.js";
import { ProductRow } from "../components/ProductRow.js";
import { ConfirmModal } from "../components/ConfirmModal.js";
import { ProductFormModal } from "../components/AddProductModal.js";
import { Toast } from "../components/Toast.js";
import { productService } from "../services/dummyJSON.js";
import { ProductDetailModal } from "../components/ProductDetailModal.js";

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
      // Each deleted product shifts the real list, so skip that many fewer
      // and fetch extra to fill the gaps.
      const skip = this.page * PRODUCT_PER_PAGE;
      const data = await productService.getAll(PRODUCT_PER_PAGE + this.deletedIds.size, skip);
  
      const products = data.products
        .filter((p) => !this.deletedIds.has(p.id))
        .slice(0, PRODUCT_PER_PAGE);
  
      this.total = data.total - this.deletedIds.size;
      this.shown = products.length;
  
      const rows = products.map((product) => this.createRow(product).container);

      this.list.replaceChildren(...rows);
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
        await productService.remove(product.id);   // a failure shows inside the modal
        this.deletedIds.add(product.id);
        await this.load();                         // refetch so the page is full again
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
    new ProductFormModal({
      onSubmit: async (data) => {
        const created = await productService.add(data);   // errors show inside the modal
  
        // DummyJSON doesn't save it, so show it ourselves on the first page
        if (this.page === 0) {
          const row = this.createRow({ ...data, id: created.id });
          this.list.prepend(row.container);
          if (this.list.children.length > PRODUCT_PER_PAGE) this.list.lastElementChild.remove();
        }
        this.total += 1;
        this.shown = this.list.children.length;
        this.updateCounts();
  
        Toast.show("Product added successfully");
      },
    }).open();
  }

  openDetail(product, row) {
    new ProductDetailModal({
      product,
      onSave: async (changes) => {
        await productService.update(row.product.id, changes);   // errors show inside the modal
        row.update({ ...row.product, ...changes });             // refresh the list row
        Toast.show("Successfully edited the product");
      },
    }).open();
  }
}
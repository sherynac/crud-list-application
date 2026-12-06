// components/ProductRow.js

export class ProductRow {
  constructor(product, { onDelete } = {}) {
    this.product = product;
    this.onDelete = onDelete;

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
  }

  // Step 1: Create elements
  initializeElements() {
    this.container = document.createElement("article");
    this.thumb = document.createElement("img");
    this.name = document.createElement("span");
    this.description = document.createElement("p");
    this.brand = document.createElement("span");
    this.price = document.createElement("span");
    this.deleteBtn = document.createElement("button");
  }

  // Step 2: Set attributes
  setAttributes() {
    this.container.className = "product-row";

    this.thumb.className = "product-thumb";
    this.thumb.src = this.product.thumbnail;
    this.thumb.alt = "";

    this.name.className = "product-name";
    this.name.textContent = this.product.title;

    this.description.className = "product-description";
    this.description.textContent = this.product.description;

    this.brand.className = "product-brand";
    console.log("TEST BRAND");
    console.log(this.product.brand)
    this.brand.textContent = this.product.brand || "—";

    this.price.className = "product-price";
    this.price.textContent = `Php ${Number(this.product.price).toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;

    this.deleteBtn.className = "product-delete";
    this.deleteBtn.type = "button";
    this.deleteBtn.textContent = "✕";
    this.deleteBtn.setAttribute("aria-label", `Delete ${this.product.title}`);
  }

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.thumb);
    this.container.append(this.name);
    this.container.append(this.description);
    this.container.append(this.brand);
    this.container.append(this.price);
    this.container.append(this.deleteBtn);
  }

  // Step 4: Behavior
  addEventListeners() {
    this.deleteBtn.addEventListener("click", () => {
      if (this.onDelete) this.onDelete(this.product, this);
    });
  }
}
const DEFAULT_THUMBNAIL = "assets/thumbnail.png";

export class ProductRow {
  constructor(product, { onDelete, onOpen } = {}) {
    this.product = product;
    this.onDelete = onDelete;
    this.onOpen = onOpen;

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
    this.container.tabIndex = 0;
    this.container.setAttribute("aria-label", `View ${this.product.title}`);

    this.container.className = "product-row";

    this.thumb.className = "product-thumb";
    this.thumb.src = this.product.thumbnail || DEFAULT_THUMBNAIL;    
    this.thumb.alt = "";

    this.name.className = "product-name";
    this.name.textContent = this.product.title;

    this.description.className = "product-description";
    this.description.textContent = this.product.description;

    this.brand.className = "product-brand";
    console.log("TEST BRAND");
    console.log(this.product.brand);
    this.brand.textContent = this.product.brand || "—";

    this.price.className = "product-price";
    this.price.textContent = `$ ${Number(this.product.price).toLocaleString(
      "en-PH",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    )}`;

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
    this.thumb.addEventListener("error", () => {
      if (!this.thumb.src.endsWith(DEFAULT_THUMBNAIL)) {
        this.thumb.src = DEFAULT_THUMBNAIL;
      }
    });
    
    this.deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();                      // don't open the detail modal
      if (this.onDelete) this.onDelete(this.product, this);
    });
  
    this.container.addEventListener("click", () => {
      if (this.onOpen) this.onOpen(this.product, this);
    });
  
    // Keyboard: Enter or Space on the row itself
    this.container.addEventListener("keydown", (e) => {
      if (e.target !== this.container) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (this.onOpen) this.onOpen(this.product, this);
      }
    });
  }
  
  // Refresh the row after an edit
  update(product) {
    this.product = product;
    this.setAttributes();
  }
    
}

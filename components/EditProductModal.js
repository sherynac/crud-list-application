const DEFAULT_THUMBNAIL = "assets/icons/thumbnail.png";

export class EditProductModal {
  constructor({ product, onSave } = {}) {
    this.product = product;
    this.onSave = onSave;
    this.thumbnail = product.thumbnail || "";

    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
    this.fillValues();
    this.setMode(false);
  }

  initializeElements() {
    this.container = document.createElement("dialog");

    // Header
    this.header = document.createElement("div");
    this.title = document.createElement("h2");
    this.headerIcons = document.createElement("div");
    this.editBtn = document.createElement("button");
    this.editImg = document.createElement("img");
    this.saveBtn = document.createElement("button");
    this.saveImg = document.createElement("img");
    this.closeBtn = document.createElement("button");
    this.closeImg = document.createElement("img");

    this.body = document.createElement("div");

    // Image (clickable only in edit mode)
    this.imageBtn = document.createElement("button");
    this.imagePreview = document.createElement("img");
    this.fileInput = document.createElement("input");

    // View mode
    this.viewInfo = document.createElement("div");
    this.viewName = document.createElement("h3");
    this.viewBrand = document.createElement("p");
    this.viewPrice = document.createElement("p");
    this.descView = document.createElement("div");
    this.descViewLabel = document.createElement("span");
    this.descViewText = document.createElement("p");

    // Edit mode
    this.editFields = document.createElement("div");
    this.nameField = document.createElement("div");
    this.nameLabel = document.createElement("label");
    this.nameInput = document.createElement("input");
    this.nameError = document.createElement("p");
    this.brandField = document.createElement("div");
    this.brandLabel = document.createElement("label");
    this.brandInput = document.createElement("input");
    this.brandError = document.createElement("p");
    this.priceField = document.createElement("div");
    this.priceLabel = document.createElement("label");
    this.priceInput = document.createElement("input");
    this.priceError = document.createElement("p");
    this.descEdit = document.createElement("div");
    this.descLabel = document.createElement("label");
    this.descInput = document.createElement("textarea");
    this.descError = document.createElement("p");

    this.formError = document.createElement("p");
    this.actions = document.createElement("div");
    this.cancelBtn = document.createElement("button");
    this.submitBtn = document.createElement("button");
  }

  setAttributes() {
    this.container.className = "modal product-modal";
    this.container.setAttribute("aria-labelledby", "detail-title");

    this.header.className = "product-modal-header";
    this.title.id = "detail-title";
    this.title.textContent = "Edit Product Form";

    this.headerIcons.className = "detail-actions";

    this.editBtn.type = "button";
    this.editBtn.setAttribute("aria-label", "Edit product");
    this.editImg.src = "assets/icons/edit-icon.png";
    this.editImg.alt = "";

    this.saveBtn.type = "button";
    this.saveBtn.setAttribute("aria-label", "Save changes");
    this.saveImg.src = "assets/icons/check-icon.png";
    this.saveImg.alt = "";

    this.closeBtn.type = "button";
    this.closeBtn.className = "modal-close";
    this.closeBtn.setAttribute("aria-label", "Close");
    this.closeImg.src = "assets/icons/close-modal.png";
    this.closeImg.alt = "";

    this.body.className = "product-modal-body";

    this.imageBtn.type = "button";
    this.imageBtn.className = "product-image-btn";
    this.imageBtn.setAttribute("aria-label", "Change product image");
    this.imagePreview.className = "product-image-preview";
    this.imagePreview.alt = "";
    this.fileInput.type = "file";
    this.fileInput.accept = "image/*";
    this.fileInput.hidden = true;

    this.viewInfo.className = "detail-info";
    this.descView.className = "detail-desc product-desc-view";
    this.descViewLabel.className = "detail-label";
    this.descViewLabel.textContent = "Description:";

    this.editFields.className = "product-fields";
    this.setupField(
      this.nameField,
      this.nameLabel,
      this.nameInput,
      this.nameError,
      {
        id: "detail-name",
        label: "Product Name:",
        placeholder: "Enter product name",
        type: "text",
      }
    );
    this.setupField(
      this.brandField,
      this.brandLabel,
      this.brandInput,
      this.brandError,
      {
        id: "detail-brand",
        label: "Brand:",
        placeholder: "Enter brand",
        type: "text",
      }
    );
    this.setupField(
      this.priceField,
      this.priceLabel,
      this.priceInput,
      this.priceError,
      {
        id: "detail-price",
        label: "Price:",
        placeholder: "Enter price",
        type: "number",
      }
    );
    this.priceInput.min = "0";
    this.priceInput.step = "0.01";

    this.descEdit.className = "product-field product-desc";
    this.descLabel.htmlFor = "detail-desc";
    this.descLabel.textContent = "Description:";
    this.descInput.id = "detail-desc";
    this.descInput.placeholder = "Enter product description";
    this.descInput.rows = 3;
    this.descError.className = "field-error";
    this.descError.hidden = true;

    this.formError.className = "form-error";
    this.formError.setAttribute("role", "alert");
    this.formError.hidden = true;

    this.actions.className = "product-modal-actions";
    this.cancelBtn.type = "button";
    this.cancelBtn.className = "modal-btn modal-cancel";
    this.cancelBtn.textContent = "Cancel";
    this.submitBtn.type = "button";
    this.submitBtn.className = "modal-btn product-submit";
    this.submitBtn.textContent = "Save";
  }

  setupField(
    field,
    label,
    input,
    error,
    { id, label: text, placeholder, type }
  ) {
    field.className = "product-field";
    label.htmlFor = id;
    label.textContent = text;
    input.id = id;
    input.type = type;
    input.placeholder = placeholder;
    input.autocomplete = "off";
    error.className = "field-error";
    error.hidden = true;
  }

  appendElements() {
    this.container.append(this.header);
    this.header.append(this.title);
    this.header.append(this.headerIcons);
    this.headerIcons.append(this.editBtn, this.saveBtn, this.closeBtn);
    this.editBtn.append(this.editImg);
    this.saveBtn.append(this.saveImg);
    this.closeBtn.append(this.closeImg);

    this.container.append(this.body);
    this.body.append(this.imageBtn);
    this.imageBtn.append(this.imagePreview);
    this.body.append(this.fileInput);

    this.body.append(this.viewInfo);
    this.viewBrand.className = "detail-row";
    this.viewPrice.className = "detail-row";
    this.viewInfo.append(this.viewName, this.viewBrand, this.viewPrice);

    this.body.append(this.editFields);
    this.editFields.append(this.nameField, this.brandField, this.priceField);
    this.nameField.append(this.nameLabel, this.nameInput, this.nameError);
    this.brandField.append(this.brandLabel, this.brandInput, this.brandError);
    this.priceField.append(this.priceLabel, this.priceInput, this.priceError);

    this.body.append(this.descView);
    this.descView.append(this.descViewLabel, this.descViewText);

    this.body.append(this.descEdit);
    this.descEdit.append(this.descLabel, this.descInput, this.descError);

    this.container.append(this.formError);
    this.container.append(this.actions);
    this.actions.append(this.cancelBtn, this.submitBtn);
  }

  addEventListeners() {
    this.editBtn.addEventListener("click", () => this.setMode(true));
    this.saveBtn.addEventListener("click", () => this.submit());
    this.submitBtn.addEventListener("click", () => this.submit());
    this.cancelBtn.addEventListener("click", () => this.cancelEdit());
    this.closeBtn.addEventListener("click", () => this.close());

    this.imageBtn.addEventListener("click", () => this.fileInput.click());
    this.fileInput.addEventListener("change", () => this.readImage());

    this.nameInput.addEventListener("input", () =>
      this.clearError(this.nameField, this.nameError)
    );
    this.brandInput.addEventListener("input", () =>
      this.clearError(this.brandField, this.brandError)
    );
    this.priceInput.addEventListener("input", () =>
      this.clearError(this.priceField, this.priceError)
    );
    this.descInput.addEventListener("input", () =>
      this.clearError(this.descEdit, this.descError)
    );

    this.container.addEventListener("click", (e) => {
      if (e.target === this.container) this.close();
    });
    this.container.addEventListener("close", () => this.container.remove());
  }

  open() {
    document.body.append(this.container);
    this.container.showModal();
    this.closeBtn.focus();
  }

  close() {
    this.container.close();
  }

  setViewRow(row, label, value) {
    const labelEl = document.createElement("span");
    labelEl.className = "detail-row-label";
    labelEl.textContent = label;

    const valueEl = document.createElement("span");
    valueEl.className = "detail-row-value";
    valueEl.textContent = value;

    row.replaceChildren(labelEl, valueEl);
  }

  fillValues() {
    const p = this.product;
    this.viewName.textContent = p.title;
    this.viewBrand.textContent = `Brand: ${p.brand || "—"}`;
    this.viewPrice.textContent = `Price: ${this.formatPrice(p.price)}`;
    this.descViewText.textContent = p.description;

    this.nameInput.value = p.title ?? "";
    this.brandInput.value = p.brand ?? "";
    this.priceInput.value = p.price ?? "";
    this.descInput.value = p.description ?? "";

    this.thumbnail = p.thumbnail || "";
    this.imagePreview.src = this.thumbnail || DEFAULT_THUMBNAIL;
  }

  formatPrice(value) {
    return `Php ${Number(value).toLocaleString("en-PH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  setMode(editing) {
    this.editing = editing;
    this.title.hidden = !editing;
    this.editBtn.hidden = editing;
    this.saveBtn.hidden = !editing;
    this.viewInfo.hidden = editing;
    this.descView.hidden = editing;
    this.editFields.hidden = !editing;
    this.descEdit.hidden = !editing;
    this.actions.hidden = !editing;
    this.imageBtn.disabled = !editing;
    if (editing) this.nameInput.focus();
  }

  cancelEdit() {
    this.fillValues(); // throw away unsaved changes
    this.clearAllErrors();
    this.setMode(false);
  }

  readImage() {
    const file = this.fileInput.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      this.thumbnail = reader.result;
      this.imagePreview.src = this.thumbnail;
    });
    reader.readAsDataURL(file);
  }

  setError(field, error, message) {
    field.classList.add("invalid");
    error.textContent = message;
    error.hidden = false;
  }

  clearError(field, error) {
    field.classList.remove("invalid");
    error.textContent = "";
    error.hidden = true;
  }

  clearAllErrors() {
    this.clearError(this.nameField, this.nameError);
    this.clearError(this.brandField, this.brandError);
    this.clearError(this.priceField, this.priceError);
    this.clearError(this.descEdit, this.descError);
    this.formError.hidden = true;
  }

  async submit() {
    this.clearAllErrors();
    let valid = true;

    const title = this.nameInput.value.trim();
    const brand = this.brandInput.value.trim();
    const price = parseFloat(this.priceInput.value);
    const description = this.descInput.value.trim();

    if (!title) {
      this.setError(
        this.nameField,
        this.nameError,
        "Please enter a product name"
      );
      valid = false;
    }
    if (!brand) {
      this.setError(this.brandField, this.brandError, "Please enter a brand");
      valid = false;
    }
    if (!(price > 0)) {
      this.setError(
        this.priceField,
        this.priceError,
        "Enter a price greater than 0"
      );
      valid = false;
    }
    if (!description) {
      this.setError(
        this.descEdit,
        this.descError,
        "Please enter a description"
      );
      valid = false;
    }
    if (!valid) return;

    const changes = {
      title,
      brand,
      price,
      description,
      thumbnail: this.thumbnail,
    };

    this.saveBtn.disabled = true;
    this.submitBtn.disabled = true;
    try {
      await this.onSave?.(changes);
      this.product = { ...this.product, ...changes };
      this.fillValues();
      this.setMode(false); // back to the read-only view
    } catch (err) {
      this.formError.textContent = err.message || "Something went wrong.";
      this.formError.hidden = false;
    } finally {
      this.saveBtn.disabled = false;
      this.submitBtn.disabled = false;
    }
  }
}

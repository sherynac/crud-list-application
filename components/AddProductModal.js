const DEFAULT_THUMBNAIL = "https://demofree.sirv.com/nope-not-here.jpg";

export class AddProductModal {
  constructor({ product = null, onSubmit } = {}) {
    this.product = product; // null = add, object = edit (prefilled)
    this.onSubmit = onSubmit;
    this.thumbnail = product?.thumbnail || "";
    this.initializeElements();
    this.setAttributes();
    this.appendElements();
    this.addEventListeners();
  }

  initializeElements() {
    this.container = document.createElement("dialog");

    this.header = document.createElement("div");
    this.title = document.createElement("h2");
    this.closeBtn = document.createElement("button");
    this.closeImg = document.createElement("img");

    this.body = document.createElement("div");

    // Image picker
    this.imageBtn = document.createElement("button");
    this.imagePlaceholder = document.createElement("img");
    this.imagePreview = document.createElement("img");
    this.fileInput = document.createElement("input");

    // Fields
    this.fields = document.createElement("div");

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

    this.descField = document.createElement("div");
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
    this.container.setAttribute("aria-labelledby", "product-modal-title");

    this.header.className = "product-modal-header";
    this.title.id = "product-modal-title";
    this.title.textContent = this.product ? "Edit Product" : "Add Product";

    this.closeBtn.type = "button";
    this.closeBtn.className = "modal-close";
    this.closeBtn.setAttribute("aria-label", "Close");
    this.closeImg.src = "assets/icons/close-modal.png";
    this.closeImg.alt = "";

    this.body.className = "product-modal-body";

    this.imageBtn.type = "button";
    this.imageBtn.className = "product-image-btn";
    this.imageBtn.setAttribute("aria-label", "Upload product image");
    this.imagePlaceholder.className = "product-image-placeholder";
    this.imagePlaceholder.src = DEFAULT_THUMBNAIL;
    this.imagePlaceholder.alt = "";
    this.imagePreview.className = "product-image-preview";
    this.imagePreview.alt = "";
    this.imagePreview.hidden = true;
    this.fileInput.type = "file";
    this.fileInput.accept = "image/*";
    this.fileInput.hidden = true;

    this.fields.className = "product-fields";

    this.setupField(
      this.nameField,
      this.nameLabel,
      this.nameInput,
      this.nameError,
      {
        id: "product-name",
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
        id: "product-brand",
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
        id: "product-price",
        label: "Price:",
        placeholder: "Enter price",
        type: "number",
      }
    );
    this.priceInput.min = "0";
    this.priceInput.step = "0.01";

    this.descField.className = "product-field product-desc";
    this.descLabel.htmlFor = "product-desc";
    this.descLabel.textContent = "Description:";
    this.descInput.id = "product-desc";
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
    this.submitBtn.textContent = this.product ? "Save" : "Add";

    if (this.product) {
      this.nameInput.value = this.product.title ?? "";
      this.brandInput.value = this.product.brand ?? "";
      this.priceInput.value = this.product.price ?? "";
      this.descInput.value = this.product.description ?? "";
      if (this.thumbnail) {
        this.showPreview(this.thumbnail);
      }
    }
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

  // Step 3: Build the DOM
  appendElements() {
    this.container.append(this.header);
    this.header.append(this.title);
    this.header.append(this.closeBtn);
    this.closeBtn.append(this.closeImg);

    this.container.append(this.body);

    this.body.append(this.imageBtn);
    this.imageBtn.append(this.imagePlaceholder);
    this.imageBtn.append(this.imagePreview);
    this.body.append(this.fileInput);

    // Each error is a sibling AFTER its field, so it sits below the gray box
    this.body.append(this.fields);
    this.fields.append(this.nameField, this.nameError);
    this.nameField.append(this.nameLabel, this.nameInput);
    this.fields.append(this.brandField, this.brandError);
    this.brandField.append(this.brandLabel, this.brandInput);
    this.fields.append(this.priceField, this.priceError);
    this.priceField.append(this.priceLabel, this.priceInput);

    this.body.append(this.descField, this.descError);
    this.descField.append(this.descLabel, this.descInput);

    this.container.append(this.formError);
    this.container.append(this.actions);
    this.actions.append(this.cancelBtn);
    this.actions.append(this.submitBtn);
  }

  addEventListeners() {
    this.closeBtn.addEventListener("click", () => this.close());
    this.cancelBtn.addEventListener("click", () => this.close());
    this.submitBtn.addEventListener("click", () => this.submit());

    this.imageBtn.addEventListener("click", () => this.fileInput.click());
    this.fileInput.addEventListener("change", () => this.readImage());

    // Fall back to the default image if a preview URL is broken
    this.imagePreview.addEventListener("error", () => {
      if (this.imagePreview.src !== DEFAULT_THUMBNAIL) {
        this.imagePreview.src = DEFAULT_THUMBNAIL;
      }
    });

    // Clear each error as the user edits that field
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
      this.clearError(this.descField, this.descError)
    );

    this.container.addEventListener("click", (e) => {
      if (e.target === this.container) this.close();
    });
    this.container.addEventListener("close", () => this.container.remove());
  }

  open() {
    document.body.append(this.container);
    this.container.showModal();
    this.nameInput.focus();
  }

  close() {
    this.container.close();
  }

  readImage() {
    const file = this.fileInput.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      this.thumbnail = reader.result; // data URL, no upload server needed
      this.showPreview(this.thumbnail);
    });
    reader.readAsDataURL(file);
  }

  showPreview(src) {
    this.imagePreview.src = src;
    this.imagePreview.hidden = false;
    this.imagePlaceholder.hidden = true;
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

  async submit() {
    this.formError.hidden = true;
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
        this.descField,
        this.descError,
        "Please enter a description"
      );
      valid = false;
    }
    if (!valid) return;

    this.submitBtn.disabled = true;
    try {
      await this.onSubmit?.({
        title,
        brand,
        price,
        description,
        thumbnail: this.thumbnail, // "" if nothing was picked
      });
      this.close();
    } catch (err) {
      this.formError.textContent = err.message || "Something went wrong.";
      this.formError.hidden = false;
    } finally {
      this.submitBtn.disabled = false;
    }
  }
}

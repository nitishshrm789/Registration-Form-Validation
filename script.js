// script placeholder

(() => {
  const form = document.getElementById("registrationForm");
  const fullname = document.getElementById("fullname");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirm = document.getElementById("confirm");
  const phone = document.getElementById("phone");
  const dob = document.getElementById("dob");
  const terms = document.getElementById("terms");
  const successBox = document.getElementById("success");

  const errors = {
    fullname: document.getElementById("err-fullname"),
    email: document.getElementById("err-email"),
    password: document.getElementById("err-password"),
    confirm: document.getElementById("err-confirm"),
    phone: document.getElementById("err-phone"),
    dob: document.getElementById("err-dob"),
    terms: document.getElementById("err-terms"),
  };

  const validators = {
    fullname: (v) => v.trim().length >= 2 || "Enter your full name",
    email: (v) =>
      /^(?:[a-zA-Z0-9_.+-])+@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(v) ||
      "Enter a valid email",
    password: (v) => {
      if (v.length < 8) return "Password must be at least 8 characters";
      if (!/[A-Z]/.test(v)) return "Include at least one uppercase letter";
      if (!/[0-9]/.test(v)) return "Include at least one number";
      if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(v))
        return "Include at least one special character";
      return true;
    },
    confirm: (v) => v === password.value || "Passwords do not match",
    phone: (v) => {
      if (!v) return true; // optional
      return (
        /^(?:\+?\d{1,3}[- ]?)?(?:\d{3}[- ]?\d{3}[- ]?\d{4}|\d{10})$/.test(v) ||
        "Enter a valid phone"
      );
    },
    dob: (v) => {
      if (!v) return "Enter your date of birth";
      const d = new Date(v);
      if (Number.isNaN(d.getTime())) return "Invalid date";
      const age = getAge(d);
      return age >= 13 || "You must be at least 13 years old";
    },
    terms: (v) => v === true || "You must accept the terms",
  };

  function getAge(dobDate) {
    const diff = Date.now() - dobDate.getTime();
    const ageDt = new Date(diff);
    return Math.abs(ageDt.getUTCFullYear() - 1970);
  }

  function showError(input, msg) {
    const el = errors[input];
    el.textContent = typeof msg === "string" ? msg : "";
    const field = document.getElementById(input);
    if (msg) {
      field && field.classList.add("input-error");
    } else {
      field && field.classList.remove("input-error");
    }
  }

  function validateField(name) {
    const val =
      name === "terms"
        ? terms.checked
        : document.getElementById(name).value || "";
    const res = validators[name](val);
    showError(name, res === true ? "" : res);
    return res === true;
  }

  // attach real-time listeners
  fullname.addEventListener("input", () => validateField("fullname"));
  email.addEventListener("input", () => validateField("email"));
  password.addEventListener("input", () => {
    validateField("password");
    validateField("confirm");
  });
  confirm.addEventListener("input", () => validateField("confirm"));
  phone.addEventListener("input", () => validateField("phone"));
  dob.addEventListener("change", () => validateField("dob"));
  terms.addEventListener("change", () => validateField("terms"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    [
      "fullname",
      "email",
      "password",
      "confirm",
      "phone",
      "dob",
      "terms",
    ].forEach((name) => {
      if (!validateField(name)) ok = false;
    });

    if (!ok) {
      const firstError = document.querySelector(".input-error");
      firstError && firstError.focus();
      return;
    }

    // success: show message and reset
    successBox.hidden = false;
    form.reset();
    document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
    document
      .querySelectorAll(".input-error")
      .forEach((el) => el.classList.remove("input-error"));
    setTimeout(() => (successBox.hidden = true), 5000);
  });
})();

(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;

  var statusEl = document.getElementById("form-status");
  var submitBtn = form.querySelector('[type="submit"]');

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!submitBtn || !statusEl) return;

    var action = form.getAttribute("action");
    if (!action || !/^https:\/\//i.test(action)) {
      statusEl.textContent = "送信先 URL が未設定です。";
      statusEl.className = "form-status form-status--error";
      statusEl.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    statusEl.hidden = true;
    statusEl.textContent = "";

    var data = new FormData(form);

    fetch(action, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    })
      .then(function (res) {
        if (res.ok) {
          statusEl.textContent =
            "送信しました。内容を確認のうえ、折り返しご連絡いたします。";
          statusEl.className = "form-status form-status--success";
          statusEl.hidden = false;
          form.reset();
        } else {
          return res.json().then(function (body) {
            var msg =
              (body && body.error) ||
              "送信に失敗しました。時間をおいて再度お試しください。";
            throw new Error(typeof msg === "string" ? msg : "error");
          });
        }
      })
      .catch(function () {
        statusEl.textContent =
          "送信に失敗しました。ブラウザの設定やネットワークをご確認ください。";
        statusEl.className = "form-status form-status--error";
        statusEl.hidden = false;
      })
      .finally(function () {
        submitBtn.disabled = false;
      });
  });
})();

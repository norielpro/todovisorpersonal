/* Reflowed reading mode for the PDF.js and docx-preview document pages. */
(function () {
  "use strict";

  var current = null;
  var fontSize = 18;
  var themes = ["light", "sepia", "dark"];
  var themeIndex = 0;
  var openReader = null;
  var pendingOpen = false;

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function paragraphFromText(text) {
    var p = element("p");
    p.textContent = text;
    return p;
  }

  function addControls(panel, title) {
    var bar = element("div", "vw-reader-bar");
    var name = element("div", "vw-reader-title", title || "Modo lector");
    var actions = element("div", "vw-reader-actions");
    var smaller = element("button", "", "A−");
    var larger = element("button", "", "A+");
    var theme = element("button", "", "Fondo");
    var close = element("button", "", "Cerrar");
    smaller.type = larger.type = theme.type = close.type = "button";
    smaller.setAttribute("aria-label", "Disminuir tamaño de letra");
    larger.setAttribute("aria-label", "Aumentar tamaño de letra");
    theme.setAttribute("aria-label", "Cambiar fondo de lectura");
    close.setAttribute("aria-label", "Cerrar modo lector");
    smaller.addEventListener("click", function () {
      fontSize = Math.max(14, fontSize - 1);
      panel.style.fontSize = "calc(" + fontSize + "px * var(--vw-zoom, 2.75))";
    });
    larger.addEventListener("click", function () {
      fontSize = Math.min(30, fontSize + 1);
      panel.style.fontSize = "calc(" + fontSize + "px * var(--vw-zoom, 2.75))";
    });
    theme.addEventListener("click", function () {
      themeIndex = (themeIndex + 1) % themes.length;
      panel.setAttribute("data-theme", themes[themeIndex]);
      theme.textContent = themes[themeIndex] === "light" ? "Claro" :
        themes[themeIndex] === "sepia" ? "Sepia" : "Oscuro";
    });
    close.addEventListener("click", closePanel);
    actions.appendChild(smaller);
    actions.appendChild(larger);
    actions.appendChild(theme);
    actions.appendChild(close);
    bar.appendChild(name);
    bar.appendChild(actions);
    panel.appendChild(bar);
  }

  function closePanel() {
    if (!current) return;
    current.remove();
    current = null;
    vwTellApp("cover 0");
  }

  function openPanel(title, builder) {
    if (current) current.remove();
    var panel = element("section", "vw-reader");
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-label", "Modo lector");
    panel.setAttribute("data-theme", themes[themeIndex]);
    panel.style.fontSize = "calc(" + fontSize + "px * var(--vw-zoom, 2.75))";
    addControls(panel, title);
    var content = element("main", "vw-reader-content");
    panel.appendChild(content);
    document.body.appendChild(panel);
    current = panel;
    vwTellApp("cover 1");
    builder(content);
    panel.scrollTop = 0;
  }

  function wordContent(container, target) {
    var pages = container.querySelectorAll(".docx-wrapper > section.docx");
    var count = 0;
    pages.forEach(function (page) {
      var articles = page.querySelectorAll(":scope > article");
      articles.forEach(function (article) {
        var clone = article.cloneNode(true);
        clone.querySelectorAll("script, style, iframe, footer").forEach(function (node) {
          node.remove();
        });
        clone.querySelectorAll("*").forEach(function (node) {
          node.removeAttribute("id");
          node.style.removeProperty("position");
          node.style.removeProperty("left");
          node.style.removeProperty("top");
          node.style.removeProperty("width");
          node.style.removeProperty("height");
          node.style.removeProperty("min-height");
          node.style.removeProperty("max-height");
          node.style.removeProperty("transform");
          node.style.removeProperty("page-break-before");
          node.style.removeProperty("page-break-after");
        });
        clone.querySelectorAll("p.vw-tail, p.vw-cont").forEach(function (node) {
          node.classList.remove("vw-tail", "vw-cont");
        });
        target.appendChild(clone);
        count += 1;
      });
    });
    if (!count) {
      target.appendChild(element("div", "vw-reader-empty",
        "No se pudo reorganizar el contenido de este documento Word."));
    }
  }

  function attachWord(container) {
    if (!container || container.querySelector(".vw-reader-launch")) return;
    openReader = function () {
      openPanel("Lectura de Word", function (target) {
        wordContent(container, target);
      });
    };
    if (pendingOpen) { pendingOpen = false; openReader(); }
  }

  function pdfPageText(page) {
    return page.getTextContent().then(function (data) {
      var lines = [];
      var line = "";
      var previous = null;
      data.items.forEach(function (item) {
        if (typeof item.str !== "string") return;
        var value = item.str;
        var x = item.transform && item.transform.length > 4 ? item.transform[4] : null;
        var size = item.transform && item.transform.length > 3 ?
          Math.abs(item.transform[3]) : 10;
        if (line && x != null && previous != null && x - previous > size * 0.18 &&
            !/\s$/.test(line) && !/^\s/.test(value)) {
          line += " ";
        }
        line += value;
        if (item.width && x != null) previous = x + item.width;
        else if (x != null) previous = x;
        if (item.hasEOL) {
          if (line.trim()) lines.push(line.trim());
          line = "";
          previous = null;
        }
      });
      if (line.trim()) lines.push(line.trim());
      return lines;
    });
  }

  function attachPdf(pdf) {
    if (!pdf || document.querySelector(".vw-reader-launch")) return;
    openReader = function () {
      openPanel("Lectura de PDF", function (target) {
        var status = element("p", "vw-reader-empty", "Extrayendo texto del PDF…");
        target.appendChild(status);
        var pageNumber = 1;
        var totalChars = 0;
        function next() {
          if (pageNumber > pdf.numPages) {
            status.remove();
            if (totalChars < 40) {
              target.appendChild(element("p", "vw-reader-empty",
                "Este PDF no contiene texto seleccionable. Puede ser un documento escaneado o estar formado por imágenes. El visor normal conserva sus páginas originales."));
              return;
            }
            return;
          }
          var n = pageNumber++;
          pdf.getPage(n).then(pdfPageText).then(function (lines) {
            var page = element("section", "vw-reader-page");
            page.appendChild(element("div", "vw-reader-page-label", "Página " + n));
            var pending = "";
            lines.forEach(function (line) {
              var text = line.trim();
              if (!text) {
                if (pending) {
                  page.appendChild(paragraphFromText(pending));
                  pending = "";
                }
                return;
              }
              if (pending) pending += " ";
              pending += text;
              totalChars += text.length;
              if (/[.!?…:]$/.test(text) || pending.length > 500) {
                page.appendChild(paragraphFromText(pending));
                pending = "";
              }
            });
            if (pending) page.appendChild(paragraphFromText(pending));
            if (page.textContent.trim()) target.insertBefore(page, status);
            status.textContent = "Extrayendo texto… " + n + " / " + pdf.numPages;
            window.setTimeout(next, 0);
          }).catch(function () {
            status.textContent = "No se pudo extraer el texto de la página " + n + ". Continuando…";
            window.setTimeout(next, 0);
          });
        }
        next();
      });
    };
    if (pendingOpen) { pendingOpen = false; openReader(); }
  }

  window.vwReader = {
    attachWord: attachWord,
    attachPdf: attachPdf,
    open: function () { if (openReader) openReader(); else pendingOpen = true; },
    close: closePanel
  };
})();

// Header e footer compartilhados.
// Qualquer página que inclua este script pode usar <site-header> e <site-footer>.
// Troque os "#" pelos links reais quando estiverem definidos.

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="site-header">
        <a class="logo" href="index.html">Logo</a>
        <nav class="nav">
          <a class="btn" href="#">Início</a>
          <a class="btn" href="#">Sobre</a>
          <a class="btn" href="#">Serviços</a>
          <a class="btn" href="#">Contato</a>
        </nav>
      </header>
    `;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer class="site-footer">
        <p>&copy; ${new Date().getFullYear()}</p>
      </footer>
    `;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

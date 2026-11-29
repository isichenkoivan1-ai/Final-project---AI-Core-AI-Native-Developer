import { BLOG_ARTICLES } from './config.js';

export class Blog {
  constructor(listElement, detailElement) {
    this.listElement = listElement;
    this.detailElement = detailElement;
    this.onArticleClick = null;

    this._renderList();
  }

  _renderList() {
    this.listElement.innerHTML = '';

    BLOG_ARTICLES.forEach((article) => {
      const card = document.createElement('div');
      card.className = 'blog-card';

      card.innerHTML = `
        <img src="${article.image}" alt="${article.title}" class="blog-preview-img">
        <div class="blog-title">${article.title}</div>
      `;

      card.addEventListener('click', () => {
        this._renderDetail(article);
        if (this.onArticleClick) {
          this.onArticleClick(article);
        }
      });
      this.listElement.appendChild(card);
    });
  }

  _renderDetail(article) {
    this.detailElement.innerHTML = '';

    const img = document.createElement('img');
    img.src = article.image;
    img.alt = article.title;
    img.className = 'blog-detail-img';

    const title = document.createElement('h2');
    title.className = 'blog-detail-title';
    title.textContent = article.title;

    const content = document.createElement('p');
    content.className = 'blog-detail-content';
    content.textContent = article.content;

    img.onerror = () => { img.style.display = 'none'; };

    this.detailElement.appendChild(img);
    this.detailElement.appendChild(title);
    this.detailElement.appendChild(content);
  }
}

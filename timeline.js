class TimelineComponent extends HTMLElement {
  constructor() {
    super();
  }

  loadInventionsData = async () => {
    const src = this.getAttribute('src') || './inventions.json';
    try {
      const response = await fetch(src);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      this.drawTimeline(data);
    } catch (error) {
      console.error('Error loading inventions:', error);
    }
  };

  drawTimeline = inventions => {
    const timelineEl = this.querySelector('.timeline');
    if (!timelineEl) return;

    inventions.forEach(item => {
      const side = item.country === 'sweden' ? 'left' : 'right';
      const cardWrapper = document.createElement('div');
      cardWrapper.classList.add('timeline-item', side);
      cardWrapper.setAttribute('data-aos', side === 'left' ? 'fade-right' : 'fade-left');

      const card = document.createElement('div');
      card.classList.add('card', item.country, 'shadow-sm', 'p-3');

      const cardTitle = document.createElement('h5');
      cardTitle.classList.add('fw-bold', 'mb-1');
      cardTitle.textContent = item.title;

      const cardSub = document.createElement('h6');
      cardSub.classList.add('text-muted', 'small', 'mb-2');
      cardSub.textContent = `${item.inventor} – ${item.year}`;

      const cardText = document.createElement('p');
      cardText.classList.add('mb-0');
      cardText.textContent = item.description;

      card.append(cardTitle, cardSub, cardText);
      cardWrapper.appendChild(card);
      timelineEl.appendChild(cardWrapper);
    });
  };

  async connectedCallback() {
    const container = document.createElement('div');
    container.classList.add('container', 'py-2');
    const timeline = document.createElement('div');
    timeline.classList.add('timeline');
    container.appendChild(timeline);
    this.append(container);
    await this.loadInventionsData();
    if (typeof AOS !== 'undefined') {
      AOS.refresh();
    }
  }
}

if (!customElements.get('timeline-component')) {
  customElements.define('timeline-component', TimelineComponent);
}

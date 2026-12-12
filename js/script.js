// FAQ Accordion
document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
        button.parentElement.classList.toggle('active');
    });
});

// Client-Side Menu Pagination (9 items per page)
(function initMenuPagination() {
    const grid = document.getElementById('menu-grid');
    const pagination = document.getElementById('menu-pagination');
    const menuSection = document.getElementById('menu');

    if (!grid || !pagination) {
        return;
    }

    const cards = Array.from(grid.querySelectorAll('.card'));
    const perPage = 9;
    const totalPages = Math.ceil(cards.length / perPage);

    if (totalPages <= 1) {
        return;
    }

    let currentPage = 1;

    const prevIcon = '<svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd" /></svg>';
    const nextIcon = '<svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" /></svg>';

    function render(shouldScroll) {
        const start = (currentPage - 1) * perPage;
        const end = start + perPage;

        cards.forEach((card, index) => {
            card.style.display = index >= start && index < end ? '' : 'none';
        });

        pagination.innerHTML = '';
        const list = document.createElement('div');
        list.className = 'pagination-list';

        const prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'pagination-btn';
        prevBtn.setAttribute('aria-label', 'Previous page');
        prevBtn.innerHTML = prevIcon;
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage -= 1;
                render(true);
            }
        });
        list.appendChild(prevBtn);

        for (let page = 1; page <= totalPages; page += 1) {
            const pageBtn = document.createElement('button');
            pageBtn.type = 'button';
            pageBtn.className = 'pagination-btn' + (page === currentPage ? ' active' : '');
            pageBtn.textContent = String(page);
            pageBtn.setAttribute('aria-label', `Go to page ${page}`);
            if (page === currentPage) {
                pageBtn.setAttribute('aria-current', 'page');
            }
            pageBtn.addEventListener('click', () => {
                if (page !== currentPage) {
                    currentPage = page;
                    render(true);
                }
            });
            list.appendChild(pageBtn);
        }

        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'pagination-btn';
        nextBtn.setAttribute('aria-label', 'Next page');
        nextBtn.innerHTML = nextIcon;
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages) {
                currentPage += 1;
                render(true);
            }
        });
        list.appendChild(nextBtn);

        pagination.appendChild(list);

        if (shouldScroll && menuSection) {
            menuSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    render(false);
})();

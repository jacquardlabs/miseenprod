// Scrollable content must not widen the page and must be reachable by keyboard.
(function () {
    document.querySelectorAll('.article-content table').forEach(function (table) {
        if (table.parentElement.classList.contains('gh-table')) { return; }
        var wrapper = document.createElement('div');
        wrapper.className = 'gh-table';
        table.parentNode.insertBefore(wrapper, table);
        wrapper.appendChild(table);
    });

    document.querySelectorAll('.article-content .gh-table, .article-content pre').forEach(function (el) {
        if (el.scrollWidth > el.clientWidth) {
            el.tabIndex = 0;
            el.setAttribute('role', 'region');
            el.setAttribute('aria-label', el.tagName === 'PRE' ? 'Code sample' : 'Table');
        }
    });
})();

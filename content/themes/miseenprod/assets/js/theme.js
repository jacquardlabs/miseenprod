// Post and page behaviour: gutter marks, scroll regions, Copy, margin notes,
// and contents. Everything here is an enhancement; the page reads without it.
(function () {
    var content = document.querySelector('.article-content');
    if (!content) { return; }

    function wrap(el, className) {
        var w = document.createElement('div');
        w.className = className;
        el.parentNode.insertBefore(w, el);
        w.appendChild(el);
        return w;
    }

    // Tables: scroll inside the column; "table N" in the gutter.
    content.querySelectorAll('table').forEach(function (table, i) {
        var scroller = table.parentElement.classList.contains('gh-table') ? table.parentElement : wrap(table, 'gh-table');
        wrap(scroller, 'table-block').setAttribute('data-gutter', 'table ' + (i + 1));
    });

    // Code: language in the gutter, and a Copy button that stays put.
    content.querySelectorAll('pre').forEach(function (pre) {
        var code = pre.querySelector('code');
        var lang = code && (code.className.match(/language-([\w-]+)/) || [])[1];
        var block = wrap(pre, 'code-block');
        if (lang) { block.setAttribute('data-gutter', lang); }
        if (navigator.clipboard) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'code-copy';
            btn.textContent = 'Copy';
            btn.addEventListener('click', function () {
                navigator.clipboard.writeText((code || pre).textContent).then(function () {
                    btn.textContent = 'Copied';
                    setTimeout(function () { btn.textContent = 'Copy'; }, 2000);
                }, function () { btn.textContent = 'Copy failed'; });
            });
            block.appendChild(btn);
        }
    });

    // Scrollable regions must be reachable by keyboard.
    content.querySelectorAll('.gh-table, pre').forEach(function (el) {
        if (el.scrollWidth > el.clientWidth) {
            el.tabIndex = 0;
            el.setAttribute('role', 'region');
            el.setAttribute('aria-label', el.tagName === 'PRE' ? 'Code sample' : 'Table');
        }
    });

    // Corrections: <ins datetime="2026-12-02"> puts "amended Dec 2" in the gutter.
    content.querySelectorAll('ins, del, s').forEach(function (mark) {
        var block = mark;
        while (block.parentElement && block.parentElement !== content) { block = block.parentElement; }
        if (block.parentElement !== content || block.hasAttribute('data-gutter')) { return; }
        var dated = block.querySelector('ins[datetime], del[datetime]');
        var when = dated && dated.getAttribute('datetime');
        var date = when ? new Date(when + (when.length === 10 ? 'T12:00:00' : '')) : null;
        var label = date && !isNaN(date) ? ' ' + date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}) : '';
        block.classList.add('amended');
        block.setAttribute('data-gutter', 'amended' + label);
    });

    // Margin notes: copy each Markdown footnote beside its reference.
    var refs = content.querySelectorAll('.footnote-ref a[href^="#fn"]');
    refs.forEach(function (ref, i) {
        var item = document.getElementById(ref.getAttribute('href').slice(1));
        if (!item) { return; }
        var note = document.createElement('span');
        note.className = 'sidenote';
        note.tabIndex = -1;
        var copy = item.cloneNode(true);
        copy.querySelectorAll('.footnote-backref').forEach(function (a) { a.remove(); });
        var n = document.createElement('b');
        n.textContent = String(i + 1);
        note.appendChild(n);
        note.insertAdjacentHTML('beforeend', Array.prototype.map.call(copy.querySelectorAll('p'), function (p) { return p.innerHTML; }).join(' ') || copy.innerHTML);
        var sup = ref.closest('sup') || ref;
        sup.parentNode.insertBefore(note, sup.nextSibling);
        content.classList.add('has-sidenotes');
        // When the footnote list is hidden, the reference leads to its margin note.
        ref.addEventListener('click', function (e) {
            if (item.offsetParent === null) { e.preventDefault(); note.focus(); }
        });
    });

    // Contents in the outer margin for posts with three or more sections.
    var heads = content.querySelectorAll(':scope > h2[id]');
    var body = content.closest('.article-body');
    if (heads.length >= 3 && body && 'IntersectionObserver' in window) {
        var rail = document.createElement('nav');
        rail.className = 'toc-rail';
        rail.setAttribute('aria-label', 'Contents');
        var list = document.createElement('ol');
        list.className = 'toc';
        var links = {};
        heads.forEach(function (h) {
            var li = document.createElement('li');
            var a = document.createElement('a');
            a.href = '#' + h.id;
            a.textContent = h.textContent;
            links[h.id] = a;
            li.appendChild(a);
            list.appendChild(li);
        });
        rail.appendChild(list);
        body.appendChild(rail);
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) { return; }
                Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
                links[e.target.id].setAttribute('aria-current', 'true');
            });
        }, {rootMargin: '0px 0px -70% 0px'});
        heads.forEach(function (h) { observer.observe(h); });
    }
})();

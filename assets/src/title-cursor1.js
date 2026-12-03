let showCursor = true;
setInterval(() => {
    showCursor = !showCursor;
    document.title = showCursor ? 'links...|' : 'links...';
}, 600);

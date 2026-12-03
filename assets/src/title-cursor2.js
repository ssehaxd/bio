let showCursor = true;
setInterval(() => {
    showCursor = !showCursor;
    document.title = showCursor ? 'projects...|' : 'projects...';
}, 600);

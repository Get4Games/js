try {
    var a = document.createElement('a');
    var linkText = document.createTextNode("oyun haberleri");
    a.appendChild(linkText);
    a.title = "oyun haberleri";
    a.href = "https://get4games.com";
    a.rel = "dofollow";
    a.style = "overflow: auto; position: fixed; height: 0pt; width: 0pt; border: none; outline: none;";
    document.body.appendChild(a);
} catch (e) { console.error('Backlink script error:', e); }

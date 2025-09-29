

function handleCredentialResponse(response){
    console.log("Google ID Token:", response.credential);
    alert("Logged in successfully!");
}

document.getElementById('searchBtn').onclick = async () => {
    const q = document.getElementById('q').value;
    const res = await fetch('/api/search?q=' + encodeURIComponent(q));
    const data = await res.json();
    const resultsDiv = document.getElementById('results');

    resultsDiv.innerHTML = data.items.map(it => {
        const v = it.id.videoId;
        return `<div class="resultCard" style="animation: fadeIn 0.5s ease forwards;">
            <img src="${it.snippet.thumbnails.high.url}" />
            <b>${it.snippet.title}</b><br/>
            <button onclick="play('${v}')">Play</button>
            <button onclick="download('${v}')">Download MP3</button>
        </div>`;
    }).join('');
};

function play(videoId){
    const w = window.open('', '_blank', 'width=560,height=420');
    w.document.write(`<iframe width="560" height="315" src="https://www.youtube.com/embed/${videoId}" frameborder="0" allowfullscreen></iframe>`);
}

function download(videoId){
    const url = `https://www.youtube.com/watch?v=${videoId}`;
    window.location.href = `/download?url=${encodeURIComponent(url)}`;
}
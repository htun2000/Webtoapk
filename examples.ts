export const DEFAULT_EXAMPLES = [
  {
    id: 'chess-example',
    name: 'Interactive Chess Board',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Simple Chess</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .board { display: grid; grid-template-columns: repeat(8, 1fr); width: 400px; height: 400px; border: 4px solid #333; }
        .square { display: flex; items-center; justify-content: center; font-size: 2rem; cursor: pointer; }
        .white { background-color: #f0d9b5; }
        .black { background-color: #b58863; }
        .selected { background-color: #7cfc00 !important; }
    </style>
</head>
<body class="bg-zinc-900 text-white flex flex-col items-center justify-center min-h-screen p-4">
    <h1 class="text-2xl font-bold mb-6">Interactive Chess Board</h1>
    <div id="board" class="board shadow-2xl"></div>
    <div id="status" class="mt-6 text-zinc-400 font-mono">White's turn</div>
    <script>
        const boardEl = document.getElementById('board');
        const statusEl = document.getElementById('status');
        const pieces = {
            'r': '♜', 'n': '♞', 'b': '♝', 'q': '♛', 'k': '♚', 'p': '♟',
            'R': '♖', 'N': '♘', 'B': '♗', 'Q': '♕', 'K': '♔', 'P': '♙'
        };
        const initialBoard = [
            ['r','n','b','q','k','b','n','r'],
            ['p','p','p','p','p','p','p','p'],
            ['','','','','','','',''],
            ['','','','','','','',''],
            ['','','','','','','',''],
            ['','','','','','','',''],
            ['P','P','P','P','P','P','P','P'],
            ['R','N','B','Q','K','B','N','R']
        ];
        let selected = null;
        function render() {
            boardEl.innerHTML = '';
            for(let r=0; r<8; r++) {
                for(let c=0; c<8; c++) {
                    const sq = document.createElement('div');
                    sq.className = \`square \${(r+c)%2 === 0 ? 'white' : 'black'} \${selected && selected.r === r && selected.c === c ? 'selected' : ''}\`;
                    sq.textContent = pieces[initialBoard[r][c]] || '';
                    sq.onclick = () => {
                        if(selected) {
                            initialBoard[r][c] = initialBoard[selected.r][selected.c];
                            initialBoard[selected.r][selected.c] = '';
                            selected = null;
                            statusEl.textContent = statusEl.textContent.includes('White') ? "Black's turn" : "White's turn";
                        } else if(initialBoard[r][c]) {
                            selected = {r, c};
                        }
                        render();
                    };
                    boardEl.appendChild(sq);
                }
            }
        }
        render();
    </script>
</body>
</html>`,
    timestamp: new Date().toISOString()
  },
  {
    id: 'cassette-example',
    name: 'Retro Music Player',
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Retro Cassette</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        .cassette { width: 300px; height: 180px; background: #222; border-radius: 10px; position: relative; border: 4px solid #444; }
        .label { width: 240px; height: 100px; background: #facc15; margin: 20px auto; border-radius: 4px; padding: 10px; overflow: hidden; }
        .reel { width: 40px; height: 40px; background: #111; border-radius: 50%; border: 3px dashed #666; animation: spin 2s linear infinite paused; }
        .spinning { animation-play-state: running; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    </style>
</head>
<body class="bg-zinc-950 flex flex-col items-center justify-center min-h-screen text-white">
    <div class="cassette shadow-2xl">
        <div class="label flex flex-col justify-between">
            <div class="text-black font-bold border-b border-black text-xs uppercase">Mixtape Vol. 1</div>
            <div class="flex justify-around items-center">
                <div id="reel1" class="reel"></div>
                <div id="reel2" class="reel"></div>
            </div>
            <div class="text-black text-[10px] text-right">90 MIN</div>
        </div>
        <div class="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-2">
            <div class="w-10 h-4 bg-zinc-800 rounded"></div>
            <div class="w-10 h-4 bg-zinc-800 rounded"></div>
        </div>
    </div>
    <button id="play" class="mt-8 px-6 py-2 bg-yellow-400 text-black font-bold rounded-full hover:bg-yellow-300 transition-colors">PLAY</button>
    <p class="mt-4 text-zinc-500 font-mono text-sm">Click play to spin the reels</p>
    <script>
        const playBtn = document.getElementById('play');
        const reels = document.querySelectorAll('.reel');
        let playing = false;
        playBtn.onclick = () => {
            playing = !playing;
            reels.forEach(r => r.classList.toggle('spinning', playing));
            playBtn.textContent = playing ? 'PAUSE' : 'PLAY';
        };
    </script>
</body>
</html>`,
    timestamp: new Date().toISOString()
  }
];

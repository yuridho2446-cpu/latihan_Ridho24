class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X'; // Player = X, AI = O
        this.gameActive = true;
        this.wins = parseInt(localStorage.getItem('tictactoe_wins')) || 0;
        this.losses = parseInt(localStorage.getItem('tictactoe_losses')) || 0;
        this.draws = parseInt(localStorage.getItem('tictactoe_draws')) || 0;

        this.winningCombinations = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6]
        ];

        this.init();
    }

    init() {
        this.updateScore();
        this.setupEventListeners();
        this.updateStatus();
    }

    setupEventListeners() {
        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.addEventListener('click', (e) => this.handleCellClick(e));
        });

        document.getElementById('restartBtn').addEventListener('click', () => this.restart());
        document.getElementById('resetBtn').addEventListener('click', () => this.resetScore());
    }

    handleCellClick(e) {
        const cell = e.target;
        const index = parseInt(cell.dataset.index);

        if (this.board[index] !== '' || !this.gameActive) {
            return;
        }

        this.board[index] = 'X';
        this.updateCell(index, 'X');

        if (this.checkWinner('X')) {
            this.endGame('Anda Menang! 🎉');
            this.wins++;
            this.gameActive = false;
            this.updateScore();
            return;
        }

        if (this.isBoardFull()) {
            this.endGame('Seri! 🤝');
            this.draws++;
            this.gameActive = false;
            this.updateScore();
            return;
        }

        this.currentPlayer = 'O';
        this.updateStatus('AI sedang bermikir...');
        setTimeout(() => this.aiMove(), 500);
    }

    aiMove() {
        if (!this.gameActive) return;

        const availableMoves = this.board.map((cell, index) => cell === '' ? index : null).filter(val => val !== null);
        
        // Strategi AI: cek apakah bisa menang, cek apakah perlu blok, ambil tengah jika kosong, ambil sudut, ambil sisi
        let move = this.findWinningMove('O') || 
                   this.findWinningMove('X') || 
                   (this.board[4] === '' ? 4 : null) ||
                   this.findBestCorner(availableMoves) ||
                   availableMoves[Math.floor(Math.random() * availableMoves.length)];

        this.board[move] = 'O';
        this.updateCell(move, 'O');

        if (this.checkWinner('O')) {
            this.endGame('AI Menang! 🤖');
            this.losses++;
            this.gameActive = false;
            this.updateScore();
            return;
        }

        if (this.isBoardFull()) {
            this.endGame('Seri! 🤝');
            this.draws++;
            this.gameActive = false;
            this.updateScore();
            return;
        }

        this.currentPlayer = 'X';
        this.updateStatus('Giliran Anda');
    }

    findWinningMove(player) {
        for (let combo of this.winningCombinations) {
            const [a, b, c] = combo;
            const count = combo.filter(i => this.board[i] === player).length;
            const empty = combo.find(i => this.board[i] === '');

            if (count === 2 && empty !== undefined) {
                return empty;
            }
        }
        return null;
    }

    findBestCorner(availableMoves) {
        const corners = [0, 2, 6, 8].filter(i => availableMoves.includes(i));
        return corners.length > 0 ? corners[Math.floor(Math.random() * corners.length)] : null;
    }

    updateCell(index, player) {
        const cell = document.querySelector(`[data-index="${index}"]`);
        cell.textContent = player === 'X' ? '❌' : '⭕';
        cell.classList.add(player.toLowerCase());
        cell.disabled = true;
    }

    checkWinner(player) {
        return this.winningCombinations.some(combo =>
            combo.every(index => this.board[index] === player)
        );
    }

    isBoardFull() {
        return this.board.every(cell => cell !== '');
    }

    updateStatus(message) {
        const statusEl = document.getElementById('status');
        statusEl.textContent = message || (this.currentPlayer === 'X' ? 'Giliran Anda' : 'AI sedang bermikir...');
    }

    endGame(message) {
        this.updateStatus(message);
        const boardEl = document.getElementById('board');
        boardEl.classList.add('winner-animation');
        setTimeout(() => boardEl.classList.remove('winner-animation'), 600);
    }

    updateScore() {
        document.getElementById('wins').textContent = this.wins;
        document.getElementById('losses').textContent = this.losses;
        document.getElementById('draws').textContent = this.draws;

        localStorage.setItem('tictactoe_wins', this.wins);
        localStorage.setItem('tictactoe_losses', this.losses);
        localStorage.setItem('tictactoe_draws', this.draws);
    }

    restart() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.updateStatus();

        const cells = document.querySelectorAll('.cell');
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o');
            cell.disabled = false;
        });
    }

    resetScore() {
        if (confirm('Apakah Anda yakin ingin mereset skor?')) {
            this.wins = 0;
            this.losses = 0;
            this.draws = 0;
            this.updateScore();
        }
    }
}

// Inisialisasi game saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});

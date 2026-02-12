// Music Player JavaScript

// Song data (in a real app, this would come from an API)
const songs = [
    {
        title: "Midnight Dreams",
        artist: "Artist One",
        cover: "https://via.placeholder.com/300x300/4a5568/ffffff?text=Album+1",
        // audio: "path/to/audio1.mp3" // Add actual audio files
    },
    {
        title: "Electric Nights",
        artist: "Artist Two",
        cover: "https://via.placeholder.com/300x300/2d3748/ffffff?text=Album+2",
        // audio: "path/to/audio2.mp3"
    },
    {
        title: "Urban Vibes",
        artist: "Artist Three",
        cover: "https://via.placeholder.com/300x300/1a202c/ffffff?text=Album+3",
        // audio: "path/to/audio3.mp3"
    },
    {
        title: "Acoustic Journey",
        artist: "Artist Four",
        cover: "https://via.placeholder.com/300x300/2b6cb0/ffffff?text=Album+4",
        // audio: "path/to/audio4.mp3"
    }
];

// DOM Elements
const playPauseBtn = document.getElementById('play-pause-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progressBar = document.getElementById('progress-bar');
const volumeBar = document.getElementById('volume-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const currentTitleEl = document.getElementById('current-title');
const currentArtistEl = document.getElementById('current-artist');
const currentCoverEl = document.getElementById('current-cover');

// Audio Element (in a real app, you'd have actual audio files)
const audio = new Audio();
// audio.src = songs[0].audio; // Uncomment when you have audio files

let currentSongIndex = 0;
let isPlaying = false;

// Initialize player
function initPlayer() {
    loadSong(currentSongIndex);
    updatePlayerUI();
}

// Load song data
function loadSong(index) {
    const song = songs[index];
    currentTitleEl.textContent = song.title;
    currentArtistEl.textContent = song.artist;
    currentCoverEl.src = song.cover;
    // audio.src = song.audio; // Uncomment when you have audio files

    // Reset progress
    progressBar.value = 0;
    currentTimeEl.textContent = '0:00';
    durationEl.textContent = '0:00';
}

// Play/Pause toggle
function togglePlayPause() {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
}

// Play song
function playSong(index = null) {
    if (index !== null) {
        currentSongIndex = index;
        loadSong(currentSongIndex);
    }

    isPlaying = true;
    playPauseBtn.textContent = '⏸';
    // audio.play(); // Uncomment when you have audio files

    // Simulate progress for demo (remove when using real audio)
    simulateProgress();
}

// Pause song
function pauseSong() {
    isPlaying = false;
    playPauseBtn.textContent = '▶';
    // audio.pause(); // Uncomment when you have audio files
}

// Next song
function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
}

// Previous song
function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
}

// Seek to position
function seekTo(value) {
    const seekTime = (value / 100) * audio.duration;
    // audio.currentTime = seekTime; // Uncomment when you have audio files
}

// Set volume
function setVolume(value) {
    // audio.volume = value / 100; // Uncomment when you have audio files
}

// Update progress bar
function updateProgress() {
    if (audio.duration) {
        const progress = (audio.currentTime / audio.duration) * 100;
        progressBar.value = progress;
        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
}

// Format time (seconds to MM:SS)
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Simulate progress for demo (remove when using real audio)
function simulateProgress() {
    if (!isPlaying) return;

    let progress = parseFloat(progressBar.value);
    progress += 0.1; // Simulate 0.1% progress per update

    if (progress >= 100) {
        progress = 0;
        nextSong();
    }

    progressBar.value = progress;
    currentTimeEl.textContent = formatTime((progress / 100) * 180); // Assume 3 min song
    durationEl.textContent = '3:00';

    setTimeout(simulateProgress, 100); // Update every 100ms
}

// Update player UI
function updatePlayerUI() {
    // Highlight currently playing album card
    document.querySelectorAll('.album-card').forEach((card, index) => {
        if (index === currentSongIndex) {
            card.classList.add('playing');
        } else {
            card.classList.remove('playing');
        }
    });
}

// Start listening function (for CTA button)
function startListening() {
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    playSong(0);
}

// Event listeners
playPauseBtn.addEventListener('click', togglePlayPause);
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);
progressBar.addEventListener('input', (e) => seekTo(e.target.value));
volumeBar.addEventListener('input', (e) => setVolume(e.target.value));

// Audio event listeners (uncomment when using real audio)
// audio.addEventListener('timeupdate', updateProgress);
// audio.addEventListener('ended', nextSong);
// audio.addEventListener('loadedmetadata', () => {
//     durationEl.textContent = formatTime(audio.duration);
// });

// Initialize on page load
document.addEventListener('DOMContentLoaded', initPlayer);

// Add some interactive effects
document.querySelectorAll('.album-card').forEach((card, index) => {
    card.addEventListener('click', () => playSong(index));
});

// Smooth scrolling for nav links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({ behavior: 'smooth' });
    });
});

// Add playing class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .album-card.playing {
        border-color: #667eea;
        box-shadow: 0 0 20px rgba(102, 126, 234, 0.5);
    }
    .album-card.playing .album-info h3 {
        color: #667eea;
    }
`;
document.head.appendChild(style);
import { createApp, nextTick } from 'petite-vue';

let app;

createApp({
  videoIds: [],
  currentIndex: 0,
  player: null,
  checked: JSON.parse(localStorage.getItem("darkMode")) || false,
  async fetchVideoIds() {
    const response = await fetch(`/api/posts/?limit=50`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    this.videoIds = data.map((item) => item.youtube_id).filter((id) => id); // filter out null/undefined
    if (this.videoIds.length > 0) {
      nextTick(() => {
        this.onYouTubeIframeAPIReady(
          this.videoIds[this.currentIndex],
          this.currentIndex
        );
      });
    }
  },
  onYouTubeIframeAPIReady(id, idx) {
    this.player = new YT.Player(`player-${idx}`, {
      height: "390",
      width: "640",
      videoId: id,
      playerVars: {
        playsinline: 1,
      },
      events: {
        onReady: this.onPlayerReady,
        onStateChange: this.onPlayerStateChange,
        onError: this.onPlayerError,
      },
    });
    // console.log('this.player', this.player);
  },
  onPlayerReady(event) {
    // console.log('ready', event);
    event.target.playVideo();
  },
  onPlayerStateChange(event) {
    // console.log('event', YT.PlayerState);
    // console.log('event', event, YT.PlayerState.ENDED);

    if (event.data == YT.PlayerState.ENDED) {
      // console.log('video ended, going to next');
      this.nextVideo();
    }
  },

  onPlayerError(event) {
    // console.log('video error, auto-skipping:', event.data);
    this.nextVideo();
  },

  nextVideo() {
    // console.log('nextVideo called, current:', this.currentIndex, 'total:', this.videoIds.length);
    if (this.currentIndex < this.videoIds.length - 1) {
      this.currentIndex++;
      this.switchToVideo(this.currentIndex);
    }
  },

  prevVideo() {
    // console.log('prevVideo called, current:', this.currentIndex);
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.switchToVideo(this.currentIndex);
    }
  },

  switchToVideo(index) {
    // console.log('switching to video index:', index);
    // destroy current player
    if (this.player) {
      this.player.destroy();
      this.player = null;
    }

    // clear current player element
    const currentElement = document.getElementById(
      `player-${this.currentIndex}`
    );
    if (currentElement) {
      currentElement.innerHTML = "";
    }

    // load new video
    if (index >= 0 && index < this.videoIds.length) {
      nextTick(() => {
        this.onYouTubeIframeAPIReady(this.videoIds[index], index);
      });
    }
  },

  handleDarkMode() {
    this.checked = !this.checked;
    localStorage.setItem("darkMode", JSON.stringify(this.checked));
  },
}).mount();

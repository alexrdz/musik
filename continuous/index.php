<?php include_once '../partials/head.php'; ?>
<style>
  main {
    margin-top: 10vw;
  }
  button {
    inline-size: 20ch;
    margin-inline: auto;
  }
  iframe,
  [id^='#player-'] {
    background-color: #ddd;
    block-size: 390px;
    inline-size: 640px;
    margin-block-start: 10vw;
    margin-inline: auto;
    max-inline-size: 100%;

    display: grid;
    place-content: center;
  }
</style>

  <main data-container="width:65ch">
    <div v-for="(item, idx) in videoIds" :id="`player-${idx}`"> </div>
    <div data-stack="gap:1">
      <div id="player">
        <!-- <div data-stack="gap:1" data-center="center:text">
          press play
          <br>
          &darr;
        </div> -->
      </div>

      <div class="controls" v-if="videoIds.length > 0">
        <span>{{ currentIndex + 1 }} / {{ videoIds.length }}</span>

        <div class="nav-buttons">
          <button type="button" class="nav-btn prev" @click="prevVideo()" :disabled="currentIndex === 0"></button>
          <button type="button" class="nav-btn next" @click="nextVideo()" :disabled="currentIndex >= videoIds.length - 1"></button>
        </div>

        <div class="progress-bar">
          <div class="progress-fill" :style="`width: ${((currentIndex + 1) / videoIds.length) * 100}%`"></div>
        </div>

        <small>Continuous Play Mode</small>
      </div>

      <div class="controls" v-if="videoIds.length === 0">
        <button type="button" class="get-videos-btn" @click="fetchVideoIds()">Start Listening</button>
        <small>Load your music collection</small>
      </div>
    </div>
  </main>


  <script src="https://www.youtube.com/iframe_api"></script>
<?php include_once '../partials/foot.php'; ?>

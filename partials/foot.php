  <?php if (! $render_loading_div): ?>
  <div v-if="!endOfList" :class="isEditing ? 'hidden' : ''" class="load-next" data-container="width:65ch">loading...</div>
  <?php endif; ?>
  <footer class="site-footer" data-center="center:text">
    <p data-stack="gap:1">
      musi-k &middot; a tiny music blog

      <span>by <a href="https://alexrdz.me">alexrdz</a></span>
    </p>
  </footer>

</body>
</html>

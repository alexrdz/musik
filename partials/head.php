<!DOCTYPE html>
<html lang="en">
<?php
  $tag = '';
  $uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

  $is_feeds_page = strpos($uri,'continuous') == true;
  $is_view_page = strpos($uri,'v/') == true;
  $render_loading_div = $is_feeds_page || $is_view_page;
  $page_label = $is_view_page ? 'viewing: ' : 'tag: ';

  $segments = explode('/', $uri);
  if (count($segments) > 2) {
    $tag = $segments[2];
  }
?>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- <link rel="stylesheet" type="text/css" href="https://unpkg.com/pell/dist/pell.min.css"> -->
  <!-- <script src="https://unpkg.com/swup@4"></script> -->

  <?php if ($is_feeds_page): ?>
    <script src="/dist/js/feed.js" type="module"></script>
  <?php else: ?>
    <script src="https://unpkg.com/pell"></script>
    <script src="/dist/js/app-improved.js" type="module"></script>
  <?php endif; ?>


  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Courier+Prime:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/dist/css/index.css?v=<?= time() ?>">

  <title>musi-k</title>
</head>

<body v-scope>
  <nav class="site-nav" data-cluster="gap:1" data-container="width:65ch">
    <a href="/">home</a>
    <?php if ($tag): ?>
      > <?= $page_label ?> <a href="/tags/<?=$tag?>"><?=$tag?></a>
    <?php endif; ?>

    <input type="checkbox" id="dark-light-toggle" name="dark-light-toggle" aria-label="Toggle switch" aria-hidden="true" :checked="checked" class="sr-only" @click="handleDarkMode" />
    <div class="toggle" :aria-pressed="checked">
      <label for="dark-light-toggle">
        <div class="circle"> </div>
      </label>
    </div>


  </nav>

<?php include_once '../partials/head.php'; ?>

  <main class="v" data-container="width:65ch" @vue:mounted="getItem('<?= $tag ?>')">
    <h1>musi-k</h1>
    <p>a tiny music blog</p>

    <section data-stack="gap:2">
      <article>
        {{ video.title }}
        <div v-html="video.content || ''"></div>
        <div class="btn-group" data-cluster="gap:1">
          <button class="btn btn-action" @click="startEditing(item)" aria-label="Edit post">Edit</button>
          <button class="btn btn-action btn-danger" @click="deleteItem(video.id)" aria-label="Delete post">Delete</button>
        </div>
      </article>
    </section>

  </main>

<?php include_once '../partials/foot.php'; ?>

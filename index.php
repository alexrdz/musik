<?php include_once './partials/head.php'; ?>

    <main v-if="!isEditing" data-container="width:65ch" @vue:mounted="mounted('<?= $tag ?>')">
      <h1>musi-k</h1>
      <p>a tiny music blog</p>

      <button class="btn btn-new" type="button" @click="newPost" v-if="!isCreating">new post</button>
      <button class="btn btn-new" type="button" @click="isCreating = !isCreating" v-else>cancel</button>

      <form class="create-form" v-if="isCreating" @submit.prevent="createItem">
        <label for="title" class="title">
          <p>title:</p>
          <input type="text" id="title" v-model="newItem.title">
        </label>


        <div v-if="isLoading"><svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" stroke="#333"><g fill="none" fill-rule="evenodd" stroke-width="2" transform="translate(1 1)"><circle cx="18" cy="18" r="18" stroke-opacity=".5"/><path d="M36 18c0-9.94-8.06-18-18-18"><animateTransform attributeName="transform" dur="1s" from="0 18 18" repeatCount="indefinite" to="360 18 18" type="rotate"/></path></g></svg></div>
        <div id="editor"></div>
        <label for="editor-output">
          <textarea id="editor-output" v-model="newItem.content" style="display: none;"></textarea>
        </label>

        <div class="btn-group" data-cluster="gap:1">
          <button class="btn" type="submit">Create</button>
          <button class="btn" type="button" @click="isCreating = !isCreating">cancel</button>
        </div>
      </form>

      <?php include_once './partials/video-list.php'; ?>

    </main>


    <main v-else data-container="width:65ch" class="editing">
      <input v-model="editingItem.title" class="title">
      <div id="edit-editor"></div>
      <label for="edit-editor-output">
        <textarea id="edit-editor-output" v-model="editingItem.content" style="display: none;"></textarea>
      </label>

      <div class="btn-group" data-cluster="gap:1">
        <button class="btn" @click="updateItem">Save</button>
        <button class="btn" @click="cancelEditing">Cancel</button>
      </div>
    </main>

<?php include_once './partials/foot.php'; ?>

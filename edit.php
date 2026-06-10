<?php include_once './partials/head.php'; ?>

  <main>
    <input v-model="editingItem.title">
    <div id="edit-editor"></div>
    <label for="edit-editor-output">
      <textarea v-model="editingItem.content"></textarea>
      <textarea id="edit-editor-output" v-model="newItem.content" style="display: none;"></textarea>
    </label>

    <button @click="updateItem">Save</button>
    <button @click="cancelEditing">Cancel</button>
  </main>

<?php include_once './partials/foot.php'; ?>

import { createApp, nextTick } from 'petite-vue';

import {
  embedYoutubeVideos,
  observeEmbeds,
  intersectionObserver,
} from './utils.js';

import './lite-yt-embed.js';

createApp({
  items: [],
  videoIds: [],
  video: {},
  newItem: { title: '', content: '' },
  editingItem: null,
  isEditing: false,
  isCreating: false,
  isLoading: false,
  postTags: [],
  endOfList: false,
  offset: 0,
  checked: JSON.parse(localStorage.getItem('darkMode')) || false,
  async newPost() {
    if (this.isCreating) return;
    this.isCreating = true;
    this.isLoading = true;

    await nextTick()

    await this.setupEditor('editor', 'editor-output');
    const pe = document.querySelector('.pell-content');
    pe.innerHTML = '';
    this.isLoading = false;
  },

  async fetchVideoIds() {
    try {
      const response = await fetch(`/api/posts/?limit=50`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      this.videoIds = data.map(item => item.youtube_id);
    } catch (error) {
      console.error('Error fetching items:', error);
    }


  },
  async fetchItems(loadAmount = 0) {
    if (this.endOfList) return;
    this.offset += loadAmount

    try {
      const response = await fetch(`/api/posts/?limit=2&by=created_at&order=desc&offset=${this.offset}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        this.endOfList = true
        this.isLoading = false
        return
      }
      this.items = [...this.items, ...data];
      observeEmbeds();

      if (this.tag) {
        this.items = await this.items.filter(item => {
          const tags = JSON.parse(item.tags);
          return tags?.includes(this.tag);
        });
      }

      const observer = intersectionObserver(() => {
        if (this.isEditing) return
        this.fetchItems(2)
      })
      observer.observe(document.querySelector('.load-next'))

    } catch (error) {
      console.error('Error fetching items:', error);
      // Handle the error (e.g., display an error message to the user)
    }
  },

  async getItem(id) {
    try {
      const response = await fetch(`/api/posts/${id}`); // Fetch item with specific ID
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      this.video = await response.json(); // Assign fetched item to editingItem
    } catch (error) {
      console.error('Error fetching post:', error);
      // Handle the error (e.g., display an error message to the user)
    }
  },
  async createItem() {
    if (!this.newItem.content) return

    try {
      // let content = this.newItem.content;
      const { content, youtube_id } = embedYoutubeVideos(this.newItem.content);
      this.newItem.content = content;
      this.newItem.youtube_id = youtube_id;
      this.newItem.created_at = new Date().toISOString();
      this.newItem.updated_at = null;
      this.handleHashtagInput();
      this.newItem.tags = JSON.stringify(this.postTags);

      const body = JSON.stringify(this.newItem)
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });

      if (response.ok) {
        const data = await response.json();
        // this.items.unshift({ ...this.newItem });
        this.items = [this.newItem, ...this.items];
        this.newItem = { title: '', content: '' };
        this.isCreating = false;
      } else if (response.status === 409) {
        const errorData = await response.json();
        alert(errorData.error); // Display the specific error message from the backend
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error creating item:', error);
    }
  },
  async updateItem() {
    if (!this.isEditing) {
      console.error('No item selected for editing');
      return;
    }

    this.handleHashtagInput(true);
    this.editingItem.updated_at = new Date().toISOString();
    this.editingItem.tags = JSON.stringify(this.postTags);

    try {
      const response = await fetch(`/api/posts/${this.editingItem.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(this.editingItem),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const index = this.items.findIndex(item => item.id === this.editingItem.id);
      if (index !== -1) {
        this.items.splice(index, 1, this.editingItem); // Replace the old item with the updated one
        this.isEditing = false; // Clear the editing state
      }
    } catch (error) {
      console.error('Error updating item:', error);
      // Handle the error (e.g., display an error message to the user)
    }
  },

  async cancelEditing() {
    this.isEditing = false;
  },

  async deleteItem(id) {
    const res = await fetch(`/api/posts/${id}`, {
      method: 'DELETE',
      headers: {
          'Content-Type': 'application/json'
          // 'Content-Type': 'application/x-www-form-urlencoded',
      },
    })
    const updatedPosts = this.posts.filter(p => p.id !== id)
    this.newPosts = this.newPosts.filter(p => p.id !== id)
    this.posts = updatedPosts
    return await res.json()
   },
  startEditing(item) {
    this.isEditing = true;
    this.editingItem = { ...item };
    nextTick(() => {
      this.setupEditor('edit-editor', 'edit-editor-output');
    }, 100);
  },

  async mounted(tag = null) {
    if (tag) this.tag = tag;
    await this.fetchItems();
    await observeEmbeds();
  },

  handleHashtagInput(isEdit = false) {
    if (isEdit)  {
      const editorContent = this.editingItem.content;
      const updatedContent = this.transformHashtagsToLinks(editorContent);
      this.editingItem.content = updatedContent;
      return;
    }

    const editorContent = this.newItem.content;
    const updatedContent = this.transformHashtagsToLinks(editorContent);
    this.newItem.content = updatedContent;
  },

  transformHashtagsToLinks(text) {
    const hashtagRegex = /#[a-z\d-]+/gi;
    return text.replace(hashtagRegex, (match) => {
      const tag = match.slice(1); // Remove the "#"
      this.postTags.push(tag);
      return `<a class="tag" href="/tags/${tag}">${match}</a>`;
    });
  },


  async setupEditor(editorEl, editorOuptuEl) {
    const element = document.getElementById(editorEl);
    const outputElement = document.getElementById(editorOuptuEl);

    const editor = pell.init({
      element,
      onChange: html => {
          outputElement.value = html;
          if (this.isEditing) {
            this.editingItem.content = html;
          } else {
            this.newItem.content = html;
          }
      },
      defaultParagraphSeparator: 'p',
      actions: [
          'bold',
          'italic',
          'underline',
          'heading1',
          'heading2',
          'paragraph',
          'quote',
          'link',
          {
            name: 'center',
            icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-center">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                  </svg>`,
            title: 'Justify Center',
            result: () => pell.exec('justifyCenter') // Call your Petite-Vue method
          },
          {
            name: 'left',
            icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-left">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                  </svg>`,
            title: 'Justify Left',
            result: () => pell.exec('justifyLeft') // Call your Petite-Vue method
          },
      ],
      styleWithCSS: true
    });

    // Set initial content if needed
    editor.content.innerHTML = this.editingItem?.content || '';
  },

  handleDarkMode() {
    this.checked = !this.checked;
    localStorage.setItem('darkMode', JSON.stringify(this.checked));
  },



}).mount();

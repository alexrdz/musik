import { createApp, nextTick } from 'petite-vue';
import {
  embedYoutubeVideos,
  observeEmbeds,
  intersectionObserver,
} from './utils.js';
import './lite-yt-embed.js';

createApp({
  // state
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
  tag: null,
  checked: JSON.parse(localStorage.getItem('darkMode')) || false,

  // lifecycle
  async mounted(tag = null) {
    if (tag) this.tag = tag;
    await this.fetchItems();
    await observeEmbeds();
  },

  // post crud operations
  async fetchItems(loadAmount = 0) {
    if (this.endOfList) return;
    this.offset += loadAmount;

    try {
      const response = await fetch(`/api/posts/?limit=2&by=created_at&order=desc&offset=${this.offset}`);
      if (!response.ok) throw new Error(`http error! status: ${response.status}`);

      const data = await response.json();
      if (data.error) {
        this.endOfList = true;
        this.isLoading = false;
        return;
      }

      this.items = [...this.items, ...data];
      observeEmbeds();

      // filter by tag if needed
      if (this.tag) {
        this.items = this.items.filter(item => {
          const tags = this.safeParseTags(item.tags);
          return tags?.includes(this.tag);
        });
      }

      this.setupInfiniteScroll();
    } catch (error) {
      this.handleError('failed to fetch posts', error);
    }
  },

  // fetch a single post for the /v/{id} view
  async getItem(id) {
    try {
      const response = await fetch(`/api/posts/${id}`);
      if (!response.ok) throw new Error(`http error! status: ${response.status}`);

      this.video = await response.json();
      await nextTick();
      observeEmbeds();
    } catch (error) {
      this.handleError('failed to fetch post', error);
    }
  },

  async createItem() {
    if (!this.newItem.content) return;
    
    this.isLoading = true;
    try {
      const { content, youtube_id } = embedYoutubeVideos(this.newItem.content);
      const tags = this.extractTags(content);
      
      const processedPost = {
        ...this.newItem,
        content: this.transformHashtagsToLinks(content),
        youtube_id,
        tags: JSON.stringify(tags),
        created_at: new Date().toISOString(),
        updated_at: null
      };

      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(processedPost)
      });

      if (!response.ok) {
        if (response.status === 409) {
          const errorData = await response.json();
          throw new Error(errorData.error);
        }
        throw new Error(`http error! status: ${response.status}`);
      }

      this.items = [processedPost, ...this.items];
      this.resetForm();
    } catch (error) {
      this.handleError('failed to create post', error);
    } finally {
      this.isLoading = false;
    }
  },

  async updateItem() {
    if (!this.isEditing || !this.editingItem) return;

    this.isLoading = true;
    try {
      const tags = this.extractTags(this.editingItem.content);
      const processedPost = {
        ...this.editingItem,
        content: this.transformHashtagsToLinks(this.editingItem.content),
        tags: JSON.stringify(tags),
        updated_at: new Date().toISOString()
      };

      const response = await fetch(`/api/posts/${this.editingItem.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(processedPost)
      });

      if (!response.ok) throw new Error(`http error! status: ${response.status}`);

      const index = this.items.findIndex(item => item.id === this.editingItem.id);
      if (index !== -1) {
        this.items.splice(index, 1, processedPost);
      }
      this.isEditing = false;
    } catch (error) {
      this.handleError('failed to update post', error);
    } finally {
      this.isLoading = false;
    }
  },

  async deleteItem(id) {
    try {
      const response = await fetch(`/api/posts/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (!response.ok) throw new Error(`http error! status: ${response.status}`);
      
      this.items = this.items.filter(item => item.id !== id);
    } catch (error) {
      this.handleError('failed to delete post', error);
    }
  },

  // editor management
  async newPost() {
    if (this.isCreating) return;
    this.isCreating = true;
    this.isLoading = true;

    await nextTick();
    await this.setupEditor('editor', 'editor-output');
    this.clearEditor();
    this.isLoading = false;
  },

  startEditing(item) {
    this.isEditing = true;
    this.editingItem = { ...item };
    nextTick(() => {
      this.setupEditor('edit-editor', 'edit-editor-output');
    });
  },

  cancelEditing() {
    this.isEditing = false;
    this.editingItem = null;
  },

  async setupEditor(editorEl, outputEl) {
    const element = document.getElementById(editorEl);
    const outputElement = document.getElementById(outputEl);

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
        'bold', 'italic', 'underline', 'heading1', 'heading2', 
        'paragraph', 'quote', 'link',
        {
          name: 'center',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-center">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>`,
          title: 'justify center',
          result: () => pell.exec('justifyCenter')
        },
        {
          name: 'left',
          icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="icon-align-left">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
                </svg>`,
          title: 'justify left',
          result: () => pell.exec('justifyLeft')
        }
      ],
      styleWithCSS: true
    });

    editor.content.innerHTML = this.editingItem?.content || '';
  },

  // utility methods
  extractTags(content) {
    const hashtagRegex = /#[a-z\d-]+/gi;
    const matches = content.match(hashtagRegex) || [];
    return matches.map(tag => tag.slice(1));
  },

  transformHashtagsToLinks(text) {
    const hashtagRegex = /#[a-z\d-]+/gi;
    return text.replace(hashtagRegex, (match) => {
      const tag = match.slice(1);
      return `<a class="tag" href="/tags/${tag}">${match}</a>`;
    });
  },

  safeParseTags(tagsString) {
    try {
      return JSON.parse(tagsString || '[]');
    } catch {
      return [];
    }
  },

  setupInfiniteScroll() {
    const observer = intersectionObserver(() => {
      if (!this.isEditing) {
        this.fetchItems(2);
      }
    });
    
    const loadNext = document.querySelector('.load-next');
    if (loadNext) {
      observer.observe(loadNext);
    }
  },

  clearEditor() {
    const pellContent = document.querySelector('.pell-content');
    if (pellContent) pellContent.innerHTML = '';
  },

  resetForm() {
    this.newItem = { title: '', content: '' };
    this.isCreating = false;
    this.postTags = [];
  },

  handleDarkMode() {
    this.checked = !this.checked;
    localStorage.setItem('darkMode', JSON.stringify(this.checked));
  },

  // error handling
  handleError(context, error) {
    console.error(`${context}:`, error);
    alert(`${context}. please try again.`);
  }

}).mount();

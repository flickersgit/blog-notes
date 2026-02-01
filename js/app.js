// Blog application with Apple Notes style navigation
class BlogApp {
    constructor() {
        this.posts = [];
        this.currentPostId = null;
        this.init();
    }

    async init() {
        await this.loadPosts();
        this.renderNotesList();
        this.setupRouting();
        this.handleInitialRoute();
    }

    async loadPosts() {
        try {
            const response = await fetch('posts/posts.json');
            this.posts = await response.json();
            // Sort posts by date (newest first)
            this.posts.sort((a, b) => new Date(b.date) - new Date(a.date));
        } catch (error) {
            console.error('Error loading posts:', error);
            this.posts = [];
        }
    }

    renderNotesList() {
        const notesList = document.getElementById('notesList');
        const notesCount = document.getElementById('notesCount');

        if (this.posts.length === 0) {
            notesList.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-secondary);">No notes yet</div>';
            notesCount.textContent = '0 Notes';
            return;
        }

        notesCount.textContent = `${this.posts.length} ${this.posts.length === 1 ? 'Note' : 'Notes'}`;

        notesList.innerHTML = this.posts.map(post => `
            <div class="note-item" data-post-id="${post.id}" onclick="blogApp.navigateToPost('${post.id}')">
                <div class="note-item-title">${this.escapeHtml(post.title)}</div>
                <div class="note-item-preview">${this.escapeHtml(post.preview || this.createPreview(post.content))}</div>
                <div class="note-item-date">${this.formatDate(post.date)}</div>
            </div>
        `).join('');
    }

    createPreview(content) {
        // Strip HTML tags and get first 100 characters
        const text = content.replace(/<[^>]*>/g, '');
        return text.length > 100 ? text.substring(0, 100) + '...' : text;
    }

    navigateToPost(postId) {
        window.location.hash = `#/post/${postId}`;
    }

    setupRouting() {
        window.addEventListener('hashchange', () => {
            this.handleRoute();
        });
    }

    handleInitialRoute() {
        const hash = window.location.hash;
        if (hash && hash.startsWith('#/post/')) {
            this.handleRoute();
        } else if (this.posts.length > 0) {
            // Auto-select first post
            this.navigateToPost(this.posts[0].id);
        }
    }

    handleRoute() {
        const hash = window.location.hash;

        if (hash.startsWith('#/post/')) {
            const postId = hash.replace('#/post/', '');
            this.showPost(postId);
        } else {
            this.showEmptyState();
        }
    }

    showPost(postId) {
        const post = this.posts.find(p => p.id === postId);

        if (!post) {
            this.showEmptyState();
            return;
        }

        this.currentPostId = postId;

        // Update UI
        document.getElementById('emptyState').style.display = 'none';
        document.getElementById('postContent').style.display = 'block';

        // Update content
        document.getElementById('postTitle').textContent = post.title;
        document.getElementById('postDate').textContent = this.formatDate(post.date);
        document.getElementById('postBody').innerHTML = post.content;

        // Update active state in sidebar
        document.querySelectorAll('.note-item').forEach(item => {
            item.classList.remove('active');
        });
        const activeItem = document.querySelector(`[data-post-id="${postId}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }

        // Update page title
        document.title = `${post.title} - Notes`;
    }

    showEmptyState() {
        document.getElementById('emptyState').style.display = 'flex';
        document.getElementById('postContent').style.display = 'none';
        document.querySelectorAll('.note-item').forEach(item => {
            item.classList.remove('active');
        });
        document.title = 'Notes';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now - date;
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));

        if (days === 0) {
            return 'Today';
        } else if (days === 1) {
            return 'Yesterday';
        } else if (days < 7) {
            return `${days} days ago`;
        } else {
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        }
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, m => map[m]);
    }
}

// Initialize the app
let blogApp;
document.addEventListener('DOMContentLoaded', () => {
    blogApp = new BlogApp();
});

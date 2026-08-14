class GitHubUserFinder {
  constructor() {
    this.init();
  }

  init() {
    this.elements = {
      input: document.getElementById("username"),
      searchBtn: document.getElementById("searchBtn"),
      loading: document.getElementById("loading"),
      error: document.getElementById("error"),
      userCard: document.getElementById("userCard"),
      avatar: document.getElementById("avatar"),
      name: document.getElementById("name"),
      usernameDisplay: document.getElementById("username-display"),
      bio: document.getElementById("bio"),
      repos: document.getElementById("repos"),
      followers: document.getElementById("followers"),
      following: document.getElementById("following"),
      gists: document.getElementById("gists"),
      company: document.getElementById("company"),
      location: document.getElementById("location"),
      blog: document.getElementById("blog"),
      created: document.getElementById("created"),
      profileLink: document.getElementById("profileLink"),
    };

    this.bindEvents();
  }

  bindEvents() {
    this.elements.searchBtn.addEventListener("click", () => this.searchUser());
    this.elements.input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.searchUser();
    });
    this.elements.input.addEventListener("input", () => this.clearError());
  }

  async searchUser() {
    const username = this.elements.input.value.trim();

    if (!username) {
      this.showError("Please enter a username");
      return;
    }

    this.showLoading();

    try {
      const response = await axios.get(
        `https://api.github.com/users/${username}`
      );
      this.displayUser(response.data);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        this.showError(
          "User not found. Please check the username and try again."
        );
      } else {
        this.showError(
          "An error occurred while fetching user data. Please try again."
        );
      }
      console.error("Error fetching user:", error);
    }
  }

  displayUser(userData) {
    this.hideLoading();
    this.clearError();

    // Update user info
    this.elements.avatar.src = userData.avatar_url;
    this.elements.name.textContent = userData.name || "Name not available";
    this.elements.usernameDisplay.textContent = `@${userData.login}`;
    this.elements.bio.textContent = userData.bio || "No bio available";

    // Update stats
    this.elements.repos.textContent = this.formatNumber(userData.public_repos);
    this.elements.followers.textContent = this.formatNumber(userData.followers);
    this.elements.following.textContent = this.formatNumber(userData.following);
    this.elements.gists.textContent = this.formatNumber(userData.public_gists);

    // Update details
    this.elements.company.textContent = userData.company || "-";
    this.elements.location.textContent = userData.location || "-";

    if (userData.blog) {
      const blogUrl = userData.blog.startsWith("http")
        ? userData.blog
        : `https://${userData.blog}`;
      this.elements.blog.innerHTML = `<a href="${blogUrl}" target="_blank" style="color: #4f46e5; text-decoration: none;">${userData.blog}</a>`;
    } else {
      this.elements.blog.textContent = "-";
    }

    this.elements.created.textContent = new Date(
      userData.created_at
    ).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    this.elements.profileLink.href = userData.html_url;

    this.showUserCard();
  }

  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  }

  showLoading() {
    this.elements.loading.classList.remove("hidden");
    this.elements.userCard.classList.add("hidden");
    this.elements.error.classList.add("hidden");
  }

  hideLoading() {
    this.elements.loading.classList.add("hidden");
  }

  showUserCard() {
    this.elements.userCard.classList.remove("hidden");
  }

  showError(message) {
    this.hideLoading();
    this.elements.error.textContent = message;
    this.elements.error.classList.remove("hidden");
    this.elements.userCard.classList.add("hidden");
  }

  clearError() {
    this.elements.error.classList.add("hidden");
  }
}

// Initialize the app
document.addEventListener("DOMContentLoaded", () => {
  new GitHubUserFinder();
});

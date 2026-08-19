const BASE_URL = 'https://api.github.com';

export const githubApi = {
  async getUserProfile(username) {
    const response = await fetch(`${BASE_URL}/users/${encodeURIComponent(username)}`);
    if (response.status === 404) {
      throw new Error(`GitHub user "${username}" not found.`);
    }
    if (response.status === 403) {
      throw new Error(`GitHub API rate limit exceeded. Please try again in a few minutes.`);
    }
    if (!response.ok) {
      throw new Error(`Failed to fetch GitHub profile (${response.status})`);
    }
    return await response.json();
  },

  async getUserRepos(username, sort = 'updated', perPage = 30) {
    const response = await fetch(
      `${BASE_URL}/users/${encodeURIComponent(username)}/repos?sort=${sort}&per_page=${perPage}`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch user repositories`);
    }
    return await response.json();
  },

  async compareRepos(repo1FullName, repo2FullName) {
    const fetchOne = async (fullName) => {
      const response = await fetch(`${BASE_URL}/repos/${fullName}`);
      if (!response.ok) throw new Error(`Repository "${fullName}" not found.`);
      return await response.json();
    };

    const [repo1, repo2] = await Promise.all([
      fetchOne(repo1FullName),
      fetchOne(repo2FullName)
    ]);

    return { repo1, repo2 };
  }
};

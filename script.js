async function getProfile() {
  const username = document.getElementById("username").value.trim();

  const loading = document.getElementById("loading");
  const error = document.getElementById("error");
  const profile = document.getElementById("profile");
  const repoContainer = document.getElementById("repoContainer");
  const reposList = document.getElementById("reposList");

  if (!username) return alert("Enter username");

  loading.classList.remove("hidden");
  error.classList.add("hidden");
  profile.classList.add("hidden");
  repoContainer.classList.add("hidden");

  try {
    
    const res = await fetch(`https://api.github.com/users/${username}`);
    if (!res.ok) throw new Error();

    const data = await res.json();

    document.getElementById("avatar").src = data.avatar_url;
    document.getElementById("name").textContent = data.name || data.login;
    document.getElementById("login").textContent = "@" + data.login;
    document.getElementById("bio").textContent = data.bio || "No bio";
    document.getElementById("location").textContent = data.location || "";

    document.getElementById("followers").textContent = data.followers;
    document.getElementById("following").textContent = data.following;
    document.getElementById("repos").textContent = data.public_repos;

    profile.classList.remove("hidden");
    profile.style.opacity = 0;
setTimeout(() => {
  profile.style.opacity = 1;
}, 100);

   
    const repoRes = await fetch(`https://api.github.com/users/${username}/repos`);
    const repos = await repoRes.json();

    reposList.innerHTML = "";

    repos.slice(0, 6).forEach(repo => {
      const div = document.createElement("div");
      div.classList.add("repo-card");

      div.innerHTML = `
        <h3>${repo.name}</h3>
        <p>${repo.description || "No description"}</p>
        ⭐ ${repo.stargazers_count}
      `;

      reposList.appendChild(div);
    });

    repoContainer.classList.remove("hidden");

  } catch {
    error.classList.remove("hidden");
  } finally {
    loading.classList.add("hidden");
  }
}
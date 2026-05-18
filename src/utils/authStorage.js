const USERS_KEY = "moodvoyageUsers";
const CURRENT_USER_KEY = "moodvoyageCurrentUserEmail";

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

export function getCurrentUserEmail() {
  return localStorage.getItem(CURRENT_USER_KEY);
}

export function setCurrentUserEmail(email) {
  localStorage.setItem(CURRENT_USER_KEY, normalizeEmail(email));
}

export function getCurrentUser() {
  const currentEmail = getCurrentUserEmail();

  if (!currentEmail) {
    return null;
  }

  return getUsers().find((user) => user.email === currentEmail) || null;
}

export function logoutCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
  localStorage.setItem("moodvoyageLoggedIn", "false");
}

export function getUserFavoritesKey(email) {
  return `moodvoyageFavorites_${normalizeEmail(email)}`;
}

export function getCurrentUserFavorites() {
  const user = getCurrentUser();

  if (!user) {
    return [];
  }

  return JSON.parse(localStorage.getItem(getUserFavoritesKey(user.email))) || [];
}

export function saveCurrentUserFavorites(favorites) {
  const user = getCurrentUser();

  if (!user) {
    return;
  }

  localStorage.setItem(
    getUserFavoritesKey(user.email),
    JSON.stringify(favorites)
  );
}
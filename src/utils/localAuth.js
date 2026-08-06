
const USERS_KEY = "swc_users";
const SESSION_KEY = "swc_logged_in_user";

const getUsers = () => {
  try {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Register a new user in localStorage
export const registerUserLocal = (user) => {
  const users = getUsers();

  const alreadyExists = users.some(
    (u) => u.email.trim().toLowerCase() === user.email.trim().toLowerCase()
  );

  if (alreadyExists) {
    throw new Error("An account with this email already exists.");
  }

  users.push(user);
  saveUsers(users);

  return user;
};

// Validate login credentials against localStorage
export const loginUserLocal = ({ email, password }) => {
  const users = getUsers();

  const matchedUser = users.find(
    (u) =>
      u.email.trim().toLowerCase() === email.trim().toLowerCase() &&
      u.password === password
  );

  if (!matchedUser) {
    throw new Error("Invalid email or password.");
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(matchedUser));

  return matchedUser;
};

// Clear the active session
export const logoutUserLocal = () => {
  localStorage.removeItem(SESSION_KEY);
};

// Get the currently logged in user (if any) - used to keep user
// logged in across page refreshes
export const getCurrentUser = () => {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

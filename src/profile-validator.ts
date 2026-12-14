type Profile = {
  id: number;
  username: string;
  settings?: {
    // Optional: a user can have a settings object with no notifications preference
    notifications?: boolean;
  };
};

let testUser1: Profile = {
  id: 1,
  username: "testuser1",
  settings: {
    notifications: true,
  },
};

let testUser2: Profile = {
  id: 2,
  username: "testuser2",
};

let testUser3: Profile = {
  id: 3,
  username: "testuser3",
  settings: {
    notifications: false,
  },
};

// Has settings, but no notifications value inside them
let testUser4: Profile = {
  id: 4,
  username: "testuser4",
  settings: {},
};

// Returns the user's notifications value, or false when settings or notifications are missing
function isNotified(user: Profile): boolean {
  return user.settings?.notifications ?? false;
}

for (let user of [testUser1, testUser2, testUser3, testUser4]) {
  console.log(`User ${user.username} is notified: ${isNotified(user)}`);
}

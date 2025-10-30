export type User = { id: number; name: string };
export type Post = { id: number; userId: number; title: string };

const users: User[] = [
  { id: 1, name: "Ada Lovelace" },
  { id: 2, name: "Grace Hopper" },
];

const posts: Post[] = [
  { id: 1, userId: 1, title: "The Analytical Engine" },
  { id: 2, userId: 2, title: "COBOL and You" },
];

export function fetchUser(id: number, delay = 500): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.id === id);
      user ? resolve(user) : reject(new Error("User not found"));
    }, delay);
  });
}

export function fetchPostsByUser(userId: number, delay = 600): Promise<Post[]> {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(posts.filter(p => p.userId === userId));
    }, delay);
  });
}

// Exercise 1A – Basic Callbacks

type User = { id: number; name: string };

function getUserWithCallback(
  id: number,
  callback: (error: Error | null, user?: User) => void
) {
  return new Promise(() => {
      setTimeout(() => {
        if (id === 1) {
            callback(null, users.filter(x => x.id === 1));
        } else {
            callback(new Error(`User with id ${id} not found`));
        }
      });
    }, 1000);
}


// Exercise 2A – Converting from Callbacks

function getUserPromise(id: number): Promise<User> {
// TODO: Return a Promise that resolves or rejects after a timeout
return new Promise((resolve, reject) => {
    setTimeout(() => {
      fetchUser(id).then( user => {
          if (user) {
            resolve(user);
          } else {
            reject(new Error(`User with id ${id} not found`))
          }
        }
      )
    }, 1000);
  }
)}

// getUserPromise(2)
//   .then(user => console.log("Got user:", user))
//   .catch(err => console.error("Error:", err.message));

// getUserWithCallback(1, (err, user) => {
//   if (err) console.error("Error:", err.message);
//   else console.log("Got user:", user);
// });
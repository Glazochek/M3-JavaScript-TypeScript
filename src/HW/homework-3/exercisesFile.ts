// Exercise 1B – Callback Hell

import { fetchUser, fetchPostsByUser } from "./fakeApi.js";

function getUserAndPostsCallback(userId, callback) {
  fetchUser(userId)
    .then(user => {
       return fetchPostsByUser(userId)
         .then(posts => {
           callback(null, { user, posts });
         });
     })
     .catch(err => {
       callback(err);
     });
 }


// Exercise 1C – Parallel Callbacks

function getTwoUsersCallback(userId1, userId2, callback) {
  Promise.all([
     fetchUser(userId1), fetchUser(userId2)
   ]).then(users => callback(null, users)).catch(err => callback(err))
}

setTimeout(() => {
  getTwoUsersCallback(1, 2, (err, users) => {
    if (err) return console.error("Error:", err.message);
    console.log("Users:", users?.map(u => u.name));
    console.log();
  })
}, 2000);

 getUserAndPostsCallback(1, (err, result) => {
   if (err) return console.error("Error:", err.message);
   console.log("User:", result?.user.name);
   console.log("Posts:", result?.posts.map(p => p.title));
 });


// Exercise 2B – Promise Chaining (same as callback hell example)

fetchUser(1)
  // TODO: chain to fetchPostsByUser
  .then(user => {
    return fetchPostsByUser(user.id)
  })
  .then(result => console.log(result))
  .catch(error => console.error(error.message));


// Exercise 2C – Promise.all and Race

const userIds = [1, 2];

Promise.all(userIds.map(fetchUser))
  .then(users => console.log("All users:", users.map(u => u.name)))
  .catch(console.error);

Promise.race(userIds.map(fetchUser))
  .then(user => console.log("First user:", user.name))
  .catch(console.error);


// Exercise 3A – Async/Await Refactor

async function getUserAndPosts(userId: number) {
  const user = await fetchUser(userId);
  const posts = await fetchPostsByUser(user.id);
  return { user, posts };
}

(async () => {
  try {
    const result = await getUserAndPosts(1);
    console.log("3A) User:", result.user.name);
    console.log("3A) Posts:", result.posts.map(p => p.title));
  } catch (err) {
    console.error("3A) Error:", (err as Error).message);
  }
})();


// Exercise 3B – Error Handling with Async/Await

async function safeFetch<T>(promise: Promise<T>): Promise<[T | null, Error | null]> {
  // TODO: Return tuple [data, error]
  try {
    const data = await promise;
    return [data, null]
  } catch (error) {
    return [null, error as Error]
  }
}

(async () => {
  const [user, userError] = await safeFetch(fetchUser(99)); // Non-existent user
  if (userError) console.error("3B) Handled Error:", userError.message);
})();


// Exercise 3C – Parallel Async/Await

const userIds = [1, 2];
async function getAllUsers() {
  return await Promise.all(userIds.map(fetchUser));
}
getAllUsers().then(users => console.log("3C) ", users.map(u => u.name)));
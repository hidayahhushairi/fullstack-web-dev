// let promise = fetch("https://jsonplaceholder.typicode.com/users")
   
//     promise
//     .then(res => res.json())
//     .then(users => {

//      users.forEach(user => {
//        console.log(`${user.name} (${user.email})`);
//      });
//    });
// basic structure, ^ ni run console.log before/after dulu, then baru run fetch promise


// bawah ni run by line, keluar before.....> title....> after fetch...
// tak boleh pakai await outside async
// pakai await kena letak "async" before function
// async function getData() {
//     console.log("Before fetch");
//    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
//    const data = await response.json();
//    console.log(data.title);
//    console.log("After fetch");
//  }

// getData();



// Error Handling with try...catch
// async function getPost() {
//    try {
//      const res = await fetch("https://jsonplaceholder.typicode.com/posts/1000");
//      if (!res.ok) throw new Error("Post not found.");
//      const data = await res.json();
//      console.log(data);
//    } catch (err) {
//      console.error("Error fetching post:", err.message);
//    }
// }

// getPost();


// $ sign untuk replace value number
async function checkUser(id) {
   const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
   const user = await res.json();
   
  //  untuk check id tu nama siapa
  //  console.log(user.name);
   if (user.name === "Leanne Graham") {
     console.log("This is our VIP user.");
   } else {
     console.log("Standard user.");
   }
}

checkUser(8);


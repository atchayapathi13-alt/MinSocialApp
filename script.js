let posts = JSON.parse(localStorage.getItem("posts")) || [];

let followers =
parseInt(localStorage.getItem("followers")) || 0;

document.getElementById("followers").innerText =
followers;

function saveProfile(){

let username =
document.getElementById("username").value;

localStorage.setItem("username",username);

document.getElementById("displayUser").innerText =
username;
}

let savedUser =
localStorage.getItem("username");

if(savedUser){
document.getElementById("displayUser").innerText =
savedUser;
}

function createPost(){

let text =
document.getElementById("postText").value;

if(text==="") return;

let post = {
content:text,
likes:0,
comments:[]
};

posts.unshift(post);

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

renderPosts();

document.getElementById("postText").value="";
}

function renderPosts(){

let postArea =
document.getElementById("posts");

postArea.innerHTML="";

posts.forEach((post,index)=>{

let div =
document.createElement("div");

div.classList.add("post");

div.innerHTML=
`
<h3>${post.content}</h3>

<p class="likes">
❤️ ${post.likes}
</p>

<button onclick="likePost(${index})">
Like
</button>

<input
class="comment-input"
id="comment${index}"
placeholder="Add comment">

<button onclick="addComment(${index})">
Comment
</button>

<div>
${post.comments.map(c =>
`<p>💬 ${c}</p>`
).join("")}
</div>
`;

postArea.appendChild(div);

});
}

function likePost(index){

posts[index].likes++;

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

renderPosts();
}

function addComment(index){

let comment =
document.getElementById(
`comment${index}`
).value;

if(comment==="") return;

posts[index].comments.push(comment);

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

renderPosts();
}

function toggleFollow(){

followers++;

localStorage.setItem(
"followers",
followers
);

document.getElementById("followers")
.innerText = followers;
}

document.getElementById("uploadPic")
.addEventListener("change",function(){

let reader = new FileReader();

reader.onload = function(){

localStorage.setItem(
"profilePic",
reader.result
);

document.getElementById("profilePic")
.src = reader.result;
};

reader.readAsDataURL(
this.files[0]
);
});

let savedPic =
localStorage.getItem("profilePic");

if(savedPic){
document.getElementById("profilePic").src =
savedPic;
}

renderPosts();
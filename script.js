function addPost(){

let text =
document.getElementById("postInput").value;

let post =
document.createElement("div");

post.className="post";
post.innerHTML=text;

document.getElementById("posts")
.appendChild(post);

}
const users =[
    {
        "name":"jane",
        "image":"jane.png",
        "gender":"Female"

    },

    {
        "name":"john",
        "image":"john.png",
        "gender":"Male"
    }
]
var curid=0;
function toggleUser(){
    if(curid==0) curid=1;
    else curid=0;
    const userName=document.getElementById("username");
    userName.innerText=users[curid].name;
    const userImage=document.getElementById("userimage");
    userImage.src=users[curid].image;
}
function randomUser(){
    fetch("https://randomuser.me/api")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userGender= document.getElementById("usergender");
        userGender.innerText= data.results[0].gender;
        const userName= document.getElementById("username");
        userName.innerText= data.results[0].name.first+" "+data.results[0].name.last;
        const userImage=document.getElementById("userimage");
        userImage.src=data.results[0].picture.large;
    })
}

// Load profile data
document.addEventListener("DOMContentLoaded", function(){

    let user = JSON.parse(localStorage.getItem("userProfile"));

    if(user){
        document.getElementById("displayName").innerText = user.name;
        document.getElementById("displayEmail").innerText = user.email;

        if(user.image){
            document.getElementById("profileImage").src = user.image;
        }
    }

});

// Enable edit section
function enableEdit(){
    document.getElementById("editSection").style.display = "block";
}

// Save profile
function saveProfile(){

    let name = document.getElementById("nameInput").value;
    let email = document.getElementById("emailInput").value;
    let image = document.getElementById("profileImage").src;

    let user = {
        name: name,
        email: email,
        image: image
    };

    localStorage.setItem("userProfile", JSON.stringify(user));

    document.getElementById("displayName").innerText = name;
    document.getElementById("displayEmail").innerText = email;

    alert("Profile Updated ✅");
    document.getElementById("editSection").style.display = "none";
}

// Image upload preview
document.getElementById("imageUpload").addEventListener("change", function(){

    const reader = new FileReader();

    reader.onload = function(e){
        document.getElementById("profileImage").src = e.target.result;
    }

    reader.readAsDataURL(this.files[0]);

});

// Logout
function logout(){
    localStorage.removeItem("userProfile");
    alert("Logged Out Successfully 👋");
    window.location.href = "login.html";
}

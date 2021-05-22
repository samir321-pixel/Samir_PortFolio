
function check() {
    const url = "http://127.0.0.1:8000/contact_me/send_message/";
    var name = document.getElementById('name').value
    var subject = document.getElementById('subject').value
    var message = document.getElementById('message').value
    var email = document.getElementById('email').value
    const data = {
        "email": document.getElementById('email').value,
        'name': document.getElementById('name').value,
        'message': document.getElementById('message').value,
        'subject': document.getElementById('subject').value
    };
    const other_params = {
        headers: { "content-type": "application/json; charset=UTF-8" },
        body: JSON.stringify(data),
        method: "POST",
        mode: "cors"
    };
    fetch(url, other_params)
        .then(function (response) {
            if (response.ok) {
                console.log(response.json())
                return response.json();
            } else {
                throw new Error("Could not reach the API: " + response.statusText);
            }
        }).then(function (data) {
            document.getElementById("message").innerHTML = data.encoded;
        }).catch(function (error) {
            document.getElementById("message").innerHTML = error.message;
        });
        if (document.getElementById("submit").onsubmit){
            window.location.reload();
        }
        else{
            window.location.reload();
        }
    return true;
    console.log("working", name, subject, email, message)
}

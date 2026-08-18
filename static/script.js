const form=document.getElementById("studentForm");
form.addEventListener("submit",async function(event){
    event.preventDefault();
    const name=document.getElementById("name").value;
    const age=document.getElementById("age").value;
    const course=document.getElementById("course").value;
    const response=await fetch("/register",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            name:name,
            age:age,
            course:course
        })
    } );
    const result=await response.json();
    document.getElementById("message").textContent=
        result.message;
    });

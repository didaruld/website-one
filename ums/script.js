function updateClock()
{
    let now = new Date();

    document.getElementById("clock").innerHTML =
    now.toLocaleTimeString();
}

setInterval(updateClock,1000);

function toggleTheme()
{
    document.body.classList.toggle("dark");
}

document.getElementById("studentForm")
.addEventListener("submit",function(e)
{
    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let password =
    document.getElementById("password").value;

    if(name=="" || email=="" || password=="")
    {
        document.getElementById("message")
        .innerHTML="All fields are required!";
        return;
    }

    let student =
    {
        name:name,
        email:email
    };

    let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

    students.push(student);

    localStorage.setItem(
    "students",
    JSON.stringify(students));

    displayStudents();

    document.getElementById("message")
    .innerHTML="Registration Successful!";

    document.getElementById("studentForm")
    .reset();
});

function displayStudents()
{
    let students =
    JSON.parse(localStorage.getItem("students"))
    || [];

    let list =
    document.getElementById("studentList");

    list.innerHTML="";

    students.forEach(function(student)
    {
        let li =
        document.createElement("li");

        li.innerHTML =
        student.name +
        " - " +
        student.email;

        list.appendChild(li);
    });
}

displayStudents();
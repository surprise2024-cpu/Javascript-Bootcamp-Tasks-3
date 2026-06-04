//fake database
const fakeStudentDB = [
    {id: 1, name: 'John', lastName: 'Smith', email: 'john.smith@example.com', course: 'Computer Science', age: 20},
    {id: 2, name: 'Jane', lastName: 'Doe', email: 'jane.doe@example.com', course: 'Mathematics', age: 22},
    {id: 3, name: 'Mike', lastName: 'Jackson', email: 'mike.jackson@example.com', course: 'Physics', age: 21},
    {id: 4, name: 'Emily', lastName: 'Davis', email: 'emily.davis@example.com', course: 'Biology', age: 20},
    {id: 5, name: 'David', lastName: 'Wilson', email: 'david.wilson@example.com', course: 'Chemistry', age: 23}
];

//synchronous function
function synchronousDemo() {
    const outPutDiv = document.getElementById("output");


    console.log("Step-1 - The function is starting");
    console.log("Step-2 - The function is in action");
    console.log("Step-3 - The function reached the final stage");

    outPutDiv.innerHTML += "<h3>Synchronous Execution Demo: </h3>";

    outPutDiv.innerHTML += "<p>Step-1 - The function is starting</p>";
    outPutDiv.innerHTML += "<p>Step-2 - The function is in action</p>";
    outPutDiv.innerHTML += "<p>Step-3 - The function reached the final stage</p>";

}

//asynchronous function
function asynchronousDemo() {
    setTimeout(() => {

        const outPutDiv = document.getElementById("output");
        outPutDiv.innerHTML = "<h3>Student Records:</h3>";

        let table = "<table border='1' cellpadding='5'><tr><th>ID</th><th>Name</th><th>Last Name</th><th>Email</th><th>Course</th><th>Age</th></tr>";

        fakeStudentDB.forEach(student => {
            table += 
            `<tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.lastName}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>${student.age}</td>
            </tr>`;
        });

        table += "</table>";
        outPutDiv.innerHTML += table;

    }, 3000);
}

//calling the functions
synchronousDemo();
asynchronousDemo();

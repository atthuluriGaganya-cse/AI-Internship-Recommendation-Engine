function generateResults() {

    let skills = document.getElementById("skillsInput").value.toLowerCase();
    let academic = document.getElementById("academicInput").value;
    let location = document.getElementById("locationInput").value;

    let internships = [

        {name: "AI Research Intern", loc:"Delhi", skill:"machine learning"},
        {name: "Web Developer Intern", loc:"Bangalore", skill:"javascript"},
        {name: "Data Science Intern", loc:"Hyderabad", skill:"python"},
        {name: "Android Intern", loc:"Mumbai", skill:"java"},
        {name: "PM Internship Scheme Intern", loc:"Remote", skill:"analysis"},
    ];

    let resultHTML = "";

    internships.forEach(job => {
        if(skills.includes(job.skill) && location === job.loc){
            resultHTML += `<div class="card"><h3>${job.name}</h3>
            <p>Location: ${job.loc}</p>
            <p>Required Skill: ${job.skill}</p></div>`;
        }
    });

    if(resultHTML === "") {
        resultHTML = "<p>No perfect matches found – try different skills or location.</p>";
    }

    document.getElementById("outputBox").innerHTML = resultHTML;
}

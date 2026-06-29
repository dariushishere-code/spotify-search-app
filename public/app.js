async function testBackend(){
    const button = document.getElementById("searchBtn");
const input = document.getElementById("searchInput");
function search() {
    console.log(input.value);
}

button.addEventListener("click", search);

input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        search();
    }
});

    try{

        const response = await fetch("/api/test");

        const data = await response.json();

        document.getElementById("result").innerHTML = `

            <div class="result-card">

                <h2>${data.message}</h2>

                <br>

                <p>Developer : ${data.developer}</p>

                <p>Version : ${data.version}</p>

            </div>

        `;

    }

    catch(error){

        console.error(error);

    }

}

testBackend();
var submitbtn = document.getElementById("submitbtn");
var siteNameInput = document.getElementById("book-marker-name");
var siteUrlInput = document.getElementById("book-marker-url");
var table_content = document.getElementById("table-content");
var modal = new bootstrap.Modal(document.getElementById('staticBackdrop'));
var formControlFocus = document.querySelectorAll(".form-control:focus");
var add_site;
if( localStorage.getItem("sites") !== null){
    add_site = JSON.parse(localStorage.getItem("sites"));
    displayAllSites();
}
else{
    add_site = [];
}
submitbtn.addEventListener("click", function (event) {
    if(siteNameInput.value === "" && siteUrlInput.value === ""){
        modal.show();
        return;
    }
    else if(!validationREGX1() || !validationREGX2()){
        modal.show();
        return;
    }
    else{
        modal.hide();
    }
    function addSite(){
        if (!siteUrlInput.value.startsWith("http://") && !siteUrlInput.value.startsWith("https://")) {
        siteUrlInput.value = "https://" + siteUrlInput.value;
    }
        var site = {
            name: siteNameInput.value,
            url: siteUrlInput.value
        };
        add_site.push(site);
        localStorage.setItem("sites", JSON.stringify(add_site));
        displaySite(site);
        activateDeleteButtons();
        clearForm();
    }
    addSite();
function displaySite(dis_site){
    var result = `<tr>
                        <td>${add_site.length}</td>
                        <td>${dis_site.name}</td>
                        <td class="text-center">
                            <button class="btn btn-visit btn-delete-visit px-3 py-2"> <i class="fa-solid fa-eye ico-btn pe-3"></i><a href="${dis_site.url}" target="_blank">Visit</a></button>
                        </td>
                        <td>
                            <button class="btn btn-delete btn-delete-visit p-2 deleteBtn"> <i class="fa-solid fa-trash ico-btn"></i> Delete</button>
                        </td>
                    </tr>`;
                    table_content.innerHTML+=result;
                    activateDeleteButtons();
}
});
function displayAllSites(){
    var container = "";
    for (let i = 0; i < add_site.length; i++) {
        container += `<tr>
                        <td>${i+1}</td>
                        <td>${add_site[i].name}</td>
                        <td class="text-center">
                            <button class="btn btn-visit btn-delete-visit px-3 py-2"> <i class="fa-solid fa-eye ico-btn pe-3"></i><a href="${ add_site[i].url }" target="_blank">Visit</a></button>
                        </td>
                        <td>
                            <button class="btn btn-delete btn-delete-visit p-2 deleteBtn"> <i class="fa-solid fa-trash ico-btn"></i> Delete</button>
                        </td>
                    </tr>`;
    }
    table_content.innerHTML=container;
    activateDeleteButtons();
}
function activateDeleteButtons() {
    var deleteBtns = document.querySelectorAll(".deleteBtn");
    for (let i = 0; i < deleteBtns.length; i++) {
        deleteBtns[i].addEventListener("click", function() {
            add_site.splice(i, 1);
            localStorage.setItem("sites", JSON.stringify(add_site));
            displayAllSites();
        });
    }
}
activateDeleteButtons();
siteNameInput.addEventListener("input", function(event_regx1) {
    validationREGX1();
});
siteUrlInput.addEventListener("input", function(event_regx2) {
    validationREGX2();
});
function validationREGX1(){
    var regx1 = /^(?!\s)(.*\S)$/;
    if(regx1.test(siteNameInput.value)){
        siteNameInput.classList.add("is-valid");
        siteNameInput.classList.remove("is-invalid");
        return true;
    }
    else{
        siteNameInput.classList.add("is-invalid");
        siteNameInput.classList.remove("is-valid");
        return false;
    }   
}
function validationREGX2(){
    var regx2 = /^(?:(?:https?:\/\/)|(?:www\.))[a-z0-9]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?$/;
    if(regx2.test(siteUrlInput.value)){
        siteUrlInput.classList.add("is-valid");
        siteUrlInput.classList.remove("is-invalid");
        return true;
    }
    else{
        siteUrlInput.classList.add("is-invalid");
        siteUrlInput.classList.remove("is-valid");
        return false;
    }
}
function clearForm(){
    siteNameInput.value = "";
    siteUrlInput.value = "";
    siteNameInput.classList.remove("is-valid");
    siteUrlInput.classList.remove("is-valid");
}
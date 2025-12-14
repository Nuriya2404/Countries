
let elCountryList = document.querySelector(".country-list")
let elCountrySelect = document.querySelector(".country-select")
let elSearchInput = document.querySelector(".search-input")
let elLikeBtn = document.querySelector(".like-btn")
let elSavedBtn = document.querySelector(".saved-btn")
let elModalWrapper = document.querySelector(".modal-wrapper")
let elModalInner =document.querySelector(".modal-inner")

let countries = get("countries") || countriesList

// Storage save start
function set(key, value){
    localStorage.setItem(key, typeof value == "object" ? JSON.stringify(value) : value)
}
function get(key){
    try{
        const result = JSON.parse(localStorage.getItem(key))
        return result
    }
    catch{
        return localStorage.getItem(key)
    }
}
set("countries", countries)
// Storage save end

// Mode start 
function handleModeClick(){
    document.body.classList.toggle("dark")
}
// Mode end

// Modal code start
function showModal(active){
    if(active){
        elModalWrapper.classList.remove("scale-[0]")
        elModalWrapper.classList.add("scale-[1]")
    }
    else{
        elModalWrapper.classList.add("scale-[0]")
        elModalWrapper.classList.remove("scale-[1]")
    }
}
elModalWrapper.addEventListener("click", (e) => {
    if (!elModalInner.contains(e.target)){
        showModal(false);
    }
});
// Modal code end

// Format population start
function formatPopulation(value){
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
// Format population end

// Select part start 
function renderSelectOptions(arr, list) {
    list.innerHTML = null
    let countryRes = arr.reduce((prevValue, item) => {
        if (!prevValue.includes(item.region)) {
            prevValue.push(item.region)
        }
        return prevValue
    }, ["all"])
    countryRes.forEach(item => {
        let elOption = document.createElement("option")
        elOption.textContent = item.toLowerCase()
        list.appendChild(elOption)
    });
}
renderSelectOptions(countries, elCountrySelect)

elCountrySelect.addEventListener("change", (evt) => {
    if (evt.target.value == "all") {
        renderCountries(countries, elCountryList)
    }
    else {
        const selecedList = countries.filter(item => item.region.toLowerCase() == evt.target.value)
        renderCountries(selecedList, elCountryList)
    }
})
// Select part end

// Render Countries start
function renderCountries(arr, list) {
    list.innerHTML = null
    arr.forEach(item => {
        let elItem = document.createElement("li")
        elItem.className = "w-[300px] border-[1px] rounded-md bg-slate-400 overflow-hidden country-item"
        elItem.innerHTML = `
            <img class="w-[300px] h-[200px]" src="${item.img}" alt="Flag" width="300" height="200">
            <div class="p-5 w-[300px] rounded-md bg-white overflow-hidden shadow-lg hover:shadow-xl  transition duration-300">
                <p class="text-[20px] font-bold text-gray-800">Country: ${item.name}</p>
                <p class="text-sm text-gray-700">Capital: ${item.capital}</p>
                <p class="text-sm text-gray-700">Population: ${item.population}</p>
                <p class="text-sm text-gray-700">Region: ${item.region}</p>
            <div>
            <div class="p-2 flex justify-between">
                <button onclick= "handleLikeBtnClick(${item.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-heart-fill" viewBox="0 0 16 16">
                    <path fill="${item.active ? 'red' : '#ccc'}" fill-rule="evenodd" d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"/>
                    </svg>
                </button>
                <button onclick="handleSavedBtnClick(${item.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-bookmark-fill" viewBox="0 0 16 16">
                    <path fill="${item.saved ? 'gray-100' : '#ccc'}" fill-rule="evenodd" d="M2 2v13.5a.5.5 0 0 0 .74.439L8 13.069l5.26 2.87A.5.5 0 0 0 14 15.5V2a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2"/>
                    </svg>
                </button>
                <button onclick="handleMoreBtnClick(${item.id})"><img src="./images/more.svg" alt="More" width="25" height="25"></button>
                <button onclick="handleUpdateCountry(${item.id})"><img src="./images/update.svg" alt="Update" width="25" height="25"</button>
                <button onclick="handleDeleteBtnClick(${item.id})"><img src="./images/delete.svg" alt="Delete" width="25" height="25"</button>
            </div>
    `
        list.appendChild(elItem)
    })
    elLikeBtn.children[0].textContent = countries.filter(item => item.active).length
    elSavedBtn.children[0].textContent = countries.filter(item => item.saved).length
}
renderCountries(countries, elCountryList)
// Render Countries end

// Search part start 
elSearchInput.addEventListener("input", (evt) => {
    const searchedList = countries.filter(item => item.name.toLowerCase().includes(evt.target.value.toLowerCase()) || item.capital.toLowerCase().includes(evt.target.value.toLowerCase()))
    renderCountries(searchedList, elCountryList)
})
// Search part end

// Like part start
function handleLikeBtnClick(id) {
    const finededObj = countries.find(item => item.id == id)
    finededObj.active = !finededObj.active
    renderCountries(countries, elCountryList)
    set("countries", countries)
}
elLikeBtn.addEventListener("click", () => {
    const likeList =countries.filter(item => item.active)
    renderCountries(likeList, elCountryList)
})
// Like part end

// More part start
function handleMoreBtnClick(id){
    const moreDate = countries.find(item => item.id == id)
    showModal(true)
    elModalInner.innerHTML = `
        <div class="flex justify-between">
             <img class="w-[300px] h-[200px]" src="${moreDate.img}" alt="Flag" width="300" height="200">
            <div class="p-5 w-[300px] rounded-md bg-white overflow-hidden shadow-lg hover:shadow-xl  transition duration-300">
                <p class="text-[20px] font-bold text-gray-800">Country: ${moreDate.name}</p>
                <p class="text-sm text-gray-700">Capital: ${moreDate.capital}</p>
                <p class="text-sm text-gray-700">Population: ${moreDate.population}</p>
                <p class="text-sm text-gray-700">Region: ${moreDate.region}</p>
            <div>
        </div>
    `
}
// More part end

// Delete part start
function handleDeleteBtnClick(id){
    showModal(true)
    elModalInner.classList.remove("h-[300px]")
    elModalInner.classList.add("h-[150px]")
    elModalInner.innerHTML = `
          <div class="text-center">
               <h2 class="font-bold text-[25px] mb-[20px]">Are you sure to Delete!</h2>
               <div>
                   <button onclick="handleCancelModal()" class="w-[45%] p-2 rounded-md bg-green-600 font-bold text-white">Cancel</button>
                   <button onclick="handleSureDelete(${id})" class="w-[45%] p-2 rounded-md bg-green-600 font-bold text-white">Delete</button>
               </div>
          </div>
    `
}
function handleCancelModal(){
    showModal()
}
function handleSureDelete(id){
    const deleteIndex = countries.findIndex(item => item.id == id)
    countries.splice(deleteIndex, 1)
    renderCountries(countries, elCountryList)
    set("countries", countries)
    showModal()
}
// Delete part end

// Create part start
function handleCreateCountry(){
    showModal(true)
    elModalInner.innerHTML = `
       <form class="text-center create-form" autocomplete="off">
           <div class="flex justify-between">
               <div class="w-[49%] space-y-[20px]">
                   <input name="img" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter flag link"/>
                   <input name="name" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country name"/>
                   <input name="capital" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country capital"/>
               </div>
               <div class="w-[49%] space-y-[20px]">
                    <input name="population" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country population"/>
                    <input name="region" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country region"/>
               </div>
           </div>
           <button type="submit" class="relative w-[60%] mt-[30px] p-2 rounded-md bg-green-600 text-white font-bold">Create</button>
       </form>
    `
    let elCreateForm = document.querySelector(".create-form")
    elCreateForm.addEventListener("submit", (evt) => {
        evt.preventDefault()
        const date = {
            id: countries[countries.length - 1].id ? countries[countries.length - 1].id + 1 : 1,
            img: evt.target.img.value,
            name: evt.target.name.value,
            population: formatPopulation(evt.target.population.value),
            region: evt.target.region.value,
            capital: evt.target.capital.value,
            active: false,
            saved: false
        }
        elCreateForm.children[1].innerHTML = `
              <img class="scale-[1.2] w-[30px] h-[30px] bsolute mx-auto" src="./images/loading.png" alt="Loading img" width"30" height="30"/>
        `
        setTimeout(() => {
            countries.push(date)
            renderCountries(countries, elCountryList)
            renderSelectOptions(countries, elCountrySelect)
            set("countries", countries)
            showModal()
        }, 1000)
    })
}
// Create part end

// Update part start
function handleUpdateCountry(id){
    showModal(true)
    const updateData = countries.find(item => item.id == id)
    elModalInner.innerHTML = `
        <form class="text-center update-form" autocomplete="off">
           <div class="flex justify-between">
               <div class="w-[49%] space-y-[20px]">
                   <input value="${updateData.img}" name="img" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter flag link"/>
                   <input value="${updateData.name}" name="name" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country name"/>
                   <input value="${updateData.capital}" name="capital" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country capital"/>
               </div>
               <div class="w-[49%] space-y-[20px]">
                    <input value="${updateData.population}" name="population" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country population"/>
                    <input value="${updateData.region}" name="region" class="w-full p-2 rounded-md border-[2px] border-slate-500" type="text" placeholder="Enter country region"/>
               </div>
           </div>
           <button type="submit" class="w-[60%] mt-[30px] p-2 rounded-md bg-green-600 text-white font-bold">Update</button>
       </form>
    `
    let elUpdateForm = document.querySelector(".update-form")
    elUpdateForm.addEventListener("submit", (evt) => {
        evt.preventDefault()

        updateData.img = evt.target.img.value
        updateData.name = evt.target.name.value
        updateData.capital = evt.target.capital.value
        updateData.population = evt.target.population.value
        updateData.region = evt.target.region.value

        elUpdateForm.children[1].innerHTML = `
               <img class="scale-[2] mx-auto" src="./images/loading.png" alt="Loading img" width="30" height="30"/>
        `
        setTimeout(() => {
            renderCountries(countries,elCountryList)
            set("countries", countries)
            showModal()
        }, 1000)
    })
}
// Update part end

// Save part start
function handleSavedBtnClick(id) {
    const finededObj = countries.find(item => item.id == id);
    finededObj.saved = !finededObj.saved;
    renderCountries(countries, elCountryList);
}
// Save part end

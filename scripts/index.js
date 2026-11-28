const loadLession = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLesson(data.data));
}

const showSpinner = () => {
  document.getElementById('spinner').classList.remove('hidden')
}
const hideSpinner = () => {
  document.getElementById('spinner').classList.add('hidden')
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const removeActive = () => {
 const removeBtn = document.querySelectorAll('.active-btn')
 removeBtn.forEach((btn) => btn.classList.remove('active'))
}

const handleWord = (id) => {
    const url = (`https://openapi.programming-hero.com/api/level/${id}`)

    showSpinner()

    fetch(url)
    .then(res => res.json())

    .then(items => {
        removeActive()
        const clickBtn = document.getElementById(`lession-btn-${id}`)
        clickBtn.classList.add('active');
        displayWord(items.data);
    })
    .finally(() => {
      hideSpinner()
    })
}

const loadWordDetails = async (id) => {
    const url = `https://openapi.programming-hero.com/api/word/${id}`;
    const res = await fetch(url)
    const details = await res.json();
    displayDetailsWord(details.data);
}


const displayDetailsWord = (word) => {

    const synonymsHTML = word.synonyms.map(synonym => {
        return `
            <span class="bg-blue-50 border border-blue-100 rounded-md px-3 py-2">
                ${synonym}
            </span>
        `;
    }).join('');


    const detailsContainer = document.getElementById('details-container')
    detailsContainer.innerHTML = `
        <div class="modal-info space-y-5 border border-blue-100 rounded-lg p-4">

        <!-- Word -->
        <h2 class="text-2xl font-bold text-black">
          ${word.word} (${word.pronunciation})
        </h2>

        <!-- Meaning -->
        <div>
          <h3 class="text-lg font-bold text-black mb-2">
            ${word.meaning}
          </h3>

          <p class="text-lg text-gray-800">
            ${word.sentence}
          </p>
        </div>

        <!-- Example -->
        <div>
          <h3 class="text-lg font-bold text-black mb-2">
            ${word.partsOfSpeech}
          </h3>

          <p class="text-gray-700">
            The kids were eager to open their gifts.
          </p>
        </div>

        <!-- Synonyms -->
        <div>
          <h3 class="text-lg font-bold text-black mb-3">
            সমার্থক শব্দ গুলো
          </h3>

          <div class="flex flex-wrap gap-3">

            ${synonymsHTML}

          </div>
        </div>

      </div>
    `
    document.getElementById('word_modal').showModal();
}


const displayWord = (words) => {
    const wordContainer = document.getElementById('word-container');
    wordContainer.innerHTML = '';

    words.forEach(word => {
        console.log(word);
        const newCard = document.createElement('div');
        newCard.innerHTML = `
        <div class="text-center space-y-3 bg-white py-10 px-5 rounded-md shadow-md">
            <h2 class="font-bold text-3xl">${word.word}</h2>
            <h4 class="text-lg">Meaning /Pronounciation</h4>
            <p class=" text-[#18181B] text-2xl font-semibold font-bangla">${word.meaning} / ${word.pronunciation}</p>
            <div class="flex justify-between items-center">
                <button onClick="loadWordDetails(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button onClick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume"></i></button>
            </div>
        </div>
        `
        wordContainer.append(newCard)
    });

}

const displayLesson = (lessons) => {
    
    const lessonBtn = document.getElementById('vocabularies-container')
    lessonBtn.innerHTML = '';
    
    for(const lesson of lessons){

        const createElement = document.createElement('div');
        createElement.innerHTML = `
        <button id="lession-btn-${lesson.level_no}" onClick="handleWord(${lesson.level_no})" class="active-btn btn btn-outline btn-primary">
            <i class="fa-solid fa-book"></i> Learn - ${lesson.level_no}
        </button>
        `
        lessonBtn.append(createElement);
    }
}

loadLession();

const searchContainer = document.getElementById('search-btn').addEventListener('click', () => {
  removeActive()
  const searchInput = document.getElementById('search-input');
  const searchValue = searchInput.value.trim().toLowerCase();

  showSpinner()


  fetch('https://openapi.programming-hero.com/api/words/all')
  .then(res => res.json())
  .then(data => {
    const allData = data.data;

    const filterData = allData.filter(word => word.word.toLowerCase().includes(searchValue));
    displayWord(filterData)
  })

  .finally(() => {
    hideSpinner()
  })

})

// ======= Hero Input Funtionality ===========


const heroBtn = document.getElementById('hero-btn');

heroBtn.addEventListener('click', () => {
  const inputName = document.getElementById('hero-input-name');
  const inputPassword = document.getElementById('hero-input-password');

  const nameValue = inputName.value.trim();
  const passwordValue = inputPassword.value.trim();

  // Validate Name
  if (nameValue === '' && passwordValue === '') {
    alert('Please enter your name and password.');
    inputName.focus();
    return;
  }

  if (nameValue === '') {
    alert('Please enter your name.');
    inputName.focus();
    return;
  }

  // Validate Password
  if (passwordValue === '') {
    alert('Please enter your password.');
    inputPassword.focus();
    return;
  }

  // Success
  alert('Your English learning journey starts now!');
});

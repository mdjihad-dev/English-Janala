const loadLession = () => {
    fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(data => displayLesson(data.data));
}

const handleWord = (id) => {
    const url = (`https://openapi.programming-hero.com/api/level/${id}`)
    fetch(url)
    .then(res => res.json())
    .then(items => displayWord(items.data));
};

// {
//     "id": 33,
//     "level": 3,
//     "word": "Calm",
//     "meaning": "শান্ত",
//     "pronunciation": "কাম"
// }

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
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-circle-info"></i></button>
                <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume"></i></button>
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

        const createItems = document.createElement('div');
        createItems.innerHTML = `
        <button onClick="handleWord(${lesson.level_no})" class="btn btn-outline btn-primary">
            <i class="fa-solid fa-book"></i> Learn - ${lesson.level_no}
        </button>
        
        `
        lessonBtn.append(createItems);
    }
}
loadLession();
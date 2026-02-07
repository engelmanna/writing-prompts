import { getRandomPrompt }from './prompts.js';


document.addEventListener("DOMContentLoaded",async (e)=>{
    const promptbox = document.querySelector('#prompt');
    const btn = document.querySelector('.button');

    btn.addEventListener("click",async (e)=>{
        e.preventDefault();
        const prompt = getRandomPrompt();
        promptbox.innerHTML = '';
        let strArray = prompt.split(' ');

        for(const s of strArray)
        {
            const p = document.createElement('span');
            p.className = 'word';
            p.innerText = s+' ';
            promptbox.appendChild(p);
            await new Promise((res)=>{setTimeout(res,80)});
        }
    });

    
});


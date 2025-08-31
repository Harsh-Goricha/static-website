const facts = [
    "GitHub was not created by Linus Torvalds, the creator of Git. It was founded by Tom Preston-Werner, Chris Wanstrath, and P.J. Hyett.",
    "GitHub was acquired by Microsoft in 2018 for $7.5 billion.",
    "The name 'Git' is a British slang term for a silly or contemptible person. Linus Torvalds, the creator of Git, described the system as 'an intellectual property troll.'",
    "The GitHub mascot is a feline-octopus hybrid named the Octocat.",
    "The most starred repository on GitHub is currently 'freeCodeCamp', a platform for learning to code for free.",
    "A 'fork' on GitHub is a copy of a repository. It allows you to freely experiment with changes without affecting the original project.",
    "The first-ever Git commit was on April 7, 2005. Linus Torvalds used it to manage the Linux kernel development.",
    "GitHub has more than 100 million developers and over 420 million repositories.",
    "Many major companies, including Google, Microsoft, and Facebook, use GitHub to host their open-source projects.",
    "GitHub Pages allows you to host a static website directly from a GitHub repository for free."
];

const jokes = [
  "Why did Git always look so calm ? Because it had great version control.",
  "I tried to tell a Git joke… but I had to revert the commit.",
  "Why don’t Git users panic ? Because they can always revert history.",
  "GitHub developers never get lost, they just checkout the right branch.",
  "Why did the commit go to therapy? Too many unresolved conflicts.",
  "Git is like a time machine, but only for your code.",
  "Why do GitHub projects never get lonely? They always have forks.",
  "What’s a developer’s favorite exercise? Push and pull requests.",
  "Why did the developer use Git in space? To keep track of rocket versions.",
  "When code argues on GitHub, it turns into a merge conflict."
];


let totalFacts = facts.length
let currentFacts = 0
let category = "facts";

let displayFact = document.getElementById('displayFact')
let nextBtn = document.getElementById('next')
let prevBtn = document.getElementById('previous')
let select = document.getElementById('category')
let title = document.getElementById('title')

displayFact.textContent = "# " + facts[0];

select.addEventListener('change', function () {
    category = this.value

    if (category == "facts")
    {
        title.textContent = "Facts"
        displayFact.textContent = "# " + facts[0];
        currentFacts = 0;
    }
    else
    {
        title.textContent = "Jokes"
        displayFact.textContent = "# " + jokes[0];
        currentFacts = 0;
    }
});

function nextFact() {
    const data = category === "facts" ? facts : jokes;
    if (currentFacts < (totalFacts - 1)) {
        currentFacts++;
        displayFact.textContent = '# ' + data[currentFacts]
    }
}

function previousFact() {
    const data = category === "facts" ? facts : jokes;
    if (currentFacts > 0) {
        currentFacts--;
        displayFact.textContent = '# ' + data[currentFacts];
    }
}
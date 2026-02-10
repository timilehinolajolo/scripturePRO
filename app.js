        const quizData = [
            {
                question: "In Judges, which judge made a tragic vow that resulted in the sacrifice of his own daughter?",
                options: ["Gideon", "Jephthah", "Samson", "Barak"],
                correct: 1
            },
            {
                question: "Which New Testament figure was a Pharisee of the tribe of Benjamin and studied under Gamaliel?",
                options: ["Stephen", "Peter", "Paul", "Barnabas"],
                correct: 2
            },
            {
                question: "What was the name of the bronze serpent Moses made, which King Hezekiah later destroyed?",
                options: ["Nehushtan", "Leviathan", "Behemoth", "Azazel"],
                correct: 0
            },
            {
                question: "In Revelation, which church is described as 'lukewarm'—neither hot nor cold?",
                options: ["Ephesus", "Smyrna", "Laodicea", "Sardis"],
                correct: 2
            },
            {
                question: "Who was the only female Judge of Israel mentioned in the Bible?",
                options: ["Deborah", "Jael", "Esther", "Ruth"],
                correct: 0
            },
            {
                question: "Which King of Judah was struck with leprosy because he attempted to burn incense in the Temple?",
                options: ["Josiah", "Uzziah", "Hezekiah", "Manasseh"],
                correct: 1
            },
            {
                question: "According to John, what was the name of the pool in Jerusalem surrounded by five covered colonnades?",
                options: ["Siloam", "Gihon", "Bethesda", "Solomon's Pool"],
                correct: 2
            },
            {
                question: "Who was the High Priest who presided over the trial of Jesus?",
                options: ["Annas", "Caiaphas", "Gamaliel", "Nicodemus"],
                correct: 1
            },
            {
                question: "Which Syrian commander was healed of leprosy by washing in the Jordan River seven times?",
                options: ["Naaman", "Hazael", "Ben-Hadad", "Sennacherib"],
                correct: 0
            },
            {
                question: "Where did Jacob wrestle with a man until daybreak and receive a new name?",
                options: ["Bethel", "Peniel", "Shechem", "Mahanaim"],
                correct: 1
            }
        ];

        let currentIdx = 0;
        let score = 0;
        let isLocked = false;

        const container = document.getElementById('quiz-container');
        const resultScreen = document.getElementById('result-screen');
        const questionText = document.getElementById('question-text');
        const optionsGrid = document.getElementById('options-grid');
        const currentCount = document.getElementById('current-count');
        const progressBar = document.getElementById('progress-bar');
        const nextBtn = document.getElementById('next-btn');
        const questionCard = document.getElementById('question-card');

        loadQuestion();

        function loadQuestion() {
            isLocked = false;
            const data = quizData[currentIdx];

            currentCount.innerText = (currentIdx + 1).toString().padStart(2, '0');
            progressBar.style.width = `${((currentIdx) / quizData.length) * 100}%`;

            questionText.style.opacity = 0;
            setTimeout(() => {
                questionText.innerText = data.question;
                questionText.style.transition = "opacity 0.5s ease";
                questionText.style.opacity = 1;
            }, 200);

            optionsGrid.innerHTML = '';
            nextBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
            nextBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-4');

            data.options.forEach((opt, index) => {
                const btn = document.createElement('button');
                btn.className = `group w-full text-left p-5 rounded-2xl border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:border-zinc-600 hover:bg-zinc-800 hover:text-white transition-all duration-300 ease-out flex items-center relative overflow-hidden`;
                
                btn.style.opacity = '0';
                btn.style.transform = 'translateY(15px)';
                
                btn.innerHTML = `
                    <div class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span class="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center text-sm mr-5 font-mono group-hover:border-white group-hover:bg-white group-hover:text-black transition-all duration-300 z-10">${String.fromCharCode(65 + index)}</span>
                    <span class="text-lg font-light tracking-wide z-10">${opt}</span>
                `;

                btn.onclick = () => checkAnswer(index, btn);
                optionsGrid.appendChild(btn);

                setTimeout(() => {
                    btn.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
                    btn.style.opacity = "1";
                    btn.style.transform = "translateY(0)";
                }, 100 + (index * 70));
            });
        }

        function checkAnswer(selectedIdx, btn) {
            if (isLocked) return;
            isLocked = true;

            const correctIdx = quizData[currentIdx].correct;
            const allBtns = optionsGrid.querySelectorAll('button');

            if (selectedIdx === correctIdx) {
                score++;
                btn.className = `w-full text-left p-5 rounded-2xl border border-white bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.4)] flex items-center transform scale-[1.02] z-20 transition-all duration-300`;
                btn.querySelector('span:nth-child(2)').className = "w-10 h-10 rounded-full bg-black text-white flex items-center justify-center text-sm mr-5 font-mono font-bold z-10";
            } else {
                questionCard.classList.add('animate-shake');
                setTimeout(() => questionCard.classList.remove('animate-shake'), 500);

                btn.className = `w-full text-left p-5 rounded-2xl border border-red-500/50 bg-red-500/10 text-red-200 flex items-center transition-all duration-300`;
                btn.querySelector('span:nth-child(2)').className = "w-10 h-10 rounded-full border border-red-500 text-red-500 flex items-center justify-center text-sm mr-5 font-mono z-10";

                const correctBtn = allBtns[correctIdx];
                correctBtn.className = `w-full text-left p-5 rounded-2xl border border-zinc-500 bg-zinc-800 text-zinc-300 flex items-center opacity-80`;
            }
            allBtns.forEach((b, i) => {
                if (i !== selectedIdx && i !== correctIdx) {
                    b.style.opacity = "0.3";
                    b.style.transform = "scale(0.98)";
                }
            });

            nextBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-4');
            nextBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');

            if (currentIdx === quizData.length - 1) {
                nextBtn.innerText = "Finish Results";
            }
        }

        nextBtn.onclick = () => {
            currentIdx++;
            if (currentIdx < quizData.length) {
                loadQuestion();
            } else {
                showResults();
            }
        };

        function showResults() {
            container.classList.add('hidden');
            resultScreen.classList.remove('hidden');
            resultScreen.classList.add('animate-fade-up');

            const finalScoreEl = document.getElementById('final-score');
            const finalMsgEl = document.getElementById('final-message');
            
            finalScoreEl.innerText = `${score} / ${quizData.length}`;
            
            if (score === 10) {
                finalMsgEl.innerText = "Perfection. You are a true scholar.";
                finalMsgEl.className = "text-2xl text-white font-light";
            } else if (score >= 7) {
                finalMsgEl.innerText = "Excellent work. You know your scripture.";
                finalMsgEl.className = "text-2xl text-zinc-200 font-light";
            } else {
                finalMsgEl.innerText = "Good effort. Keep studying the Word.";
                finalMsgEl.className = "text-2xl text-zinc-400 font-light";
            }
        }

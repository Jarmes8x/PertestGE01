 const quizData = {
            1: {
                title: "บทที่ 1: ภูมิปัญญาท้องถิ่นและการพัฒนาคุณภาพชีวิต",
                questions: [
                    {
                        question: "ภูมิปัญญาท้องถิ่นหมายถึงข้อใด",
                        options: [
                            "ความรู้ที่ได้จากตำราเรียน",
                            "ความรู้ของชาวบ้านที่สืบทอดต่อกันมา",
                            "ความรู้จากวิชาการสมัยใหม่",
                            "ความเชื่อทางศาสนา",
                            "ความคิดเห็นส่วนบุคคล"
                        ],
                        correct: 1
                    },
                    {
                        question: "ตัวอย่างภูมิปัญญาท้องถิ่นด้านการจัดการสุขภาพ คือ",
                        options: [
                            "การสร้างบ้านเรือน",
                            "การใช้สมุนไพรพื้นบ้านรักษาโรค",
                            "การจัดงานประเพณี",
                            "การใช้เทคโนโลยีสมัยใหม่",
                            "การขุดค้นหาแร่"
                        ],
                        correct: 1
                    },
                    {
                        question: "\"ขมิ้นชัน\" ในภูมิปัญญาท้องถิ่นมีสรรพคุณใดสำคัญ",
                        options: [
                            "ลดความดันโลหิต",
                            "ป้องกันมะเร็งและต้านการอักเสบ",
                            "รักษาโรคหัวใจ",
                            "เพิ่มความจำ",
                            "ลดน้ำหนัก"
                        ],
                        correct: 1
                    },
                    {
                        question: "ประเภทของภูมิปัญญาท้องถิ่นที่เกี่ยวกับการเพาะปลูกและคัดเลือกพันธุ์พืช จัดอยู่ในหมวดใด",
                        options: [
                            "การจัดการสิ่งแวดล้อม",
                            "การจัดการสุขภาพ",
                            "การเกษตรพื้นบ้าน",
                            "เทคโนโลยีพื้นบ้าน",
                            "กฎระเบียบสังคม"
                        ],
                        correct: 2
                    },
                    {
                        question: "ความสำคัญของภูมิปัญญาท้องถิ่นข้อใด \"ไม่ถูกต้อง\"",
                        options: [
                            "ทำให้ชุมชนผ่านพ้นวิกฤติได้",
                            "เป็นรากฐานการพัฒนาความพึ่งพาตนเอง",
                            "ทำให้สูญเสียวัฒนธรรมท้องถิ่น",
                            "เป็นองค์ความรู้ที่มีคุณค่า",
                            "ช่วยให้ดำรงชีวิตกลมกลืนกับธรรมชาติ"
                        ],
                        correct: 2
                    }
                ]
            },
            2: {
                title: "บทที่ 2: ภูมิปัญญากับความเชื่อ วัฒนธรรม และประเพณีอีสาน",
                questions: [
                    {
                        question: "\"ฮีตสิบสอง\" หมายถึงอะไร",
                        options: [
                            "ประเพณีสิบสองเดือน",
                            "กฎระเบียบการทำงาน",
                            "การนับถือสิ่งศักดิ์สิทธิ์",
                            "พิธีกรรมทางไสยศาสตร์",
                            "กฎหมายบ้านเมือง"
                        ],
                        correct: 0
                    },
                    {
                        question: "ฮีตที่ 1 \"บุญเข้ากรรม\" มีความเกี่ยวข้องกับใครโดยตรง",
                        options: [
                            "ชาวบ้านทั่วไป",
                            "พระสงฆ์",
                            "เด็กและเยาวชน",
                            "ผู้สูงอายุ",
                            "แม่โพสพ"
                        ],
                        correct: 1
                    },
                    {
                        question: "ฮีตที่ 2 \"บุญคูณลาน\" เกี่ยวข้องกับสิ่งสำคัญใด",
                        options: [
                            "การบูชาผีปู่ตา",
                            "การทำบุญกับพระภิกษุ",
                            "การทำขวัญข้าว",
                            "การเลี้ยงผีบรรพบุรุษ",
                            "การบนบานขอฝน"
                        ],
                        correct: 2
                    },
                    {
                        question: "ฮีตที่ 3 \"บุญข้าวจี่\" แสดงถึงความเชื่อในเรื่องใด",
                        options: [
                            "การเสียสละแรงงาน",
                            "การถวายอาหารแด่พระสงฆ์",
                            "การสร้างบ้านใหม่",
                            "การขอข้าวอุดมสมบูรณ์",
                            "การเลี้ยงวิญญาณบรรพบุรุษ"
                        ],
                        correct: 1
                    },
                    {
                        question: "ความสำคัญของประเพณีฮีตสิบสองต่อชุมชนคือ",
                        options: [
                            "ทำให้เกิดการแข่งขัน",
                            "ทำให้ชุมชนสามัคคีและช่วยเหลือกัน",
                            "ทำให้คนแยกตัวจากสังคม",
                            "ทำให้ลดการทำบุญ",
                            "ทำให้ความเชื่อสูญหาย"
                        ],
                        correct: 1
                    },
                    {
                        question: "คำว่า \"คอง\" ใน \"ฮีตสิบสอง คองสิบสี่\" หมายถึง",
                        options: [
                            "ข้อห้าม",
                            "กฎหมายบ้านเมือง",
                            "จารีตประเพณีและแนวทางปฏิบัติ",
                            "ความเชื่อทางศาสนา",
                            "เรื่องเล่าโบราณ"
                        ],
                        correct: 2
                    },
                    {
                        question: "หากผู้ใดไม่ปฏิบัติตามฮีตสิบสองจะเกิดผลอย่างไร",
                        options: [
                            "ถูกลงโทษโดยรัฐ",
                            "ไม่ได้รับการช่วยเหลือจากชุมชน",
                            "ถูกปรับเงิน",
                            "ต้องย้ายออกจากหมู่บ้าน",
                            "ไม่มีผลใด ๆ"
                        ],
                        correct: 1
                    },
                    {
                        question: "ประเพณีบุญคูณลานจัดขึ้นในเดือนใด",
                        options: [
                            "เดือนอ้าย",
                            "เดือนยี่",
                            "เดือนสาม",
                            "เดือนสี่",
                            "เดือนหก"
                        ],
                        correct: 1
                    },
                    {
                        question: "จุดเด่นของประเพณีฮีตสิบสองคืออะไร",
                        options: [
                            "การพึ่งพาเทคโนโลยีสมัยใหม่",
                            "การรวมญาติจากต่างถิ่น",
                            "การทำบุญร่วมกันทุกเดือน",
                            "การละเล่นพื้นบ้าน",
                            "การแข่งขันทางศาสนา"
                        ],
                        correct: 2
                    },
                    {
                        question: "ความสัมพันธ์ของภูมิปัญญากับความเชื่อในอีสานสะท้อนให้เห็นว่า",
                        options: [
                            "ความเชื่อเป็นเรื่องที่ไม่สำคัญ",
                            "ภูมิปัญญาและความเชื่อเกื้อหนุนกัน",
                            "วัฒนธรรมไม่เกี่ยวข้องกับภูมิปัญญา",
                            "ภูมิปัญญาเกิดจากการคัดลอกตะวันตก",
                            "ความเชื่อทำให้ชุมชนล้าหลัง"
                        ],
                        correct: 1
                    }
                ]
            },
            3: {
                title: "บทที่ 3: ทรัพยากรธรรมชาติในชุมชน (กายภาพ)",
                questions: [
                    {
                        question: "ประเทศไทยได้รับอิทธิพลจากลมมรสุมหลักกี่ประเภท",
                        options: [
                            "1",
                            "2",
                            "3",
                            "4",
                            "5"
                        ],
                        correct: 1
                    },
                    {
                        question: "ลมมรสุมตะวันตกเฉียงใต้ทำให้ประเทศไทยมีลักษณะอากาศอย่างไร",
                        options: [
                            "หนาวเย็นและแห้งแล้ง",
                            "ฝนตกชุกและมีเมฆมาก",
                            "อากาศร้อนและแล้ง",
                            "ไม่มีการเปลี่ยนแปลง",
                            "เกิดพายุหิมะ"
                        ],
                        correct: 1
                    },
                    {
                        question: "ภูมิอากาศแบบทุ่งหญ้าสะวันนา (Aw) มีลักษณะเด่นคือ",
                        options: [
                            "ฝนตกชุกตลอดปี",
                            "มีฤดูแล้งและฤดูฝนชัดเจน",
                            "อุณหภูมิต่ำตลอดปี",
                            "มีหิมะตกบ่อยครั้ง",
                            "มีเพียงฤดูเดียว"
                        ],
                        correct: 1
                    },
                    {
                        question: "ตัวอย่างภูมิปัญญาท้องถิ่นในการพยากรณ์อากาศคือ",
                        options: [
                            "การใช้เครื่องมือวัดอุณหภูมิ",
                            "การใช้ดาวเทียมตรวจสอบ",
                            "การสังเกตพฤติกรรมมดและท้องฟ้า",
                            "การฟังพยากรณ์จากทีวี",
                            "การใช้เครื่องบินสำรวจ"
                        ],
                        correct: 2
                    },
                    {
                        question: "ความสำคัญของทรัพยากรดินคือข้อใด",
                        options: [
                            "ใช้เป็นที่อยู่อาศัยและเพาะปลูก",
                            "ใช้แทนพลังงานไฟฟ้า",
                            "ใช้แทนเชื้อเพลิงน้ำมัน",
                            "ไม่มีผลต่อชีวิตมนุษย์",
                            "มีแต่โทษต่อการเกษตร"
                        ],
                        correct: 0
                    }
                ]
            }
        };

        let currentChapter = 1;
        let currentQuestion = 0;
        let userAnswers = {};
        let totalScore = 0;
        let totalQuestions = 0;

        // Calculate total questions
        Object.keys(quizData).forEach(chapter => {
            totalQuestions += quizData[chapter].questions.length;
        });

        function showChapter(chapter) {
            currentChapter = chapter;
            currentQuestion = 0;
            
            // Update chapter buttons
            document.querySelectorAll('.chapter-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.chapter-btn')[chapter - 1].classList.add('active');
            
            // Update chapter title
            document.getElementById('chapterTitle').textContent = quizData[chapter].title;
            
            // Load first question of the chapter
            loadQuestion();
            updateProgress();
        }

        function loadQuestion() {
            const chapter = quizData[currentChapter];
            const question = chapter.questions[currentQuestion];
            const questionKey = `${currentChapter}-${currentQuestion}`;
            
            const quizContainer = document.getElementById('quizContainer');
            quizContainer.innerHTML = '';
            
            const questionCard = document.createElement('div');
            questionCard.className = 'quiz-card fade-in';
            
            const questionNumber = (currentChapter - 1) * 5 + currentQuestion + 1;
            
            questionCard.innerHTML = `
                <div class="question-number">คำถามที่ ${questionNumber}</div>
                <div class="question-text">${question.question}</div>
                <div class="options">
                    ${question.options.map((option, index) => `
                        <div class="option" onclick="selectOption(${index})" data-index="${index}">
                            <div class="option-label">${String.fromCharCode(65 + index)}</div>
                            <div>${option}</div>
                        </div>
                    `).join('')}
                </div>
            `;
            
            quizContainer.appendChild(questionCard);
            
            // Show previously selected answer if exists
            if (userAnswers[questionKey] !== undefined) {
                const selectedOption = document.querySelector(`[data-index="${userAnswers[questionKey].selected}"]`);
                if (selectedOption) {
                    selectedOption.classList.add('selected');
                    if (userAnswers[questionKey].checked) {
                        showAnswerFeedback();
                    }
                }
            }
            
            updateControls();
        }

        function selectOption(index) {
            const questionKey = `${currentChapter}-${currentQuestion}`;
            
            // Remove previous selection
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selection to clicked option
            const selectedOption = document.querySelector(`[data-index="${index}"]`);
            selectedOption.classList.add('selected');
            
            // Store answer
            userAnswers[questionKey] = {
                selected: index,
                checked: userAnswers[questionKey]?.checked || false
            };
            
            updateControls();
        }

        function checkAnswer() {
            const questionKey = `${currentChapter}-${currentQuestion}`;
            const answer = userAnswers[questionKey];
            
            if (!answer) return;
            
            const question = quizData[currentChapter].questions[currentQuestion];
            answer.checked = true;
            
            showAnswerFeedback();
            
            // Update score
            if (answer.selected === question.correct) {
                if (!answer.correct) {
                    totalScore++;
                    answer.correct = true;
                }
            }
            
            updateScore();
            updateControls();
        }

        function showAnswerFeedback() {
            const question = quizData[currentChapter].questions[currentQuestion];
            const questionKey = `${currentChapter}-${currentQuestion}`;
            const answer = userAnswers[questionKey];
            
            document.querySelectorAll('.option').forEach((opt, index) => {
                if (index === question.correct) {
                    opt.classList.add('correct');
                } else if (index === answer.selected && answer.selected !== question.correct) {
                    opt.classList.add('incorrect');
                }
            });
        }

        function nextQuestion() {
            if (currentQuestion < quizData[currentChapter].questions.length - 1) {
                currentQuestion++;
                loadQuestion();
            } else if (currentChapter < 3) {
                currentChapter++;
                currentQuestion = 0;
                showChapter(currentChapter);
            }
            updateProgress();
        }

        function previousQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            } else if (currentChapter > 1) {
                currentChapter--;
                currentQuestion = quizData[currentChapter].questions.length - 1;
                showChapter(currentChapter);
            }
            updateProgress();
        }

        function updateControls() {
            const questionKey = `${currentChapter}-${currentQuestion}`;
            const answer = userAnswers[questionKey];
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            const checkBtn = document.getElementById('checkBtn');
            
            // Previous button
            prevBtn.disabled = (currentChapter === 1 && currentQuestion === 0);
            
            // Check button
            if (answer && answer.selected !== undefined && !answer.checked) {
                checkBtn.style.display = 'inline-block';
                nextBtn.style.display = 'none';
            } else {
                checkBtn.style.display = 'none';
                nextBtn.style.display = 'inline-block';
            }
            
            // Next button
            const isLastQuestion = (currentChapter === 3 && currentQuestion === quizData[3].questions.length - 1);
            nextBtn.disabled = isLastQuestion || !answer || !answer.checked;
            nextBtn.textContent = isLastQuestion ? 'จบแล้ว' : 'ถัดไป';
        }

        function updateProgress() {
            const answeredQuestions = Object.keys(userAnswers).filter(key => userAnswers[key].checked).length;
            const progressPercent = (answeredQuestions / totalQuestions) * 100;
            
            document.getElementById('progressFill').style.width = `${progressPercent}%`;
            document.getElementById('progressText').textContent = `${answeredQuestions}/${totalQuestions}`;
        }

        function updateScore() {
            document.getElementById('scoreDisplay').textContent = `คะแนน: ${totalScore}`;
        }

        // Initialize
        showChapter(1);
        updateScore();
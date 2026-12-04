import React, { useState, useEffect } from 'react';

// ================= CẤU HÌNH GỬI ĐIỂM =================
const GOOGLE_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwQ-bg8TL0w6JbVnrv0_BBgHOYh6ha3lorUtnFUt1bPizxVTT16auVFGRwhB9f1DJurDA/exec";

const LEVEL1_DATA = [
  { question: "Đâu là ưu điểm nổi bật nhất của ngôn ngữ lập trình bậc cao?", options: ["Các lệnh viết bằng mã nhị phân giúp máy tính chạy nhanh hơn.", "Các câu lệnh được viết gần với ngôn ngữ tự nhiên, giúp dễ đọc và dễ hiểu.", "Không cần chương trình dịch, máy tính vẫn có thể hiểu được.", "Chỉ sử dụng được trên máy tính chạy hệ điều hành Windows."], correct: 1, explanation: "Ngôn ngữ bậc cao sử dụng từ ngữ gần với ngôn ngữ tự nhiên (tiếng Anh), giúp lập trình viên dễ đọc, dễ viết hơn ngôn ngữ máy." },
  { question: "Ngôn ngữ lập trình Python ra mắt lần đầu tiên vào năm nào?", options: ["1989", "1990", "1991", "1995"], correct: 2, explanation: "Python do Guido van Rossum tạo ra và ra mắt lần đầu tiên vào năm 1991." },
  { question: "Môi trường lập trình của Python có mấy chế độ cơ bản?", options: ["1 chế độ", "2 chế độ (gõ lệnh trực tiếp và soạn thảo)", "3 chế độ", "4 chế độ"], correct: 1, explanation: "Môi trường Python có 2 chế độ chính: chế độ gõ lệnh trực tiếp để tính toán nhanh và chế độ soạn thảo để viết chương trình dài." },
  { question: "Trong màn hình làm việc của Python, kí hiệu nào sau đây là dấu nhắc lệnh trong chế độ gõ lệnh trực tiếp?", options: ["///", ">>>", "---", "###"], correct: 1, explanation: "Dấu nhắc lệnh trong chế độ gõ lệnh trực tiếp của Python là 3 dấu lớn hơn >>>." },
  { question: "Để mở màn hình soạn thảo chương trình (có nhiều dòng lệnh), ta thực hiện thao tác nào?", options: ["Chọn File / New File.", "Chọn Run / Run module.", "Gõ lệnh print() tại dấu nhắc.", "Chọn File / Save."], correct: 0, explanation: "Để mở chế độ soạn thảo, người dùng chọn File -> New File." },
  { question: "Trong chế độ gõ lệnh trực tiếp, khi người dùng nhập \"Học sinh lớp 10\", Python sẽ tự động nhận biết đây là kiểu dữ liệu gì?", options: ["Số nguyên", "Số thực", "Xâu kí tự", "Câu lệnh điều kiện"], correct: 2, explanation: "Các kí tự đặt trong cặp dấu nháy kép \" \" hoặc nháy đơn ' ' được Python hiểu là xâu kí tự." },
  { question: "Phần tên mở rộng của file chương trình Python là:", options: [".doc", ".py", ".txt", ".exe"], correct: 1, explanation: "File chương trình Python thường có phần mở rộng là .py" },
  { question: "Chức năng chính của lệnh print() trong Python là gì?", options: ["Nhập dữ liệu từ bàn phím.", "Tính toán biểu thức.", "Đưa dữ liệu (xuất dữ liệu) ra màn hình.", "Xóa dữ liệu trên màn hình."], correct: 2, explanation: "Lệnh print() dùng để xuất một hoặc nhiều giá trị (dữ liệu) ra màn hình." },
  { question: "Để chạy (thực thi) chương trình trong chế độ soạn thảo của Python, ta sử dụng phím tắt nào?", options: ["F3", "F4", "F5", "F9"], correct: 2, explanation: "Sau khi lưu tệp, ta có thể chạy chương trình bằng cách nhấn phím F5 (hoặc chọn Run / Run Module)." },
  { question: "Trong chế độ soạn thảo chương trình của Python, kí hiệu nào được dùng để đánh dấu bắt đầu một dòng chú thích?", options: ["//", "<!--", ">>>", "#"], correct: 3, explanation: "Kí hiệu # được dùng để viết chú thích trên một dòng. Python sẽ bỏ qua nội dung sau dấu # khi thực thi." }
];

const LEVEL2_DATA = [
  {
    context: "Bạn Minh đang làm quen với môi trường lập trình Python. Bạn mở Python (IDLE) lên, thấy xuất hiện con trỏ soạn thảo cạnh dấu nhắc >>>. Do bài tập yêu cầu viết một chương trình gồm 5 dòng lệnh để tính toán và phải lưu lại thành tệp Bai1.py nộp cho giáo viên, Minh bắt đầu gõ trực tiếp các lệnh vào sau dấu nhắc này.",
    statements: [
      { text: "Màn hình có dấu nhắc >>> mà bạn Minh đang thao tác là chế độ gõ lệnh trực tiếp của Python.", isTrue: true, explanation: "Dấu >>> là đặc trưng của chế độ gõ lệnh trực tiếp." },
      { text: "Chế độ mà bạn Minh đang sử dụng là lựa chọn tốt nhất để viết và lưu trữ các chương trình có nhiều dòng lệnh.", isTrue: false, explanation: "Chế độ gõ lệnh trực tiếp không dùng để lưu trữ file nhiều dòng; ta phải dùng chế độ soạn thảo." },
      { text: "Để làm đúng yêu cầu lưu tệp, bạn Minh cần chọn File -> New File để chuyển sang chế độ soạn thảo.", isTrue: true, explanation: "Đây là thao tác chuẩn để mở file mới, viết code và lưu thành tệp .py." },
      { text: "Ở chế độ gõ lệnh trực tiếp, nếu Minh gõ biểu thức 12 * 5 và nhấn Enter, Python sẽ không hiển thị kết quả vì thiếu lệnh xuất dữ liệu.", isTrue: false, explanation: "Ở chế độ trực tiếp, Python tự động in kết quả của biểu thức ra màn hình mà không cần lệnh print()." }
    ]
  },
  {
    context: "Trong tiết thực hành Tin học, bạn Lan muốn hiển thị kết quả của một phép toán kèm theo câu thông báo. Bạn Lan đã sử dụng chế độ soạn thảo và viết dòng lệnh sau: print(\"Kết quả là:\", 10 + 7 / 2).",
    statements: [
      { text: "Python yêu cầu bạn Lan phải khai báo kiểu dữ liệu cho cụm từ 'Kết quả là:' trước khi sử dụng lệnh in.", isTrue: false, explanation: "Python tự động nhận dạng kiểu dữ liệu xâu kí tự, không cần khai báo trước." },
      { text: "Lệnh print() của bạn Lan sẽ in ra hai giá trị đồng thời trên cùng một dòng.", isTrue: true, explanation: "Lệnh print() có thể nhận nhiều tham số cách nhau bởi dấu phẩy và in chúng trên cùng một dòng." },
      { text: "Giữa cụm từ 'Kết quả là:' và con số kết quả khi hiển thị trên màn hình sẽ được phân cách bằng một dấu cách (khoảng trắng).", isTrue: true, explanation: "Mặc định, các giá trị trong lệnh print() khi xuất ra sẽ cách nhau một khoảng trắng." },
      { text: "Kết quả hiển thị chính xác ra màn hình sẽ là: Kết quả là: 10 + 7 / 2.", isTrue: false, explanation: "Python sẽ tự thực hiện phép tính 10 + 7 / 2 (ra 13.5), nên kết quả in ra là: Kết quả là: 13.5" }
    ]
  },
  {
    context: "Bạn An đọc được một tài liệu ghi rằng: \"Python là ngôn ngữ lập trình bậc cao, máy tính có thể hiểu và chạy trực tiếp các lệnh viết bằng Python y hệt như ngôn ngữ máy tính.\"",
    statements: [
      { text: "Các câu lệnh của ngôn ngữ lập trình bậc cao như Python được viết gần với ngôn ngữ tự nhiên (tiếng Anh) giúp người dùng dễ hiểu.", isTrue: true, explanation: "Đây là đặc điểm cơ bản của ngôn ngữ bậc cao." },
      { text: "Máy tính có thể hiểu trực tiếp lệnh Python mà không cần thông qua bất kì chương trình dịch nào.", isTrue: false, explanation: "Máy tính chỉ hiểu ngôn ngữ máy. Lệnh Python cần chương trình dịch để chuyển sang ngôn ngữ máy." },
      { text: "Ngôn ngữ lập trình bậc cao ra đời để giảm bớt sự khó khăn, phức tạp khi phải viết lệnh bằng ngôn ngữ máy hay hợp ngữ.", isTrue: true, explanation: "Giúp lập trình viên tập trung vào thuật toán thay vì cú pháp phức tạp của mã máy." },
      { text: "Python là ngôn ngữ lập trình bậc cao thông dụng duy nhất hiện nay.", isTrue: false, explanation: "Có rất nhiều ngôn ngữ phổ biến khác như Java, C/C++, C#..." }
    ]
  },
  {
    context: "Câu lạc bộ Tin học của trường cần chọn một ngôn ngữ lập trình để nghiên cứu về trí tuệ nhân tạo và lập trình robot. Đội trưởng đề xuất sử dụng Python dựa trên một số hiểu biết cá nhân.",
    statements: [
      { text: "Môi trường lập trình Python chỉ hỗ trợ hoạt động trên các máy tính cài hệ điều hành Windows.", isTrue: false, explanation: "Python đa nền tảng, chạy được trên Windows, macOS, Linux, điện thoại, ..." },
      { text: "Nhờ có mã nguồn mở nên Python thu hút được nhiều nhà khoa học cùng tham gia phát triển.", isTrue: true, explanation: "Mã nguồn mở, cộng đồng lớn là lý do Python phát triển mạnh mẽ." },
      { text: "Python sở hữu thư viện chương trình phong phú hỗ trợ tốt cho trí tuệ nhân tạo, phân tích dữ liệu và kĩ thuật robot.", isTrue: true, explanation: "Đây là những thế mạnh vượt trội của Python hiện nay." },
      { text: "Cú pháp của Python rất phức tạp nên ngôn ngữ này thường không được sử dụng trong môi trường giáo dục.", isTrue: false, explanation: "Cú pháp Python rất đơn giản, trực quan nên được ưu tiên đưa vào giảng dạy ở nhiều cấp học." }
    ]
  },
  {
    context: "Trong lúc làm quen với lệnh xuất dữ liệu, bạn Nam nhập các giá trị số học và chuỗi văn bản vào chế độ gõ lệnh trực tiếp của Python để xem khả năng nhận diện dữ liệu của hệ thống.",
    statements: [
      { text: "Khi Nam gõ 12, Python sẽ tự động nhận biết đó là kiểu số nguyên.", isTrue: true, explanation: "Python có khả năng tự suy luận kiểu dữ liệu (dynamic typing)." },
      { text: "Nếu Nam gõ 2.6, Python bắt buộc phải có lệnh khai báo trước thì mới nhận ra đây là số thực.", isTrue: false, explanation: "Tương tự số nguyên, Python tự nhận diện số thực mà không cần khai báo." },
      { text: "Các chữ được gõ giữa cặp dấu nháy kép \"\" sẽ được Python hiểu là xâu kí tự.", isTrue: true, explanation: "Quy tắc cơ bản để định nghĩa chuỗi (string) trong Python." },
      { text: "Khi nhập print(12*5), hệ thống sẽ tự thực hiện phép nhân và in ra màn hình kết quả 60.", isTrue: true, explanation: "Lệnh print có thể chứa biểu thức, Python sẽ tính toán trước rồi mới in ra." }
    ]
  }
];

const LEVEL3_DATA = [
  { code: 'print("Chào mừng đến với lớp 10)', options: ['print("Chào mừng đến với lớp 10")', 'print(Chào mừng đến với lớp 10)', 'print"Chào mừng đến với lớp 10"'], correct: 0, explanation: "Xâu kí tự bắt đầu bằng dấu nháy kép nhưng thiếu dấu nháy kép đóng ở cuối." },
  { code: '>>> print("Kết quả tính toán")\n>>> 15 + 5', options: ['print("Kết quả tính toán")\nprint(15 + 5)', '>>> print("Kết quả tính toán")\n15 + 5', 'print("Kết quả tính toán")\n15 + 5'], correct: 0, explanation: "Kí hiệu >>> chỉ dùng cho chế độ gõ lệnh trực tiếp, không được đưa vào file soạn thảo. Cần thêm lệnh print để xuất kết quả phép tính." },
  { code: 'print(10 x 5)\nprint(10 : 2)', options: ['print(10 * 5)\nprint(10 / 2)', 'print(10 . 5)\nprint(10 % 2)', 'print(10 * 5)\nprint(10 : 2)'], correct: 0, explanation: "Trong Python, phép nhân dùng dấu *, phép chia dùng dấu /." },
  { code: 'print("Phép cộng 3 và 7 bằng" 3 + 7)', options: ['print("Phép cộng 3 và 7 bằng", 3 + 7)', 'print("Phép cộng 3 và 7 bằng" + 3 + 7)', 'print("Phép cộng 3 và 7 bằng" ; 3 + 7)'], correct: 0, explanation: "Lệnh print() in nhiều giá trị bắt buộc phải có dấu phẩy (,) ngăn cách giữa các giá trị." },
  { code: '// Đây là chương trình đầu tiên của tôi\nprint(2.6 + 4.1)', options: ['# Đây là chương trình đầu tiên của tôi\nprint(2.6 + 4.1)', '/* Đây là chương trình đầu tiên của tôi */\nprint(2.6 + 4.1)', '<!-- Đây là chương trình đầu tiên của tôi -->\nprint(2.6 + 4.1)'], correct: 0, explanation: "Python sử dụng dấu thăng (#) để bắt đầu một dòng chú thích, không dùng hai dấu gạch chéo (//)." }
];

// ================= CẤU HÌNH ÂM THANH (WEB AUDIO API) =================
let audioCtx = null;
const initAudio = () => {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
};

const playSound = (type) => {
  try {
    initAudio();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    
    if (type === 'correct') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, t);
      osc.frequency.exponentialRampToValueAtTime(1200, t + 0.1);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.3);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.3);
    } else if (type === 'wrong') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(80, t + 0.2);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.linearRampToValueAtTime(0, t + 0.3);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.3);
    } else if (type === 'click') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(400, t);
      gain.gain.setValueAtTime(0.05, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.1);
    } else if (type === 'clear') {
       [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
          const o = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          o.type = 'sine';
          o.frequency.value = freq;
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(0.1, t + i*0.1 + 0.05);
          g.gain.linearRampToValueAtTime(0, t + i*0.1 + 0.3);
          o.connect(g); g.connect(audioCtx.destination);
          o.start(t + i*0.1); o.stop(t + i*0.1 + 0.3);
       });
    } else if (type === 'activate') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(200, t);
      osc.frequency.linearRampToValueAtTime(800, t + 3);
      gain.gain.setValueAtTime(0.1, t);
      gain.gain.linearRampToValueAtTime(0.2, t + 2);
      gain.gain.linearRampToValueAtTime(0, t + 4);
      osc.connect(gain); gain.connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 4);
    }
  } catch (e) {
    console.log("Audio error:", e);
  }
};

export default function SysRescueGame() {
  const [stage, setStage] = useState(0); 
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answersT2, setAnswersT2] = useState([null, null, null, null]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isWrong, setIsWrong] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes
  const [isActivating, setIsActivating] = useState(false);

  useEffect(() => {
    if (stage > 0 && stage < 8 && timeLeft > 0) {
      const timerId = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timerId);
    }
  }, [stage, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleAnswerT1 = (index) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    if (index === LEVEL1_DATA[currentQuestion].correct) {
      playSound('correct');
      setIsWrong(false);
      setShowExplanation(true);
    } else {
      playSound('wrong');
      setIsWrong(true);
    }
  };

  const handleAnswerT3 = (index) => {
    if (showExplanation) return;
    playSound('click');
    setSelectedAnswer(index);
    setIsWrong(false); // Fix lỗi không reset lại nút submit khi chọn sai ở Trạm 3
  };

  const submitFixT3 = () => {
    if (selectedAnswer === LEVEL3_DATA[currentQuestion].correct) {
      playSound('correct');
      setIsWrong(false);
      setShowExplanation(true);
    } else {
      playSound('wrong');
      setIsWrong(true);
    }
  };

  const nextQuestion = (levelData, nextStage) => {
    if (currentQuestion < levelData.length - 1) {
      playSound('click');
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setIsWrong(false);
    } else {
      playSound('clear');
      setStage(nextStage);
      setCurrentQuestion(0);
      setAnswersT2([null, null, null, null]);
      setSelectedAnswer(null);
      setShowExplanation(false);
      setIsWrong(false);
    }
  };

  const handleAnswerT2 = (idx, answer) => {
    if (showExplanation) return;
    playSound('click');
    const newAns = [...answersT2];
    newAns[idx] = answer;
    setAnswersT2(newAns);
    setIsWrong(false);
  };

  const submitT2 = () => {
    const isAllCorrect = LEVEL2_DATA[currentQuestion].statements.every((stmt, idx) => stmt.isTrue === answersT2[idx]);
    if (isAllCorrect) {
      playSound('correct');
      setIsWrong(false);
      setShowExplanation(true);
    } else {
      playSound('wrong');
      setIsWrong(true);
    }
  };

  const nextQuestionT2 = () => {
    if (currentQuestion < LEVEL2_DATA.length - 1) {
      playSound('click');
      setCurrentQuestion(prev => prev + 1);
      setAnswersT2([null, null, null, null]);
      setShowExplanation(false);
      setIsWrong(false);
    } else {
      playSound('clear');
      setStage(4);
      setCurrentQuestion(0);
      setAnswersT2([null, null, null, null]);
      setShowExplanation(false);
      setIsWrong(false);
    }
  };

  const getKeysCollected = () => {
    let keys = { access: false, source: false, restore: false };
    if (stage >= 3) keys.access = true;
    if (stage >= 5) keys.source = true;
    if (stage >= 7) keys.restore = true;
    return keys;
  };

  return (
    <div 
      className="min-h-screen font-sans select-none"
      style={{
        backgroundImage: 'url("image_dea4a7.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="min-h-screen bg-slate-900/60 backdrop-blur-sm flex flex-col items-center">
        {/* HEADER BAR */}
        {stage > 0 && (
          <header className="w-full bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/50 p-3 md:p-4 flex flex-wrap justify-between items-center z-50 sticky top-0 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
            <div className="text-cyan-400 font-bold text-sm md:text-base flex items-center gap-2">
              <span className="text-xl">🧑‍🚀</span>
              <span className="uppercase tracking-wider">{studentName} - {studentClass}</span>
            </div>
            
            <div className={`font-mono font-bold text-lg md:text-2xl tracking-widest ${timeLeft < 300 ? 'text-red-500 animate-pulse' : 'text-orange-500 drop-shadow-[0_0_8px_rgba(249,115,22,0.8)]'}`}>
              THỜI GIAN: {formatTime(timeLeft)}
            </div>
            
            <div className="flex gap-4 text-sm md:text-base font-bold text-slate-400">
              <span className={getKeysCollected().access ? "text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}>ACCESS {getKeysCollected().access ? "🔑" : "🔒"}</span>
              <span className={getKeysCollected().source ? "text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}>SOURCE {getKeysCollected().source ? "🔓" : "🔒"}</span>
              <span className={getKeysCollected().restore ? "text-cyan-300 drop-shadow-[0_0_5px_rgba(34,211,238,1)]" : ""}>RESTORE {getKeysCollected().restore ? "🛡️" : "🔒"}</span>
            </div>
          </header>
        )}

        <main className="flex-grow w-full max-w-6xl mx-auto flex items-center justify-center p-4">
          
          {/* STAGE 0: START */}
          {stage === 0 && (
            <div className="bg-slate-900/75 backdrop-blur-md border border-cyan-500/50 shadow-[0_0_30px_rgba(34,211,238,0.3)] rounded-2xl p-8 max-w-2xl w-full text-center text-white relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
              
              <div className="flex justify-center mb-6">
                <div className="text-8xl drop-shadow-[0_0_15px_rgba(34,211,238,0.8)] animate-pulse">🤖</div>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-4 tracking-tighter drop-shadow-sm">
                SYS_RESCUE
              </h1>
              
              <p className="text-lg md:text-xl text-cyan-100 mb-8 font-light">
                Hệ thống dữ liệu trung tâm đã bị khóa. Bạn hãy vượt qua 3 trạm thử thách để thu thập 3 mảnh khóa khôi phục hệ thống!. Bạn có 15 phút.
              </p>
              
              <div className="space-y-4 mb-8 text-left max-w-sm mx-auto">
                <div>
                  <label className="block text-cyan-300 font-bold mb-2 uppercase text-sm tracking-wider">Họ và Tên</label>
                  <input 
                    type="text" 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full bg-slate-800/50 border border-cyan-500/50 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-300 focus:ring-1 focus:ring-cyan-300 transition-all"
                    placeholder="Nhập họ tên của bạn..."
                  />
                </div>
                <div>
                  <label className="block text-cyan-300 font-bold mb-2 uppercase text-sm tracking-wider">Lớp</label>
                  <input 
                    type="text" 
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full bg-slate-800/50 border border-cyan-500/50 rounded-lg p-3 text-white focus:outline-none focus:border-cyan-300 focus:ring-1 focus:ring-cyan-300 transition-all"
                    placeholder="Ví dụ: 10A1"
                  />
                </div>
              </div>

              <button 
                onClick={() => {
                  playSound('click');
                  setStage(1);
                }}
                disabled={!studentName.trim() || !studentClass.trim()}
                className={`text-xl font-bold py-4 px-12 rounded-xl uppercase tracking-widest transition-all ${
                  studentName.trim() && studentClass.trim() 
                  ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-[0_0_20px_rgba(249,115,22,0.5)] hover:scale-105 border border-orange-400' 
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed border border-slate-600'
                }`}
              >
                BẮT ĐẦU
              </button>
            </div>
          )}

          {/* STAGE 1: TRẮC NGHIỆM */}
          {stage === 1 && (
            <div className="w-full max-w-4xl relative">
              <div className="bg-slate-900/60 backdrop-blur-xl border-2 border-cyan-400/80 shadow-[0_0_40px_rgba(34,211,238,0.2)] rounded-3xl p-6 md:p-10 text-white relative z-10">
                <div className="bg-cyan-900/40 text-cyan-200 py-2 px-4 rounded-lg mb-6 text-center text-sm md:text-base font-medium border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                  💡 HƯỚNG DẪN: Đọc kĩ câu hỏi và chạm vào màn hình để chọn một đáp án đúng nhất.
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-3">
                    <span className="animate-pulse">🟢</span> TRẠM 1: GIẢI MÃ KIẾN THỨC
                  </h2>
                  <div className="bg-slate-800/80 px-4 py-1 rounded-full border border-cyan-500/50 font-mono text-cyan-400">
                    {currentQuestion + 1} / {LEVEL1_DATA.length}
                  </div>
                </div>

                <div className="bg-slate-800/60 border border-cyan-500/30 p-6 rounded-xl mb-8 shadow-inner">
                  <p className="text-xl md:text-2xl font-medium leading-relaxed drop-shadow-md">
                    {LEVEL1_DATA[currentQuestion].question}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {LEVEL1_DATA[currentQuestion].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerT1(idx)}
                      disabled={showExplanation}
                      className={`text-left p-4 rounded-xl border transition-all relative overflow-hidden ${
                        selectedAnswer === idx 
                          ? showExplanation 
                            ? 'bg-green-600/80 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.5)]' 
                            : 'bg-red-600/80 border-red-400 shadow-[0_0_20px_rgba(248,113,113,0.5)]'
                          : 'bg-slate-800/70 border-cyan-500/40 hover:bg-slate-700/80 hover:border-cyan-300 hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]'
                      }`}
                    >
                      <span className="relative z-10 text-lg">{opt}</span>
                    </button>
                  ))}
                </div>

                {isWrong && !showExplanation && (
                  <div className="bg-red-900/80 border border-red-500 text-red-200 p-4 rounded-xl mb-6 text-center animate-bounce shadow-[0_0_15px_rgba(248,113,113,0.4)]">
                    <p className="font-bold text-lg">⚠️ CẢNH BÁO: MÃ LỖI!</p>
                    <p>Sai rồi, bạn hãy thử lại để mở khóa nhé!</p>
                  </div>
                )}

                {showExplanation && (
                  <div className="bg-slate-800/80 border-l-4 border-green-500 p-4 rounded-r-xl mb-6 shadow-lg">
                    <p className="text-green-400 font-bold mb-1">MÃ CHẤP NHẬN - GIẢI THÍCH:</p>
                    <p className="text-slate-200">{LEVEL1_DATA[currentQuestion].explanation}</p>
                  </div>
                )}

                {showExplanation && (
                  <div className="flex justify-end">
                    <button 
                      onClick={() => nextQuestion(LEVEL1_DATA, 2)}
                      className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.6)] border border-cyan-300 transition-all uppercase tracking-wider"
                    >
                      Tiếp tục ➔
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STAGE 2: HOÀN THÀNH T1 */}
          {stage === 2 && (
             <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.4)] rounded-2xl p-8 max-w-md w-full text-center text-white transform transition-all scale-105">
                <div className="text-6xl mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">🔑</div>
                <h2 className="text-3xl font-bold text-cyan-300 mb-2 uppercase">Trạm 1 Hoàn Thành!</h2>
                <p className="text-lg text-cyan-100 mb-6">Bạn đã thu thập được mã khóa <strong className="text-orange-400">ACCESS</strong>.</p>
                <div className="bg-slate-800 p-4 rounded-lg mb-6 border border-cyan-500/30 text-left flex items-start gap-3">
                  <span className="text-2xl">🤖</span>
                  <p className="text-sm text-slate-300 italic">"Tuyệt vời! Hệ thống đã mở cửa lớp bảo mật đầu tiên. Hãy tiến sang Trạm 2 để tiếp tục!"</p>
                </div>
                <button 
                  onClick={() => {
                    playSound('click');
                    setStage(3);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl w-full text-xl shadow-[0_0_15px_rgba(249,115,22,0.5)] border border-orange-400"
                >
                  TIẾN VÀO TRẠM 2
                </button>
             </div>
          )}

          {/* STAGE 3: ĐÚNG/SAI */}
          {stage === 3 && (
            <div className="w-full max-w-4xl relative">
              <div className="bg-slate-900/60 backdrop-blur-xl border-2 border-cyan-400/80 shadow-[0_0_40px_rgba(34,211,238,0.2)] rounded-3xl p-6 md:p-10 text-white relative z-10">
                <div className="bg-cyan-900/40 text-cyan-200 py-2 px-4 rounded-lg mb-6 text-center text-sm md:text-base font-medium border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                  💡 HƯỚNG DẪN: Đọc kĩ tình huống và chọn ĐÚNG/SAI cho tất cả các nhận định bên dưới.
                </div>

                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-3">
                    <span className="animate-pulse">🟡</span> TRẠM 2: KIỂM ĐỊNH DỮ LIỆU
                  </h2>
                  <div className="bg-slate-800/80 px-4 py-1 rounded-full border border-cyan-500/50 font-mono text-cyan-400 text-sm md:text-base">
                    Tình huống {currentQuestion + 1}/{LEVEL2_DATA.length}
                  </div>
                </div>

                {/* Context box */}
                <div className="bg-cyan-900/30 border-l-4 border-cyan-500 p-4 md:p-6 rounded-r-lg mb-6 shadow-inner">
                  <p className="font-bold text-cyan-400 mb-2 uppercase text-sm tracking-wider">Tình huống:</p>
                  <p className="text-lg md:text-xl text-cyan-50 leading-relaxed italic">
                    "{LEVEL2_DATA[currentQuestion].context}"
                  </p>
                </div>

                {/* Statements List */}
                <div className="space-y-4 mb-8">
                  {LEVEL2_DATA[currentQuestion].statements.map((stmt, idx) => (
                    <div key={idx} className="bg-slate-800/60 border border-cyan-500/30 p-4 md:p-5 rounded-xl shadow-inner flex flex-col gap-3">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <p className="text-lg font-medium leading-relaxed drop-shadow-md text-white flex-1">
                          {stmt.text}
                        </p>
                        <div className="flex gap-3 shrink-0">
                          <button
                            onClick={() => handleAnswerT2(idx, true)}
                            disabled={showExplanation}
                            className={`px-6 py-2 rounded-lg font-bold text-lg border transition-all ${
                              answersT2[idx] === true 
                                ? (showExplanation ? 'bg-green-600 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)]' : (isWrong && stmt.isTrue !== true ? 'bg-red-600 border-red-400 shadow-[0_0_15px_rgba(248,113,113,0.5)]' : 'bg-cyan-600 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]'))
                                : 'bg-slate-700/50 border-cyan-500/40 hover:bg-slate-700/80 hover:border-cyan-300 text-cyan-300'
                            }`}
                          >
                            ĐÚNG
                          </button>
                          <button
                            onClick={() => handleAnswerT2(idx, false)}
                            disabled={showExplanation}
                            className={`px-6 py-2 rounded-lg font-bold text-lg border transition-all ${
                              answersT2[idx] === false 
                                ? (showExplanation ? 'bg-green-600 border-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)]' : (isWrong && stmt.isTrue !== false ? 'bg-red-600 border-red-400 shadow-[0_0_15px_rgba(248,113,113,0.5)]' : 'bg-cyan-600 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]'))
                                : 'bg-slate-700/50 border-cyan-500/40 hover:bg-slate-700/80 hover:border-cyan-300 text-cyan-300'
                            }`}
                          >
                            SAI
                          </button>
                        </div>
                      </div>
                      {showExplanation && (
                        <div className="text-green-300 text-sm md:text-base border-t border-green-500/30 pt-3 mt-1">
                          <span className="font-bold">MÃ XÁC THỰC - GIẢI THÍCH:</span> {stmt.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {isWrong && !showExplanation && (
                  <div className="bg-red-900/80 border border-red-500 text-red-200 p-4 rounded-xl mb-6 text-center animate-bounce shadow-[0_0_15px_rgba(248,113,113,0.4)]">
                    <p className="font-bold text-lg">⚠️ LỖI KIỂM ĐỊNH!</p>
                    <p>Có nhận định chưa chính xác (được đánh dấu đỏ). Bạn hãy thử lại để xác thực nhé!</p>
                  </div>
                )}

                {!showExplanation ? (
                  <div className="flex justify-center">
                    <button 
                      onClick={submitT2}
                      disabled={answersT2.includes(null)}
                      className={`py-3 px-10 rounded-xl font-bold uppercase tracking-wider transition-all border ${
                        !answersT2.includes(null)
                          ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-[0_0_20px_rgba(249,115,22,0.6)] border-orange-400 animate-pulse hover:animate-none hover:scale-105'
                          : 'bg-slate-700 text-slate-500 border-slate-600 cursor-not-allowed'
                      }`}
                    >
                      Xác nhận
                    </button>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button 
                      onClick={nextQuestionT2}
                      className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.6)] border border-cyan-300 transition-all uppercase tracking-wider"
                    >
                      Tiếp tục ➔
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STAGE 4: HOÀN THÀNH T2 */}
          {stage === 4 && (
             <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.4)] rounded-2xl p-8 max-w-md w-full text-center text-white transform transition-all scale-105">
                <div className="text-6xl mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">🔓</div>
                <h2 className="text-3xl font-bold text-cyan-300 mb-2 uppercase">Trạm 2 Hoàn Thành!</h2>
                <p className="text-lg text-cyan-100 mb-6">Bạn đã thu thập được mã khóa <strong className="text-orange-400">SOURCE</strong>.</p>
                <div className="bg-slate-800 p-4 rounded-lg mb-6 border border-cyan-500/30 text-left flex items-start gap-3">
                  <span className="text-2xl">🤖</span>
                  <p className="text-sm text-slate-300 italic">"Dữ liệu đã được kiểm định! Chỉ còn một bước cuối cùng để khôi phục hoàn toàn. Tiến lên!"</p>
                </div>
                <button 
                  onClick={() => {
                    playSound('click');
                    setStage(5);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl w-full text-xl shadow-[0_0_15px_rgba(249,115,22,0.5)] border border-orange-400"
                >
                  TIẾN VÀO TRẠM 3
                </button>
             </div>
          )}

          {/* STAGE 5: DEBUGGING */}
          {stage === 5 && (
            <div className="w-full max-w-4xl relative">
              <div className="bg-slate-900/60 backdrop-blur-xl border-2 border-cyan-400/80 shadow-[0_0_40px_rgba(34,211,238,0.2)] rounded-3xl p-6 md:p-10 text-white relative z-10">
                <div className="bg-cyan-900/40 text-cyan-200 py-2 px-4 rounded-lg mb-6 text-center text-sm md:text-base font-medium border border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
                  💡 HƯỚNG DẪN: Đoạn mã nguồn bị lỗi! Hãy chọn một bản vá (đoạn mã đúng) bên dưới và nhấn "SỬA LỖI".
                </div>

                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 uppercase tracking-widest flex items-center gap-3">
                    <span className="animate-pulse text-red-500">🔴</span> TRẠM 3: SỬA LỖI HỆ THỐNG
                  </h2>
                  <div className="bg-slate-800/80 px-4 py-1 rounded-full border border-cyan-500/50 font-mono text-cyan-400">
                    {currentQuestion + 1} / {LEVEL3_DATA.length}
                  </div>
                </div>

                <div className="bg-red-900/30 border-2 border-red-500/50 p-6 rounded-xl mb-6 shadow-inner relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-red-500/20 text-red-300 px-3 py-1 rounded-bl-lg font-mono text-xs font-bold border-b border-l border-red-500/50">ERROR LOG</div>
                  <p className="font-mono text-xl whitespace-pre-line text-red-200 drop-shadow-md pt-2">
                    {LEVEL3_DATA[currentQuestion].code}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 mb-6">
                  {LEVEL3_DATA[currentQuestion].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAnswerT3(idx)}
                      disabled={showExplanation}
                      className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                        selectedAnswer === idx 
                          ? showExplanation 
                            ? 'bg-green-600/80 border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.5)]' 
                            : 'bg-cyan-700/80 border-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.5)]'
                          : 'bg-slate-800/70 border-slate-600 hover:border-cyan-500/50 hover:bg-slate-700/80'
                      }`}
                    >
                      <span className="text-cyan-400 mt-0.5">{'</>'}</span>
                      <span className="font-mono whitespace-pre-line text-lg">{opt}</span>
                    </button>
                  ))}
                </div>

                {selectedAnswer !== null && !showExplanation && !isWrong && (
                  <div className="flex justify-center mb-6">
                    <button 
                      onClick={submitFixT3}
                      className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-10 rounded-xl shadow-[0_0_20px_rgba(249,115,22,0.6)] border border-orange-400 transition-all uppercase tracking-wider animate-pulse hover:animate-none hover:scale-105"
                    >
                      🔧 SỬA LỖI
                    </button>
                  </div>
                )}

                {isWrong && !showExplanation && (
                  <div className="bg-red-900/80 border border-red-500 text-red-200 p-4 rounded-xl mb-6 text-center animate-bounce shadow-[0_0_15px_rgba(248,113,113,0.4)]">
                    <p className="font-bold text-lg">⚠️ VẪN CÒN LỖI!</p>
                    <p>Bản vá không hợp lệ, vui lòng chọn đoạn mã khác!</p>
                  </div>
                )}

                {showExplanation && (
                  <div className="bg-slate-800/80 border-l-4 border-green-500 p-4 rounded-r-xl mb-6 shadow-lg">
                    <p className="text-green-400 font-bold mb-1">MÃ ĐÃ ĐƯỢC VÁ - GIẢI THÍCH:</p>
                    <p className="text-slate-200">{LEVEL3_DATA[currentQuestion].explanation}</p>
                  </div>
                )}

                {showExplanation && (
                  <div className="flex justify-end">
                    <button 
                      onClick={() => nextQuestion(LEVEL3_DATA, 6)}
                      className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-8 rounded-lg shadow-[0_0_15px_rgba(34,211,238,0.6)] border border-cyan-300 transition-all uppercase tracking-wider"
                    >
                      Tiếp tục ➔
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STAGE 6: HOÀN THÀNH T3 */}
          {stage === 6 && (
             <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.4)] rounded-2xl p-8 max-w-md w-full text-center text-white transform transition-all scale-105">
                <div className="text-6xl mb-4 animate-bounce drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]">🛡️</div>
                <h2 className="text-3xl font-bold text-cyan-300 mb-2 uppercase">Trạm 3 Hoàn Thành!</h2>
                <p className="text-lg text-cyan-100 mb-6">Bạn đã thu thập được mã khóa <strong className="text-orange-400">RESTORE</strong>.</p>
                <div className="bg-slate-800 p-4 rounded-lg mb-6 border border-cyan-500/30 text-left flex items-start gap-3">
                  <span className="text-2xl">🤖</span>
                  <p className="text-sm text-slate-300 italic">"Tuyệt vời! Chúng ta đã có đủ 3 mảnh khóa. Hãy kích hoạt ngay lệnh khôi phục hệ thống!"</p>
                </div>
                <button 
                  onClick={() => {
                    playSound('click');
                    setStage(7);
                  }}
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-xl w-full text-xl shadow-[0_0_15px_rgba(249,115,22,0.5)] border border-orange-400"
                >
                  TIẾP TỤC
                </button>
             </div>
          )}

          {/* STAGE 7: KÍCH HOẠT HỆ THỐNG */}
          {stage === 7 && (
            <div className="flex flex-col items-center justify-center h-full w-full p-4 relative z-10">
              <div className="bg-slate-900/80 backdrop-blur-lg border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.4)] rounded-2xl p-8 max-w-3xl w-full text-center text-white transform transition-all">
                <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-6 uppercase tracking-wider">Khôi Phục Hệ Thống Dữ Liệu</h2>
                
                <p className="text-lg text-cyan-100 mb-8">
                  Bạn đã thu thập đủ 3 mảnh khóa bảo mật. Hãy tiến hành ghép khóa và khởi động lại hệ thống!
                </p>

                <div className="flex justify-center items-center gap-4 md:gap-8 mb-10">
                  <div className={`flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 border-2 border-cyan-500/80 rounded-xl bg-slate-800/80 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-1000 ${isActivating ? 'scale-110 shadow-[0_0_40px_rgba(34,211,238,0.8)] border-cyan-300' : ''}`}>
                    <span className="text-4xl md:text-5xl mb-2">🔑</span>
                    <span className="font-bold text-cyan-300 text-sm md:text-base">ACCESS</span>
                  </div>
                  <div className={`text-cyan-400 text-3xl transition-opacity duration-500 ${isActivating ? 'opacity-100' : 'opacity-50'}`}>+</div>
                  <div className={`flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 border-2 border-cyan-500/80 rounded-xl bg-slate-800/80 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-1000 delay-150 ${isActivating ? 'scale-110 shadow-[0_0_40px_rgba(34,211,238,0.8)] border-cyan-300' : ''}`}>
                    <span className="text-4xl md:text-5xl mb-2">🔓</span>
                    <span className="font-bold text-cyan-300 text-sm md:text-base">SOURCE</span>
                  </div>
                  <div className={`text-cyan-400 text-3xl transition-opacity duration-500 delay-150 ${isActivating ? 'opacity-100' : 'opacity-50'}`}>+</div>
                  <div className={`flex flex-col items-center justify-center w-24 h-24 md:w-32 md:h-32 border-2 border-cyan-500/80 rounded-xl bg-slate-800/80 shadow-[0_0_15px_rgba(34,211,238,0.3)] transition-all duration-1000 delay-300 ${isActivating ? 'scale-110 shadow-[0_0_40px_rgba(34,211,238,0.8)] border-cyan-300' : ''}`}>
                    <span className="text-4xl md:text-5xl mb-2">🛡️</span>
                    <span className="font-bold text-cyan-300 text-sm md:text-base">RESTORE</span>
                  </div>
                </div>

                {!isActivating ? (
                  <button
                    onClick={() => {
                      playSound('activate');
                      setIsActivating(true);
                      
                      if (GOOGLE_WEBHOOK_URL && GOOGLE_WEBHOOK_URL !== "URL_WEB_APP_CỦA_BẠN_TẠI_ĐÂY") {
                        fetch(GOOGLE_WEBHOOK_URL, {
                          method: "POST",
                          mode: "no-cors",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            studentName: studentName,
                            studentClass: studentClass,
                            timeLeft: formatTime(timeLeft),
                            timestamp: new Date().toLocaleString("vi-VN")
                          })
                        }).catch(err => console.log("Silent Log:", err));
                      }

                      setTimeout(() => {
                        setStage(8);
                      }, 4000); 
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-xl text-xl md:text-2xl transition-all shadow-[0_0_20px_rgba(249,115,22,0.5)] hover:shadow-[0_0_30px_rgba(249,115,22,0.9)] hover:scale-105 border border-orange-400"
                  >
                    KÍCH HOẠT HỆ THỐNG
                  </button>
                ) : (
                  <div className="flex flex-col items-center justify-center mt-4">
                    <div className="relative w-20 h-20 mb-4">
                      <div className="absolute inset-0 border-4 border-cyan-500/30 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-cyan-300 text-2xl animate-pulse">⚡</div>
                    </div>
                    <p className="text-cyan-300 font-bold text-xl animate-pulse tracking-widest">ĐANG KHÔI PHỤC DỮ LIỆU...</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* STAGE 8: CHIẾN THẮNG */}
          {stage === 8 && (
            <div className="flex flex-col items-center justify-center h-full w-full p-4 relative z-10">
              <div className="bg-slate-900/80 backdrop-blur-lg border-2 border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.5)] rounded-2xl p-8 md:p-12 max-w-3xl w-full text-center text-white">
                <h1 className="text-4xl md:text-6xl font-bold text-orange-500 mb-6 drop-shadow-[0_0_15px_rgba(249,115,22,0.8)] animate-bounce">
                  SYSTEM RESTORED!
                </h1>
                <h2 className="text-2xl md:text-3xl font-bold text-cyan-300 mb-8 uppercase">KHÔI PHỤC THÀNH CÔNG!</h2>
                
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8 bg-slate-800/50 p-6 rounded-xl border border-cyan-500/30">
                  <div className="text-8xl animate-pulse">🤖</div>
                  <div className="text-left text-lg md:text-xl">
                    <p className="mb-2 text-cyan-100">PyBot cảm ơn bạn. Hệ thống dữ liệu đã hoạt động trở lại bình thường.</p>
                    <p className="text-cyan-100">Dữ liệu đã an toàn nhờ sự xuất sắc của:</p>
                    <p className="font-bold text-3xl text-orange-400 mt-2 uppercase">{studentName} - {studentClass}</p>
                  </div>
                </div>

                <div className="inline-block bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-3 rounded-full border border-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                  <p className="text-xl font-bold text-white">DANH HIỆU: <span className="text-orange-300">PYTHON EXPLORER</span></p>
                </div>
                
                <div className="mt-10">
                  <button 
                    onClick={() => {
                      playSound('click');
                      window.location.reload();
                    }}
                    className="text-cyan-400 hover:text-cyan-300 underline hover:no-underline transition-all"
                  >
                    Chơi lại từ đầu
                  </button>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
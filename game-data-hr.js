// Dữ liệu game cho HR Specialist
const gameDataHR = {
    currentScenario: 0,
    totalScore: 0,
    
    skills: {
        communication: { score: 0, max: 100 },
        organization: { score: 0, max: 100 },
        negotiation: { score: 0, max: 100 },
        empathy: { score: 0, max: 100 },
        problem_solving: { score: 0, max: 100 },
        legal_knowledge: { score: 0, max: 100 }
    },
    
    scenarios: [
        {
            id: 1,
            time: "9:00 AM",
            title: "Phỏng Vấn Tuyển Dụng",
            description: "Bạn có cuộc phỏng vấn với ứng viên cho vị trí Marketing Executive. Hãy đánh giá ứng viên một cách khách quan.",
            choices: [
                {
                    id: "structured_interview",
                    icon: "fas fa-clipboard-list",
                    title: "Phỏng vấn có cấu trúc",
                    description: "Sử dụng bảng câu hỏi chuẩn để đánh giá khách quan",
                    task: {
                        type: "multiple_choice",
                        title: "Chọn câu hỏi phỏng vấn phù hợp",
                        description: "Chọn 3 câu hỏi tốt nhất để đánh giá kỹ năng Marketing:",
                        content: `
                            <div class="task-question">
                                <p>Chọn 3 câu hỏi phù hợp nhất để đánh giá ứng viên Marketing Executive:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="strategy">
                                        <span class="option-text">
                                            <strong>"Bạn đã từng xây dựng chiến lược marketing như thế nào?"</strong>
                                            <small>Đánh giá kỹ năng chiến lược</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="teamwork">
                                        <span class="option-text">
                                            <strong>"Bạn có thích làm việc nhóm không?"</strong>
                                            <small>Đánh giá teamwork cơ bản</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="analytics">
                                        <span class="option-text">
                                            <strong>"Bạn đo lường hiệu quả chiến dịch bằng KPIs nào?"</strong>
                                            <small>Đánh giá kỹ năng phân tích</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="challenge">
                                        <span class="option-text">
                                            <strong>"Kể về thất bại lớn nhất và bài học rút ra?"</strong>
                                            <small>Đánh giá khả năng vượt khó</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="hobby">
                                        <span class="option-text">
                                            <strong>"Sở thích của bạn là gì?"</strong>
                                            <small>Đánh giá cá nhân</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["strategy", "analytics", "challenge"],
                            points: {
                                strategy: { communication: 8, problem_solving: 7 },
                                teamwork: { communication: 5, empathy: 4 },
                                analytics: { organization: 8, problem_solving: 6 },
                                challenge: { empathy: 7, problem_solving: 8 },
                                hobby: { empathy: 3 }
                            },
                            maxScore: 25
                        }
                    }
                },
                {
                    id: "behavioral_interview",
                    icon: "fas fa-user-check",
                    title: "Phỏng vấn hành vi",
                    description: "Hỏi về hành vi trong tình huống cụ thể để dự đoán hiệu suất",
                    task: {
                        type: "situation_response",
                        title: "Xử lý tình huống hành vi",
                        description: "Đọc tình huống và chọn cách xử lý phù hợp:",
                        content: `
                            <div class="task-question">
                                <p>Ứng viên kể: "Tôi từng phải thuyết phục sếp thay đổi chiến dịch đang chạy."</p>
                                <p>Bạn sẽ hỏi gì tiếp theo để hiểu rõ hơn về kỹ năng thuyết phục của ứng viên?</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="radio" name="behavior_question" value="result">
                                        <span class="option-text">
                                            <strong>"Kết quả cuối cùng thế nào?"</strong>
                                            <small>Tập trung vào kết quả</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="radio" name="behavior_question" value="process">
                                        <span class="option-text">
                                            <strong>"Bạn đã chuẩn bị những gì để thuyết phục?"</strong>
                                            <small>Tập trung vào quy trình</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="radio" name="behavior_question" value="learning">
                                        <span class="option-text">
                                            <strong>"Bạn học được gì từ tình huống đó?"</strong>
                                            <small>Tập trung vào bài học</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswer: "process",
                            points: {
                                result: { communication: 6 },
                                process: { communication: 8, organization: 7, problem_solving: 8 },
                                learning: { empathy: 7 }
                            },
                            maxScore: 20
                        }
                    }
                }
            ]
        },
        {
            id: 2,
            time: "11:00 AM",
            title: "Xử Lý Tranh Chấp Nội Bộ",
            description: "Hai nhân viên trong team đang có mâu thuẫn, ảnh hưởng đến hiệu suất làm việc.",
            choices: [
                {
                    id: "mediation",
                    icon: "fas fa-handshake",
                    title: "Hòa giải trực tiếp",
                    description: "Tổ chức buổi nói chuyện trực tiếp giữa hai bên",
                    task: {
                        type: "role_play",
                        title: "Kịch bản hòa giải",
                        description: "Chọn cách tiếp cận phù hợp cho buổi hòa giải:",
                        content: `
                            <div class="task-question">
                                <p>Tình huống: Nhân viên A cảm thấy B không chia sẻ thông tin, B cảm thấy A quá áp đặt.</p>
                                <p>Chọn 2 hành động nên làm trong buổi hòa giải:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="listen">
                                        <span class="option-text">
                                            <strong>Lắng nghe từng bên riêng biệt trước</strong>
                                            <small>Hiểu rõ quan điểm mỗi người</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="rules">
                                        <span class="option-text">
                                            <strong>Đặt ra quy tắc ngay từ đầu</strong>
                                            <small>Đảm bảo buổi nói chuyện có tổ chức</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="blame">
                                        <span class="option-text">
                                            <strong>Tìm ra ai là người có lỗi</strong>
                                            <small>Xác định trách nhiệm rõ ràng</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="solution">
                                        <span class="option-text">
                                            <strong>Tập trung vào giải pháp tương lai</strong>
                                            <small>Định hướng tích cực</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="document">
                                        <span class="option-text">
                                            <strong>Ghi chép lại tất cả phát biểu</strong>
                                            <small>Lưu trữ bằng chứng</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["listen", "solution"],
                            points: {
                                listen: { empathy: 9, communication: 8 },
                                rules: { organization: 7, legal_knowledge: 5 },
                                blame: { empathy: -5, communication: -3 },
                                solution: { problem_solving: 9, communication: 8 },
                                document: { organization: 6 }
                            },
                            maxScore: 30
                        }
                    }
                },
                {
                    id: "policy_review",
                    icon: "fas fa-file-contract",
                    title: "Rà soát chính sách",
                    description: "Kiểm tra lại quy trình làm việc và chính sách công ty",
                    task: {
                        type: "policy_analysis",
                        title: "Phân tích chính sách công ty",
                        description: "Đọc tình huống và chọn chính sách cần cập nhật:",
                        content: `
                            <div class="task-question">
                                <p>Tranh chấp phát sinh do thiếu quy trình chia sẻ thông tin rõ ràng.</p>
                                <p>Chọn chính sách cần cập nhật hoặc tạo mới:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="communication">
                                        <span class="option-text">
                                            <strong>Quy trình chia sẻ thông tin trong team</strong>
                                            <small>Xác định kênh, tần suất, trách nhiệm</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="conflict">
                                        <span class="option-text">
                                            <strong>Quy trình giải quyết mâu thuẫn</strong>
                                            <small>Các bước xử lý khi có tranh chấp</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="disciplinary">
                                        <span class="option-text">
                                            <strong>Quy định kỷ luật nghiêm khắc hơn</strong>
                                            <small>Xử phạt rõ ràng với mâu thuẫn</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="training">
                                        <span class="option-text">
                                            <strong>Chương trình đào tạo kỹ năng mềm</strong>
                                            <small>Đào tạo giao tiếp, teamwork</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["communication", "conflict", "training"],
                            points: {
                                communication: { organization: 9, problem_solving: 8 },
                                conflict: { legal_knowledge: 8, organization: 7 },
                                disciplinary: { legal_knowledge: 5, empathy: -3 },
                                training: { empathy: 7, communication: 8 }
                            },
                            maxScore: 25
                        }
                    }
                }
            ]
        },
        {
            id: 3,
            time: "2:00 PM",
            title: "Đàm Phán Lương Thưởng",
            description: "Nhân viên xuất sắc yêu cầu tăng lương 30%. Bạn cần đàm phán trong ngân sách cho phép.",
            choices: [
                {
                    id: "data_driven",
                    icon: "fas fa-chart-bar",
                    title: "Đàm phán dựa trên dữ liệu",
                    description: "Sử dụng số liệu hiệu suất và thị trường để đàm phán",
                    task: {
                        type: "negotiation",
                        title: "Chuẩn bị dữ liệu đàm phán",
                        description: "Chọn các số liệu quan trọng nhất để chuẩn bị:",
                        content: `
                            <div class="task-question">
                                <p>Nhân viên này có hiệu suất tốt, nhưng ngân sách chỉ cho phép tăng 15-20%.</p>
                                <p>Chọn 3 loại dữ liệu nên chuẩn bị cho buổi đàm phán:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="performance">
                                        <span class="option-text">
                                            <strong>Báo cáo hiệu suất 6 tháng gần nhất</strong>
                                            <small>KPI, thành tích cụ thể</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="market">
                                        <span class="option-text">
                                            <strong>Khảo sát lương thị trường vị trí tương đương</strong>
                                            <small>Mức lương trung bình ngành</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="budget">
                                        <span class="option-text">
                                            <strong>Ngân sách phòng ban và công ty</strong>
                                            <small>Giới hạn ngân sách hiện tại</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="potential">
                                        <span class="option-text">
                                            <strong>Kế hoạch phát triển và thăng tiến</strong>
                                            <small>Cơ hội tương lai trong công ty</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="peer">
                                        <span class="option-text">
                                            <strong>Mức lương của đồng nghiệp cùng level</strong>
                                            <small>Đảm bảo công bằng nội bộ</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["performance", "market", "potential"],
                            points: {
                                performance: { organization: 8, communication: 7 },
                                market: { negotiation: 9, legal_knowledge: 6 },
                                budget: { organization: 7 },
                                potential: { empathy: 8, negotiation: 7 },
                                peer: { legal_knowledge: 5, empathy: 3 }
                            },
                            maxScore: 30
                        }
                    }
                },
                {
                    id: "total_compensation",
                    icon: "fas fa-gift",
                    title: "Đề xuất tổng gói đãi ngộ",
                    description: "Đề xuất gói lương + phúc lợi tổng thể hấp dẫn",
                    task: {
                        type: "compensation_package",
                        title: "Thiết kế gói đãi ngộ",
                        description: "Chọn các phúc lợi phù hợp để bù đắp cho mức tăng lương thấp hơn:",
                        content: `
                            <div class="task-question">
                                <p>Bạn có thể đề xuất tăng 15% lương + thêm phúc lợi.</p>
                                <p>Chọn 3 phúc lợi có giá trị nhất cho nhân viên trẻ:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="training_budget">
                                        <span class="option-text">
                                            <strong>Ngân sách đào tạo 10 triệu/năm</strong>
                                            <small>Phát triển kỹ năng cá nhân</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="flexible">
                                        <span class="option-text">
                                            <strong>Làm việc linh hoạt 2 ngày/tuần</strong>
                                            <small>Work from home hoặc flexible hours</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="bonus">
                                        <span class="option-text">
                                            <strong>Thưởng hiệu suất hàng quý</strong>
                                            <small>Thưởng thêm khi đạt KPI</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="health">
                                        <span class="option-text">
                                            <strong>Bảo hiểm sức khỏe cao cấp</strong>
                                            <small>Bảo hiểm cho cả gia đình</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="stock">
                                        <span class="option-text">
                                            <strong>Quyền mua cổ phiếu ưu đãi</strong>
                                            <small>Cơ hội sở hữu cổ phần</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["training_budget", "flexible", "bonus"],
                            points: {
                                training_budget: { empathy: 8, negotiation: 7 },
                                flexible: { empathy: 9, problem_solving: 7 },
                                bonus: { negotiation: 8, organization: 6 },
                                health: { legal_knowledge: 7, empathy: 6 },
                                stock: { negotiation: 6, legal_knowledge: 8 }
                            },
                            maxScore: 35
                        }
                    }
                }
            ]
        },
        {
            id: 4,
            time: "4:30 PM",
            title: "Hoạch Định Nhân Sự Quý Tới",
            description: "Lập kế hoạch tuyển dụng và phát triển nhân sự cho quý tiếp theo.",
            choices: [
                {
                    id: "workforce_planning",
                    icon: "fas fa-people-arrows",
                    title: "Hoạch định nguồn nhân lực",
                    description: "Phân tích nhu cầu và lập kế hoạch tuyển dụng chi tiết",
                    task: {
                        type: "planning",
                        title: "Lập kế hoạch nhân sự",
                        description: "Hoàn thành bảng kế hoạch nhân sự cho quý tới:",
                        content: `
                            <div class="task-question">
                                <p>Công ty có kế hoạch mở rộng, cần thêm 5 vị trí mới và đào tạo nhân viên hiện có.</p>
                                <p>Điền vào kế hoạch nhân sự quý tới:</p>
                                <div class="planning-form">
                                    <div class="form-group">
                                        <label>Số lượng cần tuyển:</label>
                                        <input type="number" id="hiring-count" min="0" max="10" placeholder="5">
                                    </div>
                                    <div class="form-group">
                                        <label>Vị trí ưu tiên tuyển:</label>
                                        <select id="priority-position">
                                            <option value="">Chọn vị trí</option>
                                            <option value="developer">Developer (2 vị trí)</option>
                                            <option value="marketing">Marketing Executive (2 vị trí)</option>
                                            <option value="sales">Sales Specialist (1 vị trí)</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label>Ngân sách đào tạo (triệu VND):</label>
                                        <input type="number" id="training-budget" min="0" max="100" placeholder="50">
                                    </div>
                                    <div class="form-group">
                                        <label>Chương trình đào tạo chính:</label>
                                        <textarea id="training-program" placeholder="Ví dụ: Leadership training, Technical skills upgrade..." rows="3"></textarea>
                                    </div>
                                </div>
                            </div>
                        `,
                        scoring: {
                            criteria: {
                                hiring_count: { target: 5, points: 10 },
                                priority_position: { correct: "developer", points: 8 },
                                training_budget: { target: 50, range: 40, points: 7 },
                                training_program: { keywords: ["leadership", "technical", "skills"], points: 10 }
                            },
                            maxScore: 35
                        }
                    }
                }
            ]
        }
    ]
};

// Gán biến gameData cho HR để tương thích với code hiện tại
if (typeof gameData === 'undefined') {
    var gameData = gameDataHR;
}
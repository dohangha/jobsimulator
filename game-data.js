// Dữ liệu game cho Content Marketing
const gameData = {
    currentScenario: 0,
    totalScore: 0,
    
    skills: {
        creativity: { score: 0, max: 100 },
        analysis: { score: 0, max: 100 },
        audience: { score: 0, max: 100 },
        seo: { score: 0, max: 100 },
        communication: { score: 0, max: 100 },
        strategy: { score: 0, max: 100 }
    },
    
    scenarios: [
        {
            id: 1,
            time: "9:00 AM",
            title: "Họp Lập Kế Hoạch Tuần",
            description: "Sếp yêu cầu bạn lên kế hoạch content cho tuần tới với 3 bài blog chính.",
            choices: [
                {
                    id: "trend_research",
                    icon: "fas fa-chart-line",
                    title: "Xu hướng mới nhất",
                    description: "Nghiên cứu và viết về các xu hướng hot trong ngành",
                    task: {
                        type: "multiple_choice",
                        title: "Chọn 3 chủ đề trending",
                        description: "Chọn 3 chủ đề có tiềm năng nhất cho blog tuần tới:",
                        content: `
                            <div class="task-question">
                                <p>Chọn 3 chủ đề phù hợp nhất với đối tượng B2B SaaS:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="ai_marketing">
                                        <span class="option-text">
                                            <strong>AI trong Marketing</strong>
                                            <small>Volume: 12k/mo, Competition: Cao</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="video_marketing">
                                        <span class="option-text">
                                            <strong>Video ngắn cho B2B</strong>
                                            <small>Volume: 8k/mo, Competition: Trung bình</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="seo_2024">
                                        <span class="option-text">
                                            <strong>SEO Trends 2024</strong>
                                            <small>Volume: 22k/mo, Competition: Rất cao</small>
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="community">
                                        <span class="option-text">
                                            <strong>Xây dựng cộng đồng</strong>
                                            <small>Volume: 4k/mo, Competition: Thấp</small>
                                        </span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["ai_marketing", "video_marketing", "community"],
                            points: {
                                ai_marketing: { creativity: 8, analysis: 6 },
                                video_marketing: { creativity: 9, audience: 7 },
                                seo_2024: { seo: 8, analysis: 5 },
                                community: { audience: 9, strategy: 7 }
                            },
                            maxScore: 25
                        }
                    }
                },
                {
                    id: "data_driven",
                    icon: "fas fa-database",
                    title: "Phân tích data cũ",
                    description: "Phân tích hiệu suất content cũ để lặp lại thành công",
                    task: {
                        type: "data_analysis",
                        title: "Phân tích Performance",
                        description: "Đọc biểu đồ và chọn 2 insight quan trọng nhất:",
                        content: `
                            <div class="task-question">
                                <p>Phân tích performance tháng trước:</p>
                                <div class="chart-placeholder">
                                    <p>📊 Chart hiển thị: Blog tutorial có CTR cao nhất, Content news có engagement thấp nhất</p>
                                </div>
                                <div class="options">
                                    <label class="option">
                                        <input type="checkbox" value="insight1">
                                        <span class="option-text">Tutorial content có CTR cao nhất (4.2%)</span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="insight2">
                                        <span class="option-text">News content có engagement thấp</span>
                                    </label>
                                    <label class="option">
                                        <input type="checkbox" value="insight3">
                                        <span class="option-text">Audience chủ yếu là Marketing Managers</span>
                                    </label>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctAnswers: ["insight1", "insight3"],
                            points: {
                                insight1: { analysis: 8, strategy: 6 },
                                insight2: { analysis: 5 },
                                insight3: { audience: 8, analysis: 7 }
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
            title: "Viết Blog Post Cấp Tốc",
            description: "Cần publish bài về sản phẩm mới trong 2 giờ.",
            choices: [
                {
                    id: "seo_first",
                    icon: "fas fa-search",
                    title: "Tối ưu SEO trước",
                    description: "Research keyword và optimize cho search engine",
                    task: {
                        type: "keyword_research",
                        title: "Keyword Research",
                        description: "Chọn keyword chính và viết title hấp dẫn:",
                        content: `
                            <div class="task-question">
                                <p>Chọn keyword tốt nhất:</p>
                                <div class="options">
                                    <label class="option">
                                        <input type="radio" name="keyword" value="marketing_tool">
                                        <span class="option-text">
                                            <strong>marketing tool</strong> (Volume: 9k/mo, Difficulty: 78)
                                        </span>
                                    </label>
                                    <label class="option">
                                        <input type="radio" name="keyword" value="analytics_software">
                                        <span class="option-text">
                                            <strong>analytics software</strong> (Volume: 3k/mo, Difficulty: 62)
                                        </span>
                                    </label>
                                </div>
                                <div style="margin-top: 20px;">
                                    <p>Viết title cho bài blog (tối đa 60 ký tự):</p>
                                    <textarea id="blog-title" placeholder="Nhập tiêu đề tại đây..." maxlength="60" style="width: 100%; padding: 10px; margin-top: 10px;"></textarea>
                                    <p style="text-align: right; font-size: 0.9em; color: #666;">
                                        <span id="char-count">0</span>/60 ký tự
                                    </p>
                                </div>
                            </div>
                        `,
                        scoring: {
                            correctKeyword: "analytics_software",
                            points: {
                                keyword_selection: { seo: 8, analysis: 6 },
                                title_quality: { creativity: 7, communication: 8 }
                            },
                            maxScore: 30
                        }
                    }
                }
            ]
        },
        {
            id: 3,
            time: "2:00 PM",
            title: "Khủng hoảng Mạng Xã Hội",
            description: "Khách hàng phàn nàn trên Twitter, bài post có 200+ comments tiêu cực.",
            choices: [
                {
                    id: "crisis_response",
                    icon: "fas fa-bullhorn",
                    title: "Xử lý công khai",
                    description: "Public apology và giải pháp minh bạch",
                    task: {
                        type: "writing",
                        title: "Viết Response Tweet",
                        description: "Viết tweet response (tối đa 280 ký tự):",
                        content: `
                            <div class="task-question">
                                <p>Khách hàng tweet: "@CôngTy sản phẩm của bạn bug quá! Mất 2 giờ làm việc!"</p>
                                <textarea id="tweet-response" placeholder="Viết response tại đây..." maxlength="280" style="width: 100%; height: 120px; padding: 10px; margin-top: 10px;"></textarea>
                                <p style="text-align: right; font-size: 0.9em; color: #666;">
                                    <span id="tweet-char-count">0</span>/280 ký tự
                                </p>
                                <div style="margin-top: 15px; background: #f5f5f5; padding: 10px; border-radius: 5px;">
                                    <p><strong>Tiêu chí đánh giá:</strong></p>
                                    <ul style="margin: 5px 0; padding-left: 20px;">
                                        <li>Thể hiện sự thấu hiểu</li>
                                        <li>Đưa ra giải pháp cụ thể</li>
                                        <li>Giữ tone brand phù hợp</li>
                                    </ul>
                                </div>
                            </div>
                        `,
                        scoring: {
                            points: {
                                empathy: { communication: 9, audience: 8 },
                                solution: { strategy: 7, communication: 6 },
                                brand_tone: { communication: 8 }
                            },
                            maxScore: 35
                        }
                    }
                }
            ]
        }
    ]
};
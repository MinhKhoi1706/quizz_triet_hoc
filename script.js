"use strict";

/**
 * Dữ liệu 150 câu hỏi trắc nghiệm Triết học Mác - Lênin
 * Đề 1: 50 câu (de1-1 .. de1-50)
 * Đề 2: 100 câu (de2-1 .. de2-100)
 * answer: chỉ số (0-based) của đáp án đúng trong mảng options (0=A, 1=B, 2=C, 3=D, 4=E)
 */
const QUIZ_DATA = [
  // ================= ĐỀ 1 (50 CÂU) =================
  {
    id: "de1-1",
    deck: "de1",
    number: 1,
    question: "Theo quan điểm của chủ nghĩa duy vật biện chứng luận điểm nào sau đây là sai?",
    options: [
      "Phủ định biện chứng có tính khách quan",
      "Phủ định biện chứng có tính đa dạng, phong phú",
      "Phủ định biện chứng là kết quả giải quyết những mâu thuẫn bên trong sự vật",
      "Phủ định biện chứng phụ thuộc vào ý thức của con người"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-2",
    deck: "de1",
    number: 2,
    question: "Yếu tố quan trọng nhất trong kết cấu của ý thức:",
    options: [
      "Niềm tin.",
      "Ý chí.",
      "Tình cảm.",
      "Tri thức."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-3",
    deck: "de1",
    number: 3,
    question: "Trong bối cảnh Cách mạng công nghiệp lần thứ tư, sự phát triển của trí tuệ nhân tạo (AI) có tác động như thế nào đối với hoạt động sản xuất của các doanh nghiệp Việt Nam?",
    options: [
      "AI chỉ tác động đến tư liệu lao động nên không ảnh hưởng đến quan hệ sản xuất.",
      "AI thay thế hoàn toàn lực lượng sản xuất.",
      "AI làm thay đổi cách thức tổ chức, quản lý sản xuất.",
      "AI làm cho quan hệ sản xuất không còn chịu sự chi phối của các quy luật kinh tế."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-4",
    deck: "de1",
    number: 4,
    question: "Phương diện nào trong phương thức sản xuất thể hiện mối quan hệ giữa con người với con người trong quá trình sản xuất vật chất?",
    options: [
      "Đối tượng lao động.",
      "Tư liệu lao động.",
      "Quan hệ sản xuất.",
      "Lực lượng sản xuất."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-5",
    deck: "de1",
    number: 5,
    question: "Phương diện nào trong phương thức sản xuất thể hiện mối quan hệ giữa con người với tự nhiên trong quá trình sản xuất vật chất?",
    options: [
      "Quan hệ sản xuất.",
      "Đối tượng lao động.",
      "Lực lượng sản xuất.",
      "Tư liệu lao động."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-6",
    deck: "de1",
    number: 6,
    question: "Một nhà khoa học khi nghiên cứu một hiện tượng xã hội chỉ chú ý đến các yếu tố thống kê tĩnh tại ở một thời điểm, tách rời hiện tượng đó khỏi hoàn cảnh lịch sử và phủ nhận mâu thuẫn bên trong của nó. Cách nghiên cứu này mang đặc trưng của phương pháp tư duy nào?",
    options: [
      "Phương pháp biện chứng tự phát.",
      "Phương pháp lịch sử - cụ thể.",
      "Phương pháp biện chứng duy vật.",
      "Phương pháp siêu hình."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-7",
    deck: "de1",
    number: 7,
    question: "Nghị quyết số 57-NQ/TW về đột phá, phát triển khoa học, công nghệ, đổi mới sáng tạo và chuyển đổi số quốc gia của Bộ Chính trị ban hành năm 2024 phản ánh sự vận dụng nội dung nào trong học thuyết hình thái kinh tế - xã hội?",
    options: [
      "Quy luật tồn tại xã hội quyết định ý thức xã hội.",
      "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng.",
      "Quy luật về sự phát triển của cách mạng xã hội.",
      "Quy luật về sự phù hợp của quan hệ sản xuất với trình độ của lực lượng sản xuất."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-8",
    deck: "de1",
    number: 8,
    question: "Việc các trường đại học đưa nội dung phòng chống tham nhũng, an ninh mạng vào chương trình đào tạo là sự vận dụng chủ yếu của hình thái ý thức xã hội nào?",
    options: [
      "Ý thức khoa học.",
      "Ý thức chính trị.",
      "Ý thức pháp quyền.",
      "Ý thức đạo đức."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-9",
    deck: "de1",
    number: 9,
    question: "Căn cứ vào đâu để phân chia giai cấp thành giai cấp cơ bản và giai cấp không cơ bản ?",
    options: [
      "Vào hệ tư tưởng của giai cấp đó.",
      "Vào phương thức sản xuất mà giai cấp đó đại diện.",
      "Vào cương lĩnh chính trị, đường lối của giai cấp đó.",
      "Vào số lượng."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-10",
    deck: "de1",
    number: 10,
    question: "Một doanh nghiệp tại Việt Nam đầu tư dây chuyền sản xuất tự động nhằm nâng cao năng lực sản xuất, đồng thời thực hiện đầy đủ các quy định pháp luật về lao động và bảo vệ môi trường. Tình huống trên là biểu hiện phương diện nào của nền sản xuất xã hội",
    options: [
      "Bảo vệ cơ sở hạ tầng.",
      "Duy trì quan hệ sản xuất.",
      "Tất cả các câu trả lời đều đúng.",
      "Phát triển lực lượng sản xuất."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-11",
    deck: "de1",
    number: 11,
    question: "Theo chủ nghĩa duy vật lịch sử, nhà nước mang bản chất của:",
    options: [
      "Tầng lớp bị áp bức.",
      "Giai cấp thống trị.",
      "Giai cấp bị thống trị.",
      "Nhân dân."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-12",
    deck: "de1",
    number: 12,
    question: "Nhận định nào sau đây là sai?",
    options: [
      "Trong kết cấu của ý thức xã hội, tâm lý xã hội và hệ tư tưởng kế thừa lẫn nhau.",
      "Trong kết cấu của ý thức xã hội, tâm lý xã hội và hệ tư tưởng tách rời nhau.",
      "Trong kết cấu của ý thức xã hội, tâm lý xã hội và hệ tưởng tác động qua lại lẫn nhau",
      "Tâm lý xã hội và hệ tư tưởng là hai cấp độ của ý thức xã hội"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-13",
    deck: "de1",
    number: 13,
    question: "Việc các trường đại học đưa nội dung phòng chống tham nhũng, an ninh mạng vào chương trình đào tạo là sự vận dụng chủ yếu của hình thái ý thức xã hội nào?",
    options: [
      "Ý thức đạo đức.",
      "Ý thức pháp quyền.",
      "Ý thức khoa học.",
      "Ý thức chính trị."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-14",
    deck: "de1",
    number: 14,
    question: "Để viết báo cáo nội dung tính lạc hậu của ý thức xã hội, nguồn minh chứng nào sau đây phù hợp nhất?",
    options: [
      "Tất cả các câu trả lời đều đúng.",
      "Một câu chuyện lấy từ mạng xã hội.",
      "Tập quán, hủ tục còn tồn tại ở địa phương.",
      "Một bài báo điện tử không rõ tác giả."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-15",
    deck: "de1",
    number: 15,
    question: "Một cán bộ quản lý cho rằng chỉ cần học thuộc lòng các nguyên lý triết học Mác - Lênin là có thể tự động giải quyết mọi vấn đề phức tạp tại địa phương mà không cần khảo sát thực tiễn. Theo phương pháp luận mácxít, cán bộ này đã mắc phải sai lầm gì?",
    options: [
      "Tuyệt đối hóa vai trò của triết học, sa vào chủ nghĩa giáo điều khi áp dụng máy móc các nguyên lý chung mà không tính đến “kinh nghiệm cụ thể của lịch sử”.",
      "Phủ nhận hoàn toàn vai trò của lý luận triết học, sa vào chủ nghĩa kinh nghiệm thuần túy, mù quáng.",
      "Rơi vào chủ nghĩa hoài nghi, không tin tưởng vào sự tồn tại của các quy luật khách quan trong xã hội.",
      "Sa vào chủ nghĩa chiết trung, lắp ghép vô nguyên tắc các định lý khoa học tự nhiên vào quản lý xã hội."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-16",
    deck: "de1",
    number: 16,
    question: "Khi xem xét một sự vật, nếu chủ thể nhận thức \"chỉ nhìn thấy cây mà không thấy rừng\", chỉ nhìn thấy trạng thái tĩnh mà quên mất sự vận động của sự vật, thì chủ thể đó đang mắc phải sai lầm của phương pháp tư duy nào?",
    options: [
      "Phương pháp biện chứng.",
      "Phương pháp duy tâm chủ quan.",
      "Phương pháp siêu hình.",
      "Phương pháp ngụy biện và chiết trung."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-17",
    deck: "de1",
    number: 17,
    question: "Việc các trường đại học tăng cường giáo dục đạo đức nghề nghiệp, trách nhiệm xã hội và văn hóa ứng xử cho sinh viên trong nội dung chương trình đào tạo là sự thể hiện của hình thái ý thức xã hội nào?",
    options: [
      "Ý thức chính trị.",
      "Ý thức khoa học.",
      "Ý thức pháp quyền.",
      "Ý thức đạo đức."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-18",
    deck: "de1",
    number: 18,
    question: "Thống nhất của hai mặt đối lập là:",
    options: [
      "Quá trình cái mới ra đời thay thế cái cũ",
      "Sự bài trừ, gạt bỏ lẫn nhau giữa hai mặt đối lập",
      "Sự nương tựa lẫn nhau, tồn tại không tách rời nhau, mặt này lấy mặt kia làm tiền đề cho sự tồn tại của mình và ngược lại.",
      "Hai mặt đối lập có tính chất, đặc điểm, khuynh hướng phát triển trái ngược nhau"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-19",
    deck: "de1",
    number: 19,
    question: "Trong quá trình lãnh đạo cách mạng, Đảng Cộng sản Việt Nam đã đóng góp quan trọng vào sự phát triển kho tàng triết học Mác - Lênin thông qua việc hoạch định đường lối thực hiện đồng thời hai nhiệm vụ chiến lược nào sau năm 1954?",
    options: [
      "Xây dựng chủ nghĩa xã hội ở miền Bắc; đấu tranh giải phóng dân tộc, thống nhất Tổ quốc ở miền Nam.",
      "Xây dựng nền tảng công nghiệp nặng ở miền Bắc và phát triển nông nghiệp toàn diện ở miền Nam.",
      "Tiến hành cách mạng tư sản dân quyền ở miền Bắc và cách mạng ruộng đất ở miền Nam.",
      "Đẩy mạnh hội nhập quốc tế ở miền Bắc và đấu tranh chính trị - ngoại giao ở miền Nam."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-20",
    deck: "de1",
    number: 20,
    question: "Bản chất chế độ sở hữu xã hội chủ nghĩa là:",
    options: [
      "Đa hình thức sở hữu.",
      "Sở hữu hỗn hợp.",
      "Chế độ công hữu về tư liệu sản xuất.",
      "Không có câu trả lời đúng."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-21",
    deck: "de1",
    number: 21,
    question: "Bài học kinh nghiệm mà Đảng cộng sản Việt Nam rút ra trong công cuộc đổi mới là gì?",
    options: [
      "Kết hợp đổi mới kinh tế và đổi mới chính trị.",
      "Đổi mới kinh tế trước, đổi mới chính trị sau.",
      "Chỉ đổi mới chính trị, không đổi mới kinh tế.",
      "Đổi mới chính trị trước, đổi mới kinh tế sau."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-22",
    deck: "de1",
    number: 22,
    question: "Quy luật được coi là hạt nhân của phép biện chứng duy vật là:",
    options: [
      "Quy luật thống nhất và đấu tranh của các mặt đối lập",
      "Quy luật từ những thay đổi về lượng dẫn đến những thay đổi về chất và ngược lại",
      "Quy luật tự nhiên",
      "Quy luật phủ định của phủ định"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-23",
    deck: "de1",
    number: 23,
    question: "Trong bối cảnh chuyển đổi số ở Việt Nam hiện nay, việc xây dựng Chính phủ số phản ánh yếu tố nào trong kiến trúc thượng tầng?",
    options: [
      "Sản xuất và kinh tế.",
      "Văn hóa và xã hội.",
      "Chính trị và pháp quyền.",
      "Khoa học và giáo dục."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-24",
    deck: "de1",
    number: 24,
    question: "“Trong quá trình xây dựng đại học số, cần kế thừa những giá trị của giáo dục truyền thống nhưng phải đổi mới phương pháp dạy học, ứng dụng công nghệ và phát triển năng lực người học”. Đây là quan điểm:",
    options: [
      "Phát triển",
      "Định kiến",
      "Truyền thống",
      "Bảo thủ"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-25",
    deck: "de1",
    number: 25,
    question: "Trong bối cảnh hội nhập quốc tế và chuyển đổi số của Việt Nam hiện nay, yêu cầu quan trọng nhất đối với người lao động là gì?",
    options: [
      "Chỉ cần có trình độ chuyên môn cao, không cần thường xuyên cập nhật kiến thức và kỹ năng.",
      "Chỉ cần thành thạo ngoại ngữ để đáp ứng yêu cầu của thị trường lao động quốc tế.",
      "Chỉ tập trung nâng cao năng suất lao động, không cần quan tâm đến đạo đức nghề nghiệp và trách nhiệm xã hội.",
      "Có chuyên môn, kỹ năng nghề nghiệp vững vàng; chủ động rèn luyện sức khỏe và học tập suốt đời, nâng cao năng lực số, tác phong công nghiệp, kỷ luật lao động và tuân thủ pháp luật."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-26",
    deck: "de1",
    number: 26,
    question: "Quan điểm cho rằng: “Phụ nữ chỉ nên làm công việc nội trợ, không phù hợp với các vị trí lãnh đạo”. Đây là quan điểm:",
    options: [
      "Biện chứng",
      "Hợp khoa học.",
      "Phát triển",
      "Định kiến"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-27",
    deck: "de1",
    number: 27,
    question: "Tìm đáp án sai theo quan điểm của chủ nghĩa duy vật biện chứng về vai trò của thực tiễn đối với nhận thức:",
    options: [
      "Nguồn gốc của nhận thức.",
      "Động lực của nhận thức.",
      "Nhận thức không cần có thực tiễn.",
      "Mục đích của nhận thức."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-28",
    deck: "de1",
    number: 28,
    question: "Khi làm việc nhóm để giải quyết một đề tài nghiên cứu về nguyên nhân sụp đổ của mô hình chủ nghĩa xã hội ở Liên Xô và Đông Âu, sinh viên cần vận dụng phương pháp luận triết học Mác - Lênin như thế nào để có cách phân tích khoa học nhất?",
    options: [
      "Khẳng định sự sụp đổ đó là định mệnh tất yếu do phương thức sản xuất xã hội chủ nghĩa không thể tồn tại trong thực tế khách quan.",
      "Phân tích sự việc một cách toàn diện, lịch sử - cụ thể, tìm ra nguyên nhân từ những sai lầm chủ quan, giáo điều, xa rời lập trường Mác - Lênin chứ không phải do bản chất của chủ nghĩa xã hội.",
      "Chỉ tập trung phân tích các số liệu thống kê kinh tế tại thời điểm sụp đổ mà bỏ qua yếu tố chính trị, tư tưởng và sự chống phá của các thế lực thù địch.",
      "Dựa hoàn toàn vào các nhận định trên báo chí phương Tây để kết luận rằng chủ nghĩa Mác - Lênin đã lỗi thời."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-29",
    deck: "de1",
    number: 29,
    question: "Theo quan điểm của triết học Mác - Lênin, với tư cách là một hình thái ý thức xã hội, triết học ra đời dựa trên những nguồn gốc cơ bản nào?",
    options: [
      "Nguồn gốc nhận thức và nguồn gốc xã hội.",
      "Nguồn gốc tư duy và nguồn gốc thực tiễn.",
      "Nguồn gốc con người và nguồn gốc tự nhiên.",
      "Nguồn gốc tự nhiên và nguồn gốc xã hội."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-30",
    deck: "de1",
    number: 30,
    question: "Trong xã hội sự phát triển biểu hiện ra như thế nào?",
    options: [
      "Sự thay thế chế độ xã hội này bằng một chế độ xã hội khác cao hơn dân chủ, văn minh hơn",
      "Sự xuất hiện các giống loài động vật, thực vật mới thích ứng tốt hơn với môi trường",
      "Sự xuất hiện các hợp chất mới",
      "Sự thay thế cấu trúc xã hội"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-31",
    deck: "de1",
    number: 31,
    question: "Thực tiễn là:",
    options: [
      "Hoạt động vật chất của con người nhằm cải tạo thế giới",
      "Hoạt động vật chất của con người nhằm cải tạo tự nhiên và xã hội theo nhu cầu của con người ở mỗi giai đoạn lịch sử.",
      "Hoạt động của con người nhằm cải tạo tự nhiên và xã hội theo nhu cầu của con người ở mỗi giai đoạn lịch sử.",
      "Hoạt động vật chất."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-32",
    deck: "de1",
    number: 32,
    question: "Hình thức triết học nào thừa nhận tính thứ nhất của ý thức con người, khẳng định mọi sự vật, hiện tượng chỉ là phức hợp của những cảm giác?",
    options: [
      "Chủ nghĩa duy tâm khách quan.",
      "Thuyết bất khả tri.",
      "Chủ nghĩa duy vật chất phác.",
      "Chủ nghĩa duy tâm chủ quan."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-33",
    deck: "de1",
    number: 33,
    question: "Tính quy định nói lên quy mô trình độ phát triển của sự vật được gọi là gì?",
    options: [
      "Chất",
      "Lượng",
      "Độ",
      "Điểm nút"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-34",
    deck: "de1",
    number: 34,
    question: "Phạm trù triết học nào dùng để chỉ tổng hợp tất cả những mặt, những yếu tố, những quá trình tạo nên sự vật?",
    options: [
      "Hiện thực",
      "Bản chất",
      "Mục đích",
      "Nội dung"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-35",
    deck: "de1",
    number: 35,
    question: "Thực chất của quan hệ biện chứng giữa cơ sở hạ tầng và kiến trúc thượng tầng là:",
    options: [
      "Quan hệ giữa kinh tế và chính trị.",
      "Quan hệ giữa vật chất và tinh thần.",
      "Quan hệ giữa xã hội và sản xuất.",
      "Quan hệ giữa xã hội và chính trị."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-36",
    deck: "de1",
    number: 36,
    question: "Ph. Ăngghen đã chỉ rõ: \"Vấn đề cơ bản lớn của mọi triết học, đặc biệt là của triết học hiện đại, là vấn đề...\" gì?",
    options: [
      "Quan hệ giữa lý luận với thực tiễn.",
      "Quan hệ giữa tư duy với tồn tại.",
      "Quan hệ giữa con người với giới tự nhiên.",
      "Quan hệ giữa vật chất với sự vận động."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-37",
    deck: "de1",
    number: 37,
    question: "Loại hình thế giới quan nào được coi là đỉnh cao của các loại thế giới quan trong lịch sử vì đòi hỏi thế giới phải được xem xét dựa trên nguyên lý về mối liên hệ phổ biến và sự phát triển?",
    options: [
      "Thế giới quan tôn giáo.",
      "Thế giới quan duy vật biện chứng.",
      "Thế giới quan huyền thoại.",
      "Thế giới quan thông thường."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-38",
    deck: "de1",
    number: 38,
    question: "Mặt nào sau đây trong quan hệ sản xuất giữ vai trò quyết định?",
    options: [
      "Quan hệ sở hữu đối với tư liệu sản xuất.",
      "Không có mặt nào quyết định.",
      "Quan hệ về tổ chức – quản lý quá trình sản xuất.",
      "Quan hệ về phân phối kết quả của quá trình sản xuất."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-39",
    deck: "de1",
    number: 39,
    question: "Ph.Ăngghen viết: “...... là điều kiện cơ bản đầu tiên của toàn bộ đời sống loài người, và như thế đến một mức mà trên một ý nghĩa nào đó, chúng ta phải nói: ....... đã sáng tạo ra bản thân con người”. Hãy điền một từ vào chỗ trống để hoàn thiện câu trên.",
    options: [
      "Sản xuất",
      "Lao động",
      "Vật chất",
      "Tự nhiên"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-40",
    deck: "de1",
    number: 40,
    question: "Phương thức sản xuất bao gồm những yếu tố nào?",
    options: [
      "Lực lượng sản xuất và quan hệ sản xuất.",
      "Lực lượng sản xuất và cơ sở hạ tầng.",
      "Quan hệ sản xuất và kiến trúc thượng tầng.",
      "Lực lượng sản xuất và kiến trúc thượng tầng."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-41",
    deck: "de1",
    number: 41,
    question: "Nguyên lý cơ bản của phép biện chứng duy vật là nguyên lý nào?",
    options: [
      "Nguyên lý về sự vận động và đứng im của các sự vật",
      "Nguyên lý về tính liên tục và tính gián đoạn của thế giới vật chất",
      "Nguyên lý về sự tồn tại khách quan của vật chất",
      "Nguyên lý về mối liên hệ phổ biến và về sự phát triển"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-42",
    deck: "de1",
    number: 42,
    question: "Sự khác biệt cơ bản giữa chủ nghĩa duy tâm chủ quan và chủ nghĩa duy tâm khách quan là gì?",
    options: [
      "Chủ nghĩa duy tâm chủ quan thừa nhận sự tồn tại của vật chất; còn chủ nghĩa duy tâm khách quan hoàn toàn phủ nhận sự tồn tại của vật chất.",
      "Chủ nghĩa duy tâm chủ quan lấy tự nhiên để giải thích tự nhiên; còn chủ nghĩa duy tâm khách quan lấy ý niệm để giải thích giới tự nhiên.",
      "Chủ nghĩa duy tâm chủ quan phủ nhận khả năng nhận thức thế giới; còn chủ nghĩa duy tâm khách quan khẳng định khả năng nhận thức của con người.",
      "Chủ nghĩa duy tâm chủ quan thừa nhận tính thứ nhất của ý thức con người; còn chủ nghĩa duy tâm khách quan coi ý thức là thứ tinh thần khách quan có trước và tồn tại độc lập với con người."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-43",
    deck: "de1",
    number: 43,
    question: "Cơ sở lý luận của quan điểm lịch sử - cụ thể là:",
    options: [
      "Nguyên lý về sự tồn tại khách quan của thế giới vật chất.",
      "Nguyên lý về sự phát triển.",
      "Nguyên lý về tính đa dạng, phong phú của thế giới vật chất.",
      "Nguyên lý về mối liên hệ phổ biến."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de1-44",
    deck: "de1",
    number: 44,
    question: "Trường phái triết học nào cho vận động là tuyệt đối, đứng im là tương đối?",
    options: [
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy tâm khách quan",
      "Chủ nghĩa duy vật tự phát",
      "Chủ nghĩa duy vật siêu hình thế kỷ XVII – XVIII"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-45",
    deck: "de1",
    number: 45,
    question: "Căn cứ vào đâu để phân chia giai cấp thành giai cấp cơ bản và giai cấp không cơ bản ?",
    options: [
      "Vào phương thức sản xuất mà giai cấp đó đại diện.",
      "Vào hệ tư tưởng của giai cấp đó.",
      "Vào số lượng.",
      "Vào cương lĩnh chính trị, đường lối của giai cấp đó."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de1-46",
    deck: "de1",
    number: 46,
    question: "Đoạn tuyệt triệt để với tham vọng coi triết học là “khoa học của các khoa học”, triết học Mác xác định đối tượng nghiên cứu của mình là gì?",
    options: [
      "Nghiên cứu các chủ đề như niềm tin tôn giáo, thiên đường, địa ngục hoặc chú giải các tín điều phi thế tục.",
      "Mô tả những hiện tượng tinh thần, phân tích ngữ nghĩa và chú giải các văn bản triết học cổ đại.",
      "Giải quyết mối quan hệ giữa vật chất và ý thức trên lập trường duy vật biện chứng và nghiên cứu những quy luật chung nhất của tự nhiên, xã hội và tư duy.",
      "Nghiên cứu những quy luật trong các lĩnh vực riêng biệt về tự nhiên, xã hội hoặc tư duy."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de1-47",
    deck: "de1",
    number: 47,
    question: "Bộ phận có quyền lực mạnh nhất trong kiến trúc thượng tầng của xã hội có đối kháng giai cấp là bộ phận nào?",
    options: [
      "Tôn giáo",
      "Nhà nước",
      "Triết học",
      "Đạo đức"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-48",
    deck: "de1",
    number: 48,
    question: "Chọn câu trả lời đúng theo quan điểm của triết học Mác-Lênin:",
    options: [
      "Ý thức là hiện tượng bẩm sinh ở con người.",
      "Ý thức được hình thành trực tiếp từ lao động.",
      "Ý thức có nguồn gốc từ một ý niệm",
      "Ý thức là quá trình tiến hóa cao của giới tự nhiên."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de1-49",
    deck: "de1",
    number: 49,
    question: "Chủ trương thực hiện nhất quán cơ cấu kinh tế nhiều thành phần ở nước ta hiện nay là:",
    options: [
      "Chỉ cần thành thạo ngoại ngữ để đáp ứng yêu cầu của thị trường lao động quốc tế.",
      "Nhằm đáp ứng yêu cầu hội nhập kinh tế thế giới.",
      "Nhằm phát triển quan hệ sản xuất.",
      "Nhằm thúc đẩy sự phát triển kinh tế.",
      "Sự vận dụng đúng đắn quy luật về sự phù hợp của quan hệ sản xuất với trình độ của lực lượng sản xuất."
    ],
    answer: 4,
    explanation: ""
  },
  {
    id: "de1-50",
    deck: "de1",
    number: 50,
    question: "Nhóm sinh viên được giao chuẩn bị bài thuyết trình về tính độc lập tương đối của ý thức xã hội, một thành viên cho rằng: “ý thức xã hội phụ thuộc hoàn toàn vào tồn tại xã hội”. Để nhóm đạt kết quả tốt nhất, các thành viên nên làm gì?",
    options: [
      "Giữ nguyên hai quan điểm khác nhau trong bài trình bày.",
      "Để người có học lực tốt nhất trong nhóm quyết định.",
      "Cùng phân tích tài liệu và thống nhất rằng ý thức xã hội vừa được quyết định bởi tồn tại xã hội, vừa có tính độc lập tương đối và có thể tác động trở lại tồn tại xã hội.",
      "Bỏ qua ý kiến đó để tiết kiệm thời gian."
    ],
    answer: 2,
    explanation: ""
  },

  // ================= ĐỀ 2 (100 CÂU) =================
  {
    id: "de2-1",
    deck: "de2",
    number: 1,
    question: "Những phát minh của khoa học tự nhiên nửa đầu thế kỷ 19 đã đem lại cơ sở khoa học cho sự phát triển điều gì?",
    options: [
      "Sự phát triển điều gì phương pháp siêu hình và chủ nghĩa cơ giới lên một trình độ mới.",
      "Sự phát triển phép biện chứng từ tự phát chuyển thành tự giác.",
      "Sự phát triển phép biện chứng duy tâm thành chủ nghĩa tư biện, thần bí.",
      "Sự phát triển tư duy biện chứng, giúp nó thoát khỏi tính tự phát và cởi bỏ lớp vỏ thần bí duy tâm."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-2",
    deck: "de2",
    number: 2,
    question: "Ngày nay, triết học có còn được coi là “khoa học của các khoa học” không?",
    options: [
      "Chỉ có triết học duy vật biện chứng.",
      "Tuỳ hệ thống triết học cụ thể.",
      "Có.",
      "Không."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-3",
    deck: "de2",
    number: 3,
    question: "Vấn đề cơ bản của triết học là gì?",
    options: [
      "Vấn đề mối quan hệ giữa Trời và Đất, người và vật.",
      "Vấn đề mối quan hệ giữa vật chất và ý thức.",
      "Vấn đề mối quan hệ giữa tri thức và tình cảm.",
      "Mối quan hệ giữa khái niệm và vật."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-4",
    deck: "de2",
    number: 4,
    question: "Khi giải quyết vấn đề cơ bản của triết học cần trả lời câu hỏi nào?",
    options: [
      "Ý thức và vật chất, Trời và Đất có nguồn gốc từ đâu?",
      "Vật chất hay ý thức cái nào có trước, cái nào có sau, cái nào quyết định cái nào? Con người có khả năng nhận thức thế giới được hay không?",
      "Bản chất, con đường, cách thức, nhiệmvụ, mục tiêu của nhận thức là gì?",
      "Bản chất của tồn tại, nền tảng của cuộc đời là gì? Thế nào là hạnh phúc, tự do?"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-5",
    deck: "de2",
    number: 5,
    question: "Theo triết học Mác-Lênin, nhận thức đối tượng ở trạng thái cô lập và tĩnh tại là đặc trưng của phương pháp nhận thức nào:",
    options: [
      "Phương pháp trực quan, cảm tính",
      "Phương pháp siêu hình",
      "Phương pháp biện chứng",
      "Phương pháp suy đoán lý tính"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-6",
    deck: "de2",
    number: 6,
    question: "Theo quan điểm triết học mácxít, xét ở phương diện nhận thức, triết học ra đời trong điều kiện nào?",
    options: [
      "Xã hội phân chia thành giai cấp.",
      "Khi xuất hiện tầng lớp trí thức biết ngạc nhiên, hoài nghi, hụt hẫng.",
      "Tư duy của con người đạt trình độ khái quát cao và xuất hiện tầng lớp trí thức.",
      "Khi con người biết ngạc nhiên, hoài nghi, hụt hẫng."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-7",
    deck: "de2",
    number: 7,
    question: "Những phát minh của khoa học tự nhiên nửa đầu thế kỷ 19 đã đem lại cơ sở khoa học cho sự phát triển (SPT) điều gì?",
    options: [
      "SPT phương pháp siêu hình và chủ nghĩa cơ giới lên một trình độ mới.",
      "SPT phép biện chứng từ tự phát chuyển thành tự giác.",
      "SPT phép biện chứng duy tâm thành chủ nghĩa tư biện, thần bí.",
      "SPT tư duy biện chứng, giúp nó thoát khỏi tính tự phát và cởi bỏ lớp vỏ thần bí duy tâm."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-8",
    deck: "de2",
    number: 8,
    question: "Bổ sung để được một câu đúng: “Triết học Mác – Lênin là khoa học . . .”.",
    options: [
      "Nghiên cứu mọi hiện tượng, quá trình xảy ra trong tự nhiên, xã hội và tư duy con người.",
      "Nghiên cứu quy luật chung nhất của thế giới.",
      "Của mọi khoa học.",
      "Nghiên cứu mọi quy luật trong thế giới."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-9",
    deck: "de2",
    number: 9,
    question: "Vấn đề cơ bản của triết học là gì?",
    options: [
      "Vấn đề mối quan hệ giữa Trời và Đất, người và vật.",
      "Vấn đề mối quan hệ giữa vật chất và ý thức.",
      "Vấn đề mối quan hệ giữa tri thức và tình cảm.",
      "Mối quan hệ giữa khái niệm và vật."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-10",
    deck: "de2",
    number: 10,
    question: "Theo chủ nghĩa Mác – Lênin, vấn đề cơ bản của triết học là:",
    options: [
      "Giải thích thế giới",
      "Cải tạo thế giới",
      "Mối quan hệ giữa tư duy và tồn tại",
      "Mối quan hệ giữa con người và thế giới"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-11",
    deck: "de2",
    number: 11,
    question: "Theo chủ nghĩa Mác – Lênin, câu hỏi lớn thứ hai trong vấn đề cơ bản của triết học là:",
    options: [
      "“Con người có thể tồn tại vĩnh hằng trong thế giới này hay không?”",
      "“Con người có thể nhận thức được thế giới hay không?”",
      "“Vật chất và ý thức, cái nào có trước, cái nào có sau, cái nào quyết định cái nào?”",
      "“Vai trò của con người trong thế giới này là gì?”"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-12",
    deck: "de2",
    number: 12,
    question: "Khi giải quyết mặt thứ nhất trong vấn đề cơ bản của triết học, những triết gia cho rằng vật chất có trước ý thức, vật chất quyết định ý thức, thì thuộc trường phái triết học nào:",
    options: [
      "Chủ nghĩa duy vật",
      "Chủ nghĩa duy tâm",
      "Trường phái khả tri",
      "Trường phái bất khả tri"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-13",
    deck: "de2",
    number: 13,
    question: "Các phạm trù: vật chất, ý thức, vận động, bản chất, hiện tượng là những phạm trù của khoa học nào:",
    options: [
      "Triết học",
      "Sinh học",
      "Hoá học",
      "Vật lý"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-14",
    deck: "de2",
    number: 14,
    question: "Mối quan hệ giữa triết học duy vật biện chứng (THDVBC) và khoa học tự nhiên (KHTN) biểu hiện ở chỗ nào?",
    options: [
      "THDVBC là khoa học của mọi ngành KHTN.",
      "Phát minh của KHTN là cơ sở khoa học của các luận điểm THDVBC, còn THDVBC là cơ sở thế giới quan và phương pháp luận chung cho KHTN.",
      "KHTN là cơ sở duy nhất cho sự hình thành THDVBC.",
      "Phát minh của KHTN vừa là cơ sở khoa học vừa là cơ sở thế giới quan và phương pháp luận chung của các luận điểm THDVBC."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-15",
    deck: "de2",
    number: 15,
    question: "Thứ tự xuất hiện các hình thức thế giới quan trong lịch sử:",
    options: [
      "Thần thoại - tôn giáo - triết học",
      "Thần thoại - triết học - tôn giáo",
      "Tôn giáo - thần thoại - triết học",
      "Triết học - thần thoại - tôn giáo"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-16",
    deck: "de2",
    number: 16,
    question: "Theo chủ nghĩa Mác – Lênin, vấn đề cơ bản của triết học là:",
    options: [
      "Giải thích thế giới",
      "Cải tạo thế giới",
      "Mối quan hệ giữa tư duy và tồn tại",
      "Mối quan hệ giữa con người và thế giới"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-17",
    deck: "de2",
    number: 17,
    question: "Theo chủ nghĩa Mác – Lênin, câu hỏi lớn thứ nhất trong vấn đề cơ bản của triết học là:",
    options: [
      "“Con người có thể tồn tại vĩnh hằng trong thế giới này hay không?”",
      "“Con người có thể nhận thức được thế giới hay không?”",
      "“Vật chất và ý thức, cái nào có trước, cái nào có sau, cái nào quyết định cái nào?”",
      "“Vai trò của con người trong thế giới này là gì?”"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-18",
    deck: "de2",
    number: 18,
    question: "Theo chủ nghĩa Mác – Lênin, câu hỏi lớn thứ hai trong vấn đề cơ bản của triết học là:",
    options: [
      "“Con người có thể tồn tại vĩnh hằng trong thế giới này hay không?”",
      "“Con người có thể nhận thức được thế giới hay không?”",
      "“Vật chất và ý thức, cái nào có trước, cái nào có sau, cái nào quyết định cái nào?”",
      "“Vai trò của con người trong thế giới này là gì?”"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-19",
    deck: "de2",
    number: 19,
    question: "Khi giải quyết mặt thứ nhất trong vấn đề cơ bản của triết học, những triết gia cho rằng vật chất có trước ý thức, vật chất quyết định ý thức, thì thuộc trường phái triết học nào:",
    options: [
      "Chủ nghĩa duy vật",
      "Chủ nghĩa duy tâm",
      "Trường phái khả tri",
      "Trường phái bất khả tri"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-20",
    deck: "de2",
    number: 20,
    question: "Triết học Mác - Lênin có chức năng:",
    options: [
      "Chức năng chỉ đạo hoạt động thực tiễn.",
      "Chức năng hòan thiện lý trí và nâng cao phẩm chất đạo đức cách mạng.",
      "Chức năng khoa học của các khoa học.",
      "Chức năng thế giới quan và phương pháp luận phổ biến."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-21",
    deck: "de2",
    number: 21,
    question: "Vai trò của triết học Mác – Lênin trong đời sống xã hội:",
    options: [
      "Là thế giới quan, phương pháp luận khoa học cho con người trong nhận thức và thực tiễn.",
      "Là thế giới quan cho con người trong nhận thức và thực tiễn.",
      "Phương pháp luận khoa học cho con người trong nhận thức và thực tiễn.",
      "Là thế giới quan, phương pháp luận cho những ngành khoa học cụ thể."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-22",
    deck: "de2",
    number: 22,
    question: "Nguồn gốc dẫn đến sự ra đời của triết học:",
    options: [
      "Xã hội phân chia thành giai cấp",
      "Khi xuất hiện tầng lớp trí thức biết ngạc nhiên, hoài nghi, hụt hẫng",
      "Tư duy của con người đạt trình độ khái quát cao và xuất hiện tầng lớp trí thức",
      "Khi con người biết ngạc nhiên, hoài nghi, hụt hẫng"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-23",
    deck: "de2",
    number: 23,
    question: "Theo chủ nghĩa Mác – Lênin, thuật ngữ “Triết học” có thể hiểu là:",
    options: [
      "Yêu mến sự thông thái",
      "Chiêm nghiệm tìm ra chân lý cuộc đời",
      "Sự truy tìm bản chất của đối tượng",
      "Là tri thức mang tính lý luận, tính hệ thống và tính chung nhất"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-24",
    deck: "de2",
    number: 24,
    question: "Trong lao động và học tập, tình trạng mò mẫm, tuỳ tiện, dễ bằng lòng với những biện pháp cụ thể nhất thời, đi đến chỗ mất phương hướng, thiếu nhìn xa trông rộng, thiếu chủ động và sáng tạo là biểu hiện của:",
    options: [
      "Sự tuyệt đối hoá vai trò của triết học.",
      "Sự xem thường triết học.",
      "Sự tuyệt đối hoá tri thức kinh nghiệm của bản thân",
      "Sự xem thường tri thức kinh nghiệm."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-25",
    deck: "de2",
    number: 25,
    question: "Nội dung cơ bản của mối quan hệ biện chứng giữa vật chất và ý thức là:",
    options: [
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức",
      "Ý thức có trước, vật chất có sau, ý thức quyết định vật chất",
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức, ý thức có thể tác động trở lại vật chất thông qua hoạt động của con người",
      "Vật chất có trước, ý thức có sau, vật chất quyết định ý thức, ý thức không thể tác động trở lại vật chất"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-26",
    deck: "de2",
    number: 26,
    question: "Theo quan niệm triết học Mác – Lênin, tính thống nhất của thế giới là gì:",
    options: [
      "Tính hiện thực",
      "Tính vật chất",
      "Tính tồn tại",
      "Tính khách quan"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-27",
    deck: "de2",
    number: 27,
    question: "Nguyên tắc phương pháp luận được rút ra từ mối quan hệ giữa vật chất và ý thức trong triết học Mác – Lênin là:",
    options: [
      "Quan điểm toàn diện",
      "Quan điểm khách quan",
      "Quan điểm lịch sử - cụ thể",
      "Quan điểm phát triển"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-28",
    deck: "de2",
    number: 28,
    question: "“Vật chất là một phạm trù triết học dùng để chỉ … được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh và tồn tại không lệ thuộc vào cảm giác”. Điền từ thích hợp vào dấu “…”.",
    options: [
      "Thực tại chủ quan",
      "Thực tại khách quan",
      "Quy luật ràng buộc",
      "Cảm nhận thông thường"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-29",
    deck: "de2",
    number: 29,
    question: "Thực tại khách quan có thể hiểu là:",
    options: [
      "Tất cả những gì tồn tại trong thế giới và trong tư duy con người",
      "Tất cả những gì tồn tại thực và tồn tại độc lập với ý thức của con người",
      "Tất cả những hình ảnh bên trong đầu óc con người do sự phản ánh thế giới",
      "Tất cả những tri thức khách quan mà con người đã có được"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-30",
    deck: "de2",
    number: 30,
    question: "Nguyên tắc phương pháp luận được rút ra từ Nguyên lý về sự phát triển trong triết học Mác – Lênin là:",
    options: [
      "Quan điểm toàn diện",
      "Quan điểm khách quan",
      "Quan điểm lịch sử - cụ thể",
      "Quan điểm phát triển"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-31",
    deck: "de2",
    number: 31,
    question: "Quy luật nào của phép biện chứng duy vật chỉ ra cách thức phát triển của thế giới vật chất:",
    options: [
      "Quy luật phủ định cái phủ định",
      "Quy luật nhân quả",
      "Quy luật lượng-chất",
      "Quy luật mâu thuẫn"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-32",
    deck: "de2",
    number: 32,
    question: "Tổng hợp nhưng thuộc tính khách quan vốn có của sự vật, nói lên sự vật là cái gì, phân biệt nó với cái khác. Đó là khái niệm nào:",
    options: [
      "Lượng.",
      "Chất",
      "Độ",
      "Điểm nút"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-33",
    deck: "de2",
    number: 33,
    question: "Quan điểm nào sau đây đối lập với chủ nghĩa duy vật biện chứng về sự phát triển:",
    options: [
      "Đấu tranh của các mặt đối lập để giải quyết mâu thuẫn",
      "Sự thay đổi về lượng dẫn đến sự thay đổi về chất và ngược lại",
      "Quá trình phủ định cái cũ và sự ra đời của cái mới",
      "Sự phát triển không diễn ra theo quy luật khách quan"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-34",
    deck: "de2",
    number: 34,
    question: "Tính quy định nói lên sự vật là nó chứ không phải cái khác trong một mối quan hệ nhất định, gọi là gì:",
    options: [
      "Chất",
      "Lượng",
      "Độ",
      "Bước nhảy"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-35",
    deck: "de2",
    number: 35,
    question: "Nguyên tắc phương pháp luận được rút ra từ Nguyên lý về mối liên hệ phổ biến trong triết học Mác – Lênin là:",
    options: [
      "Quan điểm thống nhất lý luận với thực tiễn",
      "Quan điểm khách quan",
      "Quan điểm lịch sử - cụ thể",
      "Quan điểm phát triển"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-36",
    deck: "de2",
    number: 36,
    question: "Nguyên lý cơ bản của phép biện chứng duy vật là nguyên lý nào:",
    options: [
      "Nguyên lý về sự tồn tại khách quan của vật chất",
      "Nguyên lý về sự vận động và đứng im của các sự vật",
      "Nguyên lý về mối liên hệ phổ biến và về sự phát triển",
      "Nguyên lý về tính liên tục và tính gián đoạn của thế giới vật chất"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-37",
    deck: "de2",
    number: 37,
    question: "Theo quan điểm của chủ nghĩa duy vật biện chứng, mối liên hệ giữa các sự vật có tính chất gì:",
    options: [
      "Tính ngẫu nhiên, chủ quan",
      "Tính khách quan, tính phổ biến, tính đa dạng",
      "Tính khách quan, tính đặc thù, tính đa dạng",
      "Tính khách quan, đa dạng"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-38",
    deck: "de2",
    number: 38,
    question: "Cơ sở lý luận của quan điểm toàn diện là nguyên lý nào:",
    options: [
      "Nguyên lý về sự phát triển",
      "Nguyên lý về mối liên hệ phổ biến",
      "Nguyên lý về sự tồn tại khách quan của thế giới vật chất",
      "Nguyên lý về tính đa dạng, phong phú của thế giới vật chất"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-39",
    deck: "de2",
    number: 39,
    question: "Quan điểm toàn diện, quan điểm lịch sử-cụ thể và quan điểm phát triển được rút ra từ:",
    options: [
      "Mối quan hệ giữa vật chất và ý thức",
      "Hai nguyên lý cơ bản của phép biện chứng duy vật",
      "Mối quan hệ giữa nhận thức và thực tiễn",
      "Các quy luật cơ bản của phép biện chứng duy vật"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-40",
    deck: "de2",
    number: 40,
    question: "Quy luật nào của phép biện chứng duy vật chỉ ra nguyên nhân, động lực phát triển của thế giới vật chất:",
    options: [
      "Quy luật phủ định cái phủ định",
      "Quy luật nhân quả",
      "Quy luật lượng-chất",
      "Quy luật mâu thuẫn"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-41",
    deck: "de2",
    number: 41,
    question: "Quy luật nào không phải là một trong các quy luật cơ bản của Phép biện chứng duy vật:",
    options: [
      "Quy luật phủ định cái phủ định",
      "Quy luật nhân quả",
      "Quy luật lượng-chất",
      "Quy luật mâu thuẫn"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-42",
    deck: "de2",
    number: 42,
    question: "Hai mặt đối lập ràng buộc nhau, tạo tiền đề tồn tại cho nhau, triết học gọi là:",
    options: [
      "Sự đấu tranh của hai mặt đối lập",
      "Sự thống nhất của hai mặt đối lập",
      "Sự chuyển hoá của hai mặt đối lập",
      "Sự tương đồng của các mặt đối lập"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-43",
    deck: "de2",
    number: 43,
    question: "Luận điểm sau đây thuộc trường phái triết học nào: “Sự thống nhất của các mặt đối lập loại trừ sự đấu tranh của các mặt đối lập”.",
    options: [
      "Chủ nghĩa duy vật siêu hình",
      "Chủ nghĩa duy vật biện chứng",
      "Chủ nghĩa duy tâm biện chứng",
      "Chủ nghĩa duy lý"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-44",
    deck: "de2",
    number: 44,
    question: "Trong hoạt động thực tiễn, sai lầm của trì trệ bảo thủ là do không tôn trọng quy luật nào của phép biện chứng duy vật:",
    options: [
      "Quy luật lượng – chất",
      "Quy luật phủ định của phủ định",
      "Quy luật mâu thuẫn",
      "Quy luật xã hội"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-45",
    deck: "de2",
    number: 45,
    question: "Trong hoạt động thực tiễn, sai lầm của việc không kế thừa những yếu tố tích cực, tiến bộ của cái cũ là do không tôn trọng quy luật nào của phép biện chứng duy vật:",
    options: [
      "Quy luật lượng – chất",
      "Quy luật phủ định của phủ định",
      "Quy luật mâu thuẫn",
      "Quy luật tự nhiên"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-46",
    deck: "de2",
    number: 46,
    question: "Trong hoạt động thực tiễn, sai lầm của việc không tạo điều kiện cho cái mới tích cực phát triển là do không tôn trọng quy luật nào của phép biện chứng duy vật:",
    options: [
      "Quy luật lượng – chất",
      "Quy luật phủ định của phủ định",
      "Quy luật mâu thuẫn",
      "Quy luật tự nhiên"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-47",
    deck: "de2",
    number: 47,
    question: "Hai mặt đối lập ràng buộc nhau, tạo tiền đề tồn tại cho nhau, triết học gọi là:",
    options: [
      "Sự đấu tranh của hai mặt đối lập.",
      "Sự thống nhất của hai mặt đối lập.",
      "Sự chuyển hoá của hai mặt đối lập.",
      "Sự tương đồng của các mặt đối lập."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-48",
    deck: "de2",
    number: 48,
    question: "Hai mặt đối lập còn tồn tại những yếu tố giống nhau, triết học gọi là:",
    options: [
      "Sự đấu tranh của hai mặt đối lập.",
      "Sự thống nhất của hai mặt đối lập.",
      "Sự chuyển hoá của hai mặt đối lập.",
      "Sự tương đồng của các mặt đối lập."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-49",
    deck: "de2",
    number: 49,
    question: "Theo quan điểm của chủ nghĩa duy vật biện chứng, quá trình hình thành ý thức là quá trình nào?",
    options: [
      "Tiếp thu sự tác động của thế giới bên ngoài",
      "Sáng tạo thuần túy trong tư duy con người",
      "Hoạt động kinh tế",
      "Hoạt động chủ động cải tạo thế giới và phản ánh sáng tạo thế giới"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-50",
    deck: "de2",
    number: 50,
    question: "Thực tiễn đóng vai trò gì với nhận thức:",
    options: [
      "Định hướng, quyết định",
      "Quan trọng, chỉ đường",
      "Cơ sở, động lực, mục đích",
      "Sáng tạo, xây dựng"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-51",
    deck: "de2",
    number: 51,
    question: "Nguyên tắc phương pháp luận được rút ra từ Quan hệ biện chứng giữa nhận thức và thực tiễn trong triết học Mác – Lênin là:",
    options: [
      "Quan điểm thống nhất lý luận với thực tiễn",
      "Quan điểm khách quan",
      "Quan điểm lịch sử - cụ thể",
      "Quan điểm phát triển"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-52",
    deck: "de2",
    number: 52,
    question: "Nhận thức lý tính khác với nhận thức cảm tính ở chỗ:",
    options: [
      "Nhận thức lý tính phản ánh được mối liên hệ bản chất; phản ánh sự vật hiện tượng kém sâu sắc hơn nhận thức cảm tính",
      "Nhận thức lý tính không ẩn chứa nguy cơ xa rời hiện thực, luôn phản ánh chính xác nhất.",
      "Nhận thức lý tính phản ánh, khái quát, trừu tượng, gián tiếp sự vật, hiện tượng trong tính tất yếu, chỉnh thể toàn diện.",
      "Nhận thức lý tính phản ánh cụ thể, rõ ràng, trực tiếp sự vật, hiện tượng trong tính tất yếu, chỉnh thể toàn diện."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-53",
    deck: "de2",
    number: 53,
    question: "Tiêu chuẩn để kiểm tra chân lý là:",
    options: [
      "Lý thuyết khoa học",
      "Tri thức của con người",
      "Thực tiễn",
      "Lý luận xã hội"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-54",
    deck: "de2",
    number: 54,
    question: "Nhận thức cảm tính bao gồm những hình thức nào:",
    options: [
      "Cảm giác, tri giác, biểu tượng",
      "Cảm giác, phán đoán, suy lý",
      "Tri giác, biểu tượng, phán đoán",
      "Cảm giác, tri giác, suy lý"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-55",
    deck: "de2",
    number: 55,
    question: "Đâu không phải là vai trò của thực tiễn đối với nhận thức:",
    options: [
      "Thực tiễn là mục đích của nhận thức",
      "Thực tiễn là cơ sở, động lực của nhận thức",
      "Thực tiễn là sự định hướng của nhận thức",
      "Thực tiễn là tiêu chuẩn để kiểm tra chân lí"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-56",
    deck: "de2",
    number: 56,
    question: "Hình thức liên kết các khái niệm, phản ánh mối liên hệ giữa các sự vật hiện tượng của thế giới trong ý thức con người, là hình thức nào của nhận thức trong các hình thức dưới đây:",
    options: [
      "Suy lý",
      "Phán đoán",
      "Biểu tượng",
      "Tri giác"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-57",
    deck: "de2",
    number: 57,
    question: "Quá trình con người sử dụng ngôn ngữ gọi tên đối tượng và khái quát những đặc trưng về đối tượng, là hình thức nào của nhận thức trong các hình thức dưới đây:",
    options: [
      "Suy lý",
      "Phán đoán",
      "Khái niệm",
      "Tri giác"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-58",
    deck: "de2",
    number: 58,
    question: "Nguyên tắc thống nhất giữa lý luận với thực tiễn là nguyên tắc được rút ra trực tiếp từ:",
    options: [
      "Lý luận về nhận thức",
      "Mối quan hệ giữa nhận thức và ý thức",
      "Mối quan hệ giữa khả năng và hiện thực",
      "Mối quan hệ giữa nội dung và hình thức"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-59",
    deck: "de2",
    number: 59,
    question: "Cơ sở lý luận của quan điểm thống nhất lý luận và thực tiễn là gì:",
    options: [
      "Nguyên lý về sự phát triển",
      "Nguyên lý về mối liên hệ phổ biến",
      "Lý luận về mối quan hệ biện chứng giữa vật chất và ý thức",
      "Lý luận về quan hệ biện chứng giữa nhận thức và thực tiễn"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-60",
    deck: "de2",
    number: 60,
    question: "Các nhân tố cơ bản của quá trình sản xuất là:",
    options: [
      "Công cụ lao động và đối tượng lao động",
      "Người lao động và môi trường lao động",
      "Tư liệu lao động và người lao động",
      "Tư liệu sản xuất và người lao động"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-61",
    deck: "de2",
    number: 61,
    question: "Lực lượng sản xuất bao gồm các yếu tố:",
    options: [
      "Tư liệu sản xuất và người lao động",
      "Tư liệu sản xuất, công cụ lao động và người lao động",
      "Tư liệu sản xuất, công cụ lao động, người lao động và phương tiện lao động",
      "Tư liệu sản xuất, công cụ lao động, phương tiện lao động và đối tượng lao động"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-62",
    deck: "de2",
    number: 62,
    question: "Lực lượng sản xuất biểu hiện mối quan hệ:",
    options: [
      "Mối quan hệ giữa các vật chất và tinh thần sản xuất",
      "Mối quan hệ giữa con người với con người",
      "Mối quan hệ giữa con người với tự nhiên",
      "Mối quan hệ giữa con người với tự nhiên và với nhau"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-63",
    deck: "de2",
    number: 63,
    question: "Cấu thành quan hệ sản xuất bao gồm các mặt cơ bản là:",
    options: [
      "Quan hệ về sở hữu công cụ sản xuất; Quan hệ về chi phối quá trình sản xuất; Quan hệ về phân chia địa vị trong sản xuất",
      "Quan hệ về sở hữu đất đai, tài nguyên; Quan hệ về quản lý kinh tế - xã hội; Quan hệ về phân phối tư liệu sản xuất",
      "Quan hệ về sở hữu tư liệu sản xuất; Quan hệ về tổ chức, quản lý quá trình sản xuất; Quan hệ về phân phối sản phẩm",
      "Quan hệ về sở hữu tư liệu sản xuất; Quan hệ về quản lý tài nguyên, cơ sở vật chất; Quan hệ về phân phối sản phẩm"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-64",
    deck: "de2",
    number: 64,
    question: "Nội dung quy luật quan hệ sản xuất (QHSX) phải phù hợp với trình độ lực lượng sản xuất (LLSX) là:",
    options: [
      "Sự phát triển của LLSX đòi hỏi QHSX phải phù hợp theo; và khi QHSX phù hợp sẽ thúc đẩy LLSX phát triển",
      "Sự phát triển của QHSX đòi hỏi LLSX phải phù hợp theo; và khi LLSX phù hợp sẽ thúc đẩy QHSX phát triển",
      "Sự phát triển của LLSX đòi hỏi trình độ kỹ thuật phải phù hợp theo; và khi trình độ kỹ thuật phù hợp sẽ thúc đẩy LLSX phát triển",
      "Sự phát trển của QHSX đòi hỏi trình độ quản lý phải phù hợp theo; và khi trình độ quản lý phù hợp sẽ thúc đẩy QHSX phát triển"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-65",
    deck: "de2",
    number: 65,
    question: "Cơ sở hạ tầng là:",
    options: [
      "Toàn bộ đất đai, máy móc, phương tiện để sản xuất",
      "Toàn bộ những quan hệ sản xuất hợp thành cơ cấu kinh tế của xã hội",
      "Toàn bộ những thành phần kinh tế của một xã hội",
      "Toàn bộ điều kiên vật chất và tinh thần của xã hội"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-66",
    deck: "de2",
    number: 66,
    question: "Kiến trúc thượng tầng là:",
    options: [
      "Hệ thống các hình thái ý thức xã hội, cùng với các thiết chế chính trị - xã hội tương ứng, được hình thành trên một cơ sở hạ tầng nhất định",
      "Hệ thống các hình thái văn hóa xã hội, cùng với các thiết chế tổ chức nhà nước tương ứng, được hình thành theo cơ sở hạ tầng nhất định",
      "Hệ thống các hình thái tinh thần của xã hội, cùng với các thiết chế pháp quyền tương ứng, được hình thành trên một cơ sở kinh tế nhất định",
      "Hệ thống các hình thái tồn tại xã hội, cùng với các thiết chế quản lý xã hội tương ứng, được hình thành trên một cơ sở hạ tầng nhất định"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-67",
    deck: "de2",
    number: 67,
    question: "Trong mối quan hệ biện chứng giữa cơ sở hạ tầng (CSHT) và kiến trúc thượng tầng (KTTT) thì:",
    options: [
      "CSHT quyết định KTTT",
      "KTTT quyết định CSHT",
      "Tuỳ thuộc vào thời đại kinh tế cụ thể mà xác định CSHT quyết định KTTT, hay KTTT quyết định CSHT",
      "Không cái nào quyết định cái nào"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-68",
    deck: "de2",
    number: 68,
    question: "Quy luật xã hội giữ vai trò quyết định đối với sự vận động và phát triển của xã hội là:",
    options: [
      "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng quyết định kiến trúc thượng tầng",
      "Quy luật tồn tại xã hội quyết định ý thức xã hội",
      "Quy luật về sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất",
      "Quy luật đấu tranh giai cấp"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-69",
    deck: "de2",
    number: 69,
    question: "Nguồn gốc vận động và phát triển của hình thái kinh tế - xã hội là do:",
    options: [
      "Sự tăng lên không ngừng của năng xuất lao động",
      "Sự phát triển liên tục của lực lượng sản xuất",
      "Quần chúng nhân dân không ngừng nổi dậy đấu tranh chống các thế lực phản động trong xã hội",
      "Mâu thuẫn giai - tầng trong xã hội, sự thay đổi của quan hệ sản xuất"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-70",
    deck: "de2",
    number: 70,
    question: "Nguyên nhân dẫn đến sự xuất hiện giai cấp là do:",
    options: [
      "Từ chế độ chiếm hữu nô lệ và phân công lao động xã hội",
      "Phân công lao động xã hội và xuất hiện chế độ tư hữu",
      "Từ chế độ người bóc lột người và phân công lao động xã hội",
      "Từ chế độ lao động làm thuê và xuất hiện chế độ tư hữu"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-71",
    deck: "de2",
    number: 71,
    question: "Để xoá bỏ giai cấp trước hết phải xoá bỏ chế độ:",
    options: [
      "Chế độ người bóc lột người",
      "Chế độ xã hội có phân chia thành đẳng cấp",
      "Chế độ tư bản chủ nghĩa",
      "Chế độ tư hữu"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-72",
    deck: "de2",
    number: 72,
    question: "Nguyên nhân cơ bản gây ra mâu thuẫn đối kháng giữa các giai cấp trong xã hội:",
    options: [
      "Sự khác nhau về tư tưởng, lối sống",
      "Sự đối lập về lợi ích cơ bản – lợi ích kinh tế",
      "Sự khác nhau về tài sản giữa người giàu và người nghèo",
      "Sự khác nhau về địa vị trong thang bậc của trật tự xã hội"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-73",
    deck: "de2",
    number: 73,
    question: "Vai trò của đấu tranh giai cấp trong các xã hội có gia cấp đối kháng:",
    options: [
      "Là con đường tiến bộ xã hội. Hình thành chế độ mới, phát triển hơn",
      "Là phương thức vận động của lịch sử. Hình thành xu hướng phát triển nhân loại",
      "Là động lực tiến bộ lịch sử. Hình thành xã hội mới, tiến bộ hơn",
      "Là điều kiện tiến bộ lịch sử. Hình thành nền văn minh nhân loại"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-74",
    deck: "de2",
    number: 74,
    question: "Thực chất của cuộc đấu tranh giai cấp là nhằm giải quyết mâu thuẫn về lợi ích giữa các giai cấp:",
    options: [
      "Giữa giai cấp bóc lột và giai cấp bị bóc lột",
      "Giữa giai cấp thống trị và giai cấp bị trị",
      "Giữa giai cấp cơ bản và giai cấp không cơ bản",
      "Giữa giai cấp bóc lột và giai cấp không cơ bản"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-75",
    deck: "de2",
    number: 75,
    question: "Theo C.Mác: Trong tính hiện thực của nó, bản chất con người là:",
    options: [
      "Tổng hòa các mặt thiện và ác",
      "Tổng hòa các yếu tố tự nhiên và xã hội",
      "Tổng hòa các tính chất di truyền và rèn luyện",
      "Tổng hòa những quan hệ xã hội"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-76",
    deck: "de2",
    number: 76,
    question: "Con người sẽ bộc lộ được bản chất xã hội của mình khi:",
    options: [
      "Khi tồn tại trong các quan hệ xã hội",
      "Khi thoát ly khỏi điều kiện lịch sử nhất định",
      "Khi tồn tại trong các quan hệ của tự nhiên",
      "Khi hoạt tách rời quan hệ xã hội"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-77",
    deck: "de2",
    number: 77,
    question: "Nguyên nhân trực tiếp làm xuất hiện nhà nước là:",
    options: [
      "Sự thỏa thuận của mọi tầng lớp trong xã hội",
      "Những mâu thuẫn giai cấp không thể điều hòa được",
      "Lý tưởng cao đẹp của các lãnh tụ cách mạng kết hợp các giai tầng lại với nhau",
      "Do sự xung đột của các thế lực tôn giáo trong xã hội"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-78",
    deck: "de2",
    number: 78,
    question: "Cách mạng xã hội là:",
    options: [
      "Là sự thay đổi chủ yếu vế chất, từ hình thái kinh tế - xã hội cũ, lên hình thái kinh tế -xã hội mới; Là thời cơ, bước ngoặt giải quyết mâu thuẫn và lợi ích giai cấp",
      "Là sự thay đổi to lớn về chất, từ hình thái kinh tế - xã hội này, sang hình thái kinh tế - xã hội khác; Là bước tiến quyết định trong giải quyết mâu thuẫn, đối kháng giai cấp",
      "Sự thay đổi căn bản về chất, từ hình thái kinh tế - xã hội này, lên hình thái kinh tế - xã hội cao hơn; Là đỉnh cao, điểm nút giải quyết mâu thuẫn, đối kháng giai cấp",
      "Là sự thay đổi thật sự về chất, từ hình thái kinh tế - xã hội thấp lên hình thái kinh tế - xã hội cao; Là thời điểm quyết định giải quyết mâu thuẫn và đối kháng giai cấp"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-79",
    deck: "de2",
    number: 79,
    question: "Quy luật xã hội giữ vai trò quyết định đối với sự vận động và phát triển của xã hội là:",
    options: [
      "Quy luật về mối quan hệ biện chứng giữa cơ sở hạ tầng quyết định kiến trúc thượng tầng",
      "Quy luật tồn tại xã hội quyết định ý thức xã hội",
      "Quy luật về sự phù hợp của quan hệ sản xuất với trình độ phát triển của lực lượng sản xuất",
      "Quy luật đấu tranh giai cấp"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-80",
    deck: "de2",
    number: 80,
    question: "Vai trò của quần chúng nhân dân trong lịch sử:",
    options: [
      "Là chủ thể sáng tạo ra của cải vật chất cho xã hội tồn tại, phát triển",
      "Là chủ thế sáng tạo chân chính ra lịch sử, quyết định sự phát triển của lịch sử",
      "Là chủ thể của các cuộc cách mạng xã hội, đưa xã hội phát triển",
      "Là chủ thể đấu tranh giai cấp, là động lực phát triển của lịch sử"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-81",
    deck: "de2",
    number: 81,
    question: "Vai trò cá nhân người lãnh đạo của quần chúng nhân dân là:",
    options: [
      "Có ý nghĩa thúc đẩy tiến bộ lịch sử, văn minh nhân loại trong mọi thời đại",
      "Có ý nghĩa quyết định toàn bộ lịch sử tiến hóa nhân loại, làm nên thắng lợi của các cuộc cách mạng xã hội.",
      "Có ý nghĩa quyết định trực tiếp trực đến toàn bộ lịch sử tiến hóa nhân loại, làm nên các thời đại văn minh trong lịch sử.",
      "Có ý nghĩa quyết định trực tiếp đến thành công hay thất bại của các phong trào cách mạng trong từng hoàn cảnh cụ thể."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-82",
    deck: "de2",
    number: 82,
    question: "Những phẩm chất cơ bản mà người lãnh tụ của quần chúng nhân dân cần có là:",
    options: [
      "Trí tuệ uyên bác vượt trội; Năng lực tổ chức, tập hợp quần chúng; Phẩm chất đạo đức, ý chí phục vụ nhân dân.",
      "Trí tuệ thông minh, sáng suốt; Được quần chúng tín nhiệm, bầu lên; Phẩm chất đạo đức hiền lành, trung thực.",
      "Trí tuệ năng động, sáng tạo; Thương yêu quần chúng, nhân dân; Phẩm chất trong sáng, hòa đồng với giai cấp và dân tộc.",
      "Trí tuệ nhìn xa, trông rộng; Năng lực chuyên môn vững vàng; Phẩm chất thẳng thắn, trung thực."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-83",
    deck: "de2",
    number: 83,
    question: "Nguyên nhân sâu xa dẫn đến cách mạng xã hội là:",
    options: [
      "Mâu thuẫn về quan điểm chính trị giữa những lực lượng xã hội khác nhau",
      "Mâu thuẫn giữa giai cấp cách mạng và giai cấp phản cách mạng",
      "Mâu thuẫn giữa lực lượng sản xuất và quan hệ sản xuất",
      "Mâu thuẫn giữa nhân dân nghèo khổ với giới quan chức giàu có"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-84",
    deck: "de2",
    number: 84,
    question: "Cách mạng vô sản là một cuộc cách mạng xã hội mới về chất, vì:",
    options: [
      "Vì nó lôi kéo được đông đảo quần chúng cần lao tham gia giành chính quyền",
      "Vì nó do giai cấp vô sản lãnh đạo",
      "Vì nó sử dụng bạo lực cách mạng để giành lấy chính quyền",
      "Vì nó sẽ xóa bỏ hoàn toàn chế độ người bóc lột người"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-85",
    deck: "de2",
    number: 85,
    question: "Quan điểm của chủ nghĩa duy vật lịch sử, con người là:",
    options: [
      "Một thực thể tự nhiên mang đặc tính xã hội",
      "Một loài động vật bậc cao có lý trí",
      "Một thực thể tự nhiên thoát khỏi loài động vật",
      "Một bộ phận của giới tự nhiên biết sản xuất vật chất"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-86",
    deck: "de2",
    number: 86,
    question: "Theo C.Mác: Trong tính hiện thực của nó, bản chất con người là:",
    options: [
      "Tổng hòa các mặt thiện và ác",
      "Tổng hòa các yếu tố tự nhiên và xã hội",
      "Tổng hòa các tính chất di truyền và rèn luyện",
      "Tổng hòa những quan hệ xã hội"
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-87",
    deck: "de2",
    number: 87,
    question: "Con người sẽ bộc lộ được bản chất xã hội của mình khi:",
    options: [
      "Khi tồn tại trong các quan hệ xã hội",
      "Khi thoát ly khỏi điều kiện lịch sử nhất định",
      "Khi tồn tại trong các quan hệ của tự nhiên",
      "Khi hoạt tách rời quan hệ xã hội"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-88",
    deck: "de2",
    number: 88,
    question: "Cơ sở ra đời của nhà nước là do:",
    options: [
      "Yêu cầu tổ chức, tập hợp lực lượng chống thiên tai, địch họa",
      "Yêu cầu tập hợp lực lượng đấu tranh bảo vệ tổ quốc",
      "Yêu cầu của đấu tranh giai cấp, là công cụ của giai cấp cầm quyền",
      "Yêu cầu của quản lý xã hội, mở rộng hợp tác quốc tế"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-89",
    deck: "de2",
    number: 89,
    question: "Kiểu nhà nước đầu tiên trong lịch sử là:",
    options: [
      "Nhà nước phong kiến",
      "Nhà nước chủ nô",
      "Nhà nước tư sản",
      "Nhà nước vô sản"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-90",
    deck: "de2",
    number: 90,
    question: "Các cá nhân không hòa tan với nhau trong tập thể là do:",
    options: [
      "Do có nhu cầu khác nhau",
      "Do có lợi ích và mục đích khác nhau",
      "Do có nhân cách khác nhau",
      "Do có hoàn cảnh khác nhau"
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-91",
    deck: "de2",
    number: 91,
    question: "Quần chúng nhân dân là:",
    options: [
      "Là những người sản xuất ra của cải vật chất, những bộ phận dân cư chống lại giai cấp thống trị, những bộ phận thúc đẩy sự tiến bộ xã hội",
      "Chỉ những người thuộc giai cấp bị trị và tầng lớp trí thức",
      "Tất cả các giai cấp, tầng lớp trong một xã hội",
      "Chỉ những bộ phận nghèo khổ, thất học trong xã hội"
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-92",
    deck: "de2",
    number: 92,
    question: "Vai trò của quần chúng nhân dân trong lịch sử:",
    options: [
      "Là chủ thể sáng tạo ra của cải vật chất cho xã hội tồn tại, phát triển",
      "Là chủ thế sáng tạo chân chính ra lịch sử, quyết định sự phát triển của lịch sử",
      "Là chủ thể của các cuộc cách mạng xã hội, đưa xã hội phát triển",
      "Là chủ thể đấu tranh giai cấp, là động lực phát triển của lịch sử"
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-93",
    deck: "de2",
    number: 93,
    question: "Vai trò cá nhân người lãnh đạo của quần chúng nhân dân là:",
    options: [
      "Có ý nghĩa thúc đẩy tiến bộ lịch sử, văn minh nhân loại trong mọi thời đại",
      "Có ý nghĩa quyết định toàn bộ lịch sử tiến hóa nhân loại, làm nên thắng lợi của các cuộc cách mạng xã hội.",
      "Có ý nghĩa quyết định trực tiếp trực đến toàn bộ lịch sử tiến hóa nhân loại, làm nên các thời đại văn minh trong lịch sử.",
      "Có ý nghĩa quyết định trực tiếp đến thành công hay thất bại của các phong trào cách mạng trong từng hoàn cảnh cụ thể."
    ],
    answer: 3,
    explanation: ""
  },
  {
    id: "de2-94",
    deck: "de2",
    number: 94,
    question: "Những phẩm chất cơ bản mà người lãnh tụ của quần chúng nhân dân cần có là:",
    options: [
      "Trí tuệ uyên bác vượt trội; Năng lực tổ chức, tập hợp quần chúng; Phẩm chất đạo đức, ý chí phục vụ nhân dân.",
      "Trí tuệ thông minh, sáng suốt; Được quần chúng tín nhiệm, bầu lên; Phẩm chất đạo đức hiền lành, trung thực.",
      "Trí tuệ năng động, sáng tạo; Thương yêu quần chúng, nhân dân; Phẩm chất trong sáng, hòa đồng với giai cấp và dân tộc.",
      "Trí tuệ nhìn xa, trông rộng; Năng lực chuyên môn vững vàng; Phẩm chất thẳng thắn, trung thực."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-95",
    deck: "de2",
    number: 95,
    question: "Chọn cụm từ thích hợp điềm vào chỗ trống: Nhận thức là ..... tích cực, sáng tạo thế giới khách quan vào bộ óc con người trên cơ cở thực tiễn, nhằm sáng tạo ra những tri thức về thế giới khách quan đó.",
    options: [
      "Sự phản ánh.",
      "Sự tác động.",
      "Quá trình phản ánh.",
      "Sự vận động."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-96",
    deck: "de2",
    number: 96,
    question: "Thực tiễn là gì?",
    options: [
      "Là hoạt động sản xuất vật chất của con người.",
      "Là hoạt động vật chất và tinh thần của con người.",
      "Là hoạt động vật chất có mục đích mang tính lịch sử - xã hội của con người nhằm cải tạo tự nhiên và xã hội.",
      "Là hoạt động của con người nhằm cải tạo xã hội."
    ],
    answer: 2,
    explanation: ""
  },
  {
    id: "de2-97",
    deck: "de2",
    number: 97,
    question: "Đấu tranh giai cấp, đấu tranh giải phóng dân tộc, đấu tranh cho hòa bình, dân chủ, tiến bộ xã hội là nội dung của hoạt động nào?",
    options: [
      "Hoạt động sản xuất vật chất.",
      "Hoạt động chính trị - xã hội.",
      "Hoạt động thực nghiệm khoa học.",
      "Hoạt động nhận thức."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-98",
    deck: "de2",
    number: 98,
    question: "Trong các hình thức của hoạt động thực tiễn, hoạt động nào giữ vai trò quyết định?",
    options: [
      "Hoạt động sản xuất vật chất.",
      "Hoạt động chính trị - xã hội.",
      "Thực nghiệm khoa học.",
      "Chúng có vai trò như nhau."
    ],
    answer: 0,
    explanation: ""
  },
  {
    id: "de2-99",
    deck: "de2",
    number: 99,
    question: "Hoạt động tất yếu, đầu tiên của con người và xã hội loài người là hoạt động nào?",
    options: [
      "Hoạt động sinh hoạt tín ngưỡng – tôn giáo.",
      "Hoạt động sản xuất vật chất.",
      "Hoạt động thực nghiệm khoa học.",
      "Hoạt động chính trị - xã hội."
    ],
    answer: 1,
    explanation: ""
  },
  {
    id: "de2-100",
    deck: "de2",
    number: 100,
    question: "Theo quan điểm của triết học Mác – Lênin, nguyên nhân trực tiếp của sự xuất hiện giai cấp là gì?",
    options: [
      "Sự phát triển của lực lượng sản xuất làm cho năng suất lao động tăng lên, xuất hiện \"của dư\".",
      "Sự xuất hiện chế độ tư hữu về tư liệu sản xuất.",
      "Các cuộc chiến tranh, những thủ đoạn cướp bóc, những hành vi bạo lực trong xã hội.",
      "Cả ba phương án kia đều đúng."
    ],
    answer: 1,
    explanation: ""
  }
];

// ================= LOGIC ỨNG DỤNG =================
const STORAGE_KEY = "triet_hoc_quiz_state_v1";
const OPTION_LETTERS = ["A", "B", "C", "D", "E"];

const QUESTION_MAP = new Map(QUIZ_DATA.map((q) => [q.id, q]));

let state = {
  deck: "all", // 'all' | 'de1' | 'de2'
  mode: "practice", // 'practice' | 'exam' | 'flashcard'
  shuffleQuestions: false,
  shuffleOptions: false,
  questionOrder: [], // mảng các id câu hỏi theo thứ tự hiển thị
  optionOrders: {}, // { [qId]: [origIndex0, origIndex1, ...] }
  answers: {}, // { [qId]: origOptionIndex }
  flashcardStatus: {}, // { [qId]: 'known' | 'unknown' }
  isFlipped: false,
  submitted: false,
  currentIndex: 0,
  reviewFilter: "all" // 'all' | 'wrong' | 'correct' | 'unanswered'
};

// DOM Elements
const els = {
  selectDeck: document.getElementById("select-deck"),
  modePractice: document.getElementById("mode-practice"),
  modeExam: document.getElementById("mode-exam"),
  modeFlashcard: document.getElementById("mode-flashcard"),
  toggleShuffleQ: document.getElementById("toggle-shuffle-questions"),
  toggleShuffleOpt: document.getElementById("toggle-shuffle-options"),
  progressText: document.getElementById("progress-text"),
  btnResetProgress: document.getElementById("btn-reset-progress"),

  resultBanner: document.getElementById("result-banner"),
  resultPercent: document.getElementById("result-percent"),
  resultTitle: document.getElementById("result-title"),
  resultStats: document.getElementById("result-stats"),
  btnRetryWrong: document.getElementById("btn-retry-wrong"),
  wrongCount: document.getElementById("wrong-count"),
  btnRestartDeck: document.getElementById("btn-restart-deck"),

  questionCard: document.getElementById("question-card"),
  qDeckBadge: document.getElementById("q-deck-badge"),
  qCounter: document.getElementById("q-counter"),
  qText: document.getElementById("q-text"),
  optionsList: document.getElementById("options-list"),
  feedbackBox: document.getElementById("feedback-box"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackDesc: document.getElementById("feedback-desc"),

  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnSubmitExam: document.getElementById("btn-submit-exam"),

  flashcardStage: document.getElementById("flashcard-stage"),
  fcDeckBadge: document.getElementById("fc-deck-badge"),
  fcCounter: document.getElementById("fc-counter"),
  flashcardCard: document.getElementById("flashcard-card"),
  fcQuestionText: document.getElementById("fc-question-text"),
  fcOptionsPreview: document.getElementById("fc-options-preview"),
  fcAnswerLetter: document.getElementById("fc-answer-letter"),
  fcAnswerText: document.getElementById("fc-answer-text"),
  fcExplanation: document.getElementById("fc-explanation"),
  btnFcUnknown: document.getElementById("btn-fc-unknown"),
  btnFcFlip: document.getElementById("btn-fc-flip"),
  btnFcKnown: document.getElementById("btn-fc-known"),
  btnFcPrev: document.getElementById("btn-fc-prev"),
  btnFcNext: document.getElementById("btn-fc-next"),
  btnFcRetryUnknown: document.getElementById("btn-fc-retry-unknown"),
  fcUnknownCount: document.getElementById("fc-unknown-count"),

  navSidebar: document.querySelector(".nav-card"),
  btnToggleNav: document.getElementById("btn-toggle-nav"),
  navGrid: document.getElementById("nav-grid"),

  reviewSection: document.getElementById("review-section"),
  reviewList: document.getElementById("review-list"),
  filterChips: document.querySelectorAll(".filter-chip")
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDeckQuestions(deckKey) {
  if (deckKey === "de1") return QUIZ_DATA.filter((q) => q.deck === "de1");
  if (deckKey === "de2") return QUIZ_DATA.filter((q) => q.deck === "de2");
  return QUIZ_DATA;
}

function buildOptionOrders(questionIds, shouldShuffle) {
  const orders = {};
  for (const qId of questionIds) {
    const q = QUESTION_MAP.get(qId);
    if (!q) continue;
    const indices = q.options.map((_, idx) => idx);
    orders[qId] = shouldShuffle ? shuffleArray(indices) : indices;
  }
  return orders;
}

function initOrderForDeck(deckKey, customIds = null) {
  const baseIds = customIds || getDeckQuestions(deckKey).map((q) => q.id);
  state.questionOrder = state.shuffleQuestions ? shuffleArray(baseIds) : baseIds;
  state.optionOrders = buildOptionOrders(state.questionOrder, state.shuffleOptions);
  state.currentIndex = 0;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Không thể lưu vào localStorage:", err);
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.questionOrder) || parsed.questionOrder.length === 0) {
      return false;
    }
    const validIds = parsed.questionOrder.filter((id) => QUESTION_MAP.has(id));
    if (validIds.length === 0) return false;

    state = {
      ...state,
      ...parsed,
      questionOrder: validIds
    };
    if (state.currentIndex >= state.questionOrder.length) {
      state.currentIndex = 0;
    }
    return true;
  } catch (err) {
    console.warn("Lỗi đọc localStorage:", err);
    return false;
  }
}

function getStats() {
  let correct = 0;
  let wrong = 0;
  let answered = 0;

  if (state.mode === "flashcard") {
    for (const qId of state.questionOrder) {
      const status = state.flashcardStatus[qId];
      if (status === "known") {
        answered++;
        correct++;
      } else if (status === "unknown") {
        answered++;
        wrong++;
      }
    }
  } else {
    for (const qId of state.questionOrder) {
      const q = QUESTION_MAP.get(qId);
      if (!q) continue;
      const selected = state.answers[qId];
      if (selected !== undefined) {
        answered++;
        if (selected === q.answer) correct++;
        else wrong++;
      }
    }
  }

  const total = state.questionOrder.length;
  const unanswered = total - answered;
  return { total, answered, correct, wrong, unanswered };
}

function renderControls() {
  els.selectDeck.value = state.deck;
  els.modePractice.classList.toggle("active", state.mode === "practice");
  els.modeExam.classList.toggle("active", state.mode === "exam");
  els.modeFlashcard.classList.toggle("active", state.mode === "flashcard");
  els.toggleShuffleQ.checked = state.shuffleQuestions;
  els.toggleShuffleOpt.checked = state.shuffleOptions;

  const { total, answered, correct } = getStats();
  if (state.mode === "flashcard") {
    els.progressText.textContent = `Đã thuộc: ${correct} / ${total}`;
  } else {
    els.progressText.textContent = `Đã làm: ${answered} / ${total}`;
  }
}

function renderResultBanner() {
  const showBanner = state.mode === "exam" && state.submitted;
  els.resultBanner.classList.toggle("hidden", !showBanner);
  if (!showBanner) return;

  const { total, correct, wrong, unanswered } = getStats();
  const percent = total > 0 ? Math.round((correct / total) * 100) : 0;

  els.resultPercent.textContent = `${percent}%`;
  els.resultTitle.textContent = `Hoàn thành bài thi (${correct}/${total} câu đúng)`;
  els.resultStats.textContent = `Đúng: ${correct} | Sai: ${wrong} | Chưa làm: ${unanswered}`;

  const wrongOrUnansweredCount = wrong + unanswered;
  if (wrongOrUnansweredCount > 0) {
    els.wrongCount.textContent = wrongOrUnansweredCount;
    els.btnRetryWrong.classList.remove("hidden");
  } else {
    els.btnRetryWrong.classList.add("hidden");
  }
}

function renderCurrentQuestion() {
  const total = state.questionOrder.length;
  if (total === 0) {
    els.qText.textContent = "Không có câu hỏi nào trong bộ đề này.";
    els.optionsList.innerHTML = "";
    return;
  }

  const qId = state.questionOrder[state.currentIndex];
  const q = QUESTION_MAP.get(qId);
  const optOrder = state.optionOrders[qId] || q.options.map((_, i) => i);
  const selectedOrigIdx = state.answers[qId];
  const hasAnswered = selectedOrigIdx !== undefined;
  const showReveal =
    (state.mode === "practice" && hasAnswered) ||
    (state.mode === "exam" && state.submitted);

  els.qDeckBadge.textContent = q.deck === "de1" ? `Đề 1 · Câu gốc ${q.number}` : `Đề 2 · Câu gốc ${q.number}`;
  els.qCounter.textContent = `Câu ${state.currentIndex + 1} / ${total}`;
  els.qText.textContent = q.question;

  // Render options
  els.optionsList.innerHTML = "";
  let correctDisplayLetter = "";

  optOrder.forEach((origIdx, displayIdx) => {
    const letter = OPTION_LETTERS[displayIdx] || String(displayIdx + 1);
    if (origIdx === q.answer) {
      correctDisplayLetter = letter;
    }

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";

    if (showReveal) {
      if (origIdx === q.answer) {
        btn.classList.add("correct");
      } else if (origIdx === selectedOrigIdx) {
        btn.classList.add("wrong");
      }
      btn.disabled = true;
    } else if (origIdx === selectedOrigIdx) {
      btn.classList.add("selected");
    }

    const keySpan = document.createElement("span");
    keySpan.className = "option-key";
    keySpan.textContent = letter;

    const labelSpan = document.createElement("span");
    labelSpan.className = "option-label";
    labelSpan.textContent = q.options[origIdx];

    btn.appendChild(keySpan);
    btn.appendChild(labelSpan);

    btn.addEventListener("click", () => handleSelectOption(qId, origIdx));
    els.optionsList.appendChild(btn);
  });

  // Feedback box
  if (showReveal) {
    const isCorrect = selectedOrigIdx === q.answer;
    els.feedbackBox.classList.remove("hidden", "is-correct", "is-wrong");
    els.feedbackBox.classList.add(isCorrect ? "is-correct" : "is-wrong");

    if (!hasAnswered) {
      els.feedbackTitle.textContent = "Bạn chưa chọn đáp án cho câu này.";
      els.feedbackDesc.textContent = `Đáp án đúng là ${correctDisplayLetter}: ${q.options[q.answer]}`;
    } else if (isCorrect) {
      els.feedbackTitle.textContent = "Chính xác!";
      els.feedbackDesc.textContent = q.explanation
        ? q.explanation
        : `Đáp án đúng là ${correctDisplayLetter}.`;
    } else {
      els.feedbackTitle.textContent = "Chưa chính xác!";
      const baseMsg = `Đáp án đúng là ${correctDisplayLetter}: ${q.options[q.answer]}`;
      els.feedbackDesc.textContent = q.explanation ? `${baseMsg} — ${q.explanation}` : baseMsg;
    }
  } else {
    els.feedbackBox.classList.add("hidden");
  }

  // Footer buttons
  els.btnPrev.disabled = state.currentIndex === 0;
  els.btnNext.disabled = state.currentIndex === total - 1;

  const showSubmit = state.mode === "exam" && !state.submitted;
  els.btnSubmitExam.classList.toggle("hidden", !showSubmit);
}

function renderFlashcard() {
  const total = state.questionOrder.length;
  if (total === 0) {
    els.fcQuestionText.textContent = "Không có câu hỏi nào trong bộ đề này.";
    els.fcOptionsPreview.innerHTML = "";
    return;
  }

  const qId = state.questionOrder[state.currentIndex];
  const q = QUESTION_MAP.get(qId);
  const optOrder = state.optionOrders[qId] || q.options.map((_, i) => i);

  els.fcDeckBadge.textContent = q.deck === "de1" ? `Đề 1 · Câu gốc ${q.number}` : `Đề 2 · Câu gốc ${q.number}`;
  els.fcCounter.textContent = `Thẻ ${state.currentIndex + 1} / ${total}`;
  els.fcQuestionText.textContent = q.question;

  els.fcOptionsPreview.innerHTML = "";
  let correctDisplayLetter = "";

  optOrder.forEach((origIdx, displayIdx) => {
    const letter = OPTION_LETTERS[displayIdx] || String(displayIdx + 1);
    if (origIdx === q.answer) {
      correctDisplayLetter = letter;
    }
    const li = document.createElement("li");
    const keySpan = document.createElement("span");
    keySpan.className = "fc-opt-key";
    keySpan.textContent = `${letter}.`;
    const textSpan = document.createElement("span");
    textSpan.textContent = q.options[origIdx];
    li.appendChild(keySpan);
    li.appendChild(textSpan);
    els.fcOptionsPreview.appendChild(li);
  });

  els.fcAnswerLetter.textContent = correctDisplayLetter;
  els.fcAnswerText.textContent = q.options[q.answer];

  if (q.explanation) {
    els.fcExplanation.textContent = q.explanation;
    els.fcExplanation.classList.remove("hidden");
  } else {
    els.fcExplanation.classList.add("hidden");
  }

  els.flashcardCard.classList.toggle("is-flipped", Boolean(state.isFlipped));
  els.flashcardCard.setAttribute("aria-pressed", String(Boolean(state.isFlipped)));

  const fcStatus = state.flashcardStatus[qId];
  els.btnFcKnown.classList.toggle("is-active", fcStatus === "known");
  els.btnFcUnknown.classList.toggle("is-active", fcStatus === "unknown");

  els.btnFcPrev.disabled = state.currentIndex === 0;
  els.btnFcNext.disabled = state.currentIndex === total - 1;

  const unknownCount = state.questionOrder.filter((id) => state.flashcardStatus[id] === "unknown").length;
  if (unknownCount > 0) {
    els.fcUnknownCount.textContent = unknownCount;
    els.btnFcRetryUnknown.classList.remove("hidden");
  } else {
    els.btnFcRetryUnknown.classList.add("hidden");
  }
}

function renderNavigator() {
  els.navGrid.innerHTML = "";
  const isRevealedMode = state.mode === "practice" || (state.mode === "exam" && state.submitted);

  state.questionOrder.forEach((qId, idx) => {
    const q = QUESTION_MAP.get(qId);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-item";
    btn.textContent = idx + 1;

    if (idx === state.currentIndex) {
      btn.classList.add("active");
    }

    if (state.mode === "flashcard") {
      const status = state.flashcardStatus[qId];
      if (status === "known") btn.classList.add("correct");
      else if (status === "unknown") btn.classList.add("wrong");
    } else {
      const selected = state.answers[qId];
      if (selected !== undefined) {
        if (isRevealedMode) {
          btn.classList.add(selected === q.answer ? "correct" : "wrong");
        } else {
          btn.classList.add("answered");
        }
      }
    }

    btn.addEventListener("click", () => {
      state.currentIndex = idx;
      state.isFlipped = false;
      saveState();
      renderAll();
    });

    els.navGrid.appendChild(btn);
  });
}

function renderReviewList() {
  const showReview = state.mode === "exam" && state.submitted;
  els.reviewSection.classList.toggle("hidden", !showReview);
  if (!showReview) return;

  els.filterChips.forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === state.reviewFilter);
  });

  els.reviewList.innerHTML = "";

  state.questionOrder.forEach((qId, idx) => {
    const q = QUESTION_MAP.get(qId);
    const optOrder = state.optionOrders[qId] || q.options.map((_, i) => i);
    const selected = state.answers[qId];
    const isUnanswered = selected === undefined;
    const isCorrect = !isUnanswered && selected === q.answer;

    if (state.reviewFilter === "correct" && !isCorrect) return;
    if (state.reviewFilter === "wrong" && (isUnanswered || isCorrect)) return;
    if (state.reviewFilter === "unanswered" && !isUnanswered) return;

    const item = document.createElement("div");
    item.className = "review-item";
    if (isUnanswered) item.classList.add("is-unanswered");
    else if (isCorrect) item.classList.add("is-correct");
    else item.classList.add("is-wrong");

    const title = document.createElement("p");
    title.className = "review-q-title";
    title.textContent = `Câu ${idx + 1}: ${q.question}`;
    item.appendChild(title);

    const correctDisplayIdx = optOrder.indexOf(q.answer);
    const correctLetter = OPTION_LETTERS[correctDisplayIdx] || "";

    if (isUnanswered) {
      const rowUser = document.createElement("p");
      rowUser.className = "review-answer-row";
      rowUser.innerHTML = `<strong>Bạn chọn:</strong> <span class="text-danger">Chưa trả lời</span>`;
      item.appendChild(rowUser);
    } else {
      const userDisplayIdx = optOrder.indexOf(selected);
      const userLetter = OPTION_LETTERS[userDisplayIdx] || "";
      const rowUser = document.createElement("p");
      rowUser.className = "review-answer-row";
      const cls = isCorrect ? "text-success" : "text-danger";
      rowUser.innerHTML = `<strong>Bạn chọn:</strong> <span class="${cls}">${userLetter}. ${escapeHtml(q.options[selected])}</span>`;
      item.appendChild(rowUser);
    }

    if (!isCorrect) {
      const rowCorrect = document.createElement("p");
      rowCorrect.className = "review-answer-row";
      rowCorrect.innerHTML = `<strong>Đáp án đúng:</strong> <span class="text-success">${correctLetter}. ${escapeHtml(q.options[q.answer])}</span>`;
      item.appendChild(rowCorrect);
    }

    els.reviewList.appendChild(item);
  });

  if (els.reviewList.children.length === 0) {
    const empty = document.createElement("p");
    empty.className = "subtitle";
    empty.textContent = "Không có câu hỏi nào thuộc mục lọc này.";
    els.reviewList.appendChild(empty);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function renderAll() {
  const isFlashcard = state.mode === "flashcard";
  els.questionCard.classList.toggle("hidden", isFlashcard);
  els.flashcardStage.classList.toggle("hidden", !isFlashcard);

  renderControls();
  renderResultBanner();
  if (isFlashcard) {
    renderFlashcard();
  } else {
    renderCurrentQuestion();
  }
  renderNavigator();
  renderReviewList();
}

// ================= EVENT HANDLERS =================
function handleSelectOption(qId, origIdx) {
  if (state.mode === "practice" && state.answers[qId] !== undefined) {
    return;
  }
  if (state.mode === "exam" && state.submitted) {
    return;
  }
  state.answers[qId] = origIdx;
  saveState();
  renderAll();
}

els.selectDeck.addEventListener("change", () => {
  state.deck = els.selectDeck.value;
  state.answers = {};
  state.flashcardStatus = {};
  state.isFlipped = false;
  state.submitted = false;
  initOrderForDeck(state.deck);
  saveState();
  renderAll();
});

function switchMode(newMode) {
  if (state.mode === newMode) return;
  state.mode = newMode;
  state.answers = {};
  state.isFlipped = false;
  state.submitted = false;
  state.currentIndex = 0;
  saveState();
  renderAll();
}

els.modePractice.addEventListener("click", () => switchMode("practice"));
els.modeExam.addEventListener("click", () => switchMode("exam"));
els.modeFlashcard.addEventListener("click", () => switchMode("flashcard"));

function toggleFlashcardFlip() {
  if (state.mode !== "flashcard") return;
  state.isFlipped = !state.isFlipped;
  renderFlashcard();
}

function markFlashcard(status) {
  if (state.questionOrder.length === 0) return;
  const qId = state.questionOrder[state.currentIndex];
  state.flashcardStatus[qId] = status;
  if (state.currentIndex < state.questionOrder.length - 1) {
    state.currentIndex++;
    state.isFlipped = false;
  }
  saveState();
  renderAll();
}

els.flashcardCard.addEventListener("click", toggleFlashcardFlip);
els.flashcardCard.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleFlashcardFlip();
  }
});
els.btnFcFlip.addEventListener("click", toggleFlashcardFlip);
els.btnFcKnown.addEventListener("click", () => markFlashcard("known"));
els.btnFcUnknown.addEventListener("click", () => markFlashcard("unknown"));

els.btnFcPrev.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    state.isFlipped = false;
    saveState();
    renderAll();
  }
});

els.btnFcNext.addEventListener("click", () => {
  if (state.currentIndex < state.questionOrder.length - 1) {
    state.currentIndex++;
    state.isFlipped = false;
    saveState();
    renderAll();
  }
});

els.btnFcRetryUnknown.addEventListener("click", () => {
  const unknownIds = state.questionOrder.filter((id) => state.flashcardStatus[id] === "unknown");
  if (unknownIds.length === 0) return;
  unknownIds.forEach((id) => {
    delete state.flashcardStatus[id];
  });
  state.isFlipped = false;
  initOrderForDeck(state.deck, unknownIds);
  saveState();
  renderAll();
});

els.toggleShuffleQ.addEventListener("change", () => {
  state.shuffleQuestions = els.toggleShuffleQ.checked;
  const currentIds = [...state.questionOrder];
  if (state.shuffleQuestions) {
    state.questionOrder = shuffleArray(currentIds);
  } else {
    // Khôi phục thứ tự gốc theo QUIZ_DATA
    const idSet = new Set(currentIds);
    state.questionOrder = QUIZ_DATA.filter((q) => idSet.has(q.id)).map((q) => q.id);
  }
  state.currentIndex = 0;
  saveState();
  renderAll();
});

els.toggleShuffleOpt.addEventListener("change", () => {
  state.shuffleOptions = els.toggleShuffleOpt.checked;
  state.optionOrders = buildOptionOrders(state.questionOrder, state.shuffleOptions);
  saveState();
  renderAll();
});

els.btnPrev.addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    saveState();
    renderAll();
  }
});

els.btnNext.addEventListener("click", () => {
  if (state.currentIndex < state.questionOrder.length - 1) {
    state.currentIndex++;
    saveState();
    renderAll();
  }
});

els.btnSubmitExam.addEventListener("click", () => {
  const { unanswered } = getStats();
  if (unanswered > 0) {
    const ok = window.confirm(`Bạn còn ${unanswered} câu chưa trả lời. Bạn có chắc muốn nộp bài?`);
    if (!ok) return;
  }
  state.submitted = true;
  state.reviewFilter = "all";
  saveState();
  renderAll();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

els.btnRetryWrong.addEventListener("click", () => {
  const wrongIds = state.questionOrder.filter((qId) => {
    const q = QUESTION_MAP.get(qId);
    return state.answers[qId] !== q.answer;
  });
  if (wrongIds.length === 0) return;

  // Xóa đáp án cũ của các câu sai để làm lại
  wrongIds.forEach((id) => {
    delete state.answers[id];
  });
  state.submitted = false;
  initOrderForDeck(state.deck, wrongIds);
  saveState();
  renderAll();
});

els.btnRestartDeck.addEventListener("click", () => {
  state.answers = {};
  state.flashcardStatus = {};
  state.isFlipped = false;
  state.submitted = false;
  initOrderForDeck(state.deck);
  saveState();
  renderAll();
});

els.btnResetProgress.addEventListener("click", () => {
  const ok = window.confirm("Bạn muốn xóa toàn bộ tiến độ hiện tại và làm lại từ đầu?");
  if (!ok) return;
  localStorage.removeItem(STORAGE_KEY);
  state.answers = {};
  state.flashcardStatus = {};
  state.isFlipped = false;
  state.submitted = false;
  initOrderForDeck(state.deck);
  saveState();
  renderAll();
});

els.btnToggleNav.addEventListener("click", () => {
  const collapsed = els.navSidebar.classList.toggle("collapsed");
  els.btnToggleNav.textContent = collapsed ? "Mở rộng" : "Thu gọn";
  els.btnToggleNav.setAttribute("aria-expanded", String(!collapsed));
});

els.filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.reviewFilter = chip.dataset.filter;
    saveState();
    renderReviewList();
  });
});

// Phím tắt mũi tên trái/phải và Space (lật Flashcard)
document.addEventListener("keydown", (e) => {
  if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA") {
    return;
  }
  if (state.mode === "flashcard" && e.key === " " && e.target !== els.flashcardCard) {
    e.preventDefault();
    toggleFlashcardFlip();
    return;
  }
  if (e.key === "ArrowLeft" && state.currentIndex > 0) {
    state.currentIndex--;
    state.isFlipped = false;
    saveState();
    renderAll();
  } else if (e.key === "ArrowRight" && state.currentIndex < state.questionOrder.length - 1) {
    state.currentIndex++;
    state.isFlipped = false;
    saveState();
    renderAll();
  }
});

// Khởi chạy ứng dụng
(function bootstrap() {
  const loaded = loadState();
  if (!loaded) {
    initOrderForDeck(state.deck);
    saveState();
  }
  renderAll();
})();

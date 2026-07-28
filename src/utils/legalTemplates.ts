export function generateDmcaNotice(data: {
  reporterName: string;
  reporterEmail: string;
  reporterPhone?: string;
  copyrightId: string;
  workTitle: string;
  infringingUrl: string;
  originalUrl: string;
  platformName: string;
}): string {
  const date = new Date().toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });
  return `THÔNG BÁO YÊU CẦU GỠ BỎ VI PHẠM BẢN QUYỀN (DMCA TAKEDOWN NOTICE)
--------------------------------------------------------------------------------
Kính gửi: Bộ phận Pháp lý & Bản quyền của ${data.platformName}
Ngày gửi: ${date}

Tôi tên là: ${data.reporterName}
Email liên hệ: ${data.reporterEmail}
Số điện thoại: ${data.reporterPhone || 'Chưa cung cấp'}

1. TÁC PHẨM BỊ VI PHẠM BẢN QUYỀN:
- Tên tác phẩm: "${data.workTitle}"
- Mã Đăng ký Bản quyền Quốc tế: ${data.copyrightId}
- Liên kết xác minh bản quyền chính thức: ${data.originalUrl}

2. NỘI DUNG VI PHẠM (INFRINGING CONTENT):
- Tác phẩm của tôi đã bị sao chép, phân phối hoặc đăng tải bất hợp pháp mà không có sự đồng ý hoặc cấp phép của tôi tại liên kết sau:
  URL vi phạm: ${data.infringingUrl}

3. CAM KẾT VÀ TUYÊN BỐ PHÁP LÝ (LEGAL DECLARATION):
- Tôi có niềm tin ngay thẳng rằng việc sử dụng tác phẩm theo mô tả ở trên không được chủ sở hữu bản quyền, đại diện của chủ sở hữu hoặc pháp luật cho phép.
- Thông tin trong thông báo này là chính xác. Dưới hình phạt về tội khai man, tôi tuyên bố rằng tôi là chủ sở hữu bản quyền hoặc được ủy quyền hợp pháp để hành động thay mặt cho chủ sở hữu bản quyền bị vi phạm.

Rất mong Quý công ty nhanh chóng kiểm tra và tiến hành gỡ bỏ hoặc chặn truy cập đối với nội dung vi phạm trên theo quy định của Đạo luật Bản quyền Thiên niên kỷ Kỹ thuật số (DMCA) và Luật Sở hữu Trí tuệ.

Trân trọng,
(Đã ký điện tử)
${data.reporterName}
Bảo mật & Xác thực bởi CopyrightGuard Verification Engine
`;
}

export function generateCeaseAndDesist(data: {
  ownerName: string;
  ownerAddress?: string;
  infringerName: string;
  workTitle: string;
  copyrightId: string;
  infringingUrl: string;
}): string {
  const date = new Date().toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' });
  return `THƯ YÊU CẦU CHẤM DỨT HÀNH VI VI PHẠM BẢN QUYỀN (CEASE & DESIST LETTER)
--------------------------------------------------------------------------------
Ngày: ${date}
Kính gửi: ${data.infringerName} (Bên vi phạm)

Tôi là ${data.ownerName}, chủ sở hữu duy nhất và hợp pháp của tác phẩm sáng tạo:
- Tên tác phẩm: "${data.workTitle}"
- Số chứng nhận bản quyền: ${data.copyrightId} (Xác thực trên hệ thống CopyrightGuard)

Qua kiểm tra và thu thập bằng chứng kỹ thuật số, tôi phát hiện Quý vị đã và đang sử dụng, sao chép, phát hành tác phẩm nói trên tại:
${data.infringingUrl} mà KHÔNG có sự cho phép hoặc hợp đồng li-xăng hợp pháp từ tôi.

YÊU CẦU BẮT BUỘC TRONG VÒNG 48 GIỜ:
1. Chấm dứt ngay lập tức mọi hành vi đăng tải, phân phối, thương mại hóa tác phẩm "${data.workTitle}".
2. Gỡ bỏ hoàn toàn hình ảnh/tài sản vi phạm khỏi tất cả các trang web, mạng xã hội, ấn phẩm truyền thông của Quý vị.
3. Báo cáo phản hồi xác nhận việc gỡ bỏ qua email cho chúng tôi.

Nếu Quý vị không tuân thủ trong thời hạn nêu trên, chúng tôi sẽ khởi kiện ra Tòa án có thẩm quyền và gửi hồ sơ vi phạm tới các bên cung cấp dịch vụ Internet (ISP), đồng thời yêu cầu bồi thường toàn bộ thiệt hại kinh tế và chi phí pháp lý phát sinh.

Bên yêu cầu,
${data.ownerName}
Xác thực dấu vân tay kỹ thuật số SHA256 & Blockchain Timestamp
`;
}


import React from 'react';

export const Instructions: React.FC = () => {
  return (
    <div id="instructions-section" className="mt-20 max-w-5xl mx-auto text-left py-10">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Hướng Dẫn Sử Dụng</h2>
      <div className="grid md:grid-cols-2 gap-8 text-gray-600">
        <div className="bg-white/80 p-6 rounded-lg border border-gray-200/60 shadow-sm">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">1. Chọn Nguồn Nội Dung</h3>
          <p>Bắt đầu bằng cách chọn một trong các tab: Gợi ý, PDF/Tài liệu, Văn bản dài, Trang web, hoặc Hình ảnh để cung cấp nội dung bạn muốn chuyển thành sơ đồ tư duy.</p>
        </div>
        <div className="bg-white/80 p-6 rounded-lg border border-gray-200/60 shadow-sm">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">2. Nhập Yêu Cầu</h3>
          <p>Trong ô văn bản, hãy mô tả yêu cầu của bạn. Ví dụ: "Tóm tắt chương 5" hoặc "Phân tích ý nghĩa của hình ảnh này". Nếu bạn chọn tab PDF hoặc Hình ảnh, đừng quên tải tệp lên.</p>
        </div>
        <div className="bg-white/80 p-6 rounded-lg border border-gray-200/60 shadow-sm">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">3. Tạo Sơ Đồ Tư Duy</h3>
          <p>Nhấn nút "Bắt đầu tạo". AI sẽ phân tích nội dung và tạo ra một sơ đồ tư duy trực quan và dễ hiểu. Bạn có thể phóng to, thu nhỏ và di chuyển sơ đồ để xem chi tiết.</p>
        </div>
        <div className="bg-white/80 p-6 rounded-lg border border-gray-200/60 shadow-sm">
          <h3 className="font-semibold text-lg text-gray-700 mb-2">4. Tạo Flashcard Ghi Nhớ</h3>
          <p>Sau khi sơ đồ được tạo, bạn có thể nhấn nút "Tạo Flashcard Ghi Nhớ". AI sẽ tự động tạo ra một bộ thẻ học tập (flashcard) tương tác với câu hỏi và câu trả lời để giúp bạn ghi nhớ bài học hiệu quả hơn.</p>
        </div>
      </div>
    </div>
  );
};

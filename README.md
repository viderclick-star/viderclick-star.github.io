# Camera Đóng Hàng – Hướng dẫn cài đặt

App chạy trên trình duyệt điện thoại (Chrome trên Android, Safari trên iPhone). Chỉ có một file `index.html`, không cần cài từ CH Play hay App Store.

## Tính năng

- **Giao diện kiểu iOS mới:** nền đen, các thanh và thẻ bằng kính mờ, nút bo tròn, bảng **Cài đặt** và **Đã lưu** trượt lên với danh sách nhóm giống iPhone. Toàn bộ icon dùng bộ icon riêng của shop: Quay đóng hàng (logo), Thư viện video (Đã lưu), Quét mã đơn, Video đơn hàng (Tải video), Mã QR đơn (ô mã vận đơn), Kiểm tra hàng (quét seri), Thống kê (số video hôm nay), Tải lên video, Giao hàng, Đồng bộ (thẻ tải lên Drive), Báo cáo (Sổ), Chia sẻ video (Sao chép link), Lưu trữ (Tải về), Thùng rác (Xoá), Thông báo (bản mới), Hủy đơn (không có mã), Đã đóng (tìm thấy / đã lên Drive).

- Quay video với ngày, giờ, thứ in trên hình, đồng hồ chạy từng giây giống camera timestamp.
- Định vị GPS: in toạ độ, sai số và địa chỉ (tự đổi từ toạ độ, hoặc tự nhập địa chỉ cố định).
- Quét mã vận đơn Shopee (SPX…) bằng camera, ưu tiên mã QR trên phiếu. Mã QR có cơ chế tự sửa lỗi nên luôn đọc đúng. Mã vạch in nhiệt dễ mờ nên chỉ được nhận khi đọc ra giống nhau 2 lần. App bỏ qua mã đơn hàng (VD `261211J3KCKQKQ`) và mã SPX sai định dạng. Cũng dùng được súng quét USB/Bluetooth.
- Tên shop mặc định: **HARMANKARDON** (đổi được trong Cài đặt).
- Mã vận đơn hiện to trên video. **Tên file video chính là mã vận đơn Shopee**, ví dụ `SPXVN064812345678.mp4`. Nếu quay lại cùng một đơn, file sau tự thêm đuôi `_2`, `_3`, nên không ghi đè file cũ. Mặc định app chỉ cho quay khi đã có mã (tắt được trong Cài đặt).
- Tên shop/chủ shop in trên video.
- **Đếm ngược 7 giây trước khi tự quay:** khi đã có mã vận đơn và seri, màn hình hiện số đếm to 7 → 1 kèm tiếng bíp mỗi giây để bạn chuẩn bị. Bấm **Quay ngay** (hoặc nút đỏ) để quay luôn, bấm **Huỷ** nếu chưa muốn quay. Đổi hoặc xoá mã trong lúc đếm thì app tự huỷ. Chỉnh số giây (0/3/5/7/10) trong **Cài đặt → Đếm ngược trước khi tự quay**.
- **Thẻ tải lên Drive:** khi video đang lên Drive, phía dưới khung hình hiện thẻ xanh "Đang tải lên Drive: SPXVN…" với % hoàn thành, số MB đã lên, tốc độ và thời gian còn lại. Xong thì thẻ chuyển màu xanh lá "Đã lên Google Drive", kêu 2 tiếng và có nút **Sao chép link** để dán vào khiếu nại Shopee. Nếu app đang chạy nền và bạn đã cho phép thông báo, điện thoại hiện thông báo "Đã lên Google Drive ✓".
- **Mất mạng không phải tải lại:** video được gửi lên từng khúc 8 MB. Mất mạng thì thẻ chuyển màu vàng "⏸ Tạm dừng tải lên… đã lên 120/300 MB". Có mạng lại, app hỏi Drive đã nhận tới đâu rồi tải tiếp từ chỗ đó, không tải lại từ đầu. Tắt app rồi mở lại (trong vòng 6 ngày) cũng tải tiếp được, kể cả khi phiên đăng nhập Google đã hết.
- **Chỉ tải bằng Wi-Fi** (Cài đặt, tắt sẵn): bật lên thì khi dùng 4G video nằm chờ, bắt được Wi-Fi là tự tải tiếp.
- **Tìm theo mã vận đơn:** bấm **Đã lưu**, gõ hoặc dán mã vào ô tìm kiếm ở trên cùng (chữ thường, có dấu cách cũng được), rồi bấm Tìm. App hiện mọi video và ảnh của đúng mã đó, mỗi file có link Drive rút gọn (VD `drive/1AbC…xYz9`) và nút **Sao chép**. Link sao chép là link đầy đủ, chính xác `https://drive.google.com/file/d/…/view`, dán thẳng vào khiếu nại Shopee. Có nhiều file thì bấm **Sao chép tất cả** để lấy mỗi dòng "tên file: link". Mã sai định dạng thì app báo **Mã không hợp lệ**, đúng định dạng mà chưa quay thì báo **Không có mã này**. Đã đăng nhập Drive thì app tìm cả video cũ trên Drive (kể cả đã xoá khỏi máy).
- **Mở thư mục Drive:** trong **Đã lưu**, bấm **Mở thư mục video trên Google Drive** để đi thẳng tới thư mục "Video Đóng Hàng". Dòng chữ nhỏ bên dưới cho biết video đang lưu vào Drive của Gmail nào.
- **Chấm điểm bằng chứng:** mỗi video trong **Đã lưu** có dòng "✓ Đủ chuẩn khiếu nại Shopee 6/6" (có mã vận đơn, seri, giờ chuẩn, vị trí GPS, dài ít nhất 15 giây, đã lên Drive), hoặc nêu rõ còn thiếu gì.
- **Trợ lý thông minh** (Cài đặt, bật sẵn): app phân tích hình ngay trên máy, không gửi đi đâu, và nhắc khi thiếu sáng (gợi ý bật đèn pin), phiếu bị lóa, pin dưới 20%, bộ nhớ sắp đầy.
- **Biết ngay khi đang quay:** viền đỏ nhấp nháy quanh khung hình, thanh đỏ lớn "● ĐANG QUAY HQ 4K · 00:12" ở trên, nút quay đổi thành ô vuông đỏ có vòng sáng và chữ "Bấm để dừng". Khi bắt đầu quay máy rung và kêu 2 tiếng đi lên, khi dừng kêu 2 tiếng đi xuống. Thanh đỏ và viền chỉ hiện trên màn hình, không in vào video.
- **Số seri sản phẩm:** dưới ô mã vận đơn có ô **Nhập số seri** và nút **Quét seri** (biểu tượng mã vạch màu xanh).
  - **Quét seri:** bấm nút, khung ngắm xanh hiện ra và camera hơi phóng to. Đưa **dòng chữ "S/N: …"** trên tem vào khung, giữ yên 1–2 giây. App **đọc dãy chữ số** (không cần mã vạch), tự sửa các ký tự hay nhận nhầm (O↔0, S↔5, B↔8…). Seri được nhận khi đọc ra giống nhau 2 lần. Dưới khung có dòng "Đang đọc: …" cho biết app đang thấy chữ gì.
  - **Chụp bằng máy ảnh** (nút trong khung xanh, chỉ dùng khi không quay): mở ứng dụng máy ảnh của điện thoại. Chụp rõ dòng S/N (tem dán ngang hay dọc đều được), app đọc dãy số trên ảnh và thêm seri. Đây là cách chắc chắn nhất.
  - Lần đầu dùng, app tải bộ đọc chữ khoảng 6 MB, nên dùng Wi-Fi.
  - **Gõ tay:** gõ dãy số rồi bấm **Thêm**.
  - Seri hiện ngay trên màn hình và trên video. Gõ hay quét trước hoặc sau khi quét phiếu đều được. Một đơn thêm được nhiều seri; bấm ✕ trên thẻ seri để xoá.
- Khung thông tin trên video gọn ở góc dưới trái, chiếm khoảng 1/4 khung hình: mã vận đơn, giờ, ngày, thứ, shop, seri, toạ độ, địa chỉ. Góc trên phải có chữ REC nhỏ.
- **Chế độ chứng cứ (chống giả thời gian):**
  - **Giờ chuẩn từ máy chủ:** khi mở app và sau mỗi 5 phút, app đối chiếu giờ với máy chủ (sai số khoảng ±1 giây). Giờ in trên hình là giờ chuẩn, kể cả khi đồng hồ điện thoại bị chỉnh sai. Cạnh giờ có dấu **✓ giờ chuẩn**. Nếu chưa đối chiếu được (không có mạng), hình ghi rõ "giờ điện thoại". Mặc định app không cho quay hay chụp khi chưa có giờ chuẩn (tắt được trong Cài đặt).
  - **Không có chức năng chỉnh tay ngày giờ.**
  - **Mã xác thực:** mỗi video và ảnh có một mã riêng, ví dụ `F74B-Q2QP`, in trên hình và ghi vào sổ cùng mô tả file.
  - **Dấu vân tay SHA-256:** app tính ngay khi quay xong. Nếu file bị cắt ghép hay sửa dù chỉ 1 khung hình, dấu vân tay sẽ khác.
  - **Giờ tải lên Drive** do máy chủ Google ghi nhận, không ai chỉnh được. Giờ này được ghi vào sổ để đối chiếu với giờ in trên video.
  - Chip đồng hồ ở thanh trên: **✓ xanh** là giờ chuẩn và điện thoại đúng giờ; **✓ vàng** là giờ chuẩn nhưng đồng hồ điện thoại đang lệch (app vẫn in giờ chuẩn); **! đỏ** là chưa đối chiếu được. Bấm vào chip để đối chiếu lại.
- **Tự quay chất lượng cao (HQ):** mặc định app **chỉ bắt đầu quay khi đã có đủ mã vận đơn và mã seri**. Quét phiếu xong, app nhắc quét hoặc nhập seri; có seri là app tự quay ở **chế độ HQ**: bitrate 12 Mbps, tắt quét mã nặng để giữ 30 khung hình/giây, góc trên ghi **"REC HQ"**, trong danh sách ghi **"VIDEO HQ"**. Muốn quay ngay khi quét phiếu thì vào Cài đặt → **Bắt đầu quay khi** → **Quét được mã vận đơn**. Có thể bấm nút đỏ để tự quay bất cứ lúc nào.
- **Nút Tải lên Drive:** chip đám mây ở thanh trên cùng ghi **"Tải lên N"** khi có N file đang chờ. Bấm vào là app đăng nhập (nếu cần) rồi tải hết lên Drive, chip hiện % tiến độ, xong thì ghi **"Drive ✓"**. Video cũng tự tải lên sau mỗi lần quay nếu đã đăng nhập. Trong danh sách **Đã lưu** cũng có nút **Tải lên Drive**.
- **Link cho đội Shopee:** mỗi video tải lên được mở quyền **"Ai có link đều xem được"**. Trong **Đã lưu**, bấm **Sao chép link** cạnh video rồi dán vào phần khiếu nại hoặc chat với Shopee. Link cũng nằm trong sổ Google Sheets. (Tắt trong Cài đặt → "Cho đội Shopee xem bằng link" nếu không muốn.)
- **Tải video lên (video nét từ camera gốc của điện thoại):** nút **Tải video** ở góc dưới phải (nút đổi camera chuyển lên góc trên trái màn hình).
  - **Quay bằng camera điện thoại:** app mở camera gốc của Samsung. Quay đơn hàng như bình thường, nhớ quay rõ **phiếu gửi hàng** và **tem S/N**, rồi bấm ✓. App kiểm tra thời điểm quay nằm giữa lúc mở camera và lúc nhận video (đối chiếu giờ máy chủ), nên video ghi **✓ giờ chuẩn**.
  - **Chọn video có sẵn:** chọn video trong thư viện. Giờ lấy theo dữ liệu bên trong file, video ghi **"giờ theo file"** (chưa xác minh).
  - App tự **quét mã vận đơn** (QR/mã vạch) và **mã seri** (mã vạch, hoặc đọc chữ "S/N: …") trong video, lấy **toạ độ** nằm trong file (bật "Thẻ vị trí" trong camera Samsung để có toạ độ) và tra địa chỉ. Bạn kiểm tra hoặc sửa mã rồi bấm **Tạo video có thông tin & lưu**.
  - App phát lại video một lần để in khung thông tin (giờ chạy theo thời điểm quay, mã vận đơn, shop, seri, vị trí, mã xác thực), giữ độ phân giải tới mức đã chọn (mặc định 4K) với bitrate HQ tương ứng, giữ âm thanh. Thời gian xử lý bằng độ dài video, nên giữ màn hình mở.
  - Video được lưu, ghi sổ và tải lên Drive giống video quay trong app (nhãn **VIDEO NHẬP**). Có tuỳ chọn **Lưu thêm bản gốc** (không chèn chữ).
  - Giờ quay **không chỉnh tay được**. Sổ nhật ký ghi rõ nguồn giờ của từng video.
- **Chụp ảnh** (nút máy ảnh cạnh nút quay): ảnh có cùng khung thông tin như video (mã vận đơn, giờ, ngày, thứ, shop, seri, toạ độ, địa chỉ). Chụp được cả khi đang quay, video không bị gián đoạn. Khi không quay, máy hỗ trợ (Chrome Android) chụp bằng cảm biến ở độ phân giải cao nhất, tối đa khoảng 12 MP. Ảnh đặt tên theo mã vận đơn: `SPXVN06391292337C_anh_1.jpg`, `_anh_2.jpg`…, được tải lên cùng thư mục ngày với video và ghi một dòng "Ảnh chụp" trong sổ.
- **Sổ nhật ký Google Sheets** "Nhật ký video đóng hàng" được tạo tự động trong thư mục Drive, mỗi video một dòng, luôn sắp theo thời gian từ cũ đến mới. Các cột: STT, Ngày, Giờ, Mã vận đơn, Mã seri, Tên shop, Thời lượng, Dung lượng, Link, Vị trí, Đồng hồ điện thoại, Nguồn giờ, Giờ tải lên Drive (máy chủ Google), SHA-256, Mã xác thực. Trong danh sách video có nút **Sổ** để mở bảng.
- Quét liên tục: quét mã là quay, quét mã đơn tiếp theo thì tự lưu video cũ và quay đơn mới.
- Tự tải lên Google Drive, có thư mục con theo ngày. Mô tả file ghi đủ mã đơn, shop, giờ, toạ độ, địa chỉ.
- Video được giữ trên máy cho tới khi tải lên xong. Mất mạng hay tải lại trang cũng không mất video.
- Bật đèn flash, đổi camera trước/sau, giữ màn hình luôn sáng, tự dừng sau số phút đã đặt.

## Bước 1 – Đưa app lên mạng (bắt buộc dùng HTTPS)

Trình duyệt chỉ cho mở camera và GPS khi trang chạy bằng HTTPS. Cách nhanh nhất, miễn phí:

**Netlify Drop**
1. Giải nén `camera-dong-hang.zip` ra thư mục `camera-dong-hang`. Thư mục gồm `index.html`, `manifest.webmanifest`, `sw.js` và các file icon.
2. Vào **app.netlify.com/drop** và kéo thả cả thư mục vào trang.
3. Netlify cho bạn một địa chỉ dạng `https://ten-ngau-nhien.netlify.app`. Bạn tạo tài khoản miễn phí để giữ link và đổi tên cho dễ nhớ.

Bạn cũng có thể dùng GitHub Pages, Cloudflare Pages hoặc hosting riêng có HTTPS.

**Trên điện thoại:** mở link đó, chọn **Thêm vào màn hình chính** (Add to Home Screen) để dùng như một app.

## Bước 1b – Tạo file APK để cài trên Android

App dùng dạng APK "Trusted Web Activity": file APK mở app bằng nhân Chrome, có icon riêng ngoài màn hình chính và chạy toàn màn hình. Cách này giúp camera, GPS và đăng nhập Google Drive đều hoạt động. Nếu đóng gói bằng WebView thông thường thì Google sẽ chặn đăng nhập Drive.

1. Làm xong Bước 1 để có link `https://…netlify.app`.
2. Trên máy tính, vào **www.pwabuilder.com**, dán link đó và bấm **Start**.
3. Bấm **Package for stores → Android → Generate Package** (để nguyên cài đặt mặc định, hoặc đổi Package ID thành dạng `vn.tenshop.camera`).
4. Tải file zip về và giải nén. Trong đó có:
   - `*.apk`: file để cài lên điện thoại.
   - `signing.keystore` và `signing-key-info.txt`: **cất kỹ**, sau này cần để làm bản cập nhật.
   - `assetlinks.json`
5. Để app chạy toàn màn hình, không hiện thanh địa chỉ: trong thư mục app, tạo thư mục `.well-known`, chép `assetlinks.json` vào đó, rồi kéo thả lại cả thư mục lên Netlify (trong mục Deploys của site).
6. Chép file `.apk` vào điện thoại qua Zalo, Drive hoặc cáp. Mở file và cho phép **Cài ứng dụng không rõ nguồn gốc**, rồi bấm **Cài đặt**.

Khi bạn sửa `index.html` và đưa lên Netlify, app trên điện thoại tự cập nhật. Bạn không cần làm lại APK.

## Bước 2 – Kết nối Google Drive (làm 1 lần)

> App của shop đã được cài sẵn Client ID (từ bản 3.3). Chỉ cần bấm nút **Drive** ở góc trên và đăng nhập bằng Gmail có trong danh sách người thử (Test users). Các bước dưới đây chỉ cần khi muốn dùng dự án Google Cloud khác.

1. Vào **console.cloud.google.com** và tạo dự án mới, ví dụ "Camera Dong Hang".
2. Vào **APIs & Services → Library**, bật **Google Drive API** và **Google Sheets API** (bấm Enable cho cả hai).
3. Vào **OAuth consent screen** (Google Auth Platform):
   - User type: **External**
   - Điền tên app và email của bạn.
   - Ở **Audience / Test users**, thêm các Gmail sẽ dùng app.
4. Vào **Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - **Authorized JavaScript origins**: `https://viderclick-star.github.io` (không có dấu `/` ở cuối).
5. Copy **Client ID** (đuôi `.apps.googleusercontent.com`).
6. Mở app, bấm ⚙ **Cài đặt**, dán vào ô **Google OAuth Client ID** rồi bấm **Lưu**.
7. Bấm nút **Đăng nhập Drive** ở góc trên và cho phép quyền truy cập.

App chỉ xin quyền `drive.file`, tức là chỉ thấy và ghi được những file do chính app tạo ra, không đọc được file khác trong Drive của bạn.

Chỉ lần đầu phải chọn tài khoản và cho phép quyền. Phiên đăng nhập Google kéo dài khoảng 1 giờ, tắt app mở lại trong 1 giờ đó vẫn còn đăng nhập. Hết giờ, video quay xong vẫn được giữ trên máy, app hiện thanh **Đăng nhập lại**: bấm 1 lần (không phải chọn lại tài khoản), app tự tải tiếp mọi video đang chờ. Google không cho trang web tự đăng nhập lại mà không có thao tác bấm của bạn.

## Cách dùng hằng ngày

1. Mở app và bấm **Bật camera**, cho phép Camera, Micro và Vị trí.
2. Đưa mã trên phiếu gửi hàng vào khung vàng, rồi quét hoặc nhập seri loa. App đếm ngược 7 giây rồi tự bắt đầu quay (viền đỏ và chữ ĐANG QUAY hiện lên).
3. Đóng gói hàng trước camera.
4. Quét mã đơn tiếp theo: video cũ tự lưu và tải lên Drive, video mới bắt đầu. Bạn cũng có thể bấm nút đỏ để dừng.
5. Muốn video nét nhất: bấm **Tải video → Quay bằng camera điện thoại**.
6. Bấm **Đã lưu** để xem danh sách video và ảnh và trạng thái tải lên, tải bản sao về máy, hoặc mở file trên Drive.

## Chất lượng video & chuẩn khiếu nại Shopee

Video được ghi bằng MP4 H.264 (mở được trên mọi máy), 30 khung hình/giây. Trong **Cài đặt → Video**:

| Độ phân giải | Bitrate thường (mức "Nét cao") | Bitrate HQ (đủ mã vận đơn + seri) | Dung lượng HQ |
|---|---|---|---|
| **1080p** | 8 Mbps | 12 Mbps | ~90 MB/phút |
| **2K 1440p** | 13 Mbps | 20 Mbps | ~150 MB/phút |
| **4K 2160p** (mặc định) | 24 Mbps | 35 Mbps | ~260 MB/phút |

- Mức **Chất lượng** (Tiết kiệm / Nét cao / Rất nét / Siêu nét = 4 / 8 / 12 / 16 Mbps cho 1080p) tự nhân lên theo độ phân giải.
- **Làm nét hình (GPU):** bật sẵn. Bộ lọc chạy trên card đồ hoạ, làm sắc chữ trên phiếu và tem seri mà không làm chậm máy.
- **Chạm để lấy nét:** chạm vào phiếu hoặc tem trên màn hình camera, vòng tròn vàng hiện ra và camera lấy nét, đo sáng tại đó. 4 giây sau camera trở lại tự lấy nét liên tục.
- **Mặc định quay 4K** để nhân viên Shopee mở link Drive xem trực tiếp, không cần nén lại.
- Mỗi video được giới hạn khoảng 1 GB để điện thoại không tràn bộ nhớ (4K HQ tối đa khoảng 3 phút 45 giây, 1080p HQ tới 10 phút). Hết giới hạn app tự lưu. Đơn đóng lâu hơn thì chọn 2K.
- 2K/4K tuỳ camera và trình duyệt có hỗ trợ không. Nếu không, app báo và dùng mức cao nhất có thể. Nếu thấy hình giật ở 4K, hoặc tải lên Drive quá lâu bằng 4G, chuyển về 2K.
- Video **Tải lên** (từ camera gốc) cũng giữ được tới độ phân giải đã chọn, với bitrate HQ tương ứng.

**Để video rõ nét:**
- Quay ở chỗ **đủ sáng**: chỗ tối, camera phải phơi sáng lâu nên hình bị nhoè. Có thể bật **Đèn** (nút tròn góc trên trái).
- **Lau ống kính** camera sau trước khi quay.
- **Cầm máy yên**, di chuyển chậm. Tốt nhất là đặt điện thoại trên giá đỡ, chiếu xuống bàn đóng hàng.
- Để camera cách hàng khoảng 30–50 cm cho camera lấy nét kịp.

Khi quay, để video đủ dùng làm bằng chứng khiếu nại:
- Quay **liền mạch** từ lúc cầm hàng đến lúc dán xong phiếu. Không cắt, không chỉnh sửa (app không có chức năng cắt video).
- Lúc bắt đầu, đưa **phiếu gửi hàng** vào khung cho rõ mã vận đơn. App cũng in mã vận đơn và thời gian lên hình suốt video.
- Quay rõ **sản phẩm, tem seri, tình trạng hàng** (nguyên seal, hoạt động bình thường nếu là hàng điện tử), rồi **vật liệu chèn lót** và đóng thùng.
- Quay ở chỗ đủ sáng, có thể bật đèn ở nút **Đèn**.

## Khi gửi khiếu nại cho Shopee

Gửi video gốc (file trên Drive, không cắt, không chỉnh sửa) kèm các thông tin trong sổ: mã vận đơn, giờ quay, **mã xác thực**, **giờ tải lên Drive** và **SHA-256**. Người kiểm tra sẽ đối chiếu được:
1. Giờ in trên video là giờ chuẩn (có dấu ✓ giờ chuẩn).
2. File được tải lên Google Drive ngay sau giờ quay. Giờ tải lên do Google ghi, nên không thể quay hôm nay rồi giả là quay hôm trước.
3. Mã xác thực trên hình khớp với dòng trong sổ.
4. Trong video thấy rõ phiếu gửi hàng, và ngày đặt hàng in trên phiếu khớp với ngày quay.

## Cập nhật phiên bản mới

- App tự kiểm tra bản mới mỗi lần mở và sau mỗi 30 phút. Khi có bản mới, phía trên màn hình hiện thanh xanh **"Có phiên bản mới x.x"** kèm nội dung thay đổi. Bấm **Cập nhật** là app tải bản mới và tự mở lại.
- Muốn tự kiểm tra: vào **Cài đặt → Phiên bản → Kiểm tra cập nhật**.
- Video và ảnh chưa tải lên Drive vẫn được giữ nguyên khi cập nhật. Không cập nhật được khi đang quay hoặc đang tải lên.
- Không cần cài lại file APK.

## Khắc phục sự cố

**Định vị báo "Lỗi" / "Chưa cho phép định vị":**
1. Vào **Cài đặt điện thoại → Ứng dụng → Chrome → Quyền → Vị trí** và chọn **Chỉ cho phép khi đang dùng ứng dụng**. Bật **Dùng vị trí chính xác**.
2. Kéo thanh thông báo xuống, bật **Vị trí** (GPS) của điện thoại.
3. **Mở chặn vị trí cho trang app trong Chrome:** nếu trước đây đã lỡ bấm "Chặn", Chrome nhớ và chặn mãi. Mở **Chrome** (trình duyệt), vào **viderclick-star.github.io**, bấm biểu tượng bên trái thanh địa chỉ → **Quyền** → **Vị trí** → **Cho phép** (hoặc **Đặt lại quyền**). Cách khác: Chrome → ⋮ → Cài đặt → Cài đặt trang web → Vị trí → mục Bị chặn → chọn trang app → Cho phép.
4. Đóng hẳn app rồi mở lại, bấm vào chip định vị (biểu tượng ghim) để app xin lại quyền. Khi Chrome hỏi, bấm **Cho phép**.
5. Nếu đóng hàng tại một chỗ cố định, có thể điền sẵn **Địa chỉ cố định** trong Cài đặt. Địa chỉ đó sẽ luôn hiện trên video.

**Không quét được mã:** vào **Cài đặt → Kiểm tra quét mã**, bật **Hiện mọi mã đọc được**, rồi đưa mã vào camera. Mã nào app đọc ra sẽ hiện thành thông báo, và trong Cài đặt có danh sách các mã đọc gần đây (mã vận đơn / seri / bỏ qua). Chụp màn hình phần này gửi người hỗ trợ.

**Không quét được seri:** bấm **Quét seri** rồi bấm **Chụp bằng máy ảnh**, chụp gần, rõ dòng chữ S/N, đủ sáng, không loá. Nếu vẫn không được thì gõ số vào ô **Nhập số seri** rồi bấm **Thêm**.

## Lưu ý

- Trong lúc quay, đừng chuyển sang app khác hay tắt màn hình. App sẽ tự dừng và lưu video để tránh hỏng file.
- iPhone cần iOS 16 trở lên. Trên iPhone, app quét mã bằng bộ đọc zxing-cpp đi kèm sẵn (file `zxing_reader.wasm`), không cần mạng.
- Khi quét, để **cả ô mã QR** nằm trong khung hình (không cần quá sát). Nếu để camera quá gần, QR bị cắt mất thì app sẽ không nhận mã thay vì ghi một mã sai.
- Mẫu mã vận đơn mặc định là mã SPX của Shopee Express (`SPXVN` + 10–13 số + 1 chữ cái). Nếu dùng đơn vị vận chuyển khác, sửa mục "Mẫu mã vận đơn" trong Cài đặt.

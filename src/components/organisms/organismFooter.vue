<template>
  <footer class="footer-main">
    <div class="footer-container">
      <div class="footer-col about">
        <a id="footer-logo" title="Phim của tao" href="/">Phim Của Tao</a>
        <p class="desc">
          Trang web xem phim trực tuyến miễn phí chất lượng cao. Cập nhật liên tục các bộ phim mới nhất, phim vietsub, thuyết minh nhanh nhất. Chúc các bạn xem phim vui vẻ!
        </p>
      </div>

      <div class="footer-col links">
        <h3>Danh mục</h3>
        <ul>
          <li><a href="#">Phim Mới</a></li>
          <li><a href="#">Phim Bộ</a></li>
          <li><a href="#">Phim Lẻ</a></li>
          <li><a href="#">Phim Chiếu Rạp</a></li>
        </ul>
      </div>

      <div class="footer-col links">
        <h3>Hỗ trợ</h3>
        <ul>
          <li><a href="#">Liên hệ</a></li>
          <li><a href="#">Bản quyền (DMCA)</a></li>
          <li><a href="#">Điều khoản sử dụng</a></li>
          <li><a href="#">Chính sách bảo mật</a></li>
        </ul>
      </div>

      <div class="footer-col social">
        <h3>Kết nối</h3>
        <div class="social-icons">
          <a href="#" title="Facebook"><font-awesome-icon icon="fa-brands fa-facebook-f" /></a>
          <a href="#" title="YouTube"><font-awesome-icon icon="fa-brands fa-youtube" /></a>
          <a href="#" title="Twitter"><font-awesome-icon icon="fa-brands fa-twitter" /></a>
        </div>
      </div>
    </div>

    <div class="footer-bottom">
      <p>&copy; 2026 Phim Của Tao. All rights reserved.</p>
    </div>
  </footer>
</template>

<script setup lang="ts">
// Footer thường chứa thông tin tĩnh nên script hiện tại để trống
// Nếu bạn dùng FontAwesome thì nhớ import các icon brands ở file cấu hình chung nhé.
</script>

<style scoped>
.footer-main {
  background-color: var(--primary-color-dark); 
  color: #cccccc;
  padding-top: 50px;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}

.footer-container {
  display: flex;
  flex-wrap: wrap; 
  justify-content: space-between;
  width: 100vh;            
  max-width: none;        
  margin: 0;
  padding: 0 4%;          
  box-sizing: border-box;
  gap: 30px;
}

.footer-col {
  flex: 1;
  min-width: 200px;
}

#footer-logo {
  font-size: 1.8em;
  font-weight: bold;
  color: var(--primary-color); 
  text-decoration: none;
  display: inline-block;
  margin-bottom: 15px;
}

.desc {
  font-size: 14px;
  line-height: 1.6;
  color: #999;
}

.footer-col h3 {
  color: #ffffff;
  font-size: 16px;
  margin-bottom: 20px;
  text-transform: uppercase;
  font-weight: 600;
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col ul li {
  margin-bottom: 12px;
}

.footer-col ul li a {
  color: #999;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s ease;
}

.footer-col ul li a:hover {
  color: var(--primary-color); /* Hover chuyển màu đỏ */
  padding-left: 5px; /* Hiệu ứng đẩy nhẹ chữ sang phải */
}

.social-icons {
  display: flex;
  gap: 15px;
}

.social-icons a {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border-radius: 50%;
  text-decoration: none;
  font-size: 18px;
  transition: all 0.3s ease;
}

.social-icons a:hover {
  background-color: var(--primary-color);
  transform: translateY(-3px);  
}

/* Phần bản quyền */
.footer-bottom {
  text-align: center;
  padding: 20px 0;
  margin-top: 40px;
  background-color: black;
}

.footer-bottom p {
  margin: 0;
  font-size: 13px;
  color: #666;
}

/* Tương thích điện thoại (Responsive) */
@media (max-width: 768px) {
  .footer-container {
    flex-direction: column; /* Đổi thành xếp dọc trên điện thoại */
    gap: 40px;
  }
  
  .footer-col {
    text-align: center; /* Căn giữa chữ trên điện thoại cho đẹp */
  }

  .social-icons {
    justify-content: center;
  }
}
</style>
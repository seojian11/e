document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const user = e.target.username.value;
  const pass = e.target.password.value;
  
  // 간단한 클라이언트 검증 예시
  if (user === 'admin' && pass === 'password') {
    alert('로그인 성공!');
    window.location.href = './dashboard.html';
  } else {
    alert('아이디 또는 비밀번호가 잘못되었습니다.');
  }
});

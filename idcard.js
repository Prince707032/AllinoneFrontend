document.getElementById('btn').addEventListener('click', function () {
    document.getElementById("photo").src = "image/user2.png"
    document.getElementById('username').style.display = 'none';
    document.getElementById('userid').style.display = 'none';
    document.getElementById('userduration').style.display = 'none';
    document.getElementById('userjoindate').style.display = 'none';
    document.getElementById('usernumber').style.display = 'none';
});
  
  
      document.getElementById('btntwo').addEventListener('click', function () {
         document.getElementById("photo").src = "image/poul.jpg"
      document.getElementById('username').value = 'Prince Yadav';
      document.getElementById('username').style.display = 'block';
      document.getElementById('userid').value = 2024;
      document.getElementById('userid').style.display = 'block'; 
      document.getElementById('userduration').value = '6 Months';
      document.getElementById('userduration').style.display = 'block';
      document.getElementById('userjoindate').value = '6 September';
      document.getElementById('userjoindate').style.display = 'block';
      document.getElementById('usernumber').value = 7070321750;
      document.getElementById('usernumber').style.display = 'block'; });
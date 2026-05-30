
function openPage(pageId) {
  // first hide all pages
  var pages = document.querySelectorAll('.myPage');
  for (var i = 0; i < pages.length; i++) {
    pages[i].style.display = 'none';
  }

  // then show the one we want
  document.getElementById(pageId).style.display = 'block';

  // scroll back to top
  window.scrollTo(0, 0);

  // close nav if mobile
  document.getElementById('navList').classList.remove('open');
}

function toggleNav() {
  var nav = document.getElementById('navList');
  if (nav.classList.contains('open')) {
    nav.classList.remove('open');
  } else {
    nav.classList.add('open');
  }
}

function filterCards(clickedBtn, type) {
  // change active button
  var allBtns = document.querySelectorAll('.filter-btn');
  for (var i = 0; i < allBtns.length; i++) {
    allBtns[i].classList.remove('active-filter');
  }
  clickedBtn.classList.add('active-filter');

  // show or hide cards based on type
  var cards = document.querySelectorAll('.big-card');
  for (var j = 0; j < cards.length; j++) {
    var cardType = cards[j].getAttribute('data-type');
    if (type === 'all') {
      cards[j].style.display = 'block';
    } else if (cardType === type) {
      cards[j].style.display = 'block';
    } else {
      cards[j].style.display = 'none';
    }
  }
}

function showPhoto(item) {
  var imgSrc = item.querySelector('img').src;
  document.getElementById('bigPhoto').src = imgSrc;
  document.getElementById('photoPopup').style.display = 'flex';
}

function closePhoto() {
  document.getElementById('photoPopup').style.display = 'none';
}

document.getElementById('photoPopup').addEventListener('click', function(e) {
  if (e.target === this) {
    closePhoto();
  }
});

function sendMsg() {
  var name = document.getElementById('inputName').value;
  var email = document.getElementById('inputEmail').value;
  var msg = document.getElementById('inputMsg').value;

  // check if fields are empty
  if (name === '' || email === '' || msg === '') {
    alert('Please fill in all required fields!');
    return;
  }

  // simple email check
  if (email.indexOf('@') === -1) {
    alert('Please enter a valid email address');
    return;
  }

  // show success message
  document.getElementById('doneMsg').style.display = 'block';

  // clear the form
  document.getElementById('inputName').value = '';
  document.getElementById('inputEmail').value = '';
  document.getElementById('inputSubject').value = '';
  document.getElementById('inputMsg').value = '';

  // hide message after 4 seconds
  setTimeout(function() {
    document.getElementById('doneMsg').style.display = 'none';
  }, 4000);
}

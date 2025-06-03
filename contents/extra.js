document.getElementById("header").innerHTML = `<!-- logo and name -->
<div class="inner"> <img width="70px" height="70px" src="images/logo1.png" />
  <h3 id="logo"> <a href="index.html">Sweta Public School FBD<br><strong>श्वेता पब्लिक स्कूल एफ०बी०डी० </a></strong></h3>
</div> <!-- menu -->

<div class="hmenu"><a href="#" id="tmenubtn" onclick="showmenu()"><img src="images/menui.png" width="40px"
      alt="M"></a> <a href="#" id="fmenubtn" onclick="hidemenu()"><img src="images/back.png" width="40px"
      alt="M"></a> </div>
<ul id="hidemenu">
  <li class="active"> <a href="index.html" onclick="showhiden(1)" class="parent" id="parent1"><span>Home</span></a>
  </li>
  <li> <a href="#" onclick="showhiden(2)" class="parent" id="parent2"><span>About Us</span></a>
    <div class="child" id="child2">
      <ul>
        <li> <a href="AboutUs.html"><span>Short History</span></a> </li>
        <li> <a href="VisionMission.html"><span>Vision &amp; Mission</span></a> </li>
        <li> <a href="FounderMessage.html"><span>Founder Message</span></a> </li>
        <li> <a href="PresidentMessage.html"><span>President Message</span></a> </li>
        <li> <a href="PrincipalMessage.html"><span>Principal Message</span></a> </li>
      </ul>
    </div>
  </li>
  <li> <a href="#" onclick="showhiden(4)" class="parent" id="parent4"><span>Academics</span></a>
    <div class="child" id="child4">
      <ul>
        <li> <a href="#"><span>Admission</span></a> </li>
        <li> <a href="admission.html"><span>Admission Rule</span></a> </li>
        <li> <a href="#"><span>Syllabus</span></a> </li>
        <li> <a href="#"><span>Academic Calender</span></a> </li>
        <li> <a href="#"><span>Scholarship</span></a> </li>
        <li> <a href="#" target="_blank"><span>Examinations</span></a> </li>
        <li> <a href="#" target="_blank"><span>Examination Schedule</span></a> </li>
      </ul>
    </div>
  </li>
  <li> <a href="#" onclick="showhiden(5)" class="parent" id="parent5"><span>Infrastructure</span></a>
    <div class="child" id="child5">
      <ul>
        <li> <a href="library.html"><span>Library</span></a> </li>
        <li> <a href="#"><span>Hostels</span></a> </li>
        <li> <a href="#"><span>Auditorium</span></a> </li>
        <li> <a href="#"><span>Play Ground</span></a> </li>
      </ul>
    </div>
  </li>
  <li> <a href="#" onclick="showhiden(6)" class="parent" id="parent6"><span>Faculty</span></a>
    <div class="child" id="child6">
      <ul>
        <li> <a href="faculty.html"><span>Teaching Staff</span></a> </li>
        <li> <a href="nonteaching_faculty.html"><span>Non Teaching Staff</span></a> </li>
      </ul>
    </div>
  </li>
  <li> <a href="#" onclick="showhiden(7)" class="parent" id="parent7"><span>Photo Gallery</span></a>
    <div class="child" id="child7">
      <ul>
        <li> <a href="gallery.html"><span>Photo Gallery</span></a> </li>
   

      </ul>
    </div>
  </li>
  <li class="last"> <a href="#" onclick="showhiden(8)" class="parent" id="parent8"><span>Contact
        us</span></a>
    <div class="child" id="child8">
      <ul>
        <li> <a href="ContactUs.html"><span>Contacts</span></a> </li>
        <li> <a href="ContactUs.html#map"><span>How to Reach</span></a> </li>
      </ul>
    </div>
  </li>
</ul>`;

// loading footer
document.getElementById("footer").innerHTML = `<div>
  <p>
    © 2023 CodeTurbulent
  </p>

  <p>
    Designed and Devoloped By: <a href="https://codeturbulent.github.io/">CodeTurbulent</a></p>
</div>
<div class="quicklinks">
  <a href="admin.html">Admin Login</a>
  <a href="">◦ Download Adimition Form</a>
  <a href="">◦ Results</a>
  <a href="">◦ Scholarship</a>

</div>`;

//loading header
document.getElementById(
  "chairman"
).innerHTML = `<div class="founder" id="founder1">
  <h1>Our Founder</h1>
  <div><img src="images/founder (4).png" height="375px" alt="founderimage">
    <h3>Mr. Abdesh Singh Yadav</h3> <a href="FounderMessage.html">Read Message</a>
  </div>
</div>
<div class="founder " id="founder2">
  <h1>Director</h1>
  <div><img src="images/founder (2).png" height="375px" alt="founderimage">
    <h3>Mr. Rishipal Singh Yadav</h3> <a href="PrincipalMessage.html">Read Message</a>
  </div>
</div>
<div class="founder " id="founder ">
  <h1>Co-Founder</h1>
  <div><img src="images/founder (3).png" height="375px" alt="founderimage">
    <h3>Late Mr. Firte Singh Yadav</h3> <a href="PresidentMessage.html">Read Message</a>
  </div>
</div>
<div class="founder " id="founder ">
  <h1>Deputy Director</h1>
  <div><img src="images/founder (1).png" height="375px" alt="founderimage">
    <h3>Dr. Yashwant Singh Yadav </h3> <a href="PresidentMessage.html">Read Message</a>
  </div>`


function functionloadnews() {
  fetch('https://script.googleusercontent.com/macros/echo?user_content_key=Cn7zUYFwORfqpUy6bs8eoqGmaNS5h2RPj5EL3vfSQscMVAfZ5wImklbyZutQSYpr3_kYisOVKvHd2k1iLg35Snf3lfS--TAsm5_BxDlH2jW0nuo2oDemN9CCS2h10ox_1xSncGQajx_ryfhECjZEnOOcPpowfOI7NLVUF51iMd-p_ye3_E73ROod586-mWRyiWmPgdXIYQhn31yuMVh2dvk1wx8JZIgh5AzFA2xqwga4gngfnewy_g&lib=MfjwBZ-g2V6JhO3OyZ4mB7A_s6LH9JtEj')
            .then(res => res.json())
            .then(data => loadnews(data.content) );

}
function loadnews(x){
  for (let index = 1; index < x[1][6]+1; index++) {
    document.getElementById("eventcont").innerHTML+=` <a href="https://www.${x[index][5]}/"  class="item">
  <h1 style="display: none;" id="seq">${x[index][0]}</h1>
  <h4>${x[index][2]}</h4>
  <p>${x[index][3]}
      <br>
      ${x[index][4]}
  </p>
</a>
`
  document.getElementById("count").innerText=index+1

    
  }

}
functionloadnews()



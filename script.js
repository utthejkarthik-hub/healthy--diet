// Simple profile and progress handling for the front page.
// Stores data in localStorage under 'userProfile' so it persists in the browser.

(function(){
  const defaultProfile = {
    name: "Guest",
    avatar: "",
    age: "",
    height: "",
    weight: "",
    note: "No details yet. Click Edit Profile to set your information.",
    progress: 0
  };

  // Elements
  const navUserName = document.getElementById('navUserName');
  const navAvatar = document.getElementById('navAvatar');
  const profileName = document.getElementById('profileName');
  const profileAvatar = document.getElementById('profileAvatar');
  const profileMeta = document.getElementById('profileMeta');
  const profileNote = document.getElementById('profileNote');
  const progressBar = document.getElementById('progressBar');
  const progressPercent = document.getElementById('progressPercent');

  const overlay = document.getElementById('overlay');
  const editBtn = document.getElementById('editProfileBtn');
  const resetBtn = document.getElementById('resetBtn');
  const cancelBtn = document.getElementById('cancelBtn');
  const saveBtn = document.getElementById('saveBtn');

  const inputAvatar = document.getElementById('inputAvatar');
  const inputName = document.getElementById('inputName');
  const inputAge = document.getElementById('inputAge');
  const inputHeight = document.getElementById('inputHeight');
  const inputWeight = document.getElementById('inputWeight');
  const inputProgress = document.getElementById('inputProgress');

  function readProfile(){
    try{
      const raw = localStorage.getItem('userProfile');
      if(!raw) return {...defaultProfile};
      const parsed = JSON.parse(raw);
      return {...defaultProfile, ...parsed};
    }catch(e){
      console.warn('Failed to read profile', e);
      return {...defaultProfile};
    }
  }

  function writeProfile(profile){
    localStorage.setItem('userProfile', JSON.stringify(profile));
    updateUI(profile);
  }

  function resetProfile(){
    localStorage.removeItem('userProfile');
    const p = {...defaultProfile};
    updateUI(p);
  }

  function updateUI(p){
    navUserName.textContent = p.name || 'Guest';
    navAvatar.src = p.avatar || 'https://avatars.dicebear.com/api/initials/' + encodeURIComponent(p.name || 'G') + '.svg';
    navAvatar.onerror = function(){ this.src = 'https://avatars.dicebear.com/api/initials/default.svg'; };

    profileName.textContent = p.name || 'Guest';
    profileAvatar.src = p.avatar || 'https://avatars.dicebear.com/api/initials/' + encodeURIComponent(p.name || 'G') + '.svg';
    profileAvatar.onerror = function(){ this.src = 'https://avatars.dicebear.com/api/initials/default.svg'; };

    const metaParts = [];
    if(p.age) metaParts.push(p.age + ' yrs');
    if(p.height) metaParts.push(p.height + ' cm');
    if(p.weight) metaParts.push(p.weight + ' kg');
    profileMeta.textContent = metaParts.length ? metaParts.join(' · ') : 'Age — — · Height — · Weight —';
    profileNote.textContent = p.note || defaultProfile.note;

    const pct = Number(p.progress) || 0;
    progressBar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    progressPercent.textContent = Math.round(pct) + '%';
  }

  function openEditor(p){
    inputAvatar.value = p.avatar || '';
    inputName.value = p.name || '';
    inputAge.value = p.age || '';
    inputHeight.value = p.height || '';
    inputWeight.value = p.weight || '';
    inputProgress.value = p.progress || 0;
    overlay.classList.add('active');
  }

  function closeEditor(){ overlay.classList.remove('active'); }

  // wire events
  editBtn.addEventListener('click', function(){
    const p = readProfile();
    openEditor(p);
  });

  cancelBtn.addEventListener('click', function(){ closeEditor(); });
  overlay.addEventListener('click', function(e){
    if(e.target === overlay) closeEditor();
  });

  saveBtn.addEventListener('click', function(){
    const newP = {
      name: inputName.value.trim() || 'Guest',
      avatar: inputAvatar.value.trim() || '',
      age: inputAge.value ? Number(inputAge.value) : '',
      height: inputHeight.value ? Number(inputHeight.value) : '',
      weight: inputWeight.value ? Number(inputWeight.value) : '',
      note: (inputName.value ? 'Profile updated' : defaultProfile.note),
      progress: inputProgress.value ? Number(inputProgress.value) : 0
    };
    writeProfile(newP);
    closeEditor();
  });

  resetBtn.addEventListener('click', function(){
    if(confirm('Reset profile to defaults?')) resetProfile();
  });

  // initialize
  const initial = readProfile();
  updateUI(initial);

})();

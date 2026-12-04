(() => {
  const asset = 'assets/Tim Pengelola/';
  // Pimpinan memakai data referensi karena nama file fotonya tidak memuat nama/NIM.
  const groups = [
    { title:'Pimpinan Project', icon:'♛', description:'Mengoordinasikan seluruh proses pengembangan website.', members:[['Shalsa Fharsya Aini','1245060072','Pimpinan Project.jpg','Pimpinan Project']] },
    { title:'Divisi Jaringan', icon:'◎', folder:'Divisi Jaringan', description:'Mengelola jaringan dan kebutuhan teknis website.', files:[
      'Ketua Divisi_Kristi Putri Nabila_1245060047.jpg', 'Gagan Ganjar Nugraha_1245060075.jpg', 'lutfiah Azzahra_ 1245060053.jpg', 'Nayla Zahira Shofa_1245060057.jpg', 'Siti Kamilah_1245060055.jpg'
    ] },
    { title:'Divisi Riset', icon:'⌕', folder:'Divisi Riset', description:'Melakukan riset dan mengumpulkan referensi.', files:[
      'Ketua Divisi_Mira Juliyani Rahayu (1245060073).jpg', 'Najla Khairunnisa (1245060042).jpg', 'Siti Syarifah Nur Fuadah (1245060049).jpg', 'Yumna Nailah Mumtazah (1245060066).jpg'
    ] },
    { title:'Divisi HTML & CSS', icon:'‹/›', folder:'Divisi Html', description:'Membangun tampilan dan tata letak website.', files:[
      'Ketua Divisi_Muhammad Zaahid Asysyaukani_1245060052.jpg', 'Adi Nuryadi_1245060065.jpg', 'Muhamad Adzikri Alfarisi_1245060046.jpg', "Muhammad Rif'al Sholahuddin_1245060071.jpg", 'Najla Syahidah_1245060036.jpg'
    ] },
    { title:'Divisi Konten', icon:'▤', folder:'Divisi Konten', description:'Menyusun dan mengelola informasi serta konten website.', files:[
      'Ketua Divisi_Siti Malihatul Husna (1245060040).jpeg', 'Hania Dzatunnisa (1245060062).jpg', 'Muhammad Nidzar Zamzami (1235060051).jpg', 'Nazwa Rizkia Putri (1245060061).jpg'
    ] }
  ];
  function memberFromFile(file) {
    const leader = file.startsWith('Ketua Divisi_');
    const [, name, nim] = file.replace(/^Ketua Divisi_/, '').match(/^(.+?)(?:_\s*|\s*\()(\d+)\)?\.jpe?g$/i);
    return [name, nim, file, leader ? 'Ketua Divisi' : 'Anggota Divisi'];
  }
  const dialog = document.querySelector('#team-detail');
  const picture = (group, member) => `<img src="${encodeURI(asset + (group.folder ? group.folder + '/' : '') + member[2])}" alt="">`;
  function openMember(group, member, trigger) {
    const [name, nim,, role] = member;
    dialog.innerHTML = `<article class="team-modal">
      <button class="team-cross x" type="button" data-team-close aria-label="Tutup detail anggota" autofocus>×</button>
      ${picture(group, member)}
      <div><span class="team-pill">${role}</span><h2 id="team-member-name">${name}</h2>${nim ? `<p>NIM ${nim}</p>` : ''}
      <dl><dt>Divisi</dt><dd>${group.title}</dd><dt>Jabatan</dt><dd>${role}</dd></dl>
      <button class="team-pill team-close" type="button" data-team-close>Tutup <span aria-hidden="true">→</span></button></div>
    </article>`;
    trigger.focus({preventScroll:true});
    dialog.showModal();
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target.closest('[data-team-close]')) dialog.close();
  });

  groups.forEach((group, index) => {
    const lead = index === 0;
    const members = group.members || group.files.map(memberFromFile);
    const section = document.createElement('section');
    section.className = `team-group${lead ? ' team-leader' : ''}`;
    section.setAttribute('aria-labelledby', `team-group-${index}`);
    section.innerHTML = `<h2 class="team-pill" id="team-group-${index}"><span aria-hidden="true">${group.icon}</span> ${group.title}</h2>
      ${lead ? '' : `<p class="team-description">${group.description}</p>`}
      <div class="team-stage">
        ${lead ? '' : '<button type="button" class="team-arrow team-prev" aria-label="Anggota sebelumnya">‹</button><div class="team-preview" data-preview="prev" aria-hidden="true"></div>'}
        <button type="button" class="team-card" aria-haspopup="dialog"></button>
        ${lead ? '' : '<div class="team-preview" data-preview="next" aria-hidden="true"></div><button type="button" class="team-arrow team-next" aria-label="Anggota berikutnya">›</button>'}
      </div>
      ${lead ? '' : `<div class="team-dots" role="group" aria-label="Pilih anggota">${members.map(([name], i) => `<button type="button" aria-label="${name}" data-slide="${i}"></button>`).join('')}</div><span class="sr" aria-live="polite"></span>`}`;
    const card = section.querySelector('.team-card');
    const dots = section.querySelectorAll('[data-slide]');
    let current = 0;
    const wrapIndex = i => (i + members.length) % members.length;
    function show(i, announce = true) {
      current = wrapIndex(i);
      const member = members[current];
      card.innerHTML = `${picture(group, member)}<span class="team-card-copy"><strong>${member[0]}</strong>${member[1] ? `<small>${member[1]}</small>` : ''}${lead ? `<small class="team-card-duty">${group.description}</small>` : `<span class="team-role">${member[3]}</span>`}</span>`;
      if (!lead) {
        section.querySelector('[data-preview="prev"]').innerHTML = picture(group, members[wrapIndex(current - 1)]);
        section.querySelector('[data-preview="next"]').innerHTML = picture(group, members[wrapIndex(current + 1)]);
        dots.forEach((dot, j) => dot.setAttribute('aria-current', String(j === current)));
        if (announce) section.querySelector('[aria-live]').textContent = `${member[0]}, ${current + 1} dari ${members.length}`;
      }
    }
    card.addEventListener('click', () => openMember(group, members[current], card));
    if (!lead) {
      section.querySelector('.team-prev').addEventListener('click', () => show(current - 1));
      section.querySelector('.team-next').addEventListener('click', () => show(current + 1));
      dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
    }
    show(0, false);
    document.querySelector(lead ? '#team-lead' : '#team-divisions').append(section);
  });
})();

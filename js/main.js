// Black Chip – main interactions
(function () {
  const $ = (id) => document.getElementById(id);

  const services = [
    {
      id: 'pre',
      name: 'Pre-matrimonial verification',
      text: 'Check the details shared in a proposal, so both families can move ahead with fewer doubts.',
      tags: ['Identity', 'Education', 'Employment', 'Residence'],
      ready: 'Name, age and city as shared with you, the job and education details to be confirmed, and anything that worries you.',
      img: 'images/woman-desk.jpg',
      alt: 'Indian professional woman working at a desk'
    },
    {
      id: 'bg',
      name: 'Personal background check',
      text: 'Confirm a person\'s claims for a tenancy, domestic hire or other personal decision, with consent where the law needs it.',
      tags: ['Address', 'References', 'Public records'],
      ready: 'The details the person gave you, their consent form or application if you have one, and the role or property concerned.',
      img: 'images/man-laptop.jpg',
      alt: 'Indian professional man working on a laptop'
    },
    {
      id: 'biz',
      name: 'Business and employment due diligence',
      text: 'Look into a candidate, vendor or partner before you sign, including concerns about workplace fraud.',
      tags: ['Company records', 'Work history', 'Reputation'],
      ready: 'The registered business name, the people you are dealing with, and the deal or payment you are considering.',
      img: 'images/man-suit.jpg',
      alt: 'Indian professional in formal attire'
    },
    {
      id: 'mat',
      name: 'Matrimonial matter fact-finding',
      text: 'For people already in a marital dispute: we organise facts from lawful sources that you can discuss with your lawyer.',
      tags: ['Documented facts', 'Public sources'],
      ready: 'A short timeline of the matter and the specific points you and your lawyer need checked.',
      img: 'images/man-thumbs.jpg',
      alt: 'Young Indian professional'
    }
  ];

  let picked = 'pre';

  function showService() {
    const f = services.find((s) => s.id === picked);
    if (!f) return;

    if ($('sname')) $('sname').textContent = f.name;
    if ($('stext')) $('stext').textContent = f.text;
    if ($('sready')) $('sready').textContent = f.ready;

    if ($('simg')) {
      $('simg').src = f.img;
      $('simg').alt = f.alt;
    }

    if ($('tags')) {
      $('tags').replaceChildren(
        ...f.tags.map((t) => {
          const e = document.createElement('span');
          e.className = 'tag';
          e.textContent = t;
          return e;
        })
      );
    }

    if ($('tabs')) {
      $('tabs').replaceChildren(
        ...services.map((s) => {
          const on = s.id === picked;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'service-tab' + (on ? ' active' : '');
          b.textContent = s.name;
          b.setAttribute('aria-pressed', on);
          b.setAttribute('role', 'tab');
          b.onclick = () => {
            picked = s.id;
            showService();
          };
          return b;
        })
      );
    }

    if ($('service')) {
      $('service').value = picked;
    }
  }

  if ($('tabs')) {
    showService();
  }

  if ($('enq')) {
    $('enq').addEventListener('click', () => {
      if ($('service')) $('service').value = picked;
    });
  }

  if ($('form')) {
    $('form').addEventListener('submit', (e) => {
      e.preventDefault();
      if ($('sent')) $('sent').hidden = false;
    });
  }
})();

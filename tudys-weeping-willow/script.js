// Willow exploration

const parts = [
    [
        'THE BRANCHES',
        'The Narratives We Inherit',
        'The black-and-white photographs hanging from the branches represent the dominant cinematic narratives celebrated in my education. Nostalgia can make familiar works seem indispensable, even when other perspectives remain overlooked.'
    ],
    [
        'THE TRUNK',
        'The Institution That Holds The Stories',
        'The trunk represents universities and the ways in which educational institutions can reinforce dominant cultural narratives through nostalgia. The stories they preserve and repeat influence which perspectives students encounter.'
    ],
    [
        'THE ROOTS',
        'The Stories That Deserve To Grow',
        'The colorful images at the roots represent the richness and complexity of Black cinema and African American experiences. They remind us that Black stories can be about joy, family, friendship, love and everyday life—not only oppression or survival.'
    ]
];

let current = 0;
const buttons = document.querySelectorAll('.hot');

function showPart(index) {
    current = index;
    document.getElementById('part-label').textContent = '0' + (index + 1) + ' / ' + parts[index][0];
    document.getElementById('part-title').textContent = parts[index][1];
    document.getElementById('part-text').textContent = parts[index][2];
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('active');
        buttons[i].setAttribute('aria-pressed', 'false');
    }
    buttons[index].classList.add('active');
    buttons[index].setAttribute('aria-pressed', 'true');
}

function nextPart() {
    current = current + 1;
    if (current === parts.length) {
        current = 0;
    }
    showPart(current);
}
showPart(0);

// Survey findings
const findings = [
    'This finding points to concerns about the range and authenticity of stories students encounter.',
    'This finding invites reflection on how historical material is framed and contextualized.',
    'This finding indicates a desire for broader representation among respondents.'
];

function showFinding(index) {
    const stats = document.querySelectorAll('.stat');
    for (let i = 0; i < stats.length; i++) {
        stats[i].classList.remove('active');
        stats[i].setAttribute('aria-pressed', 'false');
    }
    stats[index].classList.add('active');
    stats[index].setAttribute('aria-pressed', 'true');
    document.getElementById('stat-detail').textContent = findings[index];
}

// Curriculum reflection
function reflect() {
    const selected = document.querySelectorAll('#choices input:checked');
    let message = 'Your choices will appear here.';
    if (selected.length === 4) {
        message = 'You selected all four changes: a broader curriculum, contemporary perspectives, critical teaching and student participation.';
    } else if (selected.length > 0) {
        message = 'You selected ' + selected.length + ' of 4 changes. Consider how your priorities could expand the stories students encounter.';
    }
    document.getElementById('reflection').textContent = message;
}
function resetChoices() {
    const choices = document.querySelectorAll('#choices input');
    for (let i = 0; i < choices.length; i++) {
        choices[i].checked = false;
    }
    reflect();
}
